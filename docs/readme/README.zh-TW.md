[English](../../README.md) | [简体中文](README.zh-CN.md) | 繁體中文 | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Português](README.pt-BR.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Deutsch](README.de.md) | [Nederlands](README.nl.md) | [Polski](README.pl.md) | [Türkçe](README.tr.md) | [Русский](README.ru.md) | [Українська](README.uk.md) | [Bahasa Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [हिन्दी](README.hi.md) | [العربية](README.ar.md) | [فارسی](README.fa.md) | [ไทย](README.th.md)

# 幫任何 GitHub repo 做一支發布影片

貼上 GitHub 連結，就能拿到一支 MP4 發布影片，全程在瀏覽器裡製作。

**試試看：https://monlex13.github.io/repofilm/**

請 Claude Code 或 Codex 為公開的 GitHub 專案製作三種尺寸的 MP4。執行以下指令安裝技能。需要 Node.js 22.12+ 和 Chrome。

```sh
npx -y skills add monlex13/repofilm --skill repofilm -a claude-code -a codex -y
```

[![用 repofilm 做出的影片](../skill.gif)](../skill.mp4)

[MP4](../skill.mp4) · [CLI](../../README.md#make-your-first-film) · [Linux / macOS](../../README.md#skill-limitations)

## [試用版本影片](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

貼上 GitHub 版本發布頁面的連結。可編輯前三項不同的更新，若標籤沒有版本說明則自行填寫。

`github.com/owner/repo/releases/tag/v1.0.0`

下載最長 8 秒的無聲 GIF 放進 README，或下載完整 MP4。

[![use-by v0.3.0](../version.gif)](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

**[用一個 GitHub Actions 工作流程為每個新版本自動附加 GIF](../../action/README.md)**

## 使用方式

1. 開啟 https://monlex13.github.io/repofilm/。
2. 貼上連結，例如 `github.com/owner/repo`。只打 `owner/repo` 也可以。
3. 按 **Make it**（製作）。預覽會循環播放，點一下畫面可以暫停或播放。
4. 選擇 **Wide**（橫式，1920x1080）、**Vertical**（直式，1080x1920）或 **Square**（方形，1080x1080）。
5. 按 **Sound**（聲音），就能在預覽中聽到音樂。
6. 按 **Download MP4**（下載 MP4）。

`https://monlex13.github.io/repofilm/#owner/repo` 可以直接開啟影片。**Copy link to this film**（複製這支影片的連結）複製的就是這個網址。

## 影片裡有什麼

如果你是 repo 的作者，改善 repo 和 README，影片也會跟著變好。

| 場景 | 內容來源 | 何時出現 |
|---|---|---|
| 名稱 | repo 名稱、擁有者和擁有者的頭像 | 一定出現 |
| 簡介 | repo 的描述，最多 26 個單字或 180 個字元 | 有描述時 |
| 圖片 | README 裡的一張圖片 | 有圖片符合下述規則時 |
| 功能 | README 裡的項目，最多 4 個 | 找到至少 3 個項目時 |
| Topics | repo 的 topics | 沒有功能項目，且至少有 3 個 topics 時 |
| 程式碼 | README 裡的一段範例程式碼 | 有區塊符合下述規則時 |
| 語言 | GitHub 的語言統計 | 占比超過 1% 的語言不只一種時 |
| Star | star 數 | 有 10 個 star 以上時 |
| 貢獻者 | 最多 24 位 contributor 的頭像 | 至少成功載入 5 個頭像時 |
| 最新版本 | 最新 release 的 tag 和日期 | 影片仍不到 14 秒時 |
| 始於（年份） | repo 建立的年份 | repo 建立超過一年，且影片仍不到 14 秒時 |
| 安裝 | README 裡的一行安裝指令 | 找到指令時 |
| 結尾 | repo 的名稱和網址 | 一定出現 |

占比最高的語言也決定影片的主色。

影片最長 22 秒。內容太多時，會依下列順序拿掉場景，直到長度符合：貢獻者、語言、topics、最新版本、程式碼。沒什麼內容可展示的 repo，影片會短於 14 秒。

### 圖片

- 只考慮 README 裡的前五張圖片。徽章、SVG 檔和贊助商圖片會略過。
- 採用第一張至少 600x280、且寬高比在 0.8 到 3.2 之間的圖片。
- 圖片必須是 repo 裡的檔案，或放在 GitHub 的某個 `githubusercontent.com` 圖片主機上。不會讀取 `github.com/user-attachments` 連結。

### 功能

依序嘗試下列位置，第一個能提供至少 3 個項目的就採用。

1. 以粗體開頭的清單項目。
2. 標題含有 "feature"、"highlight" 或 "why " 的段落裡的清單項目。該段落後面必須還有另一個標題。
3. 以 `<b>` 或 `<strong>` 開頭的 HTML 清單項目。
4. 表頭含有 "feature" 的表格的第一欄。

每個項目需要 4 到 43 個字元。問句、含箭頭的項目、以連結網址開頭的項目會略過。程式碼區塊裡的文字不算。

### 程式碼

- 有標示語言的 fenced code block。Shell、JSON、YAML、純文字、diff 等類似區塊會略過。
- 3 到 12 行，每行最多 64 個字元。
- 較長的區塊會裁到 12 行以內，盡量裁在括號都閉合的地方。

### 安裝

- 以常見指令開頭的一行，例如 `npx`、`npm install`、`pip install`、`brew install`、`cargo install`、`go install` 或 `docker run`。前面有 `$` 提示字元也可以。
- 最多 64 個字元。
- 優先採用有寫到 repo 名稱或擁有者名稱的指令。

## 與其他做法比較

| | repofilm | coding agent 的影片 skill | 自己寫 Remotion |
|---|---|---|---|
| 安裝 | 不用裝，有新版瀏覽器就行 | coding agent、skill 以及 skill 需要的東西 | Node.js 和一個 Remotion 專案 |
| 帳號或金鑰 | 不需要 | 通常 agent 需要一組 | 在自己電腦上 render 不需要。請確認 Remotion 的授權條款 |
| 做出第一支影片要花的工夫 | 貼上連結，然後匯出 | 設定、下 prompt、render | 設定、撰寫場景、render |
| 可修改的程度 | 很少：畫面比例，以及 repo 本身寫了什麼 | 很多，請 agent 改就行 | 全部，用程式碼改 |
| 能做什麼 | 一種影片 | 幾乎任何影片 | 幾乎任何影片 |

如果你想要自己的故事、設計或素材，請用另外兩種做法。

## 做不到的事

- 最多編輯三項更新。修改僅在目前的瀏覽器中生效，不會包含在連結中。
- 沒有旁白，也不會錄下你的產品實際操作畫面。
- 只能讀取公開的 repo。
- [GitHub API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) · `owner/repo` × 5 · `owner/repo/releases/tag/v1` × 3 / 4
- 影片自行加上的文字是英文，例如 "contributors" 和 "Latest release"。
- 在直式影片中，較寬的圖片右側可能被裁掉。
- MP4 · 需要能用 WebCodecs 編碼影片的瀏覽器。無法使用 H.264 時會改用 VP9，有些播放器打不開。
- 檔案裡的聲音是 AAC，無法使用 AAC 時則是 Opus。如果瀏覽器兩種都無法編碼，檔案就沒有聲音。

發布前請確認文字和圖片的使用權。

## 隱私

頁面向 GitHub API 取得 repo 資料，並從 GitHub 的圖片主機載入圖片。我們沒有自己的伺服器。影片在你的電腦上製作。頁面不儲存任何資料。repo 名稱會放進網址列，所以瀏覽器的歷史紀錄可能會留下它。 最多編輯三項更新。修改僅在目前的瀏覽器中生效，不會包含在連結中。

## 運作原理

- `repo.js` 透過 GitHub 公開 API 讀取 repo，挑出影片需要的內容。
- `gif.js` · GIF89a · 640×360 / 360×640 / 360×360 · 10 fps
- `film.js` 在 canvas 上繪製影片。每個影格只取決於時間，所以預覽和匯出的畫面相同。
- `sound.js` 產生配樂。
- `export.js` 用 WebCodecs 以每秒 60 個影格編碼，再用 mp4-muxer 寫出 MP4。
- `index.html` 是網頁本體。

單純的 ES module，沒有建置步驟。

## 在本機執行

任何靜態檔案伺服器都可以：

```sh
git clone https://github.com/monlex13/repofilm
cd repofilm
python3 -m http.server 8000
```

接著開啟 http://localhost:8000。

## 測試

需要 Node.js 22.12 以上版本：

```sh
node --test
```

測試沒有任何相依套件，也不會連網。

## 授權

MIT。

第三方元件：

- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.2，MIT
- Bricolage Grotesque，SIL Open Font License 1.1
- JetBrains Mono，SIL Open Font License 1.1
