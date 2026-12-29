[English](../../README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Português](README.pt-BR.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Deutsch](README.de.md) | [Nederlands](README.nl.md) | [Polski](README.pl.md) | Türkçe | [Русский](README.ru.md) | [Українська](README.uk.md) | [Bahasa Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [हिन्दी](README.hi.md) | [العربية](README.ar.md) | [فارسی](README.fa.md) | [ไทย](README.th.md)

# Her GitHub repo'su için bir lansman videosu

Bir GitHub linki yapıştırın, tarayıcınızda hazırlanan MP4 formatında bir lansman videosu alın.

**Deneyin: https://monlex13.github.io/repofilm/**

Claude Code ve Codex için bu beceriyi tek komutla kurun. Herkese açık bir GitHub projesinden üç MP4 dosyası oluşturur. Node.js 22.12+ ve Chrome gerekir.

```sh
npx -y skills add monlex13/repofilm --skill repofilm -a claude-code -a codex -y
```

[![repofilm ile yapılmış bir film](../skill.gif)](../skill.mp4)

[MP4](../skill.mp4) · [CLI](../../README.md#make-your-first-film) · [Linux / macOS](../../README.md#skill-limitations)

## [Bir sürüm deneyin](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

GitHub sürüm bağlantısını yapıştırın. İlk üç farklı maddeyi düzenleyin veya not yoksa kendiniz yazın.

`github.com/owner/repo/releases/tag/v1.0.0`

README için en fazla 8 saniyelik sessiz bir GIF veya tam MP4 indirin.

[![use-by v0.3.0](../version.gif)](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

**[Tek bir GitHub Actions iş akışıyla her yeni sürüme GIF ekleyin](../../action/README.md)**

## Nasıl kullanılır

1. https://monlex13.github.io/repofilm/ adresini açın.
2. `github.com/owner/repo` gibi bir link yapıştırın. `owner/repo` da olur.
3. **Make it** (Oluştur) düğmesine basın. Önizleme döngü halinde oynar. Durdurmak veya oynatmak için üzerine tıklayın.
4. **Wide** (Yatay) (1920x1080), **Vertical** (Dikey) (1080x1920) veya **Square** (Kare) (1080x1080) seçin.
5. Önizlemede müziği duymak için **Sound** (Ses) düğmesine basın.
6. **Download MP4** (MP4 indir) düğmesine basın.

`https://monlex13.github.io/repofilm/#owner/repo` bir filmi doğrudan açar. **Copy link to this film** (Bu filmin linkini kopyala) bu adresi kopyalar.

## Filme neler girer

Bir repo'nun sahibiyseniz, repo'yu ve README'sini iyileştirerek filmini de iyileştirebilirsiniz.

| Sahne | Kaynağı | Ne zaman görünür |
|---|---|---|
| Ad | Repo adı, sahibi ve sahibinin avatarı | Her zaman |
| Hakkında | Repo açıklaması, en fazla 26 kelime veya 180 karakter | Açıklama varsa |
| Görsel | README'den bir görsel | Bir görsel aşağıdaki kurallara uyuyorsa |
| Özellikler | README'den en fazla 4 madde | En az 3 madde bulunursa |
| Topics | Repo topic'leri | Özellik yoksa ve en az 3 topic varsa |
| Kod | README'den bir kod örneği | Bir blok aşağıdaki kurallara uyuyorsa |
| Diller | GitHub'ın dil istatistikleri | Birden fazla dil %1'in üzerindeyse |
| Yıldızlar | Yıldız sayısı | 10 veya daha fazla yıldız varsa |
| Kişiler | En fazla 24 contributor'ın yüzleri | En az 5 yüz yüklenirse |
| Son release | Son release'in tag'i ve tarihi | Film hâlâ 14 saniyeden kısaysa |
| (Yıl) yılından beri | Repo'nun oluşturulduğu yıl | Repo bir yıldan eskiyse ve film hâlâ 14 saniyeden kısaysa |
| Kurulum | README'den bir kurulum komutu | Komut bulunursa |
| Kapanış | Repo'nun adı ve adresi | Her zaman |

En çok kullanılan dil ana rengi de belirler.

Bir film en fazla 22 saniye sürer. İçerik fazla geldiğinde, sığana kadar sahneler şu sırayla çıkarılır: kişiler, diller, topic'ler, son release, kod. Gösterecek pek bir şeyi olmayan bir repo 14 saniyeden kısa bir film alır.

### Görsel

- README'deki ilk beş görsele bakılır. Badge'ler, SVG dosyaları ve sponsor görselleri atlanır.
- En az 600x280 boyutunda olan ve genişliğinin yüksekliğine oranı 0.8 ile 3.2 arasında kalan ilk görsel kullanılır.
- Repo'daki bir dosya olmalı veya GitHub'ın `githubusercontent.com` görsel sunucularından birinde barınmalıdır. `github.com/user-attachments` linkleri okunmaz.

### Özellikler

Şu yerlere sırayla bakılır. En az 3 madde veren ilk yer kullanılır.

1. Kalın yazıyla başlayan liste maddeleri.
2. "feature", "highlight" veya "why " içeren bir başlığın altındaki liste maddeleri. Bu bölümden sonra bir başlık daha gelmelidir.
3. `<b>` veya `<strong>` ile başlayan HTML liste maddeleri.
4. Başlık satırında "feature" geçen bir tablonun ilk sütunu.

Her madde 4 ile 43 karakter arasında olmalıdır. Sorular, ok içeren maddeler ve link adresiyle başlayan maddeler atlanır. Kod bloklarının içindeki metin yok sayılır.

### Kod

- Dil etiketi olan bir fenced kod bloğu. Shell, JSON, YAML, düz metin, diff ve benzeri bloklar atlanır.
- 3 ile 12 satır arası, her satır en fazla 64 karakter.
- Daha uzun bir blok 12 veya daha az satıra kısaltılır, mümkünse parantezlerin kapandığı bir yerden kesilir.

### Kurulum

- `npx`, `npm install`, `pip install`, `brew install`, `cargo install`, `go install` veya `docker run` gibi bilinen bir komutla başlayan bir satır. Başında `$` prompt'u olabilir.
- En fazla 64 karakter.
- Repo'nun veya sahibinin adı geçen komut tercih edilir.

## Diğer yöntemlerle karşılaştırma

| | repofilm | Bir coding agent için video skill'i | Elle Remotion |
|---|---|---|---|
| Kurulum | Yok, güncel bir tarayıcı yeter | Bir coding agent, skill ve skill'in ihtiyaç duydukları | Node.js ve bir Remotion projesi |
| Hesap veya key | Gerekmez | Genellikle agent için bir tane | Kendi bilgisayarınızda render etmek için gerekmez. Remotion'ın lisans koşullarına bakın |
| İlk videoya kadar geçen süre | Linki yapıştırın, sonra export edin | Kurulum, prompt yazma ve render | Kurulum, sahneleri yazma ve render |
| Ne kadar değiştirebilirsiniz | Az: formatı ve repo'da yazanları | Çok, agent'tan isteyerek | Her şeyi, kodda |
| Neler yapabilir | Tek tip film | Hemen hemen her film | Hemen hemen her film |

Kendi hikayeniz, tasarımınız veya görüntülerinizle bir film istiyorsanız diğer ikisinden birini kullanın.

## Yapamadıkları

- Üç değişikliği düzenleyebilirsiniz. Düzenlemeler tarayıcıda kalır ve bağlantıya eklenmez.
- Seslendirme yoktur ve ürününüzün kullanımını kaydetmez.
- Yalnızca public repo'ları okur.
- [GitHub API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) · `owner/repo` × 5 · `owner/repo/releases/tag/v1` × 3 / 4
- Filmin eklediği "contributors" ve "Latest release" gibi kelimeler İngilizcedir.
- Dikey filmde geniş bir görselin sağ tarafı kırpılabilir.
- MP4 · WebCodecs ile video encode edebilen bir tarayıcı gerekir. H.264 yoksa VP9 kullanır; bazı oynatıcılar bunu açamaz.
- Dosyadaki ses AAC'dir, AAC yoksa Opus kullanılır. Tarayıcı ikisini de encode edemiyorsa dosyada ses olmaz.

Yayımlamadan önce metin ve görsel haklarını kontrol edin.

## Gizlilik

Sayfa, repo bilgilerini GitHub API'sinden ister ve görselleri GitHub'ın görsel sunucularından yükler. Bize ait bir sunucu yoktur. Video sizin bilgisayarınızda hazırlanır. Sayfa hiçbir şey saklamaz. Repo adı adres çubuğuna yazılır, bu yüzden tarayıcı geçmişinizde kalabilir. Üç değişikliği düzenleyebilirsiniz. Düzenlemeler tarayıcıda kalır ve bağlantıya eklenmez.

## Nasıl çalışır

- `repo.js`, repo'yu GitHub'ın public API'sinden okur ve filmin ihtiyaç duyduklarını seçer.
- `gif.js` · GIF89a · 640×360 / 360×640 / 360×360 · 10 fps
- `film.js`, filmi bir canvas üzerine çizer. Bir kare yalnızca zamana bağlıdır, bu yüzden önizleme ve export aynı görüntüyü verir.
- `sound.js`, soundtrack'i üretir.
- `export.js`, WebCodecs ile saniyede 60 kare encode eder ve MP4'ü mp4-muxer ile yazar.
- `index.html` sayfanın kendisidir.

Düz ES modülleri, build adımı yok.

## Kendiniz çalıştırın

Herhangi bir statik dosya sunucusu yeterlidir:

```sh
git clone https://github.com/monlex13/repofilm
cd repofilm
python3 -m http.server 8000
```

Ardından http://localhost:8000 adresini açın.

## Testler

Node.js 22.12 veya üstüyle:

```sh
node --test
```

Testlerin bağımlılığı yoktur ve ağı kullanmazlar.

## Lisans

MIT.

Başkalarına ait parçalar:

- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.2, MIT
- Bricolage Grotesque, SIL Open Font License 1.1
- JetBrains Mono, SIL Open Font License 1.1
