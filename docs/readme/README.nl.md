[English](../../README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Português](README.pt-BR.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Deutsch](README.de.md) | Nederlands | [Polski](README.pl.md) | [Türkçe](README.tr.md) | [Русский](README.ru.md) | [Українська](README.uk.md) | [Bahasa Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [हिन्दी](README.hi.md) | [العربية](README.ar.md) | [فارسی](README.fa.md) | [ไทย](README.th.md)

# Een launchvideo voor elke GitHub-repo

Plak een GitHub-link en krijg een launchvideo als MP4, gemaakt in je browser.

**Probeer het: https://monlex13.github.io/repofilm/**

Installeer de vaardigheid voor Claude Code en Codex met deze opdracht. Je krijgt drie MP4-bestanden van een openbaar GitHub-project. Hiervoor heb je Node.js 22.12+ en Chrome nodig.

```sh
npx -y skills add monlex13/repofilm --skill repofilm -a claude-code -a codex -y
```

[![Een film gemaakt met repofilm](../skill.gif)](../skill.mp4)

[MP4](../skill.mp4) · [CLI](../../README.md#make-your-first-film) · [Linux / macOS](../../README.md#skill-limitations)

## [Probeer een release](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

Plak de link naar een GitHub-release. Bewerk de eerste drie verschillende punten of vul ze zelf in als de tag geen tekst heeft.

`github.com/owner/repo/releases/tag/v1.0.0`

Download een stille GIF van maximaal 8 seconden voor de README of de hele MP4.

[![use-by v0.3.0](../version.gif)](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

**[Voeg met één GitHub Actions-workflow aan elke nieuwe release een GIF toe](../../action/README.md)**

## Zo gebruik je het

1. Open https://monlex13.github.io/repofilm/.
2. Plak een link zoals `github.com/owner/repo`. `owner/repo` werkt ook.
3. Klik op **Make it** (Maak hem). De preview speelt in een loop. Klik erop om te pauzeren of af te spelen.
4. Kies **Wide** (Liggend) (1920x1080), **Vertical** (Staand) (1080x1920) of **Square** (Vierkant) (1080x1080).
5. Klik op **Sound** (Geluid) om de muziek in de preview te horen.
6. Klik op **Download MP4** (MP4 downloaden).

`https://monlex13.github.io/repofilm/#owner/repo` opent een film direct. **Copy link to this film** (Link naar deze film kopiëren) kopieert dat adres.

## Wat er in de film komt

Ben je de auteur van een repo, dan kun je de film verbeteren door de repo en de README te verbeteren.

| Scène | Waar die vandaan komt | Wanneer die te zien is |
|---|---|---|
| Naam | Naam van de repo, owner en avatar van de owner | Altijd |
| Over | De beschrijving van de repo, tot 26 woorden of 180 tekens | Er is een beschrijving |
| Afbeelding | Een afbeelding uit de README | Een afbeelding voldoet aan de regels hieronder |
| Features | Tot 4 items uit de README | Er zijn minstens 3 items gevonden |
| Topics | Topics van de repo | Geen features, en minstens 3 topics |
| Code | Een codevoorbeeld uit de README | Een blok voldoet aan de regels hieronder |
| Talen | De taalstatistieken van GitHub | Meer dan één taal is boven 1% |
| Stars | Aantal stars | 10 stars of meer |
| Mensen | Gezichten van tot 24 contributors | Minstens 5 gezichten worden geladen |
| Laatste release | Tag en datum van de laatste release | De film is nog korter dan 14 seconden |
| Sinds (jaar) | Het jaar waarin de repo is aangemaakt | De repo is ouder dan een jaar en de film is nog korter dan 14 seconden |
| Installatie | Eén installatiecommando uit de README | Er is een commando gevonden |
| Einde | Naam en adres van de repo | Altijd |

De grootste taal bepaalt ook de hoofdkleur.

Een film duurt hooguit 22 seconden. Is er te veel, dan vallen scènes in deze volgorde af tot het past: mensen, talen, topics, laatste release, code. Een repo met weinig om te laten zien krijgt een film die korter is dan 14 seconden.

### Afbeelding

- De eerste vijf afbeeldingen in de README komen in aanmerking. Badges, SVG-bestanden en sponsorafbeeldingen worden overgeslagen.
- De eerste die minstens 600x280 is, met breedte gedeeld door hoogte tussen 0.8 en 3.2, wordt gebruikt.
- Het moet een bestand in de repo zijn of gehost worden op een van de `githubusercontent.com`-imagehosts van GitHub. `github.com/user-attachments`-links worden niet gelezen.

### Features

Deze plekken worden op volgorde geprobeerd. De eerste die minstens 3 items oplevert, wint.

1. Lijstitems die vetgedrukt beginnen.
2. Lijstitems onder een kop die "feature", "highlight" of "why " bevat. Na die sectie moet nog een kop volgen.
3. HTML-lijstitems die beginnen met `<b>` of `<strong>`.
4. De eerste kolom van een tabel met "feature" in de kopregel.

Elk item moet 4 tot 43 tekens zijn. Vragen, items met pijlen en items die met een linkadres beginnen, worden overgeslagen. Tekst in codeblokken wordt genegeerd.

### Code

- Een fenced codeblok met een taaltag. Shell, JSON, YAML, platte tekst, diffs en vergelijkbare blokken worden overgeslagen.
- 3 tot 12 regels, elk hooguit 64 tekens.
- Een langer blok wordt ingekort tot 12 regels of minder, als het kan op een punt waar de haakjes gesloten zijn.

### Installatie

- Een regel die begint met een bekend commando, zoals `npx`, `npm install`, `pip install`, `brew install`, `cargo install`, `go install` of `docker run`. Een `$`-prompt mag.
- Hooguit 64 tekens.
- Een commando dat de repo of de owner noemt, krijgt de voorkeur.

## Vergeleken met andere manieren

| | repofilm | Een videoskill voor een coding agent | Remotion met de hand |
|---|---|---|---|
| Installatie | Niets, alleen een actuele browser | Een coding agent, de skill en wat de skill nodig heeft | Node.js en een Remotion-project |
| Account of key | Geen | Meestal een voor de agent | Geen om op je eigen computer te renderen. Controleer de licentievoorwaarden van Remotion |
| Tijd tot een eerste video | Link plakken, dan exporteren | Setup, prompten en renderen | Setup, scènes schrijven en renderen |
| Hoeveel je kunt aanpassen | Weinig: het formaat, en wat er in de repo staat | Veel, door het aan de agent te vragen | Alles, in code |
| Wat ermee te maken is | Eén soort film | Bijna elke film | Bijna elke film |

Wil je een film met een eigen verhaal, ontwerp of beeldmateriaal, gebruik dan een van de andere twee.

## Wat het niet kan

- Bewerk tot drie wijzigingen. Je tekst blijft in de browser en staat niet in de link.
- Het heeft geen voice-over en neemt niet op hoe je product in gebruik is.
- Het leest alleen publieke repo's.
- [GitHub API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) · `owner/repo` × 5 · `owner/repo/releases/tag/v1` × 3 / 4
- De woorden die de film toevoegt, zoals "contributors" en "Latest release", zijn in het Engels.
- In een staande film kan een brede afbeelding rechts worden afgesneden.
- MP4 · Het heeft een browser nodig die video kan encoden met WebCodecs. Waar H.264 niet beschikbaar is, gebruikt het VP9, dat sommige spelers niet kunnen openen.
- Het geluid in het bestand is AAC, of Opus waar AAC niet beschikbaar is. Kan de browser geen van beide encoden, dan heeft het bestand geen geluid.

Controleer voor publicatie de rechten op tekst en beeld.

## Privacy

De pagina vraagt de repo op bij de API van GitHub en laadt afbeeldingen van de imagehosts van GitHub. Er is geen server van ons. De video wordt op je eigen computer gemaakt. De pagina slaat niets op. De naam van de repo komt in de adresbalk, dus je browsergeschiedenis kan die bewaren. Bewerk tot drie wijzigingen. Je tekst blijft in de browser en staat niet in de link.

## Hoe het werkt

- `repo.js` leest de repo via de publieke API van GitHub en kiest wat de film nodig heeft.
- `gif.js` · GIF89a · 640×360 / 360×640 / 360×360 · 10 fps
- `film.js` tekent de film op een canvas. Een frame hangt alleen af van de tijd, dus de preview en de export tonen hetzelfde beeld.
- `sound.js` genereert de soundtrack.
- `export.js` encodet 60 frames per seconde met WebCodecs en schrijft de MP4 met mp4-muxer.
- `index.html` is de pagina.

Gewone ES-modules, geen buildstap.

## Zelf draaien

Elke server voor statische bestanden werkt:

```sh
git clone https://github.com/monlex13/repofilm
cd repofilm
python3 -m http.server 8000
```

Open daarna http://localhost:8000.

## Tests

Met Node.js 22.12 of nieuwer:

```sh
node --test
```

De tests hebben geen dependencies en gebruiken het netwerk niet.

## Licentie

MIT.

Onderdelen van anderen:

- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.2, MIT
- Bricolage Grotesque, SIL Open Font License 1.1
- JetBrains Mono, SIL Open Font License 1.1
