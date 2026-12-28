import { test } from "node:test";
import assert from "node:assert/strict";
import { target, highlights, load } from "../repo.js";
import { WORDS } from "../words.js";
import { compress } from "../gif.js";
import { example } from "../preview.js";
import { film } from "../film.js";

test("the offline preview plays a release that the form can open", () => {
  const { full, release } = example;
  assert.deepEqual(target(`github.com/${full}/releases/tag/${release.name}`), { name: full, tag: release.name });
  const movie = film(example, 960, 540);
  assert.equal(movie.cuts.length, 2 + release.changes.length);
  assert.ok(movie.seconds >= 14 && movie.seconds <= 22);
});

test("release links keep the selected tag, including encoded slashes", () => {
  const name = "owner/project";
  for (const tag of ["lib/v2.0+build", "lib%2Fv2.0%2Bbuild"]) {
    assert.deepEqual(target(`https://github.com/${name}/releases/tag/${tag}?from=home#notes`), { name, tag: "lib/v2.0+build" });
  }
  assert.deepEqual(target(name + "/tree/main"), { name, tag: "" });
  for (const bad of ["/", "/..", "/a%2F..", "/x%00", "/%zz", "/bad tag"]) {
    assert.equal(target(name + "/releases/tag" + bad), null);
  }
  assert.equal(target("../project"), null);
});

test("release notes favor distinct bullets and omit code, credits and links", () => {
  const body = [
    "## Changes", "Intro", "<!--", "- hidden", "-->", "- **Faster** loading by @user in https://github.com/o/r/pull/42",
    "~~~sh", "- ignored", "~~~", "* Faster loading", "1. [Edit](https://example.com) a page",
    "- Add a preview", "- Another one", "**Full Changelog**: https://example.com",
  ];
  assert.deepEqual(highlights(body.join("\n")), ["Faster loading", "Edit a page", "Add a preview"]);
  assert.deepEqual(highlights("Only one paragraph."), ["Only one paragraph."]);
  assert.deepEqual(highlights("## Notes\n**Full Changelog**: https://example.org"), []);
  assert.equal(Array.from(highlights("- " + "漢".repeat(200))[0]).length, 96);
  assert.deepEqual(highlights(null), []);
});

test("short release notes in Chinese, Japanese and Korean keep their place", () => {
  const body = "Intro text\n- **导出**\n- [保存](https://example.com)\n- 공유\n- Another change";
  assert.deepEqual(highlights(body), ["导出", "保存", "공유"]);
  assert.deepEqual(highlights("离线版\nかな\n導入。"), ["离线版", "かな", "導入。"]);
  assert.deepEqual(highlights("- 文\n- OK\n- ...\n- 文。"), []);
});

function fake(t, responses) {
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url) => {
    const path = url.slice("https://api.github.com/repos/a/b".length);
    calls.push(path);
    const value = responses[path] ?? 404;
    return typeof value === "number" ? new Response("", { status: value }) : Response.json(value);
  });
  return calls;
}
const base = { "": { name: "b", full_name: "a/b", owner: { login: "a" } }, "/languages": { JS: 21 } };

test("a specific release needs only public metadata for that version", async (t) => {
  const calls = fake(t, { ...base, "/releases/tags/pkg%2Fv1": { tag_name: "pkg/v1", body: "- Better reports" } });
  const result = await load("a/b", "pkg/v1");
  assert.deepEqual(result.release, { name: "pkg/v1", changes: ["Better reports"], date: "" });
  assert.deepEqual(calls, ["", "/languages", "/releases/tags/pkg%2Fv1"]);
  assert.equal(result.avatar, null);
  assert.equal(result.shot, null);
});

test("empty changes only for a real tag, never guess when missing or rate limited", async (t) => {
  const calls = fake(t, { ...base, "/git/ref/tags/v1": { ref: "refs/tags/v1" }, "/releases/tags/v3": 429 });
  assert.deepEqual((await load("a/b", "v1")).release.changes, []);
  await assert.rejects(load("a/b", "v2"), /noTag/);
  await assert.rejects(load("a/b", "v3"), /limit/);
  assert.ok(!calls.includes("/git/ref/tags/v3"));
});

test("GIF LZW survives all code sizes and dictionary resets", () => {
  let seed = 51;
  const pixels = Uint8Array.from({ length: 48000 }, () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) >>> 24);
  const bytes = compress(pixels);
  const table = Array.from({ length: 256 }, (_, i) => [i]), decoded = [];
  let size = 9, bit = 0, last, clears = 0;
  while (bit < bytes.length * 8) {
    let code = 0;
    for (let i = 0; i < size; i++, bit++) code |= (bytes[bit >> 3] >> (bit & 7) & 1) << i;
    if (code === 257) break;
    if (code === 256) {
      clears++;
      size = 9;
      table.length = 258;
      last = null;
      continue;
    }
    const group = table[code] || [...last, last[0]];
    decoded.push(...group);
    if (last) table.push([...last, group[0]]);
    if (table.length === 1 << size && size < 12) size++;
    last = group;
  }
  assert.ok(clears > 1);
  assert.deepEqual(Uint8Array.from(decoded), pixels);
});

test("every locale has release and GIF controls", () => {
  for (const words of Object.values(WORDS)) {
    assert.match(words.gif, /GIF/);
    for (const key of ["sample", "edit", "original", "noTag", "play", "pause", "preview"]) assert.ok(words[key]);
  }
});
