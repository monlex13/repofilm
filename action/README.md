# A GIF for each GitHub release

Copy [this workflow](../.github/workflows/release-gif.yml) into your repository as `.github/workflows/release-gif.yml`. Include it in the commit you release.

```yaml
name: Release GIF
on:
  release:
    types: [published]
permissions:
  contents: write
jobs:
  gif:
    runs-on: ubuntu-24.04
    timeout-minutes: 5
    steps:
      - uses: monlex13/repofilm@v1.0.4
```

Publish a release in the GitHub web interface. Under **Assets**, look for `repofilm.gif` once the job finishes. It loops silently at 640 × 360 for up to eight seconds. To show a specific GIF in your README, copy its download link from **Assets** and use `![Release highlights](YOUR_LINK)`.

Write three short bullets in the release notes. The film uses the first three distinct ones, or short paragraphs if there are no bullets. Without notes you get the tag and project name. To edit the text or download an MP4, [open the release link in repofilm](https://monlex13.github.io/repofilm/).

## What the workflow can change

- The runner uses Chrome and the bundled fonts. It does not check out your code. No separate account, personal token or rendering service is needed.
- For Chinese, Japanese, Korean or Thai text, repofilm checks the runner's fonts. If needed, it downloads Ubuntu's Noto packages into a temporary directory. No administrator access is needed. The package request contains no release text.
- The built-in GitHub token needs `contents: write` to attach a file. The action only reads the current release and uploads a new asset. A rerun keeps an existing `repofilm.gif`.
- This workflow targets GitHub.com and releases that allow new attachments. [Immutable releases](https://docs.github.com/en/code-security/concepts/supply-chain-security/immutable-releases) cannot accept a file after publication.
- Publishing from another workflow with the default GitHub token [does not trigger a new release workflow](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow). The example is for releases published directly on GitHub.
