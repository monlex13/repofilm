# repofilm

Paste a GitHub link, get a launch video as an MP4 or a short GIF. Everything runs in the visitor's browser: no server, no account, no key, no build step. Plain ES modules, no dependencies except vendor/mp4-muxer.mjs 5.2.2.

The optional agent skill reads public metadata and README text with `load(name, tag, { imageLoader })` in Node.js. The image loader bounds downloads by host, size and time. It opens a temporary Chrome profile and renders three local MP4 files at 30 fps by default. It never writes to GitHub. Its independent copy of the site modules and licenses is checked by `test/skill.test.js`.

The optional GitHub Action reads a published release from the current repository. It renders in Chrome on the runner without checking out the repository, then attaches `repofilm.gif` to that release. It never replaces an existing asset. The website does not load the action or use a token.

`load(name, tag = "")` in repo.js returns this object. Every field is always present.

| field | type | empty value |
|---|---|---|
| name, owner, full, about, license | string | "" |
| stars, forks | number | 0 |
| languages | [{ title, share }], share 0..1, biggest first, at most 5 | [] |
| features | string[], at most 4, each under 44 characters | [] |
| install | string, one shell command, at most 64 characters | "" |
| code | { language, lines: string[] }: a code sample from the README, 3 to 12 lines, each at most 64 characters | null |
| topics | string[], at most 8 | [] |
| release | { name, date }: the latest release for a project, date is ISO. Selected tags add changes (up to three editable strings) | null |
| created | ISO date the repo was created | "" |
| avatar, shot | HTMLImageElement | null |
| faces | HTMLImageElement[], at most 24 | [] |
| crowd | number of faces' owners, more | true when there are more than were loaded |

`film(repo, width, height)` in film.js returns `{ seconds, cuts, draw(ctx, t) }`.
`cuts` is an array of the start time of every scene in seconds, the first is 0.
`draw` is a pure function of time: the same t always paints the same picture. No Math.random, no Date.now, no state between calls. Preview and export both use it.

`soundtrack(movie, sampleRate)` in sound.js returns a Promise of an AudioBuffer, stereo, exactly movie.seconds long.

House rules: modern JavaScript, double quotes, two spaces, semicolons, short names that say what they hold, comments only for what the code can't say. Sizes are written for 1920x1080, 1080x1920 and 1080x1080 and scale through `unit`. English in the interface is plain and short, no exclamation marks, no em dashes.
Text from GitHub is untrusted: it may be empty, very long, one long word, right to left, Chinese, or emoji. Nothing may overflow the frame.
