// The Big Four – Who Says Tweet? (English story episode). A sunny winter morning on the savanna: the friends find Pip, a tiny blue
// chick who has lost his mama ("Peep! Peep!"). Pip hops onto Ella's head and the friends go looking. At every spot they hear a sound:
// "Quack! Quack!" behind the reeds of the waterhole, "Baa! Baa!" behind a big rock, "Ribbit! Ribbit!" inside a hollow log – each time
// the big question "Who says QUACK?" + slow 3-dot pause, then the reveal (a duck, a lamb, a frog). "Is that your mama?" – "No!"
// At the big tree they hear "Tweet! Tweet!" – it's Mama Bird! Pip flies up into the nest, hearts, "Thank you, friends!".
// Recap card: duck – QUACK, lamb – BAA, frog – RIBBIT, bird – TWEET; bye-bye.
// Learning moments: animal sounds (listen + guess), being kind and helping someone who is lost.
// New music tweet_long: bouncy 'garden stroll' in G – whistle lead (new), bright plucked arpeggios (new), upright bass, rim clicks,
// little bird-trill ornament (new). New sfx: ribbit.
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, hash, rr } = C;
const ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo };
const INK = '#3a2414';
const TB = !!process.env.THUMBBG;
const NOTB = a => TB ? [] : a;

const SC = { elephant: .64, lion: .6, rhino: .6, buffalo: .6 };
const HOFF = { elephant: 82, lion: 58, rhino: 78, buffalo: 74 };
const POS = { lion: [120, true], elephant: [290, true], rhino: [700, false], buffalo: [860, false] };
const headX = (who, px, flip) => px + (flip ? 1 : -1) * HOFF[who] * SC[who];
const BY = 300, EBY = 262;
const ORDER = ['elephant', 'lion', 'rhino', 'buffalo'];
const BLINK = { elephant: .8, lion: .2, rhino: 1.6, buffalo: 2.4 };
const SPOT = 495;                                                        // the hiding spot in the middle
const QY = 72;

// ---------- helpers ----------
function savanna(skyT, t) { S.setT(skyT); S.sky(); S.setT(t); S.land(); }
const say = (c, who, k = .45) => { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * k) : 0; };
const hopH = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;
function actor(who, px, flip, c, o = {}) {
  S.actor(ANI[who], px, !!o.moving, o.act ?? say(c, who), o.sc || SC[who], { flip, blinkOff: o.blink || 0, phase: o.phase || 0, lift: o.lift || 0 });
}
function friends(c, o = {}) {
  ORDER.forEach(k => { const [px0, fl0] = POS[k], ov = (o[k] || {});
    actor(k, ov.x ?? px0, ov.flip ?? fl0, c, { lift: ov.lift || 0, act: ov.act, moving: ov.moving, blink: BLINK[k], phase: BLINK[k] }); });
}
const allHop = (c, on) => Object.fromEntries(ORDER.map(k => [k, { lift: on ? hopH(c.t + BLINK[k], 5, 8) : 0 }]));
const sayAt = (who, txt, a, b, sz = 28) => { const [px, fl] = POS[who]; return [who, txt, a, b, headX(who, px, fl), who === 'elephant' ? EBY : BY, sz]; };
// Pip's place on Ella's head (Ella at POS, flip -> head to the right of her body)
const PIPHEAD = [POS.elephant[0] + 82 * SC.elephant, 462 - 176 * SC.elephant];
const ell = (cx, cy, rx, ry, f, s, lw = 3) => C.ell(cx, cy, rx, ry, f, s, lw);
function eyesAt(cx, cy, gap, r, blink) {
  [-gap / 2, gap / 2].forEach(o => {
    if (blink) { x.strokeStyle = INK; x.lineWidth = 2.5; x.beginPath(); x.moveTo(cx + o - r, cy); x.lineTo(cx + o + r, cy); x.stroke(); }
    else { ell(cx + o, cy, r, r, '#fff', INK, 2); ell(cx + o + .5, cy + .5, r * .58, r * .58, INK); ell(cx + o - r * .2, cy - r * .3, r * .22, r * .22, '#fff'); }
  });
}
const blushAt = (cx, cy, gap, r = 4.5) => { x.fillStyle = 'rgba(255,110,120,.4)'; [-1, 1].forEach(d => { x.beginPath(); x.arc(cx + d * gap / 2, cy, r, 0, 7); x.fill(); }); };
function smileAt(cx, cy, r, open = 0) {
  if (open > .1) { ell(cx, cy + 2, r * .8, 2 + open * 6, '#5a1e1e', INK, 2); return; }
  x.strokeStyle = INK; x.lineWidth = 2.5; x.beginPath(); x.arc(cx, cy - 2, r, .3, Math.PI - .3); x.stroke();
}

// ---------- new characters (own designs) ----------
// Pip: tiny round blue chick with a curly tuft, cream belly, orange beak + feet; o: {flap, sad, open, blink}
function pip(px, py, s, o = {}) {
  x.save(); x.translate(px, py); x.scale(s * (o.flip ? -1 : 1), s);
  x.strokeStyle = '#f08c00'; x.lineWidth = 3; x.lineCap = 'round';
  [-7, 7].forEach(fx => { x.beginPath(); x.moveTo(fx, -4); x.lineTo(fx, 2); x.moveTo(fx - 5, 2); x.lineTo(fx + 5, 2); x.stroke(); });
  const fl = o.flap || 0;
  [-1, 1].forEach(d => { x.save(); x.translate(d * 19, -18); x.rotate(d * (.3 + fl * .9)); ell(d * 5, 0, 9, 13, '#4dabf7', INK, 2.5); x.restore(); });
  ell(0, -20, 21, 20, '#74c0fc', INK, 3);
  ell(0, -14, 13, 11, '#fff4d6');
  // tuft
  x.strokeStyle = INK; x.lineWidth = 2.5; x.beginPath(); x.moveTo(0, -39); x.quadraticCurveTo(-4, -50, 4, -52); x.quadraticCurveTo(10, -50, 6, -45); x.stroke();
  eyesAt(0, -25, 14, 4.2, o.blink);
  x.fillStyle = '#ff922b'; x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(-5, -19); x.lineTo(5, -19); x.lineTo(0, o.open ? -10 : -13); x.closePath(); x.fill(); x.stroke();
  if (o.open) { x.beginPath(); x.moveTo(-4, -17); x.lineTo(4, -17); x.lineTo(0, -9); x.closePath(); x.fill(); x.stroke(); }
  blushAt(0, -17, 24, 3.5);
  if (o.sad) { x.strokeStyle = INK; x.lineWidth = 2; [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 4, -32); x.lineTo(d * 11, -34); x.stroke(); });
    ell(-9, -18 + (o.tear || 0) * 8, 2.4, 3.4, '#a5d8ff', '#4dabf7', 1.2); }
  x.restore();
}
// Mama Bird: bigger blue bird with a little pink scarf
function mamaBird(px, py, s, o = {}) {
  x.save(); x.translate(px, py); x.scale(s * (o.flip ? -1 : 1), s);
  x.fillStyle = '#4dabf7'; x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(26, -20); x.lineTo(52, -34); x.lineTo(50, -12); x.closePath(); x.fill(); x.stroke();
  ell(0, -26, 32, 28, '#74c0fc', INK, 3); ell(-2, -18, 20, 16, '#fff4d6');
  const fl = o.flap || 0;
  x.save(); x.translate(14, -26); x.rotate(-.3 - fl * 1.0); ell(10, 0, 18, 10, '#4dabf7', INK, 2.5); x.restore();
  x.strokeStyle = '#f783ac'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(-20, -40); x.quadraticCurveTo(-4, -32, 14, -42); x.stroke();
  eyesAt(-8, -38, 16, 4.8, o.blink);
  x.fillStyle = '#ff922b'; x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(-26, -34); x.lineTo(-40, -30 + (o.open ? 4 : 0)); x.lineTo(-24, -26); x.closePath(); x.fill(); x.stroke();
  blushAt(-8, -28, 28, 4);
  x.restore();
}
// white duck with an orange bill
function duck(px, py, s, o = {}) {
  x.save(); x.translate(px, py); x.scale(s, s);
  ell(6, -18, 34, 20, '#fffdf5', INK, 3);
  x.fillStyle = '#fffdf5'; x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(36, -26); x.lineTo(50, -38); x.lineTo(42, -16); x.closePath(); x.fill(); x.stroke();
  ell(-14, -48, 20, 19, '#fffdf5', INK, 3);
  x.save(); x.translate(-30, -46); ell(-6, 0, 12, 6 + (o.open ? 2 : 0), '#ff922b', INK, 2.5); if (o.open) { x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(-17, 0); x.lineTo(2, 0); x.stroke(); } x.restore();
  eyesAt(-12, -54, 12, 3.6, o.blink); blushAt(-12, -44, 22, 3.5);
  x.save(); x.translate(10, -18); x.rotate(-.2 - (o.flap || 0)); ell(4, 0, 16, 9, '#f1f3f5', INK, 2.5); x.restore();
  x.restore();
}
// fluffy lamb (cloud body, dark face + legs)
function lamb(px, py, s, o = {}) {
  x.save(); x.translate(px, py); x.scale(s, s);
  x.fillStyle = '#495057'; x.strokeStyle = INK; x.lineWidth = 2.5;
  [-20, -8, 10, 22].forEach(lx => { rr(lx - 4, -18, 8, 20, 3); x.fill(); x.stroke(); });
  const puffs = [[-26, -30, 14], [-12, -40, 16], [6, -42, 16], [22, -32, 14], [10, -22, 14], [-12, -22, 14]];
  x.fillStyle = INK; x.beginPath(); puffs.forEach(([a, b, r]) => { x.moveTo(a + r + 3, b); x.arc(a, b, r + 3, 0, 7); }); x.fill();
  x.fillStyle = '#fffaf0'; x.beginPath(); puffs.forEach(([a, b, r]) => { x.moveTo(a + r, b); x.arc(a, b, r, 0, 7); }); x.fill();
  x.save(); x.translate(-30, -46); x.rotate(o.tilt || 0);
  [-1, 1].forEach(d => { x.save(); x.translate(d * 15, -4); x.rotate(d * .9); ell(0, 6, 5, 11, '#6c757d', INK, 2); x.restore(); });
  ell(0, 0, 15, 17, '#6c757d', INK, 2.5);
  ell(0, -14, 12, 7, '#fffaf0');
  eyesAt(0, -2, 12, 3.4, o.blink); blushAt(0, 6, 18, 3);
  if (o.open) ell(0, 9, 3.5, 2 + o.open * 3, '#5a1e1e', INK, 1.5); else { x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.arc(0, 7, 4, .4, Math.PI - .4); x.stroke(); }
  x.restore();
  x.restore();
}
// round green frog; o.puff = throat puff 0..1
function frog(px, py, s, o = {}) {
  x.save(); x.translate(px, py); x.scale(s, s);
  [-1, 1].forEach(d => ell(d * 22, -6, 14, 8, '#51cf66', INK, 2.5));
  if (o.puff) ell(0, -10, 12 + o.puff * 8, 6 + o.puff * 8, '#d3f9d8', INK, 2);
  ell(0, -22, 28, 20, '#69db7c', INK, 3);
  [-1, 1].forEach(d => { ell(d * 13, -42, 10, 10, '#69db7c', INK, 2.5); });
  eyesAt(0, -42, 26, 5.5, o.blink);
  x.strokeStyle = INK; x.lineWidth = 2.5; x.beginPath(); x.arc(0, -24, 13, .3, Math.PI - .3); x.stroke();
  blushAt(0, -20, 34, 4);
  x.restore();
}

// ---------- hiding spots ----------
function waterhole(t, shake = 0) {
  ell(SPOT, 474, 150, 26, '#74c0fc', INK, 3); ell(SPOT - 30, 470, 80, 10, 'rgba(255,255,255,.35)');
  for (let i = 0; i < 3; i++) { const k = (t * .4 + i / 3) % 1; x.strokeStyle = `rgba(255,255,255,${.6 * (1 - k)})`; x.lineWidth = 2; x.beginPath(); x.ellipse(SPOT + 60, 476, 10 + k * 40, 3 + k * 8, 0, 0, 7); x.stroke(); }
}
function reeds(t, shake = 0) {
  for (let i = 0; i < 11; i++) { const rx = SPOT - 70 + i * 14, h = 70 + hash(i + 3) * 40, sw = Math.sin(t * 1.6 + i) * 3 + Math.sin(t * 40) * shake * 6;
    x.strokeStyle = INK; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(rx, 474); x.quadraticCurveTo(rx + sw * .5, 474 - h * .6, rx + sw, 474 - h); x.stroke();
    x.strokeStyle = '#5c940d'; x.lineWidth = 4; x.stroke();
    if (i % 3 === 1) { x.save(); x.translate(rx + sw, 474 - h); x.rotate(sw * .03); ell(0, 6, 5, 13, '#8a4b1a', INK, 2); x.restore(); } }
}
function bigRock(t, shake = 0) { S.rock(SPOT + Math.sin(t * 40) * shake * 3, 474, .62); }
function hollowLog(t, shake = 0) {
  const dx = Math.sin(t * 40) * shake * 3;
  x.save(); x.translate(SPOT + dx, 470);
  x.fillStyle = '#8a5a2b'; x.strokeStyle = INK; x.lineWidth = 3; rr(-120, -64, 220, 64, 30); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(58,36,20,.35)'; x.lineWidth = 3; [[-80, -50, 40], [-20, -16, 60], [30, -46, 50]].forEach(([a, b, w]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(a + w, b); x.stroke(); });
  ell(100, -32, 22, 32, '#c99a5e', INK, 3); ell(100, -32, 14, 23, '#3a2414');
  [[-60, -66], [40, -66]].forEach(([a, b]) => { ell(a, b + 2, 10, 5, '#69a33a', INK, 2); });
  x.restore();
}
// the big tree with a nest (final round)
const NEST = [570, 238];
function nestTree(t, shake = 0) {
  const sw = Math.sin(t * 40) * shake * 2;
  x.fillStyle = '#7a4e2a'; x.strokeStyle = INK; x.lineWidth = 4;
  x.beginPath(); x.moveTo(SPOT - 30, 474); x.quadraticCurveTo(SPOT - 14, 360, SPOT - 12, 230); x.lineTo(SPOT + 14, 230); x.quadraticCurveTo(SPOT + 16, 360, SPOT + 34, 474); x.closePath(); x.fill(); x.stroke();
  x.lineCap = 'round';
  [[SPOT + 6, 280, NEST[0] + 30, NEST[1] + 10, 12], [SPOT - 4, 290, SPOT - 90, 230, 11]].forEach(([a, b, c2, d, w]) => { [[INK, w + 6], ['#7a4e2a', w]].forEach(([cl, lw]) => { x.strokeStyle = cl; x.lineWidth = lw; x.beginPath(); x.moveTo(a, b); x.lineTo(c2, d); x.stroke(); }); });
  x.save(); x.translate(sw, 0);
  ell(SPOT, 186, 170, 62, '#4f7a2e', INK, 4); ell(SPOT - 10, 170, 150, 46, '#5f8a3a');
  [[SPOT - 90, 160, 60, 22], [SPOT + 80, 166, 64, 22], [SPOT, 146, 80, 20]].forEach(([a, b, rx, ry]) => ell(a, b, rx, ry, '#76a646'));
  x.restore();
}
function nest(front) {
  const [nx, ny] = NEST;
  if (!front) { ell(nx, ny - 4, 42, 14, '#6b4423'); return; }
  x.fillStyle = '#a9743f'; x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(nx - 46, ny - 6); x.quadraticCurveTo(nx, ny + 34, nx + 46, ny - 6); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = '#6b4423'; x.lineWidth = 2; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(nx - 38 + i * 6, ny - 2 + i * 3); x.lineTo(nx + 30 - i * 4, ny + 2 + i * 3); x.stroke(); }
}
// sound arcs coming from (px, py)
function soundArcs(px, py, u, times, dir = 1) {
  times.forEach(a => { const k = (u - a) / .9; if (k < 0 || k > 1) return;
    for (let j = 0; j < 3; j++) { const kk = k - j * .12; if (kk < 0) continue; x.strokeStyle = `rgba(255,255,255,${(1 - kk) * .95})`; x.lineWidth = 5; x.lineCap = 'round';
      x.beginPath(); x.arc(px, py, 18 + kk * 50, dir > 0 ? -.7 : Math.PI - .7, dir > 0 ? .7 : Math.PI + .7); x.stroke();
      x.strokeStyle = `rgba(58,36,20,${(1 - kk) * .7})`; x.lineWidth = 2; x.stroke(); } });
}
function hearts(px, py, u, a) {
  for (let i = 0; i < 6; i++) { const k = ((u - a) * .5 + i / 6) % 1; if (u < a) return;
    const hx = px + Math.sin(k * 6 + i) * 24 + (i - 2.5) * 10, hy = py - k * 90, r = 7 + 3 * Math.sin(i);
    x.save(); x.globalAlpha = Math.sin(k * Math.PI); x.translate(hx, hy); x.fillStyle = '#ff6b8b'; x.strokeStyle = INK; x.lineWidth = 1.5;
    x.beginPath(); x.moveTo(0, r * .9); x.bezierCurveTo(-r * 1.5, -r * .1, -r * .8, -r * 1.2, 0, -r * .45); x.bezierCurveTo(r * .8, -r * 1.2, r * 1.5, -r * .1, 0, r * .9); x.fill(); x.stroke(); x.restore(); }
}
// 3-dot pause pill under the question
function dots(u, c, qT, ansT) {
  if (TB) return;
  const kp = clamp((u - qT - 1.5) / .3) * clamp((ansT - .1 - u) / .2);
  if (kp > 0) { x.save(); x.globalAlpha = kp; x.fillStyle = 'rgba(255,255,255,.92)'; x.strokeStyle = '#1d3557'; x.lineWidth = 3; rr(W / 2 - 62, 112, 124, 40, 20); x.fill(); x.stroke(); x.restore(); }
  for (let k = 0; k < 3; k++) { const a = qT + 1.6 + k * .8; if (u < a || u > ansT - .1) continue;
    const kk = clamp((u - a) / .25), r = 9 * (.6 + .4 * ease(kk)) * (1 + .1 * Math.sin(c.t * 6 + k));
    C.ell(W / 2 - 34 + k * 34, 132, r, r, '#1d3557'); }
}

// ---------- one guessing round ----------
// R: { key, spot (draw fn), front (draw over the animal?), sound, word, Word (big), answer, col, who (who says "Listen!"), listen,
//      animal(px, py, s, o), ax, ay (out position), hideY (offset when hidden), sz, arcs [x, y], last (final round) }
const S1 = 3.4, S2 = 4.7, QT = 6.6, ANS = 11.2;
function roundDraw(R) {
  return (u, c) => {
    savanna(R.sky, c.t);
    const shake = (u > S1 - .2 && u < S1 + .7) || (u > S2 - .2 && u < S2 + .7) ? 1 : 0;
    if (R.back) R.back(c.t, shake);
    // the animal: hidden behind the spot until the reveal, then pops up
    const pk = ease(clamp((u - ANS) / .45)), bob = u > ANS ? Math.sin(clamp((u - ANS) / .45) * Math.PI) * 10 : 0;
    const open = (R.again && u > R.again && u < R.again + .7) ? .8 : 0;
    const drawAnimal = () => { if (u > ANS - .05) R.animal(R.ax, R.ay + R.hideY * (1 - pk) - bob, R.sz, { blink: c.blink(1.3), open, puff: open ? Math.abs(Math.sin(c.t * 12)) : 0, flap: open ? Math.abs(Math.sin(c.t * 14)) * .6 : 0 }); };
    if (!R.front) drawAnimal();
    R.spot(c.t, shake);
    if (R.front) { if (u > ANS - .05) { x.save(); x.beginPath(); x.rect(0, 0, W, 482); x.clip(); drawAnimal(); x.restore(); } }
    // friends (Ella carries Pip on her head)
    const o = allHop(c, u > ANS && u < ANS + 1.4);
    friends(c, o);
    const [hx, hy] = PIPHEAD, ly = o.elephant.lift || 0;
    const pipSays = c.talk('pip') > 0;
    pip(hx - 4, hy - ly, .9, { blink: c.blink(.5), sad: u > R.no, tear: (c.t * .8) % 1, open: pipSays && Math.sin(c.t * 14) > 0, flap: u > ANS && u < ANS + 1.2 ? Math.abs(Math.sin(c.t * 14)) * .7 : 0 });
    soundArcs(R.arcs[0], R.arcs[1], u, [S1, S2], R.arcDir || 1);
    if (u > ANS && u < ANS + 1.4) C.sparkles(R.ax, R.ay - R.sz * 40, c.t, 10, 60);
  };
}
const roundBig = R => NOTB([
  [`${R.Word}! ${R.Word}!`, S1, QT - .2, W / 2, QY, 60, '#ffffff'],
  [`Who says ${R.Word.toUpperCase()}?`, QT, ANS - .15, W / 2, QY, 54, '#ff922b'],
  [R.answer, ANS + .2, ANS + 2.6, W / 2, QY, 62, R.col],
]);
const roundSfx = R => [[S1, R.sound, .6, .1], [S2, R.sound, .6, .1], [S1 - .1, 'rustle', .15], [QT, 'twinkle:E6', .25],
  ...[0, 1, 2].map(k => [QT + 1.6 + k * .8, 'tick', .3]), [ANS, 'pop', .3], [ANS + .2, 'tada', .35], [ANS + .4, 'cheer', .2], ...(R.again ? [[R.again, R.sound, .5, .1]] : [])];
const pipAt = (txt, a, b) => ['pip', txt, a, b, PIPHEAD[0] + 30, PIPHEAD[1] - 100, 28];

const R1 = { sky: 14, back: waterhole, spot: reeds, sound: 'quack', Word: 'Quack', answer: 'A duck!', col: '#ffd43b', animal: duck, ax: SPOT + 72, ay: 484, hideY: 40, sz: 1.25, front: true, arcs: [SPOT + 40, 380], again: 12.4, no: 16.2 };
const R2 = { sky: 15, spot: bigRock, sound: 'baa', Word: 'Baa', answer: 'A lamb!', col: '#ffffff', animal: lamb, ax: SPOT + 10, ay: 392, hideY: 70, sz: 1.2, arcs: [SPOT + 70, 350], again: 12.4, no: 16.2 };
const R3 = { sky: 16, spot: hollowLog, sound: 'ribbit', Word: 'Ribbit', answer: 'A frog!', col: '#69db7c', animal: frog, ax: SPOT - 20, ay: 406, hideY: 60, sz: 1.2, arcs: [SPOT + 128, 438], again: 12.4, no: 16.2 };
// the frog peeks out of the hollow log first, so it is drawn in front of the log once revealed
R3.spot = (t, sh) => hollowLog(t, sh);

function roundShot(R, listen, ask) {
  return { d: 19, draw: roundDraw(R), after: (u, c) => dots(u, c, QT, ANS), big: roundBig(R),
    says: NOTB([sayAt(listen[0], listen[1], .5, 3.2), sayAt('elephant', ask, 13.9, 16.0), pipAt('No! Not my mama.', 16.2, 18.6)]),
    sfx: [...roundSfx(R), [.5, { lion: 'roar', rhino: 'snort', buffalo: 'bellow' }[listen[0]], .14], [13.9, 'trumpet', .16], [16.2, 'peep', .35], [16.6, 'sad', .15]] };
}

// recap rows
const RC = [['duck', 'Quack!', duck, 1.0, '#e67700'], ['lamb', 'Baa!', lamb, .95, '#495057'], ['frog', 'Ribbit!', frog, 1.0, '#2b8a3e'], ['bird', 'Tweet!', mamaBird, .8, '#1c7ed6']];
const RROW = i => 116 + i * 46, RT = i => 2.0 + i * 2.6, RSND = ['quack', 'baa', 'ribbit', 'tweet'];

St.episode({
  title: ['Who Says Tweet?', 72], sub: 'The Big Four', accent: '#1c7ed6', cardBg: '#eef7ff',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'tweet', shift: 0 },
  thumb: ['Who Says Tweet?', 'The Big Four'],
  shots: [
    // 0 – the friends walk in and find a tiny chick crying on the path
    { d: 17, draw: (u, c) => {
        savanna(10 + u * .2, c.t);
        const o = {};
        ORDER.forEach((k, i) => { const [px, fl] = POS[k], a = 4.2 + i * .35, kk = ease(clamp((u - a) / 3.0)), from = fl ? -220 : 1180;
          o[k] = { x: lerp(from, px, kk), moving: kk > 0 && kk < 1 }; });
        friends(c, o);
        const pipSays = c.talk('pip') > 0, hopK = u > 14.2 ? Math.abs(Math.sin(c.t * 7)) * 6 : 0;
        pip(SPOT, 470 - hopK, 1.1, { blink: c.blink(.5), sad: u < 13.6, tear: (c.t * .8) % 1, open: pipSays && Math.sin(c.t * 14) > 0, flap: pipSays ? Math.abs(Math.sin(c.t * 10)) * .5 : 0 });
        if (u > 1.0 && u < 4) soundArcs(SPOT + 26, 430, u, [1.0, 2.4]);
      },
      says: [sayAt('elephant', 'Oh! Who is that?', 7.4, 9.6), ['pip', 'Peep! I lost my mama!', 9.8, 12.6, SPOT, 356, 28],
             sayAt('lion', "Don't worry. We'll help you!", 12.8, 15.8)],
      sfx: [[1.0, 'peep', .45], [2.4, 'peep', .45], [4.4, 'tiptoe', .2], [5.2, 'bump', .15], [7.4, 'trumpet', .18], [9.8, 'peep', .4], [12.8, 'roar', .14], [14.4, 'cheer', .2]] },

    // 1 – Pip hops up Ella's trunk onto her head: "Hop on, little Pip!"
    { d: 9, draw: (u, c) => {
        savanna(13, c.t);
        const trunk = u > .4 && u < 5.4 ? .9 : undefined;
        friends(c, { elephant: { act: trunk }, ...(u > 6.6 ? { lion: { lift: hopH(c.t, 5, 6) }, rhino: { lift: hopH(c.t + 1, 5, 6) }, buffalo: { lift: hopH(c.t + 2, 5, 6) } } : {}) });
        // path: ground -> trunk tip -> head (hops)
        const [hx, hy] = PIPHEAD, p0 = [SPOT - 60, 470], p1 = [hx + 40, 380], p2 = [hx - 4, hy];
        let px = p0[0], py = p0[1];
        const w1 = clamp((u - 2.4) / .8), w2 = clamp((u - 4.0) / .8);
        if (w1 > 0) { px = lerp(p0[0], p1[0], ease(w1)); py = lerp(p0[1], p1[1], ease(w1)) - Math.sin(w1 * Math.PI) * 60; }
        if (w2 > 0) { px = lerp(p1[0], p2[0], ease(w2)); py = lerp(p1[1], p2[1], ease(w2)) - Math.sin(w2 * Math.PI) * 50; }
        const pipSays = c.talk('pip') > 0;
        pip(px, py, .9, { blink: c.blink(.5), open: pipSays && Math.sin(c.t * 14) > 0, flap: (w1 > 0 && w1 < 1) || (w2 > 0 && w2 < 1) ? Math.abs(Math.sin(c.t * 16)) : 0 });
      },
      says: [sayAt('elephant', 'Hop on, little bird!', .5, 2.4), pipAt("Thank you! I'm Pip.", 5.2, 7.6), sayAt('rhino', "Let's go, Pip!", 7.0, 8.8)].filter((s, i) => i !== 2 || true),
      sfx: [[.5, 'trumpet', .16], [2.4, 'boing', .25], [4.0, 'boing', .25], [4.8, 'pop', .2], [5.2, 'peep', .4], [7.0, 'snort', .16]] },

    // 2 – round 1: the waterhole – QUACK
    roundShot(R1, ['lion', 'Listen! What is that?'], 'Is that your mama?'),
    // 3 – round 2: the big rock – BAA
    roundShot(R2, ['rhino', 'Shh! I hear something!'], 'Is that your mama?'),
    // 4 – round 3: the hollow log – RIBBIT
    roundShot(R3, ['buffalo', 'Listen! A new sound!'], 'Is that your mama?'),

    // 5 – the big tree: TWEET – it's Mama Bird! Pip flies up into the nest
    { d: 25, draw: (u, c) => {
        savanna(18, c.t);
        const shake = (u > S1 - .2 && u < S1 + .7) || (u > S2 - .2 && u < S2 + .7) ? 1 : 0;
        nestTree(c.t, shake);
        nest(false);
        const pk = ease(clamp((u - ANS) / .5)), [nx, ny] = NEST;
        const mOpen = (u > S1 && u < S1 + .6) || (u > S2 && u < S2 + .6) || c.talk('mama') > 0 ? Math.sin(c.t * 14) > 0 : false;
        if (u > ANS - .05) mamaBird(nx + 6, ny + 8 - 34 * pk, 1.0, { blink: c.blink(2.1), open: mOpen && u > ANS, flap: u > ANS && u < ANS + 1.4 ? Math.abs(Math.sin(c.t * 12)) : u > 15.6 && u < 18 ? Math.abs(Math.sin(c.t * 10)) * .6 : 0 });
        // Pip flies from Ella's head into the nest
        const [hx, hy] = PIPHEAD, wf = clamp((u - 14.6) / 1.2);
        let px = hx - 4, py = hy;
        const o = allHop(c, (u > ANS && u < ANS + 1.4) || (u > 16.2 && u < 19.4));
        friends(c, o);
        if (wf <= 0) py -= o.elephant.lift || 0;
        if (wf > 0) { px = lerp(hx - 4, nx - 26, ease(wf)); py = lerp(hy, ny + 2, ease(wf)) - Math.sin(wf * Math.PI) * 70; }
        const pipSays = c.talk('pip') > 0;
        if (wf >= 1) { pip(px, py, .9, { flip: true, blink: c.blink(.5), open: pipSays && Math.sin(c.t * 14) > 0, flap: u < 17.4 ? Math.abs(Math.sin(c.t * 12)) * .6 : 0 }); nest(true); }
        else { if (u > ANS - .05) nest(true); pip(px, py, .9, { blink: c.blink(.5), sad: u < ANS, tear: (c.t * .8) % 1, open: pipSays && Math.sin(c.t * 14) > 0, flap: wf > 0 ? Math.abs(Math.sin(c.t * 18)) : 0 }); }
        if (u <= ANS - .05) nest(true);
        soundArcs(nx + 40, ny - 40, u, [S1, S2]);
        if (u > ANS && u < ANS + 1.4) C.sparkles(nx, ny - 30, c.t, 10, 60);
        hearts(nx - 10, ny - 50, u, 16.0);
      },
      after: (u, c) => dots(u, c, QT, ANS),
      big: NOTB([['Tweet! Tweet!', S1, QT - .2, W / 2, QY, 60, '#ffffff'], ['Who says TWEET?', QT, ANS - .15, W / 2, QY, 54, '#ff922b'],
                 ['Mama Bird!', ANS + .2, ANS + 2.6, W / 2, QY, 62, '#4dabf7']]),
      says: NOTB([sayAt('elephant', 'Listen, Pip!', .5, 3.2), pipAt('MAMA!', 13.0, 14.6), ['mama', 'Pip! There you are!', 16.4, 18.8, NEST[0] + 10, NEST[1] - 132, 28],
                  ['mama', 'Thank you, friends!', 19.2, 21.8, NEST[0] + 10, NEST[1] - 132, 28], sayAt('lion', 'Hooray!', 22.0, 24.4)]),
      sfx: [[S1, 'tweet', .55, .1], [S2, 'tweet', .55, .1], [S1 - .1, 'rustle', .2], [QT, 'twinkle:E6', .25], ...[0, 1, 2].map(k => [QT + 1.6 + k * .8, 'tick', .3]),
            [ANS, 'pop', .3], [ANS + .2, 'tada', .4], [ANS + .4, 'cheer', .3], [12.4, 'tweet', .45, .1], [13.0, 'peep', .45], [14.6, 'whoosh', .25], [15.8, 'chime:G6', .4],
            [16.2, 'cheer', .3], [16.4, 'tweet', .35, .1], [19.2, 'tweet', .3, .1], [22.0, 'roar', .14], [22.2, 'laugh', .25]] },

    // 6 – recap card: who says what? – bye-bye (everybody walks off before the subscribe pill)
    { d: 27, draw: (u, c) => {
        savanna(20, c.t);
        nestTree(c.t, 0); nest(false);
        const [nx, ny] = NEST, flapOn = u > 15 && u < 21;
        mamaBird(nx + 6, ny - 26, 1.0, { blink: c.blink(2.1), flap: flapOn ? Math.abs(Math.sin(c.t * 10)) * .6 : 0 });
        pip(nx - 26, ny + 2, .9, { flip: true, blink: c.blink(.5), flap: flapOn ? Math.abs(Math.sin(c.t * 12)) * .6 : 0, open: c.talk('pip') > 0 && Math.sin(c.t * 14) > 0 });
        nest(true);
        const ex = ease(clamp((u - 19.6) / 3.0)), exm = u > 19.6 && ex < 1, o = {};
        ORDER.forEach((k, i) => { const [px, fl] = POS[k], left = fl;
          o[k] = { x: lerp(px, left ? px - 560 : px + 560, ex), flip: u > 19.6 ? !left : fl, moving: exm, lift: u > 15.0 && u < 17.4 ? hopH(c.t + i, 5, 7) : 0 }; });
        friends(c, o);
      },
      after: (u, c) => {
        const k = win(u, .8, 13.6, .5); if (k <= 0) return;
        x.save(); x.globalAlpha = k; x.fillStyle = 'rgba(255,248,236,.97)'; x.strokeStyle = '#1d3557'; x.lineWidth = 4; rr(200, 18, 560, 290, 32); x.fill(); x.stroke(); x.restore();
        C.bigText('Who says what?', W / 2, 54, k, 42, '#1c7ed6');
        RC.forEach(([nm, snd, fn, s, col], r) => { const kk = clamp((u - RT(r)) / .4) * k; if (kk <= 0) return;
          const y = RROW(r), on = u > RT(r) && u < RT(r) + 1.4, b = on ? Math.abs(Math.sin(c.t * 8)) * 4 : 0;
          x.save(); x.globalAlpha = kk;
          fn(320, y + 24 - b, s * .72, { open: on ? .8 : 0, blink: false });
          x.restore();
          C.bigText(`${nm[0].toUpperCase() + nm.slice(1)} says`, 500, y, kk, 34, '#1d3557');
          const k2 = clamp((u - RT(r) - .5) / .3) * k; if (k2 > 0) C.bigText(snd, 660, y, k2, 38, col); });
      },
      says: [sayAt('elephant', 'We helped Pip!', 14.0, 16.4), ['pip', 'Bye-bye! Tweet!', 16.8, 19.2, NEST[0] - 130, NEST[1] - 92, 28], sayAt('lion', 'Bye-bye, friends!', 17.0, 19.4)].filter((s, i) => i !== 2),
      sfx: [...RC.map((_, r) => [RT(r) + .3, RSND[r], .5, .1]), ...RC.map((_, r) => [RT(r), 'pop', .2]),
            [14.0, 'trumpet', .18], [15.0, 'cheer', .3], [16.8, 'tweet', .3, .1], [17.4, 'laugh', .25], [19.8, 'tiptoe', .2], [20.6, 'tiptoe', .2]] },
  ],
});
