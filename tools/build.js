const fs = require('fs');
const path = require('path');
const { apps, games } = require('./content');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'site');
const PLAY = path.join(ROOT, 'play');
const HOST = 'https://novafox.fr';
const PUB = 'ca-pub-1016489685314516';
const UPDATED = { en: '1 January 2027', fr: '1er janvier 2027' };
const shownApps = apps.filter(a => !a.hidden);

const ICON = {
  sun: '<path fill="currentColor" d="M12 7a5 5 0 1 1 0 10a5 5 0 0 1 0-10z M11 1h2v3h-2z M11 20h2v3h-2z M1 11h3v2H1z M20 11h3v2h-3z M3.5 5l1.5-1.5 2.1 2.1-1.5 1.5z M16.9 18.4l1.5-1.5 2.1 2.1-1.5 1.5z M3.5 19l2.1-2.1 1.5 1.5L5 20.5z M16.9 5.6L19 3.5l1.5 1.5-2.1 2.1z"/>',
  moon: '<path fill="currentColor" d="M15 3a9 9 0 1 0 6 15A8 8 0 0 1 15 3z"/>',
  menu: '<path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/>',
  next: '<path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>',
  open: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  download: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  play: '<path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/>',
  check: '<circle cx="12" cy="12" r="10" fill="currentColor" opacity=".16"/><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M7.5 12.3l3 3 6-6.3"/>',
  home: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>',
  apps: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',
  games: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" d="M7 8h10a4 4 0 0 1 4 4v3a3 3 0 0 1-5.4 1.8L14.5 15h-5l-1.1 1.8A3 3 0 0 1 3 15v-3a4 4 0 0 1 4-4zM8 11v3M6.5 12.5h3M15.5 12h.01M17.5 13.5h.01"/>',
  info: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M12 11v5M12 7.5h.01"/>',
  mail: '<path fill="currentColor" fill-rule="evenodd" d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2.6V17h16V7.6l-8 5.3zM5.8 7l6.2 4.1L18.2 7z"/>',
  shield: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M8.5 12l2.5 2.5 4.5-5"/>',
  bolt: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
  save: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M5 4h11l3 3v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1zM8 4v5h7V4M8 20v-6h8v6"/>',
  devices: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M3 6a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v8H3zM1 17h11M19 9h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z"/>',
  bag: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M4 8h16l-1 11a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1zM8.5 8V7a3.5 3.5 0 0 1 7 0v1"/>',
  zip: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M3 7a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM15 8v2M15 12v2M15 16v0"/>',
  github: '<path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.84c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10z"/>',
  linkedin: '<path fill="currentColor" d="M6.9 5.2a2.2 2.2 0 1 1-4.4 0a2.2 2.2 0 0 1 4.4 0z M2.8 9h3.9v12H2.8z M9.2 9h3.7v1.7h.1c.5-.9 1.8-1.9 3.7-1.9 4 0 4.7 2.6 4.7 6V21h-3.9v-5.6c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V21H9.2z"/>',
  instagram: '<path fill="currentColor" fill-rule="evenodd" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3.5a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5zM17.5 5.3a1.2 1.2 0 1 1 0 2.4a1.2 1.2 0 0 1 0-2.4z"/>'
};
const ic = (k, cls) => `<svg viewBox="0 0 24 24" aria-hidden="true"${cls ? ` class="${cls}"` : ''}>${ICON[k]}</svg>`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const strip = s => String(s).replace(/<[^>]+>/g, '');

function page(opt) {
  const fr = {}; let n = 0;
  const x = (o, tag = 'span', attrs = '') => {
    if (o == null) return '';
    if (typeof o === 'string') return tag ? `<${tag}${attrs ? ' ' + attrs : ''}>${o}</${tag}>` : o;
    const k = 't' + (n++);
    fr[k] = o.fr;
    return `<${tag || 'span'}${attrs ? ' ' + attrs : ''} data-t="${k}">${o.en}</${tag || 'span'}>`;
  };
  const al = o => `aria-label="${esc(o.en)}" data-al-en="${esc(o.en)}" data-al-fr="${esc(o.fr)}"`;
  const body = opt.body(x, al);
  if (opt.title.fr) fr._title = opt.title.fr;
  const url = HOST + opt.path;
  const navItems = [['home', '/', { en: 'Home', fr: 'Accueil' }, 'home'], ['apps', '/apps/', { en: 'Apps', fr: 'Applis' }, 'apps'], ['games', '/games/', { en: 'Games', fr: 'Jeux' }, 'games'], ['about', '/about/', { en: 'About', fr: 'À propos' }, 'info'], ['contact', '/contact/', { en: 'Contact', fr: 'Contact' }, 'mail']];
  const navDesk = navItems.map(([id, href, label]) => x(label, 'a', `href="${href}"${opt.nav === id ? ' class="on" aria-current="page"' : ''}`)).join('');
  const navDrawer = navItems.map(([id, href, label, icon]) => `<a href="${href}"${opt.nav === id ? ' class="on" aria-current="page"' : ''}>${ic(icon)}${x(label)}</a>`).join('');
  const themeBtn = `<button class="iconbtn themebtn" type="button" data-theme-toggle ${al({ en: 'Light or dark theme', fr: 'Thème clair ou sombre' })}>${ic('sun', 'sun')}${ic('moon', 'moon')}</button>`;
  const langBox = `<div class="lang" role="group" aria-label="Language"><button type="button" data-lang="en">EN</button><button type="button" data-lang="fr">FR</button></div>`;
  const brand = `<a class="brand" href="/"><img src="/assets/media/nova.svg" alt="" width="36" height="36"><span>Nova<b>Fox</b></span></a>`;
  const foot = [
    ['/apps/', { en: 'Apps', fr: 'Applis' }], ['/games/', { en: 'Games', fr: 'Jeux' }], ['/about/', { en: 'About', fr: 'À propos' }], ['/contact/', { en: 'Contact', fr: 'Contact' }], ['/privacy/', { en: 'Privacy', fr: 'Confidentialité' }]
  ].map(([h, l]) => x(l, 'a', `href="${h}"`)).join('');
  const ads = opt.noAds ? '' : `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${PUB}" crossorigin="anonymous"></script>\n`;
  const desc = esc(strip(opt.desc));
  const html = `<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(opt.title.en)}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#20252B">
<meta name="google-adsense-account" content="${PUB}">
${opt.noindex ? '<meta name="robots" content="noindex">\n' : `<link rel="canonical" href="${url}">\n`}<meta property="og:type" content="website">
<meta property="og:site_name" content="NovaFox">
<meta property="og:title" content="${esc(opt.title.en)}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${HOST}/assets/media/${opt.image || 'hexline-1.jpg'}">
<link rel="icon" href="/assets/media/nova.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/Inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/Poppins-SemiBold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/style.css?v=${VER}">
<script>(function(){try{var c=document.cookie,r=document.documentElement,t=c.match(/(?:^|; )nf_theme=([^;]*)/),l=c.match(/(?:^|; )nf_lang=([^;]*)/);t=t?t[1]:localStorage.getItem('novafox.theme');l=l?l[1]:localStorage.getItem('novafox.lang');r.dataset.theme=t==='dark'||t==='light'?t:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');r.lang=l==='fr'||l==='en'?l:((navigator.language||'en').toLowerCase().indexOf('fr')===0?'fr':'en');}catch(e){}})();</script>
${ads}${opt.ld ? `<script type="application/ld+json">${JSON.stringify(opt.ld)}</script>\n` : ''}</head>
<body>
<a class="skip" href="#content">${x({ en: 'Skip to content', fr: 'Aller au contenu' }, '')}</a>
<header class="top">
  <div class="wrap">
    ${brand}
    <nav class="main" aria-label="Main">${navDesk}</nav>
    <div class="tools">${themeBtn}${langBox}<button class="iconbtn menubtn" type="button" aria-expanded="false" aria-controls="drawer" ${al({ en: 'Open menu', fr: 'Ouvrir le menu' })}>${ic('menu')}</button></div>
  </div>
</header>
<div class="drawer" id="drawer" aria-hidden="true">
  <div class="shade"></div>
  <aside>
    <div class="dhead">${brand}<button class="iconbtn" type="button" data-close ${al({ en: 'Close menu', fr: 'Fermer le menu' })}>${ic('close')}</button></div>
    <nav aria-label="Menu">${navDrawer}</nav>
    <div class="dfoot">
      <div class="row">${x({ en: 'Language', fr: 'Langue' })}${langBox}</div>
      <div class="row">${x({ en: 'Theme', fr: 'Thème' })}${themeBtn}</div>
    </div>
  </aside>
</div>
<main id="content">
${body}
</main>
<footer class="foot">
  <div class="wrap">
    <nav aria-label="Footer">${foot}<button type="button" class="linkbtn" data-consent hidden>${x({ en: 'Cookie settings', fr: 'Réglages des cookies' })}</button></nav>
    <span class="sig"><img src="/assets/media/nova.svg" alt="" width="20" height="20">NovaFox</span>
  </div>
</footer>
<script type="application/json" id="i18n">${JSON.stringify(fr).replace(/</g, '\\u003c')}</script>
<script src="/assets/site.js?v=${VER}"></script>
</body>
</html>
`;
  write(opt.path === '/404' ? '404.html' : path.join(opt.path, 'index.html'), html);
  if (!opt.noindex) SITEMAP.push(url);
}

const SITEMAP = [];
const VER = Date.now().toString(36);
function write(rel, data, base = OUT) {
  const f = path.join(base, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, data);
}
function clean(dir) {
  if (!fs.existsSync(dir)) { fs.mkdirSync(dir, { recursive: true }); return; }
  for (const f of fs.readdirSync(dir)) if (f !== '.git') fs.rmSync(path.join(dir, f), { recursive: true, force: true });
}
function copy(from, to, filter) {
  const s = path.join(SRC, from), d = path.join(OUT, to);
  fs.mkdirSync(d, { recursive: true });
  for (const f of fs.readdirSync(s)) if (!filter || filter(f)) fs.copyFileSync(path.join(s, f), path.join(d, f));
}

const K = {
  play: { en: 'Play now', fr: 'Jouer' }, details: { en: 'Details', fr: 'Détails' }, src: { en: 'Source on GitHub', fr: 'Code sur GitHub' },
  about: { en: 'About', fr: 'Présentation' }, features: { en: 'Features', fr: 'Points forts' }, how: { en: 'How to play', fr: 'Comment jouer' }, start: { en: 'Getting started', fr: 'Pour commencer' },
  controls: { en: 'Controls', fr: 'Commandes' }, platform: { en: 'Platform', fr: 'Plateforme' }, lang: { en: 'Languages', fr: 'Langues' }, price: { en: 'Price', fr: 'Prix' },
  data: { en: 'Your data', fr: 'Vos données' }, code: { en: 'Source code', fr: 'Code source' }, account: { en: 'Account', fr: 'Compte' }, saves: { en: 'Saves', fr: 'Sauvegardes' },
  more: { en: 'Learn more', fr: 'En savoir plus' }, free: { en: 'Free', fr: 'Gratuit' }, allGames: { en: 'All games', fr: 'Tous les jeux' }, allApps: { en: 'All apps', fr: 'Toutes les applis' }, seeAll: { en: 'See all', fr: 'Tout voir' }
};
const PLAT = {
  web: { tag: { en: 'Browser', fr: 'Navigateur' }, fact: { en: 'Web browser, any device', fr: 'Navigateur web, tout appareil' }, os: 'Web browser' },
  windows: { tag: { en: 'Windows', fr: 'Windows' }, fact: { en: 'Windows', fr: 'Windows' }, os: 'Windows' },
  android: { tag: { en: 'Android', fr: 'Android' }, fact: { en: 'Android', fr: 'Android' }, os: 'Android' },
  chrome: { tag: { en: 'Chrome', fr: 'Chrome' }, fact: { en: 'Google Chrome', fr: 'Google Chrome' }, os: 'Google Chrome' },
  minecraft: { tag: { en: 'Minecraft mod', fr: 'Mod Minecraft' }, fact: { en: 'Minecraft Java 1.21.11 with Fabric', fr: 'Minecraft Java 1.21.11 avec Fabric' }, os: 'Minecraft Java Edition' },
  pcphone: { tag: { en: 'Windows + Android', fr: 'Windows + Android' }, fact: { en: 'Windows PC and Android phone', fr: 'PC Windows et téléphone Android' }, os: 'Windows, Android', covers: ['windows', 'android'] }
};
const LANGS = { 'EN / FR': { en: 'English, French', fr: 'Anglais, français' }, EN: { en: 'English', fr: 'Anglais' } };

const covers = a => PLAT[a.platform].covers || [a.platform];
const appTags = a => [{ ...K.free, teal: true }, PLAT[a.platform].tag, a.langs];
const gameTags = g => [{ ...K.free, teal: true }, g.genre, { en: 'Phone and PC', fr: 'Téléphone et PC' }];
const tags = (x, list) => `<div class="tags">${list.map(t => x(t, 'span', `class="tag${t.teal ? ' teal' : ''}"`)).join('')}</div>`;
const appFacts = a => [
  [K.platform, PLAT[a.platform].fact], [K.lang, LANGS[a.langs]], [K.price, K.free],
  [K.data, { en: 'Stays on your device', fr: 'Reste sur votre appareil' }], [K.code, { en: 'Public on GitHub', fr: 'Public sur GitHub' }]
];
const gameFacts = g => [
  [K.platform, { en: 'Browser, phone and PC', fr: 'Navigateur, téléphone et PC' }], [K.lang, LANGS['EN / FR']], [K.price, K.free],
  [K.account, g.account], [K.saves, g.saves]
];

function cardApp(x, a) {
  return `<a class="card" href="/apps/${a.id}/" data-platform="${covers(a).join(' ')}" data-fr="${a.langs.includes('FR') ? 1 : 0}"><div class="head"><img src="/assets/media/${a.icon}" alt="" width="52" height="52" loading="lazy"><span>${x(a.name, 'h3')}${x(a.kind, 'small')}</span></div>${x(a.short, 'p')}${tags(x, appTags(a))}<span class="more">${x(K.more)}${ic('next')}</span></a>`;
}
function cardGame(x, g) {
  return `<article class="game"><a class="ban" href="/games/${g.id}/" tabindex="-1" aria-hidden="true" data-shots="${g.shots.map(m => '/assets/media/' + m).join(' ')}"${g.video ? ` data-video="/assets/media/${g.video}"` : ''}><img class="art" src="/assets/media/${g.id}-art.svg" alt="" width="1600" height="900" loading="lazy"></a><div class="gb"><div class="head"><img src="/assets/media/${g.icon}" alt="" width="48" height="48"><span><h3><a href="/games/${g.id}/">${esc(g.name)}</a></h3>${x(g.kind, 'small')}</span></div>${x(g.short, 'p')}${tags(x, gameTags(g))}<div class="acts"><a class="btn btn-primary btn-sm" href="${g.url}">${ic('play')}${x(K.play)}</a><a class="btn btn-ghost btn-sm" href="/games/${g.id}/">${x(K.details)}</a></div></div></article>`;
}
function gallery(x, item) {
  const alt = esc(item.name);
  const slides = [];
  if (item.video) slides.push({ video: item.video, poster: item.id + '-poster.jpg' });
  for (const s of item.shots) slides.push({ img: s });
  const main = slides.map((s, i) => s.video
    ? `<video class="slide${i ? '' : ' on'}" src="/assets/media/${s.video}" poster="/assets/media/${s.poster}" muted playsinline autoplay preload="auto" width="1280" height="720" aria-label="${alt} gameplay video"></video>`
    : `<img class="slide${i ? '' : ' on'}" src="/assets/media/${s.img}" alt="${alt} screenshot ${i + (item.video ? 0 : 1)}" width="1600" height="900"${i ? ' loading="lazy"' : ''}>`).join('');
  const thumbs = slides.length > 1 ? `<div class="thumbs">${slides.map((s, i) => `<button type="button" class="${[s.video ? 'vid' : '', i ? '' : 'on'].join(' ').trim()}" aria-label="${s.video ? 'Video' : 'Screenshot ' + (i + (item.video ? 0 : 1))}"><img src="/assets/media/${s.video ? s.poster : s.img}" alt="" loading="lazy">${s.video ? `<span class="pl">${ic('play')}</span>` : ''}</button>`).join('')}</div>` : '';
  return `<div class="gallery"><div class="main">${main}</div>${thumbs}</div>`;
}
function facts(x, rows, primary) {
  return `<aside class="facts"><dl>${rows.map(([k, v]) => `<div>${x(k, 'dt')}${x(v, 'dd')}</div>`).join('')}</dl><div class="links">${primary}</div></aside>`;
}
function downloads(a) {
  const n = a.name, d = a.downloads;
  const twin = a.id === 'twinphone', line = ['linewatch', 'cluewick'].includes(a.id), store = !!d.store;
  const pick = { en: 'Choose <b>Install on this PC</b> and confirm.', fr: 'Choisissez <b>Installer sur ce PC</b> et validez.' };
  const unblock = { en: 'Right-click the zip, choose <b>Properties</b>, tick <b>Unblock</b> if it is there and press OK.', fr: 'Faites un clic droit sur le zip, choisissez <b>Propriétés</b>, cochez <b>Débloquer</b> si la case est là et validez.' };
  const codeZip = { en: 'On the GitHub page, press <b>Code</b>, then <b>Download ZIP</b>.', fr: 'Sur la page GitHub, cliquez sur <b>Code</b>, puis sur <b>Download ZIP</b>.' };
  const chrome = [
    { en: 'In Chrome, open <b>chrome://extensions</b> and turn on <b>Developer mode</b>.', fr: 'Dans Chrome, ouvrez <b>chrome://extensions</b> et activez le <b>mode développeur</b>.' },
    { en: 'Click <b>Load unpacked</b> and pick the extracted folder. Keep that folder, Chrome uses it.', fr: 'Cliquez sur <b>Charger l’extension non empaquetée</b> et choisissez le dossier extrait. Gardez ce dossier, Chrome l’utilise.' }
  ];
  const codeSteps = {
    linewatch: [codeZip, unblock,
      { en: 'Install <b>Node.js 20</b> or newer, which this version does not include.', fr: 'Installez <b>Node.js 20</b> ou plus récent, qui n’est pas inclus dans cette version.' },
      { en: 'Extract the zip and double-click <b>Linewatch.cmd</b>. The code is in <b>app</b>.', fr: 'Extrayez le zip et double-cliquez sur <b>Linewatch.cmd</b>. Le code est dans <b>app</b>.' }],
    cluewick: [codeZip, unblock,
      { en: 'Install <b>Node.js 20</b> or newer, which this version does not include.', fr: 'Installez <b>Node.js 20</b> ou plus récent, qui n’est pas inclus dans cette version.' },
      { en: 'Extract the zip and double-click <b>Cluewick.cmd</b>. The code is in <b>app</b>.', fr: 'Extrayez le zip et double-cliquez sur <b>Cluewick.cmd</b>. Le code est dans <b>app</b>.' }],
    edgeview: [codeZip,
      { en: 'Extract it. The code of the Android app is in <b>app</b>.', fr: 'Extrayez-le. Le code de l’appli Android est dans <b>app</b>.' },
      { en: 'Only want the app? Every version is under <b>Releases</b>.', fr: 'Vous voulez seulement l’appli ? Toutes les versions sont dans <b>Releases</b>.' }],
    listnook: [codeZip,
      { en: 'Extract it. The code of the Android app is in <b>app</b>.', fr: 'Extrayez-le. Le code de l’appli Android est dans <b>app</b>.' },
      { en: 'Only want the app? Every version is under <b>Releases</b>.', fr: 'Vous voulez seulement l’appli ? Toutes les versions sont dans <b>Releases</b>.' }],
    speakermap: [codeZip,
      { en: 'Extract it. The code of the Android app is in <b>android</b>.', fr: 'Extrayez-le. Le code de l’appli Android est dans <b>android</b>.' },
      { en: 'Only want the app? Every version is under <b>Releases</b>.', fr: 'Vous voulez seulement l’appli ? Toutes les versions sont dans <b>Releases</b>.' }],
    wisekiosk: [
      { en: 'On the GitHub page, click <b>WiseKiosk.apk</b>, then the download button.', fr: 'Sur la page GitHub, cliquez sur <b>WiseKiosk.apk</b>, puis sur le bouton de téléchargement.' },
      { en: 'Copy the file to your Android device and open it to install.', fr: 'Copiez le fichier sur votre appareil Android et ouvrez-le pour l’installer.' }],
    taskweb: [codeZip, { en: 'Extract it anywhere.', fr: 'Extrayez-le où vous voulez.' }, ...chrome],
    taskblocks: [
      { en: 'The code is in <b>src</b> and the script guide in <b>docs</b>.', fr: 'Le code est dans <b>src</b> et le guide des scripts dans <b>docs</b>.' },
      { en: 'Only want the mod? The <b>.jar</b> files are under <b>Releases</b>.', fr: 'Vous voulez seulement le mod ? Les fichiers <b>.jar</b> sont dans <b>Releases</b>.' }]
  };
  const ff = a.id === 'hindreel' ? [{ en: 'Let Hindreel download FFmpeg, the free recorder it uses.', fr: 'Laissez Hindreel télécharger FFmpeg, l’enregistreur gratuit qu’il utilise.' }]
    : twin ? [{ en: 'Follow the three steps in Twinphone: choose your Android, get the phone app, type the code.', fr: 'Suivez les trois étapes dans Twinphone : choisissez votre Android, installez l’appli du téléphone, tapez le code.' }] : [];
  const all = [
    { id: 'store', icon: 'bag', label: { en: 'Microsoft Store', fr: 'Microsoft Store' }, url: 'https://apps.microsoft.com/detail/' + d.store, out: true,
      title: { en: 'Install from the Microsoft Store', fr: 'Installer depuis le Microsoft Store' },
      intro: { en: 'The simplest way. Windows trusts it and keeps it up to date.', fr: 'Le plus simple. Windows lui fait confiance et le garde à jour.' },
      steps: [
        { en: `Open the Store page of ${n} with the button below.`, fr: `Ouvrez la page de ${n} dans le Store avec le bouton ci-dessous.` },
        { en: 'Press the install button on that page and accept if your browser asks to open the Microsoft Store.', fr: 'Appuyez sur le bouton d’installation de cette page et acceptez si votre navigateur demande à ouvrir le Microsoft Store.' },
        { en: `Open ${n} from the Start menu.`, fr: `Ouvrez ${n} depuis le menu Démarrer.` }
      ], go: { en: 'Open the Store page', fr: 'Ouvrir la page du Store' }, goIcon: 'open' },
    { id: 'setup', icon: 'download', label: { en: 'Setup file (.exe)', fr: 'Installateur (.exe)' }, url: d.setup,
      title: { en: 'Install with the setup file', fr: 'Installer avec l’installateur' },
      intro: { en: `One file to open. If you already installed ${n} from this site, it updates it and keeps your settings.`, fr: `Un seul fichier à ouvrir. Si vous avez déjà installé ${n} depuis ce site, il le met à jour et garde vos réglages.` },
      steps: [
        { en: `Download <b>${n}-Setup.exe</b> and open it. If your browser warns you about it, choose to keep it.`, fr: `Téléchargez <b>${n}-Setup.exe</b> et ouvrez-le. Si votre navigateur vous avertit, choisissez de le conserver.` },
        { en: 'If Windows says it protected your PC, press <b>More info</b>, then <b>Run anyway</b>.', fr: 'Si Windows indique qu’il a protégé votre ordinateur, cliquez sur <b>Informations complémentaires</b>, puis sur <b>Exécuter quand même</b>.' },
        pick, ...ff
      ],
      note: { en: 'Windows shows this warning because the file is not signed. If Smart App Control is on, Windows 11 blocks it completely: ' + (store ? 'use the Microsoft Store instead.' : 'use the zip file instead.'), fr: 'Windows affiche cet avertissement car le fichier n’est pas signé. Si le Contrôle intelligent des applications est activé, Windows 11 le bloque complètement : ' + (store ? 'passez par le Microsoft Store.' : 'prenez plutôt le fichier zip.') },
      go: { en: 'Download', fr: 'Télécharger' }, goIcon: 'download' },
    { id: 'zip', icon: 'zip', label: a.platform === 'chrome' ? { en: 'Zip file', fr: 'Fichier zip' } : line ? { en: 'Zip file (.cmd)', fr: 'Fichier zip (.cmd)' } : { en: 'Zip file (PowerShell)', fr: 'Fichier zip (PowerShell)' }, url: d.zip,
      title: { en: 'Install from the zip file', fr: 'Installer depuis le fichier zip' },
      intro: a.platform === 'chrome' ? { en: `${n} is a folder that Chrome loads as an extension.`, fr: `${n} est un dossier que Chrome charge comme extension.` }
        : line ? { en: 'The same app in a folder, with everything it needs included.', fr: 'La même appli dans un dossier, avec tout ce qu’il faut.' }
        : { en: 'The same app as a PowerShell script, with no program file to open.', fr: 'La même appli sous forme de script PowerShell, sans fichier programme à ouvrir.' },
      steps: a.platform === 'chrome' ? [{ en: 'Download the zip and extract it anywhere.', fr: 'Téléchargez le zip et extrayez-le où vous voulez.' }, ...chrome] : [
        { en: 'Download the zip, right-click it, choose <b>Properties</b>, tick <b>Unblock</b> if it is there and press OK.', fr: 'Téléchargez le zip, faites un clic droit dessus, choisissez <b>Propriétés</b>, cochez <b>Débloquer</b> si la case est là et validez.' },
        { en: `Extract the zip and double-click <b>${n}.cmd</b>.`, fr: `Extrayez le zip et double-cliquez sur <b>${n}.cmd</b>.` },
        pick, ...ff
      ],
      note: a.platform === 'chrome' ? null : { en: 'Without Unblock, Windows may stop the app from opening.', fr: 'Sans Débloquer, Windows peut empêcher l’appli de s’ouvrir.' },
      go: { en: 'Download', fr: 'Télécharger' }, goIcon: 'download' },
    { id: 'apk', icon: 'download', qr: twin ? 'twinphone-qr.svg' : null, label: twin ? { en: 'Phone app (.apk)', fr: 'Appli du téléphone (.apk)' } : { en: 'Android app (.apk)', fr: 'Appli Android (.apk)' }, url: d.apk,
      title: { en: 'Install on your Android device', fr: 'Installer sur votre appareil Android' },
      intro: twin ? { en: 'The part that goes on your phone. It needs Android 11 or newer.', fr: 'La partie qui va sur votre téléphone. Il faut Android 11 ou plus récent.' }
        : a.id === 'wisekiosk' ? { en: 'WiseKiosk is not on Google Play, so you install it from its file.', fr: 'WiseKiosk n’est pas sur Google Play, il s’installe donc depuis son fichier.' }
        : { en: `${n} is not on Google Play, so you install it from its file. It needs Android ${a.id === 'listnook' ? 12 : 11} or newer.`, fr: `${n} n’est pas sur Google Play, l’appli s’installe donc depuis son fichier. Il faut Android ${a.id === 'listnook' ? 12 : 11} ou plus récent.` },
      steps: [
        { en: `Open this page on your Android device and download <b>${(d.apk || '').split('/').pop()}</b>.`, fr: `Ouvrez cette page sur votre appareil Android et téléchargez <b>${(d.apk || '').split('/').pop()}</b>.` },
        { en: 'Open the file. If Android asks, allow your browser to install apps, then go back.', fr: 'Ouvrez le fichier. Si Android le demande, autorisez votre navigateur à installer des applis, puis revenez en arrière.' },
        twin ? { en: 'Press <b>Install</b>, open Twinphone on the same Wi‑Fi as your PC, choose the PC and type the code it shows.', fr: 'Touchez <b>Installer</b>, ouvrez Twinphone sur le même Wi‑Fi que votre PC, choisissez le PC et tapez le code qu’il affiche.' }
          : { en: `Press <b>Install</b>, then open ${n}.`, fr: `Touchez <b>Installer</b>, puis ouvrez ${n}.` }
      ],
      note: { en: 'Android may warn you because the app does not come from Google Play.', fr: 'Android peut afficher un avertissement car l’appli ne vient pas de Google Play.' },
      go: { en: 'Download', fr: 'Télécharger' }, goIcon: 'download' },
    { id: 'jar', icon: 'download', label: { en: 'Mod file (.jar)', fr: 'Fichier du mod (.jar)' }, url: d.jar, out: true,
      title: { en: 'Install the mod', fr: 'Installer le mod' },
      intro: { en: 'TaskBlocks runs on Minecraft Java 1.21.11 with Fabric.', fr: 'TaskBlocks fonctionne sur Minecraft Java 1.21.11 avec Fabric.' },
      steps: [
        { en: 'Install <b>Fabric Loader</b> for Minecraft 1.21.11 and put <b>Fabric API</b> in your <b>mods</b> folder.', fr: 'Installez <b>Fabric Loader</b> pour Minecraft 1.21.11 et placez <b>Fabric API</b> dans le dossier <b>mods</b>.' },
        { en: 'On the page below, download the <b>.jar</b> file under Assets.', fr: 'Sur la page ci-dessous, téléchargez le fichier <b>.jar</b> dans Assets.' },
        { en: 'Put it in the same <b>mods</b> folder and start the game.', fr: 'Placez-le dans ce même dossier <b>mods</b> et lancez le jeu.' }
      ], go: { en: 'Open the download page', fr: 'Page de téléchargement' }, goIcon: 'open' },
    { id: 'github', icon: 'github', label: K.src, url: a.source, out: true,
      title: a.id === 'wisekiosk' ? { en: 'WiseKiosk on GitHub', fr: 'WiseKiosk sur GitHub' } : { en: 'Get the code on GitHub', fr: 'Récupérer le code sur GitHub' },
      intro: a.id === 'wisekiosk' ? { en: 'The GitHub page holds the app file. You can also report a problem there.', fr: 'La page GitHub contient le fichier de l’appli. Vous pouvez aussi y signaler un problème.' } : { en: `All the code of ${n} is public. You can read it, change it or report a problem.`, fr: `Tout le code de ${n} est public. Vous pouvez le lire, le modifier ou signaler un problème.` },
      steps: codeSteps[a.id] || [
        { en: 'On the GitHub page, press <b>Code</b>, then <b>Download ZIP</b>.', fr: 'Sur la page GitHub, cliquez sur <b>Code</b>, puis sur <b>Download ZIP</b>.' },
        { en: 'Right-click the zip, choose <b>Properties</b>, tick <b>Unblock</b> if it is there and press OK.', fr: 'Faites un clic droit sur le zip, choisissez <b>Propriétés</b>, cochez <b>Débloquer</b> si la case est là et validez.' },
        { en: `Extract it and double-click <b>${n}.cmd</b>. The code is in <b>app\\src</b>.`, fr: `Extrayez-le et double-cliquez sur <b>${n}.cmd</b>. Le code est dans <b>app\\src</b>.` }
      ], go: { en: 'Open GitHub', fr: 'Ouvrir GitHub' }, goIcon: 'open' }
  ];
  return all.filter(o => o.id === 'github' || d[o.id]);
}
function dlButtons(x, a) {
  return downloads(a).map((d, i) => `<a class="btn ${i ? 'btn-ghost' : 'btn-primary'}" href="${d.url}" data-dl="dl-${d.id}" aria-haspopup="dialog">${ic(d.icon)}${x(d.label)}</a>`).join('');
}
function dlDialogs(x, a, al) {
  return downloads(a).map(d => `<dialog class="dl" id="dl-${d.id}" aria-labelledby="dl-${d.id}-t"><div class="dlin">
  <div class="dlhead"><img src="/assets/media/${a.icon}" alt="" width="44" height="44">${x(d.title, 'h2', `id="dl-${d.id}-t"`)}<button class="iconbtn" type="button" data-dlclose ${al({ en: 'Close', fr: 'Fermer' })}>${ic('close')}</button></div>
  <div class="dlbody">${x(d.intro, 'p')}${d.qr ? `<div class="dlqr"><img src="/assets/media/${d.qr}" alt="QR code" width="132" height="132">${x({ en: '<b>On your PC?</b> Scan this code with your phone to open this page there.', fr: '<b>Sur votre PC ?</b> Scannez ce code avec votre téléphone pour y ouvrir cette page.' })}</div>` : ''}<ol class="steps">${d.steps.map(s => `<li>${x(s)}</li>`).join('')}</ol>${d.note ? x(d.note, 'p', 'class="note"') : ''}</div>
  <div class="dlfoot"><a class="btn btn-primary" href="${d.url}"${d.out ? ' target="_blank" rel="noopener"' : ''}>${ic(d.goIcon)}${x(d.go)}</a></div>
</div></dialog>`).join('\n');
}
function detailBody(x, item, isGame) {
  const sec = (title, inner) => `<section>${x(title, 'h2')}${inner}</section>`;
  let out = sec(K.about, item.about.map(p => x(p, 'p')).join(''));
  if (item.features.length) out += sec(K.features, `<ul class="checks">${item.features.map(f => `<li>${ic('check')}${x(f)}</li>`).join('')}</ul>`);
  if (item.steps) out += sec(isGame ? K.how : K.start, `<ol class="steps">${item.steps.map(s => `<li>${x(s)}</li>`).join('')}</ol>`);
  if (item.switches) {
    const s = item.switches, group = (g, sub, inner) => `<li><h3>${x(g)}${sub}</h3><div>${inner}</div></li>`;
    out += sec({ en: 'Tested switches', fr: 'Switchs testés' }, `${x({ en: 'One switch of each kind was simulated and put through port reading, deployment, backup and roll back. The other models listed should use the same commands. Real hardware can still behave differently.', fr: 'Un switch de chaque type a été simulé et soumis à la lecture des ports, au déploiement, à la sauvegarde et au retour en arrière. Les autres modèles cités devraient utiliser les mêmes commandes. Du vrai matériel peut quand même se comporter autrement.' }, 'p')}<ul class="switches">${s.tested.map(g => group(g, `<small>${esc(g.sw)}</small>`, `<p>${esc(g.models.join(', '))}</p>${g.console ? x({ en: 'Terminal only, without port pictures or templates', fr: 'Terminal seul, sans image des ports ni modèles' }, 'small') : ''}`)).join('')}</ul>${x({ en: 'Rolling back a whole switch template works on Cisco, Arista, Aruba CX and Juniper. Ports can be rolled back on every brand.', fr: 'L’annulation d’un modèle de switch entier marche sur Cisco, Arista, Aruba CX et Juniper. Les ports peuvent être remis en arrière sur toutes les marques.' }, 'p')}`);
    out += sec({ en: 'Lab switches', fr: 'Switchs de test' }, `${x({ en: 'These simulated switches are included in the app, so you can practise without any hardware.', fr: 'Ces switchs simulés sont inclus dans l’appli, pour vous entraîner sans matériel.' }, 'p')}<ul class="switches">${s.lab.map(g => group(g, '', `<div class="labs">${g.models.map(m => x(m)).join('')}</div>`)).join('')}</ul>`);
  }
  if (item.controls) out += sec(K.controls, `<table class="keys"><tbody>${item.controls.map(([a, b]) => `<tr>${x(a, 'td')}${x(b, 'td')}</tr>`).join('')}</tbody></table>`);
  return out;
}

function build() {
  page({
    path: '/', nav: 'home', title: { en: 'NovaFox · Handy apps and cozy games', fr: 'NovaFox · Applis pratiques et jeux douillets' },
    desc: 'NovaFox is a small independent studio making free apps for the browser, Windows, Android and Chrome, and free games that run in your browser.',
    ld: { '@context': 'https://schema.org', '@type': 'Organization', name: 'NovaFox', url: HOST, logo: HOST + '/assets/media/nova.svg', email: 'studio.novafox@gmail.com' },
    body: x => `<div class="wrap">
  <section class="hero">
    <div>
      ${x({ en: 'Handy apps and <span>cozy games</span>, made with care.', fr: 'Des applis pratiques et des <span>jeux douillets</span>, faits avec soin.' }, 'h1')}
      ${x({ en: 'NovaFox is a small independent studio. The apps help with everyday work on Windows, Android and the web. The games run right in your browser, on phone and PC.', fr: 'NovaFox est un petit studio indépendant. Les applis aident au quotidien sur Windows, Android et le web. Les jeux tournent directement dans le navigateur, sur téléphone et PC.' }, 'p', 'class="lead"')}
      <div class="cta"><a class="btn btn-primary" href="/apps/">${ic('apps')}${x({ en: 'Browse apps', fr: 'Voir les applis' })}</a><a class="btn btn-ghost" href="/games/">${ic('games')}${x({ en: 'Play games', fr: 'Jouer aux jeux' })}</a></div>
    </div>
    <div class="mascot"><img src="/assets/media/nova.svg" alt="Nova, the NovaFox mascot" width="210" height="210"></div>
  </section>
  <section id="apps">
    <div class="shead"><div>${x({ en: 'Apps and software', fr: 'Applis et logiciels' }, 'h2')}${x({ en: 'Free tools for the browser, Windows, Android and Chrome.', fr: 'Des outils gratuits pour le navigateur, Windows, Android et Chrome.' }, 'p')}</div><a class="btn btn-ghost btn-sm" href="/apps/">${x(K.seeAll)}</a></div>
    <div class="cards compact">${shownApps.map(a => cardApp(x, a)).join('')}</div>
  </section>
  <section class="block" id="games">
    <div class="shead"><div>${x({ en: 'Games', fr: 'Jeux' }, 'h2')}${x({ en: 'Free games that run in your browser, with nothing to download.', fr: 'Des jeux gratuits qui tournent dans le navigateur, sans rien télécharger.' }, 'p')}</div><a class="btn btn-ghost btn-sm" href="/games/">${x(K.seeAll)}</a></div>
    <div class="games compact">${games.map(g => cardGame(x, g)).join('')}</div>
  </section>
  <section class="block split">
    <div class="panel">${x({ en: 'A one-person studio', fr: 'Un studio d’une personne' }, 'h3')}${x({ en: 'Every app and game here is designed, built and looked after by one developer.', fr: 'Chaque appli et chaque jeu est conçu, développé et entretenu par un seul développeur.' }, 'p')}<div class="cta"><a class="btn btn-ghost btn-sm" href="/about/">${x({ en: 'About NovaFox', fr: 'À propos de NovaFox' })}</a></div></div>
    <div class="panel">${x({ en: 'Questions or ideas?', fr: 'Une question ou une idée ?' }, 'h3')}${x({ en: 'Found a bug or want a feature? Send a message, every one is read.', fr: 'Un bug ou une envie de fonctionnalité ? Envoyez un message, chacun est lu.' }, 'p')}<div class="cta"><a class="btn btn-ghost btn-sm" href="/contact/">${x({ en: 'Contact', fr: 'Contact' })}</a></div></div>
  </section>
</div>`
  });

  const chips = [
    ['web', PLAT.web.tag], ['windows', PLAT.windows.tag], ['android', PLAT.android.tag], ['chrome', PLAT.chrome.tag], ['minecraft', PLAT.minecraft.tag]
  ].filter(([p]) => shownApps.some(a => covers(a).includes(p)));
  page({
    path: '/apps/', nav: 'apps', title: { en: 'Apps and software · NovaFox', fr: 'Applis et logiciels · NovaFox' },
    desc: 'Free NovaFox apps: Planizo for site plans, Falterline to simulate a crisis at work, Catalab to practise on a Cisco switch, Hemfold, ScreenCycle, Switchsmith and Cluewick for Windows, Twinphone for Windows and Android, Listnook, Edgeview, Speakermap and WiseKiosk for Android, TaskWeb for Chrome and TaskBlocks for Minecraft.',
    ld: { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: shownApps.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: `${HOST}/apps/${a.id}/`, name: a.name })) },
    body: (x, al) => `<div class="wrap">
  <div class="prose">${x({ en: 'Apps and software', fr: 'Applis et logiciels' }, 'h1')}${x({ en: 'Free tools that each solve one problem well. Their code is public on GitHub, and none of them send your data to NovaFox.', fr: 'Des outils gratuits qui règlent chacun bien un problème. Leur code est public sur GitHub, et aucun n’envoie vos données à NovaFox.' }, 'p', 'class="intro"')}</div>
  <div class="filters" role="group" ${al({ en: 'Filter apps', fr: 'Filtrer les applis' })}>
    <button type="button" class="chip on" data-all aria-pressed="true">${x({ en: 'All', fr: 'Toutes' })}</button>
    ${chips.map(([p, l]) => `<button type="button" class="chip" data-platform="${p}" aria-pressed="false">${x(l)}</button>`).join('')}
    <span class="sep" aria-hidden="true"></span>
    <button type="button" class="chip" data-fr aria-pressed="false">${x({ en: 'In French', fr: 'En français' })}</button>
  </div>
  <div class="cards" id="applist">${shownApps.map(a => cardApp(x, a)).join('')}</div>
  <div class="nomatch" hidden>${x({ en: 'No app matches these filters.', fr: 'Aucune appli ne correspond à ces filtres.' }, 'p')}<button type="button" class="btn btn-ghost btn-sm" data-reset>${x({ en: 'Show all apps', fr: 'Voir toutes les applis' })}</button></div>
</div>`
  });
  for (const a of shownApps) {
    if (!PLAT[a.platform] || !LANGS[a.langs]) throw new Error('bad app fields: ' + a.id);
    const same = shownApps.filter(o => o.id !== a.id && o.platform === a.platform);
    const others = [...same, ...shownApps.filter(o => o.id !== a.id && o.platform !== a.platform)].slice(0, 3);
    page({
      path: `/apps/${a.id}/`, nav: 'apps', title: { en: `${a.name} · ${a.kind.en} · NovaFox`, fr: `${a.name} · ${a.kind.fr} · NovaFox` }, image: a.shots[0],
      desc: `${a.name}: ${a.short.en}`,
      ld: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: a.name, description: a.short.en, applicationCategory: a.id === 'planizo' ? 'DesignApplication' : 'UtilitiesApplication', operatingSystem: PLAT[a.platform].os, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, url: `${HOST}/apps/${a.id}/`, image: `${HOST}/assets/media/${a.shots[0]}` },
      body: (x, al) => {
        const pr = a.downloads ? dlButtons(x, a) : `<a class="btn btn-primary" href="${a.primary.url}">${ic(a.primary.icon)}${x(a.primary.label)}</a>${a.secondary ? `<a class="btn btn-primary" href="${a.secondary.url}">${ic(a.secondary.icon)}${x(a.secondary.label)}</a>` : ''}${a.source ? `<a class="btn btn-ghost" href="${a.source}">${ic('github')}${x(K.src)}</a>` : ''}`;
        return `<div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/apps/">${x({ en: 'Apps', fr: 'Applis' })}</a>${ic('next')}<span>${esc(a.name)}</span></nav>
  <div class="dhero"><img src="/assets/media/${a.icon}" alt="" width="88" height="88"><div class="t"><h1>${esc(a.name)}</h1>${x(a.short, 'p')}${tags(x, appTags(a))}</div></div>
  ${gallery(x, a)}
  <div class="detail"><div class="body">${detailBody(x, a, false)}</div>${facts(x, appFacts(a), pr)}</div>
  <section class="block"><div class="shead">${x({ en: 'More apps', fr: 'Autres applis' }, 'h2')}<a class="btn btn-ghost btn-sm" href="/apps/">${x(K.allApps)}</a></div><div class="cards">${others.map(o => cardApp(x, o)).join('')}</div></section>
</div>${a.downloads ? '\n' + dlDialogs(x, a, al) : ''}`;
      }
    });
  }

  page({
    path: '/games/', nav: 'games', title: { en: 'Free browser games · NovaFox', fr: 'Jeux gratuits dans le navigateur · NovaFox' },
    desc: 'Free NovaFox games that run in your browser on phone and PC: the Ninefold daily games, The Hexline tower defence, the Vectorforge factory defence, the Buzzworks idle game, the Emberhelm survival action game, the Deepfox digging game and the MoonVault play money casino.',
    ld: { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: games.map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: `${HOST}/games/${g.id}/`, name: g.name })) },
    body: (x, al) => `<div class="wrap">
  <div class="prose">${x({ en: 'Games', fr: 'Jeux' }, 'h1')}${x({ en: 'Free games that run right in your browser. No download and no install: play on your phone or your PC, in English or French.', fr: 'Des jeux gratuits qui tournent directement dans le navigateur. Sans téléchargement ni installation : jouez sur téléphone ou PC, en anglais ou en français.' }, 'p', 'class="intro"')}</div>
  <section class="games" style="margin-top:32px" ${al({ en: 'Games', fr: 'Jeux' })}>${games.map(g => cardGame(x, g)).join('')}</section>
  <section class="block why">
    <div class="panel"><span class="ic">${ic('bolt')}</span>${x({ en: 'Starts in seconds', fr: 'Démarre en quelques secondes' }, 'h3')}${x({ en: 'Open the link and play. Nothing to download, nothing to install.', fr: 'Ouvrez le lien et jouez. Rien à télécharger, rien à installer.' }, 'p')}</div>
    <div class="panel"><span class="ic">${ic('save')}</span>${x({ en: 'Keeps your progress', fr: 'Garde votre progression' }, 'h3')}${x({ en: 'Your progress is saved, so you can stop any time and pick up where you left off.', fr: 'Votre progression est enregistrée : arrêtez quand vous voulez et reprenez là où vous en étiez.' }, 'p')}</div>
    <div class="panel"><span class="ic">${ic('devices')}</span>${x({ en: 'Phone and PC', fr: 'Téléphone et PC' }, 'h3')}${x({ en: 'Made for touch screens, mouse and keyboard alike.', fr: 'Pensés aussi bien pour le tactile que pour la souris et le clavier.' }, 'p')}</div>
  </section>
</div>`
  });
  for (const g of games) {
    const others = games.filter(o => o.id !== g.id);
    page({
      path: `/games/${g.id}/`, nav: 'games', title: { en: `${g.name} · ${g.kind.en} · NovaFox`, fr: `${g.name} · ${g.kind.fr} · NovaFox` }, image: g.shots[0],
      desc: `${g.name}, a free ${g.kind.en.toLowerCase()} in your browser. ${g.short.en}`,
      ld: { '@context': 'https://schema.org', '@type': 'VideoGame', name: g.name, description: g.short.en, url: `${HOST}/games/${g.id}/`, image: `${HOST}/assets/media/${g.shots[0]}`, gamePlatform: ['Web browser'], applicationCategory: 'Game', genre: g.genre.en, inLanguage: ['en', 'fr'], offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, publisher: { '@type': 'Organization', name: 'NovaFox', url: HOST } },
      body: x => `<div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/games/">${x({ en: 'Games', fr: 'Jeux' })}</a>${ic('next')}<span>${esc(g.name)}</span></nav>
  <div class="dhero"><img src="/assets/media/${g.icon}" alt="" width="88" height="88"><div class="t"><h1>${esc(g.name)}</h1>${x(g.short, 'p')}${tags(x, gameTags(g))}</div><div class="cta"><a class="btn btn-primary" href="${g.url}">${ic('play')}${x(K.play)}</a></div></div>
  ${gallery(x, g)}
  <div class="detail"><div class="body">${detailBody(x, g, true)}</div>${facts(x, gameFacts(g), `<a class="btn btn-primary" href="${g.url}">${ic('play')}${x(K.play)}</a><a class="btn btn-ghost" href="/games/">${ic('games')}${x(K.allGames)}</a>`)}</div>
  <section class="block"><div class="shead">${x({ en: 'More games', fr: 'Autres jeux' }, 'h2')}</div><div class="games">${others.map(o => cardGame(x, o)).join('')}</div></section>
</div>`
    });
  }

  page({
    path: '/about/', nav: 'about', title: { en: 'About · NovaFox', fr: 'À propos · NovaFox' },
    desc: 'NovaFox is a one-person independent studio from France making free apps and browser games in English and French.',
    body: x => `<div class="wrap"><article class="prose">
  ${x({ en: 'About NovaFox', fr: 'À propos de NovaFox' }, 'h1')}
  ${x({ en: 'NovaFox is a small independent studio run by one developer in France. It makes practical apps for everyday work and relaxing games that you can play in a browser.', fr: 'NovaFox est un petit studio indépendant tenu par un seul développeur, en France. Il crée des applis pratiques pour le quotidien et des jeux relaxants à jouer dans le navigateur.' }, 'p', 'class="intro"')}
  ${x({ en: 'What NovaFox makes', fr: 'Ce que fait NovaFox' }, 'h2')}
  ${x({ en: 'The apps started as answers to real problems met at work: drawing site plans, keeping a mouse on one screen, running a display screen, configuring network switches. Each one does a single job and tries to do it well.', fr: 'Les applis sont nées de vrais problèmes rencontrés au travail : dessiner des plans de site, garder la souris sur un écran, faire tourner un écran d’affichage, configurer des switchs réseau. Chacune fait une seule chose et essaie de bien la faire.' }, 'p')}
  ${x({ en: 'The games are made for short breaks as much as long evenings. They run in the browser on phone and PC, keep your progress, and never ask you to pay to win.', fr: 'Les jeux sont faits pour une petite pause comme pour une longue soirée. Ils tournent dans le navigateur sur téléphone et PC, gardent votre progression et ne vous demandent jamais de payer pour gagner.' }, 'p')}
  ${x({ en: 'How things are made', fr: 'Comment tout est fait' }, 'h2')}
  <ul>${[
    { en: '<b>Free to use.</b> Every app and game is free. The websites and games may show ads to cover hosting.', fr: '<b>Gratuit.</b> Chaque appli et chaque jeu est gratuit. Les sites et les jeux peuvent afficher des publicités pour payer l’hébergement.' },
    { en: '<b>Two languages.</b> Most projects work in English and French, chosen in their settings.', fr: '<b>Deux langues.</b> La plupart des projets fonctionnent en anglais et en français, au choix dans les réglages.' },
    { en: '<b>Light on your data.</b> Apps keep your files on your device. Online games only store what they need for saves and leaderboards.', fr: '<b>Sobre avec vos données.</b> Les applis gardent vos fichiers sur votre appareil. Les jeux en ligne ne stockent que le nécessaire pour les sauvegardes et les classements.' },
    { en: '<b>Open source.</b> The code of every app is public on GitHub.', fr: '<b>Open source.</b> Le code de chaque appli est public sur GitHub.' }
  ].map(i => x(i, 'li')).join('')}</ul>
  ${x({ en: 'Meet Nova', fr: 'Voici Nova' }, 'h2')}
  ${x({ en: 'Nova is the fox you see around the site. She shows up on loading screens and when something goes wrong, but each app and game has its own name and icon.', fr: 'Nova est le renard que vous voyez sur le site. Elle apparaît sur les écrans de chargement et quand quelque chose se passe mal, mais chaque appli et chaque jeu a son propre nom et son icône.' }, 'p')}
  ${x({ en: 'Get in touch', fr: 'Prendre contact' }, 'h2')}
  <p>${x({ en: 'Questions, ideas and bug reports are always welcome on the', fr: 'Questions, idées et signalements de bugs sont toujours les bienvenus sur la' })} <a href="/contact/">${x({ en: 'contact page', fr: 'page contact' })}</a>.</p>
</article></div>`
  });

  page({
    path: '/contact/', nav: 'contact', title: { en: 'Contact · NovaFox', fr: 'Contact · NovaFox' },
    desc: 'Contact NovaFox by email for questions, bug reports, feature ideas or data requests.',
    body: x => `<div class="wrap">
  <div class="prose">${x({ en: 'Contact', fr: 'Contact' }, 'h1')}${x({ en: 'NovaFox is run by Luka LAURENT. A question, an idea or a bug to report? Email is the best way to get in touch.', fr: 'NovaFox est tenu par Luka LAURENT. Une question, une idée ou un bug à signaler ? L’e-mail est le meilleur moyen de prendre contact.' }, 'p', 'class="intro"')}</div>
  <div class="socials block" style="margin-top:32px">
    <a class="social" href="mailto:studio.novafox@gmail.com"><span class="si">${ic('mail')}</span><span><b>Email</b><small>studio.novafox@gmail.com</small></span></a>
    <a class="social" href="https://github.com/LukaLaurent" rel="noopener"><span class="si">${ic('github')}</span><span><b>GitHub</b><small>LukaLaurent</small></span></a>
    <a class="social" href="https://www.linkedin.com/in/lukalaurent" rel="noopener"><span class="si">${ic('linkedin')}</span><span><b>LinkedIn</b><small>lukalaurent</small></span></a>
    <a class="social" href="https://www.instagram.com/luka.lrnt53/" rel="noopener"><span class="si">${ic('instagram')}</span><span><b>Instagram</b><small>@luka.lrnt53</small></span></a>
  </div>
  <div class="prose">
    ${x({ en: 'Reporting a bug', fr: 'Signaler un bug' }, 'h2')}
    ${x({ en: 'A few details help a lot:', fr: 'Quelques détails aident beaucoup :' }, 'p')}
    <ul>${[
      { en: 'The app or game, and its version number from the About or Settings screen.', fr: 'L’appli ou le jeu, et son numéro de version dans l’écran À propos ou Réglages.' },
      { en: 'Your device and browser, for example Android phone with Chrome or Windows 11 with Edge.', fr: 'Votre appareil et navigateur, par exemple téléphone Android avec Chrome ou Windows 11 avec Edge.' },
      { en: 'What you did, what you expected and what happened instead. A screenshot is welcome.', fr: 'Ce que vous avez fait, ce que vous attendiez et ce qui s’est passé. Une capture d’écran est la bienvenue.' }
    ].map(i => x(i, 'li')).join('')}</ul>
    ${x({ en: 'Your data', fr: 'Vos données' }, 'h2')}
    <p>${x({ en: 'To see, correct or delete the data linked to your account in an online game, write from the email address you signed in with. More details are in the', fr: 'Pour consulter, corriger ou supprimer les données liées à votre compte dans un jeu en ligne, écrivez depuis l’adresse e-mail utilisée pour vous connecter. Plus de détails dans la' })} <a href="/privacy/">${x({ en: 'privacy policy', fr: 'politique de confidentialité' })}</a>.</p>
  </div>
</div>`
  });

  page({
    path: '/privacy/', nav: '', title: { en: 'Privacy policy · NovaFox', fr: 'Politique de confidentialité · NovaFox' },
    desc: 'How NovaFox websites, games and apps handle your data, cookies and advertising, and how to exercise your rights.',
    body: x => privacyBody(x)
  });

  page({ path: '/404', noindex: true, noAds: true, nav: '', title: { en: 'Page not found · NovaFox', fr: 'Page introuvable · NovaFox' }, desc: 'This page does not exist.', body: x => notFound(x, '/') });
}

function privacyBody(x) {
  const h = o => x(o, 'h2');
  const p = o => x(o, 'p');
  const li = arr => `<ul>${arr.map(i => x(i, 'li')).join('')}</ul>`;
  return `<div class="wrap"><article class="prose">
  ${x({ en: 'Privacy policy', fr: 'Politique de confidentialité' }, 'h1')}
  ${x({ en: 'Last updated: ' + UPDATED.en, fr: 'Dernière mise à jour : ' + UPDATED.fr }, 'p', 'class="upd"')}
  ${x({ en: 'This policy explains what data is used when you visit novafox.fr or one of its subdomains, play a NovaFox game or use a NovaFox app, and what choices you have.', fr: 'Cette politique explique quelles données sont utilisées quand vous visitez novafox.fr ou l’un de ses sous-domaines, jouez à un jeu NovaFox ou utilisez une appli NovaFox, et quels choix vous avez.' }, 'p', 'class="intro"')}
  ${h({ en: 'Who is responsible', fr: 'Responsable' })}
  ${p({ en: 'NovaFox is an independent studio based in France. For any question about your data, write to <a href="mailto:studio.novafox@gmail.com">studio.novafox@gmail.com</a>.', fr: 'NovaFox est un studio indépendant basé en France. Pour toute question sur vos données, écrivez à <a href="mailto:studio.novafox@gmail.com">studio.novafox@gmail.com</a>.' })}
  ${h({ en: 'Visiting the websites', fr: 'Visite des sites' })}
  ${p({ en: 'The websites do not ask you to create an account. They remember two settings in your browser so the pages look the way you chose:', fr: 'Les sites ne demandent pas de créer un compte. Ils retiennent deux réglages dans votre navigateur pour afficher les pages comme vous l’avez choisi :' })}
  ${li([
    { en: '<b>nf_lang</b>: your language, English or French.', fr: '<b>nf_lang</b> : votre langue, anglais ou français.' },
    { en: '<b>nf_theme</b>: light or dark theme, when you pick one.', fr: '<b>nf_theme</b> : thème clair ou sombre, si vous en choisissez un.' }
  ])}
  ${p({ en: 'These are stored as a cookie shared by novafox.fr and its subdomains, and in local storage, for up to one year. They are never sent to anyone else. Fonts and images are served from our own domain.', fr: 'Ils sont enregistrés dans un cookie partagé par novafox.fr et ses sous-domaines, et dans le stockage local, pendant un an au plus. Ils ne sont jamais transmis à personne. Les polices et images sont servies depuis notre propre domaine.' })}
  ${p({ en: 'The websites are hosted by GitHub Pages (GitHub, Inc.). Like any web host, GitHub may record technical data such as your IP address to deliver pages and keep the service secure. See the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">GitHub privacy statement</a>.', fr: 'Les sites sont hébergés par GitHub Pages (GitHub, Inc.). Comme tout hébergeur, GitHub peut enregistrer des données techniques comme votre adresse IP pour servir les pages et sécuriser le service. Voir la <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">déclaration de confidentialité de GitHub</a>.' })}
  ${h({ en: 'Advertising and cookies', fr: 'Publicité et cookies' })}
  ${p({ en: 'The websites and some games use Google AdSense to show ads, which pays for hosting and lets everything stay free. Google and its partners may use cookies or similar technologies to show ads, limit how often you see them, measure their performance and, if you agree, show ads based on your visits to this and other websites.', fr: 'Les sites et certains jeux utilisent Google AdSense pour afficher des publicités, ce qui paie l’hébergement et permet que tout reste gratuit. Google et ses partenaires peuvent utiliser des cookies ou technologies similaires pour afficher des annonces, limiter leur répétition, mesurer leurs performances et, si vous l’acceptez, afficher des annonces selon vos visites sur ce site et d’autres.' })}
  ${p({ en: 'If you are in the European Economic Area, the United Kingdom or Switzerland, a consent message asks for your choice before any personalised ads are shown. You can change that choice at any time with the <b>Cookie settings</b> link at the bottom of every page. Without consent, Google may still show non-personalised ads, which use limited data such as your general location.', fr: 'Si vous êtes dans l’Espace économique européen, au Royaume-Uni ou en Suisse, un message de consentement vous demande votre choix avant toute publicité personnalisée. Vous pouvez changer ce choix à tout moment avec le lien <b>Réglages des cookies</b> en bas de chaque page. Sans consentement, Google peut tout de même afficher des annonces non personnalisées, qui utilisent des données limitées comme votre localisation approximative.' })}
  ${li([
    { en: 'How Google uses data from sites that show its ads: <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">policies.google.com/technologies/partner-sites</a>', fr: 'Comment Google utilise les données des sites qui affichent ses annonces : <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">policies.google.com/technologies/partner-sites</a>' },
    { en: 'Manage or turn off personalised ads from Google: <a href="https://myadcenter.google.com" rel="noopener">myadcenter.google.com</a>', fr: 'Gérer ou désactiver les annonces personnalisées de Google : <a href="https://myadcenter.google.com" rel="noopener">myadcenter.google.com</a>' },
    { en: 'Opt out of personalised ads from many other companies: <a href="https://www.youronlinechoices.eu" rel="noopener">youronlinechoices.eu</a>', fr: 'Refuser les annonces personnalisées de nombreuses autres sociétés : <a href="https://www.youronlinechoices.eu" rel="noopener">youronlinechoices.eu</a>' }
  ])}
  ${h({ en: 'Games', fr: 'Jeux' })}
  ${p({ en: 'Ninefold, Buzzworks, Emberhelm and Deepfox save your progress in your browser storage, on your device. Clearing your browser data removes that local progress.', fr: 'Ninefold, Buzzworks, Emberhelm et Deepfox enregistrent votre progression dans le stockage du navigateur, sur votre appareil. Effacer les données du navigateur supprime cette progression locale.' })}
  ${li([
    { en: '<b>The Hexline</b> uses a Google sign-in to keep your progress on our server, run leaderboards and events, and check ranked runs. It stores your account id, the display name you choose, your progress, scores and any messages you post in the game. It does not store your email address in its game tables. The server runs on Supabase, hosted in the European Union.', fr: '<b>The Hexline</b> utilise une connexion Google pour garder votre progression sur notre serveur, gérer classements et événements, et vérifier les parties classées. Il enregistre l’identifiant de votre compte, le nom que vous choisissez, votre progression, vos scores et les messages que vous publiez dans le jeu. Il n’enregistre pas votre adresse e-mail dans ses tables de jeu. Le serveur tourne sur Supabase, hébergé dans l’Union européenne.' },
    { en: '<b>Vectorforge</b> uses a Google sign-in to keep your grid on our own server and run its weekly leaderboard. It stores your Google account id and first name, the display name you choose for the leaderboard and your progress. It does not store your email address. <b>Settings, Delete account</b> in the game removes all of it at once.', fr: '<b>Vectorforge</b> utilise une connexion Google pour garder votre grille sur notre propre serveur et gérer son classement hebdomadaire. Il enregistre l’identifiant et le prénom de votre compte Google, le nom que vous choisissez pour le classement et votre progression. Il n’enregistre pas votre adresse e-mail. <b>Réglages, Supprimer le compte</b> dans le jeu efface tout d’un coup.' },
    { en: '<b>Buzzworks</b> works without an account. If you choose to sign in with Google, your save, display name and league scores are stored with Google Firebase so you can play on several devices and join weekly leagues.', fr: '<b>Buzzworks</b> fonctionne sans compte. Si vous choisissez de vous connecter avec Google, votre sauvegarde, votre nom et vos scores de ligue sont enregistrés chez Google Firebase pour jouer sur plusieurs appareils et participer aux ligues de la semaine.' },
    { en: '<b>Ninefold</b>, <b>Emberhelm</b> and <b>Deepfox</b> have no account and keep everything on your device.', fr: '<b>Ninefold</b>, <b>Emberhelm</b> et <b>Deepfox</b> n’ont pas de compte et gardent tout sur votre appareil.' }
  ])}
  ${p({ en: 'Display names and scores appear publicly on leaderboards. Online game data is kept while your account is in use and deleted when you ask for it.', fr: 'Les noms et scores apparaissent publiquement dans les classements. Les données des jeux en ligne sont conservées tant que votre compte est utilisé et supprimées sur demande.' })}
  ${h({ en: 'Apps', fr: 'Applis' })}
  ${p({ en: 'Planizo runs in your browser and saves plans as files on your device. Catalab runs in your browser and keeps its config there. Falterline runs in your browser and keeps your lists and reports there. Hemfold, ScreenCycle, Switchsmith, Listnook, Edgeview, WiseKiosk and TaskWeb run on your own device. None of them send your files or settings to NovaFox.', fr: 'Planizo tourne dans votre navigateur et enregistre les plans en fichiers sur votre appareil. Catalab tourne dans votre navigateur et y garde sa config. Falterline tourne dans votre navigateur et y garde vos listes et rapports. Hemfold, ScreenCycle, Switchsmith, Listnook, Edgeview, WiseKiosk et TaskWeb tournent sur votre propre appareil. Aucune ne transmet vos fichiers ou réglages à NovaFox.' })}
  ${p({ en: '<b>Framepeg</b> runs on our own server and needs no account to watch. It keeps your language and theme in your browser, and a sign-in cookie for admins only. Pictures and videos of YouTube clips come straight from YouTube, so Google receives technical data such as your IP address when they load.', fr: '<b>Framepeg</b> tourne sur notre propre serveur et ne demande aucun compte pour regarder. Il garde votre langue et votre thème dans votre navigateur, et un cookie de connexion pour les admins uniquement. Les images et vidéos des clips YouTube viennent directement de YouTube, donc Google reçoit des données techniques comme votre adresse IP quand elles se chargent.' })}
  ${p({ en: '<b>Speakermap</b> uses your microphone only while you record a message. Recordings are sent only to the speakers you choose. Its settings stay on your phone, and nothing is sent to NovaFox.', fr: '<b>Speakermap</b> utilise votre micro uniquement pendant que vous enregistrez un message. Les enregistrements sont envoyés seulement aux haut-parleurs choisis. Ses réglages restent sur votre téléphone et rien n’est envoyé à NovaFox.' })}
  ${p({ en: '<b>Hindreel</b> records your screen, PC sound and, if you turn it on, your microphone. The last seconds are kept only in memory on your PC and are written to disk only when you press a shortcut, into the folder you choose. Nothing is sent to NovaFox or anyone else. The version from GitHub downloads FFmpeg from gyan.dev on first start; the Microsoft Store version already includes it and makes no network requests.', fr: '<b>Hindreel</b> enregistre votre écran, le son du PC et, si vous l’activez, votre micro. Les dernières secondes restent uniquement en mémoire sur votre PC et ne sont écrites sur le disque que quand vous appuyez sur un raccourci, dans le dossier que vous choisissez. Rien n’est envoyé à NovaFox ni à personne d’autre. La version GitHub télécharge FFmpeg depuis gyan.dev au premier lancement ; la version Microsoft Store l’inclut déjà et ne fait aucune requête réseau.' })}
  ${p({ en: '<b>Tapwright</b> notices your key presses and mouse buttons on your PC, only to start the shortcuts you set up, and records them only after you press Record. What you type is never saved otherwise. Your shortcuts stay in a file on your PC and nothing is sent to NovaFox or anyone else.', fr: '<b>Tapwright</b> repère les touches et boutons de souris sur votre PC, uniquement pour lancer les raccourcis que vous avez créés, et ne les enregistre qu’après un appui sur Capturer. Ce que vous tapez n’est jamais gardé autrement. Vos raccourcis restent dans un fichier sur votre PC et rien n’est envoyé à NovaFox ni à personne d’autre.' })}
  ${p({ en: '<b>Twinphone</b> runs a virtual Android on your PC and shows it on your phone. Picture, sound, touches, typed text and copied text go directly between your phone and your PC over your own network, and nothing is sent to NovaFox. Android and its emulator are downloaded from Google (dl.google.com) after you accept the Google license, so Google receives technical data such as your IP address. What you do inside the virtual phone, for example in the Play Store, follows the policies of Google and of the apps you use.', fr: '<b>Twinphone</b> fait tourner un Android virtuel sur votre PC et l’affiche sur votre téléphone. L’image, le son, les gestes, le texte tapé et le texte copié passent directement entre votre téléphone et votre PC sur votre propre réseau, et rien n’est envoyé à NovaFox. Android et son émulateur sont téléchargés chez Google (dl.google.com) une fois la licence de Google acceptée : Google reçoit donc des données techniques comme votre adresse IP. Ce que vous faites dans le téléphone virtuel, par exemple dans le Play Store, suit les règles de Google et des applis utilisées.' })}
  ${p({ en: '<b>Linewatch</b> watches your connection on your PC. To measure it, it sends small pings to your router and to public DNS servers (Google 8.8.8.8, Quad9 9.9.9.9 and Cloudflare 1.1.1.1 by default, you can change them) and looks up a few web addresses. After a cut it can ask ipify (api.ipify.org) for your public IP address, to see if it changed; turn this off in Settings, Check the public IP. Its history, incidents and reports stay on your PC and are never sent to NovaFox.', fr: '<b>Linewatch</b> surveille votre connexion sur votre PC. Pour la mesurer, il envoie de petits pings à votre box et à des serveurs DNS publics (Google 8.8.8.8, Quad9 9.9.9.9 et Cloudflare 1.1.1.1 par défaut, modifiables) et résout quelques adresses web. Après une coupure, il peut demander votre adresse IP publique à ipify (api.ipify.org) pour voir si elle a changé ; désactivez-le dans Réglages, Vérifier l’IP publique. Son historique, ses incidents et ses rapports restent sur votre PC et ne sont jamais envoyés à NovaFox.' })}
  ${p({ en: '<b>Cluewick</b> runs on your PC. What you search is sent to the public sites and services that can answer it, so they receive the search and technical data such as your IP address. Searches are not saved unless you add them to an investigation, which stays on your PC. Your keys are stored encrypted on your PC, and nothing is sent to NovaFox.', fr: '<b>Cluewick</b> tourne sur votre PC. Ce que vous cherchez est envoyé aux sites et services publics capables d’y répondre : ils reçoivent donc la recherche et des données techniques comme votre adresse IP. Les recherches ne sont pas enregistrées, sauf si vous les ajoutez à une enquête, qui reste sur votre PC. Vos clés sont enregistrées chiffrées sur votre PC et rien n’est envoyé à NovaFox.' })}
  ${h({ en: 'Children', fr: 'Enfants' })}
  ${p({ en: 'The games are made for a general audience. If you are under 15, please ask a parent before signing in to an online game.', fr: 'Les jeux s’adressent à tous les publics. Si vous avez moins de 15 ans, demandez à un parent avant de vous connecter à un jeu en ligne.' })}
  ${h({ en: 'Your rights', fr: 'Vos droits' })}
  ${p({ en: 'Under the GDPR you can ask to access, correct, export or delete your data, and object to or limit its use. Write to <a href="mailto:studio.novafox@gmail.com">studio.novafox@gmail.com</a> from the email address linked to your account. You can also file a complaint with the CNIL, the French data protection authority, at <a href="https://www.cnil.fr" rel="noopener">cnil.fr</a>.', fr: 'Selon le RGPD, vous pouvez demander l’accès, la rectification, l’export ou la suppression de vos données, et vous opposer à leur utilisation ou la limiter. Écrivez à <a href="mailto:studio.novafox@gmail.com">studio.novafox@gmail.com</a> depuis l’adresse liée à votre compte. Vous pouvez aussi déposer une réclamation auprès de la CNIL sur <a href="https://www.cnil.fr" rel="noopener">cnil.fr</a>.' })}
  ${h({ en: 'Changes', fr: 'Modifications' })}
  ${p({ en: 'This policy may change when a project changes. The date at the top always shows the latest version.', fr: 'Cette politique peut évoluer quand un projet change. La date en haut indique toujours la dernière version.' })}
</article></div>`;
}

function notFound(x, home) {
  return `<div class="wrap"><div class="empty"><img src="/assets/media/nova.svg" alt="" width="150" height="150">${x({ en: 'This page is not here', fr: 'Cette page n’existe pas' }, 'h1')}${x({ en: 'Nova looked everywhere. The link may be old or mistyped.', fr: 'Nova a cherché partout. Le lien est peut-être ancien ou mal écrit.' }, 'p')}<div class="cta"><a class="btn btn-primary" href="${home}">${ic('home')}${x({ en: 'Back to home', fr: 'Retour à l’accueil' })}</a></div></div></div>`;
}


function redirects() {
  clean(PLAY);
  const stub = to => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>NovaFox games</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${to}">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)});</script>
</head>
<body><p>The games moved to <a href="${to}">${to}</a>.</p></body>
</html>
`;
  write('index.html', stub(`${HOST}/games/`), PLAY);
  for (const g of games) write(path.join(g.id, 'index.html'), stub(`${HOST}/games/${g.id}/`), PLAY);
  for (const p of ['about', 'contact', 'privacy', 'apps']) write(path.join(p, 'index.html'), stub(`${HOST}/${p}/`), PLAY);
  write('404.html', stub(`${HOST}/games/`), PLAY);
  write('robots.txt', 'User-agent: *\nAllow: /\n', PLAY);
  write('.nojekyll', '', PLAY);
  write('CNAME', 'play.novafox.fr\n', PLAY);
  for (const a of apps) for (const old of a.formerly || []) {
    const to = `/apps/${a.id}/`;
    write(path.join('apps', old, 'index.html'), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${a.name}</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${HOST}${to}">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)});</script>
</head>
<body><p>${old} is now <a href="${to}">${a.name}</a>.</p></body>
</html>
`);
  }
}

clean(OUT);
build();
redirects();
const media = new Set(['nova.svg', 'twinphone-qr.svg', ...shownApps.flatMap(a => [a.icon, ...a.shots]), ...games.flatMap(g => [g.icon, g.id + '-art.svg', ...g.shots, ...(g.video ? [g.video, g.id + '-poster.jpg'] : [])])]);
for (const m of media) if (!fs.existsSync(path.join(SRC, 'media', m))) throw new Error('missing media ' + m);
copy('fonts', 'assets/fonts');
fs.copyFileSync(path.join(SRC, 'style.css'), path.join(OUT, 'assets/style.css'));
fs.copyFileSync(path.join(SRC, 'site.js'), path.join(OUT, 'assets/site.js'));
copy('media', 'assets/media', f => media.has(f));
fs.copyFileSync(path.join(SRC, 'ads.txt'), path.join(OUT, 'ads.txt'));
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${HOST}/sitemap.xml\n`);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${SITEMAP.map(u => `  <url><loc>${u}</loc><lastmod>2026-12-05</lastmod></url>`).join('\n')}\n</urlset>\n`);
write('.nojekyll', '');
const need = new Set();
const walk = d => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (f === '.git') continue; if (fs.statSync(p).isDirectory()) walk(p); else if (f.endsWith('.html')) for (const m of fs.readFileSync(p, 'utf8').matchAll(/(?:src|href|poster)="(\/[^"?#]*)/g)) need.add(m[1]); } };
walk(OUT);
for (const a of need) {
  const f = path.join(OUT, a);
  if (!fs.existsSync(f) || (fs.statSync(f).isDirectory() && !fs.existsSync(path.join(f, 'index.html')))) throw new Error('missing ' + a);
}
console.log('built', SITEMAP.length, 'pages,', media.size, 'media files');

