/* Arte & Tecnologia · monta as seções a partir de js/dados.js e liga as interações. */
import { site, contato, servicos, equipe, projetos, jogos } from './dados.js?v=20261205e';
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
        ${p.valor ? `<p class="valor"><span>Valor agregado</span>${esc(p.valor)}</p>` : ''}
        <dl class="vitrine__func">
          ${(p.funcionalidades || []).map((f) => `<div><dt>${esc(f.rotulo)}</dt><dd>${esc(f.texto)}</dd></div>`).join('')}
        </dl>
        <ul class="etiquetas">${(p.tecnologias || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        ${(p.creditos || []).length ? `<p class="vitrine__creditos">${p.creditos.map((c) => `<span>${esc(c.papel)}</span> ${esc(c.nome)}`).join(' · ')}</p>` : ''}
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
      <article class="cartao-projeto revelar" id="projeto-${esc(p.id)}">
        ${p.midia?.poster ? `<img src="${esc(p.midia.poster)}" alt="Imagem de divulgação de ${esc(p.titulo)}" loading="lazy">` : ''}
        <span class="rotulo">${esc(p.numero || '')}</span>
        <h3>${esc(p.titulo)}</h3>
        <p class="cartao-projeto__chamada">${esc(p.chamada || '')}</p>
        ${p.descricao ? `<p>${esc(p.descricao)}</p>` : ''}
        ${(p.tecnologias || []).length ? `<ul class="etiquetas" aria-label="Tecnologias">${p.tecnologias.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
        ${p.valor ? `<p class="valor"><span>Valor agregado</span>${esc(p.valor)}</p>` : ''}
        <div class="cartao-projeto__acoes">
          ${(p.links || []).map((l) => `<a class="botao ${l.principal ? 'botao--cheio' : 'botao--linha'}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.rotulo)} ↗</a>`).join('')}
        </div>
      </article>`
      )
      .join('')}
    <article class="cartao-projeto cartao-projeto--vazio revelar" aria-label="Espaço para o próximo projeto">
      <span class="rotulo">${String(projetos.length + 1).padStart(2, '0')}</span>
      <h3>Próximo projeto</h3>
      <p>Este espaço já está reservado para a próxima experiência. Tem uma ideia que precisa sair do papel?</p>
      <a class="botao botao--linha" href="#contato" data-cta="projeto">Criar comigo →</a>
    </article>
  </div>`;
  el.innerHTML = html;
}

function renderJogos(el) {
  el.innerHTML = `
    <p class="jogos__intro revelar">${esc(jogos.intro)}</p>
    <div class="jogos__grade">
      ${jogos.itens
        .map((j, i) => {
          const p = projetos.find((x) => x.id === j.projeto);
          if (!p) return '';
          const principal = (p.links || []).find((l) => l.principal);
          return `
      <article class="jogo jogo--${i % 2 ? 'adulto' : 'jovem'} revelar" style="--i:${i}">
        <span class="jogo__publico">${esc(j.publico)}</span>
        ${p.midia?.poster ? `<a class="jogo__capa" href="${esc(principal?.url || '#')}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="${esc(p.midia.poster)}" alt="" loading="lazy"></a>` : ''}
        <h3 class="jogo__titulo">${esc(p.titulo)}</h3>
        <p class="jogo__chamada">${esc(p.chamada || '')}</p>
        <p class="jogo__para"><span>Para quem</span>${esc(j.paraQuem)}</p>
        <ul class="jogo__destaques">${j.destaques.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
        <div class="jogo__acoes">
          ${(p.links || []).map((l) => `<a class="botao ${l.principal ? 'botao--cheio' : 'botao--linha'}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.rotulo)} ↗</a>`).join('')}
        </div>
      </article>`;
        })
        .join('')}
    </div>`;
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
    $('#contato').scrollIntoView({ behavior: movimentoReduzido ? 'auto' : 'smooth' });
    setTimeout(() => $('.contato__canais a')?.focus({ preventScroll: true }), movimentoReduzido ? 0 : 700);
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
  document.documentElement.classList.add('sem-ponteiro');
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; c.classList.add('vivo'); }, { passive: true });
  document.addEventListener('pointerover', (e) => {
    c.classList.toggle('grande', Boolean(e.target.closest('a, button, label')));
  });
  document.addEventListener('pointerleave', () => c.classList.remove('vivo'));
  (function loop() {
    cx += (x - cx) * 0.35; cy += (y - cy) * 0.35;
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

/* ---------------- Início ---------------- */

const alvos = {
  servicos: renderServicos,
  equipe: renderEquipe,
  projetos: renderProjetos,
  jogos: renderJogos,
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
ligarCursor();
ligarMagneticos();
ligarInclinacao();
iniciarCampo($('.abertura__campo'), { reduzido: movimentoReduzido });
iniciarHolograma($('[data-holograma]'), {
  quadros: projetos.find((p) => p.destaque)?.midia?.quadros || [],
  reduzido: movimentoReduzido,
});

console.info(`${site.nome} · ${site.assinatura}`);
