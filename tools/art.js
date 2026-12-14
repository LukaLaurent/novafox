const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '..', 'src', 'media');
const W = 1600, H = 900;
const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const f = n => Math.round(n * 10) / 10;
const hex = (cx, cy, r, rot = -90) => Array.from({ length: 6 }, (_, i) => { const a = (rot + i * 60) * Math.PI / 180; return `${f(cx + r * Math.cos(a))},${f(cy + r * Math.sin(a))}`; }).join(' ');
const star = (cx, cy, r, k = .45, n = 5) => Array.from({ length: n * 2 }, (_, i) => { const a = (-90 + i * 180 / n) * Math.PI / 180, q = i % 2 ? r * k : r; return `${f(cx + q * Math.cos(a))},${f(cy + q * Math.sin(a))}`; }).join(' ');
const glow = (id, sd) => `<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${sd}" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
const blur = (id, sd) => `<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${sd}"/></filter>`;
const lin = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</linearGradient>`;
const rad = (id, stops, cx = '50%', cy = '50%', r = '50%', extra = '') => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"${extra}>${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</radialGradient>`;
const svg = (defs, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>${defs}</defs>${body}</svg>`;
const sky = (r, n, y1, col = '#fff') => Array.from({ length: n }, () => `<circle cx="${f(r() * W)}" cy="${f(r() * y1)}" r="${f(.8 + r() * 2.2)}" fill="${col}" opacity="${f(.25 + r() * .7)}"/>`).join('');

function ninefold() {
  const r = rng(9);
  const cols = ['#FFC23D', '#4CC38A', '#62AEFF', '#F58FC0', '#FF7565', '#A98BFF', '#35CBC8', '#FF9F56', '#C6DB4E'];
  const dark = c => { const n = parseInt(c.slice(1), 16), k = .62; return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(v * k).toString(16).padStart(2, '0')).join(''); };
  const S = 150, G = 22, T = 3 * S + 2 * G, cx = 800, cy = 430, sq = .56, th = 34;
  const iso = (x, y) => { const a = Math.PI / 4, u = x - T / 2, v = y - T / 2; return [cx + (u * Math.cos(a) - v * Math.sin(a)), cy + (u * Math.sin(a) + v * Math.cos(a)) * sq]; };
  const poly = (x, y, w, h, dy = 0) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(([a, b]) => { const p = iso(a, b); return `${f(p[0])},${f(p[1] + dy)}`; }).join(' ');
  const glyph = [
    c => `<text x="0" y="22" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="64" fill="#fff">W</text>`,
    c => `<path d="M-6 26 V-34 L30 -20 L-6 -8" fill="#fff" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><ellipse cx="-6" cy="28" rx="26" ry="8" fill="#fff" opacity=".6"/>`,
    c => `<polygon points="${star(0, 0, 36)}" fill="#fff"/>`,
    c => `<rect x="-24" y="-30" width="48" height="60" rx="18" fill="#fff"/><rect x="-10" y="-44" width="20" height="12" rx="4" fill="#fff"/><rect x="-14" y="-12" width="28" height="26" rx="10" fill="${c}"/>`,
    c => `<circle r="30" fill="none" stroke="#fff" stroke-width="9"/><path d="M0 -16 V0 L12 10" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none"/>`,
    c => `<rect x="-34" y="10" width="68" height="18" rx="6" fill="#fff"/><rect x="-24" y="-10" width="52" height="18" rx="6" fill="#fff" opacity=".85"/><rect x="-30" y="-30" width="44" height="18" rx="6" fill="#fff" opacity=".7"/>`,
    c => `<path d="M-30 20 Q-30 -26 0 -26 Q30 -26 30 0 Q30 20 6 20 Q-4 20 -4 8" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`,
    c => `<text x="0" y="20" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="54" fill="#fff">?</text><circle cx="-30" cy="-26" r="7" fill="#fff"/><circle cx="30" cy="-26" r="7" fill="#fff"/>`,
    c => `<path d="M-30 -30 h18 v18 h-18z M-6 -30 h18 v18 h-18z M18 -30 h18 v18 h-18z M-30 -6 h18 v18 h-18z M-6 -6 h18 v18 h-18z M-30 18 h18 v18 h-18z" fill="#fff"/>`
  ];
  let sides = '', tops = '', icons = '';
  for (let i = 0; i < 9; i++) {
    const gx = (i % 3) * (S + G), gy = Math.floor(i / 3) * (S + G), c = cols[i];
    const lift = i === 4 ? -26 : 0;
    const a = iso(gx, gy + S), b = iso(gx + S, gy + S), d = iso(gx + S, gy);
    sides += `<polygon points="${f(a[0])},${f(a[1] + lift)} ${f(b[0])},${f(b[1] + lift)} ${f(b[0])},${f(b[1] + th + lift)} ${f(a[0])},${f(a[1] + th + lift)}" fill="${dark(c)}"/><polygon points="${f(b[0])},${f(b[1] + lift)} ${f(d[0])},${f(d[1] + lift)} ${f(d[0])},${f(d[1] + th + lift)} ${f(b[0])},${f(b[1] + th + lift)}" fill="${dark(dark(c))}"/>`;
    tops += `<polygon points="${poly(gx, gy, S, S, lift)}" fill="${c}"/><polygon points="${poly(gx + 12, gy + 12, S - 24, 26, lift)}" fill="#fff" opacity=".22"/>`;
    const p = iso(gx + S / 2, gy + S / 2);
    icons += `<g transform="translate(${f(p[0])} ${f(p[1] - 14 + lift)}) scale(.95)" filter="url(#sh)">${glyph[i](c)}</g>`;
  }
  const base = [iso(-28, -28), iso(T + 28, -28), iso(T + 28, T + 28), iso(-28, T + 28)];
  const bp = base.map(p => `${f(p[0])},${f(p[1])}`).join(' ');
  const bs = `${f(base[3][0])},${f(base[3][1])} ${f(base[2][0])},${f(base[2][1])} ${f(base[2][0])},${f(base[2][1] + 46)} ${f(base[3][0])},${f(base[3][1] + 46)}`;
  const bs2 = `${f(base[2][0])},${f(base[2][1])} ${f(base[1][0])},${f(base[1][1])} ${f(base[1][0])},${f(base[1][1] + 46)} ${f(base[2][0])},${f(base[2][1] + 46)}`;
  let conf = '';
  for (let i = 0; i < 70; i++) {
    const x = r() * W, y = r() * H, c = cols[Math.floor(r() * 9)], s = 6 + r() * 14;
    if (Math.abs(x - cx) < 470 && Math.abs(y - cy) < 290) continue;
    conf += r() < .5 ? `<rect x="${f(x)}" y="${f(y)}" width="${f(s)}" height="${f(s * .5)}" rx="2" fill="${c}" opacity="${f(.45 + r() * .5)}" transform="rotate(${f(r() * 180)} ${f(x)} ${f(y)})"/>` : `<circle cx="${f(x)}" cy="${f(y)}" r="${f(s / 2.4)}" fill="${c}" opacity="${f(.4 + r() * .5)}"/>`;
  }
  const big = [[230, 210, 70, -12], [1370, 190, 60, 14], [1430, 640, 44, 8], [170, 650, 40, -10]].map(([x, y, s, a]) => `<g transform="rotate(${a} ${x} ${y})"><polygon points="${star(x, y + 8, s, .48)}" fill="#C78A12"/><polygon points="${star(x, y, s, .48)}" fill="#FFD35A"/><polygon points="${star(x - s * .12, y - s * .1, s * .45, .48)}" fill="#FFF1B8" opacity=".55"/></g>`).join('');
  const defs = rad('bg', [[0, '#34385A'], [.55, '#1F2133'], [1, '#121320']], '50%', '45%', '75%') + rad('pool', [[0, '#000', .55], [1, '#000', 0]]) +
    `<filter id="sh" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#000" flood-opacity=".35"/></filter>` + blur('bl', 30);
  return svg(defs, `<rect width="${W}" height="${H}" fill="url(#bg)"/>${conf}<ellipse cx="${cx}" cy="${cy + 250}" rx="560" ry="120" fill="url(#pool)"/><polygon points="${bs}" fill="#20223A"/><polygon points="${bs2}" fill="#181A2C"/><polygon points="${bp}" fill="#2C2F4A" stroke="#41456A" stroke-width="4"/>${sides}${tops}${icons}${big}`);
}

function hexline() {
  const r = rng(21);
  let grid = '';
  const R = 50, dx = Math.sqrt(3) * R, dy = 1.5 * R;
  for (let row = -1; row * dy < H + R; row++) for (let col = -1; col * dx < W + dx; col++) {
    const x = col * dx + (row % 2 ? dx / 2 : 0), y = row * dy;
    grid += `<polygon points="${hex(x, y, R - 3)}" fill="${r() < .06 ? '#13204a' : 'none'}" stroke="#1a2850" stroke-width="2"/>`;
  }
  const P = [[-60, 200], [380, 200], [380, 480], [820, 480], [820, 710], [1180, 710], [1180, 560], [1440, 560]];
  const lens = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1]));
  const at = d => { for (let i = 0; i < lens.length; i++) { if (d <= lens[i]) { const t = d / lens[i]; return [P[i][0] + (P[i + 1][0] - P[i][0]) * t, P[i][1] + (P[i + 1][1] - P[i][1]) * t]; } d -= lens[i]; } return P[P.length - 1]; };
  const road = P.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
  const foes = [[130, 'sq', '#FFB648', 26], [260, 'tri', '#7CF29A', 24], [520, 'sq', '#FFB648', 26], [640, 'cir', '#FF4FA3', 20], [760, 'tri', '#7CF29A', 24], [1000, 'boss', '#B98BFF', 62], [1230, 'cir', '#FF4FA3', 20], [1330, 'sq', '#FFB648', 26], [1560, 'tri', '#7CF29A', 24]];
  const pos = foes.map(e => at(e[0]));
  const shape = (t, c, s) => t === 'sq' ? `<rect x="${-s}" y="${-s}" width="${2 * s}" height="${2 * s}" rx="6" transform="rotate(45)" fill="#0a0f1d" stroke="${c}" stroke-width="6"/><rect x="${-s * .4}" y="${-s * .4}" width="${s * .8}" height="${s * .8}" transform="rotate(45)" fill="${c}"/>`
    : t === 'tri' ? `<polygon points="0,${-s * 1.2} ${s * 1.1},${s * .8} ${-s * 1.1},${s * .8}" fill="#0a0f1d" stroke="${c}" stroke-width="6" stroke-linejoin="round"/><circle r="${s * .3}" cy="${s * .1}" fill="${c}"/>`
      : t === 'cir' ? `<circle r="${s}" fill="#0a0f1d" stroke="${c}" stroke-width="6"/><circle r="${s * .45}" fill="${c}"/>`
        : `<polygon points="${star(0, 0, s, .62, 8)}" fill="#0a0f1d" stroke="${c}" stroke-width="7" stroke-linejoin="round"/><polygon points="${hex(0, 0, s * .45)}" fill="${c}"/><circle r="${s * .18}" fill="#fff"/>`;
  const enemies = foes.map((e, i) => { const [x, y] = pos[i], hp = e[1] === 'boss' ? 130 : 46; return `<g transform="translate(${f(x)} ${f(y)})" filter="url(#g6)">${shape(e[1], e[2], e[3])}</g><rect x="${f(x - hp / 2)}" y="${f(y - e[3] - 30)}" width="${hp}" height="8" rx="4" fill="#24304f"/><rect x="${f(x - hp / 2)}" y="${f(y - e[3] - 30)}" width="${f(hp * (.35 + r() * .6))}" height="8" rx="4" fill="${e[2]}"/>`; }).join('');
  const towers = [[240, 320, 1, '#35E0FF'], [520, 360, 2, '#A78BFF'], [620, 600, 4, '#35E0FF'], [960, 600, 5, '#FF4FA3'], [1060, 830, 5, '#35E0FF'], [1310, 440, 7, '#A78BFF'], [150, 90, 0, '#FF4FA3']];
  let beams = '', tw = '';
  for (const [x, y, k, c] of towers) {
    const [ex, ey] = pos[k], a = Math.atan2(ey - y, ex - x) * 180 / Math.PI;
    beams += `<line x1="${x}" y1="${y}" x2="${f(ex)}" y2="${f(ey)}" stroke="${c}" stroke-width="14" opacity=".25" filter="url(#b8)"/><line x1="${x}" y1="${y}" x2="${f(ex)}" y2="${f(ey)}" stroke="#fff" stroke-width="3" opacity=".9"/><circle cx="${f(ex)}" cy="${f(ey)}" r="22" fill="${c}" opacity=".5" filter="url(#b8)"/>`;
    tw += `<g transform="translate(${x} ${y})"><polygon points="${hex(0, 0, 58)}" fill="#0b1226" stroke="url(#tg)" stroke-width="6" stroke-linejoin="round" filter="url(#g6)"/><polygon points="${hex(0, 0, 38)}" fill="none" stroke="${c}" stroke-width="3" opacity=".5"/><g transform="rotate(${f(a)})"><rect x="0" y="-9" width="52" height="18" rx="6" fill="${c}"/><circle r="22" fill="#0b1226" stroke="${c}" stroke-width="6"/><circle r="8" fill="#fff"/></g></g>`;
  }
  let sparks = '';
  for (let i = 0; i < 60; i++) sparks += `<circle cx="${f(r() * W)}" cy="${f(r() * H)}" r="${f(1 + r() * 3)}" fill="${['#35E0FF', '#FF4FA3', '#A78BFF'][i % 3]}" opacity="${f(.2 + r() * .5)}"/>`;
  const core = `<g transform="translate(1460 560)"><circle r="190" fill="url(#cg)"/><polygon points="${hex(0, 0, 108)}" fill="#0b1226" stroke="url(#tg)" stroke-width="10" stroke-linejoin="round" filter="url(#g12)"/><polygon points="${hex(0, 0, 70, -60)}" fill="none" stroke="#35E0FF" stroke-width="5" opacity=".7"/><polygon points="${hex(0, 0, 36)}" fill="#fff" filter="url(#g12)"/></g>`;
  const defs = rad('bg', [[0, '#101a3a'], [1, '#05080f']], '55%', '50%', '80%') + lin('tg', [[0, '#35E0FF'], [1, '#A78BFF']], 1, 1) + rad('cg', [[0, '#35E0FF', .45], [1, '#35E0FF', 0]]) + glow('g6', 6) + glow('g12', 12) + blur('b8', 8) + blur('b20', 20);
  return svg(defs, `<rect width="${W}" height="${H}" fill="url(#bg)"/>${grid}${sparks}<path d="${road}" fill="none" stroke="#FF4FA3" stroke-width="90" stroke-linejoin="round" opacity=".18" filter="url(#b20)"/><path d="${road}" fill="none" stroke="#2a0f2a" stroke-width="64" stroke-linejoin="round"/><path d="${road}" fill="none" stroke="#FF4FA3" stroke-width="6" stroke-linejoin="round" opacity=".9"/><path d="${road}" fill="none" stroke="#FF4FA3" stroke-width="2" stroke-dasharray="18 22" stroke-linejoin="round" opacity=".5" transform="translate(0 -22)"/><path d="${road}" fill="none" stroke="#FF4FA3" stroke-width="2" stroke-dasharray="18 22" stroke-linejoin="round" opacity=".5" transform="translate(0 22)"/>${core}${beams}${enemies}${tw}`);
}

function buzzworks() {
  const r = rng(5);
  const bee = (x, y, s, a, flip) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s}) translate(-250 -290)"><ellipse cx="215" cy="165" rx="62" ry="96" transform="rotate(-24 215 165)" fill="#F5F3EF" fill-opacity=".9" stroke="#20252B" stroke-width="16"/><ellipse cx="292" cy="160" rx="54" ry="86" transform="rotate(22 292 160)" fill="#F5F3EF" fill-opacity=".9" stroke="#20252B" stroke-width="16"/><path d="M98 300 52 318l46 18Z" fill="#20252B" stroke="#20252B" stroke-width="10" stroke-linejoin="round"/><ellipse cx="236" cy="300" rx="146" ry="112" fill="#F2C14E"/><g clip-path="url(#bc)" fill="#20252B"><rect x="168" y="170" width="42" height="260"/><rect x="250" y="170" width="42" height="260"/></g><ellipse cx="236" cy="300" rx="146" ry="112" fill="none" stroke="#20252B" stroke-width="16"/><ellipse cx="200" cy="245" rx="60" ry="22" fill="#fff" opacity=".35"/><circle cx="384" cy="290" r="64" fill="#20252B"/><circle cx="404" cy="270" r="15" fill="#fff"/><path d="M412 316 q14 10 26 0" stroke="#F5F3EF" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M398 232c8-34 24-58 50-70M370 230c-2-34 6-62 22-82" stroke="#20252B" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="448" cy="162" r="12" fill="#20252B"/><circle cx="392" cy="148" r="12" fill="#20252B"/></g>`;
  const R = 62, dx = Math.sqrt(3) * R, dy = 1.5 * R, hx = 470, hy = 440;
  let comb = '', drips = '';
  const cells = [];
  for (let q = -3; q <= 3; q++) for (let s = -3; s <= 3; s++) { const t = -q - s; if (Math.max(Math.abs(q), Math.abs(s), Math.abs(t)) <= 2 || (q === 3 && s === -2) || (q === -3 && s === 1)) cells.push([q, s]); }
  for (const [q, s] of cells) {
    const x = hx + dx * (q + s / 2), y = hy + dy * s, full = r() < .78;
    comb += `<polygon points="${hex(x, y + 10, R - 2)}" fill="#A25E12"/><polygon points="${hex(x, y, R - 2)}" fill="url(#cell)" stroke="#8A4E10" stroke-width="7" stroke-linejoin="round"/>` +
      (full ? `<polygon points="${hex(x, y + 4, R - 18)}" fill="url(#hon)"/><ellipse cx="${f(x - 14)}" cy="${f(y - 16)}" rx="16" ry="8" fill="#fff" opacity=".55" transform="rotate(-25 ${f(x - 14)} ${f(y - 16)})"/>` : `<polygon points="${hex(x, y + 6, R - 18)}" fill="#7A440E"/>`);
    if (s === 2 && r() < .8) drips += `<path d="M${f(x - 12)} ${f(y + 50)} q0 ${f(40 + r() * 40)} 12 ${f(50 + r() * 40)} q12 -10 12 -${f(50 + r() * 30)}z" fill="#F7B52C"/>`;
  }
  let flowers = '';
  for (let i = 0; i < 26; i++) {
    const x = r() * W, y = 720 + r() * 170, s = .6 + r() * .8, c = ['#FF7A8A', '#FFFFFF', '#B98BFF', '#FF9F43', '#62AEFF'][i % 5];
    flowers += `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})"><path d="M0 0 V60" stroke="#3E8E3A" stroke-width="6"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-17" rx="11" ry="18" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="10" fill="#FFC93C"/></g>`;
  }
  let clouds = '';
  for (const [x, y, s] of [[180, 120, 1], [1080, 90, .8], [1400, 260, .6], [700, 70, .55]]) clouds += `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".85"><ellipse cx="0" cy="0" rx="110" ry="40"/><ellipse cx="-50" cy="-24" rx="60" ry="46"/><ellipse cx="40" cy="-34" rx="70" ry="56"/></g>`;
  const rays = Array.from({ length: 14 }, (_, i) => `<path d="M0 0 L${f(1400 * Math.cos(i * Math.PI / 7))} ${f(1400 * Math.sin(i * Math.PI / 7))} L${f(1400 * Math.cos(i * Math.PI / 7 + .12))} ${f(1400 * Math.sin(i * Math.PI / 7 + .12))}Z" fill="#fff" opacity=".12"/>`).join('');
  const jar = `<g transform="translate(1250 600)"><ellipse cx="0" cy="250" rx="170" ry="26" fill="#000" opacity=".15"/><path d="M-120 -60 Q-150 -40 -150 20 V200 Q-150 250 -90 250 H90 Q150 250 150 200 V20 Q150 -40 120 -60Z" fill="url(#jar)" stroke="#8A4E10" stroke-width="8"/><path d="M-110 40 V190" stroke="#fff" stroke-width="18" stroke-linecap="round" opacity=".35"/><rect x="-132" y="-110" width="264" height="56" rx="16" fill="#E06B3A" stroke="#8A3A1C" stroke-width="8"/><path d="M-132 -70 q22 26 44 0 q22 26 44 0 q22 26 44 0 q22 26 44 0 q22 26 44 0 q22 26 44 0" fill="#F7B52C"/><rect x="-82" y="60" width="164" height="96" rx="18" fill="#F5F3EF" stroke="#8A4E10" stroke-width="6"/><polygon points="${hex(0, 108, 30)}" fill="#F2B233" stroke="#8A4E10" stroke-width="5"/></g>`;
  const trail = (d) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="4 16" stroke-linecap="round" opacity=".8"/>`;
  const defs = lin('skyg', [[0, '#FFB347'], [.55, '#FFD98A'], [1, '#FFF1C9']]) + rad('sun', [[0, '#FFFBE6'], [.4, '#FFE58A'], [1, '#FFE58A', 0]]) + lin('cell', [[0, '#FFD35A'], [1, '#F2A227']]) + lin('hon', [[0, '#FFC43D'], [1, '#E08A10']]) + lin('jar', [[0, '#FFC43D'], [1, '#D97A0C']], 1, 1) + `<clipPath id="bc" clipPathUnits="userSpaceOnUse"><ellipse cx="236" cy="300" rx="146" ry="112"/></clipPath>`;
  return svg(defs, `<rect width="${W}" height="${H}" fill="url(#skyg)"/><g transform="translate(1330 150)">${rays}<circle r="230" fill="url(#sun)"/><circle r="90" fill="#FFF4C2"/></g>${clouds}<path d="M0 640 Q300 540 640 610 T1240 560 T1600 600 V900 H0Z" fill="#9CCB52"/><path d="M0 730 Q420 640 820 720 T1600 700 V900 H0Z" fill="#6DB33F"/><path d="M0 820 Q500 770 1000 820 T1600 810 V900 H0Z" fill="#4E9A32"/><path d="M${hx} 0 V${hy - 260}" stroke="#7A4A1E" stroke-width="30"/><path d="M${hx - 220} 40 Q${hx} -20 ${hx + 240} 50" stroke="#7A4A1E" stroke-width="44" fill="none" stroke-linecap="round"/>${comb}${drips}${jar}${flowers}${trail('M760 430 C900 330 960 520 1080 380')}${trail('M240 330 C150 260 220 160 330 190')}${bee(1110, 330, .5, -12)}${bee(870, 600, .42, 8)}${bee(340, 190, .38, -20, 1)}${bee(1450, 480, .32, 10)}${bee(160, 520, .3, -6, 1)}`);
}

function emberhelm() {
  const r = rng(13);
  let embers = '';
  for (let i = 0; i < 110; i++) { const x = r() * W, y = r() * H, s = 1.5 + r() * 4.5; embers += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(s)}" fill="${r() < .5 ? '#FFB347' : '#FF6A2A'}" opacity="${f(.35 + r() * .6)}"/>`; }
  const ruins = `<path d="M0 640 L0 520 L60 520 L60 470 L90 470 L90 540 L180 540 L180 430 L200 410 L220 430 L220 560 L330 560 L330 600 L420 600 L440 580 L460 600 L560 600 L560 660 Z M1600 640 L1600 470 L1540 470 L1540 420 L1520 400 L1500 420 L1500 520 L1400 520 L1400 560 L1310 560 L1310 500 L1280 470 L1250 500 L1250 600 L1120 600 L1120 650 Z" fill="#141932"/>`;
  const beast = (x, y, s, flip, eye = '#FF3B2A') => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><path d="M-90 0 Q-110 -90 -40 -120 L-60 -180 L-10 -128 Q10 -134 26 -128 L70 -176 L56 -116 Q120 -80 96 0 Q60 -16 30 0 Q0 -14 -28 0 Q-60 -14 -90 0Z" fill="#0A0C16"/><path d="M-90 0 L-110 30 L-70 10 M96 0 L120 28 L80 10" stroke="#0A0C16" stroke-width="16" stroke-linecap="round"/><g filter="url(#g5)"><ellipse cx="-22" cy="-82" rx="13" ry="7" fill="${eye}" transform="rotate(14 -22 -82)"/><ellipse cx="30" cy="-82" rx="13" ry="7" fill="${eye}" transform="rotate(-14 30 -82)"/></g></g>`;
  const s = 1.12, kx = 800 - 256 * s, ky = 40;
  const knight = `<g transform="translate(${kx} ${ky}) scale(${s})">
<path d="M150 400 Q60 560 40 760 L470 760 Q450 560 362 400Z" fill="url(#cape)"/>
<ellipse cx="256" cy="740" rx="250" ry="34" fill="#000" opacity=".45"/>
<path d="M196 600 L180 744 L226 744 L240 610Z M316 600 L332 744 L286 744 L272 610Z" fill="url(#st)" stroke="#141826" stroke-width="8"/>
<path d="M176 400 Q256 380 336 400 L350 560 Q256 640 162 560Z" fill="url(#st)" stroke="#141826" stroke-width="10"/>
<path d="M256 410 V600" stroke="#141826" stroke-width="6" opacity=".5"/>
<path d="M176 470 Q256 500 336 470" stroke="url(#gd)" stroke-width="10" fill="none"/>
<g filter="url(#g14)"><path transform="translate(256 520) scale(1.3)" d="M0 -30 C8 -20 12 -12 9 -4 C14 -8 15 -14 13 -18 C20 -10 19 0 10 4 L-10 4 C-19 0 -20 -10 -13 -18 C-15 -14 -14 -8 -9 -4 C-12 -12 -8 -20 0 -30 Z" fill="url(#fl)"/></g>
<ellipse cx="140" cy="420" rx="70" ry="52" fill="url(#st)" stroke="#141826" stroke-width="10"/><ellipse cx="372" cy="420" rx="70" ry="52" fill="url(#st)" stroke="#141826" stroke-width="10"/>
<path d="M100 410 Q140 380 180 410 M332 410 Q372 380 412 410" stroke="url(#gd)" stroke-width="8" fill="none"/>
<path d="M96 450 L80 560 L120 600 L150 470Z" fill="url(#st)" stroke="#141826" stroke-width="8"/>
<path d="M416 450 L440 540 L404 580 L380 470Z" fill="url(#st)" stroke="#141826" stroke-width="8"/>
<g transform="rotate(32 420 570)"><rect x="408" y="150" width="26" height="420" rx="6" fill="url(#bl)" stroke="#141826" stroke-width="6"/><path d="M408 150 L421 100 L434 150Z" fill="#E2E8F2" stroke="#141826" stroke-width="6" stroke-linejoin="round"/><path d="M430 160 V560" stroke="#FF8A3A" stroke-width="6" filter="url(#g5)"/><rect x="368" y="566" width="106" height="22" rx="8" fill="url(#gd)" stroke="#141826" stroke-width="6"/><rect x="412" y="586" width="18" height="70" rx="6" fill="#3A2418"/><circle cx="421" cy="666" r="14" fill="url(#gd)"/></g>
<g filter="url(#g14)"><path transform="translate(256 168) scale(3.6)" d="M0 -30 C8 -20 12 -12 9 -4 C14 -8 15 -14 13 -18 C20 -10 19 0 10 4 L-10 4 C-19 0 -20 -10 -13 -18 C-15 -14 -14 -8 -9 -4 C-12 -12 -8 -20 0 -30 Z" fill="url(#fl)"/></g>
<path d="M150 230 Q150 140 256 134 Q362 140 362 230 L362 352 Q256 410 150 352 Z" fill="url(#st)" stroke="#141826" stroke-width="10"/>
<path d="M152 214 Q256 182 360 214" stroke="url(#gd)" stroke-width="14" fill="none"/>
<path d="M256 140 V260" stroke="#fff" stroke-opacity=".35" stroke-width="8"/>
<rect x="172" y="262" width="168" height="30" rx="15" fill="#07080F"/>
<g filter="url(#g5)"><ellipse cx="214" cy="277" rx="18" ry="9" fill="#FFC65A"/><ellipse cx="298" cy="277" rx="18" ry="9" fill="#FFC65A"/></g>
<g fill="#07080F"><circle cx="220" cy="330" r="7"/><circle cx="256" cy="338" r="7"/><circle cx="292" cy="330" r="7"/></g>
</g>`;
  const defs = lin('bg', [[0, '#070912'], [.55, '#141A33'], [1, '#3A1A14']]) + rad('moon', [[0, '#FFF3D6'], [.6, '#F2D9A8'], [1, '#C9A877']]) + rad('halo', [[0, '#F6E3B8', .35], [1, '#F6E3B8', 0]]) + rad('fire', [[0, '#FF7A2A', .55], [.5, '#FF5A1A', .18], [1, '#FF5A1A', 0]]) +
    lin('st', [[0, '#E2E8F2'], [.5, '#8E98AD'], [1, '#3A4258']], 1, 1) + lin('bl', [[0, '#F4F7FB'], [1, '#9AA4B8']], 1, 0) + lin('fl', [[0, '#FFF1C2'], [.4, '#FFB347'], [1, '#FF5A1A']]) + lin('gd', [[0, '#F6D98A'], [1, '#B07A28']]) + lin('cape', [[0, '#7A1E1A'], [1, '#2A0B0E']]) + glow('g5', 5) + glow('g14', 14);
  return svg(defs, `<rect width="${W}" height="${H}" fill="url(#bg)"/>${sky(r, 120, 520)}<circle cx="300" cy="190" r="260" fill="url(#halo)"/><circle cx="300" cy="190" r="110" fill="url(#moon)"/><circle cx="262" cy="160" r="22" fill="#D9BE8E" opacity=".6"/><circle cx="330" cy="230" r="14" fill="#D9BE8E" opacity=".6"/>${ruins}<path d="M0 640 Q800 600 1600 640 V900 H0Z" fill="#0D0F1C"/><ellipse cx="800" cy="820" rx="720" ry="200" fill="url(#fire)"/>${beast(200, 790, 1.1, 0)}${beast(410, 700, .7, 0, '#FFB347')}${beast(1400, 800, 1.2, 1)}${beast(1190, 690, .65, 1, '#FFB347')}${beast(1540, 650, .5, 1)}${knight}${embers}`);
}

function deepfox() {
  const r = rng(33);
  const SY = 230;
  const layer = (y, amp, seed) => { const q = rng(seed); let d = `M0 ${y}`; for (let x = 0; x <= W; x += 100) d += ` L${x} ${f(y + (q() - .5) * amp)}`; return d + ` L${W} ${H} L0 ${H}Z`; };
  let ores = '';
  const gem = (x, y, s, c) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r() * 60 - 30)})"><polygon points="0,${-s} ${s * .8},${-s * .2} ${s * .5},${s} ${-s * .5},${s} ${-s * .8},${-s * .2}" fill="${c}" stroke="#000" stroke-opacity=".35" stroke-width="3"/><polygon points="0,${-s} ${s * .8},${-s * .2} 0,${-s * .05} ${-s * .8},${-s * .2}" fill="#fff" opacity=".35"/></g>`;
  for (let i = 0; i < 70; i++) {
    const y = SY + 40 + r() * (H - SY - 40), x = r() * W;
    if (Math.hypot(x - 900, y - 560) < 170) continue;
    const c = y < 420 ? ['#E0893F', '#C9C9C9'][i % 2] : y < 640 ? ['#FFD15A', '#E0893F', '#55E6DC'][i % 3] : ['#FF4F6A', '#B77BFF', '#55E6DC'][i % 3];
    ores += gem(x, y, 10 + r() * 12, c);
  }
  let bright = '';
  for (const [x, y, s, c] of [[1120, 640, 26, '#55E6DC'], [640, 760, 30, '#FF4F6A'], [1270, 470, 22, '#FFD15A'], [420, 560, 24, '#B77BFF'], [1040, 820, 20, '#FFD15A']]) bright += `<circle cx="${x}" cy="${y}" r="${s * 2.6}" fill="${c}" opacity=".25" filter="url(#b14)"/>` + gem(x, y, s, c);
  const fossil = `<g transform="translate(260 430) rotate(-15)" fill="none" stroke="#D8C7A8" stroke-width="10" stroke-linecap="round" opacity=".7"><path d="M0 0 Q60 -30 120 0 T240 0"/><path d="M40 -14 v-28 M80 -20 v-30 M120 0 v-30 M160 -10 v-30 M200 -4 v-26"/><circle cx="-14" cy="4" r="16"/></g>`;
  const tunnel = `<path d="M690 ${SY - 10} C700 340 760 430 900 540" fill="none" stroke="#24170F" stroke-width="210" stroke-linecap="round"/><path d="M690 ${SY - 10} C700 340 760 430 900 540" fill="none" stroke="#000" stroke-width="210" stroke-linecap="round" opacity=".2" transform="translate(0 10)"/>`;
  const pod = `<g transform="translate(900 540)"><path d="M-60 40 L60 40 L0 200Z" fill="url(#drill)" stroke="#2A323A" stroke-width="6" stroke-linejoin="round"/><path d="M-44 76 L40 64 M-30 112 L28 100 M-18 148 L14 140" stroke="#3C4852" stroke-width="9" stroke-linecap="round" opacity=".7"/><rect x="-120" y="-40" width="240" height="96" rx="34" fill="#E0693F" stroke="#8A361C" stroke-width="8"/><rect x="-96" y="-28" width="70" height="16" rx="8" fill="#fff" opacity=".35"/><circle cx="0" cy="-48" r="66" fill="#9FE7FF" fill-opacity=".85" stroke="#2A323A" stroke-width="8"/><path d="M-30 -30 L-36 -84 L-8 -62 Z M30 -30 L36 -84 L8 -62Z" fill="#F28C28" stroke="#8A361C" stroke-width="4" stroke-linejoin="round"/><ellipse cx="0" cy="-30" rx="34" ry="28" fill="#F28C28" stroke="#8A361C" stroke-width="4"/><path d="M-20 -22 Q0 0 20 -22 Q0 -8 -20 -22Z" fill="#F5F3EF"/><circle cx="-12" cy="-38" r="5" fill="#20252B"/><circle cx="12" cy="-38" r="5" fill="#20252B"/><circle cx="0" cy="-24" r="5" fill="#20252B"/><path d="M-36 -86 A66 66 0 0 1 30 -108" stroke="#fff" stroke-width="10" fill="none" opacity=".5" stroke-linecap="round"/><circle cx="104" cy="8" r="16" fill="#FFF3B0" filter="url(#g8)"/><circle cx="-104" cy="8" r="10" fill="#55E6DC"/></g>`;
  const beam = `<polygon points="1004,548 1460,380 1520,760" fill="url(#beam)"/>`;
  const boss = `<g transform="translate(1380 830)" filter="url(#g8)"><ellipse cx="-90" cy="0" rx="58" ry="30" fill="#FFE14D"/><ellipse cx="90" cy="0" rx="58" ry="30" fill="#FFE14D"/><ellipse cx="-90" cy="0" rx="10" ry="26" fill="#1a0f05"/><ellipse cx="90" cy="0" rx="10" ry="26" fill="#1a0f05"/></g>`;
  const pad = `<g><rect x="560" y="${SY - 26}" width="260" height="22" rx="8" fill="#8EA0AE" stroke="#3C4852" stroke-width="6"/><rect x="590" y="${SY - 36}" width="200" height="12" rx="6" fill="#FFD15A"/><path d="M380 ${SY - 4} V${SY - 120} L440 ${SY - 160} L500 ${SY - 120} V${SY - 4}Z" fill="#2B3D4A" stroke="#16222B" stroke-width="6"/><rect x="420" y="${SY - 100}" width="40" height="34" rx="6" fill="#FFE28A"/><path d="M1240 ${SY - 4} L1290 ${SY - 140} L1340 ${SY - 4}Z" fill="#1E4556"/><path d="M1300 ${SY - 4} L1380 ${SY - 190} L1460 ${SY - 4}Z" fill="#17384A"/></g>`;
  const defs = lin('skyg', [[0, '#0E2D45'], [1, '#2F8F86']]) + lin('drill', [[0, '#7D8B97'], [.45, '#F2F7FA'], [1, '#63707B']], 1, 0) + rad('dark', [[0, '#000', 0], [.28, '#000', 0], [1, '#05050C', .9]], '900', '580', '760', ' gradientUnits="userSpaceOnUse"') +
    lin('beam', [[0, '#FFF3B0', .5], [1, '#FFF3B0', 0]], 1, 0) + glow('g8', 8) + blur('b14', 14) + `<clipPath id="under"><rect x="0" y="${SY}" width="${W}" height="${H}"/></clipPath>`;
  return svg(defs, `<rect width="${W}" height="${H}" fill="url(#skyg)"/>${sky(r, 60, SY - 60)}<circle cx="1240" cy="70" r="34" fill="#F5F3EF" opacity=".9"/>${pad}<path d="${layer(SY, 0, 1)}" fill="#6D4A35"/><path d="${layer(420, 50, 2)}" fill="#55392C"/><path d="${layer(640, 60, 3)}" fill="#3A2A33"/><path d="${layer(790, 50, 4)}" fill="#261C2C"/><rect x="0" y="${SY - 4}" width="${W}" height="26" fill="#79D07A"/><rect x="0" y="${SY + 18}" width="${W}" height="8" fill="#4E9A4E"/>${fossil}${ores}<g clip-path="url(#under)">${tunnel}</g><g clip-path="url(#under)"><rect x="0" y="0" width="${W}" height="${H}" fill="url(#dark)"/></g>${beam}${bright}${boss}${pod}`);
}

function moonvault() {
  const r = rng(77);
  const coin = (x, y, s, a) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${f(s)} ${f(s * (.55 + r() * .45))})"><circle r="40" fill="#B9771F"/><circle r="40" cy="-6" fill="url(#gold)" stroke="#8A5410" stroke-width="4"/><circle r="28" cy="-6" fill="none" stroke="#FFF1B8" stroke-width="4" opacity=".6"/><path d="M8 -20 A18 18 0 1 0 14 8 A14 14 0 0 1 8 -20Z" fill="#8A5410" opacity=".55"/></g>`;
  let coins = '';
  for (const [x, y, s] of [[920, 180, .9], [1010, 330, .7], [880, 760, 1.1], [180, 220, .8], [140, 690, 1], [1500, 470, .7], [1060, 560, .6], [260, 840, .9], [960, 840, .8]]) coins += coin(x, y, s, r() * 60 - 30);
  const sym = (k, x, y) => k === 7 ? `<text x="${x}" y="${y + 40}" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="120" fill="#FF3B6B" stroke="#7A0F2A" stroke-width="5">7</text>`
    : k === 'm' ? `<path transform="translate(${x} ${y})" d="M18 -46 A50 50 0 1 0 40 26 A38 38 0 0 1 18 -46Z" fill="url(#gold)" stroke="#8A5410" stroke-width="5"/>`
      : `<polygon points="${star(x, y, 50)}" fill="#3AD8FF" stroke="#0E5A78" stroke-width="5" stroke-linejoin="round"/>`;
  const bulbs = Array.from({ length: 11 }, (_, i) => `<circle cx="${370 + i * 40}" cy="196" r="9" fill="${i % 2 ? '#FFE08A' : '#3AD8FF'}" filter="url(#g6)"/>`).join('');
  const slot = `<g><ellipse cx="560" cy="830" rx="330" ry="40" fill="#000" opacity=".4"/><rect x="290" y="160" width="540" height="660" rx="48" fill="url(#body)" stroke="#2A1660" stroke-width="10"/><rect x="330" y="150" width="460" height="100" rx="40" fill="#2A1660" stroke="url(#gold)" stroke-width="8"/>${bulbs}<rect x="330" y="290" width="460" height="290" rx="26" fill="#1A0F3A" stroke="url(#gold)" stroke-width="10"/>${[0, 1, 2].map(i => `<rect x="${352 + i * 148}" y="312" width="128" height="246" rx="18" fill="url(#reel)"/>`).join('')}${sym(7, 416, 435)}${sym('m', 564, 435)}${sym(7, 712, 435)}<rect x="338" y="425" width="444" height="8" rx="4" fill="#FF3B6B" opacity=".75"/><rect x="352" y="312" width="424" height="60" fill="#000" opacity=".25"/><rect x="352" y="498" width="424" height="60" fill="#000" opacity=".25"/><rect x="360" y="620" width="400" height="70" rx="20" fill="#2A1660"/><circle cx="420" cy="655" r="22" fill="#FF3B6B"/><circle cx="490" cy="655" r="22" fill="#3AD8FF"/><rect x="560" y="638" width="170" height="34" rx="17" fill="url(#gold)"/><rect x="380" y="720" width="360" height="56" rx="18" fill="#0F0826"/><path d="M830 470 h40 v-170" stroke="#C9CCD8" stroke-width="20" fill="none" stroke-linecap="round"/><circle cx="870" cy="290" r="36" fill="#FF3B6B" stroke="#7A0F2A" stroke-width="6"/><circle cx="858" cy="278" r="10" fill="#fff" opacity=".6"/></g>`;
  const spade = 'M0 -40 C30 -10 46 6 46 24 C46 42 26 50 8 38 L16 62 H-16 L-8 38 C-26 50 -46 42 -46 24 C-46 6 -30 -10 0 -40Z';
  const heart = 'M0 50 C-40 20 -56 0 -56 -20 C-56 -42 -30 -54 0 -30 C30 -54 56 -42 56 -20 C56 0 40 20 0 50Z';
  const card = (x, y, a, txt, col, suit) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-120" y="-170" width="240" height="340" rx="24" fill="#000" opacity=".3" transform="translate(10 14)"/><rect x="-120" y="-170" width="240" height="340" rx="24" fill="#FBFAF7" stroke="#D8D4E8" stroke-width="4"/><text x="-90" y="-112" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="56" fill="${col}">${txt}</text><path d="${suit}" fill="${col}" transform="translate(0 20) scale(1.3)"/><text x="90" y="150" text-anchor="end" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="56" fill="${col}" transform="rotate(180 70 132)">${txt}</text></g>`;
  const chips = (x, y, c, n) => Array.from({ length: n }, (_, i) => `<g transform="translate(${x} ${y - i * 20})"><ellipse rx="70" ry="24" cy="10" fill="#000" opacity=".35"/><ellipse rx="70" ry="24" fill="${c}" stroke="#fff" stroke-width="5" stroke-dasharray="16 14"/><ellipse rx="44" ry="15" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/></g>`).join('');
  const defs = rad('bg', [[0, '#3A1F7A'], [.5, '#1D1246'], [1, '#0B0D1A']], '45%', '45%', '80%') + lin('gold', [[0, '#FFE08A'], [1, '#FFB648']], 1, 1) + lin('body', [[0, '#9D7BFF'], [1, '#4A2BB0']], 1, 1) + lin('reel', [[0, '#C9C4E0'], [.2, '#FFFFFF'], [.8, '#FFFFFF'], [1, '#C9C4E0']]) + rad('mh', [[0, '#FFE08A', .4], [1, '#FFE08A', 0]]) + glow('g6', 6) + glow('g20', 20);
  return svg(defs, `<rect width="${W}" height="${H}" fill="url(#bg)"/>${sky(r, 90, H)}<circle cx="1290" cy="220" r="260" fill="url(#mh)"/><path transform="translate(1290 220)" d="M50 -140 A150 150 0 1 0 140 70 A118 118 0 0 1 50 -140Z" fill="url(#gold)" filter="url(#g20)"/><circle cx="1180" cy="250" r="16" fill="#E8A83A" opacity=".5"/><circle cx="1230" cy="320" r="10" fill="#E8A83A" opacity=".5"/>${[[1470, 90, 18], [1080, 120, 12], [1530, 330, 10]].map(([x, y, s]) => `<polygon points="${star(x, y, s, .3, 4)}" fill="#fff" filter="url(#g6)"/>`).join('')}${slot}${chips(1000, 780, '#3AD8FF', 5)}${chips(1460, 820, '#FF3B6B', 4)}${card(1180, 590, -14, 'A', '#1B1530', spade)}${card(1330, 610, 12, 'K', '#E0244E', heart)}${coins}`);
}

function vectorforge() {
  const r = rng(51);
  const T = 64, ox = 32, oy = 2;
  let grid = '';
  for (let x = 0; x <= W; x += T) grid += `<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`;
  for (let y = 0; y <= H; y += T) grid += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;
  const cx = 800, cy = 450;
  const lane = 'M-40 130 H320 V322 H576 V450 H736 M1640 770 H1220 V578 H1024 V450 H864 M800 -40 V160 H930 V386';
  const tower = (x, y, c, k) => { const g = k === 0 ? '<polygon points="0,-18 16,12 -16,12" fill="none" stroke="' + c + '" stroke-width="5" stroke-linejoin="round"/>' : k === 1 ? '<circle r="14" fill="none" stroke="' + c + '" stroke-width="5"/><circle r="4" fill="' + c + '"/>' : '<path d="M-14 -14 L14 14 M14 -14 L-14 14" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>';
    return `<g transform="translate(${x} ${y})" filter="url(#g10)"><rect x="-26" y="-26" width="52" height="52" rx="10" fill="#0A1126" stroke="${c}" stroke-width="4"/>${g}</g>`; };
  const bld = (x, y, c) => `<g transform="translate(${x} ${y})" filter="url(#g10)"><rect x="-56" y="-56" width="112" height="112" rx="16" fill="#0A1126" stroke="${c}" stroke-width="4"/><rect x="-32" y="-26" width="64" height="14" rx="5" fill="none" stroke="${c}" stroke-width="4"/><rect x="-32" y="-4" width="64" height="14" rx="5" fill="none" stroke="${c}" stroke-width="4"/><rect x="-32" y="18" width="64" height="14" rx="5" fill="none" stroke="${c}" stroke-width="4"/></g>`;
  const towers = [[672, 386, '#FF9A3C', 0], [928, 514, '#FF9A3C', 0], [672, 514, '#35E0FF', 1], [928, 322, '#3DFF9A', 2], [480, 258, '#35E0FF', 1], [1120, 642, '#FF9A3C', 0], [1056, 386, '#B46BFF', 1], [416, 386, '#3DFF9A', 2], [864, 96, '#35E0FF', 1], [1312, 706, '#3DFF9A', 2]].map(t => tower(...t)).join('');
  const blds = bld(544, 578, '#A78BFF') + bld(1056, 224, '#A78BFF') + bld(288, 578, '#3DFF9A') + bld(1312, 450, '#35E0FF');
  let links = '';
  for (const [x1, y1, x2, y2] of [[544, 578, 736, 450], [1056, 224, 864, 400], [288, 578, 488, 578], [1312, 450, 1112, 450], [1056, 224, 1056, 330]]) links += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#35E0FF" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round" opacity=".8"/>`;
  const foe = (x, y, s, a) => `<polygon transform="translate(${x} ${y}) rotate(${a})" points="0,${-s} ${f(s * .87)},${f(s / 2)} ${f(-s * .87)},${f(s / 2)}" fill="#2A0A1E" stroke="#FF4FA3" stroke-width="4" stroke-linejoin="round" filter="url(#g6)"/>`;
  let foes = '';
  for (const [x, y, s] of [[120, 130, 18], [230, 130, 14], [320, 220, 16], [1500, 770, 20], [1380, 770, 14], [1220, 680, 16], [800, 30, 14], [800, 110, 18]]) foes += foe(x, y, s, r() * 120);
  let shots = '';
  for (const [x1, y1, x2, y2, c] of [[672, 386, 560, 330, '#FF9A3C'], [480, 258, 330, 230, '#35E0FF'], [1120, 642, 1220, 690, '#FF9A3C'], [864, 96, 800, 108, '#35E0FF'], [1312, 706, 1380, 768, '#3DFF9A']]) shots += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="5" stroke-linecap="round" filter="url(#g6)"/>`;
  const core = `<g transform="translate(${cx} ${cy})"><circle r="170" fill="url(#ch)"/><circle r="118" fill="none" stroke="#3DFF9A" stroke-width="4" opacity=".7" filter="url(#g6)"/><g transform="rotate(45)" filter="url(#g14)"><rect x="-70" y="-70" width="140" height="140" rx="20" fill="#0A1126" stroke="#35E0FF" stroke-width="8"/></g><path d="M-40 -36 L0 44 L40 -36" fill="none" stroke="url(#vg)" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" filter="url(#g6)"/></g>`;
  const rift = (x, y) => `<g transform="translate(${x} ${y})"><circle r="70" fill="url(#rh)"/><path d="M-8 -46 L10 -14 L-6 4 L12 40" fill="none" stroke="#FF4FA3" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" filter="url(#g10)"/></g>`;
  const sparks = Array.from({ length: 40 }, () => `<rect x="${f(r() * W)}" y="${f(r() * H)}" width="4" height="4" fill="${['#35E0FF', '#FF9A3C', '#3DFF9A'][Math.floor(r() * 3)]}" opacity="${f(.2 + r() * .5)}"/>`).join('');
  const defs = rad('bg', [[0, '#0D1630'], [.6, '#0A1126'], [1, '#04060D']], '50%', '50%', '75%') + rad('ch', [[0, '#35E0FF', .35], [1, '#35E0FF', 0]]) + rad('rh', [[0, '#FF4FA3', .5], [1, '#FF4FA3', 0]]) + lin('vg', [[0, '#FFD23F'], [1, '#FF8A1F']]) + glow('g6', 6) + glow('g10', 10) + glow('g14', 14) + rad('vig', [[0, '#000', 0], [.65, '#000', 0], [1, '#000', .75]]);
  return svg(defs, `<rect width="${W}" height="${H}" fill="url(#bg)"/><g stroke="#1B2850" stroke-width="2" opacity=".7" transform="translate(${ox} ${oy})">${grid}</g>${sparks}<path d="${lane}" fill="none" stroke="#FF4FA3" stroke-opacity=".35" stroke-width="62" stroke-linejoin="round"/><path d="${lane}" fill="none" stroke="#0A0D1E" stroke-width="52" stroke-linejoin="round"/><path d="${lane}" fill="none" stroke="#FF4FA3" stroke-opacity=".25" stroke-width="3" stroke-dasharray="10 18"/>${rift(60, 130)}${rift(1560, 770)}${rift(800, 0)}${links}${blds}${towers}${shots}${foes}${core}<rect width="${W}" height="${H}" fill="url(#vig)"/>`);
}

const ART = { ninefold, hexline, buzzworks, emberhelm, deepfox, moonvault, vectorforge };
for (const [id, fn] of Object.entries(ART)) fs.writeFileSync(path.join(OUT, `${id}-art.svg`), fn());
console.log('art written');
