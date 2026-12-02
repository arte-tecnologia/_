# Arte & Tecnologia

Portal *one page* que reúne os projetos, as soluções e os serviços de Arte & Tecnologia.

**Criamos.** Projetos, experiências e soluções que integram arte e tecnologia.
**Compartilhamos.** Conhecimento por meio de palestras e oficinas.
**Orientamos.** Instituições e organizações com consultorias especializadas.

O portal só apresenta e dá acesso aos projetos. Cada projeto continua no seu repositório e no seu
endereço originais. O [Holograma Naves do Conhecimento](https://projetos-ebat.github.io/holograma-naves/), por
exemplo, segue em [Projetos-EBAT/holograma-naves](https://github.com/Projetos-EBAT/holograma-naves).

## Seções

| # | Seção | O que mostra |
|---|-------|--------------|
| 0 | Abertura | Um "&" feito de partículas de luz que se espalham com o cursor ou o dedo e se desfazem ao rolar a página |
| 1 | Apresentação | Manifesto e as três frentes: Criamos, Compartilhamos, Orientamos |
| 2 | Serviços | Consultorias, palestras e oficinas, com chamadas para contato e o passo a passo da contratação (sem preços) |
| 3 | Equipe | Marina Micas Jardim e Iara Magalhães B. Bartalini, com fotos originais e LinkedIn |
| 4 | Projetos | Holograma Naves em destaque, com simulação da transição em cacos de luz, e espaço para os próximos |
| 5 | Experiências em desenvolvimento | RPG das Linguagens de Programação: cartas dos personagens e uma prévia de batalha |
| 6 | Contato | Formulário que monta a mensagem e envia pelo canal configurado |

## Como atualizar o conteúdo

Todo o conteúdo fica em **[`js/dados.js`](js/dados.js)**. A interface se monta sozinha a partir dele, então não é
preciso mexer em HTML ou CSS para:

- **Novo projeto:** copie o modelo comentado no fim da lista `projetos`, preencha e coloque as imagens em
  `assets/projetos/<id-do-projeto>/`. O projeto com `destaque: true` ganha a vitrine principal; os demais viram cartões.
- **Novo serviço:** adicione um item em `servicos`. O botão do serviço já leva ao formulário com o interesse marcado.
- **Nova pessoa na equipe:** coloque a foto original em `assets/equipe/` e adicione um item em `equipe`. O campo
  `foco` ajusta o enquadramento da foto (ex.: `'50% 30%'`), sem alterar a imagem.
- **Novo personagem do RPG:** adicione um item em `rpg.personagens`.

## Canal de contato

Hoje o contato é feito pelo LinkedIn da equipe. Para usar outro canal, preencha em `js/dados.js`, no bloco `contato`, pelo menos um campo:

```js
export const contato = {
  agenda: '',    // link de agendamento (Calendly, Google Agenda, Cal.com...)
  whatsapp: '',  // só dígitos, com DDI e DDD: '5521999999999'
  email: '',     // e-mail que recebe as solicitações
};
```

- Com **agenda**, o botão "Agendar reunião" abre o link direto.
- Com **WhatsApp**, o formulário abre a conversa com a mensagem pronta.
- Com **e-mail**, o formulário abre o programa de e-mail com assunto e mensagem prontos.
- **Sem nenhum desses (padrão atual)**, o formulário copia a mensagem e oferece o LinkedIn da equipe.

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
js/app.js             monta as seções e liga as interações (menu, CTAs, formulário, cartas)
js/campo.js           partículas da abertura (canvas)
js/holograma.js       simulação da transição em cacos do Holograma Naves
assets/equipe/        fotografias originais da equipe
assets/projetos/      imagens de cada projeto
```

## Acessibilidade e desempenho

- Respeita a preferência do sistema por menos movimento (`prefers-reduced-motion`): partículas, cacos e
  animações ficam paradas.
- Navegação por teclado, link "pular para o conteúdo" e textos alternativos nas imagens.
- As animações pausam quando a seção sai da tela.
- Sem dependências nem frameworks: HTML, CSS e JavaScript puros.

## Créditos das imagens

- Fotografias da equipe: enviadas pelas próprias profissionais, usadas sem alterações.
- Quadros e prévias do Holograma Naves: extraídos do próprio projeto.
