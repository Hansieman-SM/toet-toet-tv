// Learning series #28 (THEMES #26) – Can You Find It? (December): Find the Match! Winter Pairs with The Big Four.
// A snowy savanna at a soft pink winter dusk (first stars, a sleepy crescent moon, snow-capped acacias, gently falling snow). Ella has a
// matching game: per round she holds up one picture card on the left and three cards pop up on the right – one is exactly the same,
// two are a little bit different (another colour, another pattern, something missing). "Which one is the same?" + slow 3-dot pause,
// then the twin card glows, a dotted line joins the pair and "The same!" + the pair word ("Two red mittens!").
// Rounds: mitten (heart), bobble hat (stripe + pompom), winter boot (fur top), snowman (hat + red scarf), gingerbread friend
// (3 buttons), sock (purple stripes). Recap grid of the six pairs, the friends wave bye-bye and walk off before the subscribe pill.
// Learning moment: visual matching – same / not the same, looking carefully at colours, patterns and details.
// New music pairs_long: gentle 4/4 'snow-globe stroll' in F – harmonium lead (new reed-organ tone), harp arpeggios, soft bass,
// brushes, sleigh-bell shimmer.
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, hash } = C;

const G = S.GROUND, ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo };
const INK = '#2a2440';
const TB = !!process.env.THUMBBG;
const NOTB = a => TB ? [] : a;
const POS = { elephant: [104, .6, true], lion: [300, .6, true], rhino: [706, .58, false], buffalo: [862, .58, false] };
const ORDER = ['elephant', 'lion', 'rhino', 'buffalo'];
const BUBX = { elephant: 160, lion: 330, rhino: 690, buffalo: 820 }, BUBY = 316;
const BLINK = { elephant: .8, lion: .2, rhino: 1.6, buffalo: 2.4 };
const hop = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;

// ---------- pink winter dusk on the savanna ----------
function sky(t) {
  const g = x.createLinearGradient(0, 0, 0, 380); g.addColorStop(0, '#8d8fd6'); g.addColorStop(.55, '#d9a7c7'); g.addColorStop(1, '#ffd6c4');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) { const px = hash(i + 3) * W, py = 10 + hash(i + 40) * 120, tw = .5 + .5 * Math.sin(t * 2.2 + i * 2.1);
    x.fillStyle = `rgba(255,250,230,${(.35 + .5 * tw).toFixed(3)})`; x.beginPath(); x.arc(px, py, 1.2 + tw, 0, 7); x.fill(); }
  // sleepy crescent moon (top right, outside the card area)
  x.save(); x.translate(900, 46); circ(0, 0, 30, 'rgba(255,245,200,.25)');
  x.fillStyle = '#fff3c4'; x.beginPath(); x.arc(0, 0, 20, .7, Math.PI * 2 - .7); x.arc(10, -6, 16, Math.PI * 2 - 1.0, 1.0, true); x.closePath(); x.fill();
  x.restore();
}
function acaciaSnow(px, py, s) {
  x.save(); x.translate(px, py); x.scale(s, s); x.strokeStyle = '#6d4f45'; x.lineCap = 'round';
  x.lineWidth = 9; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-4, -40, 4, -70); x.stroke();
  x.lineWidth = 5; x.beginPath(); x.moveTo(2, -55); x.quadraticCurveTo(-20, -70, -40, -82); x.moveTo(3, -62); x.quadraticCurveTo(25, -72, 42, -84); x.stroke();
  x.fillStyle = '#58806a'; x.beginPath(); x.ellipse(0, -92, 78, 15, 0, 0, 7); x.ellipse(-14, -100, 56, 11, 0, 0, 7); x.fill();
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(-6, -104, 60, 7, 0, 0, 7); x.ellipse(20, -100, 40, 6, 0, 0, 7); x.fill();
  x.restore();
}
function land(t) {
  S.setT(t);
  x.fillStyle = '#c9b8d9'; x.beginPath(); x.moveTo(0, 330);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 322 + Math.sin(i * .006 + 3) * 14); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  x.fillStyle = '#f1ebf7'; x.beginPath(); x.moveTo(0, 350);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 344 + Math.sin(i * .008 + 1) * 9 + Math.sin(i * .02) * 4); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  acaciaSnow(46, 356, .5); acaciaSnow(930, 360, .46); acaciaSnow(560, 350, .3);
  x.fillStyle = '#fbf8ff'; x.beginPath(); x.moveTo(0, 390);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 384 + Math.sin(i * .007 + 2) * 7); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  x.fillStyle = 'rgba(150,130,190,.25)'; x.beginPath(); x.ellipse(W / 2, G + 10, 620, 38, 0, 0, 7); x.fill();
}
function front() { x.fillStyle = '#ffffff'; x.fillRect(0, 500, W, 40); }
function snowfall(t, n = 34, a = .8) {
  for (let i = 0; i < n; i++) {
    const sp = 16 + hash(i + 3) * 20, r = 1.3 + hash(i + 9) * 2;
    const py = ((hash(i + 7) * (H + 30) + t * sp) % (H + 30)) - 15;
    const px = ((hash(i) * W + Math.sin(t * .7 + i * 1.7) * 16 - t * 4) % W + W) % W;
    x.fillStyle = `rgba(255,255,255,${(a * (.6 + hash(i + 1) * .4)).toFixed(3)})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill();
  }
}
function friends(t, o = {}) {
  ORDER.forEach(k => { const [px, s, fl] = POS[k], ov = o[k] || {};
    S.actor(ANI[k], ov.x ?? px, !!ov.moving, ov.act || 0, s, { flip: ov.flip ?? fl, blinkOff: BLINK[k], phase: BLINK[k], lift: ov.lift || 0 }); });
}

// ---------- the items (drawn around (0,0), about 90 px tall) ----------
const face = (cx, cy, s = 1, bl = false) => {
  x.strokeStyle = INK; x.lineWidth = 2 * s; x.lineCap = 'round';
  [-6, 6].forEach(ex => { if (bl) { x.beginPath(); x.moveTo(cx + ex * s - 2.6 * s, cy); x.lineTo(cx + ex * s + 2.6 * s, cy); x.stroke(); } else { circ(cx + ex * s, cy, 2.6 * s, INK); circ(cx + ex * s + .8 * s, cy - .9 * s, .8 * s, '#fff'); } });
  x.beginPath(); x.arc(cx, cy + 4 * s, 4 * s, .3, Math.PI - .3); x.stroke();
  x.fillStyle = 'rgba(255,110,140,.5)'; [-11, 11].forEach(ex => { x.beginPath(); x.arc(cx + ex * s, cy + 5 * s, 2.4 * s, 0, 7); x.fill(); });
};
function heartP(hx, hy, r) { x.beginPath(); x.moveTo(hx, hy + r * .9); x.bezierCurveTo(hx - r * 1.5, hy - r * .1, hx - r * .8, hy - r * 1.2, hx, hy - r * .45); x.bezierCurveTo(hx + r * .8, hy - r * 1.2, hx + r * 1.5, hy - r * .1, hx, hy + r * .9); }
function starP(sx, sy, r1, r2) { x.beginPath(); for (let k = 0; k < 10; k++) { const an = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? r2 : r1; x.lineTo(sx + Math.cos(an) * r, sy + Math.sin(an) * r); } x.closePath(); }
// v: variant object
function mitten(v, bl) {
  const body = () => { x.beginPath(); x.moveTo(-22, -22); x.lineTo(-24, 18); x.quadraticCurveTo(-25, 44, 0, 44); x.quadraticCurveTo(24, 44, 23, 20);
    x.lineTo(23, 8); x.quadraticCurveTo(38, 2, 37, -10); x.quadraticCurveTo(35, -20, 24, -12); x.lineTo(23, -22); x.closePath(); };
  body(); x.fillStyle = v.col; x.fill(); x.strokeStyle = INK; x.lineWidth = 3; x.lineJoin = 'round'; x.stroke();
  x.fillStyle = '#fff'; if (v.mark === 'heart') { heartP(-2, 26, 9); x.fill(); x.stroke(); } else { starP(-2, 26, 11, 5); x.fill(); x.stroke(); }
  x.fillStyle = '#fff'; rr(-26, -40, 52, 20, 7); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(42,36,64,.25)'; x.lineWidth = 1.6; for (let k = -18; k <= 18; k += 7) { x.beginPath(); x.moveTo(k, -37); x.lineTo(k, -23); x.stroke(); }
  face(-2, 2, 1, bl);
}
function hat(v, bl) {
  x.strokeStyle = INK; x.lineWidth = 3; x.lineJoin = 'round';
  x.fillStyle = v.col; x.beginPath(); x.moveTo(-40, 26); x.quadraticCurveTo(-42, -34, 0, -36); x.quadraticCurveTo(42, -34, 40, 26); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = v.stripe; x.beginPath(); x.moveTo(-41, -2); x.lineTo(41, -2); x.lineTo(41, 10); x.lineTo(-41, 10); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = '#fff'; rr(-46, 22, 92, 20, 8); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(42,36,64,.25)'; x.lineWidth = 1.6; for (let k = -38; k <= 38; k += 8) { x.beginPath(); x.moveTo(k, 25); x.lineTo(k, 39); x.stroke(); }
  if (v.pom) { circ(0, -42, 14, '#fff', INK, 3); }
  face(0, -18, 1, bl);
}
function boot(v, bl) {
  x.strokeStyle = INK; x.lineWidth = 3; x.lineJoin = 'round';
  x.fillStyle = v.col; x.beginPath(); x.moveTo(-26, -34); x.lineTo(-24, 22); x.quadraticCurveTo(-26, 42, -6, 42); x.lineTo(34, 42); x.quadraticCurveTo(46, 42, 42, 28); x.quadraticCurveTo(36, 16, 14, 14); x.lineTo(16, -34); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = '#5c3d2e'; rr(-28, 38, 74, 9, 4); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(42,36,64,.4)'; x.lineWidth = 2; [-12, 0].forEach(ly => { x.beginPath(); x.moveTo(-8, ly); x.lineTo(10, ly + 4); x.stroke(); });
  if (v.fur) { x.fillStyle = '#fff8ec'; x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); for (let k = 0; k <= 6; k++) { const px = -30 + k * 8; x.arc(px, -36, 7, Math.PI, 0); } x.lineTo(20, -28); x.lineTo(-30, -28); x.closePath(); x.fill(); x.stroke(); }
  face(-5, 6, 1, bl);
}
function snowman(v, bl) {
  x.strokeStyle = INK; x.lineWidth = 3;
  circ(0, 22, 26, '#fff', INK, 3); circ(0, -18, 19, '#fff', INK, 3);
  [12, 26].forEach(by => circ(0, by, 3, INK));
  x.fillStyle = v.scarf; x.beginPath(); rr(-20, -4, 40, 9, 4); x.fill(); x.stroke(); rr(8, 0, 9, 22, 3); x.fill(); x.stroke();
  x.fillStyle = '#ff922b'; x.beginPath(); x.moveTo(0, -16); x.lineTo(14, -13); x.lineTo(0, -11); x.closePath(); x.fill(); x.stroke();
  face(0, -22, .85, bl);
  if (v.hat) { x.fillStyle = '#343a40'; rr(-18, -40, 36, 5, 2); x.fill(); x.stroke(); rr(-11, -58, 22, 19, 3); x.fill(); x.stroke(); }
}
function ginger(v, bl) {
  x.strokeStyle = INK; x.lineWidth = 3; x.lineJoin = 'round';
  x.fillStyle = '#c8823f';
  x.beginPath(); circ(0, -26, 16, '#c8823f', INK, 3);
  x.beginPath(); x.moveTo(-12, -12); x.lineTo(-30, -6); x.quadraticCurveTo(-38, 2, -28, 6); x.lineTo(-14, 4); x.lineTo(-16, 34); x.quadraticCurveTo(-16, 42, -6, 40); x.lineTo(0, 26);
  x.lineTo(6, 40); x.quadraticCurveTo(16, 42, 16, 34); x.lineTo(14, 4); x.lineTo(28, 6); x.quadraticCurveTo(38, 2, 30, -6); x.lineTo(12, -12); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.beginPath(); x.moveTo(-32, -2); x.lineTo(-24, -2); x.moveTo(24, -2); x.lineTo(32, -2); x.moveTo(-12, 34); x.lineTo(-6, 36); x.moveTo(12, 34); x.lineTo(6, 36); x.stroke();
  for (let k = 0; k < v.buttons; k++) circ(0, -2 + k * 10, 3.2, v.btn, INK, 1.5);
  if (v.bow) { x.fillStyle = '#e63946'; x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(0, -10); x.lineTo(-10, -15); x.lineTo(-10, -5); x.closePath(); x.moveTo(0, -10); x.lineTo(10, -15); x.lineTo(10, -5); x.closePath(); x.fill(); x.stroke(); }
  face(0, -28, .8, bl);
}
function sock(v, bl) {
  const body = () => { x.beginPath(); x.moveTo(-16, -40); x.lineTo(-16, 16); x.quadraticCurveTo(-16, 42, 8, 42); x.lineTo(28, 42); x.quadraticCurveTo(42, 42, 40, 28); x.quadraticCurveTo(38, 16, 22, 14); x.lineTo(16, 14); x.lineTo(16, -40); x.closePath(); };
  body(); x.fillStyle = '#fff'; x.fill();
  x.save(); body(); x.clip(); x.fillStyle = v.col;
  if (v.pat === 'stripes') for (let k = 0; k < 6; k++) x.fillRect(-20, -34 + k * 14, 70, 7);
  else for (let k = 0; k < 14; k++) circ(-10 + (k % 3) * 11 + (Math.floor(k / 3) % 2) * 5, -30 + Math.floor(k / 3) * 15, 3.4, v.col);
  x.restore();
  x.strokeStyle = INK; x.lineWidth = 3; x.lineJoin = 'round'; body(); x.stroke();
  x.fillStyle = v.col; rr(-19, -46, 38, 10, 4); x.fill(); x.stroke();
  x.fillStyle = 'rgba(255,255,255,.95)'; rr(-12, -16, 24, 20, 8); x.fill();
  face(0, -8, .8, bl);
}

// ---------- rounds ----------
// ref = the card Ella holds; opts = 3 variants, ans = index of the twin; word = pair word; say = [who, line]
const RND = [
  { fn: mitten, name: 'Mitten', ref: { col: '#e63946', mark: 'heart' }, opts: [{ col: '#1c7ed6', mark: 'heart' }, { col: '#e63946', mark: 'heart' }, { col: '#e63946', mark: 'star' }], ans: 1,
    pair: 'Two red mittens!', col: '#e63946', say: ['lion', 'A heart on both!'], note: 'C6' },
  { fn: hat, name: 'Bobble hat', ref: { col: '#1c7ed6', stripe: '#fff', pom: true }, opts: [{ col: '#1c7ed6', stripe: '#fff', pom: true }, { col: '#1c7ed6', stripe: '#fff', pom: false }, { col: '#2f9e44', stripe: '#fff', pom: true }], ans: 0,
    pair: 'Two blue hats!', col: '#1c7ed6', say: ['rhino', 'Both have a pompom!'], note: 'D6' },
  { fn: boot, name: 'Boot', ref: { col: '#a0522d', fur: true }, opts: [{ col: '#e63946', fur: true }, { col: '#a0522d', fur: false }, { col: '#a0522d', fur: true }], ans: 2,
    pair: 'Two cozy boots!', col: '#a0522d', say: ['buffalo', 'Fluffy on top!'], note: 'E6' },
  { fn: snowman, name: 'Snowman', ref: { scarf: '#e63946', hat: true }, opts: [{ scarf: '#2f9e44', hat: true }, { scarf: '#e63946', hat: false }, { scarf: '#e63946', hat: true }], ans: 2,
    pair: 'Two snowmen!', col: '#4dabf7', say: ['elephant', 'Red scarf and a hat!'], note: 'F6' },
  { fn: ginger, name: 'Gingerbread', ref: { buttons: 3, btn: '#2f9e44', bow: false }, opts: [{ buttons: 2, btn: '#2f9e44', bow: false }, { buttons: 3, btn: '#2f9e44', bow: false }, { buttons: 3, btn: '#2f9e44', bow: true }], ans: 1,
    pair: 'Two gingerbread friends!', col: '#c8823f', say: ['lion', 'Three buttons each!'], note: 'G6' },
  { fn: sock, name: 'Sock', ref: { col: '#9b5de5', pat: 'stripes' }, opts: [{ col: '#9b5de5', pat: 'stripes' }, { col: '#9b5de5', pat: 'dots' }, { col: '#2f9e44', pat: 'stripes' }], ans: 0,
    pair: 'Two purple socks!', col: '#9b5de5', say: ['rhino', 'Stripes, stripes!'], note: 'A6' },
];
const CY = TB ? 246 : 202, REF = [170, CY], OPT = [[470, CY], [640, CY], [810, CY]], CW = 140, CH = 150;
const POP0 = .5, POPO = [1.7, 2.3, 2.9], QT = 3.6, ANS = 8.8, SEG = 15;
const QY = 50;
function card(cx, cy, k, fn, v, t, o = {}) {
  if (k <= 0) return;
  const s = (.6 + .4 * ease(clamp(k))) + Math.sin(clamp(k) * Math.PI) * .12;
  x.save(); x.translate(cx, cy + (o.dy || 0)); x.scale(s * (o.sc || 1), s * (o.sc || 1)); x.rotate(o.rot || 0); x.globalAlpha *= clamp(k * 2) * (o.a ?? 1);
  if (o.glow) { x.fillStyle = `rgba(255,224,102,${(.7 * o.glow).toFixed(3)})`; rr(-CW / 2 - 12, -CH / 2 - 12, CW + 24, CH + 24, 26); x.fill(); }
  x.fillStyle = 'rgba(42,36,64,.18)'; rr(-CW / 2 + 4, -CH / 2 + 6, CW, CH, 18); x.fill();
  x.fillStyle = o.refCard ? '#fff6e0' : '#ffffff'; x.strokeStyle = o.refCard ? '#e8590c' : INK; x.lineWidth = o.refCard ? 5 : 3.5; rr(-CW / 2, -CH / 2, CW, CH, 18); x.fill(); x.stroke();
  x.save(); x.translate(0, 2); fn(v, o.bl); x.restore();
  if (o.check) { x.save(); x.translate(CW / 2 - 14, -CH / 2 + 14); x.scale(o.check, o.check); circ(0, 0, 17, '#2f9e44', INK, 3); x.strokeStyle = '#fff'; x.lineWidth = 5; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(-8, 0); x.lineTo(-2, 7); x.lineTo(9, -6); x.stroke(); x.restore(); }
  x.restore();
}
// dotted arc joining the reference card and its twin
function link(k, toX, t) {
  if (k <= 0) return;
  const x0 = REF[0] + CW / 2 - 6, x1 = toX - CW / 2 + 6, y0 = REF[1] - 40, cxm = (x0 + x1) / 2, cy = y0 - 70;
  x.save(); x.strokeStyle = '#ff922b'; x.lineWidth = 5; x.lineCap = 'round'; x.setLineDash([2, 12]); x.lineDashOffset = -t * 30;
  x.beginPath(); const n = 30; for (let i = 0; i <= n * k; i++) { const u = i / n; x.lineTo((1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cxm + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cy + u * u * y0); } x.stroke(); x.restore();
}
function dots(u, c) {
  if (TB) return;
  const kp = clamp((u - QT - 1.5) / .3) * clamp((ANS - .1 - u) / .2);
  if (kp > 0) { x.save(); x.globalAlpha = kp; x.fillStyle = 'rgba(255,255,255,.92)'; x.strokeStyle = '#1d3557'; x.lineWidth = 3; rr(W / 2 + 80 - 62, 284, 124, 40, 20); x.fill(); x.stroke(); x.restore(); }
  for (let k = 0; k < 3; k++) { const a = QT + 1.6 + k * .8; if (u < a || u > ANS - .1) continue;
    const kk = clamp((u - a) / .25), r = 9 * (.6 + .4 * ease(kk)) * (1 + .1 * Math.sin(c.t * 6 + k));
    C.ell(W / 2 + 80 - 34 + k * 34, 304, r, r, '#1d3557'); }
}
function roundShot(i) {
  const R = RND[i];
  return { d: SEG, draw: (u, c) => {
      sky(c.t); land(c.t);
      const hopOn = u > ANS && u < ANS + 1.4;
      friends(c.t, Object.fromEntries(ORDER.map(k => [k, { lift: hopOn ? hop(c.t + BLINK[k], 5, 7) : 0, act: c.talk(k) > 0 ? (k === 'elephant' ? .14 : .45 * c.talk(k)) : (k === 'elephant' && u < 2.6 ? .9 : 0) }])));
      front(); snowfall(c.t, 26, .7);
      const bl = (c.t % 4.1) > 3.95;
      card(REF[0], REF[1], clamp((u - POP0) / .4), R.fn, R.ref, c.t, { refCard: true, bl, dy: Math.sin(c.t * 1.6) * 2 });
      const rk = clamp((u - ANS) / .5);
      R.opts.forEach((v, j) => { const k = clamp((u - POPO[j]) / .4), win2 = j === R.ans;
        card(OPT[j][0], OPT[j][1], k, R.fn, v, c.t, { bl, a: !win2 && u > ANS ? 1 - .6 * rk : 1, glow: win2 && u > ANS ? (.6 + .4 * Math.sin(c.t * 5)) * rk : 0, check: win2 && u > ANS ? ease(rk) : 0,
          rot: win2 && u > ANS && u < ANS + 1.2 ? Math.sin(c.t * 14) * .05 : 0, sc: win2 && u > ANS ? 1 + .06 * ease(rk) : 1, dy: Math.sin(c.t * 1.6 + j) * 2 }); });
      link(clamp((u - ANS - .2) / .8), OPT[R.ans][0], c.t);
      if (u > ANS && u < ANS + 1.4) C.sparkles(OPT[R.ans][0], OPT[R.ans][1], c.t, 10, 70);
    },
    after: dots,
    big: NOTB([[`Find the match!`, POP0 + .2, QT - .15, W / 2 + 80, QY, 46, '#e8590c'], ['Which one is the same?', QT, ANS - .15, W / 2 + 80, QY, 46, '#ff922b'],
               ['The same!', ANS + .2, ANS + 2.2, W / 2 + 80, QY, 54, '#2f9e44'], [R.pair, ANS + 2.3, SEG - .4, W / 2 + 80, QY, 46, R.col]]),
    says: NOTB([[R.say[0], R.say[1], 11.4, 14.2, BUBX[R.say[0]], BUBY, 28]]),
    sfx: [[POP0, `chime:${R.note}`, .4, -.5], [POP0, 'pop', .2], ...POPO.map((a, j) => [a, 'pop', .25, .1 + j * .2]), [QT, 'twinkle:E6', .25],
          ...[0, 1, 2].map(k => [QT + 1.6 + k * .8, 'tick', .3]), [ANS, `chime:${R.note}`, .5, .3], [ANS + .2, 'tada', .35], [ANS + .4, 'cheer', .22], [ANS + .3, 'whoosh', .15],
          [11.4, { lion: 'roar', rhino: 'snort', buffalo: 'bellow', elephant: 'trumpet' }[R.say[0]], .14]] };
}

St.episode({
  title: ['Find the Match!', 66], sub: 'Can You Find It?', accent: '#e8590c', cardBg: '#fff6ee',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'pairs', shift: 0 },
  shots: [
    // 0 – pink winter dusk, the friends walk in; Ella has a matching game
    { d: 13, draw: (u, c) => {
        sky(c.t); land(c.t);
        const o = {};
        ORDER.forEach((k, i) => { const [px, , fl] = POS[k], a = 4.0 + i * .35, kk = ease(clamp((u - a) / 3.0)), from = fl ? -220 : 1180;
          o[k] = { x: lerp(from, px, kk), moving: kk > 0 && kk < 1, lift: u > 11.2 ? hop(c.t + i, 5, 6) : 0, act: c.talk(k) > 0 ? (k === 'elephant' ? .14 : .45 * c.talk(k)) : 0 }; });
        friends(c.t, o); front(); snowfall(c.t);
      },
      says: [['elephant', "Let's play a matching game!", 7.4, 9.8, BUBX.elephant + 60, BUBY, 28], ['lion', 'Find the same one!', 10.0, 12.6, BUBX.lion, BUBY, 28]],
      sfx: [[4.2, 'tiptoe', .2], [5.0, 'bump', .15], [7.4, 'trumpet', .18], [10.0, 'roar', .14], [11.2, 'cheer', .25]] },
    ...RND.map((_, i) => roundShot(i)),
    // recap: the six pairs; bye-bye (everybody walks off before the subscribe pill)
    { d: 21, draw: (u, c) => {
        sky(c.t); land(c.t);
        const ex = ease(clamp((u - 14.0) / 3.0)), exm = u > 14.0 && ex < 1, o = {};
        ORDER.forEach((k, i) => { const [px, , fl] = POS[k];
          o[k] = { x: lerp(px, fl ? px - 560 : px + 560, ex), flip: u > 14.0 ? !fl : fl, moving: exm, lift: u > 9.6 && u < 11.8 ? hop(c.t + i, 5, 7) : 0, act: c.talk(k) > 0 ? (k === 'elephant' ? .14 : .45 * c.talk(k)) : 0 }; });
        friends(c.t, o); front(); snowfall(c.t);
      },
      after: (u, c) => {
        const k = win(u, .6, 9.2, .5); if (k <= 0) return;
        x.save(); x.globalAlpha = k; x.fillStyle = 'rgba(255,250,244,.97)'; x.strokeStyle = '#1d3557'; x.lineWidth = 4; rr(150, 16, 660, 300, 30); x.fill(); x.stroke(); x.restore();
        C.bigText('Pairs!', W / 2, 48, k, 42, '#e8590c');
        RND.forEach((R, i) => { const kk = clamp((u - 1.2 - i * .9) / .4) * k; if (kk <= 0) return;
          const cx = 260 + (i % 3) * 220, cy = 130 + Math.floor(i / 3) * 118, s = .6;
          [-45, 45].forEach(dx => { x.save(); x.globalAlpha = kk; x.translate(cx + dx, cy); x.scale(s * (.7 + .3 * ease(kk)), s * (.7 + .3 * ease(kk)));
            x.fillStyle = '#fff'; x.strokeStyle = INK; x.lineWidth = 4; rr(-CW / 2, -CH / 2, CW, CH, 18); x.fill(); x.stroke(); R.fn(R.ref, false); x.restore(); });
          C.bigText('=', cx, cy, kk, 34, '#ff922b'); });
      },
      says: [['elephant', 'You found all the pairs!', 9.8, 12.2, BUBX.elephant + 60, BUBY, 28], ['rhino', 'Bye-bye, friends!', 12.2, 14.2, BUBX.rhino, BUBY, 28]],
      sfx: [...RND.map((R, i) => [1.2 + i * .9, `chime:${R.note}`, .35, -.5 + i * .2]), [9.8, 'trumpet', .18], [10.0, 'cheer', .3], [12.2, 'snort', .16], [14.2, 'tiptoe', .2], [15.0, 'tiptoe', .2]] },
  ],
});
