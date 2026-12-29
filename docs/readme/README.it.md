[English](../../README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Português](README.pt-BR.md) | [Français](README.fr.md) | Italiano | [Deutsch](README.de.md) | [Nederlands](README.nl.md) | [Polski](README.pl.md) | [Türkçe](README.tr.md) | [Русский](README.ru.md) | [Українська](README.uk.md) | [Bahasa Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [हिन्दी](README.hi.md) | [العربية](README.ar.md) | [فارسی](README.fa.md) | [ไทย](README.th.md)

# Un video di lancio per qualsiasi repo GitHub

Incolla un link di GitHub e ottieni un video di lancio in MP4, creato nel tuo browser.

**Provalo: https://monlex13.github.io/repofilm/**

Installa la skill per Claude Code e Codex con questo comando. Genera tre MP4 da un progetto GitHub pubblico. Servono Node.js 22.12+ e Chrome.

```sh
npx -y skills add monlex13/repofilm --skill repofilm -a claude-code -a codex -y
```

[![Un video creato con repofilm](../skill.gif)](../skill.mp4)

[MP4](../skill.mp4) · [CLI](../../README.md#make-your-first-film) · [Linux / macOS](../../README.md#skill-limitations)

## [Prova con una versione](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

Incolla il link di una versione GitHub. Modifica i primi tre punti distinti o scrivili se il tag non ha note.

`github.com/owner/repo/releases/tag/v1.0.0`

Scarica una GIF senza audio fino a 8 secondi per il README o il video MP4 completo.

[![use-by v0.3.0](../version.gif)](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

**[Aggiungi una GIF a ogni nuova versione con un solo flusso di lavoro GitHub Actions](../../action/README.md)**

## Come si usa

1. Apri https://monlex13.github.io/repofilm/.
2. Incolla un link come `github.com/owner/repo`. Va bene anche `owner/repo`.
3. Premi **Make it** (Crea). L'anteprima va in loop. Fai clic per metterla in pausa o farla ripartire.
4. Scegli **Wide** (Orizzontale) (1920x1080), **Vertical** (Verticale) (1080x1920) o **Square** (Quadrato) (1080x1080).
5. Premi **Sound** (Audio) per sentire la musica nell'anteprima.
6. Premi **Download MP4** (Scarica MP4).

`https://monlex13.github.io/repofilm/#owner/repo` apre direttamente un video. **Copy link to this film** (Copia il link a questo video) copia quell'indirizzo.

## Cosa finisce nel video

Se sei l'autore di un repo, puoi migliorare il suo video migliorando il repo e il README.

| Scena | Da dove viene | Quando compare |
|---|---|---|
| Nome | Nome del repo, proprietario e avatar del proprietario | Sempre |
| Descrizione | La descrizione del repo, fino a 26 parole o 180 caratteri | C'è una descrizione |
| Immagine | Un'immagine del README | Un'immagine rispetta le regole qui sotto |
| Funzionalità | Fino a 4 voci del README | Vengono trovate almeno 3 voci |
| Argomenti | Topics del repo | Nessuna funzionalità e almeno 3 topics |
| Codice | Un esempio di codice del README | Un blocco rispetta le regole qui sotto |
| Linguaggi | Le statistiche sui linguaggi di GitHub | Più di un linguaggio supera l'1% |
| Stelle | Numero di stelle | 10 stelle o più |
| Persone | Volti di massimo 24 contributor | Si caricano almeno 5 volti |
| Ultima release | Tag e data dell'ultima release | Il video dura ancora meno di 14 secondi |
| Dal (anno) | L'anno di creazione del repo | Il repo ha più di un anno e il video dura ancora meno di 14 secondi |
| Installazione | Un comando di installazione del README | Viene trovato un comando |
| Finale | Nome e indirizzo del repo | Sempre |

Il linguaggio più usato determina anche il colore principale.

Un video dura al massimo 22 secondi. Quando il contenuto è troppo, le scene vengono tolte in quest'ordine finché non ci sta: persone, linguaggi, argomenti, ultima release, codice. Un repo con poco da mostrare produce un video più corto di 14 secondi.

### Immagine

- Vengono considerate le prime cinque immagini del README. Badge, file SVG e immagini degli sponsor vengono saltati.
- Si usa la prima che misura almeno 600x280, con un rapporto tra larghezza e altezza compreso tra 0.8 e 3.2.
- Deve essere un file del repo oppure stare su uno degli host di immagini `githubusercontent.com` di GitHub. I link `github.com/user-attachments` non vengono letti.

### Funzionalità

Questi punti vengono provati in ordine. Vale il primo che fornisce almeno 3 voci.

1. Voci di elenco che iniziano in grassetto.
2. Voci di elenco sotto un titolo che contiene "feature", "highlight" o "why ". La sezione deve essere seguita da un altro titolo.
3. Voci di elenco HTML che iniziano con `<b>` o `<strong>`.
4. La prima colonna di una tabella che ha "feature" nell'intestazione.

Ogni voce deve avere da 4 a 43 caratteri. Le domande, le voci con frecce e quelle che iniziano con l'indirizzo di un link vengono saltate. Il testo nei blocchi di codice viene ignorato.

### Codice

- Un blocco di codice delimitato con il tag del linguaggio. I blocchi shell, JSON, YAML, testo semplice, diff e simili vengono saltati.
- Da 3 a 12 righe, ciascuna di massimo 64 caratteri.
- Un blocco più lungo viene tagliato a 12 righe o meno, se possibile in un punto in cui le parentesi sono chiuse.

### Installazione

- Una riga che inizia con un comando noto, come `npx`, `npm install`, `pip install`, `brew install`, `cargo install`, `go install` o `docker run`. Il prompt `$` è ammesso.
- Massimo 64 caratteri.
- Viene preferito un comando che cita il repo o il suo proprietario.

## Confronto con altri metodi

| | repofilm | Una skill video per un agente di programmazione | Remotion a mano |
|---|---|---|---|
| Installazione | Niente, un browser aggiornato | Un agente di programmazione, la skill e ciò che serve alla skill | Node.js e un progetto Remotion |
| Account o chiave | Nessuno | Di solito uno per l'agente | Nessuno per il rendering sul tuo computer. Controlla i termini della licenza di Remotion |
| Tempo per il primo video | Incolli un link ed esporti | Setup, prompt e rendering | Setup, scrittura delle scene e rendering |
| Quanto puoi modificare | Poco: il formato e quello che dice il repo | Molto, chiedendo all'agente | Tutto, nel codice |
| Cosa può produrre | Un solo tipo di video | Quasi qualsiasi video | Quasi qualsiasi video |

Se vuoi un video con una storia, un design o riprese tue, usa uno degli altri due metodi.

## Cosa non fa

- Modifica fino a tre novità. Le modifiche restano nel browser e non sono incluse nel link.
- Non ha una voce fuori campo e non registra il tuo prodotto in uso.
- Legge solo repo pubblici.
- [GitHub API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) · `owner/repo` × 5 · `owner/repo/releases/tag/v1` × 3 / 4
- Le parole aggiunte dal video, come "contributors" e "Latest release", sono in inglese.
- In un video verticale, un'immagine larga può risultare tagliata a destra.
- MP4 · Serve un browser in grado di codificare video con WebCodecs. Dove H.264 non è disponibile usa VP9, che alcuni player non riescono ad aprire.
- L'audio nel file è AAC, oppure Opus dove AAC non è disponibile. Se il browser non riesce a codificare nessuno dei due, il file è senza audio.

Prima di pubblicare verifica i diritti su testi e immagini.

## Privacy

La pagina richiede il repo all'API di GitHub e carica le immagini dagli host di immagini di GitHub. Non c'è nessun server nostro. Il video viene creato sul tuo computer. La pagina non memorizza nulla. Il nome del repo finisce nella barra degli indirizzi, quindi può restare nella cronologia del browser. Modifica fino a tre novità. Le modifiche restano nel browser e non sono incluse nel link.

## Come funziona

- `repo.js` legge il repo dall'API pubblica di GitHub e sceglie ciò che serve al video.
- `gif.js` · GIF89a · 640×360 / 360×640 / 360×360 · 10 fps
- `film.js` disegna il video su un canvas. Un frame dipende solo dal tempo, quindi anteprima ed esportazione mostrano la stessa immagine.
- `sound.js` genera la colonna sonora.
- `export.js` codifica 60 frame al secondo con WebCodecs e scrive l'MP4 con mp4-muxer.
- `index.html` è la pagina.

Semplici moduli ES, senza build.

## Eseguirlo in locale

Va bene qualsiasi server di file statici:

```sh
git clone https://github.com/monlex13/repofilm
cd repofilm
python3 -m http.server 8000
```

Poi apri http://localhost:8000.

## Test

Con Node.js 22.12 o successivo:

```sh
node --test
```

I test non hanno dipendenze e non usano la rete.

## Licenza

MIT.

Componenti di terze parti:

- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.2, MIT
- Bricolage Grotesque, SIL Open Font License 1.1
- JetBrains Mono, SIL Open Font License 1.1
