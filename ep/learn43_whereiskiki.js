// Learning series #43 (THEMES #41) – Can You Find It? (December, winter – position words): Where Is Kiki? with Little Truck Toet.
// A snowy back garden on a soft pink winter afternoon (wooden fence with a string of little lights, snowy hills with pines behind).
// Kiki the kitten plays hide-and-seek. In the garden: a wooden bench, a big open cardboard box, a little red doghouse with a snowy
// roof, a snowman, a wooden sled. Per round (15 s) Kiki hides in a new place and only part of her may show (ears over the box edge,
// the tail behind the snowman). Toet asks "Where is Kiki?", a hint card shows a little picture of the position word (a cat-dot and a
// crate), "Can you find Kiki?" + slow 3-dot pause, then the garden goes soft and dark except for a round light on Kiki, she says
// "Here I am!" and the answer appears big: UNDER the bench / IN the box / ON the doghouse / BEHIND the snowman / NEXT TO the sled /
// IN FRONT OF Toet. Recap: six picture cards with the six position words; Kiki hops ON Toet's box and they drive home.
// Learning moment: position words (in, on, under, behind, next to, in front of), looking carefully.
// New music kiki_long (lib/audio_kiki.py): sneaky-soft 'tiptoe' hide-and-seek tune in F – erhu-like bowed lead (new), slit-drum
// tocks (new), soft nylon-free 'felt harp' chords, upright pizzicato bass; sfx 'peekaboo' (rising glide) + meow.
const C = require('../lib/common'), T = require('../lib/toet'), K = require('../lib/kiki');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, ell, hash, INK } = C;

const TB = !!process.env.THUMBBG;
const NOTB = a => TB ? [] : a;
const BX = 60, ROAD = T.ROAD;
const BB = [BX + 80, 262];                 // Toet's speech bubbles
const TXT_X = 420;
const ORANGE = '#ffa94d';
const st = (lw = 3, col = INK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.lineCap = 'round'; };

// ---------- garden ----------
function pine(px, py, s) {
  x.fillStyle = '#7a9c88'; x.beginPath(); x.moveTo(px, py - 70 * s); x.lineTo(px - 24 * s, py); x.lineTo(px + 24 * s, py); x.closePath(); x.fill();
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(px, py - 70 * s); x.lineTo(px - 9 * s, py - 44 * s); x.lineTo(px + 9 * s, py - 44 * s); x.closePath(); x.fill();
}
const LIGHTS = ['#ff6b6b', '#ffd43b', '#69db7c', '#4dabf7', '#da77f2'];
function garden(t) {
  const g = x.createLinearGradient(0, 0, 0, 380); g.addColorStop(0, '#c9d9f5'); g.addColorStop(.55, '#f1e4f3'); g.addColorStop(1, '#ffe3d3');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  circ(300, 150, 70, 'rgba(255,236,200,.35)'); circ(300, 150, 40, '#fff1d0');
  for (let i = 0; i < 4; i++) { const cx = ((hash(i + 61) * 1200 + t * (3 + i * 1.2)) % 1200) - 120, cy = 60 + hash(i + 67) * 100;
    x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); [[0, 0, 16], [20, -8, 22], [42, 0, 16], [62, 4, 11]].forEach(([a, b, r]) => { x.moveTo(cx + a + r, cy + b); x.arc(cx + a, cy + b, r, 0, 7); }); x.fill(); }
  x.fillStyle = '#e8eef9'; x.beginPath(); x.moveTo(0, 330); for (let a = 0; a <= W; a += 10) x.lineTo(a, 300 + Math.sin(a * .008 + 2) * 16 + Math.sin(a * .023) * 5); x.lineTo(W, 400); x.lineTo(0, 400); x.fill();
  for (let i = 0; i < 15; i++) { const px = 20 + i * 66 + hash(i + 210) * 24; pine(px, 306 + Math.sin(px * .008 + 2) * 16 + Math.sin(px * .023) * 5 + 6, .45 + hash(i + 230) * .3); }
  // wooden fence with a string of little lights
  const FT = 352, FB = 412;
  x.fillStyle = '#c9a27e'; x.fillRect(0, FT + 14, W, 9); x.fillRect(0, FT + 40, W, 9);
  for (let px = 12; px < W; px += 38) { x.fillStyle = '#d9b48f'; x.beginPath(); x.moveTo(px - 13, FB); x.lineTo(px - 13, FT + 8); x.lineTo(px, FT - 4); x.lineTo(px + 13, FT + 8); x.lineTo(px + 13, FB); x.closePath(); x.fill(); st(1.5, 'rgba(120,80,50,.45)'); x.stroke();
    x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(px, FT + 1, 9, 4, 0, 0, 7); x.fill(); }
  st(1.6, '#5c6b73'); x.beginPath(); for (let px = 0; px <= W; px += 8) { const yy = FT + 26 + Math.abs(Math.sin(px / 76 * Math.PI)) * 10; px ? x.lineTo(px, yy) : x.moveTo(px, yy); } x.stroke();
  for (let i = 0; i < 26; i++) { const px = 19 + i * 38, yy = FT + 30 + Math.abs(Math.sin(px / 76 * Math.PI)) * 10, on = .6 + .4 * Math.sin(t * 2 + i * 1.7), col = LIGHTS[i % 5];
    circ(px, yy, 7, C.mix(col, '#ffffff', .5).replace('rgb', 'rgba').replace(')', `,${(.35 * on).toFixed(3)})`)); ell(px, yy, 3.6, 5, col, INK, 1.2); }
  // snowy ground + path where Toet stands
  x.fillStyle = '#f7f9fd'; x.beginPath(); x.moveTo(0, 410); for (let a = 0; a <= W; a += 10) x.lineTo(a, 404 + Math.sin(a * .013 + 1) * 5); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  x.fillStyle = 'rgba(160,175,205,.22)'; x.fillRect(0, ROAD + 22, 330, 6); x.fillRect(0, ROAD + 40, 330, 6);
  for (let i = 0; i < 12; i++) { x.beginPath(); x.arc(300 + hash(i + 5) * 640, 480 + hash(i + 40) * 50, 10 + hash(i) * 12, Math.PI * 1.15, Math.PI * 1.85); st(2.2, 'rgba(160,185,220,.45)'); x.stroke(); }
}
function bench(t) {
  const cx = 400, gy = 474;
  ell(cx, gy + 2, 82, 6, 'rgba(120,140,190,.25)');
  x.fillStyle = '#8d5a3b'; [-62, 62].forEach(d => { rr(cx + d - 6, 408, 12, gy - 408, 3); x.fill(); st(2.5); x.stroke(); });
  [-58, 58].forEach(d => { x.fillStyle = '#8d5a3b'; rr(cx + d - 5, 352, 10, 56, 3); x.fill(); st(2.5); x.stroke(); });
  x.fillStyle = '#b07a52'; [358, 376].forEach(yy => { rr(cx - 80, yy, 160, 12, 5); x.fill(); st(2.5); x.stroke(); });
  x.fillStyle = '#c28b60'; rr(cx - 86, 402, 172, 14, 6); x.fill(); st(3); x.stroke();
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(cx - 20, 402, 54, 5, 0, Math.PI, 0); x.fill(); x.beginPath(); x.ellipse(cx + 10, 358, 52, 4, 0, Math.PI, 0); x.fill();
}
function boxBack() { const cx = 560; x.fillStyle = '#b9895c'; x.beginPath(); x.moveTo(cx - 60, 392); x.lineTo(cx - 48, 372); x.lineTo(cx + 72, 372); x.lineTo(cx + 60, 392); x.closePath(); x.fill(); st(2.5); x.stroke(); }
function boxFront() {
  const cx = 560, gy = 474;
  ell(cx, gy + 2, 70, 6, 'rgba(120,140,190,.25)');
  x.fillStyle = '#d6a36f'; rr(cx - 60, 392, 120, gy - 392, 4); x.fill(); st(3); x.stroke();
  x.fillStyle = '#e3b27e'; x.beginPath(); x.moveTo(cx - 60, 392); x.lineTo(cx - 84, 370); x.lineTo(cx - 70, 362); x.lineTo(cx - 48, 386); x.closePath(); x.fill(); st(2.5); x.stroke();
  x.beginPath(); x.moveTo(cx + 60, 392); x.lineTo(cx + 88, 376); x.lineTo(cx + 84, 366); x.lineTo(cx + 56, 384); x.closePath(); x.fill(); st(2.5); x.stroke();
  st(2, 'rgba(140,90,50,.5)'); x.beginPath(); x.moveTo(cx - 40, 412); x.lineTo(cx + 40, 412); x.stroke();
  x.fillStyle = 'rgba(255,255,255,.55)'; rr(cx - 18, 426, 36, 28, 4); x.fill(); x.font = C.FONT(18); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#c0703a'; x.fillText('↑↑', cx, 441);
}
function doghouse() {
  const cx = 720, gy = 474;
  ell(cx, gy + 2, 70, 6, 'rgba(120,140,190,.25)');
  x.fillStyle = '#e8746a'; rr(cx - 50, 400, 100, gy - 400, 4); x.fill(); st(3); x.stroke();
  x.fillStyle = '#4a3b52'; x.beginPath(); x.moveTo(cx - 20, gy); x.lineTo(cx - 20, 436); x.arc(cx, 436, 20, Math.PI, 0); x.lineTo(cx + 20, gy); x.closePath(); x.fill(); st(2.5); x.stroke();
  x.fillStyle = '#7a4b3a'; x.beginPath(); x.moveTo(cx - 64, 408); x.lineTo(cx, 352); x.lineTo(cx + 64, 408); x.closePath(); x.fill(); st(3); x.stroke();
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(cx - 60, 404); x.lineTo(cx, 354); x.lineTo(cx + 60, 404); x.quadraticCurveTo(cx + 30, 392, cx, 376); x.quadraticCurveTo(cx - 30, 392, cx - 60, 404); x.closePath(); x.fill();
  x.fillStyle = '#fff3bf'; rr(cx - 22, 409, 44, 14, 4); x.fill(); st(2); x.stroke(); x.font = C.FONT(12); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#7a4b3a'; x.fillText('WOOF', cx, 416.5);
}
function snowman(t) {
  const cx = 828, gy = 476;
  ell(cx, gy, 40, 6, 'rgba(120,140,190,.25)');
  x.beginPath(); x.moveTo(cx - 20, 400); x.lineTo(cx - 46, 380); st(4.5, '#7a5a44'); x.stroke();
  circ(cx, 444, 33, '#ffffff', INK, 3); circ(cx, 390, 23, '#ffffff', INK, 3);
  [430, 448].forEach(yy => circ(cx, yy, 3.4, INK));
  [-8, 8].forEach(e => { if ((t + .7) % 4.4 > 4.25) { st(2); x.beginPath(); x.moveTo(cx + e - 3, 386); x.lineTo(cx + e + 3, 386); x.stroke(); } else circ(cx + e, 386, 3, INK); });
  x.beginPath(); x.moveTo(cx, 391); x.lineTo(cx - 16, 395); x.lineTo(cx, 398); x.closePath(); x.fillStyle = '#ff922b'; x.fill(); st(1.8); x.stroke();
  x.beginPath(); x.arc(cx + 2, 397, 7, .5, Math.PI - .5); st(2); x.stroke();
  x.fillStyle = '#e64980'; rr(cx - 20, 406, 40, 9, 4); x.fill(); st(2); x.stroke(); x.fillStyle = '#e64980'; rr(cx - 14, 410, 10, 26, 4); x.fill(); st(2); x.stroke();
  x.fillStyle = '#4c6ef5'; x.beginPath(); x.arc(cx, 374, 19, Math.PI, 0); x.closePath(); x.fill(); st(3); x.stroke(); circ(cx, 352, 5.5, '#ffffff', INK, 2);
}
function snowmanArmR() { const cx = 828; x.beginPath(); x.moveTo(cx + 20, 404); x.lineTo(cx + 46, 386); st(4.5, '#7a5a44'); x.stroke(); }
function sled() {
  const cx = 630, gy = 500;
  ell(cx, gy + 3, 70, 6, 'rgba(120,140,190,.25)');
  st(4, '#868e96'); x.beginPath(); x.moveTo(cx - 64, gy); x.lineTo(cx + 52, gy); x.quadraticCurveTo(cx + 72, gy, cx + 70, gy - 16); x.stroke();
  [-40, 0, 40].forEach(d => { x.beginPath(); x.moveTo(cx + d, gy); x.lineTo(cx + d, gy - 16); st(4, '#868e96'); x.stroke(); });
  x.fillStyle = '#e03131'; rr(cx - 62, gy - 28, 128, 14, 5); x.fill(); st(3); x.stroke();
  st(2, 'rgba(255,255,255,.6)'); [-30, 0, 30].forEach(d => { x.beginPath(); x.moveTo(cx + d, gy - 25); x.lineTo(cx + d, gy - 17); x.stroke(); });
  st(2.5, '#f08c00'); x.beginPath(); x.moveTo(cx + 66, gy - 22); x.quadraticCurveTo(cx + 92, gy - 4, cx + 84, gy + 10); x.stroke();
}
function snowfall(t, n = 22) {
  for (let i = 0; i < n; i++) { const sp = .04 + (i % 4) * .012, k = (hash(i + 700) + t * sp) % 1, sx = hash(i + 730) * W + Math.sin(t * .8 + i) * 12, sy = -10 + k * (H + 20);
    circ(sx, sy, 1.2 + (i % 3) * .7, 'rgba(255,255,255,.85)', 'rgba(140,160,210,.45)', .7); }
}
function truck(t, o = {}) { return T.truck(Object.assign({ t, dist: 0, moving: false, bx: BX, happy: true }, o)); }
function roofSnow(bx, hp = 0) { x.fillStyle = '#ffffff'; x.strokeStyle = 'rgba(29,53,87,.4)'; x.lineWidth = 1.5; const by = ROAD + 20 - hp;
  x.beginPath(); x.moveTo(bx - 68, by - 118); x.quadraticCurveTo(bx - 20, by - 134, bx + 30, by - 124); x.quadraticCurveTo(bx + 80, by - 136, bx + 118, by - 118); x.closePath(); x.fill(); x.stroke(); }

// ---------- the six hiding places ----------
// k: Kiki at (px, gy) scale s; c: spotlight centre; word: answer; bub: Kiki's bubble
const RND = [
  { pos: 'under', word: 'UNDER the bench!', small: 'under', k: [400, 473, .6], c: [400, 444], r: 80, ask: 'Where is Kiki?', bub: [400, 322], toet: 'Under the bench!' },
  { pos: 'in', word: 'IN the box!', small: 'in', k: [560, 429, .74], c: [560, 392], ask: 'Kiki? Where are you?', bub: [560, 300], toet: 'In the box!' },
  { pos: 'on', word: 'ON the doghouse!', small: 'on', k: [720, 360, .68], c: [720, 326], ask: 'Where is Kiki now?', bub: [690, 244], toet: 'On the doghouse!' },
  { pos: 'behind', word: 'BEHIND the snowman!', small: 'behind', k: [862, 474, .66], c: [850, 440], ask: 'Hmm… where is Kiki?', bub: [770, 300], toet: 'Behind the snowman!' },
  { pos: 'next', word: 'NEXT TO the sled!', small: 'next to', k: [742, 502, .72], c: [742, 470], r: 56, ask: 'Where did Kiki go?', bub: [780, 404], toet: 'Next to the sled!' },
  { pos: 'front', word: 'IN FRONT OF Toet!', small: 'in front of', k: [190, 512, .76], c: [190, 480], r: 50, ask: 'Where is Kiki? Hmm…', bub: [300, 392], toet: 'In front of me!' },
];
const HERE = ['Here I am!', 'Peekaboo!', 'Meow! Up here!', 'Here I am!', 'Meow! Hello!', 'Boo! Here I am!'];
const DONE = ['Found you, Kiki!', 'Found you!', 'Found you again!', 'There you are!', 'Found you!', 'Found you, Kiki!'];

// Kiki in round i; o.pop = little hop when found, o.mouth
function kiki(i, t, o = {}) {
  const [px, gy, s] = RND[i].k, pop = o.pop || 0;
  K.kitten(px, gy - pop * 8, t, s, { look: Math.sin(t * .9 + i) * .8, mouth: o.mouth || 0, flip: i === 4, tail: 2.2 });
}
// the whole garden with Kiki hidden in round i (i < 0: no Kiki in the garden)
function scene(c, i, o = {}) {
  const t = c.t;
  garden(t);
  bench(t); if (i === 0) kiki(0, t, o);
  boxBack(); if (i === 1) kiki(1, t, o); boxFront();
  doghouse(); if (i === 2) kiki(2, t, o);
  if (i === 3) kiki(3, t, o); snowman(t); snowmanArmR();
  sled(); if (i === 4) kiki(4, t, o);
  const hp = o.hop || 0;
  truck(t, Object.assign({ mouth: c.talk('toet'), hop: hp }, o.truck || {})); roofSnow(o.truck && o.truck.bx !== undefined ? o.truck.bx : BX, hp);
  if (o.onBox) K.kitten((o.truck && o.truck.bx !== undefined ? o.truck.bx : BX) + 40, ROAD + 20 - 120 - 4 - hp - (o.onBoxHop || 0), t, .6, { look: .5, mouth: c.talk('kiki'), tail: 2 });
  if (i === 5) kiki(5, t, o);
  snowfall(t);
}

// ---------- the little picture for each position word: a crate + a cat-dot ----------
function catDot(px, py, r) {
  [-1, 1].forEach(d => { x.fillStyle = ORANGE; x.beginPath(); x.moveTo(px + d * r * .85, py - r * .3); x.lineTo(px + d * r * .7, py - r * 1.25); x.lineTo(px + d * r * .15, py - r * .8); x.closePath(); x.fill(); st(2); x.stroke(); });
  circ(px, py, r, ORANGE, INK, 2.2); circ(px - r * .35, py - r * .1, r * .13, INK); circ(px + r * .35, py - r * .1, r * .13, INK);
  x.beginPath(); x.arc(px, py + r * .2, r * .25, .3, Math.PI - .3); st(1.6); x.stroke();
}
function crate(px, py, w = 64, h = 44) { x.fillStyle = '#c99a6a'; rr(px - w / 2, py - h / 2, w, h, 5); x.fill(); st(2.5); x.stroke(); st(1.5, 'rgba(110,70,40,.55)'); x.beginPath(); x.moveTo(px - w / 2 + 6, py); x.lineTo(px + w / 2 - 6, py); x.stroke(); }
function picto(pos, cx, cy) {
  const r = 15;
  if (pos === 'under') { x.fillStyle = '#c99a6a'; rr(cx - 40, cy - 30, 80, 12, 4); x.fill(); st(2.5); x.stroke(); [-32, 32].forEach(d => { rr(cx + d - 4, cy - 18, 8, 44, 3); x.fill(); st(2); x.stroke(); }); catDot(cx, cy + 10, r); }
  else if (pos === 'in') { catDot(cx, cy - 8, r); crate(cx, cy + 14, 66, 36); }
  else if (pos === 'on') { crate(cx, cy + 14, 66, 36); catDot(cx, cy - 20, r); }
  else if (pos === 'behind') { catDot(cx + 26, cy - 6, r); crate(cx - 4, cy + 10, 66, 44); }
  else if (pos === 'next') { crate(cx - 18, cy + 6, 56, 44); catDot(cx + 34, cy + 12, r); }
  else if (pos === 'front') { crate(cx, cy - 4, 66, 44); catDot(cx, cy + 20, r + 2); }
}
const CW = 176, CH = 140, CX = W - 40 - CW / 2, CY = 30 + CH / 2;
function hintCard(i, k) {
  if (k <= 0 || TB) return;
  const s = .7 + .3 * ease(clamp(k * 1.5));
  x.save(); x.globalAlpha = clamp(k * 2); x.translate(CX, CY); x.scale(s, s);
  x.fillStyle = '#fffaf2'; st(4); rr(-CW / 2, -CH / 2, CW, CH, 22); x.fill(); x.stroke();
  picto(RND[i].pos, 0, -14);
  x.font = C.FONT(28); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#d9480f'; x.fillText(RND[i].small, 0, 46);
  x.restore();
}
function pauseDots(u, QT, AT) {
  if (TB) return;
  const kp = clamp((u - QT - 1.3) / .3) * clamp((AT - .1 - u) / .2), cx = TXT_X, cy = 128;
  if (kp > 0) { x.save(); x.globalAlpha = kp; x.fillStyle = 'rgba(255,255,255,.94)'; st(3); rr(cx - 62, cy - 20, 124, 40, 20); x.fill(); x.stroke(); x.restore(); }
  for (let k = 0; k < 3; k++) { const a = QT + 1.5 + k * .9; if (u < a || u > AT - .1) continue;
    const kk = clamp((u - a) / .25); circ(cx - 34 + k * 34, cy, 9 * (.6 + .4 * ease(kk)), INK); }
}

const SEG = 15, QT = 3.4, AT = 8.2;
function roundShot(i) {
  const R = RND[i], pan = (R.c[0] - 480) / 600;
  return { d: SEG, draw: (u, c) => {
      const pop = u > AT && u < AT + 1.2 ? Math.abs(Math.sin((u - AT) * 5.2)) : 0;
      const hp = u > 12 && u < 13.2 ? Math.abs(Math.sin((u - 12) * 6)) * 6 : 0;
      scene(c, i, { pop, mouth: c.talk('kiki'), hop: hp });
      const k = win(u, AT, SEG - 2.6, .5);
      if (k > 0) { const [ax, ay] = R.c, Rr = lerp(460, R.r || 88, ease(clamp((u - AT) / .8)));
        x.save(); x.beginPath(); x.rect(0, 0, W, H); x.arc(ax, ay, Rr, 0, Math.PI * 2, true); x.fillStyle = `rgba(30,28,70,${(.55 * k).toFixed(3)})`; x.fill('evenodd');
        x.beginPath(); x.arc(ax, ay, Rr, 0, 7); x.globalAlpha = k; st(5, '#ffe27a'); x.stroke(); x.restore();
        if (u < AT + 1.6) C.sparkles(ax, ay, c.t, 8, 80, '#ffe27a'); }
    },
    after: (u) => { hintCard(i, win(u, QT, SEG - 2.8, .4)); pauseDots(u, QT, AT); },
    big: NOTB([['Can you find Kiki?', QT, AT - .1, TXT_X, 62, 48, '#e8590c'], [R.word, AT + .3, SEG - 2.7, TXT_X, 62, R.word.length > 17 ? 50 : 56, '#ffd43b']]),
    says: NOTB([['toet', R.ask, .5, 3.3, ...BB, 28], ['kiki', HERE[i], AT + .5, 11.6, ...R.bub, 27], ['toet', i === 5 ? R.toet : DONE[i], 12.0, 14.6, ...BB, 28]]),
    sfx: [[.5, 'honk', .18], [QT, 'twinkle:F6', .22], ...[0, 1, 2].map(k => [QT + 1.5 + k * .9, 'tick', .3]), [AT, 'peekaboo', .45, pan], [AT + .5, 'meow', .35, pan], [AT + .1, 'chime:' + ['F5', 'G5', 'A5', 'C6', 'D6', 'F6'][i], .35, pan], [12.0, 'tada', .25], [12.1, 'cheer', .14]] };
}

// ---------- recap: six cards ----------
function recap(u, t) {
  const k = clamp((u - .4) / .5) * clamp((13.4 - u) / .5); if (k <= 0 || TB) return;
  x.save(); x.globalAlpha = k; x.fillStyle = 'rgba(40,46,96,.93)'; x.fillRect(0, 0, W, H); x.restore();
  C.bigText('Where was Kiki?', W / 2, 66, k, 50, '#ffd43b');
  RND.forEach((r, i) => { const t0 = 1.6 + i * 1.5, q = clamp((u - t0) / .35); if (q <= 0) return; const on = u >= t0 && u < t0 + 1.5;
    const cx = 210 + (i % 3) * 270, cy = 226 + Math.floor(i / 3) * 180, s = (.6 + .4 * ease(q)) * (on ? 1.06 : 1);
    x.save(); x.globalAlpha = k * q; x.translate(cx, cy); x.scale(s, s); x.fillStyle = on ? '#fff3bf' : '#fffaf2'; st(4); rr(-112, -76, 224, 152, 24); x.fill(); x.stroke();
    picto(r.pos, 0, -16); x.font = C.FONT(34); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#d9480f'; x.fillText(r.small, 0, 50); x.restore(); });
}

St.episode({
  title: ['Where Is Kiki?', 70], sub: 'Can You Find It?', accent: '#e8590c', cardBg: '#fff6ee',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'kiki', shift: 0 },
  thumb: ['Where Is Kiki?', 'Can You Find It?'],
  shots: [
    // intro – Toet drives into the garden with Kiki on his box; Kiki jumps off to hide
    { d: 14, draw: (u, c) => {
        const k = ease(clamp((u - .8) / 4.2)), bx = lerp(-330, BX, k), jump = clamp((u - 11.2) / 1.2);
        scene(c, -1, { truck: { bx, moving: k < 1 && u > .8, dist: k * 420 }, onBox: jump <= 0 });
        if (jump > 0 && jump < 1) K.kitten(lerp(BX + 40, 420, jump), lerp(ROAD - 104, 520, jump) - Math.sin(jump * Math.PI) * 120, c.t, .6, { look: 1, tail: 4 });
      },
      says: [['kiki', "Let's play hide-and-seek!", 5.4, 8.0, BX + 120, 200, 28], ['toet', 'Can you help me find Kiki?', 8.3, 11.0, ...BB, 28], ['kiki', 'Close your eyes!', 11.2, 13.6, 420, 330, 27]],
      sfx: [[5.0, 'honk', .3], [5.4, 'meow', .3], [11.3, 'boing', .25], [12.4, 'tiptoe', .3]] },
    ...RND.map((_, i) => roundShot(i)),
    // recap
    { d: 14, draw: (u, c) => { scene(c, 5, {}); }, after: (u, c) => recap(u, c.t),
      sfx: [...RND.map((_, i) => [1.6 + i * 1.5, `chime:${['F5', 'G5', 'A5', 'C6', 'D6', 'F6'][i]}`, .4]), [11.0, 'tada', .3], [11.2, 'cheer', .22]] },
    // goodbye – Kiki hops ON Toet's box, they drive home
    { d: 14, draw: (u, c) => {
        const jump = clamp((u - .6) / 1.0), k = ease(clamp((u - 5.6) / 2.6)), bx = lerp(BX, 1180, k);
        scene(c, -1, { truck: { bx, moving: u > 5.6 && k < 1, dist: k * 900 }, onBox: jump >= 1, onBoxHop: 0 });
        if (jump < 1) { const [px, gy] = RND[5].k; K.kitten(lerp(px, BX + 40, jump), lerp(gy, ROAD - 104, jump) - Math.sin(jump * Math.PI) * 90, c.t, lerp(.8, .6, jump), { look: -.5, tail: 4 }); }
      },
      says: [['kiki', 'That was fun!', 1.8, 3.8, BX + 140, 200, 28], ['toet', 'Bye-bye!', 3.9, 5.5, ...BB, 28]],
      sfx: [[.6, 'boing', .25], [1.8, 'meow', .3], [5.6, 'honk', .35]] },
  ],
});
