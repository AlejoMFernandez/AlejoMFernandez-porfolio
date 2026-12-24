#!/usr/bin/env node
/* =========================================================
   build.js — genera el HTML estático del sitio a partir de js/data.js
   (+ textos de js/precios.js) y de las páginas en src/paginas.js.

   Correr antes de cada commit:   node build.js
   Qué hace:
     1. index.html: pre-renderiza el muro de proyectos, clientes, laboratorio y la cinta
        de logos, y completa los textos data-i18n vacíos en español. Así Google (y quien
        no ejecute JS) ve el contenido real y enlaces <a href> a cada proyecto.
     2. proyectos/index.html y proyectos/<id>/index.html: una página por proyecto.
     3. Páginas de servicio definidas en src/paginas.js (ej. diseno-web-restaurantes).
     4. 404.html con el diseño del sitio.
     5. sitemap.xml con todas las URLs.
   No necesita dependencias: Node ≥ 18.
   ========================================================= */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const SITE = 'https://alejomfernandez.com.ar';
const WA = 'https://wa.me/5491125237915';
const TODAY = new Date().toISOString().slice(0, 10);

/* ---------- cargar data.js y precios.js sin navegador ---------- */
function loadData() {
  const noop = () => {};
  const el = { addEventListener: noop, setAttribute: noop, classList: { add: noop, remove: noop, toggle: noop }, style: { setProperty: noop }, dataset: {}, textContent: '', innerHTML: '' };
  const document = { addEventListener: noop, querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, createElement: () => el, body: el, documentElement: el, head: el };
  const window = { document, addEventListener: noop, matchMedia: () => ({ matches: false, addEventListener: noop }), localStorage: { getItem: () => null, setItem: noop }, location: { search: '', hash: '' }, requestAnimationFrame: noop, setTimeout: noop, navigator: { language: 'es' } };
  window.window = window;
  const ctx = vm.createContext(Object.assign({}, window, { window }));
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/data.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/precios.js'), 'utf8'), ctx);
  return { P: ctx.window.PROJECTS, T: ctx.window.I18N.es, RIBBON: ctx.window.RIBBON || [] };
}
const { P, T, RIBBON } = loadData();
const t = k => T[k] || k;
const L = o => (o && (o.es || '')) || '';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const attr = esc;
const statusText = p => p.status.map(s => t('st.' + s)).join(' · ');
const isDemo = p => p.status.includes('proposal');
const IG_SVG = '<svg class="soc-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.3.8-.4.4-.6.8-.8 1.3-.2.4-.3 1-.4 2.1-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.3.4.4.8.6 1.3.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.3-.8.4-.4.6-.8.8-1.3.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.3-.4-.4-.8-.6-1.3-.8-.4-.2-1-.3-2.1-.4C15.5 4 15.1 4 12 4Zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8Zm0 8a3.1 3.1 0 1 0 0-6.2 3.1 3.1 0 0 0 0 6.2Zm6.3-8.2a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0Z"/></svg>';
const TT_SVG = '<svg class="soc-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M16.6 2h-3.3v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.2a6.3 6.3 0 1 0 5.3 6.2V8.6a7.9 7.9 0 0 0 4.6 1.5V6.8a4.6 4.6 0 0 1-4.6-4.6V2Z"/></svg>';
const socialBtns = p => !p.social ? '' : [
  p.social.ig ? `<a class="btn btn--light magnetic" href="${p.social.ig}" target="_blank" rel="noopener">${IG_SVG}<span>Instagram</span></a>` : '',
  p.social.tiktok ? `<a class="btn btn--light magnetic" href="${p.social.tiktok}" target="_blank" rel="noopener">${TT_SVG}<span>TikTok</span></a>` : ''
].join('');
const restStatus = p => p.status.filter(s => s !== 'proposal').map(s => t('st.' + s)).join(' · ');
/* sitios en desarrollo: cartel y texto (con redes, las muestra; si no, el link donde va a estar) */
const wipLabel = () => t('panel.wip');
const wipText = p => t(p.social || !p.domain ? 'panel.wipTxt' : 'panel.wipAt');
const wipLinks = p => (p.social ? socialBtns(p) : p.domain ? `<a class="btn btn--light magnetic" href="https://${p.domain}" target="_blank" rel="noopener"><span>${p.domain}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></a>` : '');
const caseUrl = p => `/proyectos/${p.id}`;
const abs = u => (u.startsWith('http') ? u : SITE + (u.startsWith('/') ? u : '/' + u));
const exists = rel => fs.existsSync(path.join(ROOT, rel));
/* minúscula inicial salvo siglas (PWA, OCL…) */
const lower1 = s => (/^\p{Lu}\p{Ll}/u.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
const logoAlt = p => `Logo de ${p.name}, ${lower1(L(p.kind))}`;
const TITLE_MAX = 65, DESC_MIN = 110, DESC_MAX = 160;
const seoWarn = [];
const trunc = (s, n = 155) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…');
const write = (rel, html) => { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); console.log('  ✓', rel); };

const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const arrowOut = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
const AF = '<svg class="af hdr__af" viewBox="0 0 300 230" aria-hidden="true"><path class="af__a" fill-rule="evenodd" d="M99 1H146V176H70L48 227H0Z M121 56L146 113V134H88Z"/><path class="af__f" d="M156 1H299V44H200V93H280V136H156Z"/><g class="af__wk"><path class="k" d="M156 136h24v89a3 3 0 0 1-3 3h-18a3 3 0 0 1-3-3Z"/><path class="k" d="M182 136h22v89a3 3 0 0 1-3 3h-16a3 3 0 0 1-3-3Z"/><path class="k" d="M206 136h24v89a3 3 0 0 1-3 3h-18a3 3 0 0 1-3-3Z"/></g><g class="af__bk"><path class="k" d="M174 136h14v52a2 2 0 0 1-2 2h-10a2 2 0 0 1-2-2Z"/><path class="k" d="M198 136h14v52a2 2 0 0 1-2 2h-10a2 2 0 0 1-2-2Z"/></g></svg>';

/* ---------- 1. HOME pre-renderizada (mismo markup que main.js) ---------- */
function tileHTML(p) {
  const mono = p.mono || p.logo;
  return `<a class="tile${p.group === 'featured' ? ' tile--wide' : ''}${isDemo(p) ? ' tile--demo' : ''} reveal" href="${caseUrl(p)}" data-id="${p.id}" style="--brand:${p.brand}" data-ink="${p.ink}">
      <span class="tile__fill" aria-hidden="true"></span>
      <span class="tile__top"><span class="tile__kind">${p.group === 'featured' ? t('tile.featured') : esc(L(p.kind))}</span><span class="tile__status${isDemo(p) ? ' is-demo' : ''}">${isDemo(p) ? `<span class="demo-badge">${t('st.proposal')}</span>` + (restStatus(p) ? ` <span class="tile__substatus">${restStatus(p)}</span>` : '') : statusText(p)}</span></span>
      <span class="tile__logos${p.round ? ' is-round' : ''}" aria-hidden="true">
        <img class="tile__logo tile__logo--mono" src="${mono}" alt="" loading="lazy">
        <img class="tile__logo tile__logo--color" src="${p.logo}" alt="${attr(logoAlt(p))}" loading="lazy">
      </span>
      <span class="tile__name">${esc(p.name)}</span>
      <span class="tile__cta"><span>${t('tile.view')}</span>${arrow}</span>
    </a>`;
}
function rowHTML(p) {
  const logo = p.logo ? `<img src="${p.mono || p.logo}" alt="${attr(logoAlt(p))}" loading="lazy">` : `<span class="row__textlogo">${esc(p.name)}</span>`;
  return `<li class="reveal"><a class="row" href="${caseUrl(p)}" data-id="${p.id}">
      <span class="row__logo" aria-hidden="true">${logo}</span>
      <span class="row__name">${esc(p.name)}${p.highlight ? `<em>${t('row.highlight')}</em>` : ''}${p.wip ? `<span class="wip-badge wip-badge--sm"><i></i>${wipLabel(p)}</span>` : ''}</span>
      <span class="row__kind">${esc(L(p.kind))}</span>
      <span class="row__status">${statusText(p)}</span>
      <span class="row__arrow">${arrow}</span>
    </a></li>`;
}
function ribbonHTML() {
  const items = RIBBON.map(id => P.find(p => p.id === id)).filter(p => p && p.logo);
  const one = (p, dup) => `<a class="ribbon__item" href="${caseUrl(p)}" data-id="${p.id}" ${dup ? 'aria-hidden="true" tabindex="-1"' : `aria-label="${attr(p.name)}"`}><img src="${p.ribbon || p.mono || p.logo}" alt="${dup ? '' : attr(logoAlt(p))}" loading="lazy"></a>`;
  return items.map(p => one(p)).join('') + items.map(p => one(p, true)).join('');
}
function fillInner(html, openTagRe, inner) {
  const m = html.match(openTagRe); if (!m) throw new Error('No encuentro ' + openTagRe);
  const start = m.index + m[0].length;
  const tag = m[0].match(/^<(\w+)/)[1];
  // buscar el cierre correspondiente (los contenedores no se anidan entre sí)
  const closeRe = new RegExp(`</${tag}>`, 'g'); closeRe.lastIndex = start;
  let depth = 1, pos = start;
  const openRe = new RegExp(`<${tag}[\\s>]`, 'g');
  while (depth > 0) {
    closeRe.lastIndex = pos; const c = closeRe.exec(html);
    openRe.lastIndex = pos; const o = openRe.exec(html);
    if (!c) throw new Error('Sin cierre para ' + tag);
    if (o && o.index < c.index) { depth++; pos = o.index + 1; } else { depth--; pos = c.index + (depth === 0 ? 0 : c[0].length); }
  }
  return html.slice(0, start) + '\n' + inner + '\n    ' + html.slice(pos);
}
function buildHome() {
  let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const wall = P.filter(p => p.group === 'featured' || (p.group === 'new' && p.home)).sort((a, b) => (a.group === 'featured' ? 0 : a.home) - (b.group === 'featured' ? 0 : b.home));
  const clients = P.filter(p => p.group === 'client');
  const lab = P.filter(p => p.group === 'lab');
  html = fillInner(html, /<div class="wall" id="wall">/, wall.map(tileHTML).join('\n'));
  html = fillInner(html, /<ul class="rows" id="clients">/, clients.map(rowHTML).join('\n'));
  html = fillInner(html, /<ul class="rows rows--lab" id="lab">/, lab.map(rowHTML).join('\n'));
  html = fillInner(html, /<div class="ribbon__track" id="ribbon">/, ribbonHTML());
  html = html.replace(/<sup id="proj-count">\d*<\/sup>/, `<sup id="proj-count">${wall.length}</sup>`)
             .replace(/<sup id="cli-count">\d*<\/sup>/, `<sup id="cli-count">${clients.length}</sup>`)
             .replace(/<sup id="lab-count">\d*<\/sup>/, `<sup id="lab-count">${lab.length}</sup>`);
  // textos data-i18n vacíos → español (Google no debería depender del JS para leer los precios)
  html = html.replace(/(<(\w+)([^>]*)\sdata-i18n="([\w.]+)"([^>]*)>)([^<]*)(<\/\2>)/g, (m, open, tag, a, key, b, cur, close) => {
    const v = T[key]; return v ? open + esc(v) + close : m;
  });
  write('index.html', html);
}

/* ---------- 2. Cascarón de subpágina ---------- */
function shell({ title, desc, url, image, body, jsonld, bodyClass = '', lang = 'es' }) {
  if (url !== '/404') {
    if (title.length > TITLE_MAX) seoWarn.push(`title de ${title.length} caracteres (máx. ${TITLE_MAX}): ${url}`);
    if (desc.length < DESC_MIN || desc.length > DESC_MAX) seoWarn.push(`description de ${desc.length} caracteres (ideal ${DESC_MIN}-${DESC_MAX}): ${url}`);
  }
  const img = image ? abs(image) : abs('img/og.jpg') + '?v=2';
  const card = !image || /^img\/og(\/|\.jpg)/.test(image);
  const imgMeta = card ? `\n  <meta property="og:image:type" content="image/jpeg">\n  <meta property="og:image:width" content="1200">\n  <meta property="og:image:height" content="630">` : '';
  const imgAlt = `\n  <meta property="og:image:alt" content="${attr(title)}">`;
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(title)}</title>
  <meta name="description" content="${attr(desc)}">
  <meta name="theme-color" content="#0c0c0e">
  <meta name="author" content="Alejo Martín Fernández">
  <link rel="canonical" href="${abs(url)}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Alejo Martín Fernández">
  <meta property="og:locale" content="es_AR">
  <meta property="og:url" content="${abs(url)}">
  <meta property="og:title" content="${attr(title)}">
  <meta property="og:description" content="${attr(desc)}">
  <meta property="og:image" content="${img}">${imgMeta}${imgAlt}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${attr(title)}">
  <meta name="twitter:description" content="${attr(desc)}">
  <meta name="twitter:image" content="${img}">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" type="image/png" href="/img/favicon.png">
  <link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@300..700&family=Geist+Mono:wght@400;500&display=swap">
  <link rel="stylesheet" href="/css/style.css?v=16">
  <link rel="stylesheet" href="/css/pagina.css?v=3">
${jsonld ? `  <script type="application/ld+json">${JSON.stringify(jsonld)}</script>\n` : ''}</head>
<body class="${bodyClass}">
  <a class="skip" href="#contenido">Saltar al contenido</a>
  <header class="hdr is-scrolled" id="hdr">
    <a class="hdr__brand" href="/" aria-label="Alejo Martín Fernández, inicio">${AF}<span class="hdr__name"><span>Alejo Martín Fernández</span></span></a>
    <nav class="hdr__nav" aria-label="Principal">
      <a href="/proyectos">Proyectos</a>
      <a href="/#precios">Precios</a>
      <a href="/#sobre-mi">Sobre mí</a>
      <a href="/#contacto">Contacto</a>
    </nav>
    <div class="hdr__end"><a class="hdr__cta" href="${WA}" target="_blank" rel="noopener">Hablemos</a></div>
  </header>
  <main id="contenido">
${body}
  </main>
  <footer class="ftr">
    <div class="ftr__col"><span class="ftr__label">Hora en Buenos Aires</span><span class="ftr__val" id="clock">--:-- GMT-3</span></div>
    <div class="ftr__col"><span class="ftr__label">© ${new Date().getFullYear()}</span><span class="ftr__val">Villa del Parque, Buenos Aires</span></div>
    <p class="ftr__credit">Sitio desarrollado por <a href="https://alejomfernandez.com.ar">Alejo Martín Fernández</a></p>
  </footer>
  <script src="/js/pagina.js?v=1" defer></script>
  <script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
  <script defer src="/_vercel/insights/script.js"></script>
</body>
</html>
`;
}
const crumbs = items => `<ol class="crumbs">${items.map(([n, u]) => (u ? `<li><a href="${u}">${esc(n)}</a></li>` : `<li>${esc(n)}</li>`)).join('')}</ol>`;
const breadcrumbLd = items => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, ...(u ? { item: abs(u) } : {}) })) });
const PERSON = { '@type': 'Person', '@id': SITE + '/#alejo', name: 'Alejo Martín Fernández', url: SITE + '/', jobTitle: 'Desarrollador web freelance', image: SITE + '/img/alejo-martin-fernandez-desarrollador-web.jpg' };

/* ---------- 3. Página de cada proyecto ---------- */
/* Title de cada caso: máx. 65 caracteres. Se puede forzar con `seoTitle` en data.js. */
function fitTitle(base, suffixes) {
  for (const s of suffixes) if ((base + s).length <= TITLE_MAX) return base + s;
  return base;
}
function caseTitle(p) {
  if (p.seoTitle) return p.seoTitle;
  const kind = lower1(L(p.kind));
  const own = p.group === 'lab' || p.group === 'featured';
  const base = own ? `${p.name}: ${kind}` : `Web para ${p.name} (${kind})`;
  return fitTitle(base, [' | Alejo Martín Fernández', ' | Alejo Fernández']);
}
/* Description de cada caso: si el texto es corto, lo completa con rubro, lugar y lo que hice (datos de data.js). */
function caseDesc(p, desc) {
  if (p.seoDesc) return p.seoDesc;
  if (desc.length >= DESC_MIN) return trunc(desc);
  let out = desc;
  const add = s => { if ((out + ' ' + s).length <= 155) { out += ' ' + s; return true; } return false; };
  add(`${L(p.kind)} · ${L(p.place)}.`);
  const did = (L(p.did) || []).map(lower1);
  for (let n = did.length; n > 0; n--) if (add(`Qué hice: ${did.slice(0, n).join(', ')}.`)) break;
  return out;
}
function brandBlock(p, cls) {
  const inner = p.logo ? `<img src="/${p.logo}" alt="Logo de ${attr(p.name)}" loading="lazy">` : `<span class="${cls}__textlogo">${esc(p.name)}</span>`;
  return `<div class="${cls}__brand${p.round ? ' is-round' : ''}" style="--brand:${p.brand}" data-ink="${p.ink}">${inner}</div>`;
}
function buildCase(p, i) {
  const prev = P[(i - 1 + P.length) % P.length], next = P[(i + 1) % P.length];
  const url = caseUrl(p);
  const desc = L(p.desc) || `${p.name}: ${L(p.kind)}. ${L(p.place)}.`;
  /* imagen para compartir: tarjeta 1200x630 propia del proyecto (img/og/<id>.jpg, se genera con 'Claude outputs/og-proyectos.py'); si no está, el poster o la general */
  const image = exists(`img/og/${p.id}.jpg`) ? `img/og/${p.id}.jpg` : p.poster && exists(p.poster) ? p.poster : 'img/og.jpg';
  const eyebrow = [isDemo(p) ? 'Demo web' : statusText(p), L(p.place), p.year].filter(Boolean).join(' · ');
  const waText = encodeURIComponent(`Hola Alejo! Vi el proyecto de ${p.name} en tu portfolio y quiero algo así para mi negocio. ¿Podemos hablar?`);
  const hasVideo = !!(p.video && exists(p.video));
  const heroRight = hasVideo
    ? `<div class="caso__phonewrap">
        ${p.logo ? `<img class="caso__logo" src="/${p.logo}" alt="Logo de ${attr(p.name)}" aria-hidden="true">` : ''}
        <div class="phone" style="--brand:${p.brand}"><div class="phone__screen"><video src="/${p.video}" ${p.poster ? `poster="/${p.poster}"` : ''} muted loop playsinline autoplay preload="metadata" aria-label="Recorrido por la web de ${attr(p.name)} en celular"></video></div></div>
        <button type="button" class="phone__sound" aria-label="Activar sonido"></button>
      </div>`
    : brandBlock(p, 'caso');
  const body = `
  <article class="pg caso" style="--brand:${p.brand}">
    <div class="caso__glow" aria-hidden="true"></div>
    ${crumbs([['Inicio', '/'], ['Proyectos', '/proyectos'], [p.name]])}
    <div class="caso__hero">
      <div>
        <p class="pg__eyebrow">${esc(eyebrow)}</p>
        <h1 class="pg__title">${esc(p.name)}</h1>
        <p class="pg__lead">${esc(desc)}</p>
        ${p.wip ? `<div class="wip"><span class="wip-badge"><i></i>${wipLabel(p)}</span><p>${esc(wipText(p))}</p><div class="social-btns">${wipLinks(p)}</div></div>` : ''}
        <div class="caso__ctas">
          ${p.url ? `<a class="btn btn--light magnetic" href="${attr(p.url)}" target="_blank" rel="noopener"><span>Ver web en vivo</span>${arrowOut}</a>` : p.wip ? '' : `<span class="btn btn--ghost" aria-disabled="true">Todavía no está online</span>`}
          <a class="btn btn--ghost magnetic" href="${WA}?text=${waText}" target="_blank" rel="noopener">Quiero una web así</a>
        </div>
        ${p.ig ? `<a class="link-arrow" href="${attr(p.ig)}" target="_blank" rel="noopener">Ver el reel en Instagram ${arrowOut}</a>` : ''}
      </div>
      ${heroRight}
    </div>
    ${isDemo(p) ? `<p class="demo-note reveal"><span class="demo-badge">Demo web</span><span>${esc(t('panel.demoNote'))} Si sos de ${esc(p.name)} y te interesa, <a class="inl" href="${WA}" target="_blank" rel="noopener">escribime</a>: la web ya está diseñada.</span></p>` : ''}
    <dl class="meta reveal">
      <div><dt>Rubro</dt><dd>${esc(L(p.kind))}</dd></div>
      <div><dt>Lugar</dt><dd>${esc(L(p.place))}</dd></div>
      <div><dt>Estado</dt><dd>${statusText(p)}</dd></div>
      ${p.year ? `<div><dt>Año</dt><dd>${p.year}</dd></div>` : ''}
      ${p.stack ? `<div><dt>Tecnología</dt><dd>${p.stack.map(esc).join(', ')}</dd></div>` : ''}
    </dl>
    ${(L(p.did) || []).length ? `<h2 class="reveal">Qué hice</h2><ul class="panel__did">${L(p.did).map(d => `<li class="reveal">${esc(d)}</li>`).join('')}</ul>` : ''}
    ${hasVideo ? `<p class="reveal" style="color:var(--muted);max-width:60ch">La mayoría de los clientes de un negocio llegan desde Instagram o Google Maps, con el celular en la mano. Por eso cada web la diseño primero para esa pantalla: lo que ves arriba es la versión real en un teléfono.</p>` : ''}
    <nav class="prevnext" aria-label="Otros proyectos">
      <a class="reveal" href="${caseUrl(prev)}"><small>Anterior</small><b>${esc(prev.name)}</b></a>
      <a class="reveal" href="${caseUrl(next)}"><small>Siguiente</small><b>${esc(next.name)}</b></a>
    </nav>
    <section class="cta-band reveal">
      <h2>¿Tenés un negocio con identidad? Armemos su web.</h2>
      <p>Contame qué hacés y te respondo a la brevedad. Pago inicial desde USD 390 + abono mensual con hosting y mantenimiento.</p>
      <a class="btn btn--light magnetic" href="${WA}?text=${waText}" target="_blank" rel="noopener">WhatsApp</a>
      <a class="btn btn--ghost magnetic" href="/#precios">Ver precios</a>
    </section>
  </article>`;
  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': isDemo(p) || p.group === 'lab' ? 'CreativeWork' : 'WebSite',
        name: `${p.name} · ${L(p.kind)}`,
        headline: `Web para ${p.name}`,
        description: desc,
        url: p.url || abs(url),
        image: abs(image),
        inLanguage: 'es',
        ...(p.year ? { dateCreated: String(p.year) } : {}),
        genre: L(p.kind),
        locationCreated: { '@type': 'Place', name: L(p.place) },
        author: PERSON, creator: PERSON,
        ...(p.stack ? { keywords: p.stack.join(', ') } : {}),
        mainEntityOfPage: abs(url)
      },
      breadcrumbLd([['Inicio', '/'], ['Proyectos', '/proyectos'], [p.name, url]])
    ]
  };
  write(`proyectos/${p.id}/index.html`, shell({ title: caseTitle(p), desc: caseDesc(p, desc), url, image, body, jsonld, bodyClass: 'pg-caso' }));
  return url;
}

/* ---------- 4. Listado /proyectos ---------- */
function cardHTML(p) {
  return `<li class="reveal"><a class="card" href="${caseUrl(p)}">
    <div class="card__brand${p.round ? ' is-round' : ''}" style="--brand:${p.brand}" data-ink="${p.ink}">${p.logo ? `<img src="/${p.logo}" alt="${attr(logoAlt(p))}" loading="lazy">` : `<span>${esc(p.name)}</span>`}</div>
    <div class="card__body"><span class="card__kind">${esc(L(p.kind))}</span><span class="card__name">${esc(p.name)}</span>${p.wip ? `<span class="wip-badge wip-badge--sm"><i></i>${wipLabel(p)}</span>` : ''}<span class="card__status">${statusText(p)} · ${esc(L(p.place))}</span></div>
  </a></li>`;
}
function buildIndex() {
  const demos = P.filter(p => p.group === 'new');
  const groups = [
    ['Webs para alojamientos', 'Hoteles boutique, posadas, cabañas y domos. Demos que diseñé por iniciativa propia para alojamientos reales, para mostrarles cómo podrían recibir reservas directas desde su propia web. <a class="inl" href="/diseno-web-alojamientos">Cómo hago webs para alojamientos</a>.', demos.filter(p => p.sector === 'stay')],
    ['Webs para restaurantes, cafés y pastelerías', 'Bodegones, pizzerías, vermuterías, cafés de especialidad y pastelerías. Demos que diseñé por iniciativa propia para negocios reales, con carta, reservas, pedidos y encargos. <a class="inl" href="/diseno-web-restaurantes">Cómo hago webs para restaurantes</a>.', demos.filter(p => p.sector !== 'stay')],
    ['Clientes', t('clients.lead'), P.filter(p => p.group === 'client')],
    ['Proyectos propios', 'Apps, juegos y experimentos propios para probar ideas.', P.filter(p => p.group === 'featured' || p.group === 'lab')]
  ];
  const body = `
  <div class="pg">
    ${crumbs([['Inicio', '/'], ['Proyectos']])}
    <p class="pg__eyebrow">${P.length} proyectos · Argentina y Brasil</p>
    <h1 class="pg__title">Webs para restaurantes, cafés, hoteles y marcas con identidad</h1>
    <p class="pg__lead">Cada sitio nace de la marca, no de una plantilla. Acá están los que hice para clientes, las demos que diseñé para negocios que me gustan y los experimentos propios. Tocá uno para ver qué hice y cómo se ve en el celular.</p>
    ${groups.map(([h, lead, list]) => `<h2>${h} <sup style="font-family:var(--mono);font-size:13px;font-weight:400;color:var(--muted)">${list.length}</sup></h2><p style="color:var(--muted);margin-top:-6px">${lead}</p><ul class="grid">${list.map(cardHTML).join('')}</ul>`).join('')}
    <section class="cta-band reveal">
      <h2>¿Querés ver cómo se vería la web de tu negocio?</h2>
      <p>Contame el rubro y te muestro ejemplos parecidos. Sin compromiso.</p>
      <a class="btn btn--light" href="${WA}" target="_blank" rel="noopener">WhatsApp</a>
      <a class="btn btn--ghost" href="/#precios">Ver precios</a>
    </section>
  </div>`;
  const jsonld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', name: 'Proyectos web de Alejo Martín Fernández', url: abs('/proyectos'), author: PERSON, inLanguage: 'es',
      hasPart: P.map(p => ({ '@type': 'CreativeWork', name: p.name, url: abs(caseUrl(p)) })) },
    breadcrumbLd([['Inicio', '/'], ['Proyectos', '/proyectos']]) ] };
  write('proyectos/index.html', shell({ title: `Portfolio: ${P.length} webs a medida para restaurantes, cafés y marcas`, desc: 'Sitios web a medida, cada uno con su identidad: clientes reales en Argentina, demos para negocios de Buenos Aires, Salvador y Maceió, y proyectos propios.', url: '/proyectos', body, jsonld }));
}

/* ---------- 5. Páginas de servicio (src/paginas.js) ---------- */
function buildServicePages() {
  const file = path.join(ROOT, 'src/paginas.js');
  if (!fs.existsSync(file)) return [];
  const pages = require(file)({ P, T, L, esc, attr, WA, SITE, exists, caseUrl, crumbs, breadcrumbLd, PERSON, arrowOut, statusText });
  return pages.map(pg => { write(`${pg.slug}/index.html`, shell(pg)); return '/' + pg.slug; });
}

/* ---------- 6. 404 ---------- */
function build404() {
  const body = `
  <div class="pg nf">
    <div>
      <img src="/img/sticker.webp" alt="" width="420" height="420">
      <p class="nf__code">ERROR 404</p>
      <h1 class="pg__title" style="margin:0 auto 14px">Esta página no existe.</h1>
      <p class="pg__lead" style="margin:0 auto 28px">Puede que el link esté viejo o mal escrito. Lo que sí existe:</p>
      <p><a class="btn btn--light" href="/">Ir al inicio</a> <a class="btn btn--ghost" href="/proyectos">Ver proyectos</a> <a class="btn btn--ghost" href="${WA}" target="_blank" rel="noopener">Escribirme</a></p>
    </div>
  </div>`;
  const html = shell({ title: 'Página no encontrada | Alejo Martín Fernández', desc: 'La página que buscás no existe. Volvé al inicio o mirá los proyectos.', url: '/404', body }).replace('<link rel="canonical"', '<meta name="robots" content="noindex">\n  <link rel="canonical"');
  write('404.html', html);
}

/* ---------- 7. sitemap ---------- */
function buildSitemap(urls) {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, pr]) => `  <url><loc>${abs(u)}</loc><lastmod>${TODAY}</lastmod><priority>${pr}</priority></url>`).join('\n')}\n</urlset>\n`;
  write('sitemap.xml', xml);
}

/* ---------- 8. llms.txt (resumen en texto plano para asistentes de IA) ---------- */
function buildLlms(svcUrls) {
  const line = p => `- [${p.name}](${abs(caseUrl(p))}): ${L(p.kind)}, ${L(p.place)}. ${L(p.desc)}${p.url ? ` Web: ${p.url}` : p.wip ? ` (${wipLabel(p)}: todavía no está online.)` : ''}`;
  const sec = (h, note, list) => (list.length ? `## ${h}\n\n${note}\n\n${list.map(line).join('\n')}\n\n` : '');
  const txt = `# Alejo Martín Fernández · Diseño y desarrollo web a medida

> Desarrollador web freelance de Buenos Aires, Argentina. Diseño y programo sitios web a medida para restaurantes, cafés, hoteles, posadas y marcas con identidad de Argentina y Brasil. Cada web nace de la marca, no de una plantilla: diseño único, pensado primero para el celular, con reservas online, pedidos con Mercado Pago y carta editable cuando el negocio lo necesita.

- Atiendo en español, portugués e inglés, por escrito o por WhatsApp.
- Precios públicos: pago inicial desde USD 390 (Identidad), USD 690 (Funcional: reservas o pedidos con Mercado Pago) o USD 990 (Completa: reservas, pedidos, carta editable y panel propio), más un abono mensual que cubre hosting, base de datos y mantenimiento. Sin comisiones por pedido.
- Contacto: WhatsApp ${WA} · fernandezmalejo@gmail.com · Instagram y TikTok @alejomf.dev

## Páginas principales

- [Inicio](${SITE}/): presentación, proyectos, planes y precios, contacto.
- [Proyectos](${SITE}/proyectos): los ${P.length} proyectos, uno por página.
${svcUrls.map(u => `- [${({ '/diseno-web-restaurantes': 'Diseño web para restaurantes', '/diseno-web-alojamientos': 'Diseño web para alojamientos (hoteles, posadas y cabañas)', '/criacao-de-sites-para-pousadas': 'Criação de sites para pousadas (em português)' })[u] || u.slice(1)}](${SITE}${u}): servicio, ejemplos, precios y preguntas frecuentes.`).join('\n')}

## Preguntas frecuentes

${[1, 2, 3, 4, 5, 6, 7].map(i => `- ${t('pr.q' + i)} ${t('pr.a' + i)}`).join('\n')}

${sec('Clientes', 'Sitios hechos por encargo para negocios reales.', P.filter(p => p.group === 'client'))}${sec('Demos web', 'Propuestas que diseñé por iniciativa propia para negocios reales, para mostrarles cómo podría verse su sitio. No son clientes.', P.filter(p => p.group === 'new'))}${sec('Proyectos propios', 'Apps, juegos y experimentos propios.', P.filter(p => p.group === 'featured' || p.group === 'lab'))}`;
  write('llms.txt', txt.trimEnd() + '\n');
}

/* ---------- go ---------- */
console.log('build:');
buildHome();
buildIndex();
const caseUrls = P.map((p, i) => buildCase(p, i));
const svcUrls = buildServicePages();
build404();
buildSitemap([['/', '1.0'], ...svcUrls.map(u => [u, '0.9']), ['/proyectos', '0.8'], ...caseUrls.map(u => [u, '0.6'])]);
buildLlms(svcUrls);
if (seoWarn.length) console.log('\nRevisar SEO:\n' + seoWarn.map(w => '  ! ' + w).join('\n'));
console.log('listo.');
