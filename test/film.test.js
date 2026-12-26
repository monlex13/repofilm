import { test } from "node:test";
import assert from "node:assert/strict";
import { film } from "../film.js";

// A 2D context that records every call. Text width follows character count and font size.
function context() {
  const calls = [], saved = [];
  const state = { font: "10px sans-serif", fillStyle: "#000000", globalAlpha: 1, direction: "ltr", textBaseline: "alphabetic", textAlign: "start" };
  const ctx = {
    calls,
    measureText(text) {
      const size = Number(state.font.match(/([\d.]+)px/)[1]);
      return { width: [...text].length * size * 0.55 };
    },
    save() { saved.push({ ...state }); calls.push(["save"]); },
    restore() { Object.assign(state, saved.pop()); calls.push(["restore"]); },
  };
  for (const key of Object.keys(state)) {
    Object.defineProperty(ctx, key, { get: () => state[key], set: (value) => { state[key] = value; calls.push([key, value]); } });
  }
  for (const method of ["fillText", "beginPath", "rect", "clip", "fill", "fillRect", "drawImage", "translate", "rotate", "arc", "moveTo", "setTransform"]) {
    ctx[method] = (...args) => calls.push([method, ...args]);
  }
  return ctx;
}

const picture = (width, height) => ({ width, height, naturalWidth: width, naturalHeight: height });

const full = {
  name: "repofilm", owner: "monlex13", full: "monlex13/repofilm", license: "MIT",
  about: "A launch video for any GitHub repo, made in your browser.",
  stars: 12345, forks: 678,
  languages: [{ title: "JavaScript", share: 0.8 }, { title: "HTML", share: 0.15 }, { title: "CSS", share: 0.05 }],
  features: ["Runs in the browser", "No account needed", "Wide and vertical", "Exports an MP4"],
  install: "npm install repofilm",
  code: { language: "js", lines: ["const repo = await load(name);", "const movie = film(repo, 1920, 1080);", "movie.draw(ctx, 0);", "// done", "export { movie };"] },
  topics: ["video", "github", "canvas", "webcodecs", "mp4"],
  release: { name: "v1.2.0", date: "2024-05-01T00:00:00Z" },
  created: "2020-01-01T00:00:00Z",
  avatar: picture(400, 400), shot: picture(1280, 720),
  faces: Array.from({ length: 12 }, () => picture(160, 160)), crowd: 12, more: false,
};

const empty = {
  name: "", owner: "", full: "", about: "", license: "", stars: 0, forks: 0, languages: [], features: [], install: "",
  code: null, topics: [], release: null, created: "", avatar: null, shot: null, faces: [], crowd: 0, more: false,
};

const repos = {
  "a full repo": full,
  "a selected release": {
    ...full,
    release: { name: "test/v1.1", changes: ["A".repeat(96), "更快的安装过程", "تصدير الفيديو"] },
  },
  "an empty repo": empty,
  "a one-word 100-character name": { ...full, name: "a".repeat(100), full: `monlex13/${"a".repeat(100)}` },
  "a Chinese description": { ...full, about: "粘贴一个链接，就能得到一段发布视频。全部在浏览器里完成，不需要账号，也不需要密钥。" },
  "an Arabic description": { ...full, about: "فيديو إطلاق لأي مستودع على GitHub يتم إنشاؤه داخل المتصفح بدون حساب" },
  // Little text, so that the languages, people, release and age scenes stay in.
  "a quiet repo": { ...full, about: "", shot: null, features: [], topics: [], code: null, stars: 0, install: "" },
};

function check(calls, time) {
  for (const [method, ...args] of calls) {
    for (const value of args) {
      const bad = typeof value === "number" ? !Number.isFinite(value) : (method === "font" || method === "fillStyle") && value.includes("NaN");
      if (bad) assert.fail(`${method} got ${value} at ${time.toFixed(1)} s`);
    }
  }
}

for (const [label, repo] of Object.entries(repos)) {
  for (const [width, height] of [[1920, 1080], [1080, 1920]]) {
    test(`film of ${label}, ${width}x${height}`, () => {
      const movie = film(repo, width, height);

      assert.ok(movie.seconds > 0 && movie.seconds <= 22.01, `lasts ${movie.seconds}`);
      if (repo !== empty) assert.ok(movie.seconds >= 13.99, `lasts ${movie.seconds}`);

      assert.equal(movie.cuts[0], 0);
      movie.cuts.slice(1).forEach((start, i) => assert.ok(start > movie.cuts[i], "cuts rise"));
      assert.ok(movie.cuts.at(-1) < movie.seconds);

      const paint = (time) => {
        const ctx = context();
        movie.draw(ctx, time);
        return ctx.calls;
      };
      for (let i = 0; i * 0.1 < movie.seconds; i++) {
        const time = i * 0.1, first = paint(time);
        check(first, time);
        paint((time + 3.7) % movie.seconds);
        assert.deepStrictEqual(paint(time), first, `differs at ${time.toFixed(1)} s`);
      }
    });
  }
}
