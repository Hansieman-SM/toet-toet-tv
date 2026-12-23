// The Big Four – Present Shapes (English story episode, Christmas Eve). A soft lilac-pink Christmas Eve dusk on the snowy savanna;
// the big acacia is decorated with a string of little lights and a star. Under it lie four wrapped presents, each a different SHAPE.
// One by one a friend picks up a present, it floats into a soft spotlight and we ask slowly, with a 3-dot pause: "What shape is it?"
// Boris – a BALL (gold, "It rolls!"), Ella – a BOX (red, "It has corners!"), Nico – a TUBE (striped, "It rolls too!"),
// Leo – a CONE (green, "It's pointy!"). Each present goes onto a little snowy wooden plank.
// Then Ella: "Let's build something!" – box at the bottom, tube in the middle, cone on top… "What is it?" – "A Christmas tree!",
// the dots on the cone light up, and Boris's golden ball goes on the very top. The sky turns to night, stars, "Merry Christmas!"
// Recap card BALL / BOX / TUBE / CONE, bye-bye, the friends walk off before the subscribe pill.
// Learning moments: 3D shapes (ball, box, tube, cone), what rolls and what doesn't, building together.
// New music shapetree_long (lib/audio_shapetree.py): lilting 6/8 in F – bouzouki-like lead (new), crotales (new), bowed pad,
// plucked bass; new sfx boxclunk, crinkle.
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, hash, rr } = C;
const ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo };
const INK = '#1d3557', G = S.GROUND;
const TB = !!process.env.THUMBBG;
const NOTB = a => TB ? [] : a;

const SC = { elephant: .6, lion: .56, rhino: .56, buffalo: .56 };
const HOFF = { elephant: 82, lion: 58, rhino: 78, buffalo: 74 };
const BLINK = { elephant: .8, lion: .2, rhino: 1.6, buffalo: 2.4 };
const STAND = { lion: [82, true], rhino: [192, true], elephant: [776, false], buffalo: [880, false] };
const HBY = { lion: 300, rhino: 300, elephant: 268, buffalo: 296 };
const QY = 70, SPX = 480, SPY = 238;
const say = (c, who, k = .45) => { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * k) : 0; };
const hopH = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;
const ell = (cx, cy, rx, ry, f, s, lw = 3) => C.ell(cx, cy, rx, ry, f, s, lw);
const arcP = (a, b, h, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k) - Math.sin(k * Math.PI) * h];
const standHead = who => STAND[who][0] + (STAND[who][1] ? 1 : -1) * HOFF[who] * SC[who];

// ---------- Christmas Eve sky; nk 0 = dusk, 1 = night ----------
function sky(t, nk) {
  const g = x.createLinearGradient(0, 0, 0, 340);
  g.addColorStop(0, C.mix('#9d8fd6', '#2b2d5c', nk)); g.addColorStop(.6, C.mix('#e5b8d6', '#5a4f8f', nk)); g.addColorStop(1, C.mix('#ffd9c2', '#8a79b8', nk));
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) { const a = hash(i + 7) * W, b = 20 + hash(i + 40) * 230, tw = .5 + .5 * Math.sin(t * 2 + i);
    const k = clamp(.25 + nk) * (i < 10 ? 1 : nk) * (.4 + .6 * tw); if (k <= .02) continue; ell(a, b, 1.6 + hash(i) * 1.4, 1.6 + hash(i) * 1.4, `rgba(255,251,230,${k})`); }
  // crescent moon
  x.save(); x.globalAlpha = .7 + .3 * nk; ell(130, 86, 44, 44, 'rgba(255,244,214,.25)');
  x.fillStyle = '#fff4d6'; x.beginPath(); x.arc(130, 86, 30, .6, Math.PI * 2 - .6 + .001); x.arc(144, 80, 25, Math.PI * 2 - .9, .9, true); x.closePath(); x.fill(); x.restore();
  for (let i = 0; i < 3; i++) { const px = ((hash(i + 3) * 1200 - t * (4 + i * 2)) % 1200 + 1200) % 1200 - 120, py = 60 + hash(i + 11) * 70;
    x.fillStyle = `rgba(255,240,250,${.7 - .4 * nk})`; x.beginPath(); [[0, 0, 18], [22, -9, 24], [46, 0, 18]].forEach(([a, b, r]) => { x.moveTo(px + a + r, py + b); x.arc(px + a, py + b, r, 0, 7); }); x.fill(); }
}
function snowyAcacia(px, py, s) {
  S.acacia(px, py, s);
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(px - 6 * s, py - 104 * s, 62 * s, 8 * s, 0, 0, 7); x.ellipse(px + 22 * s, py - 101 * s, 36 * s, 6 * s, 0, 0, 7); x.fill();
}
const LIGHTC = ['#ff6b6b', '#ffd43b', '#69db7c', '#74c0fc', '#f783ac'];
function bigAcacia(t, nk) {
  const px = 480, py = 360, s = .62;
  snowyAcacia(px, py, s);
  // string of little lights hanging under the canopy
  x.strokeStyle = 'rgba(60,60,80,.6)'; x.lineWidth = 1.5; x.beginPath();
  for (let k = 0; k <= 24; k++) { const q = k / 24, a = lerp(px - 74, px + 84, q), b = py - 92 * s * 1.0 + Math.sin(q * Math.PI * 3) * 6 + 4; k ? x.lineTo(a, b) : x.moveTo(a, b); } x.stroke();
  for (let k = 0; k < 13; k++) { const q = (k + .5) / 13, a = lerp(px - 74, px + 84, q), b = py - 92 * s + Math.sin(q * Math.PI * 3) * 6 + 8;
    const on = .55 + .45 * Math.sin(t * 2.4 + k * 1.3); ell(a, b, 7 + 3 * nk, 7 + 3 * nk, `rgba(255,240,200,${.25 * on * (.5 + nk)})`); ell(a, b, 3.6, 4.4, LIGHTC[k % 5], INK, 1.2); }
  // star on top
  const sy = py - 120 * s, sk = 1 + .06 * Math.sin(t * 2);
  ell(px, sy, 18 + 8 * nk, 18 + 8 * nk, `rgba(255,236,150,${.35 + .3 * nk})`);
  star(px, sy, 13 * sk, '#ffd43b');
}
function star(cx, cy, r, col) {
  x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; x.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); }
  x.closePath(); x.fillStyle = col; x.fill(); x.strokeStyle = '#e67700'; x.lineWidth = 2; x.stroke();
}
function land(t, nk) {
  S.mountain();
  x.fillStyle = C.mix('#ece4f4', '#9c93c4', nk * .6); x.beginPath(); x.moveTo(0, 342);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 330 + Math.sin(i * .012 + 1) * 7); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  snowyAcacia(760, 352, .4); snowyAcacia(210, 350, .38);
  x.fillStyle = C.mix('#fbf8ff', '#c8c0e6', nk * .6); x.beginPath(); x.moveTo(0, 384);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 376 + Math.sin(i * .008 + .5) * 8); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  bigAcacia(t, nk);
  snowyAcacia(36, 398, .95); snowyAcacia(934, 402, .8);
  ell(W / 2, G + 12, 640, 40, C.mix('#f1ebf8', '#b9b0dc', nk * .6));
  // the snowy wooden plank where the presents go
  x.fillStyle = '#b07a45'; x.strokeStyle = INK; x.lineWidth = 3; rr(276, PLY, 408, 16, 6); x.fill(); x.stroke();
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(480, PLY + 1, 196, 4, 0, 0, 7); x.fill();
  [300, 660].forEach(a => { x.fillStyle = '#8a5a2e'; rr(a - 8, PLY + 16, 16, 20, 4); x.fill(); x.stroke(); });
  if (nk > 0) { x.fillStyle = `rgba(30,25,70,${.28 * nk})`; x.fillRect(0, 0, W, H); }
}
function flakes(t, n = 18, k = 1) {
  if (k <= 0) return;
  for (let i = 0; i < n; i++) { const sp = 12 + hash(i + 2) * 10, r = 1.4 + hash(i + 4) * 1.8;
    const fx = (hash(i + 30) * (W + 40) + Math.sin(t * .7 + i) * 14) - 20, fy = ((hash(i + 8) * 600 + t * sp) % 600) - 30;
    ell(fx, fy, r, r, `rgba(255,255,255,${.9 * k})`, `rgba(110,110,170,${.35 * k})`, 1); }
}
const PLY = 498;                                   // top of the plank
function scene(t, nk = 0) { S.setT(t); sky(t, nk); land(t, nk); }

// ---------- the four presents (cx, cy = centre of the shape) ----------
function bow(cx, cy, s, col) {
  x.save(); x.translate(cx, cy); x.scale(s, s); x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = 2.5;
  x.beginPath(); x.ellipse(-11, -6, 12, 7, -.5, 0, 7); x.fill(); x.stroke(); x.beginPath(); x.ellipse(11, -6, 12, 7, .5, 0, 7); x.fill(); x.stroke();
  ell(0, -2, 5, 5, col, INK, 2.5); x.restore();
}
// BALL: gold sphere, red ribbon cross that turns when it rolls (o.rot)
function ball(cx, cy, s, t, o = {}) {
  const r = 46 * s;
  x.save(); x.translate(cx, cy);
  ell(0, 0, r, r, '#ffd43b', INK, 3.5);
  x.save(); x.beginPath(); x.arc(0, 0, r - 1.5, 0, 7); x.clip(); x.rotate(o.rot || 0);
  x.fillStyle = '#e03131'; x.fillRect(-r, -6 * s, 2 * r, 12 * s); x.fillRect(-6 * s, -r, 12 * s, 2 * r);
  x.fillStyle = 'rgba(255,255,255,.35)'; for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + .5; ell(Math.cos(a) * r * .6, Math.sin(a) * r * .6, 3 * s, 3 * s, 'rgba(255,250,220,.7)'); }
  x.restore();
  ell(-r * .35, -r * .4, r * .25, r * .16, 'rgba(255,255,255,.6)');
  x.beginPath(); x.arc(0, 0, r, 0, 7); x.strokeStyle = INK; x.lineWidth = 3.5; x.stroke();
  if (!o.noBow) bow(Math.sin(o.rot || 0) * r, -Math.cos(o.rot || 0) * r, s, '#e03131');
  x.restore();
}
// BOX: red cube with a green ribbon
function box(cx, cy, s, t, o = {}) {
  const w = 84 * s, d = 22 * s;
  x.save(); x.translate(cx, cy); x.rotate(o.tilt || 0);
  x.strokeStyle = INK; x.lineWidth = 3.5; x.lineJoin = 'round';
  // right side
  x.fillStyle = '#b02525'; x.beginPath(); x.moveTo(w / 2, -w / 2); x.lineTo(w / 2 + d, -w / 2 - d); x.lineTo(w / 2 + d, w / 2 - d); x.lineTo(w / 2, w / 2); x.closePath(); x.fill(); x.stroke();
  // top
  x.fillStyle = '#ff6b6b'; x.beginPath(); x.moveTo(-w / 2, -w / 2); x.lineTo(-w / 2 + d, -w / 2 - d); x.lineTo(w / 2 + d, -w / 2 - d); x.lineTo(w / 2, -w / 2); x.closePath(); x.fill(); x.stroke();
  // front
  x.fillStyle = '#e03131'; x.fillRect(-w / 2, -w / 2, w, w); x.strokeRect(-w / 2, -w / 2, w, w);
  // ribbon
  x.fillStyle = '#40c057'; x.fillRect(-5 * s, -w / 2, 10 * s, w); x.fillRect(-w / 2, -5 * s, w, 10 * s);
  x.beginPath(); x.moveTo(-5 * s + d * .5, -w / 2 - d * .5 - 4 * s); x.lineTo(5 * s + d * .5, -w / 2 - d * .5 - 4 * s); x.lineTo(5 * s, -w / 2); x.lineTo(-5 * s, -w / 2); x.fill();
  x.lineWidth = 2; x.strokeRect(-5 * s, -w / 2, 10 * s, w); x.strokeRect(-w / 2, -5 * s, w, 10 * s);
  // little stars on the paper
  [[-26, -26], [24, -26], [-26, 24], [24, 24]].forEach(([a, b]) => { x.save(); x.translate(a * s, b * s); x.scale(s, s); star(0, 0, 6, '#ffe066'); x.restore(); });
  if (!o.noBow) bow(d * .5, -w / 2 - d * .5 - 4 * s, s, '#40c057');
  x.restore();
}
// TUBE: upright cylinder (o.lying = on its side), cream with blue stripes; o.roll shifts the stripes
function tube(cx, cy, s, t, o = {}) {
  const w = 52 * s, h = 104 * s, e = 10 * s;
  x.save(); x.translate(cx, cy); if (o.lying) x.rotate(Math.PI / 2);
  x.strokeStyle = INK; x.lineWidth = 3.5;
  x.save(); x.beginPath(); x.moveTo(-w / 2, -h / 2); x.lineTo(-w / 2, h / 2); x.ellipse(0, h / 2, w / 2, e, 0, Math.PI, 0, true); x.lineTo(w / 2, -h / 2); x.closePath();
  x.fillStyle = '#fff4e0'; x.fill(); x.clip();
  const off = ((o.roll || 0) % 1 + 1) % 1;
  x.fillStyle = '#4dabf7'; for (let k = -2; k < 6; k++) { const a = -w / 2 + (k + off) * w / 3; x.beginPath(); x.moveTo(a, -h / 2 - 20); x.lineTo(a + w / 6, -h / 2 - 20); x.lineTo(a + w / 6 + 20 * s, h / 2 + 20); x.lineTo(a + 20 * s, h / 2 + 20); x.closePath(); x.fill(); }
  x.fillStyle = 'rgba(0,0,40,.12)'; x.fillRect(w / 6, -h / 2 - 20, w, h + 40);
  x.restore();
  x.beginPath(); x.moveTo(-w / 2, -h / 2); x.lineTo(-w / 2, h / 2); x.ellipse(0, h / 2, w / 2, e, 0, Math.PI, 0, true); x.lineTo(w / 2, -h / 2); x.stroke();
  ell(0, -h / 2, w / 2, e, '#ffe8a3', INK, 3.5);
  // ribbon band
  x.fillStyle = '#9b5de5'; x.fillRect(-w / 2, -6 * s, w, 12 * s); x.lineWidth = 2; x.strokeRect(-w / 2, -6 * s, w, 12 * s);
  if (!o.noBow) bow(0, -h / 2, s * .9, '#9b5de5');
  x.restore();
}
// CONE: green cone with coloured dots (they light up when it becomes the Christmas tree: o.lit)
function cone(cx, cy, s, t, o = {}) {
  const w = 96 * s, h = 120 * s, e = 11 * s;
  x.save(); x.translate(cx, cy); x.rotate(o.tilt || 0);
  x.strokeStyle = INK; x.lineWidth = 3.5; x.lineJoin = 'round';
  x.beginPath(); x.moveTo(0, -h / 2); x.lineTo(w / 2, h / 2); x.ellipse(0, h / 2, w / 2, e, 0, 0, Math.PI); x.closePath();
  const g = x.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, '#69db7c'); g.addColorStop(1, '#2f9e44');
  x.fillStyle = g; x.fill(); x.stroke();
  // garland swoops + dots
  x.strokeStyle = '#ffd43b'; x.lineWidth = 3 * s + 1;
  [.35, .7].forEach(q => { const yy = -h / 2 + h * q, ww = w / 2 * q; x.beginPath(); x.moveTo(-ww, yy); x.quadraticCurveTo(0, yy + 14 * s, ww, yy - 4 * s); x.stroke(); });
  const lit = o.lit || 0;
  [[-.12, .28], [.14, .44], [-.22, .58], [.06, .66], [.28, .82], [-.3, .86], [0, .9]].forEach(([a, q], k) => {
    const px = a * w * q * 1.6, py = -h / 2 + h * q, col = LIGHTC[k % 5];
    if (lit > 0) ell(px, py, 9 * s * lit + 2, 9 * s * lit + 2, `rgba(255,240,200,${.5 * lit * (.6 + .4 * Math.sin(t * 3 + k))})`);
    ell(px, py, 4.5 * s + 1, 4.5 * s + 1, col, INK, 1.5); });
  x.restore();
}
const SHAPE = { ball, box, tube, cone };
const drawP = (n, cx, cy, s, t, o) => SHAPE[n](cx, cy, s, t, o);

// where things are: under the acacia at the start, on the plank later (scale .55), in the spotlight (1.15)
const PILE = { ball: [356, 432, .62], box: [440, 432, .62], tube: [522, 426, .62], cone: [604, 428, .62] };
const PS = .5;
const SLOT = { ball: [330, PLY - 46 * PS], box: [424, PLY - 42 * PS], tube: [536, PLY - 52 * PS - 8 * PS], cone: [630, PLY - 60 * PS] };
// the Christmas tree they build (centre x = 480): box at the bottom, tube, cone, golden ball on top
const TS = .92;
const TREE = { box: [470, PLY - 42 * TS], tube: [480, PLY - 84 * TS - 52 * TS * .8 - 10 * TS], cone: [480, PLY - 84 * TS - 104 * TS * .8 - 6 * TS - 60 * TS], ball: [480, 0] };
TREE.ball[1] = TREE.cone[1] - 60 * TS - 46 * .42 + 2;

// ---------- the Big Four ----------
function walker(who, px, flip, c, o = {}) {
  ell(px, G + 3, 90 * SC[who], 7, 'rgba(90,80,140,.22)');
  S.actor(ANI[who], px, !!o.moving, o.act ?? say(c, who), SC[who], { flip, blinkOff: BLINK[who], phase: BLINK[who], lift: o.lift || 0, noShadow: true });
}
const friendsAt = (c, o = {}) => ['lion', 'rhino', 'elephant', 'buffalo'].forEach((w, i) => {
  walker(w, STAND[w][0], STAND[w][1], c, { lift: o.hop ? hopH(c.t + i, 5, 6) : 0 });
});

// 3-dot pause pill under a question
function dots(u, c, qT, ansT) {
  if (TB) return;
  const kp = clamp((u - qT - 1.5) / .3) * clamp((ansT - .1 - u) / .2);
  if (kp > 0) { x.save(); x.globalAlpha = kp; x.fillStyle = 'rgba(255,255,255,.92)'; x.strokeStyle = INK; x.lineWidth = 3; rr(W / 2 - 62, 108, 124, 40, 20); x.fill(); x.stroke(); x.restore(); }
  for (let k = 0; k < 3; k++) { const a = qT + 1.6 + k * .8; if (u < a || u > ansT - .1) continue;
    const kk = clamp((u - a) / .25), r = 9 * (.6 + .4 * ease(kk)) * (1 + .1 * Math.sin(c.t * 6 + k));
    C.ell(W / 2 - 34 + k * 34, 128, r, r, INK); }
}
const dotSfx = qT => [0, 1, 2].map(k => [qT + 1.6 + k * .8, 'tick', .3]);
const big = (txt, a, b, col, size = 56) => [txt, a, b, W / 2, QY, size, col];
function spotlight(k, col) {
  if (k <= 0) return;
  x.save(); x.globalAlpha = clamp(k * 1.5);
  ell(SPX, SPY, 98, 98, 'rgba(255,255,255,.88)', col || '#adb5bd', 4);
  x.restore();
}

const ROUNDS = [
  { who: 'buffalo', p: 'ball', find: 'This one is round!', ans: 'A ball!', col: '#e67700', demo: 'It rolls!' },
  { who: 'elephant', p: 'box', find: 'Mine has corners!', ans: 'A box!', col: '#e03131', demo: "It doesn't roll." },
  { who: 'rhino', p: 'tube', find: 'Mine is long!', ans: 'A tube!', col: '#1c7ed6', demo: 'It rolls too!' },
  { who: 'lion', p: 'cone', find: 'Mine is pointy!', ans: 'A cone!', col: '#2f9e44', demo: 'Pointy on top!' },
];
// what is where at the start of round i: done ones on the plank, the rest still in the pile
function presents(c, done, o = {}) {
  ROUNDS.forEach((r, j) => {
    if (o.skip && o.skip.includes(r.p)) return;
    if (j < done) { const [a, b] = SLOT[r.p]; drawP(r.p, a, b, PS, c.t, {}); }
    else if (j !== o.active) { const [a, b, s] = PILE[r.p]; drawP(r.p, a, b, s, c.t, {}); }
  });
}

// one round (15 s): pick up → spotlight → question + dots → answer → demo → onto the plank
const RD = 15, QT = 4.2, AT = 9.0;
function roundShot(i) {
  const r = ROUNDS[i], [px0, py0, s0] = PILE[r.p], [tx, ty] = SLOT[r.p];
  const SS = 1.32;
  const pose = (u) => {   // [x, y, scale, extra drawing options]
    if (u < 3.0) return [px0, py0 - (u > 1 ? Math.min(1, u - 1) * 10 : 0), s0, {}];
    if (u < 4.0) { const k = ease(u - 3.0), p = arcP([px0, py0 - 10], [SPX, SPY], 60, k); return [p[0], p[1], lerp(s0, SS, k), {}]; }
    if (u < 9.9) return [SPX, SPY + Math.sin(u * 2.4) * 3, SS, {}];
    if (u < 12.8) { const d = u - 9.9;      // demo
      if (r.p === 'ball') { const dx = Math.sin(d / 2.9 * Math.PI * 2) * 46; return [SPX + dx, SPY, SS, { rot: dx / (46 * SS) }]; }
      if (r.p === 'tube') { const dx = Math.sin(d / 2.9 * Math.PI * 2) * 40; return [SPX + dx, SPY, SS * .85, { lying: true, roll: dx / 50 }]; }
      if (r.p === 'box') { const pu = Math.sin(clamp(d / 1.2) * Math.PI) * 8; return [SPX + pu, SPY, SS, { tilt: Math.sin(d * 10) * .03 * clamp(1.6 - d) }]; }
      return [SPX, SPY, SS, { tilt: Math.sin(d * 3) * .12 * clamp((2.9 - d) / .8) }]; }
    const k = ease(clamp((u - 12.8) / 1.1)), p = arcP([SPX, SPY], [tx, ty], 50, k); return [p[0], p[1], lerp(SS, PS, k), {}];
  };
  return {
    d: RD, draw: (u, c) => {
      scene(c.t, 0);
      presents(c, i, { active: i });
      friendsAt(c);
      if (u > 3.9 && u < 12.9) spotlight(Math.min(clamp((u - 3.9) / .4), clamp((12.9 - u) / .3)), u > AT ? r.col : null);
      if (u > .4 && u < 1.6) C.sparkles(px0, py0, c.t, 6, 44, '#ffffff');
      const [px, py, s, o] = pose(u); drawP(r.p, px, py, s * (r.p === 'box' && s > .9 ? .84 : 1), c.t, o);
      if (u > AT && u < AT + 1.4) C.sparkles(SPX, SPY, c.t, 10, 100, r.col === '#e67700' ? '#ffd43b' : '#ffffff');
      if (u > 13.6 && u < 14.6) C.sparkles(tx, ty, c.t, 6, 36, '#ffd43b');
      flakes(c.t);
    },
    after: (u, c) => dots(u, c, QT, AT),
    big: NOTB([big('What shape is it?', QT, AT - .15, '#7048e8', 54), big(r.ans, AT, 12.7, r.col, 76)]),
    says: NOTB([[r.who, r.find, .4, 2.9, standHead(r.who) + (STAND[r.who][1] ? 60 : -60), HBY[r.who], 28],
                [r.who, r.demo, 10.0, 12.6, standHead(r.who) + (STAND[r.who][1] ? 60 : -60), HBY[r.who], 28]]),
    sfx: [[.4, 'crinkle', .35, (px0 - 480) / 600], [.5, 'twinkle:F6', .2], [3.0, 'whoosh', .2], [QT, 'twinkle:C6', .25], ...dotSfx(QT),
          [AT, 'chime:F6', .45], [AT + .05, 'tada', .25],
          ...(r.p === 'ball' || r.p === 'tube' ? [[9.9, 'roll', .3], [11.3, 'roll', .25]] : r.p === 'box' ? [[10.0, 'boxclunk', .4]] : [[10.0, 'boing', .15]]),
          [12.8, 'whoosh', .18], [13.9, r.p === 'box' ? 'boxclunk' : 'pop', .3, (tx - 480) / 600],
          ...(r.who === 'elephant' ? [[.4, 'trumpet', .06, .5]] : r.who === 'lion' ? [[.4, 'roar', .04, -.6]] : r.who === 'rhino' ? [[.4, 'snort', .08, -.4]] : [[.4, 'bellow', .05, .6]])],
  };
}

const D = [16, 12, RD, RD, RD, RD, 27, 22];

St.episode({
  title: ['Present Shapes', 76], sub: 'The Big Four', accent: '#7048e8', cardBg: '#f8f0ff',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'shapetree', shift: 0 },
  thumb: ['Present Shapes', 'The Big Four'],
  shots: [
    // 0 – Christmas Eve dusk: the friends walk in and find four presents under the acacia
    { d: D[0], draw: (u, c) => {
        scene(c.t, 0);
        presents(c, 0);
        if (u > 7.6 && u < 9.0) Object.values(PILE).forEach(([a, b]) => C.sparkles(a, b, c.t, 4, 30, '#ffffff'));
        const wk = ease(clamp(u / 4.0)), mv = u < 4.0;
        walker('lion', lerp(-120, STAND.lion[0], wk), true, c, { moving: mv });
        walker('rhino', lerp(-60, STAND.rhino[0], wk), true, c, { moving: mv });
        walker('elephant', lerp(1100, STAND.elephant[0], wk), false, c, { moving: mv });
        walker('buffalo', lerp(1180, STAND.buffalo[0], wk), false, c, { moving: mv });
        flakes(c.t);
      },
      says: NOTB([['elephant', "It's Christmas Eve!", 4.6, 7.2, standHead('elephant') - 60, HBY.elephant, 28], ['lion', 'Look! Presents!', 7.4, 10.0, standHead('lion') + 80, HBY.lion, 28],
                  ['rhino', 'They are all different shapes!', 10.2, 13.4, standHead('rhino') + 110, HBY.rhino, 26], ['buffalo', "Let's look!", 13.6, 15.6, standHead('buffalo') - 60, HBY.buffalo, 28]]),
      sfx: [[.3, 'crunch', .25, -.6], [.9, 'crunch', .25, .6], [1.5, 'crunch', .25, -.5], [2.1, 'crunch', .25, .5], [2.7, 'crunch', .2, -.4], [3.3, 'crunch', .2, .4],
            [4.6, 'trumpet', .08, .5], [7.4, 'roar', .05, -.6], [7.6, 'twinkle:A6', .25], [10.2, 'snort', .08, -.4], [13.6, 'bellow', .05, .6]] },

    // 1 – "What shape is it?" – the plank pops up out of the snow
    { d: D[1], draw: (u, c) => {
        scene(c.t, 0);
        presents(c, 0);
        if (u > 3.8 && u < 5.0) C.sparkles(480, PLY + 6, c.t, 10, 180, '#ffffff');
        friendsAt(c, { hop: u > 8.6 && u < 11.2 });
        flakes(c.t);
      },
      big: NOTB([big('Ball? Box? Tube? Cone?', 3.6, 8.4, '#7048e8', 56)]),
      says: NOTB([['elephant', "Let's find the shapes!", .6, 3.4, standHead('elephant') - 70, HBY.elephant, 28], ['rhino', 'One by one!', 8.6, 11.4, standHead('rhino') + 50, HBY.rhino, 28]]),
      sfx: [[.6, 'trumpet', .08, .5], [3.6, 'twinkle:C6', .25], [4.0, 'chime:A5', .3], [8.6, 'boing', .15], [9.2, 'boing', .15], [9.8, 'boing', .15]] },

    roundShot(0), roundShot(1), roundShot(2), roundShot(3),

    // 6 – build: box, tube, cone… a Christmas tree! The golden ball goes on top; night falls – Merry Christmas!
    { d: D[6], draw: (u, c) => {
        const nk = ease(clamp((u - 18.6) / 3));
        scene(c.t, nk);
        const flyIn = (n, t0, sTo, h = 70) => {
          const [a, b] = SLOT[n], [ta, tb] = TREE[n], k = clamp((u - t0) / 1.0);
          if (k <= 0) { drawP(n, a, b, PS, c.t, {}); return; }
          const p = arcP([a, b], [ta, tb], h, ease(k)), s = lerp(PS, sTo, ease(k));
          drawP(n, p[0], p[1], s, c.t, n === 'cone' ? { lit: ease(clamp((u - 11.0) / .8)) } : n === 'ball' ? { noBow: k >= 1 } : {});
          if (k >= 1 && u < t0 + 1.8) C.sparkles(ta, tb, c.t, 6, 40, '#ffd43b');
        };
        // order matters: things lower in the tree first
        flyIn('box', 3.0, TS); flyIn('tube', 4.8, TS * .8); flyIn('cone', 6.6, TS); flyIn('ball', 17.0, .42, 90);
        if (u > 11.0 && u < 13.0) C.sparkles(480, TREE.cone[1], c.t, 12, 120, '#ffd43b');
        const hop = k => u > 20.4 && u < 25.0 ? hopH(c.t + k, 5, 7) : 0;
        walker('lion', STAND.lion[0], true, c, { lift: hop(0) });
        walker('rhino', STAND.rhino[0], true, c, { lift: hop(1) });
        walker('elephant', STAND.elephant[0], false, c, { lift: hop(2) });
        walker('buffalo', STAND.buffalo[0], false, c, { lift: hop(3) });
        flakes(c.t, 18, .8);
      },
      after: (u, c) => dots(u, c, 7.9, 11.0),
      big: NOTB([big('What is it?', 7.9, 10.85, '#7048e8', 56), big('A Christmas tree!', 11.0, 15.0, '#2f9e44', 66), big('Merry Christmas!', 20.2, 26.4, '#e03131', 70)]),
      says: NOTB([['elephant', "Let's build something!", .4, 2.9, standHead('elephant') - 70, HBY.elephant, 28],
                  ['lion', 'And the ball?', 15.0, 16.9, standHead('lion') + 60, HBY.lion, 28], ['buffalo', 'On the top!', 17.0, 19.4, standHead('buffalo') - 60, HBY.buffalo, 28]]),
      sfx: [[.4, 'trumpet', .08, .5], [3.0, 'whoosh', .18], [4.0, 'boxclunk', .45], [4.8, 'whoosh', .18], [5.8, 'pop', .3], [6.6, 'whoosh', .18], [7.6, 'pop', .3],
            [7.9, 'twinkle:C6', .25], ...dotSfx(7.9), [11.0, 'chime:F6', .45], [11.1, 'twinkle:A6', .3], [11.4, 'twinkle:C7', .25], [11.6, 'cheer', .3],
            [15.0, 'roar', .05, -.6], [17.0, 'whoosh', .2], [18.0, 'chime:C7', .4], [18.1, 'twinkle:F7', .3], [20.2, 'tada', .35], [20.6, 'laugh', .2], [21.0, 'cheer', .25]] },

    // 7 – recap BALL / BOX / TUBE / CONE, bye-bye, the friends walk off (tree twinkles away before the subscribe pill)
    { d: D[7], draw: (u, c) => {
        scene(c.t, 1);
        const kt = clamp((15.6 - u) / .8);
        if (kt > 0) { x.save(); x.globalAlpha = kt;
          drawP('box', TREE.box[0], TREE.box[1], TS, c.t, {}); drawP('tube', TREE.tube[0], TREE.tube[1], TS * .8, c.t, {});
          drawP('cone', TREE.cone[0], TREE.cone[1], TS, c.t, { lit: 1 }); drawP('ball', TREE.ball[0], TREE.ball[1], .42, c.t, { noBow: true }); x.restore(); }
        if (u > 14.8 && u < 15.9) C.sparkles(480, 330, c.t, 14, 140, '#ffd43b');
        const ex = ease(clamp((u - 15.0) / 3.6)), exm = u > 15.0 && ex < 1;
        const hop = k => u > 12.0 && u < 14.8 ? hopH(c.t + k, 5, 7) : 0;
        walker('lion', lerp(STAND.lion[0], -260, ex), true, c, { moving: exm, lift: hop(0) });
        walker('rhino', lerp(STAND.rhino[0], -160, ex), true, c, { moving: exm, lift: hop(1) });
        walker('elephant', lerp(STAND.elephant[0], 1220, ex), false, c, { moving: exm, lift: hop(2) });
        walker('buffalo', lerp(STAND.buffalo[0], 1300, ex), false, c, { moving: exm, lift: hop(3) });
        flakes(c.t, 16, .8);
      },
      after: (u, c) => {
        if (TB) return;
        const k = win(u, .6, 11.4, .5); if (k <= 0) return;
        x.save(); x.globalAlpha = k; x.fillStyle = 'rgba(255,250,255,.97)'; x.strokeStyle = INK; x.lineWidth = 4; rr(110, 116, 740, 304, 32); x.fill(); x.stroke(); x.restore();
        C.bigText('Four shapes!', W / 2, 66, k, 54, '#7048e8');
        const items = [['ball', 'BALL', '#e67700', .82], ['box', 'BOX', '#e03131', .78], ['tube', 'TUBE', '#1c7ed6', .8], ['cone', 'CONE', '#2f9e44', .82]];
        items.forEach(([n, name, col, s], j) => { const kk = clamp((u - 1.2 - j * 2.0) / .4) * k; if (kk <= 0) return;
          const cx = 210 + j * 180, on = u > 1.2 + j * 2.0 && u < 3.2 + j * 2.0;
          if (on) ell(cx, 250, 76, 76, 'rgba(255,212,59,.35)');
          x.save(); x.globalAlpha = kk; drawP(n, cx, 250, s * (.7 + .3 * ease(kk)) * (on ? 1.06 : 1), c.t, n === 'cone' ? { lit: 1 } : {}); x.restore();
          C.bigText(name, cx, 372, kk, 40, col); });
      },
      says: NOTB([['elephant', 'Bye-bye, friends!', 12.0, 14.6, standHead('elephant') - 40, HBY.elephant, 28], ['lion', 'Merry Christmas!', 12.3, 14.6, standHead('lion') + 70, HBY.lion, 28]]),
      sfx: [[1.2, 'chime:F5', .35], [3.2, 'chime:A5', .35], [5.2, 'chime:C6', .35], [7.2, 'chime:F6', .35],
            [12.0, 'trumpet', .08, .5], [12.3, 'roar', .04, -.6], [12.8, 'cheer', .25], [14.8, 'twinkle:C7', .3], [15.2, 'crunch', .25, -.5], [15.8, 'crunch', .25, .5], [16.4, 'crunch', .25, -.5], [17.0, 'crunch', .25, .5], [17.6, 'crunch', .2, 0]] },
  ],
});
