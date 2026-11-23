(() => {
  'use strict';

  /* ============ EDITE AQUI ============ */
  const CONFIG = {
    whatsapp: '5511953302626',
    whatsappTexto: '(11) 95330-2626',
    endereco: 'Estrada de Taipas, 2927 – Jaraguá, São Paulo – SP · CEP 02991-000',
    horario: 'Das 9h às 19h',
    instagram: 'https://www.instagram.com/liriodovalefloricultura/',
    fotoFachada: 'img/fachada.jpg',
    lat: -23.4347614,
    lng: -46.7284529
  };

  // Catálogo (img = foto opcional; t = ilustração usada se a foto não existir)
  const PRODUTOS = [
    { nome: 'Buquês', img: 'img/buques.jpg', t: 'flower', bg: '#ffd3d3',
      desc: 'Rosas vermelhas e brancas, tulipas, girassóis e flores do campo, em papel kraft ou celofane.',
      f: { n: 10, len: 70, wid: 24, c1: '#d6202a', c2: '#ef5a5f', core: '#8f1217' } },
    { nome: 'Arranjos', img: 'img/arranjos.jpg', t: 'flower', bg: '#fbe9a0',
      desc: 'Arranjos de flores para decorar mesas e salas ou presentear em qualquer dia.',
      f: { n: 16, len: 66, wid: 11, c1: '#f5b81c', c2: '#f9d54a', core: '#5a3a1a', cr: .3 } },
    { nome: 'Cestas e mimos', img: 'img/cestas.jpg', t: 'basket', bg: '#ffd9b0',
      desc: 'Cestas, caixas de coração, chocolates e balões: presentes prontos pra emocionar.' },
    { nome: 'Pelúcias e balões', img: 'img/pelucias.jpg', t: 'bear', bg: '#ffd0dc',
      desc: 'Ursinhos e pelúcias pra combinar com as flores, ou pra presentear sozinhos.' },
    { nome: 'Canecas', img: 'img/canecas.jpg', t: 'mug', bg: '#dcec9c',
      desc: 'Uma parede inteira de canecas em vários modelos pra escolher.' },
    { nome: 'Plantas e suculentas', img: 'img/plantas.jpg', t: 'succulent', bg: '#bfe8c6',
      desc: 'Plantas, vasos e suculentas pra deixar a casa mais viva.' }
  ];
  /* ==================================== */

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const waLink = msg => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;

  /* ---------- preencher dados ---------- */
  $$('[data-fill]').forEach(el => { if (CONFIG[el.dataset.fill]) el.textContent = CONFIG[el.dataset.fill]; });
  $$('[data-wa]').forEach(a => {
    a.href = waLink(a.dataset.wa || 'Olá! Vim pelo site da Lírio do Vale e gostaria de fazer um pedido.');
    a.target = '_blank'; a.rel = 'noopener';
  });
  $$('[data-insta]').forEach(a => a.href = CONFIG.instagram);
  $('#map').src = `https://maps.google.com/maps?q=${CONFIG.lat},${CONFIG.lng}&z=17&output=embed`;
  $('#mapLink').href = `https://www.google.com/maps/search/?api=1&query=${CONFIG.lat},${CONFIG.lng}`;
  $('#year').textContent = new Date().getFullYear();

  /* ---------- gerador de flores em SVG ---------- */
  const BABY = [[0,0],[-14,-10],[12,-14],[-6,14],[16,8],[-20,6],[6,-26],[-12,-26],[24,-6],[0,26],[-26,-2],[18,22]];
  function flower({ kind, n = 8, len = 60, wid = 22, c1, c2, core, cr = .17 }) {
    if (kind === 'baby')
      return BABY.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#fffdf5" stroke="rgba(20,33,26,.2)"/>`).join('');
    let s = '';
    const st = 'stroke="rgba(20,33,26,.2)" stroke-width="1"';
    for (let i = 0; i < n; i++)
      s += `<ellipse cx="0" cy="${-len * .55}" rx="${wid}" ry="${len * .55}" fill="${c1}" ${st} transform="rotate(${(360 / n) * i})"/>`;
    for (let i = 0; i < n; i++)
      s += `<ellipse cx="0" cy="${-len * .36}" rx="${wid * .7}" ry="${len * .36}" fill="${c2}" ${st} transform="rotate(${(360 / n) * i + 180 / n})"/>`;
    return s + `<circle r="${len * cr}" fill="${core}"/><circle r="${len * cr * .35}" fill="rgba(20,33,26,.3)"/>`;
  }

  const RED = { n: 10, len: 64, wid: 22, c1: '#d6202a', c2: '#ef5a5f', core: '#8f1217' };
  const SUN = { n: 16, len: 64, wid: 11, c1: '#f5b81c', c2: '#f9d54a', core: '#5a3a1a', cr: .3 };
  const LILY = { n: 6, len: 70, wid: 15, c1: '#f28a1e', c2: '#f7b04a', core: '#b5260f' };
  const WHITE = { n: 8, len: 52, wid: 19, c1: '#fffaf0', c2: '#eadfc6', core: '#d9c48a' };

  /* ---------- ilustrações dos cards ---------- */
  const INK = '#14211a';
  const ART = {
    bear: () => `
      <circle cx="-34" cy="-52" r="17" fill="#b9814d"/><circle cx="34" cy="-52" r="17" fill="#b9814d"/>
      <circle cx="-34" cy="-52" r="8" fill="#e7b88a"/><circle cx="34" cy="-52" r="8" fill="#e7b88a"/>
      <ellipse cx="0" cy="48" rx="48" ry="46" fill="#c88f57"/><ellipse cx="0" cy="56" rx="28" ry="30" fill="#e7b88a"/>
      <circle cx="-50" cy="30" r="15" fill="#c88f57"/><circle cx="50" cy="30" r="15" fill="#c88f57"/>
      <circle cx="0" cy="-22" r="46" fill="#c88f57"/><ellipse cx="0" cy="-8" rx="20" ry="15" fill="#e7b88a"/>
      <circle cx="-16" cy="-30" r="4.5" fill="${INK}"/><circle cx="16" cy="-30" r="4.5" fill="${INK}"/>
      <ellipse cx="0" cy="-14" rx="6" ry="4.5" fill="${INK}"/>
      <path d="M-6 -6 Q0 0 6 -6" stroke="${INK}" fill="none" stroke-width="2" stroke-linecap="round"/>
      <path d="M0 24 L-22 12 L-22 36Z M0 24 L22 12 L22 36Z" fill="#d6202a"/><circle cx="0" cy="24" r="6" fill="#a8141b"/>
      <path d="M0 78 C-22 60 -10 48 0 60 C10 48 22 60 0 78Z" fill="#d6202a"/>`,
    mug: () => `
      <g transform="translate(-14 8)">
        <path d="M-25 -62 q-8 -10 0 -20 M0 -62 q-8 -10 0 -20 M25 -62 q-8 -10 0 -20" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".45"/>
        <path d="M38 -25 H58 Q76 -25 76 -2 Q76 22 56 22 H38" fill="none" stroke="${INK}" stroke-width="4"/>
        <path d="M-48 -45 H38 V35 Q38 58 15 58 H-25 Q-48 58 -48 35Z" fill="#fffaf0" stroke="${INK}" stroke-width="4"/>
        <path d="M-5 30 C-35 8 -22 -12 -5 2 C12 -12 25 8 -5 30Z" fill="#d6202a"/>
      </g>`,
    basket: () => `
      <g transform="translate(0 12)">
        <path d="M-50 -8 C-50 -84 50 -84 50 -8" fill="none" stroke="${INK}" stroke-width="4"/>
        <g transform="translate(-28 -28) scale(.5)">${flower(RED)}</g>
        <g transform="translate(0 -52) scale(.55)">${flower(LILY)}</g>
        <g transform="translate(30 -26) scale(.5)">${flower(SUN)}</g>
        <path d="M-62 -8 H62 L48 56 Q46 66 36 66 H-36 Q-46 66 -48 56Z" fill="#c8924f" stroke="${INK}" stroke-width="4"/>
        <path d="M-58 8 H58 M-54 26 H54 M-50 44 H50" stroke="${INK}" stroke-opacity=".35" stroke-width="2"/>
        <path d="M0 -6 L-18 -18 L-18 6Z M0 -6 L18 -18 L18 6Z" fill="#d6202a"/><circle cx="0" cy="-6" r="5" fill="#a8141b"/>
      </g>`,
    succulent: () => `
      <path d="M-42 28 H42 L32 84 H-32Z" fill="#d97a4a" stroke="${INK}" stroke-width="4"/>
      <rect x="-48" y="20" width="96" height="14" rx="4" fill="#e58d5c" stroke="${INK}" stroke-width="4"/>
      <g transform="translate(0 -8) scale(.82)">${flower({ n: 12, len: 64, wid: 15, c1: '#2f8f4a', c2: '#6fc27f', core: '#c3d92e' })}</g>`
  };
  const artOf = p => ART[p.t] ? ART[p.t]() : flower(p.f);

  /* ---------- só troca pela foto se o arquivo existir ---------- */
  function tryPhoto(src, onOk) {
    if (!src) return;
    const im = new Image();
    im.onload = () => onOk(im);
    im.src = src;
  }

  /* ---------- buquê animado ---------- */
  function buildBouquet(svg, heads, base, withPaper) {
    let stems = '', leaves = '', blooms = '';
    heads.forEach(h => {
      const my = (base.y + h.y) / 2;
      stems += `<path class="stem" pathLength="1" style="--d:${(h.d - .7).toFixed(2)}s" d="M${base.x} ${base.y} C${base.x} ${my + 40} ${h.x} ${my - 40} ${h.x} ${h.y}" fill="none" stroke="#0b4d24" stroke-width="5" stroke-linecap="round"/>`;
      const px = base.x + (h.x - base.x) * .55, py = base.y + (h.y - base.y) * .55;
      const ang = h.x < base.x ? 200 : -20;
      leaves += `<g transform="translate(${px} ${py}) rotate(${ang})"><path class="leaf" style="--d:${(h.d - .2).toFixed(2)}s" d="M0 0 C18 -16 42 -12 56 0 C42 14 18 16 0 0Z" fill="#2f8f4a"/></g>`;
      blooms += `<g transform="translate(${h.x} ${h.y})"><g class="bloom" style="--d:${h.d}s">${flower(h)}</g></g>`;
    });
    const paper = withPaper ? `
      <g class="paper">
        <path d="M110 440 Q250 410 390 440 L335 610 L165 610 Z" fill="#d9b98c" stroke="#14211a" stroke-width="2"/>
        <path d="M250 428 L250 610" stroke="rgba(20,33,26,.25)" stroke-width="1.5"/>
        <path d="M175 520 Q250 548 325 520 L328 550 Q250 580 172 550Z" fill="#d6202a" stroke="#14211a" stroke-width="2"/>
      </g>` : '';
    svg.innerHTML = stems + leaves + paper + blooms;
  }

  const hero = $('#bouquet');
  buildBouquet(hero, [
    { ...RED, x: 250, y: 150, len: 78, wid: 26, d: 1.1 },
    { ...LILY, x: 130, y: 250, d: 1.3 },
    { ...SUN, x: 372, y: 236, d: 1.5 },
    { ...WHITE, x: 72, y: 380, d: 1.75 },
    { ...RED, x: 432, y: 382, len: 52, wid: 18, d: 1.9 },
    { kind: 'baby', x: 200, y: 330, d: 2.05 },
    { kind: 'baby', x: 308, y: 322, d: 2.2 }
  ], { x: 250, y: 560 }, true);
  hero.classList.add('play');

  const aboutArt = $('#aboutArt');
  buildBouquet(aboutArt, [
    { ...RED, x: 200, y: 150, len: 70, wid: 24, d: .3 },
    { ...WHITE, x: 110, y: 240, len: 56, wid: 20, d: .5 },
    { ...LILY, x: 290, y: 250, len: 62, wid: 14, d: .7 },
    { kind: 'baby', x: 200, y: 330, d: .9 }
  ], { x: 200, y: 520 }, false);

  // foto da fachada (substitui a ilustração se o arquivo existir)
  tryPhoto(CONFIG.fotoFachada, im => {
    im.alt = 'Fachada da Lírio do Vale Floricultura, na Estrada de Taipas';
    im.loading = 'lazy';
    aboutArt.replaceWith(im);
  });

  /* ---------- catálogo ---------- */
  $('#cards').innerHTML = PRODUTOS.map((p, i) => `
    <article class="card reveal" style="--bg:${p.bg};--d:${(i % 3) * .1}s">
      <div class="card__art" data-photo="${p.img || ''}" data-alt="${p.nome}"><svg viewBox="-100 -100 200 200" aria-hidden="true">${artOf(p)}</svg></div>
      <div class="card__body">
        <h3>${p.nome}</h3>
        <p>${p.desc}</p>
        <a class="link-arrow" target="_blank" rel="noopener" href="${waLink('Olá! Gostaria de saber mais sobre: ' + p.nome + '.')}">Pedir este <i>→</i></a>
      </div>
    </article>`).join('');

  $$('.card__art').forEach(box => {
    tryPhoto(box.dataset.photo, im => {
      im.alt = box.dataset.alt;
      im.loading = 'lazy';
      box.replaceChildren(im);
    });
  });

  /* ---------- faixa infinita ---------- */
  const track = $('.marquee__track');
  track.innerHTML += track.innerHTML;

  /* ---------- reveal e play dos SVGs ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add(e.target.tagName.toLowerCase() === 'svg' ? 'play' : 'in');
      io.unobserve(e.target);
    });
  }, { threshold: .15 });
  $$('.reveal').forEach(el => io.observe(el));
  $$('svg[data-play]:not([data-play="now"])').forEach(el => io.observe(el));

  /* ---------- scroll: header, progresso, parallax ---------- */
  const header = $('.header'), bar = $('.progress'), nav = $('#nav'), burger = $('.burger');
  const parallax = $$('[data-speed]');
  let lastY = 0, ticking = false;
  function onScroll() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle('scrolled', y > 40);
    header.classList.toggle('hide', y > lastY && y > 500 && !nav.classList.contains('open'));
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    if (!reduce && innerWidth > 960) parallax.forEach(el => el.style.translate = `0 ${y * parseFloat(el.dataset.speed)}px`);
    lastY = y; ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---------- menu mobile ---------- */
  function toggleMenu(open) {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
  $$('a', nav).forEach(a => a.addEventListener('click', () => toggleMenu(false)));

  /* ---------- pétalas caindo ---------- */
  if (!reduce) {
    const wrap = $('.petals'), cores = ['#d6202a', '#f28a1e', '#c3d92e', '#ef5a5f', '#fffaf0'];
    const total = innerWidth < 700 ? 8 : 16;
    for (let i = 0; i < total; i++) {
      const p = document.createElement('i');
      p.className = 'petal';
      p.style.cssText = `--x:${Math.random() * 100}%;--s:${8 + Math.random() * 12}px;--c:${cores[i % cores.length]};` +
        `--t:${14 + Math.random() * 14}s;--dl:${-Math.random() * 25}s;--dx:${(Math.random() - .5) * 240}px`;
      wrap.appendChild(p);
    }
  }

  /* ---------- cursor, botões magnéticos e tilt ---------- */
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce) {
    document.body.classList.add('has-cursor');
    const c = $('.cursor'); let x = 0, y = 0, tx = 0, ty = 0;
    addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; c.classList.add('on'); });
    (function loop() {
      x += (tx - x) * .2; y += (ty - y) * .2;
      c.style.transform = `translate3d(${x}px,${y}px,0)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', e =>
      c.classList.toggle('big', !!e.target.closest('a,button,.card,.occ li')));

    $$('.magnetic').forEach(b => {
      b.addEventListener('mousemove', e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`;
      });
      b.addEventListener('mouseleave', () => b.style.transform = '');
    });

    $$('.card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 8 + 'deg');
        card.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 8 + 'deg');
      });
      card.addEventListener('mouseleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
    });
  }
})();