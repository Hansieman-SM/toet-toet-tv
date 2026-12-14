// Learning series #36 (THEMES #34) – Counting (December): 10 Little Snowmen with The Big Four (snowy savanna, calm winter afternoon).
// A pale blue winter sky with a soft low sun and slow clouds over the snowy savanna. In the middle a big round snow pile. One by one
// a little snowball rolls out of the pile (crunch, crunch), grows as it rolls to its own place, a smaller ball pops on top, then –
// poof! – a hat, a scarf, a carrot nose and two coal eyes appear and the little snowman smiles. Each snowman has its own look: red
// bobble hat, black top hat, pink earmuffs, striped blue beanie, little bucket hat, a robin on its head, a teal snowflake headband,
// brown flap cap, big pink bow, rainbow hat + scarf. Tray of 10 at the top, numeral + number word, rising chime per snowman.
// TEN!, the snowmen wave their stick arms, recap 1–10, the sun sinks a little, bye-bye; the friends walk off before the subscribe pill.
// New music: snowmen_long (gentle 4/4 'snow stroll' in E-flat – guitar-harmonics lead (new), vibraphone off-beat chords with motor
// tremolo, upright bass, soft felt 'snowball' kick (new), a sleigh-bell shimmer every 4 bars).
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, hash } = C;

const G = S.GROUND, ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo };
const INK = '#2a2440';
const TB = !!process.env.THUMBBG;
const NUM = ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN'];
const NOTES = ['D#5', 'F5', 'G5', 'G#5', 'A#5', 'C6', 'D6', 'D#6', 'F6', 'G6'];   // E-flat major, matches the music
const NCOL = ['#e63946', '#2b2d42', '#e64980', '#1c7ed6', '#f08c00', '#9c36b5', '#0ca678', '#8d5a2b', '#d6336c', '#5f3dc4'];
const POS = { elephant: [80, .62, true], lion: [206, .66, true], rhino: [752, .6, false], buffalo: [880, .6, false] };
const ORDER = ['elephant', 'lion', 'rhino', 'buffalo'];
const BUBX = { elephant: 170, lion: 250, rhino: 720, buffalo: 800 }, BUBY = 290;
const SAY = [['lion', 'A red bobble hat!'], ['elephant', 'A tall top hat!'], ['rhino', 'Pink earmuffs!'], ['buffalo', 'A stripy hat!'],
             ['lion', 'A little bucket!'], ['elephant', 'Hello, robin!'], ['rhino', 'A snowflake!'], ['buffalo', 'A cosy cap!'],
             ['lion', 'A big pink bow!'], ['elephant', 'A rainbow scarf!']];
const SEG = 7, ROLL = 2.0, TOP = 2.5, LAND = 3.0;
// two rows of five between the friends: back row first (left to right), then the front row
const SLOT = Array.from({ length: 10 }, (_, i) => [328 + (i % 5) * 76, i < 5 ? 420 : 500]);
const SSC = i => i < 5 ? 1.3 : 1.42;
const PILE = [480, 384];                                   // where the snowballs roll out of the snow pile

const walk = (u, a, b, x0, x1) => u < a ? x0 : u > b ? x1 : lerp(x0, x1, ease((u - a) / (b - a)));
const hop = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;

// ---------- calm winter afternoon over the snowy savanna ----------
function sky(t, eve = 0) {
  const g = x.createLinearGradient(0, 0, 0, 380);
  g.addColorStop(0, C.mix('#9cc9ec', '#8f86c9', eve)); g.addColorStop(.6, C.mix('#cfe6f6', '#e7b3cf', eve)); g.addColorStop(1, C.mix('#f3f6fb', '#ffd9c2', eve));
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  const sy = lerp(250, 318, eve);
  circ(806, sy, 70, `rgba(255,240,200,${(.35).toFixed(3)})`); circ(806, sy, 36, C.mix('#fff3c4', '#ffb08a', eve));
  // slow clouds
  [[150, 118, .9], [470, 82, .7], [760, 140, .8]].forEach(([cx, cy, s], i) => { const px = (cx + t * 3.2 * (i + 1)) % (W + 200) - 100;
    x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.ellipse(px, cy, 58 * s, 18 * s, 0, 0, 7); x.ellipse(px - 30 * s, cy + 4, 34 * s, 14 * s, 0, 0, 7); x.ellipse(px + 32 * s, cy + 5, 32 * s, 13 * s, 0, 0, 7); x.fill(); });
  for (let i = 0; i < 20; i++) { if (eve <= .05) break; const sx = hash(i + 31) * W, sy2 = 20 + hash(i + 77) * 200, tw = .5 + .5 * Math.sin(t * 1.6 + i * 2.3);
    circ(sx, sy2, 1.2 + hash(i) * 1.3, `rgba(255,250,225,${(eve * .8 * (.5 + .5 * tw)).toFixed(3)})`); }
}
function snowyTree(px, py, s) {
  x.save(); x.translate(px, py); x.scale(s, s); x.strokeStyle = '#6e5242'; x.lineCap = 'round';
  x.lineWidth = 9; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(5, -38, -3, -68); x.stroke();
  x.lineWidth = 5; x.beginPath(); x.moveTo(-1, -52); x.quadraticCurveTo(-24, -64, -42, -78); x.moveTo(0, -60); x.quadraticCurveTo(22, -70, 40, -82); x.stroke();
  x.fillStyle = '#5b7f63'; x.beginPath(); x.ellipse(0, -90, 76, 15, 0, 0, 7); x.ellipse(12, -98, 52, 11, 0, 0, 7); x.fill();
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(4, -102, 58, 7, 0, 0, 7); x.ellipse(-24, -98, 36, 6, 0, 0, 7); x.fill();
  x.restore();
}
function land(t) {
  S.setT(t);
  x.fillStyle = '#e4edf7'; x.beginPath(); x.moveTo(0, 340);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 332 + Math.sin(i * .008 + 1) * 10 + Math.sin(i * .021) * 4); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  snowyTree(66, 352, .5); snowyTree(900, 348, .56); snowyTree(610, 344, .32);
  x.fillStyle = '#f7fafe'; x.beginPath(); x.moveTo(0, 384);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 378 + Math.sin(i * .006 + 2) * 7); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  x.fillStyle = 'rgba(150,180,215,.25)'; x.beginPath(); x.ellipse(W / 2, G + 14, 620, 40, 0, 0, 7); x.fill();
  x.strokeStyle = '#c9a66b'; x.lineWidth = 2; x.lineCap = 'round';
  for (let i = 0; i < 30; i++) { const gx = hash(i + 15) * W, gy = 392 + hash(i + 19) * 44; if (gx > 300 && gx < 680) continue; x.beginPath(); x.moveTo(gx, gy); x.lineTo(gx - 3 + hash(i + 4) * 6, gy - 7 - hash(i + 6) * 8); x.stroke(); }
}
function pile(t, squish = 0) {
  const [px, py] = PILE;
  x.fillStyle = 'rgba(150,180,215,.35)'; x.beginPath(); x.ellipse(px, py + 4, 92, 10, 0, 0, 7); x.fill();
  x.fillStyle = '#ffffff'; x.strokeStyle = '#a9bfd8'; x.lineWidth = 3;
  x.beginPath(); x.moveTo(px - 92, py + 4);
  x.bezierCurveTo(px - 80, py - 40 - squish * 4, px - 30, py - 62 + squish * 3, px, py - 60 + squish * 3);
  x.bezierCurveTo(px + 34, py - 62 + squish * 3, px + 82, py - 38 - squish * 4, px + 92, py + 4); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = 'rgba(160,190,225,.35)'; x.beginPath(); x.ellipse(px + 28, py - 18, 34, 14, -.2, 0, 7); x.fill();
  // a few small snowballs at the foot of the pile
  [[-62, -2, 7], [-48, 2, 5], [58, 0, 6]].forEach(([a, b, r]) => circ(px + a, py + b - r, r, '#ffffff', '#b8cbe0', 1.5));
}
function front() {
  x.fillStyle = '#ffffff'; x.fillRect(0, 506, W, 34);
  x.fillStyle = 'rgba(150,180,215,.25)'; for (let i = 0; i < 8; i++) { x.beginPath(); x.ellipse(60 + i * 125, 512, 50, 6, 0, 0, 7); x.fill(); }
}
function snowfall(t, n = 22, a = .75) {
  for (let i = 0; i < n; i++) {
    const sp = 12 + hash(i + 3) * 16, r = 1.3 + hash(i + 9) * 2;
    const py = ((hash(i + 7) * (H + 30) + t * sp) % (H + 30)) - 15;
    const px = ((hash(i) * W + Math.sin(t * .6 + i * 1.7) * 14 - t * 4) % W + W) % W;
    x.fillStyle = `rgba(255,255,255,${(a * (.6 + hash(i + 1) * .4)).toFixed(3)})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill();
  }
}

// ---------- a little snowman (feet centre at (cx, cy)); o.stage: 0 bottom only, 1 + top ball, 2 + hat/scarf/arms/nose, 3 + face ----------
const BR = 18, TR = 12.5;
function snowball(cx, cy, r, rot) {
  circ(cx, cy, r, '#ffffff', '#9fb6d3', 2);
  x.fillStyle = 'rgba(160,190,225,.4)'; x.beginPath(); x.ellipse(cx + r * .25, cy + r * .35, r * .6, r * .35, 0, 0, 7); x.fill();
  // little flecks that turn while rolling
  for (let k = 0; k < 3; k++) { const a = rot + k * 2.1; circ(cx + Math.cos(a) * r * .55, cy + Math.sin(a) * r * .55, Math.max(1, r * .08), '#c9d8ea'); }
}
function snowman(cx, cy, i, t, o = {}) {
  const a = o.a ?? 1, s = o.s ?? 1, st = o.stage ?? 3; if (a <= 0 || s <= 0) return;
  x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.rotate(o.rot || 0);
  x.lineCap = 'round'; x.lineJoin = 'round';
  if (o.glow) circ(0, -30, 42, `rgba(255,235,150,${(.55 * o.glow).toFixed(3)})`);
  x.fillStyle = 'rgba(120,150,190,.22)'; x.beginPath(); x.ellipse(0, 0, 22, 4.5, 0, 0, 7); x.fill();
  const by = -BR, ty = -2 * BR - TR + 5 - (o.pop || 0);
  // stick arms (behind the body); o.wave lifts the right arm
  if (st >= 2) { const wv = o.wave || 0, sw = Math.sin(t * 7 + i) * .35 * wv;
    x.strokeStyle = '#7a5230'; x.lineWidth = 2.6;
    x.beginPath(); x.moveTo(-14, by - 8); x.lineTo(-30, by - 18); x.moveTo(-25, by - 15); x.lineTo(-29, by - 24); x.stroke();
    x.save(); x.translate(14, by - 8); x.rotate(-.55 * wv + sw);
    x.beginPath(); x.moveTo(0, 0); x.lineTo(16, -10); x.moveTo(11, -7); x.lineTo(15, -16); x.stroke(); x.restore(); }
  snowball(0, by, BR, 0);
  if (st >= 1) snowball(0, ty, TR, 1.3);
  const col = ['#e63946', '#2fb35a', '#ffd23f', '#3a86ff', '#ff8c1a', '#9b5de5', '#14b8a6', '#c0392b', '#ff6fae', '#5f3dc4'][i];
  if (st >= 2) {
    // buttons
    const BC = ['#2b2d42', '#e63946', '#3a86ff', '#2b2d42', '#2fb35a', '#ff8c1a', '#2b2d42', '#9b5de5', '#2b2d42', '#ffd23f'];
    [-24, -16, -8].forEach(yy => circ(0, yy, 2.4, BC[i], INK, .8));
    // scarf (rainbow for #9)
    const scarf = c => { x.fillStyle = c; x.strokeStyle = INK; x.lineWidth = 1.3; rr(-13, -2 * BR - 2, 26, 6, 3); x.fill(); x.stroke();
      x.save(); x.translate(-8, -2 * BR + 3); x.rotate(Math.sin(t * 2 + i) * .06); rr(-3, 0, 6, 10, 2); x.fill(); x.stroke(); x.restore(); };
    const SC = ['#e63946', '#2fb35a', '#ffd23f', '#3a86ff', '#ff8c1a', '#9b5de5', null, '#f8f9fa', null, 'rainbow'];
    if (i === 9) { const RB = ['#e63946', '#ff8c1a', '#ffd23f', '#2fb35a', '#3a86ff', '#9b5de5'];
      x.save(); x.beginPath(); x.rect(-14, -2 * BR - 3, 28, 8); x.clip(); RB.forEach((c, k) => { x.fillStyle = c; x.fillRect(-14 + k * 4.7, -2 * BR - 3, 4.8, 8); }); x.restore();
      x.strokeStyle = INK; x.lineWidth = 1.3; rr(-13, -2 * BR - 2, 26, 6, 3); x.stroke();
      x.save(); x.translate(-8, -2 * BR + 3); x.rotate(Math.sin(t * 2 + i) * .06); RB.forEach((c, k) => { x.fillStyle = c; x.fillRect(-3, k * 1.7, 6, 1.8); }); x.strokeStyle = INK; rr(-3, 0, 6, 10, 2); x.stroke(); x.restore();
    } else if (SC[i]) scarf(SC[i]);
    // carrot nose
    x.fillStyle = '#ff8c1a'; x.strokeStyle = INK; x.lineWidth = 1; x.beginPath(); x.moveTo(-1, ty + 1); x.lineTo(-13, ty + 3.5); x.lineTo(-1, ty + 5); x.closePath(); x.fill(); x.stroke();
    // hats / headwear
    const hy = ty - TR + 2;
    x.strokeStyle = INK; x.lineWidth = 1.4;
    if (i === 0) { x.fillStyle = col; x.beginPath(); x.arc(0, hy + 4, 12, Math.PI, 0); x.closePath(); x.fill(); x.stroke(); x.fillStyle = '#ffffff'; rr(-13, hy + 1, 26, 5, 2.5); x.fill(); x.stroke(); circ(0, hy - 10, 4.2, '#ffffff', INK, 1.2); }
    if (i === 1) { x.fillStyle = '#2b2d42'; rr(-14, hy + 1, 28, 4, 2); x.fill(); rr(-9, hy - 17, 18, 19, 2); x.fill(); x.fillStyle = col; x.fillRect(-9, hy - 3, 18, 4); }
    if (i === 2) { x.strokeStyle = '#ff6fae'; x.lineWidth = 2.4; x.beginPath(); x.arc(0, ty, TR + 1, Math.PI * 1.1, Math.PI * 1.9); x.stroke();
      [-1, 1].forEach(d => circ(d * (TR + 1), ty + 1, 5, '#ff9ec7', INK, 1.2)); }
    if (i === 3) { x.fillStyle = col; x.beginPath(); x.arc(0, hy + 5, 12.5, Math.PI, 0); x.closePath(); x.fill(); x.stroke();
      x.strokeStyle = '#ffffff'; x.lineWidth = 2; x.beginPath(); x.arc(0, hy + 5, 8, Math.PI * 1.1, Math.PI * 1.9); x.stroke();
      x.fillStyle = '#a5d8ff'; x.strokeStyle = INK; x.lineWidth = 1.2; rr(-13, hy + 2, 26, 5, 2.5); x.fill(); x.stroke(); }
    if (i === 4) { x.fillStyle = col; x.beginPath(); x.moveTo(-11, hy + 4); x.lineTo(-8, hy - 12); x.lineTo(8, hy - 12); x.lineTo(11, hy + 4); x.closePath(); x.fill(); x.stroke();
      x.strokeStyle = '#7a4a10'; x.lineWidth = 1.2; x.beginPath(); x.arc(0, hy - 12, 7, Math.PI, 0); x.stroke(); }
    if (i === 5) { // robin sitting on the head (hops a little)
      const hb = Math.abs(Math.sin(t * 2.2)) * 2;
      x.save(); x.translate(2, hy - 2 - hb);
      x.fillStyle = '#8d6e63'; x.beginPath(); x.ellipse(0, 0, 8, 6.5, 0, 0, 7); x.fill(); x.strokeStyle = INK; x.lineWidth = 1; x.stroke();
      x.fillStyle = '#ff6b4a'; x.beginPath(); x.ellipse(-3, 1.5, 4.5, 3.8, 0, 0, 7); x.fill();
      x.fillStyle = '#8d6e63'; x.beginPath(); x.moveTo(6, -1); x.lineTo(12, -4); x.lineTo(11, 1); x.closePath(); x.fill();
      circ(-4, -3, 1.3, INK); x.fillStyle = '#ffb703'; x.beginPath(); x.moveTo(-8, -2); x.lineTo(-11, -1); x.lineTo(-8, 0); x.fill();
      x.restore(); }
    if (i === 6) { x.strokeStyle = col; x.lineWidth = 3; x.beginPath(); x.arc(0, ty + 1, TR, Math.PI * 1.15, Math.PI * 1.85); x.stroke();
      x.save(); x.translate(-5, hy - 1); x.rotate(t * .8); x.strokeStyle = '#ffffff'; x.lineWidth = 1.8;
      for (let k = 0; k < 3; k++) { const an = k * Math.PI / 3; x.beginPath(); x.moveTo(-Math.cos(an) * 5.5, -Math.sin(an) * 5.5); x.lineTo(Math.cos(an) * 5.5, Math.sin(an) * 5.5); x.stroke(); }
      x.restore(); circ(-5, hy - 1, 6.5, null, col, 1.2); }
    if (i === 7) { x.fillStyle = '#8d5a2b'; x.beginPath(); x.arc(0, hy + 5, 12.5, Math.PI, 0); x.closePath(); x.fill(); x.stroke();
      [-1, 1].forEach(d => { x.fillStyle = '#8d5a2b'; rr(d * 12 - 3, hy + 3, 6, 11, 3); x.fill(); x.stroke(); });
      x.fillStyle = '#f1e3c6'; rr(-12, hy + 2, 24, 4, 2); x.fill(); x.stroke(); }
    if (i === 8) { x.fillStyle = col; x.save(); x.translate(4, hy + 1); x.rotate(.2);
      x.beginPath(); x.ellipse(-7, 0, 8, 5, -.3, 0, 7); x.ellipse(7, 0, 8, 5, .3, 0, 7); x.fill(); x.stroke(); circ(0, 0, 3.2, '#ff9ec7', INK, 1); x.restore(); }
    if (i === 9) { const RB = ['#e63946', '#ff8c1a', '#ffd23f', '#2fb35a', '#3a86ff', '#9b5de5'];
      x.save(); x.beginPath(); x.arc(0, hy + 5, 12.5, Math.PI, 0); x.closePath(); x.clip(); RB.forEach((c, k) => { x.fillStyle = c; x.fillRect(-13, hy - 8 + k * 2.4, 26, 2.5); }); x.restore();
      x.strokeStyle = INK; x.lineWidth = 1.4; x.beginPath(); x.arc(0, hy + 5, 12.5, Math.PI, 0); x.closePath(); x.stroke(); circ(0, hy - 9, 4, '#e63946', INK, 1.2); }
  }
  if (st >= 3) { // coal eyes (blink) + coal smile + rosy cheeks
    const bl = o.sleep || (t + i * .77) % 4.4 > 4.25, ey = ty - 3;
    x.strokeStyle = INK; x.lineWidth = 1.6;
    [-4.4, 4.4].forEach(ex => { if (bl) { x.beginPath(); x.moveTo(ex - 2, ey); x.lineTo(ex + 2, ey); x.stroke(); } else { circ(ex, ey, 2, INK); circ(ex + .7, ey - .7, .7, '#fff'); } });
    for (let k = 0; k < 5; k++) { const an = .5 + k * (Math.PI - 1) / 4; circ(Math.cos(an) * 5.5, ty + 3 + Math.sin(an) * 4.5, 1, INK); }
    x.fillStyle = 'rgba(255,120,150,.5)'; [-8, 8].forEach(ex => { x.beginPath(); x.arc(ex, ty + 3, 2, 0, 7); x.fill(); });
  }
  x.restore();
}
function inRow(i, t, o = {}) { const [px, py] = SLOT[i]; snowman(px, py, i, t, Object.assign({ s: SSC(i), rot: Math.sin(t * 1.3 + i * 1.7) * .02 }, o)); }
function rows(n, t, o = {}) { for (let i = 0; i < n; i++) inRow(i, t, { glow: i === o.cur ? o.glow : 0, wave: o.wave ? o.wave * (.6 + .4 * Math.sin(t * 2 + i)) : 0 }); }

// ---------- the friends ----------
function sayLevel(c, who) { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * .45) : 0; }
function friends(c, st = {}) {
  ORDER.forEach((k, i) => {
    const [px0, sc, fl] = POS[k], X = st.x || {}, M = st.mv || {}, L = st.lift || {}, A = st.act || {};
    S.actor(ANI[k], X[k] ?? px0, !!M[k], Math.max(A[k] || 0, sayLevel(c, k)), sc, { flip: X[k] !== undefined && st.flipX && st.flipX[k] !== undefined ? st.flipX[k] : fl, blinkOff: i * .8, phase: i, lift: L[k] || 0 });
  });
}
function tray(n, glow = 0, t = 0) {
  const w = 640, x0 = W / 2 - w / 2;
  x.save(); x.fillStyle = 'rgba(255,255,255,.93)'; x.strokeStyle = INK; x.lineWidth = 4; rr(x0, 18, w, 72, 30); x.fill(); x.stroke();
  for (let i = 0; i < 10; i++) { const cx = x0 + 44 + i * 61, cy = 54;
    if (i < n) { if (i === n - 1 && glow > 0) circ(cx, cy, 28, `rgba(255,210,63,${(.6 * glow).toFixed(3)})`); snowman(cx, cy + 26, i, t, { s: .64 }); }
    else { x.setLineDash([5, 5]); circ(cx, cy, 19, null, 'rgba(42,36,64,.35)', 3); x.setLineDash([]); } }
  x.restore();
}
// rolling snowball i at time w (0..ROLL) -> [x, y(centre), r, rot]
function rollPos(i, w) {
  const [ex, ey] = SLOT[i], k = ease(clamp(w / ROLL)), r = lerp(5, BR * SSC(i), k);
  const px = lerp(PILE[0] + (ex < PILE[0] ? -40 : 40), ex, k), py = lerp(PILE[1] + 2, ey, k) - r;
  return [px, py, r, (px - PILE[0]) / Math.max(4, r) * 1.0];
}

// ---------- counting timeline ----------
const COUNT_D = 10 * SEG + 1;
const countSfx = [], countSays = [];
for (let i = 0; i < 10; i++) {
  const s = i * SEG, who = SAY[i][0], pan = (SLOT[i][0] - 480) / 600;
  countSfx.push([s + .05, 'crunch', .35, 0], [s + .15, 'roll:1.9', .4, pan * .6], [s + ROLL + .05, 'pop', .3, pan], [s + TOP + .05, 'poof', .22, pan],
    [s + LAND, `chime:${NOTES[i]}`, .55, pan]);
  countSays.push([who, SAY[i][1], s + LAND + .3, s + LAND + 3.2, BUBX[who], BUBY, 26]);
}
countSfx.push([1 * SEG + LAND + .4, 'trumpet', .12], [3 * SEG + LAND + .4, 'bellow', .12], [4 * SEG + LAND + .4, 'roar', .08], [5 * SEG + LAND + .2, 'tweet', .3]);

St.episode({
  title: ['10 Little Snowmen', 64], sub: 'Count with The Big Four', accent: '#1971c2', cardBg: '#eef6ff',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'snowmen', shift: 0 },
  shots: [
    // 1 – the friends walk in to the big snow pile
    { d: 14, draw: (u, c) => {
        sky(c.t); land(c.t); pile(c.t);
        const X = { elephant: walk(u, 1.5, 5.5, -160, POS.elephant[0]), lion: walk(u, 1.8, 5.6, -120, POS.lion[0]),
                    rhino: walk(u, 1.6, 5.5, W + 140, POS.rhino[0]), buffalo: walk(u, 1.9, 5.8, W + 160, POS.buffalo[0]) };
        const M = { elephant: u > 1.5 && u < 5.5, lion: u > 1.8 && u < 5.6, rhino: u > 1.6 && u < 5.5, buffalo: u > 1.9 && u < 5.8 };
        friends(c, { x: X, mv: M }); front(); snowfall(c.t);
        if (u > 11.9 && !TB) tray(0, 0, c.t);
      },
      says: [['elephant', 'Look at all this snow!', 6.2, 9.0, BUBX.elephant + 50, BUBY, 28], ['rhino', "Let's build snowmen!", 9.3, 11.8, BUBX.rhino - 30, BUBY, 28],
             ['lion', "Let's count them!", 12.0, 13.9, BUBX.lion, BUBY, 28]],
      sfx: [[6.4, 'trumpet', .12], [9.4, 'snort', .12], [12.0, 'roar', .08]] },

    // 2 – counting: a snowball rolls out of the pile, a head pops on top, poof: hat, scarf, nose, face
    { d: COUNT_D, draw: (u, c) => {
        const cur = Math.floor(u / SEG), w = u - cur * SEG, i = Math.min(cur, 9);
        const done = cur > 9 ? 10 : i;                         // finished snowmen before the current one
        const st = { lift: {} };
        if (cur <= 9) { const who = SAY[i][0]; if (w >= LAND && w < LAND + .5) st.lift[who] = Math.sin((w - LAND) / .5 * Math.PI) * 9; }
        sky(c.t); land(c.t); pile(c.t, cur <= 9 && w < .5 ? Math.sin(w / .5 * Math.PI) : 0);
        friends(c, st); front();
        // back row first so the front row overlaps it
        const order = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
        order.forEach(k => {
          if (k < done) inRow(k, c.t, { glow: 0 });
          else if (k === i && cur <= 9) {
            if (w < ROLL) { const [px, py, r, rot] = rollPos(i, w); snowball(px, py, r, rot); }
            else { const stage = w < TOP ? 1 : w < LAND ? 2 : 3, pop = w < TOP ? Math.max(0, Math.sin(clamp((w - ROLL) / .35) * Math.PI)) * 10 : 0;
              inRow(i, c.t, { stage, pop, glow: w >= LAND ? clamp(1 - (w - LAND) / 2) : 0, wave: w >= LAND && w < LAND + 1.6 ? 1 : 0 }); }
          } });
        if (cur <= 9 && w >= TOP && w < TOP + .6) { const [a, b] = SLOT[i]; C.sparkles(a, b - 46, c.t, 8, 30, '#ffffff'); }
        if (cur <= 9 && w >= LAND && w < LAND + .9) { const [a, b] = SLOT[i]; C.sparkles(a, b - 40, c.t, 8, 36, '#fff6c8'); }
        snowfall(c.t);
        if (!TB) tray(cur > 9 ? 10 : i + (w >= LAND ? 1 : 0), cur <= 9 && w >= LAND ? clamp(1 - (w - LAND) / 4) : 0, c.t);
        if (cur <= 9 && !TB) { const kk = win(w, LAND, SEG - .5, .3);
          C.bigText(String(i + 1), W / 2 - 74, 144, kk, 80, NCOL[i]); C.bigText(NUM[i], W / 2 + 70, 146, kk, 44, '#1d3557'); }
      },
      says: TB ? [] : countSays, sfx: countSfx },

    // 3 – TEN little snowmen! They all wave their stick arms
    { d: 9, draw: (u, c) => {
        sky(c.t); land(c.t); pile(c.t);
        const happy = u > .4 && u < 3.4, L = {};
        ORDER.forEach((k, j) => { L[k] = happy ? hop(c.t + j * .7, 4, 7) : 0; });
        friends(c, { lift: L }); front(); rows(10, c.t, { wave: clamp(u / .4) * clamp((7 - u) / .6) }); snowfall(c.t);
        if (!TB) { tray(10, clamp(1 - u / 3), c.t); C.bigText('10', W / 2 - 74, 144, win(u, .3, 8.4, .3), 80, NCOL[9]); C.bigText('TEN', W / 2 + 70, 146, win(u, .3, 8.4, .3), 44, '#1d3557'); }
      },
      says: TB ? [] : [['buffalo', 'Ten little snowmen!', 1.0, 4.4, BUBX.buffalo - 50, BUBY, 28], ['lion', 'They are waving!', 4.8, 8.4, BUBX.lion, BUBY, 28]],
      sfx: [[.4, 'tada', .4], [.7, 'cheer', .25], [1.2, 'sleigh', .2, .2]] },

    // 4 – recap: count 1..10 again
    { d: 17, draw: (u, c) => {
        sky(c.t); land(c.t); pile(c.t); friends(c); front(); rows(10, c.t);
        x.fillStyle = 'rgba(232,243,255,.95)'; x.fillRect(0, 0, W, H);
        C.bigText("Let's count again!", W / 2, 84, win(u, .4, 16.6, .4), 54, '#1971c2');
        for (let i = 0; i < 10; i++) { const t0 = 2 + i * 1.25, k = clamp((u - t0) / .35), on = u >= t0 && u < t0 + 1.25;
          const cx = 120 + (i % 5) * 180, cy = 212 + Math.floor(i / 5) * 162;
          if (k <= 0) continue;
          if (on) circ(cx - 14, cy, 56 * ease(k), 'rgba(255,215,90,.4)');
          snowman(cx - 14, cy + 50, i, c.t, { s: 1.5 * (.5 + .5 * ease(k)) * (on ? 1.08 : 1), a: k, wave: on ? 1 : 0 });
          C.bigText(String(i + 1), cx + 54, cy + 6, k, 44, NCOL[i]); }
        C.bigText('Well done!', W / 2, 500, win(u, 14.6, 16.8, .3), 44, '#2f9e44');
      },
      sfx: Array.from({ length: 10 }, (_, i) => [2 + i * 1.25, `chime:${NOTES[i]}`, .5]).concat([[14.6, 'cheer', .3]]) },

    // 5 – the sun sinks a little; bye-bye – the friends walk off before the subscribe pill, the snowmen wave
    { d: 16, draw: (u, c) => {
        const eve = .7 * ease(clamp((u - .5) / 5));
        // the whole scene gently lifts before the subscribe pill so no snowman sits behind it
        const lift = 68 * ease(clamp((u - 6.4) / 2.6));
        x.fillStyle = '#ffffff'; x.fillRect(0, 0, W, H); x.save(); x.translate(0, -lift);
        sky(c.t, eve); land(c.t); pile(c.t);
        const wave = u > 4 && u < 9, A = {};
        if (wave) ORDER.forEach((k, j) => { A[k] = .3 + .3 * Math.sin(c.t * 6 + j); });
        const X = { elephant: walk(u, 9.4, 13, POS.elephant[0], -200), lion: walk(u, 9.6, 13, POS.lion[0], -180),
                    rhino: walk(u, 9.4, 13, POS.rhino[0], W + 200), buffalo: walk(u, 9.7, 13, POS.buffalo[0], W + 200) };
        const M = { elephant: u > 9.4 && u < 13, lion: u > 9.6 && u < 13, rhino: u > 9.4 && u < 13, buffalo: u > 9.7 && u < 13 };
        friends(c, { act: A, x: X, mv: M, flipX: u > 9.3 ? { elephant: false, lion: false, rhino: true, buffalo: true } : null }); front();
        rows(10, c.t, { wave: u > 4 && u < 12 ? 1 : 0 });
        x.fillStyle = '#ffffff'; x.fillRect(0, H, W, 130);
        x.restore();
        snowfall(c.t, 18);
      },
      says: [['elephant', 'Goodbye, snowmen!', .8, 3.6, BUBX.elephant + 50, BUBY, 28], ['lion', 'Bye-bye!', 4.4, 6.6, BUBX.lion, BUBY, 28], ['rhino', 'See you soon!', 6.8, 9.2, BUBX.rhino, BUBY, 28]],
      sfx: [[1.0, 'sleigh', .2], [4.6, 'roar', .08], [7.0, 'snort', .1], [9.6, 'trumpet', .1]] },
  ],
});
