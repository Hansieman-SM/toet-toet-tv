// Learning series #49 (THEMES #47) – Can You Find It? (animal patterns): Whose Pattern Is It? with The Big Four.
// A bright, crisp winter day on the savanna (blue sky, a few clouds, acacias, little snow patches in the grass). Ella has a big
// magnifying glass: per round (15 s) a close-up of one animal pattern appears in the glass (top right), three animal cards pop up on
// the grass in the middle, "Who has STRIPES?" + slow 3-dot pause, the day goes soft and dark except for a round light on the right
// card, the animal wiggles, a little copy of the pattern lands next to it, the answer in big letters ("The zebra has stripes!") and a
// friend says "Yes!". Rounds: stripes – zebra, spots – ladybird, patches – giraffe, scales – fish, zigzags – snake, circles – peacock.
// Recap: six cards with the animal, its pattern swatch and the pattern word; "Well done!", the friends wave and walk off.
// Learning moment: pattern words (stripes, spots, patches, scales, zigzags, circles), looking closely, matching a detail to the whole.
// New music coats_long (lib/audio_coats.py): kaval-like rim-blown flute lead, valiha-like bamboo tube-zither arpeggios, caxixi-like
// basket-rattle shuffle, round soft bass; new sfx 'magnify' (a soft glassy shimmer).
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
const eyes2 = (gap, ey, r = 3.4) => [-gap, gap].forEach(d => { circ(d, ey, r, INK); circ(d - r * .3, ey - r * .35, r * .35, '#fff'); });
const blush = (gap, by, r = 5) => [-gap, gap].forEach(d => circ(d, by, r, 'rgba(255,120,130,.4)'));
const grin = (cy, r = 6, lw = 2.2) => { x.beginPath(); x.arc(0, cy, r, .35, Math.PI - .35); stroke(lw); };

// ---------- crisp winter day on the savanna ----------
function sky(t) {
  const g = x.createLinearGradient(0, 0, 0, 340); g.addColorStop(0, '#8fc8f2'); g.addColorStop(1, '#e8f5ff'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const sx = 120, sy = 96; circ(sx, sy, 70, 'rgba(255,240,170,.3)'); circ(sx, sy, 46, '#ffe27a', '#f4b23e', 2.5);
  [-12, 12].forEach(d => circ(sx + d, sy - 4, 3.4, '#b5651d')); x.beginPath(); x.arc(sx, sy + 6, 9, .3, Math.PI - .3); stroke(2.4, '#b5651d');
  for (let i = 0; i < 4; i++) { const cx = ((hash(i + 71) * 1200 + t * (5 + i)) % 1200) - 120, cy = 40 + hash(i + 77) * 120;
    x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); [[0, 0, 15], [20, -8, 21], [40, 0, 15], [58, 4, 10]].forEach(([a, b, r]) => { x.moveTo(cx + a + r, cy + b); x.arc(cx + a, cy + b, r, 0, 7); }); x.fill(); }
}
function land(t) {
  S.setT(t);
  x.fillStyle = '#d9c08a'; x.beginPath(); x.moveTo(0, 340); for (let i = 0; i <= W; i += 10) x.lineTo(i, 328 + Math.sin(i * .01) * 6); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  S.acacia(300, 352, .55); S.acacia(700, 348, .45);
  x.fillStyle = '#e4cd96'; x.beginPath(); x.moveTo(0, 380); for (let i = 0; i <= W; i += 10) x.lineTo(i, 372 + Math.sin(i * .007 + 2) * 8); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  S.acacia(140, 392, .9); S.acacia(880, 396, .8);
  // little snow patches
  [[60, 400, 50], [250, 420, 40], [520, 396, 46], [760, 416, 52], [930, 440, 40], [420, 480, 60], [640, 500, 44]].forEach(([a, b, r]) => ell(a, b, r, r * .2, 'rgba(255,255,255,.85)'));
  x.fillStyle = '#d6b46e'; x.beginPath(); x.ellipse(W / 2, G + 10, 620, 38, 0, 0, 7); x.fill();
}

// ---------- the six animals (centre 0,0, fit in about 120 x 110) ----------
const AN = {
  zebra(t) {   // front-view head with a short mane
    [-1, 1].forEach(d => { x.save(); x.translate(d * 22, -40); x.rotate(d * .4); ell(0, 0, 9, 18, '#fff', INK, 2.5); ell(0, 2, 4, 10, '#ffc9d0'); x.restore(); });
    x.save(); x.beginPath(); x.ellipse(0, -2, 30, 40, 0, 0, 7); x.fillStyle = '#fff'; x.fill(); x.clip();
    [-30, -18, -6].forEach((b, i) => { x.beginPath(); x.moveTo(-34, b); x.quadraticCurveTo(-18, b + 8, -8, b + 2); x.moveTo(34, b); x.quadraticCurveTo(18, b + 8, 8, b + 2); stroke(5.5, '#222'); });
    x.restore(); x.beginPath(); x.ellipse(0, -2, 30, 40, 0, 0, 7); stroke(2.5);
    for (let k = -2; k <= 2; k++) { x.beginPath(); x.moveTo(k * 6, -42); x.lineTo(k * 6 + 2, -54); stroke(5, '#222'); }
    ell(0, 26, 22, 15, '#4a4a4a', INK, 2.5); [-8, 8].forEach(d => ell(d, 24, 3, 4, '#222'));
    eyes2(13, -6, 4); grin(28, 7, 2.4); },
  ladybird(t) {
    x.save(); x.rotate(Math.sin(t * 2) * .04);
    [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 8, -40); x.quadraticCurveTo(d * 14, -56, d * 22, -58); stroke(2.5); circ(d * 22, -58, 4, INK); });
    circ(0, -30, 18, '#2b2b2b', INK, 2.5); x.save(); x.translate(0, -30); [-6, 6].forEach(d => { circ(d, -2, 3.4, '#fff'); circ(d, -2, 1.8, INK); }); x.beginPath(); x.arc(0, 4, 5, .35, Math.PI - .35); stroke(2, '#fff'); x.restore();
    ell(0, 10, 42, 36, '#e03131', INK, 3); x.beginPath(); x.moveTo(0, -24); x.lineTo(0, 46); stroke(2.5);
    [[-20, -2, 7], [20, -2, 7], [-26, 20, 6], [26, 20, 6], [-12, 32, 5], [12, 32, 5]].forEach(([a, b, r]) => circ(a, b, r, '#1d1d1d'));
    x.restore(); },
  giraffe(t) {
    x.save(); x.translate(0, 8);
    // neck
    x.save(); x.beginPath(); x.moveTo(-14, 50); x.lineTo(-10, -14); x.lineTo(14, -14); x.lineTo(18, 50); x.closePath(); x.fillStyle = '#f7d27a'; x.fill(); x.clip();
    [[-6, 34, 8], [10, 20, 7], [-4, 6, 6], [8, 42, 6]].forEach(([a, b, r]) => { x.beginPath(); x.ellipse(a, b, r, r * .8, .4, 0, 7); x.fillStyle = '#b8742a'; x.fill(); }); x.restore();
    x.beginPath(); x.moveTo(-14, 50); x.lineTo(-10, -14); x.moveTo(18, 50); x.lineTo(14, -14); stroke(2.5);
    // head
    [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 8, -40); x.lineTo(d * 10, -56); stroke(3.5, '#a0662a'); circ(d * 10, -58, 4.5, '#7a4a1e', INK, 2); });
    [-1, 1].forEach(d => { x.save(); x.translate(d * 24, -34); x.rotate(d * .5); ell(0, 0, 10, 5, '#f7d27a', INK, 2.2); x.restore(); });
    ell(0, -28, 20, 18, '#f7d27a', INK, 2.5); ell(0, -10, 16, 11, '#f3c060', INK, 2.2); [-5, 5].forEach(d => circ(d, -10, 1.8, INK));
    x.save(); x.translate(0, -30); eyes2(8, 0, 3.2); x.restore(); x.beginPath(); x.arc(0, -6, 4, .4, Math.PI - .4); stroke(1.8);
    circ(-11, -34, 4, '#b8742a'); circ(12, -22, 3.4, '#b8742a');
    x.restore(); },
  fish(t) {
    x.save(); x.rotate(Math.sin(t * 2.4) * .05);
    x.beginPath(); x.moveTo(36, 0); x.lineTo(58, -22); x.lineTo(58, 22); x.closePath(); x.fillStyle = '#3bc9db'; x.fill(); stroke(2.5);
    x.beginPath(); x.moveTo(-10, -26); x.quadraticCurveTo(6, -44, 22, -24); x.closePath(); x.fillStyle = '#3bc9db'; x.fill(); stroke(2.5);
    x.save(); x.beginPath(); x.ellipse(-4, 0, 44, 30, 0, 0, 7); x.fillStyle = '#74c0fc'; x.fill(); x.clip();
    for (let r = -2; r <= 2; r++) for (let c = -1; c <= 4; c++) { const sx = -8 + c * 12, sy = r * 12 + (c % 2) * 6; x.beginPath(); x.arc(sx, sy, 7, -Math.PI / 2, Math.PI / 2); stroke(2, '#1c7ed6'); }
    ell(-34, 0, 18, 30, '#a5d8ff'); x.restore();
    x.beginPath(); x.ellipse(-4, 0, 44, 30, 0, 0, 7); stroke(2.5);
    x.save(); x.translate(-30, -4); circ(0, 0, 6, '#fff', INK, 2); circ(1, 0, 3.4, INK); circ(0, -1.5, 1.2, '#fff'); x.restore();
    x.beginPath(); x.arc(-38, 10, 6, .1, Math.PI * .7); stroke(2.2); circ(-26, 12, 3.6, 'rgba(255,120,130,.45)');
    x.restore(); },
  snake(t) {
    const w = Math.sin(t * 2) * 4;
    const pts = [[48, 36], [24, 40 + w * .4], [0, 30], [-14, 12], [0, -6 - w * .3], [24, -14], [30, -28]];
    const body = (lw, col) => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.lineCap = 'round'; x.stroke(); };
    body(25, INK); body(20, '#69db7c');
    // yellow zigzag along the body
    x.beginPath(); for (let i = 0; i < pts.length - 1; i++) { const [a, b] = pts[i], [c, d] = pts[i + 1], nx = -(d - b), ny = c - a, L = Math.hypot(nx, ny) || 1;
      for (let k = 0; k < 2; k++) { const q = (k + .5) / 2, s = (i * 2 + k) % 2 ? 1 : -1; x.lineTo(a + (c - a) * q + nx / L * 6 * s, b + (d - b) * q + ny / L * 6 * s); } }
    stroke(3, '#ffd43b');
    // head
    x.save(); x.translate(-14, -38); ell(0, 0, 24, 18, '#69db7c', INK, 2.5); eyes2(9, -3, 3.6); grin(5, 6, 2.2); blush(16, 6, 4); x.restore();
    x.beginPath(); x.moveTo(30, -28); x.quadraticCurveTo(20, -40, 4, -36); stroke(20, '#69db7c'); },
  peacock(t) {
    const fan = 1 + Math.sin(t * 1.8) * .03;
    x.save(); x.translate(0, 10); x.scale(fan, fan);
    for (let k = 0; k < 7; k++) { const a = -Math.PI * .92 + k * Math.PI * .84 / 6; x.save(); x.rotate(a + Math.PI / 2);
      ell(0, -36, 13, 30, '#2f9e44', INK, 2); circ(0, -50, 8, '#ffd43b', INK, 1.5); circ(0, -50, 5, '#1c7ed6'); circ(0, -50, 2.4, '#0b3d91'); x.restore(); }
    x.restore();
    ell(0, 26, 16, 22, '#1c7ed6', INK, 2.5); circ(0, -2, 13, '#1c7ed6', INK, 2.5);
    [-6, 0, 6].forEach(d => { x.beginPath(); x.moveTo(d * .6, -14); x.lineTo(d, -24); stroke(1.8); circ(d, -25, 2.4, '#1c7ed6'); });
    x.save(); x.translate(0, -2); eyes2(5, -1, 2.6); x.restore(); x.beginPath(); x.moveTo(-3, 4); x.lineTo(3, 4); x.lineTo(0, 9); x.closePath(); x.fillStyle = '#f59f00'; x.fill(); stroke(1.5); },
};
function animal(n, px, py, s, t, a = 1, rot = 0) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(px, py); x.rotate(rot); x.scale(s, s); AN[n](t); x.restore(); }

// ---------- the pattern close-ups (drawn inside a circle of radius r around 0,0) ----------
const PAT = {
  stripes(r) { x.fillStyle = '#fff'; x.fillRect(-r, -r, 2 * r, 2 * r); for (let k = -4; k <= 4; k++) { x.beginPath(); x.moveTo(-r, k * r / 3.4); x.bezierCurveTo(-r / 3, k * r / 3.4 + r * .25, r / 3, k * r / 3.4 - r * .25, r, k * r / 3.4 + r * .05); stroke(r * .14, '#222'); } },
  spots(r) { x.fillStyle = '#e03131'; x.fillRect(-r, -r, 2 * r, 2 * r); [[-.45, -.4, .22], [.4, -.45, .2], [0, .05, .24], [-.5, .45, .18], [.5, .4, .2], [.05, -.85, .16], [-.95, 0, .16], [.95, -.05, .15], [0, .9, .17]].forEach(([a, b, q]) => circ(a * r, b * r, q * r, '#1d1d1d')); },
  patches(r) { x.fillStyle = '#f7e2b0'; x.fillRect(-r, -r, 2 * r, 2 * r); [[-.5, -.5], [.35, -.55], [-.1, .05], [.6, .2], [-.6, .45], [.15, .7], [-.95, -.1], [.95, -.6]].forEach(([a, b], i) => {
      x.beginPath(); for (let k = 0; k < 6; k++) { const ang = k / 6 * Math.PI * 2 + i, rr2 = r * (.2 + hash(i * 7 + k) * .06); x.lineTo(a * r + Math.cos(ang) * rr2, b * r + Math.sin(ang) * rr2 * .85); } x.closePath(); x.fillStyle = '#b8742a'; x.fill(); }); },
  scales(r) { x.fillStyle = '#a5d8ff'; x.fillRect(-r, -r, 2 * r, 2 * r); const s = r * .3; for (let row = -4; row <= 4; row++) for (let c = -4; c <= 4; c++) { const cx = c * s + (row % 2 ? s / 2 : 0), cy = row * s * .62;
      x.beginPath(); x.arc(cx, cy, s * .52, 0, Math.PI); x.fillStyle = row % 2 ? '#74c0fc' : '#4dabf7'; x.fill(); stroke(r * .035, '#1864ab'); } },
  zigzags(r) { x.fillStyle = '#69db7c'; x.fillRect(-r, -r, 2 * r, 2 * r); for (let row = -2; row <= 2; row++) { x.beginPath(); for (let k = -5; k <= 5; k++) x.lineTo(k * r * .24, row * r * .44 + (k % 2 ? -1 : 1) * r * .1); stroke(r * .1, '#ffd43b'); } },
  circles(r) { x.fillStyle = '#2f9e44'; x.fillRect(-r, -r, 2 * r, 2 * r); [[-.45, -.45], [.45, -.45], [0, .1], [-.55, .6], [.55, .6], [0, -.95], [-1, .05], [1, .05]].forEach(([a, b]) => {
      circ(a * r, b * r, r * .28, '#ffd43b'); circ(a * r, b * r, r * .19, '#1c7ed6'); circ(a * r, b * r, r * .09, '#0b3d91'); }); },
};
function swatch(n, px, py, r, a = 1, ring = 4) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(px, py); x.save(); x.beginPath(); x.arc(0, 0, r, 0, 7); x.clip(); PAT[n](r); x.restore(); x.beginPath(); x.arc(0, 0, r, 0, 7); stroke(ring); x.restore(); }
// Ella's big magnifying glass (top right) with the close-up inside
const MX = 820, MY = 112, MR = 62;
function magnifier(n, k, t) {
  if (k <= 0) return; const s = .6 + .4 * ease(clamp(k * 1.6)), bob = Math.sin(t * 1.6) * 3;
  x.save(); x.globalAlpha = clamp(k * 2); x.translate(MX + (TB ? 44 : 0), MY + bob + (TB ? 70 : 0)); x.scale(s, s);
  x.save(); x.rotate(.75); x.fillStyle = '#8d5a3b'; rr(-11, MR + 2, 22, 64, 9); x.fill(); stroke(3); x.fillStyle = '#c9a227'; rr(-14, MR - 4, 28, 14, 4); x.fill(); stroke(2.5); x.restore();
  circ(0, 0, MR + 10, '#ffd43b', INK, 3.5); swatch(n, 0, 0, MR, 1, 3);
  x.save(); x.globalAlpha *= .5; x.beginPath(); x.arc(0, 0, MR - 10, Math.PI * 1.1, Math.PI * 1.45); stroke(6, '#fff'); x.restore();
  x.restore();
}

// ---------- rounds ----------
const ROUNDS = [
  { p: 'stripes', a: 'zebra', opt: ['giraffe', 'zebra', 'fish'], who: 'lion', ask: 'Look! Black and white lines!', yes: 'Yes! The zebra!' },
  { p: 'spots', a: 'ladybird', opt: ['ladybird', 'snake', 'zebra'], who: 'rhino', ask: 'Red with black dots!', yes: 'Yes! The ladybird!' },
  { p: 'patches', a: 'giraffe', opt: ['peacock', 'fish', 'giraffe'], who: 'buffalo', ask: 'Brown shapes! Hmm…', yes: 'Yes! The giraffe!' },
  { p: 'scales', a: 'fish', opt: ['fish', 'ladybird', 'snake'], who: 'elephant', ask: 'Little blue scales!', yes: 'Yes! The fish!' },
  { p: 'zigzags', a: 'snake', opt: ['zebra', 'snake', 'peacock'], who: 'lion', ask: 'Zig, zag, zig, zag!', yes: 'Yes! The snake!' },
  { p: 'circles', a: 'peacock', opt: ['giraffe', 'ladybird', 'peacock'], who: 'rhino', ask: 'So many circles!', yes: 'Yes! The peacock!' },
];
const PCOL = ['#ffd43b', '#ff8787', '#ffc078', '#74c0fc', '#8ce99a', '#63e6be'];
const ANS = r => r.opt.indexOf(r.a);

const sayL = (c, who) => { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * .45) : 0; };
const hopH = (t, sp = 5, h = 7) => Math.abs(Math.sin(t * sp)) * h;
function scene(c, o = {}) {
  const t = c.t; sky(t); land(t);
  ['lion', 'rhino', 'elephant', 'buffalo'].forEach((w, i) => { const px = o.pos ? o.pos[w] : STAND[w][0]; ell(px, G + 3, 90 * SC[w], 7, 'rgba(90,70,40,.25)');
    S.actor(ANI[w], px, !!o.moving, Math.max(sayL(c, w), o.act || 0), SC[w], { flip: STAND[w][1], blinkOff: BLINK[w], phase: BLINK[w], lift: o.hop ? hopH(t + i) : 0, noShadow: true }); });
  if (o.cards) o.cards();
}
// animal cards on the grass
const PX = [332, 480, 628], PY = 396, CWd = 134, CHt = 128;
function card(px, py, a, glow = 0) {
  if (a <= 0) return; x.save(); x.globalAlpha *= a;
  ell(px, py + CHt / 2 + 4, CWd * .5, 7, 'rgba(90,70,40,.25)');
  x.fillStyle = glow ? '#fff3bf' : '#fffaf2'; rr(px - CWd / 2, py - CHt / 2, CWd, CHt, 20); x.fill(); stroke(glow ? 5 : 3.5, glow ? '#f08c00' : INK);
  x.restore();
}
function dots(u, a, b) {
  if (TB) return; const kp = clamp((u - a) / .3) * clamp((b - u) / .2); if (kp <= 0) return;
  x.save(); x.globalAlpha = kp; x.fillStyle = 'rgba(255,255,255,.95)'; rr(420 - 62, 112, 124, 38, 19); x.fill(); stroke(3); x.restore();
  for (let k = 0; k < 3; k++) { const q = clamp((u - a - .1 - k * .9) / .25); if (q > 0) circ(420 - 34 + k * 34, 131, 9 * (.6 + .4 * ease(q)), INK); }
}

const RD = 15, QT = 3.4, AT = 8.2;
const BUB = { lion: [116, 262], rhino: [226, 292], elephant: [760, 268], buffalo: [860, 292] };
const cap = s => s[0].toUpperCase() + s.slice(1);
function round(i) {
  const r = ROUNDS[i], ai = ANS(r), ax = PX[ai], pan = (ax - 480) / 600;
  return { d: RD, draw: (u, c) => {
      const appear = j => clamp((u - 1.0 - j * .35) / .45);
      const k = win(u, AT, RD - 1.3, .5);
      scene(c, { cards: () => {
        r.opt.forEach((n, j) => { const a = appear(j), pop = Math.sin(clamp(a) * Math.PI) * 10, isA = j === ai;
          const wig = isA && u > AT + .4 && u < AT + 2.4 ? Math.sin((u - AT) * 9) * .08 * clamp((AT + 2.4 - u) / .6) : 0;
          card(PX[j], PY - pop, a, isA ? k : 0);
          animal(n, PX[j], PY - pop - 2, .88 * (isA ? 1 + .08 * ease(k) : 1), c.t, a, wig); }); } });
      if (k > 0) { const R = lerp(440, 96, ease(clamp((u - AT) / .8)));
        x.save(); x.beginPath(); x.rect(0, 0, W, H); x.arc(ax, PY, R, 0, Math.PI * 2, true); x.fillStyle = `rgba(36,40,92,${(.55 * k).toFixed(3)})`; x.fill('evenodd');
        x.beginPath(); x.arc(ax, PY, R, 0, 7); x.globalAlpha = k; stroke(5, '#ffe27a'); x.restore();
        if (u < AT + 1.4) C.sparkles(ax, PY - 6, c.t, 8, 90, '#ffe27a');
        // a little copy of the pattern hops next to the card
        const q = clamp((u - AT - .9) / .5); swatch(r.p, ax + 58, PY - 54 - Math.sin(q * Math.PI) * 14, 24 * (.4 + .6 * ease(q)), k * q, 3); }
    },
    after: (u, c) => { magnifier(r.p, win(u, .2, RD - 1.4, .4), c.t); dots(u, QT + 1.4, AT - .1); },
    big: NOTB([[`Who has ${r.p.toUpperCase()}?`, QT, AT - .1, 420, 62, 52, PCOL[i]],
      [`The ${r.a} has ${r.p}!`, AT + 1.0, RD - 1.3, 420, 70, 52, PCOL[i]]]),
    says: NOTB([[r.who, r.ask, .4, 3.3, ...BUB[r.who], 27], [r.who, r.yes, 11.8, 14.4, ...BUB[r.who], 27]]),
    sfx: [[.3, 'magnify', .3, .5], [1.0, 'pop', .2, -.3], [1.35, 'pop', .2, 0], [1.7, 'pop', .2, .3], [QT, 'twinkle:C6', .22], ...[0, 1, 2].map(k => [QT + 1.5 + k * .9, 'tick', .3]),
      [AT, 'chime:G5', .3, pan], [AT + .5, 'boing', .12, pan], [AT + 1.0, 'tada', .22], [11.9, 'cheer', .12]] };
}

// ---------- recap: six cards ----------
function recap(u, t) {
  const k = clamp((u - .4) / .5) * clamp((13.4 - u) / .5); if (k <= 0 || TB) return;
  x.save(); x.globalAlpha = k; x.fillStyle = 'rgba(36,46,96,.93)'; x.fillRect(0, 0, W, H); x.restore();
  C.bigText('Six patterns!', W / 2, 64, k, 52, '#ffd43b');
  ROUNDS.forEach((r, i) => { const t0 = 1.6 + i * 1.5, q = clamp((u - t0) / .35); if (q <= 0) return; const on = u >= t0 && u < t0 + 1.5;
    const cx = 210 + (i % 3) * 270, cy = 222 + Math.floor(i / 3) * 186, s = (.6 + .4 * ease(q)) * (on ? 1.05 : 1);
    x.save(); x.globalAlpha = k * q; x.translate(cx, cy); x.scale(s, s); x.fillStyle = on ? '#fff3bf' : '#fffaf2'; rr(-116, -80, 232, 160, 24); x.fill(); stroke(4);
    animal(r.a, -44, -12, .78, t); swatch(r.p, 60, -14, 36, 1, 3.5);
    x.font = C.FONT(30); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = INK; x.fillText(r.p, 0, 54); x.restore(); });
}

St.episode({
  title: ['Whose Pattern Is It?', 64], sub: 'Can You Find It?', accent: '#1971c2', cardBg: '#eef6ff',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'coats', shift: 0 },
  thumb: ['Whose Pattern?', 'Can You Find It?'],
  shots: [
    // intro – a crisp winter day; Ella brings the magnifying glass
    { d: 14, draw: (u, c) => { scene(c, { hop: u > 5 && u < 7.4 }); },
      after: (u, c) => { if (u > 8.4) magnifier('stripes', 0, c.t); const q = clamp((u - 8.6) / .6) * clamp((13.6 - u) / .4);
        if (q > 0 && !TB) { x.save(); x.globalAlpha = q; x.translate(MX, MY); x.save(); x.rotate(.75); x.fillStyle = '#8d5a3b'; rr(-11, MR + 2, 22, 64, 9); x.fill(); stroke(3); x.restore();
          circ(0, 0, MR + 10, '#ffd43b', INK, 3.5); circ(0, 0, MR, '#e7f5ff', INK, 3); x.restore(); } },
      says: NOTB([['elephant', 'Hello! Look at my magnifying glass!', 5.0, 8.2, ...BUB.elephant, 26], ['lion', 'Every animal has a pattern!', 8.5, 11.2, ...BUB.lion, 27], ['buffalo', 'Look closely!', 11.4, 13.6, ...BUB.buffalo, 27]]),
      sfx: [[5.0, 'trumpet', .1, .4], [8.6, 'magnify', .3, .5]] },
    ...ROUNDS.map((_, i) => round(i)),
    { d: 14, draw: (u, c) => { scene(c, {}); }, after: (u, c) => recap(u, c.t),
      sfx: [...ROUNDS.map((r, i) => [1.6 + i * 1.5, 'pop', .3]), [11.0, 'tada', .3], [11.2, 'cheer', .22]] },
    // goodbye – "Well done!", the friends hop, wave and walk off
    { d: 14, draw: (u, c) => { const ex = ease(clamp((u - 6.6) / 4.2)), mv = u > 6.6 && ex < 1;
        scene(c, { hop: u > .6 && u < 3.4, moving: mv, pos: { lion: lerp(58, -240, ex), rhino: lerp(168, -120, ex), elephant: lerp(806, 1100, ex), buffalo: lerp(912, 1220, ex) } }); },
      big: NOTB([['Well done!', .5, 6.4, W / 2, 84, 72, '#ffd43b']]),
      says: NOTB([['rhino', 'You found them all!', 1.4, 3.8, ...BUB.rhino, 27], ['elephant', 'Bye-bye!', 4.0, 6.4, ...BUB.elephant, 28]]),
      sfx: [[.5, 'cheer', .2], [.6, 'tada', .25], [4.0, 'trumpet', .1, .4]] },
  ],
});
