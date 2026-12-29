[English](../../README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Português](README.pt-BR.md) | [Français](README.fr.md) | [Italiano](README.it.md) | Deutsch | [Nederlands](README.nl.md) | [Polski](README.pl.md) | [Türkçe](README.tr.md) | [Русский](README.ru.md) | [Українська](README.uk.md) | [Bahasa Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [हिन्दी](README.hi.md) | [العربية](README.ar.md) | [فارسی](README.fa.md) | [ไทย](README.th.md)

# Ein Launch-Video für jedes GitHub-Repo

Füg einen GitHub-Link ein und du bekommst ein Launch-Video als MP4, erzeugt in deinem Browser.

**Ausprobieren: https://monlex13.github.io/repofilm/**

Mit diesem Befehl installierst du den Skill für Claude Code und Codex. Er erstellt aus einem öffentlichen GitHub-Projekt drei MP4-Dateien. Du brauchst Node.js 22.12+ und Chrome.

```sh
npx -y skills add monlex13/repofilm --skill repofilm -a claude-code -a codex -y
```

[![Ein mit repofilm erstellter Film](../skill.gif)](../skill.mp4)

[MP4](../skill.mp4) · [CLI](../../README.md#make-your-first-film) · [Linux / macOS](../../README.md#skill-limitations)

## [Eine Version ausprobieren](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

Füge den Link zu einem GitHub-Release ein. Bearbeite die ersten drei unterschiedlichen Punkte oder trage sie selbst ein, wenn der Tag keine Notizen hat.

`github.com/owner/repo/releases/tag/v1.0.0`

Lade ein stummes GIF bis 8 Sekunden für die README oder das ganze MP4 herunter.

[![use-by v0.3.0](../version.gif)](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

**[Mit einem GitHub Actions-Workflow jedem neuen Release ein GIF hinzufügen](../../action/README.md)**

## Benutzung

1. Öffne https://monlex13.github.io/repofilm/.
2. Füg einen Link wie `github.com/owner/repo` ein. `owner/repo` geht auch.
3. Klick auf **Make it** (Erstellen). Die Vorschau läuft in einer Schleife. Ein Klick darauf pausiert sie oder spielt sie ab.
4. Wähl **Wide** (Querformat) (1920x1080), **Vertical** (Hochformat) (1080x1920) oder **Square** (Quadrat) (1080x1080).
5. Klick auf **Sound** (Ton), um die Musik in der Vorschau zu hören.
6. Klick auf **Download MP4** (MP4 herunterladen).

`https://monlex13.github.io/repofilm/#owner/repo` öffnet einen Film direkt. **Copy link to this film** (Link zu diesem Film kopieren) kopiert diese Adresse.

## Was in den Film kommt

Wenn du der Autor eines Repos bist, kannst du seinen Film verbessern, indem du das Repo und das README verbesserst.

| Szene | Woher sie kommt | Wann sie erscheint |
|---|---|---|
| Name | Name des Repos, Owner und Avatar des Owners | Immer |
| Beschreibung | Die Repo-Beschreibung, bis zu 26 Wörter oder 180 Zeichen | Es gibt eine Beschreibung |
| Bild | Ein Bild aus dem README | Ein Bild erfüllt die Regeln unten |
| Features | Bis zu 4 Einträge aus dem README | Mindestens 3 Einträge werden gefunden |
| Topics | Topics des Repos | Keine Features und mindestens 3 Topics |
| Code | Ein Codebeispiel aus dem README | Ein Block erfüllt die Regeln unten |
| Sprachen | Sprachstatistik von GitHub | Mehr als eine Sprache liegt über 1% |
| Stars | Anzahl der Stars | 10 Stars oder mehr |
| Leute | Gesichter von bis zu 24 Contributors | Mindestens 5 Gesichter werden geladen |
| Neuestes Release | Tag und Datum des neuesten Releases | Der Film ist noch kürzer als 14 Sekunden |
| Seit (Jahr) | Das Jahr, in dem das Repo angelegt wurde | Das Repo ist über ein Jahr alt und der Film noch kürzer als 14 Sekunden |
| Installation | Ein Installationsbefehl aus dem README | Ein Befehl wird gefunden |
| Ende | Name und Adresse des Repos | Immer |

Die größte Sprache bestimmt auch die Hauptfarbe.

Ein Film ist höchstens 22 Sekunden lang. Wenn es zu viel ist, fallen Szenen in dieser Reihenfolge weg, bis es passt: Leute, Sprachen, Topics, neuestes Release, Code. Ein Repo, das wenig zu zeigen hat, bekommt einen Film, der kürzer als 14 Sekunden ist.

### Bild

- Die ersten fünf Bilder im README kommen infrage. Badges, SVG-Dateien und Sponsorenbilder werden übersprungen.
- Genommen wird das erste, das mindestens 600x280 groß ist und bei dem Breite geteilt durch Höhe zwischen 0.8 und 3.2 liegt.
- Es muss eine Datei im Repo sein oder auf einem der `githubusercontent.com`-Bildhosts von GitHub liegen. `github.com/user-attachments`-Links werden nicht gelesen.

### Features

Diese Stellen werden der Reihe nach geprüft. Die erste, die mindestens 3 Einträge liefert, gewinnt.

1. Listeneinträge, die fett beginnen.
2. Listeneinträge unter einer Überschrift, die "feature", "highlight" oder "why " enthält. Nach dem Abschnitt muss eine weitere Überschrift folgen.
3. HTML-Listeneinträge, die mit `<b>` oder `<strong>` beginnen.
4. Die erste Spalte einer Tabelle, die "feature" in der Kopfzeile hat.

Jeder Eintrag braucht 4 bis 43 Zeichen. Fragen, Einträge mit Pfeilen und Einträge, die mit einer Linkadresse beginnen, werden übersprungen. Text in Codeblöcken wird ignoriert.

### Code

- Ein Fenced Code Block mit Sprachangabe. Shell, JSON, YAML, Klartext, Diffs und ähnliche Blöcke werden übersprungen.
- 3 bis 12 Zeilen, jede höchstens 64 Zeichen lang.
- Ein längerer Block wird auf höchstens 12 Zeilen gekürzt, möglichst an einer Stelle, an der die Klammern geschlossen sind.

### Installation

- Eine Zeile, die mit einem bekannten Befehl beginnt, etwa `npx`, `npm install`, `pip install`, `brew install`, `cargo install`, `go install` oder `docker run`. Ein `$`-Prompt ist in Ordnung.
- Höchstens 64 Zeichen.
- Ein Befehl, der das Repo oder seinen Owner nennt, wird bevorzugt.

## Vergleich mit anderen Wegen

| | repofilm | Ein Video-Skill für einen Coding-Agenten | Remotion von Hand |
|---|---|---|---|
| Installation | Nichts, nur ein aktueller Browser | Ein Coding-Agent, der Skill und was der Skill braucht | Node.js und ein Remotion-Projekt |
| Account oder Key | Keiner | Meist einer für den Agenten | Keiner, um auf dem eigenen Rechner zu rendern. Prüf die Lizenzbedingungen von Remotion |
| Zeit bis zum ersten Video | Link einfügen, dann exportieren | Einrichten, Prompten und Rendern | Einrichten, Szenen schreiben und Rendern |
| Wie viel du ändern kannst | Wenig: das Format und das, was im Repo steht | Viel, indem du den Agenten bittest | Alles, im Code |
| Was damit geht | Eine Art von Film | Fast jeder Film | Fast jeder Film |

Wenn du einen Film mit eigener Story, eigenem Design oder eigenem Material willst, nimm einen der anderen beiden Wege.

## Was es nicht kann

- Bis zu drei Änderungen bearbeiten. Deine Texte bleiben im Browser und sind nicht im Link enthalten.
- Es hat kein Voiceover und nimmt dein Produkt nicht bei der Benutzung auf.
- Es liest nur öffentliche Repos.
- [GitHub API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) · `owner/repo` × 5 · `owner/repo/releases/tag/v1` × 3 / 4
- Die Wörter, die der Film ergänzt, etwa "contributors" und "Latest release", sind auf Englisch.
- In einem Film im Hochformat wird ein breites Bild eventuell rechts abgeschnitten.
- MP4 · Es braucht einen Browser, der mit WebCodecs Video encodieren kann. Wo H.264 nicht verfügbar ist, wird VP9 verwendet, das manche Player nicht öffnen können.
- Der Ton in der Datei ist AAC, oder Opus, wo AAC nicht verfügbar ist. Kann der Browser keines von beiden encodieren, hat die Datei keinen Ton.

Prüfe vor der Veröffentlichung die Rechte an Texten und Bildern.

## Datenschutz

Die Seite fragt das Repo über die API von GitHub ab und lädt Bilder von den Bildhosts von GitHub. Einen eigenen Server gibt es nicht. Das Video wird auf deinem Rechner erzeugt. Die Seite speichert nichts. Der Name des Repos steht in der Adresszeile, dein Browserverlauf kann ihn also behalten. Bis zu drei Änderungen bearbeiten. Deine Texte bleiben im Browser und sind nicht im Link enthalten.

## Wie es funktioniert

- `repo.js` liest das Repo über die öffentliche API von GitHub und wählt aus, was der Film braucht.
- `gif.js` · GIF89a · 640×360 / 360×640 / 360×360 · 10 fps
- `film.js` zeichnet den Film auf ein Canvas. Ein Frame hängt nur von der Zeit ab, daher zeigen Vorschau und Export dasselbe Bild.
- `sound.js` generiert den Soundtrack.
- `export.js` encodiert 60 Frames pro Sekunde mit WebCodecs und schreibt das MP4 mit mp4-muxer.
- `index.html` ist die Seite.

Reine ES-Module, kein Build-Schritt.

## Selbst ausführen

Jeder Server für statische Dateien reicht:

```sh
git clone https://github.com/monlex13/repofilm
cd repofilm
python3 -m http.server 8000
```

Dann öffne http://localhost:8000.

## Tests

Mit Node.js 22.12 oder neuer:

```sh
node --test
```

Die Tests haben keine Abhängigkeiten und nutzen kein Netzwerk.

## Lizenz

MIT.

Bestandteile von anderen:

- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.2, MIT
- Bricolage Grotesque, SIL Open Font License 1.1
- JetBrains Mono, SIL Open Font License 1.1
