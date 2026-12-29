[English](../../README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | 日本語 | [한국어](README.ko.md) | [Español](README.es.md) | [Português](README.pt-BR.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Deutsch](README.de.md) | [Nederlands](README.nl.md) | [Polski](README.pl.md) | [Türkçe](README.tr.md) | [Русский](README.ru.md) | [Українська](README.uk.md) | [Bahasa Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [हिन्दी](README.hi.md) | [العربية](README.ar.md) | [فارسی](README.fa.md) | [ไทย](README.th.md)

# どの GitHub リポジトリでも紹介動画を作成

GitHub のリンクを貼ると、リリース紹介動画が MP4 で手に入ります。動画はブラウザ内で作られます。

**試す: https://monlex13.github.io/repofilm/**

Claude Code または Codex に公開 GitHub プロジェクトの動画を依頼できます。次のコマンドでスキルを導入すると、3 サイズの MP4 を作れます。Node.js 22.12 以上と Chrome が必要です。

```sh
npx -y skills add monlex13/repofilm --skill repofilm -a claude-code -a codex -y
```

[![repofilm で作った動画](../skill.gif)](../skill.mp4)

[MP4](../skill.mp4) · [CLI](../../README.md#make-your-first-film) · [Linux / macOS](../../README.md#skill-limitations)

## [リリース動画を試す](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

GitHub リリースのリンクを貼り付けます。重複を除いた最初の3項目を編集できます。説明のないタグなら自分で入力します。

`github.com/owner/repo/releases/tag/v1.0.0`

README 用に最長8秒の無音 GIF、または完全版の MP4 をダウンロードできます。

[![use-by v0.3.0](../version.gif)](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

**[GitHub Actions のワークフロー 1 つで新しいリリースに毎回 GIF を添付する](../../action/README.md)**

## 使い方

1. https://monlex13.github.io/repofilm/ を開きます。
2. `github.com/owner/repo` のようなリンクを貼ります。`owner/repo` だけでもかまいません。
3. **Make it**（作成）を押します。プレビューはループ再生されます。クリックで一時停止と再生を切り替えます。
4. **Wide**（横長、1920x1080）、**Vertical**（縦長、1080x1920）、**Square**（正方形、1080x1080）から選びます。
5. **Sound**（音声）を押すと、プレビューで音楽が聞けます。
6. **Download MP4**（MP4 をダウンロード）を押します。

`https://monlex13.github.io/repofilm/#owner/repo` を開くと、そのまま動画が表示されます。**Copy link to this film**（この動画のリンクをコピー）でこのアドレスをコピーできます。

## 動画に入る内容

リポジトリの作者であれば、リポジトリと README を改善することで動画もよくなります。

| シーン | 元になる情報 | 表示される条件 |
|---|---|---|
| 名前 | リポジトリ名、オーナーとそのアバター | 常に |
| 概要 | リポジトリの説明文、最大 26 単語または 180 文字 | 説明文がある |
| 画像 | README 内の画像 | 下記の条件を満たす画像がある |
| 機能 | README から最大 4 項目 | 3 項目以上見つかる |
| トピック | リポジトリの topics | 機能の項目がなく、topics が 3 つ以上ある |
| コード | README 内のコード例 | 下記の条件を満たすブロックがある |
| 言語 | GitHub の言語統計 | 1% を超える言語が 2 つ以上ある |
| Star | star 数 | 10 star 以上 |
| コントリビューター | 最大 24 人のコントリビューターのアイコン | アイコンが 5 つ以上読み込める |
| 最新リリース | 最新リリースのタグと日付 | 動画がまだ 14 秒未満 |
| 開始年 | リポジトリが作られた年 | 作成から 1 年以上たっていて、動画がまだ 14 秒未満 |
| インストール | README 内のインストールコマンド 1 つ | コマンドが見つかる |
| エンディング | リポジトリの名前とアドレス | 常に |

割合が最も大きい言語によって、メインカラーも決まります。

動画は最長 22 秒です。内容が多すぎる場合は、収まるまで次の順にシーンを削ります: コントリビューター、言語、トピック、最新リリース、コード。見せる内容が少ないリポジトリでは、動画は 14 秒より短くなります。

### 画像

- README の最初の 5 枚の画像が候補です。バッジ、SVG ファイル、スポンサー画像は除外します。
- 600x280 以上で、幅を高さで割った値が 0.8 から 3.2 の最初の画像を使います。
- リポジトリ内のファイルか、GitHub の `githubusercontent.com` 系の画像ホストにある画像に限ります。`github.com/user-attachments` のリンクは読み込みません。

### 機能

次の場所を順に調べ、3 項目以上が最初に得られたものを採用します。

1. 太字で始まるリスト項目。
2. 見出しに "feature"、"highlight"、"why " のいずれかを含むセクションのリスト項目。そのセクションの後に別の見出しが必要です。
3. `<b>` か `<strong>` で始まる HTML のリスト項目。
4. ヘッダーに "feature" を含む表の 1 列目。

各項目は 4 文字から 43 文字である必要があります。疑問文、矢印を含む項目、リンクのアドレスで始まる項目は除外します。コードブロック内のテキストは無視します。

### コード

- 言語指定のあるフェンスコードブロック。シェル、JSON、YAML、プレーンテキスト、diff などのブロックは除外します。
- 3 行から 12 行で、各行は 64 文字以内。
- これより長いブロックは 12 行以内に切り詰めます。可能であれば括弧が閉じている位置で切ります。

### インストール

- `npx`、`npm install`、`pip install`、`brew install`、`cargo install`、`go install`、`docker run` などの既知のコマンドで始まる行。先頭に `$` プロンプトがあってもかまいません。
- 64 文字以内。
- リポジトリ名かオーナー名を含むコマンドを優先します。

## ほかの方法との比較

| | repofilm | コーディングエージェント用の動画スキル | Remotion を自分で書く |
|---|---|---|---|
| インストール | 不要、最新のブラウザだけ | コーディングエージェント、スキル、スキルが必要とするもの | Node.js と Remotion プロジェクト |
| アカウントやキー | 不要 | 通常はエージェント用に 1 つ | 自分のマシンでレンダリングするなら不要。Remotion のライセンス条項は確認してください |
| 最初の動画ができるまで | リンクを貼ってエクスポート | セットアップ、プロンプト入力、レンダリング | セットアップ、シーンの実装、レンダリング |
| 変更できる範囲 | わずか: 画面の形と、リポジトリに書く内容 | 広い。エージェントに頼む | すべて。コードで変更 |
| 作れるもの | 1 種類の動画 | ほぼどんな動画でも | ほぼどんな動画でも |

独自のストーリー、デザイン、映像素材を使いたい場合は、ほかの 2 つの方法を選んでください。

## できないこと

- 変更点を3つまで編集できます。編集内容はこのブラウザー内に留まり、リンクには含まれません。
- ナレーションはなく、製品を操作している様子の録画もしません。
- 読めるのは公開リポジトリだけです。
- [GitHub API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) · `owner/repo` × 5 · `owner/repo/releases/tag/v1` × 3 / 4
- 動画側で追加する "contributors" や "Latest release" などの文言は英語です。
- 縦長の動画では、横に広い画像の右側が切れることがあります。
- MP4 · WebCodecs で動画をエンコードできるブラウザが必要です。H.264 が使えない環境では VP9 を使いますが、再生できないプレーヤーもあります。
- ファイルの音声は AAC で、AAC が使えない場合は Opus です。ブラウザがどちらもエンコードできないと、ファイルは無音になります。

公開前にテキストと画像の利用権を確認してください。

## プライバシー

ページは GitHub の API にリポジトリの情報を問い合わせ、GitHub の画像ホストから画像を読み込みます。こちらのサーバーはありません。動画はあなたのコンピューター上で作られます。ページは何も保存しません。リポジトリ名はアドレスバーに入るため、ブラウザの履歴に残ることがあります。 変更点を3つまで編集できます。編集内容はこのブラウザー内に留まり、リンクには含まれません。

## 仕組み

- `repo.js` は GitHub の公開 API でリポジトリを読み、動画に必要な情報を選びます。
- `gif.js` · GIF89a · 640×360 / 360×640 / 360×360 · 10 fps
- `film.js` は canvas に動画を描画します。フレームは時刻だけで決まるので、プレビューとエクスポートは同じ絵になります。
- `sound.js` はサウンドトラックを生成します。
- `export.js` は WebCodecs で毎秒 60 フレームをエンコードし、mp4-muxer で MP4 を書き出します。
- `index.html` はページ本体です。

素の ES モジュールで、ビルド手順はありません。

## ローカルで動かす

静的ファイルサーバーなら何でも使えます:

```sh
git clone https://github.com/monlex13/repofilm
cd repofilm
python3 -m http.server 8000
```

その後、http://localhost:8000 を開きます。

## テスト

Node.js 22.12 以降が必要です:

```sh
node --test
```

テストに依存パッケージはなく、ネットワークも使いません。

## ライセンス

MIT。

サードパーティ:

- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.2、MIT
- Bricolage Grotesque、SIL Open Font License 1.1
- JetBrains Mono、SIL Open Font License 1.1
