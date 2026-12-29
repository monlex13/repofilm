[English](../../README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Português](README.pt-BR.md) | Français | [Italiano](README.it.md) | [Deutsch](README.de.md) | [Nederlands](README.nl.md) | [Polski](README.pl.md) | [Türkçe](README.tr.md) | [Русский](README.ru.md) | [Українська](README.uk.md) | [Bahasa Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [हिन्दी](README.hi.md) | [العربية](README.ar.md) | [فارسی](README.fa.md) | [ไทย](README.th.md)

# Une vidéo de lancement pour n'importe quel repo GitHub

Collez un lien GitHub et obtenez une vidéo de lancement en MP4, créée dans votre navigateur.

**Essayez : https://monlex13.github.io/repofilm/**

Installez la compétence pour Claude Code et Codex avec cette commande. Elle crée trois MP4 à partir d’un projet GitHub public. Node.js 22.12+ et Chrome sont nécessaires.

```sh
npx -y skills add monlex13/repofilm --skill repofilm -a claude-code -a codex -y
```

[![Une vidéo créée par repofilm](../skill.gif)](../skill.mp4)

[MP4](../skill.mp4) · [CLI](../../README.md#make-your-first-film) · [Linux / macOS](../../README.md#skill-limitations)

## [Essayer avec une version](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

Collez le lien d’une version GitHub. Modifiez les trois premiers points distincts ou rédigez-les si la version est sans notes.

`github.com/owner/repo/releases/tag/v1.0.0`

Téléchargez un GIF muet de 8 secondes maximum pour le README ou le MP4 complet.

[![use-by v0.3.0](../version.gif)](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

**[Ajouter un GIF à chaque nouvelle version avec un seul workflow GitHub Actions](../../action/README.md)**

## Utilisation

1. Ouvrez https://monlex13.github.io/repofilm/.
2. Collez un lien comme `github.com/owner/repo`. `owner/repo` fonctionne aussi.
3. Cliquez sur **Make it** (Créer). L'aperçu tourne en boucle. Cliquez dessus pour le mettre en pause ou le relancer.
4. Choisissez **Wide** (Paysage) (1920x1080), **Vertical** (Vertical) (1080x1920) ou **Square** (Carré) (1080x1080).
5. Cliquez sur **Sound** (Son) pour entendre la musique dans l'aperçu.
6. Cliquez sur **Download MP4** (Télécharger le MP4).

`https://monlex13.github.io/repofilm/#owner/repo` ouvre directement une vidéo. **Copy link to this film** (Copier le lien vers cette vidéo) copie cette adresse.

## Ce que contient la vidéo

Si vous êtes l'auteur d'un repo, vous pouvez améliorer sa vidéo en améliorant le repo et son README.

| Scène | Source | Quand elle apparaît |
|---|---|---|
| Nom | Nom du repo, propriétaire et avatar du propriétaire | Toujours |
| Présentation | La description du repo, jusqu'à 26 mots ou 180 caractères | Il y a une description |
| Image | Une image du README | Une image respecte les règles ci-dessous |
| Fonctionnalités | Jusqu'à 4 éléments du README | Au moins 3 éléments sont trouvés |
| Sujets | Topics du repo | Pas de fonctionnalités, et au moins 3 topics |
| Code | Un exemple de code du README | Un bloc respecte les règles ci-dessous |
| Langages | Les statistiques de langages de GitHub | Plus d'un langage dépasse 1% |
| Étoiles | Nombre d'étoiles | 10 étoiles ou plus |
| Personnes | Visages de 24 contributeurs au maximum | Au moins 5 visages se chargent |
| Dernière release | Tag et date de la dernière release | La vidéo fait encore moins de 14 secondes |
| Depuis (année) | L'année de création du repo | Le repo a plus d'un an et la vidéo fait encore moins de 14 secondes |
| Installation | Une commande d'installation du README | Une commande est trouvée |
| Fin | Nom et adresse du repo | Toujours |

Le langage principal détermine aussi la couleur dominante.

Une vidéo dure 22 secondes au maximum. Quand il y a trop de contenu, les scènes sont retirées dans cet ordre jusqu'à ce que tout tienne : personnes, langages, sujets, dernière release, code. Un repo qui a peu à montrer donne une vidéo de moins de 14 secondes.

### Image

- Les cinq premières images du README sont examinées. Les badges, les fichiers SVG et les images de sponsors sont ignorés.
- La première qui fait au moins 600x280, avec un rapport largeur/hauteur entre 0.8 et 3.2, est utilisée.
- Elle doit être un fichier du repo ou être hébergée sur l'un des hôtes d'images `githubusercontent.com` de GitHub. Les liens `github.com/user-attachments` ne sont pas lus.

### Fonctionnalités

Ces emplacements sont essayés dans l'ordre. Le premier qui donne au moins 3 éléments est retenu.

1. Les éléments de liste qui commencent en gras.
2. Les éléments de liste sous un titre qui contient "feature", "highlight" ou "why ". Un autre titre doit suivre la section.
3. Les éléments de liste HTML qui commencent par `<b>` ou `<strong>`.
4. La première colonne d'un tableau dont l'en-tête contient "feature".

Chaque élément doit faire de 4 à 43 caractères. Les questions, les éléments contenant des flèches et ceux qui commencent par l'adresse d'un lien sont ignorés. Le texte dans les blocs de code n'est pas pris en compte.

### Code

- Un bloc de code délimité avec un tag de langage. Les blocs shell, JSON, YAML, texte brut, diff et similaires sont ignorés.
- De 3 à 12 lignes, de 64 caractères au maximum chacune.
- Un bloc plus long est coupé à 12 lignes ou moins, si possible à un endroit où les parenthèses et accolades sont fermées.

### Installation

- Une ligne qui commence par une commande connue, comme `npx`, `npm install`, `pip install`, `brew install`, `cargo install`, `go install` ou `docker run`. Une invite `$` est acceptée.
- 64 caractères au maximum.
- Une commande qui cite le repo ou son propriétaire est préférée.

## Comparaison avec d'autres méthodes

| | repofilm | Une skill vidéo pour un agent de code | Remotion à la main |
|---|---|---|---|
| Installation | Rien, un navigateur récent | Un agent de code, la skill et ce dont la skill a besoin | Node.js et un projet Remotion |
| Compte ou clé | Aucun | En général un pour l'agent | Aucun pour le rendu sur votre machine. Vérifiez les conditions de la licence de Remotion |
| Temps pour une première vidéo | Coller un lien, puis exporter | Configuration, prompts et rendu | Configuration, écriture des scènes et rendu |
| Ce que vous pouvez modifier | Peu : le format, et ce que dit le repo | Beaucoup, en le demandant à l'agent | Tout, dans le code |
| Ce qu'on peut produire | Un seul type de vidéo | Presque n'importe quelle vidéo | Presque n'importe quelle vidéo |

Si vous voulez une vidéo avec votre propre scénario, design ou images, utilisez l'une des deux autres méthodes.

## Limites

- Modifiez jusqu’à trois nouveautés. Vos textes restent dans le navigateur et sont exclus du lien.
- Il n'y a pas de voix off et votre produit n'est pas filmé en cours d'utilisation.
- Seuls les repos publics sont lus.
- [GitHub API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) · `owner/repo` × 5 · `owner/repo/releases/tag/v1` × 3 / 4
- Les mots ajoutés par la vidéo, comme "contributors" et "Latest release", sont en anglais.
- Dans une vidéo verticale, une image large peut être rognée à droite.
- MP4 · Il faut un navigateur capable d'encoder de la vidéo avec WebCodecs. Quand H.264 n'est pas disponible, VP9 est utilisé, et certains lecteurs ne savent pas l'ouvrir.
- Le son du fichier est en AAC, ou en Opus quand AAC n'est pas disponible. Si le navigateur ne peut encoder ni l'un ni l'autre, le fichier n'a pas de son.

Vérifiez les droits sur les textes et les images avant publication.

## Confidentialité

La page interroge l'API de GitHub sur le repo et charge des images depuis les hôtes d'images de GitHub. Nous n'avons aucun serveur. La vidéo est créée sur votre ordinateur. La page n'enregistre rien. Le nom du repo apparaît dans la barre d'adresse, il peut donc rester dans l'historique du navigateur. Modifiez jusqu’à trois nouveautés. Vos textes restent dans le navigateur et sont exclus du lien.

## Fonctionnement

- `repo.js` lit le repo via l'API publique de GitHub et sélectionne ce dont la vidéo a besoin.
- `gif.js` · GIF89a · 640×360 / 360×640 / 360×360 · 10 fps
- `film.js` dessine la vidéo sur un canvas. Une frame ne dépend que du temps, l'aperçu et l'export affichent donc la même image.
- `sound.js` génère la bande-son.
- `export.js` encode 60 frames par seconde avec WebCodecs et écrit le MP4 avec mp4-muxer.
- `index.html` est la page.

De simples modules ES, sans étape de build.

## Lancer en local

N'importe quel serveur de fichiers statiques convient :

```sh
git clone https://github.com/monlex13/repofilm
cd repofilm
python3 -m http.server 8000
```

Ouvrez ensuite http://localhost:8000.

## Tests

Avec Node.js 22.12 ou plus récent :

```sh
node --test
```

Les tests n'ont aucune dépendance et n'utilisent pas le réseau.

## Licence

MIT.

Composants tiers :

- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.2, MIT
- Bricolage Grotesque, SIL Open Font License 1.1
- JetBrains Mono, SIL Open Font License 1.1
