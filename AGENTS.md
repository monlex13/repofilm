# repofilm

A GitHub link goes in, a launch video (MP4) comes out. All of it runs in the browser.

The optional GitHub Action in `action/` uses the same renderer in Chrome on a hosted Linux runner. Keep its entry point separate from the website.

The optional skill runs a separate local Chrome process. Keep its entry point in `skills/repofilm/scripts/repofilm.mjs`. Run `node sync-skill.mjs` after editing a shared module, font or license. The installer copies only the skill folder. Change shared files at the root before syncing.

## Files
- `index.html`: page, preview, buttons
- `repo.js`: `parse`, `load`, and README readers (`features`, `install`, `codeSample`)
- `film.js`: `film(repo, width, height)`
- `sound.js`: `soundtrack(movie, sampleRate)`
- `export.js`: `encode`, WebCodecs to MP4
- `words.js`: the page in 21 languages, English is the fallback
- `docs/readme/`: README translations, change them together with README.md
- `vendor/mp4-muxer.mjs`: version 5.2.2, do not edit
- `CONTRACT.md`: full contract, read it first
- `test/`: node:test

## Contract
- `load(name)` returns every field, always: name, owner, full, about, license (strings), stars, forks (numbers),
  languages, features, install, code, topics, release, created, avatar, shot, faces, crowd (number), more (boolean).
- Empty values are "", 0, [] or null, as listed in `CONTRACT.md`.
- `film()` returns `{ seconds, cuts, draw(ctx, t) }`. `cuts` holds scene start times and begins with 0.
- `soundtrack()` resolves to a stereo AudioBuffer exactly `movie.seconds` long.

## Rules
- No server, account, key or build step. Plain ES modules. No new dependencies.
- `draw` is a pure function of time. No Math.random, no Date.now, no state between calls.
- Text from GitHub is untrusted: empty, very long, one long word, right to left, Chinese, emoji. Nothing may overflow the frame.
- Sizes are written for 1920x1080, 1080x1920 and 1080x1080 and scale through `unit`.
- A film with enough content lasts 14 to 22 seconds.

## Style
- Modern JavaScript, double quotes, two spaces, semicolons, short names that say what they hold.
- Comment only what the code can't say.
- Interface English is plain and short. No exclamation marks, no em dashes.

## Test
- `node --test` (Node.js 22.12 or later, no install needed).
- Tests can't see layout. After changing `film.js`, serve this folder with a static server and look at all three shapes.
