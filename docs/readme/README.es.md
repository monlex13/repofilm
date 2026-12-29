[English](../../README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | Español | [Português](README.pt-BR.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Deutsch](README.de.md) | [Nederlands](README.nl.md) | [Polski](README.pl.md) | [Türkçe](README.tr.md) | [Русский](README.ru.md) | [Українська](README.uk.md) | [Bahasa Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [हिन्दी](README.hi.md) | [العربية](README.ar.md) | [فارسی](README.fa.md) | [ไทย](README.th.md)

# Un video de lanzamiento para cualquier repo de GitHub

Pega un enlace de GitHub y obtén un video de lanzamiento en MP4, generado en tu navegador.

**Pruébalo: https://monlex13.github.io/repofilm/**

Instala la habilidad para Claude Code y Codex con este comando. Genera tres MP4 de un proyecto público de GitHub. Requiere Node.js 22.12+ y Chrome.

```sh
npx -y skills add monlex13/repofilm --skill repofilm -a claude-code -a codex -y
```

[![Un video hecho con repofilm](../skill.gif)](../skill.mp4)

[MP4](../skill.mp4) · [CLI](../../README.md#make-your-first-film) · [Linux / macOS](../../README.md#skill-limitations)

## [Probar con una versión](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

Pega el enlace de una versión de GitHub. Edita los tres primeros puntos distintos o escríbelos si la etiqueta no tiene notas.

`github.com/owner/repo/releases/tag/v1.0.0`

Descarga un GIF sin sonido de hasta 8 segundos para el README o el MP4 completo.

[![use-by v0.3.0](../version.gif)](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

**[Añade un GIF a cada nueva versión con un solo flujo de GitHub Actions](../../action/README.md)**

## Cómo se usa

1. Abre https://monlex13.github.io/repofilm/.
2. Pega un enlace como `github.com/owner/repo`. `owner/repo` también sirve.
3. Pulsa **Make it** (Crear). La vista previa se reproduce en bucle. Haz clic en ella para pausarla o reanudarla.
4. Elige **Wide** (Horizontal) (1920x1080), **Vertical** (Vertical) (1080x1920) o **Square** (Cuadrado) (1080x1080).
5. Pulsa **Sound** (Sonido) para oír la música en la vista previa.
6. Pulsa **Download MP4** (Descargar MP4).

`https://monlex13.github.io/repofilm/#owner/repo` abre un video directamente. **Copy link to this film** (Copiar el enlace a este video) copia esa dirección.

## Qué entra en el video

Si eres el autor de un repo, puedes mejorar su video mejorando el repo y su README.

| Escena | De dónde sale | Cuándo aparece |
|---|---|---|
| Nombre | Nombre del repo, propietario y avatar del propietario | Siempre |
| Descripción | La descripción del repo, hasta 26 palabras o 180 caracteres | Hay una descripción |
| Imagen | Una imagen del README | Una imagen cumple las reglas de abajo |
| Funcionalidades | Hasta 4 elementos del README | Se encuentran al menos 3 elementos |
| Temas | Topics del repo | No hay funcionalidades y hay al menos 3 topics |
| Código | Un ejemplo de código del README | Un bloque cumple las reglas de abajo |
| Lenguajes | Las estadísticas de lenguajes de GitHub | Más de un lenguaje supera el 1% |
| Estrellas | Número de estrellas | 10 estrellas o más |
| Personas | Caras de hasta 24 colaboradores | Cargan al menos 5 caras |
| Última release | Tag y fecha de la última release | El video aún dura menos de 14 segundos |
| Desde (año) | El año en que se creó el repo | El repo tiene más de un año y el video aún dura menos de 14 segundos |
| Instalación | Un comando de instalación del README | Se encuentra un comando |
| Final | Nombre y dirección del repo | Siempre |

El lenguaje más usado también define el color principal.

Un video dura como máximo 22 segundos. Cuando sobra contenido, las escenas se quitan en este orden hasta que quepa: personas, lenguajes, temas, última release, código. Un repo con poco que mostrar da un video de menos de 14 segundos.

### Imagen

- Se consideran las cinco primeras imágenes del README. Se omiten los badges, los archivos SVG y las imágenes de patrocinadores.
- Se usa la primera que mida al menos 600x280 y cuyo ancho dividido por el alto esté entre 0.8 y 3.2.
- Debe ser un archivo del repo o estar alojada en uno de los hosts de imágenes `githubusercontent.com` de GitHub. Los enlaces `github.com/user-attachments` no se leen.

### Funcionalidades

Estos sitios se prueban en orden. Gana el primero que dé al menos 3 elementos.

1. Elementos de lista que empiezan en negrita.
2. Elementos de lista bajo un encabezado que contenga "feature", "highlight" o "why ". Debe haber otro encabezado después de la sección.
3. Elementos de lista HTML que empiezan con `<b>` o `<strong>`.
4. La primera columna de una tabla que tenga "feature" en su cabecera.

Cada elemento necesita entre 4 y 43 caracteres. Se omiten las preguntas, los elementos con flechas y los que empiezan con la dirección de un enlace. El texto dentro de bloques de código se ignora.

### Código

- Un bloque de código delimitado con etiqueta de lenguaje. Se omiten los bloques de shell, JSON, YAML, texto plano, diffs y similares.
- De 3 a 12 líneas, cada una de 64 caracteres como máximo.
- Un bloque más largo se recorta a 12 líneas o menos, si es posible en un punto donde los paréntesis y llaves estén cerrados.

### Instalación

- Una línea que empiece con un comando conocido, como `npx`, `npm install`, `pip install`, `brew install`, `cargo install`, `go install` o `docker run`. Puede llevar el prompt `$`.
- 64 caracteres como máximo.
- Se prefiere un comando que nombre el repo o a su propietario.

## Comparación con otras opciones

| | repofilm | Una skill de video para un agente de programación | Remotion a mano |
|---|---|---|---|
| Instalación | Nada, un navegador actual | Un agente de programación, la skill y lo que la skill necesite | Node.js y un proyecto de Remotion |
| Cuenta o clave | Ninguna | Normalmente una para el agente | Ninguna para renderizar en tu propio equipo. Revisa los términos de la licencia de Remotion |
| Tiempo hasta el primer video | Pegar un enlace y exportar | Configuración, prompts y renderizado | Configuración, escribir las escenas y renderizado |
| Cuánto puedes cambiar | Poco: el formato y lo que diga el repo | Mucho, pidiéndoselo al agente | Todo, en el código |
| Qué puede hacer | Un solo tipo de video | Casi cualquier video | Casi cualquier video |

Si quieres un video con tu propia historia, diseño o material grabado, usa una de las otras dos opciones.

## Qué no puede hacer

- Edita hasta tres cambios. Tus textos se quedan en el navegador y no se incluyen en el enlace.
- No tiene voz en off y no graba tu producto en funcionamiento.
- Solo lee repos públicos.
- [GitHub API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) · `owner/repo` × 5 · `owner/repo/releases/tag/v1` × 3 / 4
- Las palabras que añade el video, como "contributors" y "Latest release", están en inglés.
- En un video vertical, una imagen ancha puede quedar recortada por la derecha.
- MP4 · Necesita un navegador que pueda codificar video con WebCodecs. Donde H.264 no está disponible usa VP9, que algunos reproductores no pueden abrir.
- El sonido del archivo es AAC, u Opus donde AAC no está disponible. Si el navegador no puede codificar ninguno de los dos, el archivo no tiene sonido.

Comprueba los derechos de los textos e imágenes antes de publicar.

## Privacidad

La página pide los datos del repo a la API de GitHub y carga imágenes desde los hosts de imágenes de GitHub. No hay ningún servidor nuestro. El video se genera en tu equipo. La página no guarda nada. El nombre del repo aparece en la barra de direcciones, así que puede quedar en el historial del navegador. Edita hasta tres cambios. Tus textos se quedan en el navegador y no se incluyen en el enlace.

## Cómo funciona

- `repo.js` lee el repo desde la API pública de GitHub y elige lo que necesita el video.
- `gif.js` · GIF89a · 640×360 / 360×640 / 360×360 · 10 fps
- `film.js` dibuja el video en un canvas. Cada frame depende solo del tiempo, así que la vista previa y la exportación muestran la misma imagen.
- `sound.js` genera la banda sonora.
- `export.js` codifica 60 frames por segundo con WebCodecs y escribe el MP4 con mp4-muxer.
- `index.html` es la página.

Módulos ES sin más, sin paso de build.

## Ejecútalo en local

Sirve cualquier servidor de archivos estáticos:

```sh
git clone https://github.com/monlex13/repofilm
cd repofilm
python3 -m http.server 8000
```

Después abre http://localhost:8000.

## Tests

Con Node.js 22.12 o posterior:

```sh
node --test
```

Los tests no tienen dependencias y no usan la red.

## Licencia

MIT.

Componentes de terceros:

- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.2, MIT
- Bricolage Grotesque, SIL Open Font License 1.1
- JetBrains Mono, SIL Open Font License 1.1
