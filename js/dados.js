/* ==========================================================================
   Arte & Tecnologia · conteúdo do portal
   --------------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado para atualizar o site.
   Para incluir um novo projeto, serviço ou profissional, copie um item da
   lista correspondente, cole logo abaixo e troque os textos, imagens e links.
   A interface (index.html, css/ e js/app.js) se monta sozinha a partir daqui.
   ========================================================================== */

export const site = {
  nome: 'Arte & Tecnologia',
  assinatura: 'Criamos. Compartilhamos. Orientamos.',
  descricao:
    'Projetos, experiências e formações que integram arte, conhecimento e inovação tecnológica.',
};

/* --------------------------------------------------------------------------
   CONTATO
   Canal atual: o LinkedIn de cada profissional (lista `equipe`).
   Com os campos abaixo vazios, os botões levam ao formulário de contato, que
   monta a mensagem, copia e oferece os perfis do LinkedIn da equipe.
   Se um dia quiserem outro canal, basta preencher UM dos campos e todos os
   botões passam a usá-lo. Ordem de preferência: agenda → WhatsApp → e-mail.
   -------------------------------------------------------------------------- */
export const contato = {
  // Link de agendamento de reunião remota (Calendly, Google Agenda, Cal.com...)
  agenda: '',
  // Número com DDI e DDD, só dígitos. Ex.: '5521999999999'
  whatsapp: '',
  // E-mail que recebe as solicitações. Ex.: 'contato@seudominio.com.br'
  email: '',
};

/* --------------------------------------------------------------------------
   SERVIÇOS
   `dimensao` liga o serviço a uma das três frentes: Criamos, Compartilhamos, Orientamos.
   Sem preços: a contratação é sempre personalizada, em reunião remota.
   -------------------------------------------------------------------------- */
export const servicos = [
  {
    id: 'consultorias',
    titulo: 'Consultorias',
    dimensao: 'Orientamos',
    resumo:
      'Orientação estratégica e técnica para instituições, empresas, organizações e projetos que querem explorar a integração entre arte e tecnologia.',
    itens: [
      'Diagnóstico de ideias, acervos e espaços',
      'Desenho de experiências digitais e interativas',
      'Escolha de tecnologias viáveis para cada contexto',
      'Acompanhamento da criação à implantação',
    ],
    cta: 'Solicitar uma consultoria',
    glifo: '◎',
  },
  {
    id: 'palestras',
    titulo: 'Palestras',
    dimensao: 'Compartilhamos',
    resumo:
      'Conversas sobre inovação, criatividade, tecnologias emergentes, experiências digitais e suas aplicações na educação, na cultura e no trabalho.',
    itens: [
      'Arte, tecnologia e futuro do conhecimento',
      'Inteligência artificial com olhar criativo',
      'Experiências imersivas e interativas',
      'Formato adaptado ao público e ao evento',
    ],
    cta: 'Contratar uma palestra',
    glifo: '◐',
  },
  {
    id: 'oficinas',
    titulo: 'Oficinas',
    dimensao: 'Compartilhamos',
    resumo:
      'Atividades práticas e formativas que aproximam as pessoas da tecnologia pela experimentação, pela criação e pelo aprendizado em grupo.',
    itens: [
      'Mão na massa, do protótipo ao resultado',
      'Hologramas, voz, vídeo e programação criativa',
      'Para escolas, espaços culturais e empresas',
      'Duração e conteúdo sob medida',
    ],
    cta: 'Solicitar uma oficina',
    glifo: '✳',
  },
];

/* --------------------------------------------------------------------------
   EQUIPE
   Profissionais que conduzem as iniciativas hoje. Para incluir alguém,
   coloque a foto original em assets/equipe/ e adicione um item aqui.
   -------------------------------------------------------------------------- */
export const equipe = [
  {
    nome: 'Marina Micas Jardim',
    foto: 'assets/equipe/marina.jpeg',
    alt: 'Fotografia de Marina Micas Jardim',
    linkedin: 'https://www.linkedin.com/in/marinamicas/',
    // Ponto de foco da foto no recorte (CSS object-position)
    foco: '50% 35%',
  },
  {
    nome: 'Iara Magalhães B. Bartalini',
    foto: 'assets/equipe/iara.jpeg',
    alt: 'Fotografia de Iara Magalhães B. Bartalini',
    linkedin: 'https://www.linkedin.com/in/iaiakedemy/',
    foco: '50% 30%',
  },
];

/* --------------------------------------------------------------------------
   PROJETOS
   O primeiro item com `destaque: true` ganha a vitrine principal.
   Os projetos continuam nos seus repositórios originais: aqui ficam só a
   apresentação e os links de acesso.
   -------------------------------------------------------------------------- */
export const projetos = [
  {
    id: 'holograma-naves',
    numero: '01',
    destaque: true,
    titulo: 'Holograma Naves do Conhecimento',
    chamada: 'Um holograma que obedece à sua voz.',
    descricao:
      'O celular vira um holograma das 32 Naves do Conhecimento do Rio de Janeiro. Deitado sob uma placa transparente inclinada (efeito Pepper’s ghost), o fundo preto desaparece e só a imagem parece flutuar no ar. Você diz “nave cinco decola” e a nave aparece. Diz “nave mapa” e o mapa volta.',
    funcionalidades: [
      { rotulo: 'Voz', texto: 'Controle só por comandos de voz em português, sem botões, menus ou textos na tela.' },
      { rotulo: 'Offline', texto: 'Depois de instalado, funciona sem internet, até no modo avião.' },
      { rotulo: 'Transição', texto: 'O vídeo se quebra em cerca de 1.150 cacos de luz e se remonta formando a próxima nave.' },
      { rotulo: '32 naves', texto: 'Vídeos de todas as Naves do Conhecimento, com mapa da cidade.' },
    ],
    tecnologias: ['PWA', 'Vosk (WebAssembly)', 'Silero VAD', 'Three.js', 'GLSL'],
    comandos: ['nave cinco decola', 'nave mapa', 'nave doze decola', 'nave noventa e nove'],
    midia: {
      video: 'assets/projetos/holograma/mapa-loop.mp4',
      poster: 'assets/projetos/holograma/mapa.jpg',
      quadros: [
        'assets/projetos/holograma/mapa.jpg',
        'assets/projetos/holograma/nave.jpg',
      ],
    },
    links: [
      { rotulo: 'Acessar o holograma', url: 'https://projetos-ebat.github.io/holograma-naves/', principal: true },
      { rotulo: 'Ver o código', url: 'https://github.com/Projetos-EBAT/holograma-naves' },
    ],
  },
  // Exemplo para o próximo projeto (remova o comentário e preencha):
  // {
  //   id: 'novo-projeto',
  //   numero: '02',
  //   titulo: 'Nome do projeto',
  //   chamada: 'Uma frase curta.',
  //   descricao: 'O que é e para quem é.',
  //   tecnologias: ['...'],
  //   midia: { poster: 'assets/projetos/novo-projeto/capa.jpg' },
  //   links: [{ rotulo: 'Acessar', url: 'https://...', principal: true }],
  // },
];

/* --------------------------------------------------------------------------
   EXPERIÊNCIAS EM DESENVOLVIMENTO · RPG Educacional
   O jogo completo poderá ser montado no elemento #rpg-palco (ver README).
   -------------------------------------------------------------------------- */
export const rpg = {
  titulo: 'RPG das Linguagens de Programação',
  status: 'Em desenvolvimento',
  conceito:
    'Um universo em que as linguagens de programação são personagens. Cada uma tem personalidade, habilidades, forças e fraquezas inspiradas nas suas características técnicas e nos seus usos reais. As batalhas são problemas de verdade do mundo da programação, e só avança quem aprende, entende o código e resolve o desafio.',
  mecanicas: [
    { titulo: 'Personagens fiéis', texto: 'Cada personagem representa a linguagem como ela é, com suas virtudes e manias.' },
    { titulo: 'Batalhas reais', texto: 'Os inimigos são bugs, gargalos e problemas que programadores enfrentam de verdade.' },
    { titulo: 'Aprender para avançar', texto: 'Ler código, entender conceitos e aplicar o que aprendeu é o que libera a próxima fase.' },
    { titulo: 'Estratégia', texto: 'Escolher a linguagem certa para cada desafio faz parte do jogo.' },
  ],
  // atributos de 1 a 5
  personagens: [
    {
      nome: 'Python', classe: 'Sábia Encantadora', cor: '#3f7cc0', simbolo: 'py',
      personalidade: 'Calma, clara e acolhedora. Explica tudo como se fosse simples.',
      habilidade: 'Feitiço da Biblioteca Infinita: invoca um pacote pronto para quase qualquer problema.',
      fraqueza: 'Lentidão do Intérprete: perde para rivais compilados em provas de velocidade.',
      atributos: { velocidade: 2, versatilidade: 5, curva: 5, ecossistema: 5 },
    },
    {
      nome: 'JavaScript', classe: 'Trapaceira Ubíqua', cor: '#e3c32b', simbolo: 'js',
      personalidade: 'Inquieta e onipresente. Está em todo navegador e às vezes surpreende até a si mesma.',
      habilidade: 'Laço de Eventos: age em muitas frentes ao mesmo tempo sem travar.',
      fraqueza: 'Coerção Caótica: "1" + 1 vira "11" nos piores momentos.',
      atributos: { velocidade: 3, versatilidade: 5, curva: 4, ecossistema: 5 },
    },
    {
      nome: 'TypeScript', classe: 'Guardiã dos Tipos', cor: '#3178c6', simbolo: 'ts',
      personalidade: 'Herdeira de JavaScript que decidiu pôr ordem na casa.',
      habilidade: 'Escudo Estático: detecta erros antes que o código entre em batalha.',
      fraqueza: 'Ritual de Compilação: precisa ser traduzida antes de agir.',
      atributos: { velocidade: 3, versatilidade: 4, curva: 3, ecossistema: 4 },
    },
    {
      nome: 'Java', classe: 'Cavaleiro Corporativo', cor: '#e76f00', simbolo: 'jv',
      personalidade: 'Disciplinado, formal e confiável. Segue o protocolo à risca.',
      habilidade: 'Escreva uma Vez: roda em qualquer reino que tenha uma JVM.',
      fraqueza: 'Armadura Verbosa: precisa de muitas linhas para dar um passo.',
      atributos: { velocidade: 4, versatilidade: 4, curva: 3, ecossistema: 5 },
    },
    {
      nome: 'C#', classe: 'Arquiteta Polivalente', cor: '#9b4f96', simbolo: 'c#',
      personalidade: 'Elegante e organizada. Constrói de jogos a sistemas inteiros.',
      habilidade: 'Forja de Mundos: domina motores de jogos e aplicações completas.',
      fraqueza: 'Laços com o Império: rende mais dentro do ecossistema que a criou.',
      atributos: { velocidade: 4, versatilidade: 4, curva: 3, ecossistema: 4 },
    },
    {
      nome: 'C++', classe: 'Ferreiro do Metal', cor: '#00599c', simbolo: '++',
      personalidade: 'Poderoso, exigente e direto. Conversa de perto com a máquina.',
      habilidade: 'Controle Absoluto: manipula memória e desempenho no limite.',
      fraqueza: 'Lâmina sem Cabo: um ponteiro mal usado fere quem o empunha.',
      atributos: { velocidade: 5, versatilidade: 4, curva: 1, ecossistema: 4 },
    },
    {
      nome: 'PHP', classe: 'Veterano da Web', cor: '#777bb3', simbolo: 'php',
      personalidade: 'Pragmático e resistente. Sustenta boa parte da web há décadas.',
      habilidade: 'Servidor Incansável: põe um site no ar com pouquíssimo preparo.',
      fraqueza: 'Cicatrizes do Passado: carrega inconsistências de versões antigas.',
      atributos: { velocidade: 3, versatilidade: 3, curva: 4, ecossistema: 4 },
    },
  ],
};

/* Rótulos dos atributos mostrados nas cartas do RPG */
export const rotulosAtributos = {
  velocidade: 'Velocidade',
  versatilidade: 'Versatilidade',
  curva: 'Facilidade',
  ecossistema: 'Ecossistema',
};
