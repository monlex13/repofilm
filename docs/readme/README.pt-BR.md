[English](../../README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | Português | [Français](README.fr.md) | [Italiano](README.it.md) | [Deutsch](README.de.md) | [Nederlands](README.nl.md) | [Polski](README.pl.md) | [Türkçe](README.tr.md) | [Русский](README.ru.md) | [Українська](README.uk.md) | [Bahasa Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [हिन्दी](README.hi.md) | [العربية](README.ar.md) | [فارسی](README.fa.md) | [ไทย](README.th.md)

# Um vídeo de lançamento para qualquer repo do GitHub

Cole um link do GitHub e receba um vídeo de lançamento em MP4, feito no seu navegador.

**Teste: https://monlex13.github.io/repofilm/**

Instale a habilidade para Claude Code e Codex com este comando. Ela gera três MP4 de um projeto público do GitHub. Requer Node.js 22.12+ e Chrome.

```sh
npx -y skills add monlex13/repofilm --skill repofilm -a claude-code -a codex -y
```

[![Um vídeo feito pelo repofilm](../skill.gif)](../skill.mp4)

[MP4](../skill.mp4) · [CLI](../../README.md#make-your-first-film) · [Linux / macOS](../../README.md#skill-limitations)

## [Testar com uma versão](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

Cole o link de uma versão do GitHub. Edite os três primeiros itens diferentes ou escreva os seus se não houver notas.

`github.com/owner/repo/releases/tag/v1.0.0`

Baixe um GIF sem som de até 8 segundos para o README ou o MP4 completo.

[![use-by v0.3.0](../version.gif)](https://monlex13.github.io/repofilm/#monlex13/use-by/releases/tag/v0.3.0)

**[Adicione um GIF a cada nova versão com um único fluxo do GitHub Actions](../../action/README.md)**

## Como usar

1. Abra https://monlex13.github.io/repofilm/.
2. Cole um link como `github.com/owner/repo`. `owner/repo` também funciona.
3. Clique em **Make it** (Criar). A prévia toca em loop. Clique nela para pausar ou continuar.
4. Escolha **Wide** (Horizontal) (1920x1080), **Vertical** (Vertical) (1080x1920) ou **Square** (Quadrado) (1080x1080).
5. Clique em **Sound** (Som) para ouvir a música na prévia.
6. Clique em **Download MP4** (Baixar MP4).

`https://monlex13.github.io/repofilm/#owner/repo` abre um vídeo direto. **Copy link to this film** (Copiar o link deste vídeo) copia esse endereço.

## O que entra no vídeo

Se você é o autor de um repo, pode melhorar o vídeo dele melhorando o repo e o README.

| Cena | De onde vem | Quando aparece |
|---|---|---|
| Nome | Nome do repo, dono e avatar do dono | Sempre |
| Sobre | A descrição do repo, até 26 palavras ou 180 caracteres | Há uma descrição |
| Imagem | Uma imagem do README | Uma imagem atende às regras abaixo |
| Recursos | Até 4 itens do README | Pelo menos 3 itens são encontrados |
| Tópicos | Topics do repo | Não há recursos e há pelo menos 3 topics |
| Código | Um exemplo de código do README | Um bloco atende às regras abaixo |
| Linguagens | As estatísticas de linguagens do GitHub | Mais de uma linguagem passa de 1% |
| Estrelas | Número de estrelas | 10 estrelas ou mais |
| Pessoas | Rostos de até 24 contribuidores | Pelo menos 5 rostos carregam |
| Última release | Tag e data da última release | O vídeo ainda tem menos de 14 segundos |
| Desde (ano) | O ano em que o repo foi criado | O repo tem mais de um ano e o vídeo ainda tem menos de 14 segundos |
| Instalação | Um comando de instalação do README | Um comando é encontrado |
| Final | Nome e endereço do repo | Sempre |

A linguagem mais usada também define a cor principal.

Um vídeo tem no máximo 22 segundos. Quando há conteúdo demais, as cenas são removidas nesta ordem até caber: pessoas, linguagens, tópicos, última release, código. Um repo com pouco a mostrar gera um vídeo com menos de 14 segundos.

### Imagem

- As cinco primeiras imagens do README são consideradas. Badges, arquivos SVG e imagens de patrocinadores são ignorados.
- É usada a primeira que tenha pelo menos 600x280 e largura dividida pela altura entre 0.8 e 3.2.
- Ela precisa ser um arquivo do repo ou estar hospedada em um dos hosts de imagens `githubusercontent.com` do GitHub. Links `github.com/user-attachments` não são lidos.

### Recursos

Estes lugares são testados em ordem. Vale o primeiro que der pelo menos 3 itens.

1. Itens de lista que começam em negrito.
2. Itens de lista sob um título que contenha "feature", "highlight" ou "why ". Precisa haver outro título depois da seção.
3. Itens de lista HTML que começam com `<b>` ou `<strong>`.
4. A primeira coluna de uma tabela que tenha "feature" no cabeçalho.

Cada item precisa ter de 4 a 43 caracteres. Perguntas, itens com setas e itens que começam com o endereço de um link são ignorados. O texto dentro de blocos de código não é considerado.

### Código

- Um bloco de código cercado com a tag da linguagem. Blocos de shell, JSON, YAML, texto puro, diffs e similares são ignorados.
- De 3 a 12 linhas, cada uma com no máximo 64 caracteres.
- Um bloco maior é cortado para 12 linhas ou menos, se possível em um ponto em que os parênteses e chaves estejam fechados.

### Instalação

- Uma linha que começa com um comando conhecido, como `npx`, `npm install`, `pip install`, `brew install`, `cargo install`, `go install` ou `docker run`. Pode ter o prompt `$`.
- No máximo 64 caracteres.
- Um comando que cita o repo ou o dono tem preferência.

## Comparação com outras opções

| | repofilm | Uma skill de vídeo para um agente de código | Remotion na mão |
|---|---|---|---|
| Instalação | Nada, um navegador atual | Um agente de código, a skill e o que a skill exigir | Node.js e um projeto Remotion |
| Conta ou chave | Nenhuma | Normalmente uma para o agente | Nenhuma para renderizar no seu computador. Confira os termos da licença do Remotion |
| Tempo até o primeiro vídeo | Colar um link e exportar | Configuração, prompts e renderização | Configuração, escrita das cenas e renderização |
| Quanto dá para mudar | Pouco: o formato e o que o repo diz | Muito, pedindo ao agente | Tudo, no código |
| O que consegue fazer | Um tipo de vídeo | Quase qualquer vídeo | Quase qualquer vídeo |

Se você quer um vídeo com roteiro, design ou gravações próprias, use uma das outras duas opções.

## O que ele não faz

- Edite até três alterações. Suas edições ficam no navegador e não entram no link.
- Não tem narração e não grava o seu produto em uso.
- Lê apenas repos públicos.
- [GitHub API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) · `owner/repo` × 5 · `owner/repo/releases/tag/v1` × 3 / 4
- As palavras que o vídeo acrescenta, como "contributors" e "Latest release", ficam em inglês.
- Em um vídeo vertical, uma imagem larga pode ser cortada à direita.
- MP4 · Precisa de um navegador que consiga codificar vídeo com WebCodecs. Onde H.264 não está disponível, usa VP9, que alguns players não abrem.
- O som do arquivo é AAC, ou Opus onde AAC não está disponível. Se o navegador não conseguir codificar nenhum dos dois, o arquivo fica sem som.

Confira os direitos sobre os textos e as imagens antes de publicar.

## Privacidade

A página consulta o repo na API do GitHub e carrega imagens dos hosts de imagens do GitHub. Não há nenhum servidor nosso. O vídeo é feito no seu computador. A página não armazena nada. O nome do repo vai para a barra de endereços, então ele pode ficar no histórico do navegador. Edite até três alterações. Suas edições ficam no navegador e não entram no link.

## Como funciona

- `repo.js` lê o repo pela API pública do GitHub e escolhe o que o vídeo precisa.
- `gif.js` · GIF89a · 640×360 / 360×640 / 360×360 · 10 fps
- `film.js` desenha o vídeo em um canvas. Cada frame depende só do tempo, então a prévia e a exportação mostram a mesma imagem.
- `sound.js` gera a trilha sonora.
- `export.js` codifica 60 frames por segundo com WebCodecs e grava o MP4 com mp4-muxer.
- `index.html` é a página.

Módulos ES puros, sem etapa de build.

## Rode localmente

Qualquer servidor de arquivos estáticos serve:

```sh
git clone https://github.com/monlex13/repofilm
cd repofilm
python3 -m http.server 8000
```

Depois abra http://localhost:8000.

## Testes

Com Node.js 22.12 ou mais recente:

```sh
node --test
```

Os testes não têm dependências e não usam a rede.

## Licença

MIT.

Partes de terceiros:

- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.2, MIT
- Bricolage Grotesque, SIL Open Font License 1.1
- JetBrains Mono, SIL Open Font License 1.1
