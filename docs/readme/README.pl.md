[English](../../README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Português](README.pt-BR.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Deutsch](README.de.md) | [Nederlands](README.nl.md) | Polski | [Türkçe](README.tr.md) | [Русский](README.ru.md) | [Українська](README.uk.md) | [Bahasa Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [हिन्दी](README.hi.md) | [العربية](README.ar.md) | [فارسی](README.fa.md) | [ไทย](README.th.md)

# Film na premierę dla każdego repo z GitHuba

Wklej link do GitHuba i dostań film na premierę w MP4, zrobiony w twojej przeglądarce.

**Wypróbuj: https://monlex13.github.io/repofilm/**

Zainstaluj tę umiejętność dla Claude Code i Codex jednym poleceniem. Z publicznego projektu GitHub powstaną trzy pliki MP4. Potrzebujesz Node.js 22.12+ i Chrome.

```sh
npx -y skills add monlex13/repofilm --skill repofilm -a claude-code -a codex -y
```

[![Film zrobiony przez repofilm](../skill.gif)](../skill.mp4)

[MP4](../skill.mp4) · [CLI](../../README.md#make-your-first-film) · [Linux / macOS](../../README.md#skill-limitations)

## [Wypróbuj na przykładzie wydania](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

Wklej link do wydania GitHub. Zmień pierwsze trzy różne punkty lub wpisz je samodzielnie, jeśli brakuje opisu.

`github.com/owner/repo/releases/tag/v1.0.0`

Pobierz GIF bez dźwięku do 8 sekund na stronę README lub pełny MP4.

[![use-by v0.3.0](../version.gif)](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

**[Dodaj GIF do każdego nowego wydania za pomocą jednego pliku GitHub Actions](../../action/README.md)**

## Jak używać

1. Otwórz https://monlex13.github.io/repofilm/.
2. Wklej link, np. `github.com/owner/repo`. `owner/repo` też działa.
3. Naciśnij **Make it** (Zrób). Podgląd leci w pętli. Kliknij go, żeby zatrzymać lub wznowić.
4. Wybierz **Wide** (Poziomo) (1920x1080), **Vertical** (Pionowo) (1080x1920) albo **Square** (Kwadrat) (1080x1080).
5. Naciśnij **Sound** (Dźwięk), żeby usłyszeć muzykę w podglądzie.
6. Naciśnij **Download MP4** (Pobierz MP4).

`https://monlex13.github.io/repofilm/#owner/repo` otwiera film bezpośrednio. **Copy link to this film** (Kopiuj link do tego filmu) kopiuje ten adres.

## Co trafia do filmu

Jeśli jesteś autorem repo, możesz poprawić jego film, poprawiając samo repo i README.

| Scena | Skąd pochodzi | Kiedy się pojawia |
|---|---|---|
| Nazwa | Nazwa repo, właściciel i avatar właściciela | Zawsze |
| Opis | Opis repo, do 26 słów lub 180 znaków | Jest opis |
| Obraz | Obraz z README | Jakiś obraz spełnia poniższe reguły |
| Funkcje | Do 4 pozycji z README | Znaleziono co najmniej 3 pozycje |
| Topics | Topics repo | Brak funkcji i co najmniej 3 topics |
| Kod | Przykład kodu z README | Jakiś blok spełnia poniższe reguły |
| Języki | Statystyki języków z GitHuba | Więcej niż jeden język ma ponad 1% |
| Gwiazdki | Liczba gwiazdek | 10 gwiazdek lub więcej |
| Ludzie | Twarze maksymalnie 24 kontrybutorów | Załaduje się co najmniej 5 twarzy |
| Ostatni release | Tag i data ostatniego release'u | Film nadal trwa mniej niż 14 sekund |
| Od (rok) | Rok utworzenia repo | Repo ma ponad rok, a film nadal trwa mniej niż 14 sekund |
| Instalacja | Jedna komenda instalacji z README | Znaleziono komendę |
| Koniec | Nazwa i adres repo | Zawsze |

Dominujący język wyznacza też główny kolor.

Film trwa najwyżej 22 sekundy. Gdy materiału jest za dużo, sceny wypadają w tej kolejności, aż całość się zmieści: ludzie, języki, topics, ostatni release, kod. Repo, które ma mało do pokazania, dostaje film krótszy niż 14 sekund.

### Obraz

- Brane pod uwagę jest pięć pierwszych obrazów w README. Badge, pliki SVG i obrazki sponsorów są pomijane.
- Używany jest pierwszy, który ma co najmniej 600x280, a jego szerokość podzielona przez wysokość mieści się między 0.8 a 3.2.
- Musi to być plik w repo albo obraz na jednym z hostów obrazów GitHuba w domenie `githubusercontent.com`. Linki `github.com/user-attachments` nie są odczytywane.

### Funkcje

Te miejsca są sprawdzane po kolei. Wygrywa pierwsze, które da co najmniej 3 pozycje.

1. Elementy listy zaczynające się od pogrubienia.
2. Elementy listy pod nagłówkiem zawierającym "feature", "highlight" lub "why ". Po tej sekcji musi być kolejny nagłówek.
3. Elementy listy HTML zaczynające się od `<b>` lub `<strong>`.
4. Pierwsza kolumna tabeli, która ma "feature" w nagłówku.

Każda pozycja musi mieć od 4 do 43 znaków. Pytania, pozycje ze strzałkami i pozycje zaczynające się od adresu linku są pomijane. Tekst w blokach kodu jest ignorowany.

### Kod

- Blok w płotkach (fenced) z oznaczeniem języka. Bloki z shellem, JSON, YAML, zwykłym tekstem, diffami i podobne są pomijane.
- Od 3 do 12 linii, każda najwyżej 64 znaki.
- Dłuższy blok jest przycinany do 12 linii lub mniej, w miarę możliwości w miejscu, gdzie nawiasy są zamknięte.

### Instalacja

- Linia zaczynająca się od znanej komendy, np. `npx`, `npm install`, `pip install`, `brew install`, `cargo install`, `go install` lub `docker run`. Może mieć prompt `$`.
- Najwyżej 64 znaki.
- Pierwszeństwo ma komenda, w której pada nazwa repo lub właściciela.

## Porównanie z innymi sposobami

| | repofilm | Skill do wideo dla agenta kodującego | Remotion ręcznie |
|---|---|---|---|
| Instalacja | Nic, wystarczy aktualna przeglądarka | Agent kodujący, skill i to, czego skill wymaga | Node.js i projekt Remotion |
| Konto lub klucz | Niepotrzebne | Zwykle jedno dla agenta | Niepotrzebne do renderowania na własnym komputerze. Sprawdź warunki licencji Remotion |
| Czas do pierwszego filmu | Wklejenie linku i eksport | Konfiguracja, prompty i renderowanie | Konfiguracja, pisanie scen i renderowanie |
| Ile można zmienić | Niewiele: format i to, co mówi repo | Dużo, prosząc agenta | Wszystko, w kodzie |
| Co można zrobić | Jeden rodzaj filmu | Prawie każdy film | Prawie każdy film |

Jeśli chcesz film z własną historią, designem lub nagraniami, użyj jednego z dwóch pozostałych sposobów.

## Czego nie potrafi

- Edytuj do trzech zmian. Poprawki zostają w przeglądarce i nie trafiają do linku.
- Nie ma lektora i nie nagrywa twojego produktu w działaniu.
- Czyta tylko publiczne repo.
- [GitHub API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) · `owner/repo` × 5 · `owner/repo/releases/tag/v1` × 3 / 4
- Słowa dodawane przez film, takie jak "contributors" i "Latest release", są po angielsku.
- W pionowym filmie szeroki obraz może zostać przycięty z prawej strony.
- MP4 · Wymaga przeglądarki, która umie kodować wideo przez WebCodecs. Gdy H.264 nie jest dostępny, używa VP9, którego niektóre odtwarzacze nie otworzą.
- Dźwięk w pliku jest w AAC albo w Opus, gdy AAC nie jest dostępny. Jeśli przeglądarka nie umie zakodować żadnego z nich, plik nie ma dźwięku.

Przed publikacją sprawdź prawa do tekstów i obrazów.

## Prywatność

Strona pobiera dane repo z API GitHuba i ładuje obrazy z hostów obrazów GitHuba. Nie mamy żadnego własnego serwera. Film powstaje na twoim komputerze. Strona niczego nie zapisuje. Nazwa repo trafia do paska adresu, więc może zostać w historii przeglądarki. Edytuj do trzech zmian. Poprawki zostają w przeglądarce i nie trafiają do linku.

## Jak to działa

- `repo.js` czyta repo przez publiczne API GitHuba i wybiera to, czego potrzebuje film.
- `gif.js` · GIF89a · 640×360 / 360×640 / 360×360 · 10 fps
- `film.js` rysuje film na canvasie. Klatka zależy tylko od czasu, więc podgląd i eksport pokazują ten sam obraz.
- `sound.js` generuje ścieżkę dźwiękową.
- `export.js` koduje 60 klatek na sekundę przez WebCodecs i zapisuje MP4 przy użyciu mp4-muxer.
- `index.html` to strona.

Zwykłe moduły ES, bez etapu budowania.

## Uruchomienie u siebie

Wystarczy dowolny serwer plików statycznych:

```sh
git clone https://github.com/monlex13/repofilm
cd repofilm
python3 -m http.server 8000
```

Potem otwórz http://localhost:8000.

## Testy

Z Node.js 22.12 lub nowszym:

```sh
node --test
```

Testy nie mają zależności i nie korzystają z sieci.

## Licencja

MIT.

Cudze komponenty:

- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.2, MIT
- Bricolage Grotesque, SIL Open Font License 1.1
- JetBrains Mono, SIL Open Font License 1.1
