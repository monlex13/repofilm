import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

import { load } from "../assets/repo.mjs";
import { pictures } from "./images.mjs";

const asset = (file) => readFile(new URL("../assets/" + file, import.meta.url));
const data = (bytes, type = "text/javascript") => "data:" + type + ";base64," + bytes.toString("base64");

// Local modules and fonts only. Repository text arrives later as an argument.
async function player() {
  const [film, sound, mux, encoder, sans, mono] = await Promise.all([
    "film.js", "sound.js", "vendor/mp4-muxer.mjs", "export.js", "fonts/film.woff2", "fonts/mono.woff2",
  ].map(asset));
  const module = encoder.toString().replace("./sound.js", data(sound)).replace("./vendor/mp4-muxer.mjs", data(mux));
  return `<!doctype html><meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' data:; font-src data:; img-src data:">
  <script>
    const images = [];
    window.decode = (data) => new Promise(resolve => {
      const photo = new Image();
      const timer = setTimeout(() => { photo.src = ""; resolve(null); }, 1500);
      photo.onerror = () => { clearTimeout(timer); resolve(null); };
      photo.onload = () => {
        clearTimeout(timer);
        const { naturalWidth, naturalHeight } = photo;
        if (!naturalWidth || !naturalHeight || naturalWidth * naturalHeight > 16000000) return resolve(null);
        resolve({ id: images.push(photo) - 1, naturalWidth, naturalHeight });
      };
      photo.src = data;
    });
    window.render = async (repo, width, height) => {
      repo.avatar = images[repo.avatar?.id] || null;
      repo.faces = repo.faces.map(face => images[face.id]);
      repo.shot = images[repo.shot?.id] || null;
      const { film } = await import("${data(film)}");
      const { encode } = await import("${data(Buffer.from(module))}");
      const movie = film(repo, width, height);
      window.video = await encode(movie, width, height, () => {}, 30);
      return { bytes: video.size, seconds: movie.seconds };
    };
    window.fontsReady = Promise.all([
      new FontFace("Film", "url(${data(sans, "font/woff2")})", { weight: "500 700" }),
      new FontFace("FilmMono", "url(${data(mono, "font/woff2")})", { weight: "500" }),
    ].map(async face => document.fonts.add(await face.load()))).then(() => true);
    window.chunk = (start, end) => new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result.split(",")[1]);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(video.slice(start, end));
    });
  </script>`;
}

// Chrome's private pipe carries NUL-delimited JSON. Only one request is outstanding.
function protocol(child) {
  const messages = child.stdio[4].setEncoding("utf8").iterator({ destroyOnReturn: false });
  let buffer = "", id = 0;
  return async (method, params, sessionId) => {
    child.stdio[3].write(JSON.stringify({ id: ++id, method, params, sessionId }) + "\0");
    for (;;) {
      while (!buffer.includes("\0")) {
        const { done, value } = await messages.next();
        if (done) throw new Error("Chrome closed early. Check that headless Chrome can run on this computer.");
        buffer += value;
      }
      const end = buffer.indexOf("\0");
      const message = JSON.parse(buffer.slice(0, end));
      buffer = buffer.slice(end + 1);
      if (message.id !== id) continue;
      if (message.error) throw new Error(message.error.message);
      return message.result;
    }
  };
}

async function connect(browser, url) {
  const call = protocol(browser);
  const { targetId } = await call("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await call("Target.attachToTarget", { targetId, flatten: true });
  const evaluate = async (expression) => {
    const { result, exceptionDetails } = await call("Runtime.evaluate", {
      expression, returnByValue: true, awaitPromise: true,
    }, sessionId);
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description?.split("\n")[0] || "Chrome failed to render");
    return result.value;
  };
  await call("Page.navigate", { url }, sessionId);
  for (let i = 0; i < 100; i++) {
    await new Promise((resolve) => setTimeout(resolve, 50));
    if (await evaluate("window.fontsReady")) {
      if (!await evaluate("'VideoEncoder' in window")) throw new Error("This Chrome has no WebCodecs video encoder.");
      return evaluate;
    }
  }
  throw new Error("Chrome could not load repofilm's local player.");
}

export async function render(chrome, config, jobs) {
  const home = await mkdtemp(join(tmpdir(), "repofilm-"));
  let browser;
  try {
    const html = join(home, "player.html");
    await writeFile(html, await player());
    browser = spawn(chrome, [
      "--headless", "--no-first-run", "--disable-background-networking", "--disable-extensions",
      "--disable-dev-shm-usage", "--user-data-dir=" + join(home, "profile"), "--remote-debugging-pipe", "about:blank",
    ], { stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"], timeout: 900000 });
    const failed = new Promise((_, reject) => {
      browser.on("error", reject);
      browser.stdio[3].on("error", reject);
      browser.on("exit", () => reject(new Error("Chrome stopped before the video was ready.")));
    });
    async function run() {
      const evaluate = await connect(browser, pathToFileURL(html).href);
      const imageLoader = pictures((data) => evaluate(`decode(${JSON.stringify(data)})`));
      const repo = await load(config.name, config.tag, { imageLoader });
      console.error("Loaded", repo.full, "· logo", Number(!!repo.avatar), "· picture", Number(!!repo.shot), "· avatars", repo.faces.length);
      for (const { width, height, path } of jobs) {
        console.error("Rendering", width + "x" + height);
        const { bytes, seconds } = await evaluate(`render(${JSON.stringify(repo)},${width},${height})`);
        const parts = [];
        for (let i = 0; i < bytes; i += 512 * 1024) {
          parts.push(Buffer.from(await evaluate(`chunk(${i},${i + 512 * 1024})`), "base64"));
        }
        const file = Buffer.concat(parts);
        if (file.length !== bytes || file.toString("ascii", 4, 8) !== "ftyp") throw new Error("Incomplete MP4");
        await writeFile(path, file, { flag: "wx" });
        console.log(width + "x" + height, seconds.toFixed(1) + "s", path);
      }
    }
    await Promise.race([failed, run()]);
  } finally {
    if (browser?.pid && browser.exitCode === null && browser.signalCode === null) {
      const stopped = once(browser, "exit");
      browser.kill();
      await stopped;
    }
    await rm(home, { recursive: true, force: true, maxRetries: 4 });
  }
}
