// Reads what the film needs from GitHub's public API. No token, no server.
const API = "https://api.github.com/repos/";

export function parse(text) {
  const match = text.trim().match(/^(?:(?:https?:\/\/)?(?:www\.)?github\.com\/)?([\w.-]+)\/([\w.-]+?)(?:\.git)?(?:[/?#].*)?$/i);
  return match && `${match[1]}/${match[2]}`;
}

// A release URL must never silently become a film about a different version.
export function target(text) {
  const name = parse(text);
  if (!name || name.split("/").some((part) => /^\.+$/.test(part))) return null;
  const path = text.trim().split(/[?#]/)[0].replace(/^(?:https?:\/\/)?(?:www\.)?github\.com\//i, "");
  const suffix = path.split("/").slice(2).join("/");
  if (!/^releases\/tag(?:\/|$)/.test(suffix)) return { name, tag: "" };
  try {
    const tag = decodeURIComponent(suffix.slice("releases/tag/".length).replace(/\/$/, ""));
    if (!tag || tag.length > 255 || /[\s\\\x00-\x1f\x7f]/.test(tag) || tag.split("/").some((part) => !part || /^\.+$/.test(part))) return null;
    return { name, tag };
  } catch {
    return null;
  }
}

export function highlights(body) {
  const { prose } = split((body || "").slice(0, 32000));
  const bullets = [], paragraphs = [];
  for (const raw of prose.split("\n")) {
    const line = raw.trim();
    if (!line || /^(?:#|>|<|\||---|!\[|\[?https?:|[*_ ]*full changelog\b)/i.test(line)) continue;
    const bullet = /^(?:[-*+]|\d+[.)])\s+/;
    const item = plain(line.slice(0, 500).replace(bullet, ""))
      .replace(/\s+by @[\w-]+(?:\s+in\s+.*)?$/i, "").replace(/\s*https?:\/\/\S+/g, "").trim();
    // Two CJK characters can be a complete change, such as 导出 (export).
    if (item.length < 4 && !/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]{2}/u.test(item)) continue;
    const chars = Array.from(item);
    const short = chars.length > 96 ? chars.slice(0, 95).join("").trimEnd() + "…" : item;
    (bullet.test(line) ? bullets : paragraphs).push(short);
  }
  return [...new Set(bullets.length ? bullets : paragraphs)].slice(0, 3);
}

async function version(name, tag) {
  const encoded = encodeURIComponent(tag);
  try {
    const data = await get(`${name}/releases/tags/${encoded}`);
    return { name: data.tag_name, date: data.published_at || "", changes: highlights(data.body) };
  } catch (error) {
    if (error.message !== "missing") throw error;
    // A Git tag may exist without a GitHub Release. Leave the text to the author.
    try {
      await get(`${name}/git/ref/tags/${encoded}`);
    } catch (cause) {
      if (cause.message === "missing") throw new Error("noTag");
      throw cause;
    }
    return { name: tag, date: "", changes: [] };
  }
}

async function get(path) {
  const response = await fetch(API + path, { headers: { Accept: "application/vnd.github+json" } });
  if (response.ok) return response.json();
  if (response.status === 404) throw new Error("missing");
  if (response.status === 403 || response.status === 429) throw new Error("limit");
  throw new Error(`GitHub answered ${response.status}. Try again.`);
}

const optional = (path) => get(path).catch(() => null);

function image(url) {
  return new Promise((resolve) => {
    const picture = new Image();
    picture.crossOrigin = "anonymous";
    const timer = setTimeout(() => resolve(null), 9000);
    picture.onload = () => { clearTimeout(timer); resolve(picture); };
    picture.onerror = () => { clearTimeout(timer); resolve(null); };
    picture.src = url;
  });
}

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: "\"", "#39": "'", nbsp: " " };

const plain = (text) => text
  .replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]*)\](?:\([^)]*\)|\[[^\]]*\])/g, "$1").replace(/<[^>]+>/g, "")
  .replace(/[#*\d]\uFE0F?\u20E3/g, "").replace(/[*_`~]/g, "").replace(/:[a-z0-9_+-]+:/g, "")
  .replace(/\p{Extended_Pictographic}[\p{Emoji_Modifier}\uFE0F]*\u200D?|\p{Regional_Indicator}|\uFE0F/gu, "")
  .replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_, key) => ENTITIES[key]).replace(/\s+/g, " ").trim();

// Separates fenced blocks from the text around them, leaving out HTML comments.
function split(readme) {
  const blocks = [];
  const prose = [];
  let block = null;
  let comment = false;
  for (let line of readme.split(/\r?\n/)) {
    if (block) {
      const end = line.match(/^[ \t]*(`{3,}|~{3,})[ \t]*$/);
      if (end && end[1].startsWith(block.fence)) block = null;
      else block.lines.push(line);
      continue;
    }
    if (comment) {
      const end = line.indexOf("-->");
      if (end < 0) continue;
      line = line.slice(end + 3);
      comment = false;
    }
    line = line.replace(/<!--.*?-->/g, "");
    const open = line.search(/(?<!`)<!--/);
    if (open >= 0) {
      line = line.slice(0, open);
      comment = true;
    }
    const start = line.match(/^[ \t]*(?:(`{3,})([^`]*)|(~{3,})(.*))$/);
    if (start) {
      const info = (start[2] ?? start[4]).trim().replace(/^\{\.?/, "");
      block = { fence: start[1] || start[3], language: info.split(/[\s,{}]/)[0].toLowerCase(), lines: [] };
      blocks.push(block);
      prose.push("");
      continue;
    }
    prose.push(line);
  }
  return { blocks, prose: prose.join("\n") };
}

const NOT_CODE = new Set(["", "sh", "bash", "shell", "console", "zsh", "powershell", "text", "diff", "mermaid", "json", "yaml", "toml", "ini", "env",
  "yml", "txt", "plaintext", "ps1", "pwsh", "shellsession", "shell-session", "sh-session", "jsonc", "json5", "dotenv"]);
const HASH_COMMENTS = new Set(["python", "py", "ruby", "rb", "r", "elixir", "ex", "perl", "julia", "nim", "crystal", "coffee"]);

// How many brackets are still open after each line. Brackets in strings and comments don't count.
function depths(lines, language) {
  const comment = HASH_COMMENTS.has(language) ? "#.*" : "\\/\\/.*|\\/\\*.*?\\*\\/";
  const skip = new RegExp(`"(?:\\\\.|[^"\\\\])*"|\`(?:\\\\.|[^\`\\\\])*\`|(?<![\\w&<])'(?:\\\\.|[^'\\\\])*'|${comment}`, "g");
  let depth = 0;
  return lines.map((line) => {
    for (const mark of line.replace(skip, "")) {
      if ("([{".includes(mark)) depth++;
      else if (")]}".includes(mark)) depth--;
    }
    return depth;
  });
}

function trimBlank(lines) {
  const first = lines.findIndex((line) => line.trim());
  const last = lines.findLastIndex((line) => line.trim());
  return first < 0 ? [] : lines.slice(first, last + 1);
}

export function codeSample(readme) {
  for (const { language, lines } of split(readme).blocks) {
    if (NOT_CODE.has(language)) continue;
    let kept = trimBlank(lines.map((line) => line.replace(/\t/g, "  ").trimEnd()));
    const indent = Math.min(...kept.filter(Boolean).map((line) => line.length - line.trimStart().length));
    kept = kept.map((line) => line.slice(indent));
    if (kept.length > 12) {
      const open = depths(kept.slice(0, 12), language);
      const end = open[11] > 0 ? open.findLastIndex((depth) => depth <= 0) + 1 : 12;
      kept = trimBlank(kept.slice(0, end));
    }
    if (kept.length >= 3 && kept.every((line) => line.length <= 64)) return { language, lines: kept };
  }
  return null;
}

const clean = (text) => plain(text)
  .replace(/^(?:\d+\s*[.):]|\d+\s+[-–—]|\d+(?:\.\d+)+)\s+/, "")
  .replace(/[:.–—-]+$/, "").trim();

const pick = (list) => [...new Set(list.map(clean))].filter((t) => t.length > 3 && t.length < 44 && !/^https?:|[→»›]|\?$/.test(t)).slice(0, 4);

const cells = (row) => row.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/);

function tableItems(text) {
  const lines = text.split("\n");
  const found = [];
  for (let i = 0; i + 1 < lines.length; i++) {
    const rule = lines[i + 1];
    if (!lines[i].includes("|") || !rule.includes("|") || !/^\s*\|?(?:\s*:?-+:?\s*\|)*(?:\s*:?-+:?\s*)?$/.test(rule)) continue;
    if (!cells(lines[i]).some((cell) => /feature/i.test(cell))) continue;
    for (let row = i + 2; row < lines.length && lines[row].includes("|"); row++) found.push(cells(lines[row])[0]);
  }
  return found;
}

// Bold list items are the usual way to write features. The other rules follow, from most to least reliable.
export function features(readme) {
  const text = split(readme).prose;
  const rules = [
    () => [...text.matchAll(/^\s*(?:[-*+]|\d+\.)\s+(?:\p{Extended_Pictographic}\uFE0F?\s*)?(?:\*\*|__)(.+?)(?:\*\*|__)/gmu)].map((m) => m[1]),
    () => {
      const section = text.match(/^#{1,4}[^\n]*(?:feature|highlight|why )[^\n]*\n([\s\S]*?)(?=^#{1,4}\s)/im);
      return section ? [...section[1].matchAll(/^\s*[-*+]\s+(.+)$/gm)].map((m) => m[1]) : [];
    },
    () => [...text.matchAll(/<li\b[^>]*>\s*(?:<p\b[^>]*>\s*)?(?:(?:\p{Extended_Pictographic}|\uFE0F|\u200D|:[\w+-]+:)\s*)*<(b|strong)\b[^>]*>([\s\S]*?)<\/\1>/giu)].map((m) => m[2]),
    () => tableItems(text),
  ];
  for (const rule of rules) {
    const items = pick(rule());
    if (items.length >= 3) return items;
  }
  return [];
}

export function install(readme, name, owner) {
  const text = readme.replace(/\r/g, "").replace(/<!--[\s\S]*?-->/g, "");
  const lines = text.matchAll(/^[ \t>]*(?:\$[ \t]*|%[ \t]+)?((?:npx|bunx|uvx|npm (?:install|i|create|init)|pnpm create|bun create|pnpm add|yarn add|bun add|pip3? install|pipx install|uv (?:add|tool install)|brew install|cargo (?:install|add)|go (?:install|get)|gem install|composer require|docker run|dotnet add package|winget install)[ \t]+)([^\n`]+)$/gm);
  const found = [...lines].map(([, tool, rest]) => {
    const target = rest.replace(/\s+#.*$/, "").trim();
    return { command: tool + target, target: target.toLowerCase() };
  }).filter(({ command, target }) => target && command.length <= 64 && !command.endsWith("\\"));
  const names = [name, owner].filter(Boolean).map((word) => word.toLowerCase());
  const own = found.find(({ target }) => names.some((word) => target.includes(word)));
  return (own || found[0])?.command || "";
}

export function githubImage(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password && !url.port &&
      /^(raw|user-images|private-user-images|avatars|camo)[.]githubusercontent[.]com$/.test(url.hostname);
  } catch {
    return false;
  }
}

function pictures(readme, repo, branch) {
  const found = [...readme.matchAll(/!\[[^\]]*\]\(\s*<?([^)\s>]+)[^)]*\)|<img[^>]+src=["']([^"']+)["']/gi)].map((m) => m[1] || m[2]);
  return found.filter((url) => !/shields\.io|badge|star-history|contrib\.rocks|opencollective|\.svg(\?|$)|sponsor/i.test(url)).map((url) => {
    const blob = url.match(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/(?:blob|raw)\/(.+?)(?:\?.*)?$/);
    if (blob) return `https://raw.githubusercontent.com/${blob[1]}/${blob[2]}`;
    return /^https?:/.test(url) ? url : `https://raw.githubusercontent.com/${repo}/${branch}/${url.replace(/^\.?\//, "")}`;
  }).filter(githubImage).slice(0, 5);
}

function decode(file) {
  try {
    return new TextDecoder().decode(Uint8Array.from(atob(file.content.replace(/\s/g, "")), (c) => c.charCodeAt(0)));
  } catch {
    return "";
  }
}

export async function load(name, tag = "", { images = true, imageLoader = image } = {}) {
  const repo = await get(name);
  const [languages, people, file, latest] = await Promise.all(tag ? [
    optional(`${name}/languages`), null, null, version(name, tag),
  ] : [
    optional(`${name}/languages`), optional(`${name}/contributors?per_page=24`), optional(`${name}/readme`), optional(`${name}/releases/latest`),
  ]);
  const readme = decode(file);
  const total = Object.values(languages || {}).reduce((a, b) => a + b, 0);
  const listed = Array.isArray(people) ? people : [];
  const crowd = listed.filter((p) => p.type === "User");
  const [avatar, faces, shots] = images ? await Promise.all([
    tag ? null : imageLoader(repo.owner.avatar_url + "&s=400"),
    Promise.all(crowd.slice(0, 24).map((p) => imageLoader(p.avatar_url + "&s=160"))),
    Promise.all(pictures(readme, repo.full_name, repo.default_branch).map((url) => imageLoader(url))),
  ]) : [null, [], []];
  return {
    name: repo.name, owner: repo.owner.login, full: repo.full_name,
    about: plain(repo.description || ""), stars: repo.stargazers_count || 0, forks: repo.forks_count || 0,
    languages: Object.entries(languages || {}).map(([title, bytes]) => ({ title, share: bytes / total })).filter((l) => l.share > 0.01).sort((a, b) => b.share - a.share).slice(0, 5),
    features: features(readme), install: install(readme, repo.name, repo.owner.login), code: codeSample(readme),
    license: repo.license?.spdx_id !== "NOASSERTION" ? repo.license?.spdx_id || "" : "",
    topics: (repo.topics || []).slice(0, 8),
    release: tag ? latest : latest?.tag_name ? { name: latest.tag_name, date: latest.published_at || latest.created_at || "" } : null,
    created: Date.now() - Date.parse(repo.created_at) > 366 * 864e5 ? repo.created_at : "", // young repos have no age to show
    avatar, faces: faces.filter(Boolean), crowd: crowd.length, more: listed.length === 24,
    shot: shots.find((s) => s && s.naturalWidth >= 600 && s.naturalHeight >= 280 && s.naturalWidth / s.naturalHeight < 3.2 && s.naturalWidth / s.naturalHeight > 0.8) || null,
  };
}
