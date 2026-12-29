# repofilm

**“Make a video for this project.”** Install the skill for Claude Code and Codex.

```sh
npx -y skills add monlex13/repofilm --skill repofilm -a claude-code -a codex -y
```

[![Six project trailers showing names, screenshots and GitHub stars](docs/skill.gif)](docs/skill.mp4)

Example films made from public GitHub data. Not affiliated with these projects.

[Watch the six-film montage](docs/skill.mp4) · [Try it in your browser](https://monlex13.github.io/repofilm/) · [Skill instructions](skills/repofilm/SKILL.md)

## Make your first film

Open a new assistant session in the project and ask **“Make a video for pallets/flask.”** You can also paste a GitHub release URL. To run it directly from the project directory, use

```sh
node .agents/skills/repofilm/scripts/repofilm.mjs pallets/flask
```

One run creates a fresh `repofilm-*` folder and prints the paths to `wide.mp4` (1920×1080), `vertical.mp4` (1080×1920) and `square.mp4` (1080×1080). Add `--size square` to make just one or `--out my-film` to name a new folder. Existing folders are never overwritten.

English | [简体中文](docs/readme/README.zh-CN.md) | [繁體中文](docs/readme/README.zh-TW.md) | [日本語](docs/readme/README.ja.md) | [한국어](docs/readme/README.ko.md) | [Español](docs/readme/README.es.md) | [Português](docs/readme/README.pt-BR.md) | [Français](docs/readme/README.fr.md) | [Italiano](docs/readme/README.it.md) | [Deutsch](docs/readme/README.de.md) | [Nederlands](docs/readme/README.nl.md) | [Polski](docs/readme/README.pl.md) | [Türkçe](docs/readme/README.tr.md) | [Русский](docs/readme/README.ru.md) | [Українська](docs/readme/README.uk.md) | [Bahasa Indonesia](docs/readme/README.id.md) | [Tiếng Việt](docs/readme/README.vi.md) | [हिन्दी](docs/readme/README.hi.md) | [العربية](docs/readme/README.ar.md) | [فارسی](docs/readme/README.fa.md) | [ไทย](docs/readme/README.th.md)

## [Try a release](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

Paste a GitHub Release URL to make a film about that version. Start with the first three distinct bullets or write your own. A tag without notes starts with empty fields.

`github.com/owner/repo/releases/tag/v1.0.0`

Export a silent GIF up to 8 seconds long for your README, or download the full MP4.

[![use-by v0.3.0](docs/version.gif)](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

**[Add a GIF to every new release with one GitHub Actions workflow](action/README.md)**

## How to use it

1. Open https://monlex13.github.io/repofilm/.
2. Paste a link such as `github.com/owner/repo`. `owner/repo` works too.
3. Press **Make it**. The preview plays in a loop. Click it to pause or play.
4. Choose **Wide** (1920x1080), **Vertical** (1080x1920) or **Square** (1080x1080).
5. Press **Sound** to hear the music in the preview.
6. Press **Download MP4**.

`https://monlex13.github.io/repofilm/#owner/repo` opens a film directly. **Copy link to this film** copies that address.

## What goes into the film

If you are the author of a repo, you can improve its film by improving the repo and its README.

| Scene | Where it comes from | When it shows |
|---|---|---|
| Name | Repo name, owner and owner's avatar | Always |
| About | The repo description, up to 26 words or 180 characters | There is a description |
| Picture | A picture from the README | A picture passes the rules below |
| Features | Up to 4 items from the README | At least 3 items are found |
| Topics | Repo topics | No features, and at least 3 topics |
| Code | A code sample from the README | A block passes the rules below |
| Languages | GitHub's language statistics | More than one language is over 1% |
| Stars | Star count | 10 stars or more |
| People | Faces of up to 24 contributors | At least 5 faces load |
| Latest release | Tag and date of the latest release | The film is still under 14 seconds |
| Since (year) | The year the repo was created | The repo is over a year old and the film is still under 14 seconds |
| Install | One install command from the README | A command is found |
| End | Name and address of the repo | Always |

The largest language also sets the main color.

A film is kept to 22 seconds at most. When there is too much, scenes are dropped in this order until it fits: people, languages, topics, latest release, code. A repo with little to show gets a film shorter than 14 seconds.

### Picture

- The first five pictures in the README are considered. Badges, SVG files and sponsor images are skipped.
- The first one that is at least 600x280, with width divided by height between 0.8 and 3.2, is used.
- It must be a file in the repo or be hosted on one of GitHub's `githubusercontent.com` image hosts. `github.com/user-attachments` links are not read.

### Features

These places are tried in order. The first one that gives at least 3 items wins.

1. List items that start in bold.
2. List items under a heading that contains "feature", "highlight" or "why ". Another heading must follow the section.
3. HTML list items that start with `<b>` or `<strong>`.
4. The first column of a table that has "feature" in its header.

Each item needs 4 to 43 characters. Questions, items with arrows and items that start with a link address are skipped. Text inside code blocks is ignored.

### Code

- A fenced block with a language tag. Shell, JSON, YAML, plain text, diffs and similar blocks are skipped.
- 3 to 12 lines, each at most 64 characters.
- A longer block is cut to 12 lines or fewer, at a point where the brackets are closed if possible.

### Install

- A line that starts with a known command, such as `npx`, `npm install`, `pip install`, `brew install`, `cargo install`, `go install` or `docker run`. A `$` prompt is fine.
- At most 64 characters.
- A command that names the repo or its owner is preferred.

## Compared with other ways

| | repofilm | A video skill for a coding agent | Remotion by hand |
|---|---|---|---|
| Install | Nothing, a current browser | A coding agent, the skill and what the skill needs | Node.js and a Remotion project |
| Account or key | None | Usually one for the agent | None to render on your own computer. Check Remotion's license terms |
| Time to a first video | Paste a link, then export | Setup, prompting and rendering | Setup, writing the scenes and rendering |
| How much you can change | Little: the shape, and what the repo says | A lot, by asking the agent | Everything, in code |
| What it can make | One kind of film | Almost any film | Almost any film |

If you want a film with your own story, design or footage, use one of the other two.

## Skill limitations

- Tested on Linux and macOS. Windows is untested. Install with Git and npm. Rendering requires Node.js 22.12+ and a local Chrome or Chromium with WebCodecs. Set `REPOFILM_CHROME` to the browser executable if needed.
- The skill reads public repository data through the GitHub API without a token. Rate limits apply. It never runs project code or README commands.
- Pictures come only from approved `githubusercontent.com` hosts. Downloads share an eight-second window and a 12 MiB budget, with at most 4 MiB per file. Redirects, unsupported images and failed downloads are skipped. The film may omit a picture or contributor scene.
- The skill renders MP4 at 30 fps. Use the browser for GIFs or a live preview. Check fonts, pictures and the right to share them before publishing.

## What it can't do

- Edit up to three changes. Your edits stay in this browser and are left out of the link.
- It has no voiceover and does not record your product in use.
- It reads public repos only.
- [GitHub API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) · `owner/repo` × 5 · `owner/repo/releases/tag/v1` × 3 / 4
- The words the film adds, such as "contributors" and "Latest release", are in English.
- In a vertical film, a wide picture may be cropped on the right.
- MP4 · It needs a browser that can encode video with WebCodecs. Where H.264 is not available it uses VP9, which some players can't open.
- Sound in the file is AAC, or Opus where AAC is not available. If the browser can encode neither, the file has no sound.

Check your rights to the text and images before sharing.

## Privacy

The page asks GitHub's API for the repo and loads pictures from GitHub's image hosts. There is no server of ours. The video is made on your computer. The page stores nothing. The repo name goes into the address bar, so your browser history may keep it. Edit up to three changes. Your edits stay in this browser and are left out of the link.

## How it works

- `repo.js` reads the repo from GitHub's public API and picks what the film needs.
- `gif.js` · GIF89a · 640×360 / 360×640 / 360×360 · 10 fps
- `film.js` draws the film on a canvas. A frame depends only on the time, so the preview and the export show the same picture.
- `sound.js` generates the soundtrack.
- `export.js` encodes 60 frames a second with WebCodecs and writes the MP4 with mp4-muxer.
- `index.html` is the page.

Plain ES modules, no build step.

## Run it yourself

Any static file server will do:

```sh
git clone https://github.com/monlex13/repofilm
cd repofilm
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Tests

With Node.js 22.12 or later:

```sh
node --test
```

The tests have no dependencies and don't use the network.

## Sample credits

The opening montage uses short excerpts from six local renders. Each tile shows a different project. The fzf and DB Browser for SQLite clips use saved public metadata and README pictures. Star counts reflect the render date and animate up to the recorded value. Project names, logos and README images belong to their respective owners.

[Plotly.js](https://github.com/plotly/plotly.js) · [Typst](https://github.com/typst/typst) · [Helix](https://github.com/helix-editor/helix) · [DB Browser for SQLite](https://github.com/sqlitebrowser/sqlitebrowser) · [Hoppscotch](https://github.com/hoppscotch/hoppscotch) · [fzf](https://github.com/junegunn/fzf)

## License

MIT.

Parts from others:

- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.2, MIT
- Bricolage Grotesque, SIL Open Font License 1.1
- JetBrains Mono, SIL Open Font License 1.1
