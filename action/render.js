import { prepareFonts } from "./fonts.js";
import { spawn } from "node:child_process";
import { readFile, mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

// Chrome's debugging pipe carries NUL-delimited JSON. Only one call is in flight.
function commands(browser) {
  const input = browser.stdio[3], output = browser.stdio[4];
  const chunks = output.setEncoding("utf8").iterator({ destroyOnReturn: false });
  let buffer = "", id = 0;
  return async (method, params, sessionId) => {
    input.write(JSON.stringify({ id: ++id, method, params, sessionId }) + "\0");
    for (;;) {
      while (!buffer.includes("\0")) {
        const { value, done } = await chunks.next();
        if (done) throw new Error("Chrome closed before the GIF was ready");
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

async function inBrowser(repo, filmURL, gifURL, sans, mono) {
  const { film } = await import(filmURL);
  const { gif } = await import(gifURL);
  for (const [family, url, weight] of [["Film", sans, "500 700"], ["FilmMono", mono, "500"]]) {
    const face = new FontFace(family, `url(${url})`, { weight });
    document.fonts.add(await face.load());
  }
  const blob = await gif(film(repo, 640, 360), 640, 360, () => {});
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

async function dataURL(path, type) {
  const bytes = await readFile(new URL("../" + path, import.meta.url));
  return `data:${type};base64,${bytes.toString("base64")}`;
}

export async function render(repo, chrome = "google-chrome", args = []) {
  const files = await Promise.all([
    dataURL("film.js", "text/javascript"), dataURL("gif.js", "text/javascript"),
    dataURL("fonts/film.woff2", "font/woff2"), dataURL("fonts/mono.woff2", "font/woff2"),
  ]);
  const home = await mkdtemp(join(tmpdir(), "repofilm-"));
  const env = { HOME: home, PATH: process.env.PATH, LANG: "C.UTF-8" };
  await prepareFonts(repo.release, env);
  const browser = spawn(chrome, [
    ...args, "--headless", "--no-first-run", "--disable-background-networking",
    "--user-data-dir=" + home, "--remote-debugging-pipe", "about:blank",
  ], {
    env,
    stdio: ["ignore", "ignore", "inherit", "pipe", "pipe"], timeout: 90000,
  });
  const call = commands(browser);
  const failed = new Promise((_, reject) => {
    browser.on("error", reject);
    browser.stdio[3].on("error", reject);
    browser.on("exit", () => reject(new Error("Chrome stopped while rendering")));
  });
  async function run() {
    const { targetId } = await call("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await call("Target.attachToTarget", { targetId, flatten: true });
    const { result, exceptionDetails } = await call("Runtime.evaluate", {
      expression: `(${inBrowser})(...${JSON.stringify([repo, ...files])})`,
      awaitPromise: true, returnByValue: true,
    }, sessionId);
    if (exceptionDetails) throw new Error("Chrome could not draw the release film");
    const bytes = Buffer.from(result.value, "base64");
    if (bytes.toString("ascii", 0, 6) !== "GIF89a" || bytes.at(-1) !== 59) throw new Error("Incomplete GIF");
    return bytes;
  }
  try {
    return await Promise.race([failed, run()]);
  } finally {
    browser.kill();
  }
}
