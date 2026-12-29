// Skill installers copy just the skill directory. Keep that copy reproducible.
import { copyFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

export const files = [
  "film.js", "sound.js", "export.js", "repo.js", "LICENSE",
  "fonts/film.woff2", "fonts/mono.woff2", "fonts/BricolageGrotesque-OFL.txt",
  "fonts/JetBrainsMono-OFL.txt", "vendor/mp4-muxer.mjs", "vendor/mp4-muxer-LICENSE.txt",
].map((path) => [new URL(path, import.meta.url),
  new URL("skills/repofilm/assets/" + (path === "repo.js" ? "repo.mjs" : path), import.meta.url)]);

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  for (const [source, dest] of files) await copyFile(source, dest);
}
