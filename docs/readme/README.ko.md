[English](../../README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [日本語](README.ja.md) | 한국어 | [Español](README.es.md) | [Português](README.pt-BR.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Deutsch](README.de.md) | [Nederlands](README.nl.md) | [Polski](README.pl.md) | [Türkçe](README.tr.md) | [Русский](README.ru.md) | [Українська](README.uk.md) | [Bahasa Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [हिन्दी](README.hi.md) | [العربية](README.ar.md) | [فارسی](README.fa.md) | [ไทย](README.th.md)

# 어떤 GitHub 저장소든 출시 영상으로

GitHub 링크를 붙여 넣으면 출시 영상을 MP4로 받을 수 있습니다. 영상은 브라우저에서 만들어집니다.

**사용해 보기: https://monlex13.github.io/repofilm/**

Claude Code 또는 Codex에 공개 GitHub 프로젝트의 영상을 요청하세요. 아래 명령으로 스킬을 설치하면 세 가지 크기의 MP4를 만들 수 있습니다. Node.js 22.12 이상과 Chrome이 필요합니다.

```sh
npx -y skills add monlex13/repofilm --skill repofilm -a claude-code -a codex -y
```

[![repofilm으로 만든 영상](../skill.gif)](../skill.mp4)

[MP4](../skill.mp4) · [CLI](../../README.md#make-your-first-film) · [Linux / macOS](../../README.md#skill-limitations)

## [릴리스 영상 예시 보기](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

GitHub 릴리스 링크를 붙여 넣으세요. 중복을 제외한 첫 세 항목을 편집하거나 설명이 없는 태그라면 직접 입력하세요.

`github.com/owner/repo/releases/tag/v1.0.0`

README용으로 최대 8초 길이의 무음 GIF 또는 전체 MP4를 받으세요.

[![use-by v0.3.0](../version.gif)](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

**[GitHub Actions 워크플로 하나로 새 릴리스마다 GIF 첨부하기](../../action/README.md)**

## 사용법

1. https://monlex13.github.io/repofilm/ 을 엽니다.
2. `github.com/owner/repo` 같은 링크를 붙여 넣습니다. `owner/repo`만 넣어도 됩니다.
3. **Make it**(만들기)을 누릅니다. 미리보기가 반복 재생됩니다. 클릭하면 일시정지하거나 다시 재생합니다.
4. **Wide**(가로, 1920x1080), **Vertical**(세로, 1080x1920) 또는 **Square**(정사각형, 1080x1080)을 고릅니다.
5. **Sound**(소리)를 누르면 미리보기에서 음악이 들립니다.
6. **Download MP4**(MP4 다운로드)를 누릅니다.

`https://monlex13.github.io/repofilm/#owner/repo`로 접속하면 영상이 바로 열립니다. **Copy link to this film**(이 영상의 링크 복사)은 이 주소를 복사합니다.

## 영상에 들어가는 내용

저장소 작성자라면 저장소와 README를 다듬어서 영상도 더 좋게 만들 수 있습니다.

| 장면 | 가져오는 곳 | 표시 조건 |
|---|---|---|
| 이름 | 저장소 이름, 소유자와 소유자의 아바타 | 항상 |
| 소개 | 저장소 설명, 최대 26단어 또는 180자 | 설명이 있을 때 |
| 이미지 | README의 이미지 | 아래 규칙을 통과하는 이미지가 있을 때 |
| 기능 | README의 항목 최대 4개 | 항목을 3개 이상 찾았을 때 |
| 토픽 | 저장소 topics | 기능 항목이 없고 topics가 3개 이상일 때 |
| 코드 | README의 코드 예제 | 아래 규칙을 통과하는 블록이 있을 때 |
| 언어 | GitHub의 언어 통계 | 비중이 1%를 넘는 언어가 둘 이상일 때 |
| Star | star 수 | star가 10개 이상일 때 |
| 기여자 | 최대 24명의 contributor 얼굴 | 얼굴이 5개 이상 로드될 때 |
| 최신 릴리스 | 최신 release의 태그와 날짜 | 영상이 아직 14초 미만일 때 |
| 시작 연도 | 저장소를 만든 연도 | 저장소가 1년 넘었고 영상이 아직 14초 미만일 때 |
| 설치 | README의 설치 명령어 하나 | 명령어를 찾았을 때 |
| 마무리 | 저장소 이름과 주소 | 항상 |

비중이 가장 큰 언어가 메인 색상도 정합니다.

영상은 최대 22초입니다. 내용이 너무 많으면 길이가 맞을 때까지 기여자, 언어, 토픽, 최신 릴리스, 코드 순으로 장면을 뺍니다. 보여 줄 것이 적은 저장소는 영상이 14초보다 짧습니다.

### 이미지

- README의 처음 이미지 다섯 개를 검토합니다. 배지, SVG 파일, 스폰서 이미지는 건너뜁니다.
- 크기가 600x280 이상이고 너비를 높이로 나눈 값이 0.8에서 3.2 사이인 첫 번째 이미지를 사용합니다.
- 저장소 안의 파일이거나 GitHub의 `githubusercontent.com` 이미지 호스트 중 한 곳에 있어야 합니다. `github.com/user-attachments` 링크는 읽지 않습니다.

### 기능

다음 위치를 순서대로 살펴보며, 항목이 처음으로 3개 이상 나오는 곳을 사용합니다.

1. 굵은 글씨로 시작하는 목록 항목.
2. 제목에 "feature", "highlight" 또는 "why "가 들어간 섹션의 목록 항목. 그 섹션 뒤에 다른 제목이 있어야 합니다.
3. `<b>` 또는 `<strong>`으로 시작하는 HTML 목록 항목.
4. 헤더에 "feature"가 있는 표의 첫 번째 열.

각 항목은 4자에서 43자여야 합니다. 질문, 화살표가 있는 항목, 링크 주소로 시작하는 항목은 건너뜁니다. 코드 블록 안의 텍스트는 무시합니다.

### 코드

- 언어 태그가 있는 펜스 코드 블록. 셸, JSON, YAML, 일반 텍스트, diff 같은 블록은 건너뜁니다.
- 3~12줄이며 각 줄은 최대 64자입니다.
- 더 긴 블록은 12줄 이하로 자르며, 가능하면 괄호가 닫힌 지점에서 자릅니다.

### 설치

- `npx`, `npm install`, `pip install`, `brew install`, `cargo install`, `go install`, `docker run`처럼 알려진 명령어로 시작하는 줄. 앞에 `$` 프롬프트가 있어도 됩니다.
- 최대 64자.
- 저장소나 소유자 이름이 들어간 명령어를 우선합니다.

## 다른 방법과 비교

| | repofilm | 코딩 에이전트용 영상 스킬 | Remotion 직접 작성 |
|---|---|---|---|
| 설치 | 없음, 최신 브라우저면 충분 | 코딩 에이전트, 스킬, 스킬에 필요한 것들 | Node.js와 Remotion 프로젝트 |
| 계정 또는 키 | 없음 | 보통 에이전트용으로 하나 필요 | 내 컴퓨터에서 렌더링할 때는 없음. Remotion 라이선스 조건을 확인하세요 |
| 첫 영상까지 걸리는 과정 | 링크 붙여 넣고 내보내기 | 설정, 프롬프트 작성, 렌더링 | 설정, 장면 작성, 렌더링 |
| 바꿀 수 있는 범위 | 적음: 화면 비율, 저장소에 적힌 내용 | 넓음, 에이전트에게 요청 | 전부, 코드로 |
| 만들 수 있는 것 | 한 가지 형식의 영상 | 거의 모든 영상 | 거의 모든 영상 |

직접 구성한 스토리, 디자인, 촬영본이 들어간 영상을 원한다면 나머지 두 방법을 쓰세요.

## 할 수 없는 것

- 변경 사항을 최대 3개까지 편집하세요. 수정 사항은 브라우저에만 남으며 링크에 포함되지 않습니다.
- 내레이션이 없고, 제품을 사용하는 화면을 녹화하지 않습니다.
- 공개 저장소만 읽습니다.
- [GitHub API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) · `owner/repo` × 5 · `owner/repo/releases/tag/v1` × 3 / 4
- "contributors", "Latest release"처럼 영상에 덧붙는 문구는 영어입니다.
- 세로 영상에서는 가로로 넓은 이미지의 오른쪽이 잘릴 수 있습니다.
- MP4 · WebCodecs로 영상을 인코딩할 수 있는 브라우저가 필요합니다. H.264를 쓸 수 없으면 VP9를 사용하는데, 일부 플레이어에서는 열리지 않습니다.
- 파일의 소리는 AAC이며, AAC를 쓸 수 없으면 Opus입니다. 브라우저가 둘 다 인코딩하지 못하면 파일에 소리가 없습니다.

게시 전에 글과 이미지 사용 권한을 확인하세요.

## 개인정보

페이지는 GitHub API에서 저장소 정보를 요청하고 GitHub의 이미지 호스트에서 이미지를 불러옵니다. 저희 서버는 없습니다. 영상은 사용자의 컴퓨터에서 만들어집니다. 페이지는 아무것도 저장하지 않습니다. 저장소 이름은 주소창에 들어가므로 브라우저 방문 기록에 남을 수 있습니다. 변경 사항을 최대 3개까지 편집하세요. 수정 사항은 브라우저에만 남으며 링크에 포함되지 않습니다.

## 동작 방식

- `repo.js`는 GitHub 공개 API로 저장소를 읽고 영상에 필요한 것을 고릅니다.
- `gif.js` · GIF89a · 640×360 / 360×640 / 360×360 · 10 fps
- `film.js`는 canvas에 영상을 그립니다. 프레임은 시간에 의해서만 결정되므로 미리보기와 내보낸 결과가 같은 화면입니다.
- `sound.js`는 사운드트랙을 생성합니다.
- `export.js`는 WebCodecs로 초당 60프레임을 인코딩하고 mp4-muxer로 MP4를 씁니다.
- `index.html`은 페이지입니다.

순수 ES 모듈이며 빌드 단계가 없습니다.

## 직접 실행하기

정적 파일 서버면 무엇이든 됩니다:

```sh
git clone https://github.com/monlex13/repofilm
cd repofilm
python3 -m http.server 8000
```

그런 다음 http://localhost:8000 을 엽니다.

## 테스트

Node.js 22.12 이상이 필요합니다:

```sh
node --test
```

테스트는 의존성이 없고 네트워크를 사용하지 않습니다.

## 라이선스

MIT.

외부 구성 요소:

- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.2, MIT
- Bricolage Grotesque, SIL Open Font License 1.1
- JetBrains Mono, SIL Open Font License 1.1
