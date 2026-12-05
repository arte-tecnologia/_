# Arte & Tecnologia

Portal *one page* que reúne os projetos, as soluções e os serviços de Arte & Tecnologia.

**Criações.** Projetos, experiências e soluções que integram arte e tecnologia.
**Compartilhamentos.** Conhecimento por meio de palestras e oficinas.
**Orientações.** Instituições e organizações com consultorias especializadas.

O portal só apresenta e dá acesso aos projetos. Cada projeto continua no seu repositório e no seu
endereço originais. O [Holograma Naves do Conhecimento](https://projetos-ebat.github.io/holograma-naves/), por
exemplo, segue em [Projetos-EBAT/holograma-naves](https://github.com/Projetos-EBAT/holograma-naves).

## Seções

| # | Seção | O que mostra |
|---|-------|--------------|
| 0 | Abertura | Um "&" feito de partículas de luz que se espalham com o cursor ou o dedo e se desfazem ao rolar a página |
| 1 | Apresentação | Manifesto e as três frentes: Criações, Compartilhamentos, Orientações |
| 2 | Serviços | Consultorias, palestras e oficinas, com chamadas para contato e o passo a passo da contratação (sem preços) |
| 3 | Quem sou | Marina Micas Jardim, que conduz sozinha a Arte & Tecnologia, com foto original e LinkedIn |
| 4 | Projetos | Holograma Naves em destaque (simulação dos cacos de luz e créditos), mais Canivete Brasileiro, Diário de Saúde, RPG Linguagem de Programas, Protocolo Produção, Literadados e Modo Ave, cada um com tecnologias, valor agregado e links |
| 5 | Jogos educativos | Os dois RPGs publicados, por público: RPG Linguagem de Programas (jovem) e Protocolo Produção (adulto) |
| 6 | Contato | Botão para o LinkedIn de Marina Micas Jardim |

## Como atualizar o conteúdo

Todo o conteúdo fica em **[`js/dados.js`](js/dados.js)**. A interface se monta sozinha a partir dele, então não é
preciso mexer em HTML ou CSS para:

- **Novo projeto:** copie o modelo comentado no fim da lista `projetos`, preencha e coloque as imagens em
  `assets/projetos/<id-do-projeto>/`. O projeto com `destaque: true` ganha a vitrine principal; os demais viram cartões.
- **Novo serviço:** adicione um item em `servicos`. O botão do serviço já leva à seção de contato.
- **Nova pessoa na equipe:** coloque a foto original em `assets/equipe/` e adicione um item em `equipe`. O campo
  `foco` ajusta o enquadramento da foto (ex.: `'50% 30%'`), sem alterar a imagem.
- **Créditos de um projeto:** use o campo `creditos` do projeto (ex.: `{ papel: 'Participação', nome: '...' }`).
- **Jogos educativos:** edite `jogos` em `js/dados.js`. Cada item aponta para um projeto da lista `projetos` (campo `projeto`) e define público, para quem é e destaques.

> **Cache:** o `index.html` carrega CSS, JS, `dados.js` e a thumbnail com `?v=AAAAMMDD`. Ao publicar uma
> mudança de texto ou estilo, troque esse número (no `index.html` e no `import` de `js/app.js`) para que os
> navegadores e as prévias de link busquem a versão nova.

## Canal de contato

Hoje o contato é feito pelo LinkedIn de Marina Micas Jardim. Para usar outro canal, preencha em `js/dados.js`, no bloco `contato`, pelo menos um campo:

```js
export const contato = {
  agenda: '',    // link de agendamento (Calendly, Google Agenda, Cal.com...)
  whatsapp: '',  // só dígitos, com DDI e DDD: '5521999999999'
  email: '',     // e-mail que recebe as solicitações
};
```

- Com **agenda**, o botão "Agendar reunião" abre o link direto.
- Com **WhatsApp** ou **e-mail**, a seção de contato mostra esses canais.
- **Sem nenhum desses (padrão atual)**, a seção de contato mostra o LinkedIn de quem está na lista `equipe`.

## Rodar no computador

O site usa módulos JavaScript, então precisa de um servidor local (abrir o `index.html` direto não funciona):

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

## Publicar no GitHub Pages

Não há etapa de build. Em **Settings → Pages → Build and deployment**, escolha *Deploy from a branch*, a branch
`main` e a pasta `/ (root)`. O arquivo `.nojekyll` já está no repositório.

## Estrutura

```
index.html            estrutura das seções
css/estilo.css        identidade visual, layout responsivo e animações
js/dados.js           TODO o conteúdo (editar aqui)
js/app.js             monta as seções e liga as interações (menu, CTAs, projetos e jogos)
js/campo.js           partículas da abertura (canvas)
js/holograma.js       simulação da transição em cacos do Holograma Naves
assets/equipe/        fotografias originais da equipe
assets/projetos/      imagens de cada projeto
```

## Acessibilidade e desempenho

- Respeita a preferência do sistema por menos movimento (`prefers-reduced-motion`): partículas, cacos e
  animações ficam paradas.
- Com mouse, o ponteiro do sistema fica oculto e só o círculo de luz acompanha o movimento. Em telas de toque e com movimento reduzido, o ponteiro normal é mantido.
- Navegação por teclado, link "pular para o conteúdo" e textos alternativos nas imagens.
- As animações pausam quando a seção sai da tela.
- Sem dependências nem frameworks: HTML, CSS e JavaScript puros.

## Créditos das imagens

- Fotografia da equipe: enviada pela própria profissional, usada sem alterações.
- Quadros e prévias do Holograma Naves: extraídos do próprio projeto.
- Capas dos demais projetos: imagens de divulgação oficiais de cada projeto (as mesmas das prévias de link), sem alterações além do redimensionamento.
