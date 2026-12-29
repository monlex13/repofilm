[English](../../README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Português](README.pt-BR.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Deutsch](README.de.md) | [Nederlands](README.nl.md) | [Polski](README.pl.md) | [Türkçe](README.tr.md) | [Русский](README.ru.md) | [Українська](README.uk.md) | Bahasa Indonesia | [Tiếng Việt](README.vi.md) | [हिन्दी](README.hi.md) | [العربية](README.ar.md) | [فارسی](README.fa.md) | [ไทย](README.th.md)

# Video peluncuran untuk repo GitHub apa pun

Tempel link GitHub dan dapatkan video peluncuran berupa MP4, dibuat langsung di browser.

**Coba: https://monlex13.github.io/repofilm/**

Pasang keterampilan untuk Claude Code dan Codex dengan perintah ini. Hasilnya tiga MP4 dari proyek GitHub publik. Memerlukan Node.js 22.12+ dan Chrome.

```sh
npx -y skills add monlex13/repofilm --skill repofilm -a claude-code -a codex -y
```

[![Video buatan repofilm](../skill.gif)](../skill.mp4)

[MP4](../skill.mp4) · [CLI](../../README.md#make-your-first-film) · [Linux / macOS](../../README.md#skill-limitations)

## [Coba contoh rilis](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

Tempel tautan rilis GitHub. Edit tiga poin pertama yang berbeda atau isi sendiri jika tag tidak memiliki catatan.

`github.com/owner/repo/releases/tag/v1.0.0`

Unduh GIF tanpa suara hingga 8 detik untuk README atau MP4 lengkap.

[![use-by v0.3.0](../version.gif)](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

**[Tambahkan GIF ke setiap rilis baru dengan satu alur kerja GitHub Actions](../../action/README.md)**

## Cara pakai

1. Buka https://monlex13.github.io/repofilm/.
2. Tempel link seperti `github.com/owner/repo`. `owner/repo` juga bisa.
3. Tekan **Make it** (Buat). Preview diputar berulang. Klik untuk menjeda atau memutar.
4. Pilih **Wide** (Lanskap, 1920x1080), **Vertical** (Vertikal, 1080x1920) atau **Square** (Persegi, 1080x1080).
5. Tekan **Sound** (Suara) untuk mendengar musik di preview.
6. Tekan **Download MP4** (Unduh MP4).

`https://monlex13.github.io/repofilm/#owner/repo` langsung membuka videonya. **Copy link to this film** (Salin link video ini) menyalin alamat tersebut.

## Apa saja isi videonya

Kalau repo itu milik Anda, videonya bisa dibuat lebih bagus dengan membenahi repo dan README-nya.

| Adegan | Sumbernya | Kapan muncul |
|---|---|---|
| Nama | Nama repo, owner, dan avatar owner | Selalu |
| Tentang | Deskripsi repo, maksimal 26 kata atau 180 karakter | Ada deskripsi |
| Gambar | Gambar dari README | Ada gambar yang memenuhi aturan di bawah |
| Fitur | Maksimal 4 item dari README | Ditemukan minimal 3 item |
| Topik | Topik repo | Tidak ada fitur, dan ada minimal 3 topik |
| Kode | Contoh kode dari README | Ada blok yang memenuhi aturan di bawah |
| Bahasa | Statistik bahasa dari GitHub | Lebih dari satu bahasa di atas 1% |
| Star | Jumlah star | 10 star atau lebih |
| Orang | Avatar maksimal 24 kontributor | Minimal 5 avatar berhasil dimuat |
| Rilis terbaru | Tag dan tanggal rilis terbaru | Durasi video masih di bawah 14 detik |
| Sejak (tahun) | Tahun repo dibuat | Umur repo lebih dari setahun dan durasi video masih di bawah 14 detik |
| Instalasi | Satu perintah instalasi dari README | Perintahnya ditemukan |
| Penutup | Nama dan alamat repo | Selalu |

Bahasa yang porsinya paling besar juga menentukan warna utama.

Durasi video dibatasi maksimal 22 detik. Kalau isinya terlalu banyak, adegan dibuang dengan urutan berikut sampai muat: orang, bahasa, topik, rilis terbaru, kode. Repo yang isinya sedikit menghasilkan video yang lebih pendek dari 14 detik.

### Gambar

- Lima gambar pertama di README yang diperiksa. Badge, file SVG, dan gambar sponsor dilewati.
- Dipakai gambar pertama yang ukurannya minimal 600x280, dengan rasio lebar terhadap tinggi antara 0.8 dan 3.2.
- Gambar harus berupa file di dalam repo atau di-host di salah satu host gambar `githubusercontent.com` milik GitHub. Link `github.com/user-attachments` tidak dibaca.

### Fitur

Tempat-tempat berikut dicek secara berurutan. Yang dipakai adalah yang pertama menghasilkan minimal 3 item.

1. Item daftar yang diawali teks tebal.
2. Item daftar di bawah heading yang mengandung "feature", "highlight", atau "why ". Harus ada heading lain setelah bagian itu.
3. Item daftar HTML yang diawali `<b>` atau `<strong>`.
4. Kolom pertama tabel yang header-nya mengandung "feature".

Tiap item harus 4 sampai 43 karakter. Pertanyaan, item berisi tanda panah, dan item yang diawali alamat link dilewati. Teks di dalam blok kode diabaikan.

### Kode

- Fenced code block dengan tag bahasa. Blok shell, JSON, YAML, teks biasa, diff, dan sejenisnya dilewati.
- 3 sampai 12 baris, masing-masing maksimal 64 karakter.
- Blok yang lebih panjang dipotong jadi 12 baris atau kurang, sebisa mungkin di titik saat semua kurung sudah tertutup.

### Instalasi

- Baris yang diawali perintah yang dikenal, seperti `npx`, `npm install`, `pip install`, `brew install`, `cargo install`, `go install`, atau `docker run`. Prompt `$` tidak masalah.
- Maksimal 64 karakter.
- Perintah yang menyebut nama repo atau owner-nya diutamakan.

## Perbandingan dengan cara lain

| | repofilm | Skill video untuk coding agent | Remotion secara manual |
|---|---|---|---|
| Yang perlu diinstal | Tidak ada, cukup browser versi baru | Coding agent, skill-nya, dan kebutuhan skill tersebut | Node.js dan proyek Remotion |
| Akun atau key | Tidak perlu | Biasanya perlu satu untuk agent | Tidak perlu untuk render di komputer sendiri. Cek ketentuan lisensi Remotion |
| Waktu sampai video pertama | Tempel link, lalu ekspor | Setup, prompting, dan render | Setup, menulis adegan, dan render |
| Seberapa banyak yang bisa diubah | Sedikit: bentuk video, dan apa yang tertulis di repo | Banyak, dengan meminta ke agent | Semuanya, lewat kode |
| Yang bisa dibuat | Satu jenis video | Hampir semua jenis video | Hampir semua jenis video |

Kalau Anda ingin video dengan cerita, desain, atau rekaman sendiri, pakai salah satu dari dua cara lainnya.

## Yang tidak bisa dilakukan

- Edit hingga tiga perubahan. Hasil edit hanya ada di peramban dan tidak disertakan dalam tautan.
- Tidak ada voiceover dan tidak merekam produk Anda saat dipakai.
- Hanya membaca repo publik.
- [GitHub API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) · `owner/repo` × 5 · `owner/repo/releases/tag/v1` × 3 / 4
- Kata-kata yang ditambahkan ke video, seperti "contributors" dan "Latest release", berbahasa Inggris.
- Di video vertikal, gambar yang lebar bisa terpotong di sisi kanan.
- MP4 · Butuh browser yang bisa meng-encode video dengan WebCodecs. Kalau H.264 tidak tersedia, dipakai VP9, yang tidak bisa dibuka sebagian player.
- Audio di file berformat AAC, atau Opus kalau AAC tidak tersedia. Kalau browser tidak bisa meng-encode keduanya, file-nya tanpa suara.

Periksa hak atas teks dan gambar sebelum menerbitkan.

## Privasi

Halaman ini meminta data repo ke API GitHub dan memuat gambar dari host gambar GitHub. Tidak ada server milik kami. Video dibuat di komputer Anda. Halaman ini tidak menyimpan apa pun. Nama repo masuk ke address bar, jadi mungkin tersimpan di riwayat browser. Edit hingga tiga perubahan. Hasil edit hanya ada di peramban dan tidak disertakan dalam tautan.

## Cara kerjanya

- `repo.js` membaca repo dari API publik GitHub dan memilih apa yang dibutuhkan untuk video.
- `gif.js` · GIF89a · 640×360 / 360×640 / 360×360 · 10 fps
- `film.js` menggambar video di canvas. Isi frame hanya bergantung pada waktu, jadi preview dan hasil ekspor menampilkan gambar yang sama.
- `sound.js` membuat soundtrack.
- `export.js` meng-encode 60 frame per detik dengan WebCodecs dan menulis MP4 dengan mp4-muxer.
- `index.html` adalah halamannya.

ES module biasa, tanpa build step.

## Menjalankan sendiri

Server file statis apa pun bisa dipakai:

```sh
git clone https://github.com/monlex13/repofilm
cd repofilm
python3 -m http.server 8000
```

Lalu buka http://localhost:8000.

## Tes

Dengan Node.js 22.12 atau lebih baru:

```sh
node --test
```

Tes tidak punya dependensi dan tidak memakai jaringan.

## Lisensi

MIT.

Komponen dari pihak lain:

- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.2, MIT
- Bricolage Grotesque, SIL Open Font License 1.1
- JetBrains Mono, SIL Open Font License 1.1
