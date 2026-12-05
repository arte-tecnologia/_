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
  assinatura: 'Criações. Compartilhamentos. Orientações.',
  descricao:
    'Projetos, experiências e formações que integram arte, conhecimento e inovação tecnológica.',
};

/* --------------------------------------------------------------------------
   CONTATO
   Canal atual: o LinkedIn de Marina Micas Jardim (lista `equipe`).
   Com os campos abaixo vazios, a seção de contato mostra o LinkedIn de cada
   profissional e os botões do site levam até ela.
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
   `dimensao` liga o serviço a uma das três frentes: Criações, Compartilhamentos, Orientações.
   Sem preços: a contratação é sempre personalizada, em reunião remota.
   -------------------------------------------------------------------------- */
export const servicos = [
  {
    id: 'consultorias',
    titulo: 'Consultorias',
    dimensao: 'Orientações',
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
    dimensao: 'Compartilhamentos',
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
    dimensao: 'Compartilhamentos',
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
   Marina Micas Jardim é a única dona e responsável por Arte & Tecnologia.
   Para apresentar outra pessoa no futuro, coloque a foto original em
   assets/equipe/ e adicione um item aqui.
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
    valor:
      'Leva as 32 Naves do Conhecimento para qualquer lugar com um celular e uma placa transparente: interação só por voz, acessível e sem depender de internet.',
    // Quem participou do projeto (só o nome, sem link)
    creditos: [{ papel: 'Participação', nome: 'Iara Magalhães B. Bartalini' }],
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
  {
    id: 'canivete-brasileiro',
    numero: '02',
    titulo: 'Canivete Brasileiro',
    chamada: 'O jeitinho brasileiro de resolver problemas.',
    descricao:
      'Catálogo pessoal de 48 ferramentas e métodos de estratégia, produtividade, UX, ágil e qualidade, com busca por tags, favoritas e um diário de soluções.',
    tecnologias: ['PWA offline', 'HTML, CSS e JS puros', 'IndexedDB', 'Service Worker', 'Web Share API'],
    valor: 'Encontra em segundos a ferramenta certa para cada problema e guarda o que funcionou, mesmo sem internet.',
    midia: { poster: 'assets/projetos/canivete-brasileiro/capa.jpg' },
    links: [
      { rotulo: 'Acessar', url: 'https://meusestudos.github.io/canivete-brasileiro/', principal: true },
      { rotulo: 'Código', url: 'https://github.com/meusestudos/canivete-brasileiro' },
    ],
  },
  {
    id: 'diario-de-saude',
    numero: '03',
    titulo: 'Diário de Saúde',
    chamada: 'Fale do seu dia. O app registra, cruza os dados e orienta hábitos.',
    descricao:
      'Você fala naturalmente, sem tocar na tela. A voz vira registros de alimentação, sintomas, humor, sono e atividades, cruzados com checks diários de cada condição monitorada.',
    tecnologias: ['React 19', 'TypeScript', 'Whisper Base (Transformers.js)', 'Dexie / IndexedDB', 'PWA offline'],
    valor: 'Acompanhamento de saúde por voz com privacidade total: a transcrição e os dados ficam só no aparelho.',
    midia: { poster: 'assets/projetos/diario-de-saude/capa.jpg' },
    links: [
      { rotulo: 'Acessar', url: 'https://meusestudos.github.io/saude/', principal: true },
      { rotulo: 'Código', url: 'https://github.com/meusestudos/saude' },
    ],
  },
  {
    id: 'rpg-linguagem-de-programas',
    numero: '04',
    titulo: 'RPG Linguagem de Programas',
    chamada: 'Aprenda código resolvendo batalhas reais.',
    descricao:
      'RPG 3D low-poly em que Pyra (Python), Kaito (JavaScript/TypeScript) e Valkyrie Ferrum (Rust) enfrentam 14 batalhas com bugs de verdade em três mapas, guiados por um Mestre que adapta a dificuldade.',
    tecnologias: ['Three.js', 'cannon-es', 'GSAP', 'Vite + PWA', 'jsPDF'],
    valor: 'Arte-educação em programação para jovens e adultos, com perfil infantil, Diário de Bordo e certificado gerado offline.',
    midia: { poster: 'assets/projetos/rpg-linguagem-de-programas/capa.jpg' },
    links: [
      { rotulo: 'Jogar', url: 'https://meusestudos.github.io/RPG-Linguagem-de-Programas/', principal: true },
      { rotulo: 'Código', url: 'https://github.com/meusestudos/RPG-Linguagem-de-Programas' },
    ],
  },
  {
    id: 'rpg-cartas',
    numero: '05',
    titulo: 'Protocolo Produção: Arquitetos do Caos',
    chamada: 'Monte seu squad de engenharia e mantenha o sistema no ar.',
    descricao:
      'RPG de cartas cyberpunk: escolha 12 de 48 cartas (linguagens, frameworks, infraestrutura e práticas) e atravesse 6 frentes de batalha, do MVP de 48 horas ao ecossistema global.',
    tecnologias: ['PWA offline', 'HTML, CSS e JS puros', 'Canvas', 'localStorage + IndexedDB'],
    valor: 'Ensina decisões reais de arquitetura de software pelas consequências em produção, com balanceamento verificado por um solucionador.',
    midia: { poster: 'assets/projetos/rpg-cartas/capa.jpg' },
    links: [
      { rotulo: 'Jogar', url: 'https://meusestudos.github.io/RPG-Cartas/', principal: true },
      { rotulo: 'Código', url: 'https://github.com/meusestudos/RPG-Cartas' },
    ],
  },
  {
    id: 'literadados',
    numero: '06',
    titulo: 'Literadados',
    chamada: 'Engenharia, Ciência e Análise de Dados contadas pelos clássicos.',
    descricao:
      'Livro interativo em três volumes inspirados em Vinte Mil Léguas Submarinas, Alice no País das Maravilhas e O Pequeno Príncipe. Cada capítulo traz história, código real, uma arquitetura de produção e um desafio jogável.',
    tecnologias: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Dexie / IndexedDB', 'PWA offline'],
    valor: 'Une literatura e dados para tornar conceitos técnicos memoráveis, com progresso, anotações e Diário de Bordo exportável.',
    midia: { poster: 'assets/projetos/literadados/capa.jpg' },
    links: [
      { rotulo: 'Ler', url: 'https://meusestudos.github.io/Literadados/', principal: true },
      { rotulo: 'Código', url: 'https://github.com/meusestudos/Literadados' },
    ],
  },
  {
    id: 'modo-ave',
    numero: '07',
    titulo: 'Modo Ave',
    chamada: 'Descubra qual ave habita em você.',
    descricao:
      'Quiz de personalidade com 81 espécies e relatório em tom de meme. No fim, o app cria uma arte que funde a sua selfie com a ave.',
    tecnologias: ['WebGPU', 'ONNX Runtime Web', 'SD-Turbo', 'WebGL', 'PWA offline'],
    valor: 'Diversão e descoberta da avifauna com IA generativa rodando no próprio aparelho, sem servidor e sem enviar fotos.',
    midia: { poster: 'assets/projetos/modo-ave/capa.jpg' },
    links: [
      { rotulo: 'Acessar', url: 'https://meusestudos.github.io/Modo-Ave/', principal: true },
      { rotulo: 'Código', url: 'https://github.com/meusestudos/Modo-Ave' },
    ],
  },
  // Para incluir outro projeto, copie um dos itens acima, troque os textos e
  // coloque a imagem de divulgação do próprio projeto em assets/projetos/<id>/.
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
