import { execFile } from "node:child_process";
import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { promisify } from "node:util";

const exec = promisify(execFile);

export function languages(release) {
  const text = [release.name, ...release.changes].join(" ");
  const scripts = [
    [/\p{Script=Han}/u, "zh"], [/[\p{Script=Katakana}\p{Script=Hiragana}]/u, "ja"],
    [/\p{Script=Hangul}/u, "ko"], [/\p{Script=Thai}/u, "th"],
  ];
  return scripts.filter(([pattern]) => pattern.test(text)).map(([, lang]) => lang);
}

export async function prepareFonts(release, env) {
  const options = { env, cwd: env.HOME, timeout: 60000 };
  const missing = [];
  for (const lang of languages(release)) {
    const { stdout } = await exec("fc-list", [":lang=" + lang, "family"], options);
    if (!stdout.trim()) missing.push(lang);
  }
  if (!missing.length) return;

  // Keep the runner's system untouched. Only fixed Ubuntu package names leave the runner.
  const packages = new Set(missing.map((lang) => lang === "th" ? "fonts-noto-core" : "fonts-noto-cjk"));
  await exec("apt-get", ["download", ...packages], options);
  for (const file of await readdir(env.HOME)) {
    if (file.endsWith(".deb")) await exec("dpkg-deb", ["-x", file, "."], options);
  }
  env.XDG_DATA_HOME = join(env.HOME, "usr/share");
  for (const lang of missing) {
    const { stdout } = await exec("fc-list", [":lang=" + lang, "family"], options);
    if (!stdout.trim()) throw new Error("Missing fonts for " + lang);
  }
}
