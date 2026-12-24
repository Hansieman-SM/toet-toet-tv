// Learning series #46 (THEMES #44) – Can You Find It? (Christmas Day – numbers & quantities): How Many? with The Big Four.
// A cosy, calm Christmas morning on the snowy savanna: peach-pink morning sky with a low smiling sun, snowy acacias, a decorated fir
// tree with presents behind a long low wooden table. On the table three round plates. Per round (15 s) a friend asks for a number,
// a number card (numeral + word + that many dots) pops up, three plates fill with different amounts of one own-design Christmas thing
// (smiling cookies, carrots, golden bells, a star, baubles, mittens), "Can you find THREE cookies?" + slow 3-dot pause, the morning
// goes soft and dark except for a round light on the right plate, the things are counted one by one (1, 2, 3 – a little badge and a
// rising pop on each), the answer in big letters and the friend says "Yes! Three cookies!". Rounds: 3 cookies, 2 carrots, 4 bells,
// 1 star, 5 baubles, 2 mittens. Recap: six cards with numeral, the things and the words; "Well done!", the friends wave and walk off.
// Learning moment: matching a number to a quantity (counting small sets 1–5, seeing amounts at a glance), looking carefully.
// New music howmany_long (lib/audio_howmany.py): duduk-like lead, qanun-like zither arpeggios, bonang-like kettle gongs, soft bass;
// sfx countpop:N.
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, hash, rr, circ, ell } = C;
const ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo };
const INK = '#1d3557', G = S.GROUND;
const TB = !!process.env.THUMBBG, NOTB = a => TB ? [] : a;
const SC = { elephant: .52, lion: .5, rhino: .5, buffalo: .5 }, BLINK = { elephant: .8, lion: .2, rhino: 1.6, buffalo: 2.4 };
const STAND = { lion: [58, true], rhino: [168, true], elephant: [806, false], buffalo: [912, false] };
const stroke = (lw = 3, col = INK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.lineCap = 'round'; x.stroke(); };
const face = (s = 1, col = INK) => { [-5, 5].forEach(e => circ(e * s, -2 * s, 2.2 * s, col)); x.beginPath(); x.arc(0, 2 * s, 4 * s, .35, Math.PI - .35); x.lineWidth = 1.8 * s; x.strokeStyle = col; x.lineCap = 'round'; x.stroke(); };

// ---------- morning sky + snowy savanna ----------
function sky(t) {
  const g = x.createLinearGradient(0, 0, 0, 360); g.addColorStop(0, '#a9c4ef'); g.addColorStop(.5, '#f6d6e6'); g.addColorStop(1, '#ffe2c4'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  // low smiling morning sun
  const sx = 150, sy = 250; circ(sx, sy, 92, 'rgba(255,226,160,.25)'); circ(sx, sy, 66, 'rgba(255,226,160,.35)'); circ(sx, sy, 44, '#ffd98a', '#f4a259', 2.5);
  [-14, 14].forEach(d => { x.beginPath(); x.arc(sx + d, sy - 4, 5, Math.PI + .3, -.3); stroke(2.4, '#c26a2a'); });
  x.beginPath(); x.arc(sx, sy + 6, 10, .3, Math.PI - .3); stroke(2.4, '#c26a2a'); [-26, 26].forEach(d => circ(sx + d, sy + 8, 6, 'rgba(255,140,120,.45)'));
  for (let i = 0; i < 4; i++) { const cx = ((hash(i + 51) * 1200 + t * (4 + i)) % 1200) - 120, cy = 50 + hash(i + 57) * 110;
    x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); [[0, 0, 15], [20, -8, 21], [40, 0, 15], [58, 4, 10]].forEach(([a, b, r]) => { x.moveTo(cx + a + r, cy + b); x.arc(cx + a, cy + b, r, 0, 7); }); x.fill(); }
}
function acacia(px, py, s) {
  x.save(); x.translate(px, py); x.scale(s, s); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-4, -40, 4, -74); stroke(13, '#6b5442'); x.beginPath(); x.moveTo(2, -55); x.quadraticCurveTo(-20, -70, -44, -84); x.moveTo(3, -62); x.quadraticCurveTo(25, -72, 46, -86); stroke(6, '#6b5442');
  ell(0, -94, 80, 16, '#5d8f6f'); ell(-12, -102, 58, 13, '#6fa27f'); ell(26, -99, 42, 11, '#6fa27f'); ell(-8, -108, 60, 8, '#fff'); ell(26, -105, 36, 6, '#fff'); x.restore();
}
const LIGHT = ['#ff6b6b', '#ffd43b', '#69db7c', '#4dabf7', '#da77f2'];
function fir(px, py, t) {   // decorated fir tree with little lights and presents underneath
  x.save(); x.translate(px, py);
  x.fillStyle = '#7a5a44'; rr(-12, -30, 24, 32, 4); x.fill(); stroke(2.5);
  [[-96, -30, -62, 0], [-78, -88, -122, -60], [-60, -140, -170, -110], [-42, -186, -214, -160]].forEach(([hw, top, base], k) => {
    const w = -hw; x.beginPath(); x.moveTo(0, top - 54 + (k === 3 ? 0 : 0)); x.lineTo(-w, base + 30 + k * 0); x.lineTo(w, base + 30); x.closePath(); x.fillStyle = k % 2 ? '#3f8f63' : '#358058'; x.fill(); stroke(3); });
  for (let i = 0; i < 14; i++) { const lx = (hash(i + 300) - .5) * 2, ly = -40 - hash(i + 320) * 180, ww = lerp(84, 20, clamp(-(ly + 40) / 180)), on = .55 + .45 * Math.sin(t * 1.6 + i * 1.3);
    circ(lx * ww * .8, ly, 6.5, `rgba(255,245,200,${(.35 * on).toFixed(3)})`); circ(lx * ww * .8, ly, 3.4, LIGHT[i % 5], INK, 1); }
  x.restore();
}
function present(px, py, w, h, col, rib) { x.fillStyle = col; rr(px - w / 2, py - h, w, h, 4); x.fill(); stroke(2.5); x.fillStyle = rib; x.fillRect(px - 4, py - h, 8, h); x.fillRect(px - w / 2, py - h * .55, w, 7);
  rr(px - w / 2, py - h, w, h, 4); stroke(2.5); [-1, 1].forEach(d => { x.beginPath(); x.ellipse(px + d * 9, py - h - 5, 9, 5, d * .5, 0, 7); x.fillStyle = rib; x.fill(); stroke(2); }); }
function land(t) {
  x.fillStyle = '#d4def2'; x.beginPath(); x.moveTo(0, 330); for (let i = 0; i <= W; i += 10) x.lineTo(i, 318 + Math.sin(i * .011 + 1) * 9); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  acacia(330, 340, .4); acacia(690, 336, .34);
  x.fillStyle = '#e6eefa'; x.beginPath(); x.moveTo(0, 376); for (let i = 0; i <= W; i += 10) x.lineTo(i, 366 + Math.sin(i * .008 + .5) * 8); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  fir(480, 392, t);
  present(410, 396, 42, 32, '#ff8787', '#fff3bf'); present(552, 398, 48, 28, '#74c0fc', '#ffd43b'); present(520, 404, 30, 22, '#b197fc', '#fff');
  ell(W / 2, G + 14, 640, 42, '#f3f7fd');
  for (let i = 0; i < 14; i++) { x.beginPath(); x.arc(hash(i + 2) * W, 486 + hash(i + 33) * 44, 12 + hash(i) * 14, Math.PI * 1.15, Math.PI * 1.85); stroke(2.5, 'rgba(160,185,220,.45)'); }
}
const flakes = t => { for (let i = 0; i < 18; i++) { const fx = hash(i + 30) * W + Math.sin(t * .6 + i) * 14, fy = ((hash(i + 8) * 600 + t * (10 + hash(i + 2) * 8)) % 600) - 30; circ(fx, fy, 1.3 + hash(i + 4) * 1.4, 'rgba(255,255,255,.9)'); } };

// ---------- the table + three plates ----------
const PX = [318, 480, 642], PY = 432, PR = 76, IS = 1.45;
function table() {
  x.fillStyle = '#a0704c'; [252, 708].forEach(lx => { rr(lx - 7, 452, 14, 40, 3); x.fill(); stroke(2.5); });
  x.fillStyle = '#c28b60'; rr(232, 440, 496, 18, 8); x.fill(); stroke(3);
  x.fillStyle = '#fff'; x.beginPath(); x.ellipse(300, 440, 40, 4, 0, Math.PI, 0); x.fill(); x.beginPath(); x.ellipse(660, 440, 34, 4, 0, Math.PI, 0); x.fill();
}
function plate(px, py, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; ell(px, py + 4, PR, PR * .42, 'rgba(70,90,140,.22)'); ell(px, py, PR, PR * .42, '#ffffff', INK, 3); ell(px, py, PR * .72, PR * .28, null, 'rgba(120,150,200,.45)', 2); x.restore(); }

// ---------- the things (centre 0,0, about 40 px big, smiling faces) ----------
const IT = {
  cookie(t, i) { x.beginPath(); for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, r = 19 + (k % 2) * 2.5; k ? x.lineTo(Math.cos(a) * r, Math.sin(a) * r) : x.moveTo(r, 0); } x.closePath(); x.fillStyle = '#e0a35f'; x.fill(); stroke(2.5);
    [[-10, -9], [10, -10], [-12, 9], [11, 9]].forEach(([a, b]) => circ(a, b, 2.4, '#7a4b2a')); x.save(); x.translate(0, 1); face(1.1); x.restore(); },
  carrot(t, i) { x.save(); x.rotate(-.5); x.beginPath(); x.moveTo(-9, -14); x.quadraticCurveTo(0, -19, 9, -14); x.quadraticCurveTo(6, 6, 0, 24); x.quadraticCurveTo(-6, 6, -9, -14); x.fillStyle = '#ff922b'; x.fill(); stroke(2.5);
    [[-5, -2], [4, 6]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(a + 5, b + 1); stroke(1.6, '#c25a10'); });
    [-6, 0, 6].forEach(d => { x.beginPath(); x.moveTo(d * .6, -16); x.quadraticCurveTo(d * 1.4, -26, d * 1.6, -30); stroke(3.2, '#2f9e44'); }); x.restore(); x.save(); x.translate(-1, -3); face(.85); x.restore(); },
  bell(t, i) { x.save(); x.translate(0, -18); x.rotate(Math.sin(t * 2.4 + i) * .1); x.translate(0, 18); circ(0, -20, 4, null, INK, 3); circ(0, 16, 4.5, '#c77d0a', INK, 2);
    x.beginPath(); x.moveTo(-20, 12); x.quadraticCurveTo(-13, 6, -13, -6); x.quadraticCurveTo(-12, -18, 0, -18); x.quadraticCurveTo(12, -18, 13, -6); x.quadraticCurveTo(13, 6, 20, 12); x.closePath(); x.fillStyle = '#ffd43b'; x.fill(); stroke(2.5);
    x.translate(0, -2); face(.85); x.restore(); },
  star(t, i) { x.save(); x.rotate(Math.sin(t * 1.5) * .06); x.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 10 : 23; k ? x.lineTo(Math.cos(a) * r, Math.sin(a) * r) : x.moveTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fillStyle = '#ffd43b'; x.fill(); stroke(2.6);
    x.translate(0, 2); face(.9); x.restore(); },
  bauble(t, i) { const col = ['#ff6b6b', '#4dabf7', '#b197fc', '#51cf66', '#ff922b'][i % 5]; x.fillStyle = '#ced4da'; rr(-5, -24, 10, 7, 2); x.fill(); stroke(2); x.beginPath(); x.arc(0, -27, 4, Math.PI, 0); stroke(2);
    circ(0, -2, 17, col, INK, 2.5); x.beginPath(); x.ellipse(0, -2, 17, 5, 0, 0, 7); stroke(2, 'rgba(255,255,255,.75)'); circ(-7, -10, 3.4, 'rgba(255,255,255,.7)'); x.save(); x.translate(0, 0); face(.85); x.restore(); },
  mitten(t, i) { const col = ['#e64980', '#20c997'][i % 2]; x.save(); x.rotate(.1); ell(-14, 2, 6.5, 9.5, col, INK, 2.5); x.fillStyle = col; rr(-12, -18, 24, 32, 12); x.fill(); stroke(2.5); x.fillStyle = '#fff'; rr(-13, 9, 26, 10, 5); x.fill(); stroke(2.5);
    x.translate(1, -5); face(.8); x.restore(); },
};
function thing(n, px, py, s, t, i = 0, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(px, py); x.scale(s, s); IT[n](t, i); x.restore(); }
// dice-like layouts (so small amounts can be seen at a glance)
const LAY = { 1: [[0, 0]], 2: [[-22, 0], [22, 0]], 3: [[-24, 9], [24, 9], [0, -14]], 4: [[-22, -12], [22, -12], [-22, 12], [22, 12]], 5: [[-28, -12], [28, -12], [-28, 12], [28, 12], [0, 0]] };
const SQ = { 1: 1, 2: .9, 3: .82, 4: .74, 5: .68 };
function pile(n, cnt, px, py, t, s = IS, o = {}) {
  const lay = LAY[cnt], sc = SQ[cnt] * s;
  lay.forEach(([a, b], i) => { const hop = o.hop ? o.hop(i) : 0; thing(n, px + a * s * (cnt === 5 ? .95 : 1), py - 10 * s + b * s * .9 - hop, sc * (1 + hop * .012), t, i, o.a ?? 1); });
}

const WORD = ['zero', 'one', 'two', 'three', 'four', 'five'];
const ROUNDS = [
  { n: 'cookie', num: 3, opt: [2, 3, 4], who: 'elephant', ask: 'Cookies for breakfast!', yes: 'Yes! Three cookies!', many: 'cookies' },
  { n: 'carrot', num: 2, opt: [2, 4, 1], who: 'lion', ask: 'Carrots for the snowman!', yes: 'Yes! Two carrots!', many: 'carrots' },
  { n: 'bell', num: 4, opt: [5, 3, 4], who: 'rhino', ask: 'Ding, ding! Bells!', yes: 'Yes! Four bells!', many: 'bells' },
  { n: 'star', num: 1, opt: [3, 1, 2], who: 'buffalo', ask: 'A star for the tree!', yes: 'Yes! One star!', many: 'star' },
  { n: 'bauble', num: 5, opt: [4, 3, 5], who: 'elephant', ask: 'Baubles! So shiny!', yes: 'Yes! Five baubles!', many: 'baubles' },
  { n: 'mitten', num: 2, opt: [3, 2, 1], who: 'lion', ask: 'Brrr! Mittens, please!', yes: 'Yes! Two mittens!', many: 'mittens' },
];
const ANS = r => r.opt.indexOf(r.num);
const NUMCOL = ['#e8590c', '#e03131', '#1971c2', '#f08c00', '#7048e8', '#2b8a3e'];

const sayL = (c, who) => { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * .45) : 0; };
const hopH = (t, sp = 5, h = 7) => Math.abs(Math.sin(t * sp)) * h;
function scene(c, o = {}) {
  const t = c.t; S.setT(t); sky(t); land(t);
  ['lion', 'rhino', 'elephant', 'buffalo'].forEach((w, i) => { const px = o.pos ? o.pos[w] : STAND[w][0]; ell(px, G + 3, 90 * SC[w], 7, 'rgba(70,90,140,.25)');
    S.actor(ANI[w], px, !!o.moving, Math.max(sayL(c, w), o.act || 0), SC[w], { flip: STAND[w][1], blinkOff: BLINK[w], phase: BLINK[w], lift: o.hop ? hopH(t + i) : 0, noShadow: true }); });
  if (!o.noTable) table();
  if (o.plates) o.plates();
  flakes(t);
}
// number card top-right: numeral, word and that many dots
const CW = 150, CH = 136, CX = W - 34 - CW / 2, CY = 26 + CH / 2;
function numCard(i, k) {
  if (k <= 0 || TB) return; const r = ROUNDS[i], s = .7 + .3 * ease(clamp(k * 1.5));
  x.save(); x.globalAlpha = clamp(k * 2); x.translate(CX, CY); x.scale(s, s);
  x.fillStyle = '#fffaf2'; rr(-CW / 2, -CH / 2, CW, CH, 22); x.fill(); stroke(4);
  x.font = C.FONT(66); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = NUMCOL[i]; x.lineWidth = 5; x.strokeStyle = INK; x.strokeText(String(r.num), 0, -26); x.fillText(String(r.num), 0, -26);
  x.font = C.FONT(28); x.fillStyle = INK; x.fillText(WORD[r.num], 0, 22);
  for (let k2 = 0; k2 < r.num; k2++) circ(-((r.num - 1) * 16) / 2 + k2 * 16, 48, 5.5, NUMCOL[i], INK, 1.6);
  x.restore();
}
function dots(u, a, b) {
  if (TB) return; const kp = clamp((u - a) / .3) * clamp((b - u) / .2); if (kp <= 0) return;
  x.save(); x.globalAlpha = kp; x.fillStyle = 'rgba(255,255,255,.95)'; rr(420 - 62, 112, 124, 38, 19); x.fill(); stroke(3); x.restore();
  for (let k = 0; k < 3; k++) { const q = clamp((u - a - .1 - k * .9) / .25); if (q > 0) circ(420 - 34 + k * 34, 131, 9 * (.6 + .4 * ease(q)), INK); }
}
function badge(px, py, n, k, col) { if (k <= 0) return; const s = .5 + .5 * ease(clamp(k * 2)); x.save(); x.translate(px, py); x.scale(s, s); x.globalAlpha *= clamp(k * 3);
  circ(0, 0, 16, col, INK, 2.5); x.font = C.FONT(23); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.fillText(String(n), 0, 1.5); x.restore(); }

const RD = 15, QT = 3.4, AT = 8.2, CT = 8.9, STEP = .62;
const BUB = { lion: [116, 268], rhino: [226, 296], elephant: [760, 262], buffalo: [860, 290] };
function round(i) {
  const r = ROUNDS[i], ai = ANS(r), ax = PX[ai], pan = (ax - 480) / 600;
  return { d: RD, draw: (u, c) => {
      const appear = j => clamp((u - 1.0 - j * .35) / .45);
      const k = win(u, AT, RD - 1.3, .5);
      scene(c, { plates: () => {
        r.opt.forEach((cnt, j) => { const a = appear(j), pop = Math.sin(clamp(a) * Math.PI) * 10, fade = j === ai ? 1 : 1 - .0 * k;
          plate(PX[j], PY - pop, a);
          pile(r.n, cnt, PX[j], PY - pop, c.t, IS, { a: a * fade, hop: j === ai ? (q => { const t0 = CT + q * STEP; return u > t0 && u < t0 + .5 ? Math.sin((u - t0) / .5 * Math.PI) * 10 : 0; }) : null }); }); } });
      if (k > 0) { const R = lerp(440, 104, ease(clamp((u - AT) / .8)));
        x.save(); x.beginPath(); x.rect(0, 0, W, H); x.arc(ax, PY - 16, R, 0, Math.PI * 2, true); x.fillStyle = `rgba(40,36,90,${(.55 * k).toFixed(3)})`; x.fill('evenodd');
        x.beginPath(); x.arc(ax, PY - 16, R, 0, 7); x.globalAlpha = k; stroke(5, '#ffe27a'); x.restore();
        if (u < AT + 1.4) C.sparkles(ax, PY - 18, c.t, 8, 90, '#ffe27a');
        // count the things: a badge above each one
        const lay = LAY[r.num]; lay.forEach(([a, b], q) => { const t0 = CT + q * STEP; badge(ax + a * IS * (r.num === 5 ? .95 : 1), PY - 10 * IS + b * IS * .9 - 4, q + 1, k * clamp((u - t0) / .3), NUMCOL[i]); }); }
      flakes(c.t); },
    after: (u) => { numCard(i, win(u, QT - .2, RD - 1.4, .4)); dots(u, QT + 1.4, AT - .1); },
    big: NOTB([[`Can you find ${WORD[r.num].toUpperCase()} ${r.many}?`, QT, AT - .1, 420, 62, 44, '#ffd43b'],
      [`${r.num} ${r.many}!`, CT + r.num * STEP, RD - 1.3, 420, 84, 70, '#ffd43b']]),
    says: NOTB([[r.who, r.ask, .4, 3.3, ...BUB[r.who], 27], [r.who, r.yes, 12.2, 14.7, ...BUB[r.who], 27]]),
    sfx: [[1.0, 'pop', .2, -.3], [1.35, 'pop', .2, 0], [1.7, 'pop', .2, .3], [QT, 'twinkle:C6', .22], ...[0, 1, 2].map(k => [QT + 1.5 + k * .9, 'tick', .3]), [AT, 'chime:G5', .3, pan],
      ...Array.from({ length: r.num }, (_, q) => [CT + q * STEP, `countpop:${q + 1}`, .55, pan]), [CT + r.num * STEP + .1, 'tada', .22], [12.3, 'cheer', .12],
      ...(r.n === 'bell' ? [[CT + .2, 'sleigh', .12, pan]] : [])] };
}

// ---------- recap: six cards ----------
function recap(u, t) {
  const k = clamp((u - .4) / .5) * clamp((13.4 - u) / .5); if (k <= 0 || TB) return;
  x.save(); x.globalAlpha = k; x.fillStyle = 'rgba(40,46,96,.93)'; x.fillRect(0, 0, W, H); x.restore();
  C.bigText('We counted them all!', W / 2, 64, k, 50, '#ffd43b');
  ROUNDS.forEach((r, i) => { const t0 = 1.6 + i * 1.5, q = clamp((u - t0) / .35); if (q <= 0) return; const on = u >= t0 && u < t0 + 1.5;
    const cx = 210 + (i % 3) * 270, cy = 222 + Math.floor(i / 3) * 186, s = (.6 + .4 * ease(q)) * (on ? 1.05 : 1);
    x.save(); x.globalAlpha = k * q; x.translate(cx, cy); x.scale(s, s); x.fillStyle = on ? '#fff3bf' : '#fffaf2'; rr(-116, -80, 232, 160, 24); x.fill(); stroke(4);
    x.font = C.FONT(64); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = NUMCOL[i]; x.lineWidth = 5; x.strokeStyle = INK; x.strokeText(String(r.num), -72, -14); x.fillText(String(r.num), -72, -14);
    pile(r.n, r.num, 30, 6, t, .95);
    x.font = C.FONT(30); x.fillStyle = INK; x.fillText(`${WORD[r.num]} ${r.many}`, 0, 52); x.restore(); });
}

St.episode({
  title: ['How Many?', 72], sub: 'Can You Find It?', accent: '#e8590c', cardBg: '#fff6ee',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'howmany', shift: 0 },
  thumb: ['How Many?', 'Can You Find It?'],
  shots: [
    // intro – a cosy Christmas morning; the friends set up the counting game
    { d: 14, draw: (u, c) => { scene(c, { hop: u > 5 && u < 7.4, plates: () => PX.forEach((px, j) => plate(px, PY, clamp((u - 9 - j * .3) / .4))) }); },
      says: NOTB([['elephant', 'Good morning! Merry Christmas!', 5.0, 8.0, ...BUB.elephant, 27], ['lion', "Let's play a counting game!", 8.3, 11.0, ...BUB.lion, 27], ['buffalo', 'Look carefully!', 11.2, 13.6, ...BUB.buffalo, 27]]),
      sfx: [[5.0, 'trumpet', .1, .4], [5.4, 'sleigh', .15], [9.0, 'pop', .2, -.3], [9.3, 'pop', .2, 0], [9.6, 'pop', .2, .3]] },
    ...ROUNDS.map((_, i) => round(i)),
    { d: 14, draw: (u, c) => { scene(c, {}); }, after: (u, c) => recap(u, c.t),
      sfx: [...ROUNDS.map((r, i) => [1.6 + i * 1.5, `countpop:${r.num}`, .5]), [11.0, 'tada', .3], [11.2, 'cheer', .22]] },
    // goodbye – "Well done!", the friends hop, wave and walk off
    { d: 14, draw: (u, c) => { const ex = ease(clamp((u - 6.6) / 4.2)), mv = u > 6.6 && ex < 1;
        scene(c, { hop: u > .6 && u < 3.4, moving: mv, pos: { lion: lerp(58, -240, ex), rhino: lerp(168, -120, ex), elephant: lerp(806, 1100, ex), buffalo: lerp(912, 1220, ex) } }); },
      big: NOTB([['Well done!', .5, 6.4, W / 2, 84, 72, '#ffd43b']]),
      says: NOTB([['rhino', 'You can count!', 1.4, 3.8, ...BUB.rhino, 27], ['elephant', 'Bye-bye!', 4.0, 6.4, ...BUB.elephant, 28]]),
      sfx: [[.5, 'cheer', .2], [.6, 'tada', .25], [4.0, 'trumpet', .1, .4]] },
  ],
});
