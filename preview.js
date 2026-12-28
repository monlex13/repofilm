import { film } from "./film.js";

// A snapshot of our public release. The landing page never needs a GitHub request.
export const example = {
  owner: "monlex13", name: "use-by", full: "monlex13/use-by",
  about: "", languages: [], features: [], topics: [], faces: [],
  release: { name: "v0.3.0", changes: [
    "Preview a queue of tasks before spending any credits.",
    "Run tasks that fit the budget exactly.",
    "See which tasks exceed the balance or the spending limit.",
  ] },
};

export function preview(canvas, toggle, seek, clock) {
  const movie = film(example, canvas.width, canvas.height);
  const ctx = canvas.getContext("2d", { alpha: false });
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const time = (t) => "0:" + String(Math.floor(t)).padStart(2, "0");
  const duration = time(Math.ceil(movie.seconds));
  let paused = motion.matches, visible = false, previous, frame;
  let at = paused ? 1.5 : 0.35;
  let labels;
  seek.max = movie.seconds;
  function paint() {
    movie.draw(ctx, at);
    seek.value = at;
    seek.style.setProperty("--progress", at / movie.seconds * 100 + "%");
    const position = time(at) + " / " + duration;
    if (clock.textContent !== position) {
      seek.setAttribute("aria-valuetext", position);
      clock.textContent = position;
    }
  }
  function tick(now) {
    if (previous === undefined || now - previous >= 1000 / 30 - 1) {
      at = (at + (now - (previous ?? now)) / 1000) % movie.seconds;
      previous = now;
      paint();
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    previous = undefined;
    if (visible && !paused && !document.hidden) frame = requestAnimationFrame(tick);
    toggle.dataset.paused = paused;
    if (labels) toggle.setAttribute("aria-label", paused ? labels.play : labels.pause);
  }
  toggle.onclick = canvas.onclick = () => { paused = !paused; sync(); };
  seek.oninput = () => {
    at = Number(seek.value);
    paint();
    sync();
  };
  motion.addEventListener("change", () => { paused = motion.matches; sync(); });
  document.addEventListener("visibilitychange", sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(canvas);
  document.fonts.ready.then(paint);
  paint();
  return (words) => {
    labels = words;
    canvas.setAttribute("aria-label", words.preview + " · use-by v0.3.0");
    seek.setAttribute("aria-label", words.preview);
    sync();
  };
}
