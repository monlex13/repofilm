[English](../../README.md) | 简体中文 | [繁體中文](README.zh-TW.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Português](README.pt-BR.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Deutsch](README.de.md) | [Nederlands](README.nl.md) | [Polski](README.pl.md) | [Türkçe](README.tr.md) | [Русский](README.ru.md) | [Українська](README.uk.md) | [Bahasa Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [हिन्दी](README.hi.md) | [العربية](README.ar.md) | [فارسی](README.fa.md) | [ไทย](README.th.md)

# 给任意 GitHub 仓库做一个发布视频

粘贴一个 GitHub 链接，就能得到一个 MP4 格式的发布视频，全程在浏览器里生成。

**试一试：https://monlex13.github.io/repofilm/**

让 Claude Code 或 Codex 为公开的 GitHub 项目生成三个尺寸的 MP4。用以下命令安装技能。需要 Node.js 22.12+ 和 Chrome。

```sh
npx -y skills add monlex13/repofilm --skill repofilm -a claude-code -a codex -y
```

[![用 repofilm 生成的视频](../skill.gif)](../skill.mp4)

[MP4](../skill.mp4) · [CLI](../../README.md#make-your-first-film) · [Linux / macOS](../../README.md#skill-limitations)

## [试用版本视频](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

粘贴 GitHub 发布页链接。可以编辑前三条不同的更新，若标签没有发布说明则自行填写。

`github.com/owner/repo/releases/tag/v1.0.0`

下载最长 8 秒的无声 GIF 用于 README，或下载完整 MP4。

[![use-by v0.3.0](../version.gif)](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

**[用一个 GitHub Actions 工作流为每次新发布自动添加 GIF](../../action/README.md)**

## 用法

1. 打开 https://monlex13.github.io/repofilm/。
2. 粘贴链接，比如 `github.com/owner/repo`。只写 `owner/repo` 也行。
3. 点 **Make it**（生成）。预览会循环播放，点击画面可以暂停或继续。
4. 选择 **Wide**（横屏，1920x1080）、**Vertical**（竖屏，1080x1920）或 **Square**（方形，1080x1080）。
5. 点 **Sound**（声音），可以在预览里听到音乐。
6. 点 **Download MP4**（下载 MP4）。

`https://monlex13.github.io/repofilm/#owner/repo` 可以直接打开某个仓库的视频。**Copy link to this film**（复制此视频的链接）复制的就是这个地址。

## 视频里有什么

如果你是仓库作者，改进仓库和 README，视频也会跟着变好。

| 场景 | 内容来源 | 何时出现 |
|---|---|---|
| 名称 | 仓库名、所有者及其头像 | 总是出现 |
| 简介 | 仓库描述，最多 26 个单词或 180 个字符 | 有描述时 |
| 图片 | README 里的一张图片 | 有图片符合下面的规则时 |
| 功能 | README 里的条目，最多 4 条 | 找到至少 3 条时 |
| Topics | 仓库的 topics | 没有功能条目，且 topics 至少有 3 个时 |
| 代码 | README 里的一段示例代码 | 有代码块符合下面的规则时 |
| 语言 | GitHub 的语言统计 | 占比超过 1% 的语言不止一种时 |
| Star | star 数 | 达到 10 个 star 时 |
| 贡献者 | 最多 24 位贡献者的头像 | 至少能加载出 5 个头像时 |
| 最新版本 | 最新 release 的 tag 和日期 | 视频仍不足 14 秒时 |
| 始于（年份） | 仓库的创建年份 | 仓库创建超过一年，且视频仍不足 14 秒时 |
| 安装 | README 里的一条安装命令 | 找到命令时 |
| 结尾 | 仓库名称和地址 | 总是出现 |

占比最大的语言还决定视频的主色调。

视频最长 22 秒。内容太多时，按以下顺序删掉场景，直到时长合适：贡献者、语言、topics、最新版本、代码。可展示内容少的仓库，视频会短于 14 秒。

### 图片

- 只看 README 里的前五张图片。徽章、SVG 文件和赞助商图片会跳过。
- 使用第一张尺寸不小于 600x280、且宽高比在 0.8 到 3.2 之间的图片。
- 图片必须是仓库里的文件，或者托管在 GitHub 的某个 `githubusercontent.com` 图片域名上。`github.com/user-attachments` 链接不会读取。

### 功能

按顺序尝试以下位置，第一个能给出至少 3 条的胜出。

1. 以粗体开头的列表项。
2. 标题中含有 "feature"、"highlight" 或 "why " 的章节下的列表项。该章节后面必须还有另一个标题。
3. 以 `<b>` 或 `<strong>` 开头的 HTML 列表项。
4. 表头含有 "feature" 的表格的第一列。

每条需要 4 到 43 个字符。问句、带箭头的条目和以链接地址开头的条目会跳过。代码块里的文字忽略不计。

### 代码

- 带语言标记的围栏代码块。Shell、JSON、YAML、纯文本、diff 之类的代码块会跳过。
- 3 到 12 行，每行最多 64 个字符。
- 更长的代码块会截到 12 行以内，尽量截在括号闭合处。

### 安装

- 以常见命令开头的一行，例如 `npx`、`npm install`、`pip install`、`brew install`、`cargo install`、`go install` 或 `docker run`。前面带 `$` 提示符也可以。
- 最多 64 个字符。
- 优先选用包含仓库名或所有者名的命令。

## 和其他方式对比

| | repofilm | 编程 agent 的视频 skill | 手写 Remotion |
|---|---|---|---|
| 安装 | 不用装，有现代浏览器就行 | 编程 agent、skill 以及 skill 的依赖 | Node.js 和一个 Remotion 项目 |
| 账号或密钥 | 不需要 | agent 通常需要一个 | 在自己电脑上渲染不需要。请查看 Remotion 的许可条款 |
| 做出第一个视频要多久 | 粘贴链接，然后导出 | 配置、写提示词、渲染 | 配置、编写场景、渲染 |
| 可修改的程度 | 很少：画面比例，以及仓库本身写了什么 | 很多，让 agent 改就行 | 全部，改代码 |
| 能做什么 | 一种视频 | 几乎任何视频 | 几乎任何视频 |

如果你想要自己的故事线、设计或素材，请用另外两种方式。

## 做不到的事

- 最多编辑三条更新。修改仅在当前浏览器中生效，不会包含在链接中。
- 没有旁白，也不会录制你的产品运行画面。
- 只能读取公开仓库。
- [GitHub API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) · `owner/repo` × 5 · `owner/repo/releases/tag/v1` × 3 / 4
- 视频自带的文字是英文，例如 "contributors" 和 "Latest release"。
- 竖屏视频里，较宽的图片右侧可能被裁掉。
- MP4 · 需要能用 WebCodecs 编码视频的浏览器。不支持 H.264 时会改用 VP9，有些播放器打不开。
- 文件里的音频是 AAC，不支持 AAC 时用 Opus。如果浏览器两种都无法编码，文件就没有声音。

发布前请确认文字和图片的使用权。

## 隐私

页面向 GitHub API 请求仓库数据，并从 GitHub 的图片域名加载图片。我们没有自己的服务器。视频在你的电脑上生成。页面不存储任何数据。仓库名会出现在地址栏里，所以浏览器历史记录可能会保留它。 最多编辑三条更新。修改仅在当前浏览器中生效，不会包含在链接中。

## 工作原理

- `repo.js` 通过 GitHub 公开 API 读取仓库，挑出视频需要的内容。
- `gif.js` · GIF89a · 640×360 / 360×640 / 360×360 · 10 fps
- `film.js` 在 canvas 上绘制视频。每一帧只取决于时间，所以预览和导出的画面一致。
- `sound.js` 生成配乐。
- `export.js` 用 WebCodecs 以每秒 60 帧编码，再用 mp4-muxer 写出 MP4。
- `index.html` 是页面本身。

纯 ES module，没有构建步骤。

## 本地运行

任意静态文件服务器都可以：

```sh
git clone https://github.com/monlex13/repofilm
cd repofilm
python3 -m http.server 8000
```

然后打开 http://localhost:8000。

## 测试

需要 Node.js 22.12 或更高版本：

```sh
node --test
```

测试没有任何依赖，也不访问网络。

## 许可证

MIT。

第三方组件：

- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.2，MIT
- Bricolage Grotesque，SIL Open Font License 1.1
- JetBrains Mono，SIL Open Font License 1.1
