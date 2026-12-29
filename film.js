// The film is a pure function of time: draw(ctx, t) paints one frame. Preview and export share it.
const COLORS = { JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572A5", Rust: "#dea584", Go: "#00ADD8", C: "#7a7a7a", "C++": "#f34b7d", "C#": "#178600", Java: "#b07219", Kotlin: "#A97BFF", Swift: "#F05138", Ruby: "#cc342d", PHP: "#4F5D95", HTML: "#e34c26", CSS: "#663399", Shell: "#89e051", Vue: "#41b883", Svelte: "#ff3e00", Dart: "#00B4AB", Zig: "#ec915c", Lua: "#3b3bd6", Elixir: "#6e4a7e", Haskell: "#5e5086", Scala: "#c22d40", Dockerfile: "#384d54", "Jupyter Notebook": "#DA5B0B", GDScript: "#355570", Nix: "#7e7eff", SCSS: "#c6538c", Astro: "#ff5a03" };
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const KEYWORDS = new Set("as async await break case catch class const continue def default defer do done echo elif else end enum except export extends false False fi finally fn for from func function go if impl implements import in interface let local match mod module mut new nil None not null of package pass private pub public raise require return select self static struct super switch then this throw trait true True try type use using var void where while with yield".split(" "));
const CJK = "\\p{Script=Han}\\p{Script=Hiragana}\\p{Script=Katakana}\\p{Script=Hangul}ー々";
// A CJK character keeps its closing punctuation, so no line starts with it.
const TOKEN = new RegExp(`(?:[${CJK}][、。，．！？：；）」』】]*|[^\\s${CJK}]+)\\s*`, "gu");
const THAI = /\p{Script=Thai}/u;
const CJK_CHAR = new RegExp(`[${CJK}]`, "u");
const PARTS = /[^\-_./]*[\-_./]+|[^\-_./]+/g;
const RTL = /[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufefc]/;
const SHAPED = /[\u0590-\u0fff\ufb1d-\ufdff\ufe70-\ufefc]/; // letters that can't be drawn one by one
const INK = "#111111", PAPER = "#f6f4ef", WHITE = "#ffffff";

const clamp = (x) => Math.min(1, Math.max(0, x));
const ease = (x) => 1 - (1 - clamp(x)) ** 4;
const slide = (x) => { x = clamp(x); return x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2; };
const mix = (a, b, x) => a + (b - a) * x;
const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const luminance = (hex) => {
  const [r, g, b] = channels(hex).map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
};
const shade = (hex, target, k) => "#" + channels(hex).map((v) => Math.round(mix(v, target, k)).toString(16).padStart(2, "0")).join("");
const textOn = (bg) => (contrast(bg, WHITE) >= contrast(bg, INK) ? WHITE : INK);
function readable(hex) {
  const target = textOn(hex) === WHITE ? 0 : 255;
  while (contrast(hex, textOn(hex)) < 4.5) hex = shade(hex, target, 0.03);
  return hex;
}
function onDark(hex) {
  while (contrast(hex, INK) < 4.5) hex = shade(hex, 255, 0.06);
  return hex;
}
const color = (language) => readable(COLORS[language] || "#8a8f98");
const clean = (text) => String(text || "").replace(/\s+/g, " ").trim();
const graphemes = (text) => Array.from(new Intl.Segmenter().segment(text), (s) => s.segment);
// Thai has no spaces between words, so a phrase may break between dictionary words.
const thaiSegmenter = new Intl.Segmenter("th", { granularity: "word" });
const thaiWords = (text) => Array.from(thaiSegmenter.segment(text), (s) => s.segment);
const write = (ctx, text, x, y) => { ctx.direction = RTL.test(text) ? "rtl" : "ltr"; ctx.fillText(text, x, y); };

export function film(repo, width, height) {
  const tall = height > width, square = width === height, unit = Math.min(width, height) / 1080, pad = 96 * unit, box = width - pad * 2;
  const accent = repo.languages[0] && COLORS[repo.languages[0].title] ? color(repo.languages[0].title) : repo.languages[0] ? color("") : "#ff5a1f";
  const onAccent = textOn(accent), tint = onDark(accent);
  const font = (size, weight = 700, family = "Film") => `${weight} ${size}px ${family}, ${family === "FilmMono" ? "monospace" : "system-ui, sans-serif"}`;

  function wrap(ctx, text, room, soft, force) {
    const lines = [];
    let line = "";
    const wide = (s) => ctx.measureText(s).width > room;
    const push = () => { if (line) lines.push(line); line = ""; };
    const add = (piece, gap) => {
      const next = line ? line + gap + piece : piece;
      if (!wide(next)) { line = next; return; }
      if (!force || !wide(piece)) { push(); line = piece; return; }
      let parts = piece.match(PARTS) || [];
      if (parts.length < 2) parts = graphemes(piece);
      if (parts.length < 2) { push(); line = piece; return; }
      parts.forEach((part, i) => add(part, i ? "" : gap));
    };
    let spaced = false;
    for (const token of text.match(TOKEN) || []) {
      const word = token.trimEnd();
      (THAI.test(word) ? thaiWords(word) : soft ? word.match(PARTS) || [word] : [word]).forEach((part, i) => add(part, !i && spaced ? " " : ""));
      spaced = word !== token;
    }
    push();
    return lines;
  }

  // A lone last word takes the previous line's last word when that evens the line widths. Plain spaced text only.
  function level(ctx, lines, room) {
    if (lines.length < 2) return lines;
    const all = lines.join("");
    if (CJK_CHAR.test(all) || SHAPED.test(all)) return lines;
    const last = lines.at(-1), before = lines.at(-2), cut = before.lastIndexOf(" ");
    if (last.includes(" ") || cut < 1) return lines;
    const moved = [before.slice(0, cut), before.slice(cut + 1) + " " + last], width = (s) => ctx.measureText(s).width;
    if (width(moved[1]) > room) return lines;
    const spread = (list) => Math.max(...list.map(width)) - Math.min(...list.map(width));
    const next = [...lines.slice(0, -2), ...moved];
    return spread(next) < spread(lines) ? next : lines;
  }

  // Largest size at which the words fit the box. Words are broken only at the least size.
  function fit(ctx, text, room, tallest, most, { least = 30 * unit, weight = 700, family = "Film", soft = false, even = false } = {}) {
    for (let size = most; ; size *= 0.94) {
      ctx.font = font(size, weight, family);
      const lines = wrap(ctx, text, room, soft, size <= least);
      if (size < 2 || (lines.length * size * 1.08 <= tallest && lines.every((l) => ctx.measureText(l).width <= room))) {
        return { size, lines: even && size > least && lines.join(" ") === text ? level(ctx, lines, room) : lines };
      }
    }
  }

  // Draws fitted lines so that the last baseline lands on y.
  const stack = (ctx, { size, lines }, x, y, leading = 1.08) => lines.forEach((line, i) => write(ctx, line, x, y - (lines.length - 1 - i) * size * leading));

  function round(ctx, picture, x, y, size) {
    ctx.save(); ctx.beginPath(); ctx.arc(x + size / 2, y + size / 2, size / 2, 0, 7); ctx.clip(); ctx.drawImage(picture, x, y, size, size); ctx.restore();
  }

  const make = (key, seconds, bg, paint) => ({ key, seconds, bg, paint });
  let scenes = [];
  const scene = (...args) => scenes.push(make(...args));

  const name = clean(repo.name);

  scene("name", 2.4, accent, (ctx, t, dx) => {
    const fitted = fit(ctx, name, box, height * 0.55, 430 * unit, { soft: tall || square }), { size, lines } = fitted;
    ctx.fillStyle = onAccent; ctx.textBaseline = "alphabetic";
    let order = 0;
    lines.forEach((line, row) => {
      const y = height - pad - (lines.length - 1 - row) * size * 1.02 - size * 0.12;
      let before = "";
      for (const letter of SHAPED.test(line) ? [line] : graphemes(line)) {
        const up = ease((t - 0.1 - order++ * Math.min(0.028, 0.9 / name.length)) / 0.7);
        const x = pad + dx + ctx.measureText(before).width;
        ctx.save(); ctx.beginPath(); ctx.rect(0, y - size * 1.02, width, size * 1.34); ctx.clip();
        write(ctx, letter, x, y + (1 - up) * size * 1.35); ctx.restore();
        before += letter;
      }
    });
    const face = 120 * unit, left = pad + (repo.avatar ? face + 32 * unit : 0);
    ctx.globalAlpha = ease((t - 0.35) / 0.6);
    if (repo.avatar) round(ctx, repo.avatar, pad + dx, pad, face);
    const owner = fit(ctx, clean(repo.owner), width - pad - left, face, 52 * unit, { weight: 500 });
    ctx.textBaseline = "middle";
    stack(ctx, owner, left + dx, pad + face / 2 + 3 * unit + ((owner.lines.length - 1) * owner.size * 1.08) / 2);
  });

  const about = clean(repo.about);
  if (about) {
    const words = about.split(" ");
    let text = words.slice(0, 26).join(" ");
    const letters = graphemes(text);
    if (letters.length > 180) text = letters.slice(0, 180).join("");
    if (text !== about) text += "…";
    const count = (text.match(TOKEN) || []).length;
    scene("about", 1.5 + Math.min(3.4, count * 0.17), PAPER, (ctx, t, dx) => {
      const { size, lines } = fit(ctx, text, box, height - pad * 2.4, 260 * unit);
      ctx.fillStyle = INK; ctx.textBaseline = "alphabetic";
      const step = Math.min(0.13, 2.8 / count);
      let index = 0;
      lines.forEach((line, row) => {
        const y = height - pad - size * 0.22 - (lines.length - 1 - row) * size * 1.08;
        let before = "";
        for (const token of SHAPED.test(line) ? [line] : line.match(TOKEN) || []) {
          const age = (t - 0.1 - index++ * step) / 0.5;
          if (age > 0) { ctx.globalAlpha = clamp(age * 2.5); write(ctx, token.trimEnd(), pad + dx + ctx.measureText(before).width, y + (1 - ease(age)) * size * 0.35); }
          before += token;
        }
      });
    });
  }

  if (repo.shot && repo.shot.naturalWidth && repo.shot.naturalHeight) {
    const w = repo.shot.naturalWidth, h = repo.shot.naturalHeight, banner = w / h > 2.2;
    scene("shot", 3.2, banner ? PAPER : INK, (ctx, t) => {
      const rise = (1 - ease(t / 0.8)) * height * 0.7;
      if (banner) {
        const dw = width * 0.78, dh = (dw * h) / w;
        ctx.drawImage(repo.shot, pad + (width * 0.03 * t) / 3.2, (height - dh) / 2 + rise, dw, dh);
        return;
      }
      const room = tall ? pad * 0.6 : pad, grow = mix(1, 1.05, t / 3.2);
      const scale = Math.min((width - room * 2) / w, (height - room * 2) / h);
      let bw = w * scale, bh = h * scale, source = w;
      if (tall && bh < height / 2) { bw = width - room * 2; bh = height / 2; source = (bw * h) / bh; }
      const dw = bw * grow, dh = bh * grow, x = (width - dw) / 2, y = (height - dh) / 2 + rise;
      ctx.save(); ctx.beginPath(); ctx.rect(x, y, dw, dh); ctx.clip(); ctx.fillStyle = WHITE; ctx.fillRect(x, y, dw, dh); ctx.drawImage(repo.shot, 0, 0, source, h, x, y, dw, dh); ctx.restore();
    });
  }

  const features = repo.features.map(clean).filter(Boolean);
  const topics = repo.topics.map(clean).filter(Boolean);
  if (features.length) {
    const n = features.length;
    scene("features", 1.1 + n * 0.75, PAPER, (ctx, t, dx) => {
      const step = height / n;
      const size = Math.min(...features.map((title) => fit(ctx, title, box, step * 0.72, Math.min(step * 0.52, 150 * unit), { least: 44 * unit }).size));
      features.forEach((title, i) => {
        const age = (t - i * 0.55) / 0.55;
        if (age <= 0) return;
        const wipe = slide(age), current = i === Math.min(n - 1, Math.floor((t + 0.0001) / 0.55));
        ctx.font = font(size);
        const lines = wrap(ctx, title, box, false, true);
        ctx.fillStyle = current ? accent : PAPER; ctx.fillRect(0, i * step, width * wipe, step + 1);
        ctx.save(); ctx.beginPath(); ctx.rect(0, i * step, width * wipe, step); ctx.clip();
        ctx.fillStyle = current ? onAccent : INK; ctx.textBaseline = "middle";
        lines.forEach((line, row) => write(ctx, line, pad + dx, i * step + step / 2 + (row - (lines.length - 1) / 2) * size * 1.08 + size * 0.04));
        ctx.restore();
      });
    });
  } else if (topics.length >= 3) {
    const list = topics.slice(0, tall ? 8 : 6);
    scene("topics", 1.25 + list.length * 0.23, PAPER, (ctx, t, dx) => {
      const step = (height - pad * 2) / list.length;
      ctx.textBaseline = "middle";
      list.forEach((topic, i) => {
        const { size, lines } = fit(ctx, topic, box, step * 0.95, Math.min(step * 0.88, 280 * unit), { least: 44 * unit });
        const longest = Math.max(...lines.map((l) => ctx.measureText(l).width));
        const x = mix(i % 2 ? width : -longest - pad, pad, slide((t + 0.06 - i * 0.055) / 0.39)) + dx;
        ctx.fillStyle = INK;
        lines.forEach((line, row) => write(ctx, line, x, pad + step * (i + 0.5) + (row - (lines.length - 1) / 2) * size * 1.08));
      });
    });
  }

  if (repo.code && repo.code.lines.length) {
    const rows = repo.code.lines.map((line) => line.replace(/\t/g, "  "));
    const dashes = /^(lua|sql|haskell|hs|elm|ada)$/i.test(repo.code.language);
    const syntax = new RegExp(`("(?:\\\\.|[^"\\\\])*"?|'(?:\\\\.|[^'\\\\])*'|\`(?:\\\\.|[^\`\\\\])*\`?)|((?<=^|[\\s;{}()])(?://|/\\*|<!--|#(?=\\s|$)${dashes ? "|--" : ""}).*|^\\s*\\*(?=\\s|/|$).*)|([A-Za-z_]\\w*)|([^"'\`A-Za-z_/#<*\\-]+|.)`, "g");
    scene("code", Math.max(2.6, 1.4 + rows.length * 0.3), INK, (ctx, t, dx) => {
      ctx.font = font(100, 500, "FilmMono");
      const longest = Math.max(1, ...rows.map((row) => ctx.measureText(row).width));
      const size = Math.min((box / longest) * 100, (height - pad * 2) / (rows.length * 1.45), 130 * unit);
      ctx.font = font(size, 500, "FilmMono"); ctx.textBaseline = "alphabetic"; ctx.direction = "ltr";
      rows.forEach((row, i) => {
        const age = (t - 0.15 - i * 0.25) / 0.35;
        if (age <= 0) return;
        const y = height - pad - size * 0.3 - (rows.length - 1 - i) * size * 1.45 + (1 - ease(age)) * size * 0.4;
        ctx.globalAlpha = clamp(age * 2);
        let before = "";
        for (const [token, string, comment, word] of row.matchAll(syntax)) {
          const x = pad + dx + ctx.measureText(before).width, key = word && KEYWORDS.has(word);
          ctx.fillStyle = string ? tint : comment ? "#85857f" : key ? WHITE : "#c9c9c4";
          ctx.fillText(token, x, y);
          if (key) ctx.fillText(token, x + 0.5 * unit, y);
          before += token;
        }
      });
    });
  }

  if (repo.languages.length > 1) scene("languages", 2.3, INK, (ctx, t, dx) => {
    let from = 0;
    const stacked = tall || square, span = stacked ? height : width, shares = repo.languages.map((l) => Math.max(0.075, l.share)), sum = shares.reduce((a, b) => a + b, 0);
    repo.languages.forEach((l, i) => {
      const part = (shares[i] / sum) * span, open = slide((t - i * 0.09) / 0.75), c = color(l.title);
      ctx.fillStyle = c;
      if (stacked) ctx.fillRect(0, from, width * open, part + 1); else ctx.fillRect(from, height * (1 - open), part + 1, height * open);
      ctx.save(); ctx.beginPath(); if (stacked) ctx.rect(0, from, width * open, part); else ctx.rect(from, 0, part, height); ctx.clip();
      ctx.globalAlpha = clamp((t - 0.5 - i * 0.09) / 0.3); ctx.fillStyle = textOn(c); ctx.textBaseline = "alphabetic";
      const label = `${clean(l.title)} ${l.share < 0.1 ? (l.share * 100).toFixed(1) : Math.round(l.share * 100)}%`;
      const { size, lines } = fit(ctx, label, (stacked ? width : height) - pad * 2, part * 0.9, Math.min(part * 0.62, 190 * unit));
      if (!stacked) { ctx.translate(from + part / 2, height - pad); ctx.rotate(-Math.PI / 2); }
      lines.forEach((line, row) => write(ctx, line, (stacked ? pad : 0) + dx, (stacked ? from + part / 2 : 0) + (row - (lines.length - 1) / 2) * size * 1.08 + size * 0.35));
      ctx.restore(); from += part;
    });
  });

  if (repo.stars >= 10) scene("stars", 2.9, accent, (ctx, t, dx) => {
    // One dot per star, or per 10, 100, 1000 when there are too many to draw.
    let each = 1; while (repo.stars / each > 2500) each *= 10;
    const dots = Math.floor(repo.stars / each), columns = Math.ceil(Math.sqrt((dots * width) / height)), cell = Math.min(width / columns, 90 * unit), count = slide(t / 1.9);
    const across = Math.max(1, Math.floor(width / cell));
    ctx.fillStyle = onAccent; ctx.globalAlpha = 0.2;
    ctx.beginPath();
    for (let i = 0; i < dots * count; i++) {
      const x = ((i % across) + 0.5) * (width / across), y = height - (Math.floor(i / across) + 0.5) * cell;
      ctx.moveTo(x + cell * 0.28, y); ctx.arc(x, y, cell * 0.28, 0, 7);
    }
    ctx.fill(); ctx.globalAlpha = 1;
    const full = repo.stars.toLocaleString("en-US"), value = Math.round(repo.stars * count).toLocaleString("en-US");
    ctx.font = font(100);
    const digit = Math.max(...Array.from("0123456789", (d) => ctx.measureText(d).width)), comma = ctx.measureText(",").width;
    const slots = Array.from(full, (c) => (c === "," ? comma : digit));
    const size = Math.min((box / slots.reduce((a, b) => a + b, 0)) * 100, height * 0.5), y = height / 2 + size * 0.3;
    ctx.font = font(size); ctx.textBaseline = "alphabetic"; ctx.direction = "ltr";
    // The count fills the final slots from the right, so no digit ever moves sideways.
    let x = pad + dx;
    slots.forEach((slot, i) => {
      const c = value[i - (full.length - value.length)], w = (slot * size) / 100;
      if (c) ctx.fillText(c, x + (w - ctx.measureText(c).width) / 2, y);
      x += w;
    });
    const label = fit(ctx, `${repo.stars === 1 ? "star" : "stars"} on GitHub`, box, height * 0.2, Math.max(56 * unit, size * 0.16), { weight: 500 });
    stack(ctx, label, pad + dx, y + Math.max(90 * unit, size * 0.27));
  });

  if (repo.faces.length >= 5) scene("people", 2.2, PAPER, (ctx, t, dx) => {
    const n = repo.faces.length, columns = square ? (n > 12 ? 6 : 4) : tall ? (n > 12 ? 4 : 3) : n > 16 ? 8 : n > 8 ? 6 : 4, rows = Math.ceil(n / columns);
    const cell = Math.min(box / columns, (height - pad * 2 - 170 * unit) / rows);
    repo.faces.forEach((face, i) => {
      const s = ease((t - i * 0.035) / 0.5) * cell * 0.86, shift = (cell * 0.86 - s) / 2;
      if (s > 1) round(ctx, face, pad + dx + (i % columns) * cell + shift, pad + Math.floor(i / columns) * cell + shift, s);
    });
    const label = fit(ctx, `${repo.crowd}${repo.more ? "+" : ""} contributors`, box, 130 * unit, 84 * unit);
    ctx.fillStyle = INK; ctx.textBaseline = "alphabetic"; ctx.globalAlpha = clamp((t - 0.4) / 0.4);
    stack(ctx, label, pad + dx, height - pad);
  });

  const install = clean(repo.install);
  if (install) scene("install", 1.5 + install.length * 0.035, INK, (ctx, t, dx) => {
    const { size, lines } = fit(ctx, install, box - 80 * unit, (height - pad * 2) / 1.3, 130 * unit, { weight: 500, family: "FilmMono" });
    let left = Math.max(0, Math.floor((t - 0.25) / 0.035)), placed = false;
    ctx.textBaseline = "middle";
    lines.forEach((line, row) => {
      const y = height / 2 + (row - (lines.length - 1) / 2) * size * 1.4, letters = graphemes(line), part = letters.slice(0, left).join("");
      ctx.fillStyle = WHITE; write(ctx, part, pad + dx, y);
      const here = !placed && (left < letters.length || row === lines.length - 1);
      if (here) {
        placed = true;
        const typing = left < letters.length;
        if (typing || Math.floor(t * 2) % 2 === 0) { ctx.fillStyle = tint; ctx.fillRect(pad + dx + ctx.measureText(part).width + size * 0.12, y - size * 0.55, size * 0.55, size * 1.1); }
      }
      left = Math.max(0, left - letters.length);
    });
  });

  scene("end", 2.6, accent, (ctx, t, dx) => {
    const show = ease(t / 0.7), title = fit(ctx, name, box, height * 0.4, 240 * unit);
    ctx.fillStyle = onAccent; ctx.textBaseline = "alphabetic"; ctx.globalAlpha = clamp(t / 0.3);
    stack(ctx, title, pad + dx, height / 2 + ((title.lines.length - 1) / 2) * title.size * 1.08 + title.size * 0.2 + (1 - show) * 80 * unit);
    const url = fit(ctx, `github.com/${clean(repo.full)}`, box, height * 0.2, 64 * unit, { least: 40 * unit, weight: 500 });
    ctx.globalAlpha = clamp((t - 0.4) / 0.4);
    stack(ctx, url, pad + dx, height - pad);
  });

  const total = () => scenes.reduce((sum, s) => sum + s.seconds, 0);
  const beforeClose = (extra) => scenes.splice(scenes.findIndex((s) => s.key === "install" || s.key === "end"), 0, extra);

  const release = clean(repo.release?.name);
  if (release && total() < 14) {
    const [year, month, day] = String(repo.release.date || "").slice(0, 10).split("-").map(Number);
    const date = year && MONTHS[month - 1] && day ? `${day} ${MONTHS[month - 1]} ${year}` : "";
    beforeClose(make("release", 2.4, PAPER, (ctx, t, dx) => {
      const title = fit(ctx, release, box, height * 0.5, 360 * unit, { soft: tall || square });
      ctx.fillStyle = INK; ctx.textBaseline = "alphabetic";
      stack(ctx, title, pad + dx, height - pad - 230 * unit + (1 - ease(t / 0.7)) * height * 0.5);
      ctx.globalAlpha = clamp((t - 0.35) / 0.4); ctx.font = font(64 * unit, 500);
      write(ctx, "Latest release", pad + dx, height - pad - 90 * unit);
      write(ctx, date, pad + dx, height - pad);
    }));
  }

  const born = String(repo.created || "").match(/^\d{4}/)?.[0];
  if (born && total() < 14) beforeClose(make("age", 2.2, INK, (ctx, t, dx) => {
    const title = fit(ctx, `Since ${born}`, box, height * 0.6, 420 * unit);
    ctx.fillStyle = WHITE; ctx.textBaseline = "alphabetic";
    stack(ctx, title, pad + dx, height - pad - title.size * 0.12 + (1 - ease(t / 0.7)) * height * 0.6);
  }));

  for (const key of ["people", "languages", "topics", "release", "code"]) if (total() > 22) scenes = scenes.filter((s) => s.key !== key);

  // A selected tag gets its own sequence. Nothing from today's README is attributed to it.
  const changes = repo.release?.changes;
  if (changes) {
    const end = scenes.at(-1), tag = clean(repo.release.name);
    const notes = changes.map(clean).filter(Boolean).slice(0, 3);
    const badge = (ctx, text, x, y, room) => {
      const label = fit(ctx, text, room, 88 * unit, 46 * unit, { weight: 500, family: "FilmMono" });
      stack(ctx, label, x, y);
    };
    scenes = [];
    scene("version", 2.8, accent, (ctx, t, dx) => {
      ctx.fillStyle = onAccent;
      ctx.textBaseline = "alphabetic";
      badge(ctx, repo.full, pad + dx, pad + 54 * unit, box * 0.9);
      const step = box / 10;
      for (let i = 0; i < 10; i++) {
        const rise = 0.32 + 0.68 * ease((t - i * 0.065) / 0.72);
        ctx.fillRect(pad + i * step, height * 0.48, step * 0.74, -rise * height * (0.04 + 0.18 * (i / 9) ** 2));
      }
      const title = fit(ctx, tag, box, height * 0.34, 340 * unit, { soft: true });
      stack(ctx, title, pad + dx, height - pad - title.size * 0.12 - (1 - ease(t / 0.6)) * 52 * unit);
    });
    notes.forEach((text, i) => {
      const fg = i % 2 ? INK : PAPER;
      scene("change", 3.4 + Math.min(1.6, text.length / 60), i % 2 ? PAPER : INK, (ctx, t, dx) => {
        ctx.fillStyle = fg;
        ctx.textBaseline = "alphabetic";
        badge(ctx, `${name} / ${tag}`, pad + dx, pad + 54 * unit, box * 0.8);
        const size = 94 * unit;
        ctx.fillStyle = accent;
        ctx.fillRect(width - pad - size, pad - 16 * unit, size, size);
        ctx.fillStyle = onAccent;
        ctx.font = font(58 * unit);
        write(ctx, String(i + 1), width - pad - size / 2 - ctx.measureText(String(i + 1)).width / 2, pad + 51 * unit);
        ctx.fillStyle = fg;
        const title = fit(ctx, text, box, height * 0.54, 160 * unit, { even: true });
        const y = height * 0.52 + title.size * (0.32 + (title.lines.length - 1) * 0.54);
        stack(ctx, title, pad + dx, y + (1 - ease((t - 0.15) / 0.55)) * height * 0.19);
        const span = (box + 16 * unit) / notes.length;
        notes.forEach((_, j) => {
          ctx.globalAlpha = j > i ? 0.2 : 1;
          ctx.fillRect(pad + j * span, height - pad, span - 16 * unit, 14 * unit);
        });
      });
    });
    scenes.push(end);
  }

  // What is left is nudged toward the 14 to 22 second window.
  const length = total(), pace = length > 22 ? 22 / length : Math.min(1.2, Math.max(1, 14 / length));
  let start = 0;
  for (const s of scenes) { s.seconds *= pace; s.start = start; start += s.seconds; }
  const cut = 0.42; // each scene pushes the previous one up

  function show(ctx, s, t, top, left = 0) {
    ctx.save();
    ctx.translate(left, top);
    ctx.beginPath(); ctx.rect(0, 0, width, height); ctx.clip();
    ctx.fillStyle = s.bg; ctx.fillRect(0, 0, width, height);
    // A slow drift keeps a settled scene alive.
    s.paint(ctx, t, (width * 0.008 * t) / s.seconds);
    ctx.restore();
  }

  return {
    seconds: start,
    cuts: scenes.map((s) => s.start),
    draw(ctx, time) {
      const i = Math.max(0, scenes.findLastIndex((s) => time >= s.start)), now = scenes[i], t = time - now.start;
      const push = i ? slide(t / cut) : 1;
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.textAlign = "left";
      if (now.key === "change" && push < 1) {
        const edge = Math.round(width * (1 - push));
        show(ctx, scenes[i - 1], scenes[i - 1].seconds + t, 0, edge - width);
        show(ctx, now, t, 0, edge);
        ctx.fillStyle = accent;
        const stripe = Math.sin(push * Math.PI) * 54 * unit;
        ctx.fillRect(edge - stripe / 2, 0, stripe, height);
      } else {
        if (push < 1) show(ctx, scenes[i - 1], scenes[i - 1].seconds + t, -height * push);
        show(ctx, now, t, height * (1 - push));
      }
      ctx.restore();
    },
  };
}
