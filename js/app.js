/* Arte & Tecnologia · monta as seções a partir de js/dados.js e liga as interações. */
import { site, contato, servicos, equipe, projetos, rpg, rotulosAtributos } from './dados.js';
import { iniciarCampo } from './campo.js';
import { iniciarHolograma } from './holograma.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (t = '') =>
  String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const movimentoReduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ponteiroFino = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------------- Renderização ---------------- */

function renderServicos(el) {
  el.innerHTML = servicos
    .map(
      (s, i) => `
    <article class="servico revelar" id="servico-${esc(s.id)}" style="--i:${i}">
      <div class="servico__topo">
        <span class="servico__glifo" aria-hidden="true">${esc(s.glifo)}</span>
        <span class="servico__dim">${esc(s.dimensao)}</span>
      </div>
      <h3 class="servico__titulo">${esc(s.titulo)}</h3>
      <p class="servico__resumo">${esc(s.resumo)}</p>
      <ul class="servico__itens">${s.itens.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <a class="botao botao--linha magnetico" href="#contato" data-cta="${esc(s.id)}">
        ${esc(s.cta)} <span class="seta" aria-hidden="true">→</span>
      </a>
    </article>`
    )
    .join('');
}

function renderEquipe(el) {
  el.innerHTML = equipe
    .map((p, i) => {
      const [primeiro, ...resto] = p.nome.split(' ');
      return `
    <figure class="pessoa revelar" style="--i:${i}">
      <a class="pessoa__link" href="${esc(p.linkedin)}" target="_blank" rel="noopener"
         aria-label="${esc(p.nome)} no LinkedIn (abre em nova aba)">
        <span class="pessoa__moldura" aria-hidden="true"></span>
        <span class="pessoa__foto">
          <img src="${esc(p.foto)}" alt="${esc(p.alt)}" loading="lazy" style="object-position:${esc(p.foco || '50% 40%')}">
        </span>
        <span class="pessoa__orbita" aria-hidden="true"></span>
      </a>
      <figcaption class="pessoa__legenda">
        <span class="pessoa__indice">${String(i + 1).padStart(2, '0')}</span>
        <span class="pessoa__nome"><em>${esc(primeiro)}</em> ${esc(resto.join(' '))}</span>
        <a class="pessoa__in" href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>
      </figcaption>
    </figure>`;
    })
    .join('');
}

function renderProjetos(el) {
  const [destaque, ...outros] = [...projetos].sort((a, b) => (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0));
  let html = '';
  if (destaque) {
    const p = destaque;
    html += `
    <article class="vitrine revelar" id="projeto-${esc(p.id)}">
      <div class="vitrine__info">
        <p class="rotulo"><span class="vitrine__num">${esc(p.numero)}</span> projeto em destaque</p>
        <h3 class="vitrine__titulo">${esc(p.titulo)}</h3>
        <p class="vitrine__chamada">${esc(p.chamada)}</p>
        <p class="vitrine__desc">${esc(p.descricao)}</p>
        <dl class="vitrine__func">
          ${(p.funcionalidades || []).map((f) => `<div><dt>${esc(f.rotulo)}</dt><dd>${esc(f.texto)}</dd></div>`).join('')}
        </dl>
        <ul class="etiquetas">${(p.tecnologias || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        <div class="vitrine__acoes">
          ${p.links
            .map(
              (l) =>
                `<a class="botao ${l.principal ? 'botao--cheio' : 'botao--linha'} magnetico" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.rotulo)} <span class="seta" aria-hidden="true">↗</span></a>`
            )
            .join('')}
        </div>
      </div>
      <div class="vitrine__palco">
        <div class="holo" data-holograma>
          <div class="holo__placa">
            <div class="holo__tela" data-tela>
              ${p.midia.video ? `<video class="holo__video" src="${esc(p.midia.video)}" poster="${esc(p.midia.poster)}" muted loop playsinline preload="none" aria-hidden="true"></video>` : ''}
              <img class="holo__img" src="${esc(p.midia.poster)}" alt="Mapa das 32 Naves do Conhecimento exibido pelo holograma" data-quadro>
              <div class="holo__cacos" aria-hidden="true"></div>
            </div>
          </div>
          <div class="holo__celular" aria-hidden="true"><span></span></div>
          <div class="holo__brilho" aria-hidden="true"></div>
        </div>
        <div class="holo__voz">
          <p class="rotulo">experimente um comando de voz</p>
          <div class="holo__comandos" role="group" aria-label="Simular comandos de voz">
            ${(p.comandos || [])
              .slice(0, 3)
              .map(
                (c, i) =>
                  `<button class="comando" type="button" data-comando="${i === 1 ? 'mapa' : 'nave'}" data-quadro-idx="${i === 1 ? 0 : 1}">“${esc(c)}”</button>`
              )
              .join('')}
          </div>
          <p class="holo__legenda" aria-live="polite">Simulação da transição em cacos de luz.</p>
        </div>
      </div>
    </article>`;
  }
  html += `<div class="projetos__grade">
    ${outros
      .map(
        (p) => `
      <article class="cartao-projeto revelar">
        ${p.midia?.poster ? `<img src="${esc(p.midia.poster)}" alt="" loading="lazy">` : ''}
        <span class="rotulo">${esc(p.numero || '')}</span>
        <h3>${esc(p.titulo)}</h3>
        <p>${esc(p.chamada || p.descricao || '')}</p>
        ${(p.links || []).map((l) => `<a class="botao botao--linha" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.rotulo)} ↗</a>`).join('')}
      </article>`
      )
      .join('')}
    <article class="cartao-projeto cartao-projeto--vazio revelar" aria-label="Espaço para o próximo projeto">
      <span class="rotulo">${String(projetos.length + 1).padStart(2, '0')}</span>
      <h3>Próximo projeto</h3>
      <p>Este espaço já está reservado para a próxima experiência. Tem uma ideia que precisa sair do papel?</p>
      <a class="botao botao--linha" href="#contato" data-cta="projeto">Criar com a gente →</a>
    </article>
  </div>`;
  el.innerHTML = html;
}

function barras(attr) {
  return Object.entries(attr)
    .map(
      ([k, v]) => `
    <div class="atributo"><span>${esc(rotulosAtributos[k] || k)}</span>
      <span class="atributo__barra" role="img" aria-label="${v} de 5">${Array.from({ length: 5 }, (_, k) => `<i${k < v ? ' class="on"' : ''}></i>`).join('')}</span>
    </div>`
    )
    .join('');
}

function renderRpg(el) {
  el.innerHTML = `
    <div class="rpg__abertura revelar">
      <div class="rpg__terminal" aria-hidden="true">
        <span class="rpg__prompt">&gt;</span> <span data-digitar="carregar_universo('linguagens')"></span><span class="cursor-texto">▌</span>
      </div>
      <p class="rotulo"><span class="selo">${esc(rpg.status)}</span></p>
      <h3 class="rpg__titulo">${esc(rpg.titulo)}</h3>
      <p class="rpg__conceito">${esc(rpg.conceito)}</p>
    </div>

    <ul class="rpg__mecanicas">
      ${rpg.mecanicas.map((m, i) => `<li class="revelar" style="--i:${i}"><strong>${esc(m.titulo)}</strong>${esc(m.texto)}</li>`).join('')}
    </ul>

    <p class="rpg__instrucao revelar">Escolha um personagem para virar a carta.</p>
    <div class="rpg__elenco" role="list">
      ${rpg.personagens
        .map(
          (c, i) => `
        <div class="carta revelar" role="listitem" style="--cor:${esc(c.cor)}; --i:${i}">
          <button class="carta__miolo" type="button" aria-pressed="false" aria-label="${esc(c.nome)}, ${esc(c.classe)}. Virar carta">
            <span class="carta__frente">
              <span class="carta__sigilo" aria-hidden="true">${esc(c.simbolo)}</span>
              <span class="carta__nome">${esc(c.nome)}</span>
              <span class="carta__classe">${esc(c.classe)}</span>
              <span class="carta__pers">${esc(c.personalidade)}</span>
            </span>
            <span class="carta__verso">
              <span class="carta__nome carta__nome--p">${esc(c.nome)}</span>
              <span class="carta__bloco"><b>Habilidade</b>${esc(c.habilidade)}</span>
              <span class="carta__bloco carta__bloco--fraq"><b>Fraqueza</b>${esc(c.fraqueza)}</span>
              <span class="carta__atributos">${barras(c.atributos)}</span>
            </span>
          </button>
        </div>`
        )
        .join('')}
      <div class="carta carta--trancada revelar" role="listitem" style="--cor:#5a5f72; --i:${rpg.personagens.length}">
        <div class="carta__miolo" aria-label="Próximo personagem ainda bloqueado">
          <span class="carta__frente">
            <span class="carta__sigilo" aria-hidden="true">?</span>
            <span class="carta__nome">Próximo personagem</span>
            <span class="carta__classe">bloqueado</span>
            <span class="carta__pers">Rust, Go, Kotlin, SQL... Quem entra no universo depois?</span>
          </span>
        </div>
      </div>
    </div>

    <div class="rpg__palco revelar" id="rpg-palco" data-rpg-palco>
      <p class="rotulo">prévia de batalha</p>
      <p class="rpg__desafio"><span class="rpg__inimigo">⚠ Um desafio apareceu!</span>
        Um site precisa reagir aos cliques das pessoas sem recarregar a página. Quem você chama para a batalha?</p>
      <div class="rpg__opcoes">
        <button type="button" class="comando" data-resp="ok">JavaScript</button>
        <button type="button" class="comando" data-resp="cpp">C++</button>
        <button type="button" class="comando" data-resp="php">PHP</button>
      </div>
      <p class="rpg__resultado" aria-live="polite"></p>
      <p class="rpg__breve">O jogo completo vai morar aqui. Em breve.</p>
    </div>`;
}

const interesses = [
  { id: 'consultorias', rotulo: 'Consultoria' },
  { id: 'palestras', rotulo: 'Palestra' },
  { id: 'oficinas', rotulo: 'Oficina' },
  { id: 'reuniao', rotulo: 'Reunião remota' },
  { id: 'projeto', rotulo: 'Projeto' },
  { id: 'parceria', rotulo: 'Parceria' },
];

function renderInteresses(el) {
  el.innerHTML = interesses
    .map(
      (o) => `<label class="opcao"><input type="checkbox" name="interesse" value="${esc(o.id)}"><span>${esc(o.rotulo)}</span></label>`
    )
    .join('');
}

const temCanal = () => Boolean(contato.agenda || contato.whatsapp || contato.email);

function renderCanais(el) {
  const itens = [];
  if (contato.agenda) itens.push(`<a class="canal" href="${esc(contato.agenda)}" target="_blank" rel="noopener"><span>Agenda</span>Marcar reunião remota ↗</a>`);
  if (contato.whatsapp) itens.push(`<a class="canal" href="https://wa.me/${esc(contato.whatsapp)}" target="_blank" rel="noopener"><span>WhatsApp</span>Conversar agora ↗</a>`);
  if (contato.email) itens.push(`<a class="canal" href="mailto:${esc(contato.email)}"><span>E-mail</span>${esc(contato.email)}</a>`);
  if (!itens.length)
    equipe.forEach((p) =>
      itens.push(`<a class="canal" href="${esc(p.linkedin)}" target="_blank" rel="noopener"><span>LinkedIn</span>${esc(p.nome)} ↗</a>`)
    );
  el.innerHTML = itens.join('');
}

/* ---------------- CTAs e formulário ---------------- */

function ligarCtas() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-cta]');
    if (!a) return;
    const tipo = a.dataset.cta;
    if (tipo === 'reuniao' && contato.agenda) {
      e.preventDefault();
      window.open(contato.agenda, '_blank', 'noopener');
      return;
    }
    e.preventDefault();
    fecharMenu();
    $$('#formulario input[name="interesse"]').forEach((c) => (c.checked = c.value === tipo));
    $('#contato').scrollIntoView({ behavior: movimentoReduzido ? 'auto' : 'smooth' });
    setTimeout(() => $('#formulario input[name="nome"]').focus({ preventScroll: true }), movimentoReduzido ? 0 : 700);
  });
}

function ligarFormulario() {
  const f = $('#formulario');
  const ret = $('.formulario__retorno', f);
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(f);
    const nome = (d.get('nome') || '').trim();
    const msg = (d.get('mensagem') || '').trim();
    f.classList.add('tentou');
    if (!nome || !msg) {
      ret.textContent = 'Preencha seu nome e conte um pouco sobre a demanda.';
      (!nome ? f.nome : f.mensagem).focus();
      return;
    }
    const inter = d.getAll('interesse').map((v) => interesses.find((o) => o.id === v)?.rotulo).filter(Boolean);
    const texto =
      `Olá! Sou ${nome}${d.get('instituicao') ? ` (${d.get('instituicao').trim()})` : ''}.\n` +
      (inter.length ? `Tenho interesse em: ${inter.join(', ')}.\n` : '') +
      `\n${msg}\n\nGostaria de agendar uma reunião remota para conversarmos.`;

    if (contato.whatsapp) {
      window.open(`https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
      ret.textContent = 'Abrimos o WhatsApp com a sua mensagem pronta.';
    } else if (contato.email) {
      const assunto = `Arte & Tecnologia · ${inter.join(', ') || 'Contato'}`;
      location.href = `mailto:${contato.email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(texto)}`;
      ret.textContent = 'Abrimos o seu e-mail com a mensagem pronta.';
    } else {
      // Nenhum canal configurado ainda (ver js/dados.js): copia a mensagem e oferece o LinkedIn.
      navigator.clipboard?.writeText(texto).catch(() => {});
      ret.innerHTML =
        'Mensagem copiada. Cole numa conversa com a equipe pelo LinkedIn: ' +
        equipe.map((p) => `<a href="${esc(p.linkedin)}" target="_blank" rel="noopener">${esc(p.nome.split(' ')[0])}</a>`).join(' ou ') +
        '.';
    }
    if (contato.agenda) ret.innerHTML += ` <a href="${esc(contato.agenda)}" target="_blank" rel="noopener">Ou escolha já um horário ↗</a>`;
  });
}

/* ---------------- Interações ---------------- */

const topo = $('.topo');
const botaoMenu = $('.hamburguer');
function fecharMenu() {
  document.body.classList.remove('menu-aberto');
  botaoMenu.setAttribute('aria-expanded', 'false');
  botaoMenu.setAttribute('aria-label', 'Abrir menu');
}
function ligarMenu() {
  botaoMenu.addEventListener('click', () => {
    const aberto = document.body.classList.toggle('menu-aberto');
    botaoMenu.setAttribute('aria-expanded', String(aberto));
    botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  });
  $$('.menu a').forEach((a) => a.addEventListener('click', fecharMenu));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && fecharMenu());

  // Seção ativa no menu
  const links = new Map($$('.menu a').map((a) => [a.getAttribute('href').slice(1), a]));
  const obs = new IntersectionObserver(
    (ents) =>
      ents.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.remove('ativo'));
        links.get(en.target.id)?.classList.add('ativo');
      }),
    { rootMargin: '-45% 0px -50% 0px' }
  );
  links.forEach((_, id) => document.getElementById(id) && obs.observe(document.getElementById(id)));
}

function ligarRolagem() {
  const barra = $('.progresso span');
  let ultimo = 0;
  const aoRolar = () => {
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    barra.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    topo.classList.toggle('topo--solido', y > 40);
    topo.classList.toggle('topo--oculto', y > 400 && y > ultimo && !document.body.classList.contains('menu-aberto'));
    ultimo = y;
  };
  addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();
}

function ligarRevelar() {
  const els = $$('.revelar');
  if (movimentoReduzido || !('IntersectionObserver' in window)) return els.forEach((e) => e.classList.add('visivel'));
  const obs = new IntersectionObserver(
    (ents) =>
      ents.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('visivel');
          obs.unobserve(en.target);
        }
      }),
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  );
  els.forEach((e) => obs.observe(e));

  // Manifesto: palavras em destaque acendem conforme a rolagem
  const man = $('[data-acender]');
  if (man) {
    const ems = $$('em', man);
    addEventListener(
      'scroll',
      () => {
        const r = man.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.3)));
        ems.forEach((em, i) => em.classList.toggle('aceso', p > (i + 0.5) / (ems.length + 0.5)));
      },
      { passive: true }
    );
  }
}

function ligarCursor() {
  if (!ponteiroFino || movimentoReduzido) return;
  const c = $('.cursor');
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; c.classList.add('vivo'); }, { passive: true });
  document.addEventListener('pointerover', (e) => {
    c.classList.toggle('grande', Boolean(e.target.closest('a, button, label, .carta')));
  });
  document.addEventListener('pointerleave', () => c.classList.remove('vivo'));
  (function loop() {
    cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
    c.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    requestAnimationFrame(loop);
  })();
}

function ligarMagneticos() {
  if (!ponteiroFino || movimentoReduzido) return;
  document.addEventListener('pointermove', (e) => {
    const b = e.target.closest('.magnetico');
    $$('.magnetico.puxado').forEach((m) => m !== b && (m.classList.remove('puxado'), (m.style.transform = '')));
    if (!b) return;
    const r = b.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
    const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
    b.classList.add('puxado');
    b.style.transform = `translate(${dx * 10}px, ${dy * 8}px)`;
  });
}

function ligarInclinacao() {
  if (!ponteiroFino || movimentoReduzido) return;
  $$('.servico, .pessoa__link').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--rx', `${(-py * 6).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(px * 8).toFixed(2)}deg`);
      el.style.setProperty('--mx', `${((px + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${((py + 0.5) * 100).toFixed(1)}%`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });
}

function ligarRpg() {
  $$('.carta__miolo').forEach((b) =>
    b.addEventListener('click', () => {
      const virada = b.classList.toggle('virada');
      b.setAttribute('aria-pressed', String(virada));
    })
  );
  const res = $('.rpg__resultado');
  const respostas = {
    ok: 'Vitória! JavaScript é a linguagem dos navegadores: escuta os cliques e muda a página na hora. Bônus de experiência +10.',
    cpp: 'C++ é poderosíssimo, mas não roda direto no navegador. A batalha ficou difícil. Tente de novo!',
    php: 'PHP trabalha no servidor: para reagir sem recarregar a página, ele precisa da ajuda de outra linguagem. Tente de novo!',
  };
  $$('[data-resp]').forEach((b) =>
    b.addEventListener('click', () => {
      $$('[data-resp]').forEach((x) => x.classList.remove('certo', 'errado'));
      b.classList.add(b.dataset.resp === 'ok' ? 'certo' : 'errado');
      res.textContent = respostas[b.dataset.resp];
    })
  );

  // Terminal que "digita"
  const alvo = $('[data-digitar]');
  if (!alvo) return;
  const texto = alvo.dataset.digitar;
  if (movimentoReduzido) return void (alvo.textContent = texto);
  const obs = new IntersectionObserver(([en]) => {
    if (!en.isIntersecting) return;
    obs.disconnect();
    let i = 0;
    const t = setInterval(() => {
      alvo.textContent = texto.slice(0, ++i);
      if (i >= texto.length) clearInterval(t);
    }, 55);
  });
  obs.observe(alvo);
}

/* ---------------- Início ---------------- */

const alvos = {
  servicos: renderServicos,
  equipe: renderEquipe,
  projetos: renderProjetos,
  rpg: renderRpg,
  interesses: renderInteresses,
  canais: renderCanais,
};
$$('[data-render]').forEach((el) => alvos[el.dataset.render]?.(el));
$$('[data-ano]').forEach((el) => (el.textContent = new Date().getFullYear()));
document.documentElement.classList.add('js');
if (!temCanal()) document.documentElement.classList.add('sem-canal');

ligarMenu();
ligarRolagem();
ligarRevelar();
ligarCtas();
ligarFormulario();
ligarCursor();
ligarMagneticos();
ligarInclinacao();
ligarRpg();
iniciarCampo($('.abertura__campo'), { reduzido: movimentoReduzido });
iniciarHolograma($('[data-holograma]'), {
  quadros: projetos.find((p) => p.destaque)?.midia?.quadros || [],
  reduzido: movimentoReduzido,
});

console.info(`${site.nome} · ${site.assinatura}`);
