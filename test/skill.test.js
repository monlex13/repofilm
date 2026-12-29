import test from "node:test";
import assert from "node:assert/strict";
import { readFile, mkdtemp, rm, symlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { files } from "../sync-skill.mjs";
import { options } from "../skills/repofilm/scripts/repofilm.mjs";
import { load } from "../skills/repofilm/assets/repo.mjs";
import { pictures } from "../skills/repofilm/scripts/images.mjs";
import { githubImage } from "../skills/repofilm/assets/repo.mjs";

test("the installed skill gets the same renderer, fonts and licenses", async () => {
  for (const [file, bundle] of files) {
    assert.ok((await readFile(file)).equals(await readFile(bundle)), "Run node sync-skill.mjs for " + file.pathname);
  }
});

test("one repository generates all three layouts by default", () => {
  assert.deepEqual(options(["pallets/flask"]).shapes, ["wide", "vertical", "square"]);
  const release = options(["https://github.com/org/project/releases/tag/v2.0", "--out", "my films", "--size", "square"]);
  assert.deepEqual(release, { name: "org/project", tag: "v2.0", out: "my films", shapes: ["square"] });
  for (const bad of ["../repo", "owner/..", "https://example.org/a/b", "owner/repo/pull/42", "a/b/releases/tag/.."]) {
    assert.throws(() => options([bad]));
  }
  assert.throws(() => options(["a/b", "--size", "constructor"]));
  assert.throws(() => options(["a/b", "c/d"]));
});

test("skill entry point works through a linked directory", async () => {
  const temp = await mkdtemp(join(tmpdir(), "repofilm-test-"));
  try {
    await symlink(fileURLToPath(new URL("../skills/repofilm", import.meta.url)), join(temp, "skill"), "junction");
    const help = execFileSync(process.execPath, ["skill/scripts/repofilm.mjs", "--help"], { cwd: temp });
    assert.match(help.toString(), /OWNER\/REPO/);
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});

test("CLI loads public data without requesting pictures from a README", async (t) => {
  const hits = [];
  const content = Buffer.from("![example](https://example.org/picture.jpg)").toString("base64");
  t.mock.method(globalThis, "fetch", async (url) => {
    hits.push(new URL(url));
    const data = url.endsWith("/readme") ? { content } :
      url.endsWith("/demo/repo") ? { owner: { login: "demo" }, full_name: "demo/repo", name: "repo" } : {};
    return Response.json(data);
  });
  const result = await load("demo/repo", "", { images: false });
  assert.equal(result.full, "demo/repo");
  assert.deepEqual([result.avatar, result.shot, result.faces], [null, null, []]);
  assert.equal(hits.length, 5);
  assert.ok(hits.every((url) => url.origin === "https://api.github.com"));
});

test("only exact HTTPS image hosts reach the loader", async (t) => {
  const request = t.mock.method(globalThis, "fetch", () => { throw new Error("unexpected request"); });
  const image = pictures(() => true);
  for (const host of ["raw", "avatars", "user-images", "private-user-images", "camo"]) {
    assert.ok(githubImage("https://" + host + ".githubusercontent.com/example"));
  }
  for (const url of ["https://raw.githubusercontent.com.example.org/a", "http://avatars.githubusercontent.com/a",
    "https://example.org@avatars.githubusercontent.com/a", "https://camo.githubusercontent.com:3000/a", "data:image/svg+xml,text"]) {
    assert.equal(await image(url), null);
  }
  assert.equal(request.mock.callCount(), 0);
});

test("streamed and advertised sizes, type, decode and network errors skip individual pictures", async (t) => {
  const url = "https://raw.githubusercontent.com/demo/demo/main/pic.png";
  const respond = (bytes, extra) => new Response(new Uint8Array(bytes), { headers: { "content-type": "image/png", ...extra } });
  const responses = [respond(1, { "content-length": "500" }), respond(3), respond(1, { "content-type": "image/svg+xml" }),
    respond(1), respond(2), respond(1)];
  const request = t.mock.method(globalThis, "fetch", async (_, init) => {
    assert.equal(init.redirect, "error");
    assert.equal(init.credentials, "omit");
    return responses.shift();
  });
  const image = pictures((data) => {
    if (data.endsWith("AA==")) throw new Error("bad image");
    return "decoded";
  }, { max: 2, total: 6 });
  for (let i = 0; i < 4; i++) assert.equal(await image(url), null);
  assert.equal(await image(url), "decoded");
  assert.equal(await image(url), null);
  assert.equal(request.mock.callCount(), 5);
  request.mock.mockImplementation(async () => { throw new Error("no connection"); });
  assert.equal(await pictures(() => true)(url), null);
});

test("one deadline covers the image batch", async (t) => {
  const url = "https://avatars.githubusercontent.com/u/42";
  t.mock.method(globalThis, "fetch", async (_, { signal }) => {
    await new Promise((resolve) => setTimeout(resolve, 20));
    signal.throwIfAborted();
    return new Response("a", { headers: { "content-type": "image/png" } });
  });
  const image = pictures(() => true, { timeout: 5 });
  assert.equal(await image(url), null);
});

test("the image hook keeps the first qualifying README image and skips failed avatars", async (t) => {
  const content = Buffer.from("![a](small.png) ![b](wide.png) ![c](later.png)").toString("base64");
  t.mock.method(globalThis, "fetch", async (url) => {
    if (url.endsWith("/readme")) return Response.json({ content });
    if (url.includes("/contributors?")) return Response.json([{ type: "User", avatar_url: "https://avatars.githubusercontent.com/u/2?v=1" }]);
    if (url.endsWith("/demo/repo")) return Response.json({ name: "repo", full_name: "demo/repo", default_branch: "main",
      owner: { login: "demo", avatar_url: "https://avatars.githubusercontent.com/u/1?v=1" } });
    return Response.json({});
  });
  const imageLoader = async (url) => url.includes("/u/2?") ? null :
    { url, naturalWidth: url.endsWith("small.png") ? 50 : 820, naturalHeight: 450 };
  const result = await load("demo/repo", "", { imageLoader });
  assert.equal(result.shot.url, "https://raw.githubusercontent.com/demo/repo/main/wide.png");
  assert.ok(result.avatar.url.includes("s=400"));
  assert.deepEqual(result.faces, []);
});
