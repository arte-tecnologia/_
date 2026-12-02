/* Simulação da transição do Holograma Naves: a imagem se quebra em cacos de luz
   que voam do centro para as bordas e voltam formando a próxima imagem.
   É uma versão leve (CSS + Web Animations) só para o portal; o efeito real,
   em Three.js/GLSL, está no projeto original. */

const COLS = 10, LINS = 6;

export function iniciarHolograma(raiz, { quadros = [], reduzido = false } = {}) {
  if (!raiz || quadros.length < 2) return;
  const tela = raiz.querySelector('[data-tela]');
  const img = raiz.querySelector('[data-quadro]');
  const video = raiz.querySelector('video');
  const camada = raiz.querySelector('.holo__cacos');
  const legenda = raiz.closest('.vitrine')?.querySelector('.holo__legenda');
  const botoes = [...(raiz.closest('.vitrine')?.querySelectorAll('[data-comando]') || [])];
  let atual = 0, ocupado = false, auto = null, interagiu = false;

  // pré-carrega os quadros
  quadros.forEach((q) => (new Image().src = q));

  function mostrar(idx) {
    atual = idx;
    img.src = quadros[idx];
    if (video) {
      const ehMapa = idx === 0;
      video.classList.toggle('oculto', !ehMapa);
      img.classList.toggle('oculto', ehMapa && video.readyState >= 2);
      if (ehMapa) video.play().catch(() => img.classList.remove('oculto'));
      else video.pause();
    }
  }

  function cacos(src) {
    camada.innerHTML = '';
    const frag = document.createDocumentFragment();
    const lista = [];
    for (let l = 0; l < LINS; l++)
      for (let c = 0; c < COLS; c++) {
        const x0 = (c / COLS) * 100, x1 = ((c + 1) / COLS) * 100;
        const y0 = (l / LINS) * 100, y1 = ((l + 1) / LINS) * 100;
        const diag = (l + c) % 2 === 0;
        const tris = diag
          ? [[[x0, y0], [x1, y0], [x0, y1]], [[x1, y0], [x1, y1], [x0, y1]]]
          : [[[x0, y0], [x1, y0], [x1, y1]], [[x0, y0], [x1, y1], [x0, y1]]];
        for (const t of tris) {
          const el = document.createElement('span');
          el.className = 'caco';
          el.style.backgroundImage = `url("${src}")`;
          el.style.clipPath = `polygon(${t.map(([x, y]) => `${x}% ${y}%`).join(',')})`;
          const cx = (t[0][0] + t[1][0] + t[2][0]) / 3;
          const cy = (t[0][1] + t[1][1] + t[2][1]) / 3;
          el.style.transformOrigin = `${cx}% ${cy}%`;
          const dx = cx - 50, dy = cy - 50;
          const dist = Math.hypot(dx, dy) / 70;
          const ang = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.9;
          const alcance = 14 + Math.random() * 38 + dist * 18;
          lista.push({
            el,
            dist,
            fim: `translate(${Math.cos(ang) * alcance}%, ${Math.sin(ang) * alcance}%) rotate(${(Math.random() - 0.5) * 300}deg) scale(${0.35 + Math.random() * 0.4})`,
          });
          frag.appendChild(el);
        }
      }
    camada.appendChild(frag);
    return lista;
  }

  async function trocar(idx, porUsuario) {
    if (ocupado || idx === atual) return;
    if (porUsuario) pararAuto();
    botoes.forEach((b) => b.classList.toggle('ativo', Number(b.dataset.quadroIdx) === idx && b === document.activeElement));
    if (legenda) legenda.textContent = idx === 0 ? 'Voltando ao mapa das 32 naves...' : 'Decolando para a nave...';
    if (reduzido) {
      mostrar(idx);
      if (legenda) legenda.textContent = idx === 0 ? 'Mapa das 32 Naves do Conhecimento.' : 'Nave do Conhecimento em destaque.';
      return;
    }
    ocupado = true;
    tela.classList.add('quebrando');

    // 1. a imagem atual se quebra para fora
    const saida = cacos(quadros[atual]);
    const dur = 1000;
    await Promise.all(
      saida.map(({ el, dist, fim }) =>
        el.animate(
          [
            { transform: 'none', opacity: 1, filter: 'brightness(1)' },
            { opacity: 1, filter: 'brightness(1.8)', offset: 0.6 },
            { transform: fim, opacity: 0, filter: 'brightness(2.4)' },
          ],
          { duration: dur, delay: dist * 260, easing: 'cubic-bezier(.5,0,.75,.6)', fill: 'forwards' }
        ).finished
      )
    );

    // 2. os cacos voltam do mesmo caminho formando a próxima imagem
    mostrar(idx);
    const volta = cacos(quadros[idx]);
    await Promise.all(
      volta.map(({ el, dist, fim }) =>
        el.animate(
          [
            { transform: fim, opacity: 0, filter: 'brightness(2.4)' },
            { opacity: 1, filter: 'brightness(1.8)', offset: 0.4 },
            { transform: 'none', opacity: 1, filter: 'brightness(1)' },
          ],
          { duration: dur, delay: (1 - dist) * 260, easing: 'cubic-bezier(.2,.55,.3,1)', fill: 'forwards' }
        ).finished
      )
    );
    camada.innerHTML = '';
    tela.classList.remove('quebrando');
    if (legenda) legenda.textContent = idx === 0 ? 'Mapa das 32 Naves do Conhecimento.' : 'Nave do Conhecimento em destaque.';
    ocupado = false;
  }

  function pararAuto() {
    interagiu = true;
    clearInterval(auto);
    auto = null;
  }

  botoes.forEach((b) => b.addEventListener('click', () => trocar(Number(b.dataset.quadroIdx), true)));

  // Demonstração automática enquanto a vitrine estiver na tela (até a pessoa interagir)
  new IntersectionObserver(
    ([en]) => {
      if (en.isIntersecting) {
        if (video && atual === 0) video.play().catch(() => {});
        if (!auto && !interagiu && !reduzido) auto = setInterval(() => trocar(atual === 0 ? 1 : 0, false), 5200);
      } else {
        clearInterval(auto);
        auto = null;
        video?.pause();
      }
    },
    { threshold: 0.35 }
  ).observe(raiz);

  if (video) {
    video.preload = 'auto';
    video.addEventListener('loadeddata', () => atual === 0 && img.classList.add('oculto'), { once: true });
  }
  mostrar(0);
}
