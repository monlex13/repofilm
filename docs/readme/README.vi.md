[English](../../README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Português](README.pt-BR.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Deutsch](README.de.md) | [Nederlands](README.nl.md) | [Polski](README.pl.md) | [Türkçe](README.tr.md) | [Русский](README.ru.md) | [Українська](README.uk.md) | [Bahasa Indonesia](README.id.md) | Tiếng Việt | [हिन्दी](README.hi.md) | [العربية](README.ar.md) | [فارسی](README.fa.md) | [ไทย](README.th.md)

# Video ra mắt cho bất kỳ repo GitHub nào

Dán link GitHub là có video ra mắt dạng MP4, tạo ngay trong trình duyệt.

**Dùng thử: https://monlex13.github.io/repofilm/**

Dùng lệnh sau để cài kỹ năng cho Claude Code và Codex. Kỹ năng tạo ba tệp MP4 từ dự án GitHub công khai. Cần Node.js 22.12+ và Chrome.

```sh
npx -y skills add monlex13/repofilm --skill repofilm -a claude-code -a codex -y
```

[![Video tạo bằng repofilm](../skill.gif)](../skill.mp4)

[MP4](../skill.mp4) · [CLI](../../README.md#make-your-first-film) · [Linux / macOS](../../README.md#skill-limitations)

## [Thử video bản phát hành](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

Dán liên kết bản phát hành GitHub. Sửa ba mục khác nhau đầu tiên hoặc tự điền nếu thẻ không có ghi chú.

`github.com/owner/repo/releases/tag/v1.0.0`

Tải GIF không tiếng dài tối đa 8 giây cho README hoặc bản MP4 đầy đủ.

[![use-by v0.3.0](../version.gif)](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

**[Thêm GIF vào mỗi bản phát hành mới bằng một quy trình GitHub Actions](../../action/README.md)**

## Cách dùng

1. Mở https://monlex13.github.io/repofilm/.
2. Dán link dạng `github.com/owner/repo`. Dùng `owner/repo` cũng được.
3. Bấm **Make it** (Tạo). Bản xem trước phát lặp lại. Click vào đó để tạm dừng hoặc phát tiếp.
4. Chọn **Wide** (Ngang, 1920x1080), **Vertical** (Dọc, 1080x1920) hoặc **Square** (Vuông, 1080x1080).
5. Bấm **Sound** (Âm thanh) để nghe nhạc trong bản xem trước.
6. Bấm **Download MP4** (Tải MP4).

`https://monlex13.github.io/repofilm/#owner/repo` mở thẳng video. **Copy link to this film** (Sao chép link video này) sao chép địa chỉ đó.

## Video gồm những gì

Nếu là tác giả của repo, bạn có thể làm video hay hơn bằng cách cải thiện repo và README.

| Cảnh | Lấy từ đâu | Khi nào hiện |
|---|---|---|
| Tên | Tên repo, chủ repo và avatar của chủ repo | Luôn hiện |
| Giới thiệu | Mô tả của repo, tối đa 26 từ hoặc 180 ký tự | Có mô tả |
| Ảnh | Một ảnh trong README | Có ảnh đạt các quy tắc bên dưới |
| Tính năng | Tối đa 4 mục trong README | Tìm được ít nhất 3 mục |
| Topic | Topic của repo | Không có tính năng và có ít nhất 3 topic |
| Code | Một đoạn code mẫu trong README | Có khối đạt các quy tắc bên dưới |
| Ngôn ngữ | Thống kê ngôn ngữ của GitHub | Có hơn một ngôn ngữ chiếm trên 1% |
| Star | Số star | Từ 10 star trở lên |
| Con người | Avatar của tối đa 24 contributor | Tải được ít nhất 5 avatar |
| Release mới nhất | Tag và ngày của release mới nhất | Video vẫn còn dưới 14 giây |
| Từ năm (nào) | Năm tạo repo | Repo đã hơn một năm tuổi và video vẫn còn dưới 14 giây |
| Cài đặt | Một lệnh cài đặt trong README | Tìm được lệnh |
| Kết | Tên và địa chỉ của repo | Luôn hiện |

Ngôn ngữ chiếm tỷ lệ lớn nhất cũng quyết định màu chủ đạo.

Video dài tối đa 22 giây. Khi có quá nhiều nội dung, các cảnh bị bỏ theo thứ tự sau cho đến khi vừa: con người, ngôn ngữ, topic, release mới nhất, code. Repo có ít thứ để hiện thì video ngắn hơn 14 giây.

### Ảnh

- Chỉ xét năm ảnh đầu tiên trong README. Badge, file SVG và ảnh nhà tài trợ bị bỏ qua.
- Chọn ảnh đầu tiên có kích thước ít nhất 600x280, tỷ lệ chiều rộng trên chiều cao từ 0.8 đến 3.2.
- Ảnh phải là file trong repo hoặc nằm trên một trong các host ảnh `githubusercontent.com` của GitHub. Link `github.com/user-attachments` không được đọc.

### Tính năng

Các vị trí sau được thử lần lượt. Vị trí đầu tiên cho ít nhất 3 mục sẽ được chọn.

1. Các mục trong danh sách bắt đầu bằng chữ in đậm.
2. Các mục trong danh sách nằm dưới heading có chứa "feature", "highlight" hoặc "why ". Sau phần đó phải có một heading khác.
3. Các mục trong danh sách HTML bắt đầu bằng `<b>` hoặc `<strong>`.
4. Cột đầu tiên của bảng có "feature" ở hàng tiêu đề.

Mỗi mục phải dài từ 4 đến 43 ký tự. Câu hỏi, mục có mũi tên và mục bắt đầu bằng địa chỉ link bị bỏ qua. Chữ bên trong khối code không được tính.

### Code

- Một khối code rào (fenced) có ghi ngôn ngữ. Các khối shell, JSON, YAML, văn bản thuần, diff và tương tự bị bỏ qua.
- Từ 3 đến 12 dòng, mỗi dòng tối đa 64 ký tự.
- Khối dài hơn được cắt còn 12 dòng trở xuống, nếu được thì cắt tại chỗ các ngoặc đã đóng hết.

### Cài đặt

- Một dòng bắt đầu bằng lệnh quen thuộc, như `npx`, `npm install`, `pip install`, `brew install`, `cargo install`, `go install` hoặc `docker run`. Có dấu nhắc `$` cũng được.
- Tối đa 64 ký tự.
- Ưu tiên lệnh có nhắc đến tên repo hoặc chủ repo.

## So với các cách khác

| | repofilm | Skill làm video cho coding agent | Tự viết bằng Remotion |
|---|---|---|---|
| Cài đặt | Không cần gì, chỉ cần trình duyệt đời mới | Một coding agent, skill và những thứ skill cần | Node.js và một dự án Remotion |
| Tài khoản hoặc key | Không cần | Thường cần một cái cho agent | Không cần nếu render trên máy mình. Hãy xem điều khoản giấy phép của Remotion |
| Thời gian đến video đầu tiên | Dán link rồi xuất | Thiết lập, viết prompt và render | Thiết lập, viết các cảnh và render |
| Tùy biến được bao nhiêu | Ít: khổ video và nội dung repo | Nhiều, bằng cách yêu cầu agent | Mọi thứ, bằng code |
| Làm được gì | Một kiểu video | Gần như mọi loại video | Gần như mọi loại video |

Nếu bạn muốn video có cốt truyện, thiết kế hoặc cảnh quay riêng, hãy dùng một trong hai cách còn lại.

## Những gì không làm được

- Sửa tối đa ba thay đổi. Nội dung sửa chỉ có trong trình duyệt và không nằm trong liên kết.
- Không có lồng tiếng và không quay lại cảnh sản phẩm của bạn đang chạy.
- Chỉ đọc được repo public.
- [GitHub API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) · `owner/repo` × 5 · `owner/repo/releases/tag/v1` × 3 / 4
- Những chữ do video tự thêm vào, như "contributors" và "Latest release", là tiếng Anh.
- Trong video dọc, ảnh rộng có thể bị cắt mất phần bên phải.
- MP4 · Cần trình duyệt encode được video bằng WebCodecs. Nơi không có H.264 thì dùng VP9, một số trình phát không mở được.
- Âm thanh trong file là AAC, hoặc Opus nếu không có AAC. Nếu trình duyệt không encode được cả hai thì file không có tiếng.

Kiểm tra quyền sử dụng văn bản và hình ảnh trước khi đăng.

## Quyền riêng tư

Trang lấy thông tin repo từ API của GitHub và tải ảnh từ các host ảnh của GitHub. Chúng tôi không có server nào. Video được tạo trên máy của bạn. Trang không lưu gì cả. Tên repo nằm trên thanh địa chỉ nên có thể còn trong lịch sử trình duyệt. Sửa tối đa ba thay đổi. Nội dung sửa chỉ có trong trình duyệt và không nằm trong liên kết.

## Cách hoạt động

- `repo.js` đọc repo qua API public của GitHub và chọn ra những gì video cần.
- `gif.js` · GIF89a · 640×360 / 360×640 / 360×360 · 10 fps
- `film.js` vẽ video lên canvas. Mỗi frame chỉ phụ thuộc vào thời gian, nên bản xem trước và bản xuất có hình giống nhau.
- `sound.js` tạo nhạc nền.
- `export.js` encode 60 frame mỗi giây bằng WebCodecs và ghi file MP4 bằng mp4-muxer.
- `index.html` là trang web.

ES module thuần, không có bước build.

## Tự chạy trên máy

Server file tĩnh nào cũng được:

```sh
git clone https://github.com/monlex13/repofilm
cd repofilm
python3 -m http.server 8000
```

Sau đó mở http://localhost:8000.

## Test

Cần Node.js 22.12 trở lên:

```sh
node --test
```

Các test không có dependency và không dùng mạng.

## Giấy phép

MIT.

Thành phần của bên khác:

- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.2, MIT
- Bricolage Grotesque, SIL Open Font License 1.1
- JetBrains Mono, SIL Open Font License 1.1
