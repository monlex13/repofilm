import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { movieData, publish } from "../action/release.js";
import { languages } from "../action/fonts.js";
import { render } from "../action/render.js";

const full = "sample/repo";
const release = {
  id: 20, tag_name: "cli/v1.1", published_at: "2026-03-16T12:00:00Z",
  body: "- Faster search\n- Export a PDF\n- Save offline\n- Fourth change", assets: [],
};
const event = { repository: { full_name: full }, action: "published", release };

test("only the current published release can receive an upload", async () => {
  for (const bad of [{ ...event, action: "edited" }, { ...event, release: { id: -1 } }]) {
    await assert.rejects(publish(bad, full, "test"), /published release/);
  }
  await assert.rejects(publish(event, "a/b", "test"), /current repository/);
});

test("reruns leave existing assets alone and immutable releases fail before rendering", async (t) => {
  let value = { ...release, assets: [{ name: "repofilm.gif" }] };
  t.mock.method(globalThis, "fetch", async () => Response.json(value));
  assert.match(await publish(event, full, "test", assert.fail), /Keeping/);
  value = { ...release, immutable: true };
  await assert.rejects(publish(event, full, "test", assert.fail), /immutable/);
  value = { ...release, tag_name: "changed" };
  await assert.rejects(publish(event, full, "test", assert.fail), /changed/);
});

test("use current notes and upload once by release ID, even with slashes in the tag", async (t) => {
  const calls = [];
  const bytes = Buffer.from("GIF89a");
  t.mock.method(globalThis, "fetch", async (url, options) => {
    calls.push(url);
    assert.equal(options.redirect, "error");
    if (calls.length === 1) return Response.json(release);
    assert.equal(options.method, "POST");
    assert.equal(options.headers["Content-Type"], "image/gif");
    assert.equal(options.body, bytes);
    return new Response(null, { status: 201 });
  });
  const result = await publish({ ...event, release: { ...release, body: "old" } }, full, "test", (repo) => {
    assert.equal(repo.release.name, "cli/v1.1");
    assert.deepEqual(repo.release.changes, ["Faster search", "Export a PDF", "Save offline"]);
    return bytes;
  });
  assert.equal(result, "Attached repofilm.gif");
  assert.deepEqual(calls, [
    "https://api.github.com/repos/sample/repo/releases/20",
    "https://uploads.github.com/repos/sample/repo/releases/20/assets?name=repofilm.gif",
  ]);
});

test("a failed upload is reported without retrying or replacing an asset", async (t) => {
  const mock = t.mock.method(globalThis, "fetch", async (_, options) =>
    options.method ? new Response(null, { status: 422 }) : Response.json(release));
  await assert.rejects(publish(event, full, "test", () => Buffer.from("GIF")), /422/);
  assert.equal(mock.mock.callCount(), 2);
});

test("look for fonts only for scripts in the film", () => {
  assert.deepEqual(languages({ name: "v1", changes: ["Łódź", "Größere Bilder"] }), []);
  assert.deepEqual(languages({ name: "中文", changes: ["片仮名とかな", "한국어", "ภาษาไทย"] }),
    ["zh", "ja", "ko", "th"]);
});

test("render a real GIF in Chrome", { skip: process.env.RUNNER_OS !== "Linux" }, async () => {
  const bytes = await render(movieData(full, { ...release, body: "- Keep quotes \", </script> and 中文 日本語の字幕 ภาษาไทย as text" }));
  assert.equal(bytes.readUInt16LE(6), 640);
  assert.equal(bytes.readUInt16LE(8), 360);
});

test("the install example matches the workflow used by this project", async () => {
  const read = (file) => readFile(new URL("../" + file, import.meta.url), "utf8");
  const docs = await read("action/README.md");
  const workflow = await read(".github/workflows/release-gif.yml");
  assert.equal(docs.split("```yaml\n")[1]?.split("```")[0], workflow);
  assert.match(workflow, /^      - uses: monlex13\/repofilm@v\d+\.\d+\.\d+$/m);
});
