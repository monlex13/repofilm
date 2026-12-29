import { constants, realpathSync } from "node:fs";
import { access, mkdir, mkdtemp } from "node:fs/promises";
import { delimiter, join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { pathToFileURL } from "node:url";
import { target } from "../assets/repo.mjs";
import { render } from "./chrome.mjs";

const usage = "node repofilm.mjs OWNER/REPO [--size wide|vertical|square|all] [--out NEW_DIRECTORY]";
const sizes = { wide: [1920, 1080], vertical: [1080, 1920], square: [1080, 1080] };

export function options(args) {
  const { positionals, values } = parseArgs({ args, allowPositionals: true, options: {
    size: { type: "string", default: "all" }, out: { type: "string" }, help: { type: "boolean" },
  } });
  if (values.help) return null;
  const input = positionals[0]?.trim() || "";
  const repo = target(input);
  if (!repo || positionals.length !== 1 || !/^(?:https:\/\/(?:www\.)?github\.com\/|github\.com\/)?[\w.-]+\/[\w.-]+(?:\/releases\/tag\/[^?#]+|\/)?(?:[?#].*)?$/i.test(input)) {
    throw new Error("Use a public GitHub repository or release URL.\n" + usage);
  }
  if (values.size !== "all" && !Object.hasOwn(sizes, values.size)) throw new Error(usage);
  const shapes = values.size === "all" ? Object.keys(sizes) : [values.size];
  return { ...repo, out: values.out, shapes };
}

async function chrome() {
  const names = process.platform === "win32" ? ["chrome.exe", "msedge.exe"] : ["google-chrome", "chromium", "chromium-browser", "google-chrome-stable"];
  const paths = (process.env.PATH || "").split(delimiter).filter(Boolean).flatMap((dir) => names.map((name) => join(dir, name)));
  if (process.platform === "darwin") paths.unshift("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Chromium.app/Contents/MacOS/Chromium");
  if (process.platform === "win32") {
    for (const dir of [process.env.PROGRAMFILES, process.env["PROGRAMFILES(X86)"], process.env.LOCALAPPDATA]) {
      if (dir) paths.push(join(dir, "Google/Chrome/Application/chrome.exe"), join(dir, "Microsoft/Edge/Application/msedge.exe"));
    }
  }
  for (const candidate of process.env.REPOFILM_CHROME ? [process.env.REPOFILM_CHROME] : paths) {
    try {
      await access(candidate, constants.X_OK);
      return resolve(candidate);
    } catch { /* Try the next installation. */ }
  }
  throw new Error("Chrome not found. Set REPOFILM_CHROME to the full executable path.");
}

async function main() {
  const config = options(process.argv.slice(2));
  if (!config) return console.log(usage);
  const browser = await chrome();
  const dir = config.out ? resolve(config.out) : await mkdtemp(resolve("repofilm-"));
  if (config.out) await mkdir(dir);
  const jobs = config.shapes.map((shape) => ({
    width: sizes[shape][0], height: sizes[shape][1], path: join(dir, shape + ".mp4"),
  }));
  await render(browser, config, jobs);
}

if (process.argv[1] && pathToFileURL(realpathSync(process.argv[1])).href === import.meta.url) {
  main().catch((error) => {
    const messages = new Map([
      ["limit", "GitHub API rate limit reached. Try again after the reset."],
      ["missing", "Public repository not found."], ["noTag", "Release tag not found."],
    ]);
    console.error(messages.get(error.message) || (error.code === "EEXIST" ? "Output directory already exists. Choose a new one." : error.message));
    process.exitCode = 1;
  });
}
