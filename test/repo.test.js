import { test } from "node:test";
import assert from "node:assert/strict";
import { parse, features, install, codeSample } from "../repo.js";

const text = (...lines) => lines.join("\n");
const fence = (language, ...lines) => text("```" + language, ...lines, "```");

test("parse reads links with and without a scheme", () => {
  for (const link of [
    "https://github.com/owner/repo", "http://www.github.com/owner/repo", "github.com/owner/repo", "owner/repo", "  owner/repo  ",
  ]) assert.equal(parse(link), "owner/repo", link);
  assert.equal(parse("vercel/next.js"), "vercel/next.js");
});

test("parse drops .git and deeper paths", () => {
  for (const link of [
    "https://github.com/owner/repo.git", "https://github.com/owner/repo/", "https://github.com/owner/repo/tree/main/src",
    "github.com/owner/repo?tab=readme", "github.com/owner/repo#usage",
  ]) assert.equal(parse(link), "owner/repo", link);
});

test("parse refuses nonsense", () => {
  for (const link of ["", "hello", "not a link", "https://example.com/owner/repo"]) assert.equal(parse(link), null, link);
});

test("features reads bold list items", () => {
  const readme = text("- **Fast exports** in the browser", "- **No account** needed", "- **Vertical video** for phones");
  assert.deepEqual(features(readme), ["Fast exports", "No account", "Vertical video"]);
});

test("features reads a features section", () => {
  const readme = text("## Features", "", "- Reads the README", "- Draws every frame", "- Writes an MP4", "", "## Install");
  assert.deepEqual(features(readme), ["Reads the README", "Draws every frame", "Writes an MP4"]);
});

test("features reads HTML lists", () => {
  const readme = text(
    "<ul>", "<li><b>Single binary</b> with nothing else</li>", "<li><strong>Offline first</strong> by design</li>",
    "<li><p><b>Small footprint</b></p></li>", "</ul>",
  );
  assert.deepEqual(features(readme), ["Single binary", "Offline first", "Small footprint"]);
});

test("features reads tables", () => {
  const readme = text("| Feature | Status |", "| --- | --- |", "| Live preview | yes |", "| **Dark theme** | yes |", "| Plugin support | no |");
  assert.deepEqual(features(readme), ["Live preview", "Dark theme", "Plugin support"]);
});

test("features needs at least three items", () => {
  assert.deepEqual(features(text("- **Fast exports**", "- **No account**")), []);
});

test("features ignores code blocks", () => {
  assert.deepEqual(features(fence("md", "- **Fast exports**", "- **No account**", "- **Vertical video**")), []);
});

test("install prefers the command that names the repo", () => {
  const readme = text("npm install left-pad", "npm install repofilm");
  assert.equal(install(readme, "repofilm", "monlex13"), "npm install repofilm");
  assert.equal(install(readme, "other", "someone"), "npm install left-pad");
});

test("install drops the prompt", () => {
  assert.equal(install(fence("sh", "$ pip install tool"), "tool", "owner"), "pip install tool");
});

test("install drops shell comments and skips HTML comments", () => {
  assert.equal(install("npm i thing # the command line tool", "thing", "owner"), "npm i thing");
  const readme = text("<!--", "npm install old-thing", "-->", "npm install new-thing");
  assert.equal(install(readme, "thing", "owner"), "npm install new-thing");
});

test("install skips commands that are too long", () => {
  const long = "npm install " + "a".repeat(60);
  assert.equal(install(long, "a", "owner"), "");
  assert.equal(install(text(long, "npm install short"), "a", "owner"), "npm install short");
});

test("codeSample skips shell and json", () => {
  const skipped = text(fence("bash", "cd app", "npm ci", "npm start"), fence("json", "{", "  \"a\": 1", "}"));
  const lines = ["import { a } from \"a\";", "const b = a();", "console.log(b);"];
  assert.equal(codeSample(skipped), null);
  assert.deepEqual(codeSample(text(skipped, fence("js", ...lines))), { language: "js", lines });
});

test("codeSample cuts where the brackets are balanced", () => {
  const head = ["const a = 1;", "const b = 2;", "const c = 3;", "function one() {", "  return a;", "}"];
  const tail = ["function two() {", ...Array.from({ length: 7 }, (_, i) => `  step(${i});`), "}"];
  assert.deepEqual(codeSample(fence("js", ...head, ...tail)).lines, head);
});

test("codeSample turns tabs into spaces", () => {
  const readme = fence("js", "function f() {", "\treturn 1;", "}");
  assert.deepEqual(codeSample(readme).lines, ["function f() {", "  return 1;", "}"]);
});

test("codeSample refuses lines that are too wide", () => {
  const wide = fence("js", "const a = 1;", `const b = "${"x".repeat(60)}";`, "const c = 3;");
  assert.equal(codeSample(wide), null);
  assert.equal(codeSample(text(wide, fence("py", "a = 1", "b = 2", "c = 3"))).language, "py");
});
