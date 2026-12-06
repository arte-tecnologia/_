# Arte & Tecnologia

![Arte & Tecnologia: um & feito de partículas de luz. Criações. Compartilhamentos. Orientações.](assets/thumbnail.jpg)

Portal *one page* de **Marina Micas Jardim** que reúne os projetos, as soluções e os serviços de Arte & Tecnologia.

**Criações.** Projetos, experiências e soluções que integram arte e tecnologia.
**Compartilhamentos.** Conhecimento por meio de palestras e oficinas.
**Orientações.** Instituições e organizações com consultorias especializadas.

- **Site:** https://arte-tecnologia.github.io/_/
- **Contato:** [LinkedIn de Marina Micas Jardim](https://www.linkedin.com/in/marinamicas/)

O portal só apresenta os projetos e dá acesso a eles. Cada projeto continua no seu próprio repositório e no seu
próprio endereço.

## Sumário

1. [Seções do site](#seções-do-site)
2. [Estrutura de arquivos](#estrutura-de-arquivos)
3. [Como atualizar o conteúdo](#como-atualizar-o-conteúdo)
4. [Imagens e mídia](#imagens-e-mídia)
5. [Canal de contato](#canal-de-contato)
6. [Thumbnail de compartilhamento](#thumbnail-de-compartilhamento)
7. [Cache: o número `?v=`](#cache-o-número-v)
8. [Efeitos visuais](#efeitos-visuais)
9. [Rodar no computador](#rodar-no-computador)
10. [Publicar no GitHub Pages](#publicar-no-github-pages)
11. [Acessibilidade e desempenho](#acessibilidade-e-desempenho)
12. [Créditos](#créditos)
13. [Direitos autorais](#direitos-autorais)

## Seções do site

| # | Seção | Âncora | O que mostra | De onde vem o conteúdo |
|---|-------|--------|--------------|------------------------|
| 0 | Abertura | `#inicio` | Um "&" feito de partículas de luz que se espalham com o cursor ou o dedo e se desfazem ao rolar, o lema e um atalho para o projeto em destaque | `index.html` + `js/campo.js` |
| 1 | Apresentação | `#apresentacao` | Manifesto em primeira pessoa e as três frentes: Criações, Compartilhamentos, Orientações | `index.html` |
| 2 | Serviços | `#servicos` | Consultorias, palestras e oficinas, e o passo a passo da contratação (sem preços, sempre em reunião remota) | `servicos` em `js/dados.js` + `index.html` |
| 3 | Quem sou | `#equipe` | Marina Micas Jardim, única dona e responsável pelo serviço, com foto e LinkedIn | `equipe` em `js/dados.js` |
| 4 | Projetos | `#projetos` | Holograma Naves em destaque, com simulação dos cacos de luz, mais seis cartões e um espaço para o próximo projeto | `projetos` em `js/dados.js` |
| 5 | Contato | `#contato` | Chamada para conversar e o botão para o LinkedIn | `contato` e `equipe` em `js/dados.js` |

A âncora da seção 3 continua `#equipe`, e as âncoras `#jogos` e `#experiencias`, de seções que já existiram, levam para
Projetos. Assim, links antigos continuam funcionando.

### Projetos apresentados

| # | Projeto | Endereço | Código |
|---|---------|----------|--------|
| 01 | Holograma Naves do Conhecimento (destaque) | [projetos-ebat.github.io/holograma-naves](https://projetos-ebat.github.io/holograma-naves/) | [Projetos-EBAT/holograma-naves](https://github.com/Projetos-EBAT/holograma-naves) |
| 02 | Canivete Brasileiro | [meusestudos.github.io/CaniveteBrasileiro](https://meusestudos.github.io/CaniveteBrasileiro/) | [meusestudos/CaniveteBrasileiro](https://github.com/meusestudos/CaniveteBrasileiro) |
| 03 | Diário de Saúde | [meusestudos.github.io/DiarioSaude](https://meusestudos.github.io/DiarioSaude/) | [meusestudos/DiarioSaude](https://github.com/meusestudos/DiarioSaude) |
| 04 | RPG Linguagem de Programas (jogo educativo, público jovem) | [meusestudos.github.io/RPG-LP-Mundos](https://meusestudos.github.io/RPG-LP-Mundos/) | [meusestudos/RPG-LP-Mundos](https://github.com/meusestudos/RPG-LP-Mundos) |
| 05 | Protocolo Produção: Arquitetos do Caos (jogo educativo, público adulto) | [meusestudos.github.io/RPG-LP-Cartas](https://meusestudos.github.io/RPG-LP-Cartas/) | [meusestudos/RPG-LP-Cartas](https://github.com/meusestudos/RPG-LP-Cartas) |
| 06 | Literadados | [meusestudos.github.io/Literadados](https://meusestudos.github.io/Literadados/) | [meusestudos/Literadados](https://github.com/meusestudos/Literadados) |
| 07 | Modo Ave | [meusestudos.github.io/ModoAve](https://meusestudos.github.io/ModoAve/) | [meusestudos/ModoAve](https://github.com/meusestudos/ModoAve) |

## Estrutura de arquivos

```
index.html              estrutura das seções, textos fixos (manifesto, títulos, rodapé) e meta tags de compartilhamento
css/estilo.css          identidade visual, layout responsivo e animações
js/dados.js             conteúdo editável: site, contato, serviços, equipe (quem sou) e projetos
js/app.js               monta as seções a partir de dados.js e liga as interações (menu, CTAs, cursor, revelações)
js/campo.js             partículas do "&" da abertura (canvas)
js/holograma.js         simulação leve da transição em cacos de luz do Holograma Naves
assets/thumbnail.jpg    imagem de compartilhamento (1200×630)
assets/favicon.svg      ícone da aba
assets/equipe/          fotografia original de Marina Micas Jardim
assets/projetos/<id>/   imagens de cada projeto (capa.jpg, ou quadros e vídeo no caso do Holograma)
.nojekyll               avisa o GitHub Pages para publicar os arquivos como estão
LICENSE                 todos os direitos reservados
```

Não há etapa de build nem dependências: é HTML, CSS e JavaScript puros, com módulos ES.

## Como atualizar o conteúdo

A maior parte do conteúdo fica em **[`js/dados.js`](js/dados.js)**, e a interface se monta sozinha a partir dele.
Os textos fixos (manifesto, títulos e introduções das seções, "Como contratar", chamada do contato, rodapé e meta tags)
ficam direto no **[`index.html`](index.html)**.

Depois de qualquer mudança, troque o número `?v=` (veja [Cache](#cache-o-número-v)).

### `site`

| Campo | Uso |
|-------|-----|
| `nome` | Nome do portal |
| `assinatura` | Lema ("Criações. Compartilhamentos. Orientações.") |
| `descricao` | Descrição curta |

O lema também aparece escrito no `index.html` (abertura, rodapé, título da aba e meta tags) e na thumbnail. Se ele
mudar, atualize todos esses lugares.

### `servicos`

Cada item vira um cartão na seção Serviços.

| Campo | Uso |
|-------|-----|
| `id` | Identificador; vira a âncora `#servico-<id>` |
| `titulo` | Nome do serviço |
| `dimensao` | Etiqueta da frente (Criações, Compartilhamentos ou Orientações) |
| `resumo` | Parágrafo de apresentação |
| `itens` | Lista de tópicos |
| `cta` | Texto do botão, que leva ao contato |
| `glifo` | Símbolo decorativo do cartão |

### `equipe` (seção Quem sou)

| Campo | Uso |
|-------|-----|
| `nome` | Nome completo; a primeira palavra aparece em destaque |
| `foto` | Caminho da foto em `assets/equipe/` |
| `alt` | Texto alternativo da foto |
| `linkedin` | Link do perfil, usado na foto, na legenda e no contato |
| `foco` | Enquadramento da foto no recorte (`object-position`), ex.: `'50% 35%'` |

Com uma pessoa só, o retrato fica centralizado.

### `projetos`

O item com `destaque: true` ocupa a vitrine principal. Os demais viram cartões, na ordem da lista.

| Campo | Onde aparece |
|-------|--------------|
| `id` | Âncora `#projeto-<id>` e nome da pasta em `assets/projetos/` |
| `numero` | Número exibido ("01", "02"...) |
| `destaque` | `true` só no projeto da vitrine |
| `titulo` | Nome do projeto |
| `chamada` | Frase curta em destaque |
| `descricao` | Descrição breve (nos jogos, começa dizendo que são educativos e para qual público) |
| `tecnologias` | Etiquetas com as principais tecnologias |
| `valor` | Texto do bloco "Valor agregado" |
| `links` | Botões: `{ rotulo, url, principal }`. O `principal: true` fica com o botão cheio |
| `midia.poster` | Imagem do cartão (ou imagem inicial da vitrine) |
| `funcionalidades` | Só na vitrine: lista `{ rotulo, texto }` |
| `comandos` | Só na vitrine: os 3 primeiros viram botões que simulam comandos de voz |
| `midia.video` e `midia.quadros` | Só na vitrine: vídeo em loop e as duas imagens alternadas pela simulação dos cacos |
| `creditos` | Só na vitrine: `{ papel, nome }`, ex.: "Participação · Iara Magalhães B. Bartalini" |

**Para incluir um projeto:** copie um item da lista, troque os textos e links, crie a pasta
`assets/projetos/<id>/` com a `capa.jpg` e ajuste os números. O cartão "Próximo projeto" é numerado sozinho.

## Imagens e mídia

- **Capas dos projetos:** use a imagem de divulgação oficial do próprio projeto (a mesma da prévia de link, `og:image`),
  para que a imagem seja fiel ao site. Formato JPG, 1200×630, até cerca de 150 KB. O cartão usa a proporção 40:21.
- **Foto de Quem sou:** a original, sem alterações. Use o campo `foco` para enquadrar em vez de recortar a imagem.
- **Holograma:** `mapa.jpg` e `nave.jpg` são quadros do próprio projeto, e `mapa-loop.mp4` é o vídeo em loop.

## Canal de contato

Hoje o contato é feito pelo LinkedIn de Marina Micas Jardim. Para usar outro canal, preencha em `js/dados.js`, no bloco
`contato`, pelo menos um campo:

```js
export const contato = {
  agenda: '',    // link de agendamento (Calendly, Google Agenda, Cal.com...)
  whatsapp: '',  // só dígitos, com DDI e DDD: '5521999999999'
  email: '',     // e-mail que recebe as solicitações
};
```

- Com **agenda**, os botões "Agendar reunião" abrem o link direto.
- Com **WhatsApp** ou **e-mail**, a seção de contato mostra esses canais.
- **Sem nenhum desses (padrão atual)**, a seção de contato mostra o LinkedIn de quem está na lista `equipe`.

Todos os botões com `data-cta` levam à seção de contato.

## Thumbnail de compartilhamento

`assets/thumbnail.jpg` (1200×630, JPG) é a imagem que aparece quando o link é compartilhado no WhatsApp, LinkedIn, X,
Facebook e outros. Ela mostra "arte & tecnologia", o "&" de partículas, o lema "Criações. Compartilhamentos.
Orientações." e as etiquetas "Consultorias · Palestras · Oficinas".

As meta tags ficam no `<head>` do `index.html`:

- Open Graph: `og:title`, `og:description`, `og:type`, `og:site_name`, `og:locale`, `og:url`, `og:image` (endereço
  absoluto), `og:image:type`, `og:image:width`, `og:image:height` e `og:image:alt`;
- X/Twitter: `twitter:card` (`summary_large_image`), `twitter:title`, `twitter:description`, `twitter:image` e
  `twitter:image:alt`.

**Ao trocar a imagem:** mantenha 1200×630, troque o `?v=` no endereço da imagem nas duas meta tags e confira a prévia
no [Post Inspector do LinkedIn](https://www.linkedin.com/post-inspector/) ou no
[Depurador de Compartilhamento do Facebook](https://developers.facebook.com/tools/debug/), que também limpam o cache
das prévias. O WhatsApp pode levar alguns dias para atualizar prévias de links que já foram enviados.

## Cache: o número `?v=`

O `index.html` carrega `css/estilo.css`, `js/app.js` e a thumbnail com um número de versão no final, por exemplo
`?v=20261206a`. O `js/app.js` importa `./dados.js` com o mesmo número.

**Ao publicar uma mudança**, troque esse número em todos esses lugares, no `index.html` e no `import` do topo de
`js/app.js`, por um novo (por exemplo, a data do dia e uma letra). Assim, navegadores e prévias de link buscam a versão
nova em vez de mostrar uma cópia antiga guardada.

Se uma mudança publicada não aparecer, espere alguns minutos pelo GitHub Pages e recarregue com Ctrl+Shift+R
(Cmd+Shift+R no Mac).

## Efeitos visuais

- **Partículas da abertura** (`js/campo.js`): milhares de pontos formam o "&". O cursor ou o dedo espalha os pontos, e
  ao rolar a página o "&" se desfaz em poeira.
- **Cursor de círculo** (`ligarCursor` em `js/app.js`): com mouse, o ponteiro do sistema fica oculto e só um círculo de
  luz acompanha o movimento, aumentando sobre links e botões. Em telas de toque ou com movimento reduzido, o ponteiro
  normal é mantido.
- **Holograma** (`js/holograma.js`): versão leve da transição em cacos de luz. Ela alterna sozinha enquanto a vitrine
  está na tela e responde aos botões de comando de voz. O efeito real, em Three.js/GLSL, está no projeto original.
- **Botões magnéticos, inclinação das fotos e revelação ao rolar:** em `js/app.js`.

## Rodar no computador

O site usa módulos JavaScript, então precisa de um servidor local. Abrir o `index.html` direto no navegador não
funciona.

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

## Publicar no GitHub Pages

Em **Settings → Pages → Build and deployment**, escolha *Deploy from a branch*, a branch `main` e a pasta `/ (root)`.
O arquivo `.nojekyll` já está no repositório. Cada push na `main` publica o site em alguns minutos.

Se o endereço mudar, atualize `canonical`, `og:url`, `og:image` e `twitter:image` no `index.html`, porque as redes
sociais exigem endereços absolutos.

## Acessibilidade e desempenho

- Respeita a preferência do sistema por menos movimento (`prefers-reduced-motion`): partículas, cacos e animações ficam
  paradas e o cursor personalizado não é ativado.
- Navegação por teclado, link "Pular para o conteúdo" e textos alternativos nas imagens.
- As animações pausam quando a seção sai da tela, e as imagens dos cartões carregam só quando chegam perto da tela.
- Sem dependências nem frameworks. As fontes (Instrument Serif, Space Grotesk e JetBrains Mono) vêm do Google Fonts.

## Créditos

- **Conteúdo, projetos e direção:** Marina Micas Jardim.
- **Participação no Holograma Naves do Conhecimento:** Iara Magalhães B. Bartalini.
- **Fotografia de Quem sou:** enviada pela própria profissional, usada sem alterações.
- **Quadros e vídeo do Holograma Naves:** extraídos do próprio projeto.
- **Capas dos demais projetos:** imagens de divulgação oficiais de cada projeto (as mesmas das prévias de link),
  apenas redimensionadas.

## Direitos autorais

## Licença

**Portal Arte & Tecnologia:** Copyright © 2026 Marina Micas Jardim. Todos os direitos reservados. Veja o arquivo [LICENSE](./LICENSE) para detalhes.

**Projetos listados:** cada projeto apresentado neste portal possui sua própria licença (aberta ou proprietária), especificada em seu respectivo repositório ou página.
