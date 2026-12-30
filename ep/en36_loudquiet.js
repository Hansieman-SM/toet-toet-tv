// The Big Four – Loud or Quiet? (English story episode, New Year's Eve). A calm blue New Year's Eve evening on the snowy savanna:
// the big acacia has a row of little paper lanterns under its crown, and up in the crown little Pip (the tiny blue chick from
// "Who Says Tweet?") is asleep in his nest. The friends arrive with party things: "Tonight is New Year's Eve!" – "Let's make music!"
// Round by round a friend plays, and we ask slowly with a 3-dot pause: "Is it LOUD or quiet?"
// Leo – a big drum, BOOM BOOM BOOM → LOUD (the nest wobbles, Pip peeps – "Shh! Pip is sleeping!");
// Ella – a tiny golden bell, ting… ting → quiet (Pip smiles in his sleep); Boris – a party horn, TOOOT → LOUD ("Oops! Too loud!");
// Nico – tiptoes across the snow, tip, tip, tip → quiet. Then midnight: a whispered countdown 5-4-3-2-1, one star lights up per
// number, soft star-flowers bloom in the sky (no bangs), the lanterns glow and everybody WHISPERS "Happy New Year!" – Pip opens one
// eye, smiles, "peep", and sleeps on. Recap card LOUD / QUIET, whispered good night, the friends tiptoe off before the subscribe pill.
// Learning moments: loud and quiet (listening, opposites), counting down 5–1, being considerate (a little one is sleeping).
// New music newyear_long (lib/audio_newyear.py, SAMPLED instruments via lib/sfsynth.py): gentle 3/4 lullaby-waltz in E-flat –
// celesta lead with a clarinet answer in the B part, harp arpeggios, pizzicato-cello bass, soft triangle + brush-kit;
// new sfx softbell, partyhorn.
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
const STAND = { lion: [96, true], rhino: [226, true], elephant: [744, false], buffalo: [880, false] };
const HBY = { lion: 300, rhino: 300, elephant: 268, buffalo: 296 };
const QY = 70;
const TREE = 480, NEST = [500, 318];
const say = (c, who, k = .45) => { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * k) : 0; };
const hopH = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;
const ell = (cx, cy, rx, ry, f, s, lw = 3) => C.ell(cx, cy, rx, ry, f, s, lw);
const standHead = who => STAND[who][0] + (STAND[who][1] ? 1 : -1) * HOFF[who] * SC[who];
const bubX = who => standHead(who) + (STAND[who][1] ? 70 : -70);
const STAGE = { lion: [340, 392], rhino: [340, 392], elephant: [618, 392], buffalo: [618, 392] };

// ---------- New Year's Eve sky (nk 0 = blue evening, 1 = deep night) ----------
function sky(t, nk = 0) {
  const g = x.createLinearGradient(0, 0, 0, 360);
  g.addColorStop(0, C.mix('#3b4a8c', '#1f2552', nk)); g.addColorStop(.6, C.mix('#7d7fc4', '#3d3f80', nk)); g.addColorStop(1, C.mix('#c9b8e6', '#6c62a8', nk));
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { const a = hash(i + 7) * W, b = 14 + hash(i + 40) * 250, tw = .5 + .5 * Math.sin(t * 1.6 + i * 1.7);
    const k = (.35 + .45 * nk) * (.4 + .6 * tw); ell(a, b, 1.3 + hash(i) * 1.4, 1.3 + hash(i) * 1.4, `rgba(255,251,230,${k.toFixed(3)})`); }
  // sleepy crescent moon with a face
  ell(860, 84, 50, 50, 'rgba(255,244,214,.18)');
  x.fillStyle = '#fff4d6'; x.beginPath(); x.arc(860, 84, 32, .5, Math.PI * 2 - .5 + .001); x.arc(875, 76, 27, Math.PI * 2 - .85, .85, true); x.closePath(); x.fill();
  x.strokeStyle = '#c9a94f'; x.lineWidth = 2; x.lineCap = 'round'; x.beginPath(); x.arc(842, 80, 4, .2, Math.PI - .2); x.stroke();
  x.beginPath(); x.arc(846, 96, 5, .3, Math.PI - .3); x.stroke();
}
function land(t) {
  x.fillStyle = '#9aa3d6'; x.beginPath(); x.moveTo(40, 340); x.lineTo(190, 240); x.quadraticCurveTo(230, 222, 270, 238); x.lineTo(440, 340); x.closePath(); x.fill();
  x.fillStyle = '#e4e7fb'; x.beginPath(); x.moveTo(164, 258); x.lineTo(190, 240); x.quadraticCurveTo(230, 222, 270, 238); x.lineTo(298, 256); x.lineTo(270, 264); x.lineTo(250, 254); x.lineTo(228, 266); x.lineTo(206, 254); x.closePath(); x.fill();
  x.fillStyle = '#c5cdf0'; x.beginPath(); x.moveTo(0, 344);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 334 + Math.sin(i * .012 + 1) * 7); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  snowyAcacia(800, 352, .42, '#4c6a52'); snowyAcacia(160, 354, .36, '#4c6a52');
  x.fillStyle = '#e8ecfb'; x.beginPath(); x.moveTo(0, 386);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 378 + Math.sin(i * .008 + .5) * 8); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  ell(W / 2, G + 14, 640, 40, '#dfe4f8');
}
function snowyAcacia(px, py, s, leaf) {
  x.save(); x.translate(px, py); x.scale(s, s);
  x.strokeStyle = '#4a3020'; x.lineCap = 'round';
  x.lineWidth = 9; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-4, -40, 4, -70); x.stroke();
  x.lineWidth = 5; x.beginPath(); x.moveTo(2, -55); x.quadraticCurveTo(-20, -70, -40, -82); x.moveTo(3, -62); x.quadraticCurveTo(25, -72, 42, -84); x.stroke();
  x.fillStyle = leaf; x.beginPath(); x.ellipse(0, -92, 78, 15, 0, 0, 7); x.fill();
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(-6, -104, 62, 8, 0, 0, 7); x.ellipse(22, -101, 36, 6, 0, 0, 7); x.fill();
  x.restore();
}
// the big acacia in the middle with Pip's nest and a row of paper lanterns under the crown (glow 0..1)
const LANT = [[392, 372, '#ff8787'], [424, 380, '#ffd43b'], [456, 384, '#69db7c'], [512, 384, '#74c0fc'], [544, 380, '#b197fc'], [576, 372, '#ffa94d']];
function bigTree(t, glow = .3, wob = 0) {
  const sw = Math.sin(t * 30) * wob * 3;
  x.save(); x.lineCap = 'round';
  x.fillStyle = '#5a3a22'; x.strokeStyle = INK; x.lineWidth = 3.5;
  x.beginPath(); x.moveTo(TREE - 22, G + 4); x.quadraticCurveTo(TREE - 12, 420, TREE - 8, 352); x.lineTo(TREE + 10, 352); x.quadraticCurveTo(TREE + 14, 420, TREE + 26, G + 4); x.closePath(); x.fill(); x.stroke();
  [[TREE - 4, 362, TREE - 90, 336, 9], [TREE + 4, 364, TREE + 96, 334, 9]].forEach(([a, b, c2, d, w]) => { [[INK, w + 5], ['#5a3a22', w]].forEach(([cl, lw]) => { x.strokeStyle = cl; x.lineWidth = lw; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo((a + c2) / 2, d + 16, c2, d); x.stroke(); }); });
  x.translate(sw, 0);
  // lantern string
  x.strokeStyle = 'rgba(29,53,87,.7)'; x.lineWidth = 2; x.beginPath(); x.moveTo(370, 352);
  LANT.forEach(([a, b]) => x.lineTo(a, b - 14)); x.lineTo(598, 352); x.stroke();
  // crown
  ell(TREE, 330, 150, 28, '#3f6b4a', INK, 3.5); ell(TREE - 16, 318, 118, 18, '#4f8058');
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(TREE - 30, 306, 92, 9, 0, 0, 7); x.ellipse(TREE + 70, 310, 52, 7, 0, 0, 7); x.fill();
  // lanterns
  LANT.forEach(([a, b, col], i) => { const g2 = glow * (.8 + .2 * Math.sin(t * 2 + i)), sway = Math.sin(t * 1.3 + i) * 2;
    if (g2 > .05) ell(a + sway, b, 24, 24, `rgba(255,236,170,${(.35 * g2).toFixed(3)})`);
    x.strokeStyle = INK; x.lineWidth = 1.5; x.beginPath(); x.moveTo(a, b - 14); x.lineTo(a + sway, b - 10); x.stroke();
    ell(a + sway, b, 11, 13, C.mix(col, '#fff8e0', .25 + .45 * g2), INK, 2);
    x.strokeStyle = 'rgba(29,53,87,.35)'; x.lineWidth = 1.2; x.beginPath(); x.ellipse(a + sway, b, 5, 13, 0, 0, 7); x.stroke();
    x.fillStyle = INK; rr(a + sway - 5, b - 15, 10, 3, 1.5); x.fill(); rr(a + sway - 5, b + 12, 10, 3, 1.5); x.fill(); });
  x.restore();
}
function nestBack(wob, t) { const sw = Math.sin(t * 30) * wob * 3; ell(NEST[0] + sw, NEST[1] - 4, 36, 11, '#6b4423'); }
function nestFront(wob, t) {
  const sw = Math.sin(t * 30) * wob * 3, [nx, ny] = [NEST[0] + sw, NEST[1]];
  x.fillStyle = '#a9743f'; x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(nx - 40, ny - 6); x.quadraticCurveTo(nx, ny + 28, nx + 40, ny - 6); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = '#6b4423'; x.lineWidth = 2; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(nx - 32 + i * 6, ny - 2 + i * 3); x.lineTo(nx + 26 - i * 4, ny + 1 + i * 3); x.stroke(); }
}
// ---------- Pip (own character from "Who Says Tweet?") ----------
function eyesAt(cx, cy, gap, r, closed) {
  [-gap / 2, gap / 2].forEach(o => {
    if (closed) { x.strokeStyle = INK; x.lineWidth = 2.5; x.beginPath(); x.arc(cx + o, cy - 1, r * .9, .25, Math.PI - .25); x.stroke(); }
    else { ell(cx + o, cy, r, r, '#fff', INK, 2); ell(cx + o + .5, cy + .5, r * .58, r * .58, INK); ell(cx + o - r * .2, cy - r * .3, r * .22, r * .22, '#fff'); }
  });
}
function pip(px, py, s, o = {}) {
  x.save(); x.translate(px, py); x.scale(s, s);
  const fl = o.flap || 0;
  [-1, 1].forEach(d => { x.save(); x.translate(d * 19, -18); x.rotate(d * (.3 + fl * .9)); ell(d * 5, 0, 9, 13, '#4dabf7', INK, 2.5); x.restore(); });
  ell(0, -20, 21, 20, '#74c0fc', INK, 3);
  ell(0, -14, 13, 11, '#fff4d6');
  x.strokeStyle = INK; x.lineWidth = 2.5; x.beginPath(); x.moveTo(0, -39); x.quadraticCurveTo(-4, -50, 4, -52); x.quadraticCurveTo(10, -50, 6, -45); x.stroke();
  if (o.oneEye) { eyesAt(-7, -25, 0, 4.2, true); eyesAt(7, -25, 0, 4.2, false); } else eyesAt(0, -25, 14, 4.2, o.sleep);
  x.fillStyle = '#ff922b'; x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(-5, -19); x.lineTo(5, -19); x.lineTo(0, o.open ? -10 : -13); x.closePath(); x.fill(); x.stroke();
  if (o.open) { x.beginPath(); x.moveTo(-4, -17); x.lineTo(4, -17); x.lineTo(0, -9); x.closePath(); x.fill(); x.stroke(); }
  x.fillStyle = 'rgba(255,110,120,.4)'; [-1, 1].forEach(d => { x.beginPath(); x.arc(d * 12, -17, 3.5, 0, 7); x.fill(); });
  // tiny knitted night cap
  x.fillStyle = '#e64980'; x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(-15, -34); x.quadraticCurveTo(0, -48, 15, -34); x.lineTo(24, -46); x.closePath(); x.fill(); x.stroke();
  ell(26, -48, 4, 4, '#ffffff', INK, 1.5);
  x.restore();
}
// floating z's from the sleeping chick
function zzz(t, k = 1) {
  if (k <= 0) return;
  for (let i = 0; i < 3; i++) { const q = ((t * .35 + i / 3) % 1);
    C.bigText('z', NEST[0] + 26 + q * 34 + Math.sin(q * 6 + i) * 6, NEST[1] - 40 - q * 60, k * Math.sin(q * Math.PI), 18 + q * 12, '#d0ebff'); }
}
function pipInNest(c, o = {}) {
  const wob = o.wob || 0, sw = Math.sin(c.t * 30) * wob * 3, hop = o.hop || 0;
  nestBack(wob, c.t);
  pip(NEST[0] + sw, NEST[1] + 6 - hop, 1, { sleep: !o.awake && !o.oneEye, oneEye: o.oneEye, open: o.open, flap: o.flap || 0 });
  nestFront(wob, c.t);
  if (!o.awake && !o.oneEye) zzz(c.t, o.z ?? 1);
}

// ---------- instruments ----------
function drum(px, py, t, hit = 0) {
  x.save(); x.translate(px, py); x.lineJoin = 'round';
  const sq = 1 - hit * .06;
  x.scale(1, sq);
  ell(0, 24, 44, 12, '#e03131', INK, 3);
  x.fillStyle = '#e03131'; x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(-44, -16); x.lineTo(-44, 24); x.ellipse(0, 24, 44, 12, 0, Math.PI, 0, true); x.lineTo(44, -16); x.stroke(); x.fill();
  x.strokeStyle = '#ffffff'; x.lineWidth = 3; x.beginPath(); for (let i = 0; i <= 8; i++) x.lineTo(-40 + i * 10, i % 2 ? 18 : -8); x.stroke();
  ell(0, -16, 44, 12, '#fff8e6', INK, 3);
  x.restore();
  // sticks
  [[-1, 0], [1, .5]].forEach(([d, ph]) => { const up = Math.max(0, Math.sin(t * 9 + ph * 3)) * (hit > 0 ? 1 : 0);
    x.save(); x.translate(px + d * 20, py - 26 - up * 14); x.rotate(d * (.5 + up * .4)); x.strokeStyle = INK; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -40); x.stroke();
    x.strokeStyle = '#f4c27a'; x.lineWidth = 4; x.stroke(); ell(0, -42, 6, 6, '#ffd8a8', INK, 2); x.restore(); });
}
function bell(px, py, t, ring = 0) {
  x.save(); x.translate(px, py); x.rotate(Math.sin(t * 7) * .25 * ring);
  x.strokeStyle = INK; x.lineWidth = 6; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, -30); x.lineTo(0, -52); x.stroke();
  x.strokeStyle = '#a0522d'; x.lineWidth = 3.5; x.stroke();
  x.fillStyle = '#fcc419'; x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(-8, -30); x.quadraticCurveTo(-12, -6, -24, 6); x.lineTo(24, 6); x.quadraticCurveTo(12, -6, 8, -30); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = 'rgba(255,255,255,.5)'; x.beginPath(); x.ellipse(-8, -10, 3, 9, .2, 0, 7); x.fill();
  ell(0, 9, 5, 5, '#e8a400', INK, 2);
  x.fillStyle = '#e64980'; x.beginPath(); x.moveTo(0, -30); x.lineTo(-10, -36); x.lineTo(-10, -24); x.closePath(); x.moveTo(0, -30); x.lineTo(10, -36); x.lineTo(10, -24); x.closePath(); x.fill(); x.strokeStyle = INK; x.lineWidth = 1.6; x.stroke();
  x.restore();
}
function horn(px, py, t, blow = 0, flip = false) {
  x.save(); x.translate(px, py); x.scale(flip ? -1 : 1, 1); x.lineJoin = 'round';
  // party horn: a striped cone + the paper curl that unrolls when blowing
  x.fillStyle = '#7048e8'; x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(0, -5); x.lineTo(46, -16); x.lineTo(46, 16); x.lineTo(0, 5); x.closePath(); x.fill(); x.stroke();
  x.save(); x.clip(); x.strokeStyle = '#ffd43b'; x.lineWidth = 5; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(8 + i * 11, -20); x.lineTo(14 + i * 11, 20); x.stroke(); } x.restore();
  x.beginPath(); x.moveTo(0, -5); x.lineTo(46, -16); x.lineTo(46, 16); x.lineTo(0, 5); x.closePath(); x.stroke();
  const L = lerp(10, 92, blow);
  x.strokeStyle = INK; x.lineWidth = 15; x.lineCap = 'round'; x.beginPath(); x.moveTo(46, 0);
  if (blow < .25) { x.arc(56, 0, 10, Math.PI, Math.PI * 3); }
  else { x.lineTo(46 + L, Math.sin(t * 9) * 3 * blow); x.arc(46 + L, -8, 8, Math.PI / 2, Math.PI * 2.2, true); }
  x.stroke(); x.strokeStyle = '#ff6b6b'; x.lineWidth = 10; x.stroke();
  x.restore();
}
// sound arcs: big for loud, small for quiet
function arcs(px, py, u, times, loud, dir = 1) {
  times.forEach(a => { const k = (u - a) / (loud ? 1.0 : 1.3); if (k < 0 || k > 1) return;
    for (let j = 0; j < 3; j++) { const kk = k - j * .14; if (kk < 0) continue;
      const r = loud ? 34 + kk * 110 : 18 + kk * 34, a0 = dir > 0 ? -.8 : Math.PI - .8, a1 = dir > 0 ? .8 : Math.PI + .8;
      x.lineCap = 'round'; x.strokeStyle = `rgba(255,255,255,${((1 - kk) * .95).toFixed(3)})`; x.lineWidth = loud ? 9 : 4;
      x.beginPath(); x.arc(px, py, r, a0, a1); x.stroke(); x.strokeStyle = loud ? `rgba(240,62,62,${((1 - kk) * .8).toFixed(3)})` : `rgba(77,171,247,${((1 - kk) * .8).toFixed(3)})`; x.lineWidth = loud ? 4 : 2; x.stroke(); } });
}

// ---------- cast ----------
function walker(who, px, flip, c, o = {}) {
  ell(px, G + 3, 90 * SC[who], 7, 'rgba(40,40,90,.22)');
  S.actor(ANI[who], px, !!o.moving, o.act ?? say(c, who), SC[who], { flip, blinkOff: BLINK[who], phase: BLINK[who], lift: o.lift || 0, noShadow: true, alpha: o.alpha });
}
function cast(c, o = {}) {
  ['lion', 'rhino', 'elephant', 'buffalo'].forEach(w => {
    const px = (o.x && o.x[w]) ?? STAND[w][0];
    walker(w, px, (o.flip && o.flip[w] !== undefined) ? o.flip[w] : STAND[w][1], c, { lift: (o.lift && o.lift[w]) || 0, moving: o.mv && o.mv[w] });
  });
}
function snowfall(t, n = 14, a = .5) {
  for (let i = 0; i < n; i++) { const sp = 10 + hash(i + 3) * 14, r = 1.2 + hash(i + 9) * 1.6;
    const py = ((hash(i + 7) * (H + 30) + t * sp) % (H + 30)) - 15, px = (hash(i + 1) * (W + 40) + Math.sin(t * .7 + i) * 14) % (W + 40) - 20;
    x.fillStyle = `rgba(255,255,255,${(a * (.55 + hash(i + 5) * .45)).toFixed(3)})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
}
function scene(t, nk = 0) { S.setT(t); sky(t, nk); land(t); }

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
const big = (txt, a, b, col, size = 56, y = QY) => [txt, a, b, W / 2, y, size, col];

// ---------- rounds ----------
// who plays, what, loud?, the sound times inside the round, lines
const RD = 16, QT = 4.6, AT = 9.2;
const ROUNDS = [
  { who: 'lion', inst: 'drum', loud: true, hits: [1.6, 2.2, 2.8], intro: 'I have a big drum!', after: ['elephant', 'Shh! Pip is sleeping!'] },
  { who: 'elephant', inst: 'bell', loud: false, hits: [1.6, 2.6, 3.6], intro: 'I have a tiny bell.', after: ['elephant', 'Nice and quiet.'] },
  { who: 'buffalo', inst: 'horn', loud: true, hits: [1.6], intro: 'Look! A party horn!', after: ['buffalo', 'Oops! Too loud!'] },
  { who: 'rhino', inst: 'tiptoe', loud: false, hits: [1.4, 2.0, 2.6, 3.2], intro: 'I can tiptoe!', after: ['rhino', 'Tip, tip, tip!'] },
];
const SND = { drum: ['drum', .55], bell: ['softbell:A6', .22], horn: ['partyhorn', .4], tiptoe: ['tiptoe', .3] };
function instrument(r, u, c, play) {
  const [px, py] = STAGE[r.who], k = TB ? 1 : clamp((u - .9) / .4) * clamp((14.8 - u) / .5); if (k <= 0) return;
  const active = play.some(a => u > a - .05 && u < a + .5), act = play.some(a => u > a && u < a + 1.4);
  x.save(); x.globalAlpha *= k;
  if (r.inst !== 'tiptoe') ell(px, py + 4, 70, 70, 'rgba(255,248,214,.22)');
  if (r.inst === 'drum') drum(px, py + 10, c.t, active ? 1 : 0);
  if (r.inst === 'bell') bell(px, py + 6, c.t, act ? 1 : .15);
  if (r.inst === 'horn') { const b = play.reduce((m, a) => Math.max(m, clamp((u - a) / .25) * clamp((a + 1.5 - u) / .3)), 0); x.translate(px, py); x.scale(1.4, 1.4); horn(-10, -10, c.t, b, true); }
  x.restore();
}
function playTimes(r) { return r.hits.concat(r.hits.map(h => h + (AT + .3) - r.hits[0])); }
function roundShot(i) {
  const r = ROUNDS[i], who = r.who, play = playTimes(r);
  const tipX = u => { if (r.inst !== 'tiptoe') return STAND[who][0]; const k = clamp((u - 1.2) / 2.6), k2 = clamp((u - AT - .1) / 2.4);
    return STAND[who][0] + Math.sin(k * Math.PI) * 60 + Math.sin(k2 * Math.PI) * 60; };
  return {
    d: RD, draw: (u, c) => {
      scene(c.t, .1 + i * .08);
      const loudNow = r.loud && play.some(a => u > a && u < a + 1.4);
      bigTree(c.t, .3, loudNow ? 1 : 0);
      const startled = r.loud && play.some(a => u > a + .1 && u < a + 2.2);
      pipInNest(c, { wob: loudNow ? 1 : 0, awake: startled, open: startled && Math.sin(c.t * 14) > 0, flap: startled ? Math.abs(Math.sin(c.t * 14)) * .7 : 0, hop: startled ? hopH(c.t, 8, 4) : 0 });
      const lift = {}, X = {}; const nod = (u > AT && u < AT + 1.4) || (u > 12 && u < 13.4) ? hopH(c.t, 6, 6) : 0; lift[who] = nod;
      if (r.inst === 'tiptoe') { X.rhino = tipX(u); lift.rhino = (u > 1.2 && u < 3.8) || (u > AT + .1 && u < AT + 2.5) ? Math.abs(Math.sin(c.t * 6)) * 4 : nod; }
      // everyone "shh": the others duck a little after a loud sound
      cast(c, { x: X, lift, mv: { rhino: r.inst === 'tiptoe' && ((u > 1.2 && u < 3.8) || (u > AT + .1 && u < AT + 2.5)) } });
      // tiptoe paw prints in the snow
      if (r.inst === 'tiptoe') for (let k = 0; k < 6; k++) { const ta = 1.4 + k * .4; if (u < ta) continue; const px = STAND.rhino[0] + 10 + k * 18;
        ell(px, G + 10 + (k % 2) * 6, 5, 2.6, `rgba(120,130,190,${(.5 * clamp((15 - u) / 1)).toFixed(3)})`); }
      snowfall(c.t, 12, .45);
    },
    after: (u, c) => {
      instrument(r, u, c, play);
      const [px, py] = STAGE[who];
      if (r.inst === 'tiptoe') arcs(tipX(u) + 70, G - 20, u, play, false, 1);
      else arcs(px + (STAND[who][1] ? 40 : -40), py - 6, u, play, r.loud, STAND[who][1] ? 1 : -1);
      dots(u, c, QT, AT);
      if (u > AT && u < AT + 1.4) C.sparkles(px, py - 20, c.t, 8, 70, '#ffd43b');
    },
    big: NOTB([big('Is it LOUD or quiet?', QT, AT - .15, '#ffffff', 50),
               r.loud ? big('LOUD!', AT, 12.0, '#ff6b6b', 76) : big('quiet…', AT, 12.0, '#a5d8ff', 42)]),
    says: NOTB([[who, r.intro, .2, 2.8, bubX(who), HBY[who], 28],
                [r.after[0], r.after[1], 12.2, 15.4, bubX(r.after[0]), HBY[r.after[0]], 28]].concat(r.loud ? [] : [])),
    sfx: [[.2, who === 'elephant' ? 'trumpet' : who === 'rhino' ? 'snort' : who === 'lion' ? 'roar' : 'bellow', who === 'lion' ? .03 : .06, (STAND[who][0] - 480) / 600],
          ...play.map(a => [a, SND[r.inst][0], SND[r.inst][1], (STAGE[who][0] - 480) / 600]),
          ...(r.loud ? [[r.hits[0] + .5, 'peep', .2, .05], [AT + .8, 'peep', .18, .05]] : []),
          [QT, 'twinkle:E6', .22], ...dotSfx(QT), [AT - .05, 'chime:' + (r.loud ? 'A#5' : 'D#6'), .35]],
  };
}

// ---------- finale: midnight, a whispered countdown, star-flowers bloom, "Happy New Year!" ----------
const CD = [5.0, 6.6, 8.2, 9.8, 11.4], BLOOM = 13.0;
const CSTAR = [[150, 150], [300, 96], [480, 70], [660, 96], [810, 150]];
const FLOW = [[200, 110, '#ffd43b'], [380, 160, '#ff8fab'], [560, 120, '#8ce99a'], [740, 170, '#74c0fc'], [880, 230, '#b197fc'], [90, 220, '#ffa94d']];
function starFlower(px, py, col, k, t) {
  if (k <= 0) return;
  const r = 14 + ease(clamp(k / .6)) * 46, a = k < .7 ? 1 : clamp((1.6 - k) / .9);
  x.save(); x.globalAlpha = a * .95; x.translate(px, py); x.rotate(t * .15);
  for (let j = 0; j < 12; j++) { const ang = j / 12 * Math.PI * 2; x.strokeStyle = col; x.lineWidth = 3; x.lineCap = 'round';
    x.beginPath(); x.moveTo(Math.cos(ang) * r * .3, Math.sin(ang) * r * .3); x.lineTo(Math.cos(ang) * r, Math.sin(ang) * r); x.stroke();
    ell(Math.cos(ang) * r, Math.sin(ang) * r, 3.5, 3.5, '#fffbe6'); }
  ell(0, 0, 6, 6, '#fffbe6');
  x.restore();
}
function finale() {
  return {
    d: 26, draw: (u, c) => {
      const nk = clamp(.4 + u / 8);
      scene(c.t, nk);
      // countdown stars light up one per number
      CSTAR.forEach(([a, b], k) => { const kk = clamp((u - CD[k]) / .4); if (kk <= 0) return;
        ell(a, b, 18 * kk, 18 * kk, 'rgba(255,240,180,.25)'); C.sparkles(a, b, c.t + k, 5, 14 * kk, '#fff3bf'); ell(a, b, 5 * kk, 5 * kk, '#fffbe6'); });
      FLOW.forEach(([a, b, col], k) => { for (let rep = 0; rep < 3; rep++) starFlower(a, b, col, (u - BLOOM - k * .7 - rep * 4.2) / 2.2, c.t); });
      bigTree(c.t, clamp(.3 + (u - BLOOM) / 1.5 * .7), 0);
      const woke = u > 19.0 && u < 23.0;
      pipInNest(c, { oneEye: woke, open: u > 20.0 && u < 20.6, z: woke ? 0 : clamp((CD[0] - .6 - u) / .5) + clamp((u - BLOOM - 1) / .8) });
      const hop = k => u > BLOOM + .5 && u < BLOOM + 4 ? hopH(c.t + k, 4, 5) : 0;
      cast(c, { lift: { lion: hop(0), rhino: hop(1), elephant: hop(2), buffalo: hop(3) } });
      snowfall(c.t, 14, .5);
    },
    after: (u, c) => {
      if (TB) return;
      ['5', '4', '3', '2', '1'].forEach((n, k) => C.bigText(n, W / 2, 180, win(u, CD[k], CD[k] + 1.4, .2), 56, '#fff3bf'));
      C.bigText('(whisper)', W / 2, 226, win(u, CD[0], CD[4] + 1.4, .3), 24, '#d0ebff');
    },
    big: NOTB([big("It's almost midnight!", .6, 4.6, '#fff3bf', 46), big('Happy New Year!', BLOOM, 18.6, '#ffd43b', 60)]),
    says: NOTB([['elephant', "Let's count down quietly!", 1.2, 4.6, bubX('elephant'), HBY.elephant, 28],
                ['lion', 'Happy New Year, Pip!', 19.0, 22.0, bubX('lion') + 30, HBY.lion, 26],
                ['buffalo', 'Sleep tight!', 22.4, 25.4, bubX('buffalo'), HBY.buffalo, 26]]),
    sfx: [[.6, 'twinkle:A#5', .2], [1.2, 'trumpet', .04, .5], ...CD.map((a, k) => [a, 'softbell:' + ['A#5', 'G#5', 'G5', 'F5', 'D#5'][k], .22, (CSTAR[k][0] - 480) / 600]),
          ...FLOW.map(([a], k) => [BLOOM + k * .7, 'twinkle:' + ['D#6', 'G6', 'A#6', 'D#7', 'G6', 'A#6'][k], .2, (a - 480) / 600]), [BLOOM + .1, 'tada', .18],
          [20.0, 'peep', .14, .05], [23.0, 'snore:1.4', .2, .05]],
  };
}

St.episode({
  title: ['Loud or Quiet?', 76], sub: 'The Big Four', accent: '#5f3dc4', cardBg: '#f3f0ff',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'newyear', shift: 0 },
  thumb: ['Loud or Quiet?', 'The Big Four'],
  shots: [
    // 0 – New Year's Eve evening: the friends walk in; Pip is asleep in his nest
    { d: 17, draw: (u, c) => {
        scene(c.t, 0);
        bigTree(c.t, .3);
        pipInNest(c, { z: clamp((u - 2) / 1) });
        const wk = ease(clamp(u / 4.0)), mv = u < 4.0;
        const X = { lion: lerp(-120, STAND.lion[0], wk), rhino: lerp(-60, STAND.rhino[0], wk), elephant: lerp(1100, STAND.elephant[0], wk), buffalo: lerp(1180, STAND.buffalo[0], wk) };
        cast(c, { x: X, mv: { lion: mv, rhino: mv, elephant: mv, buffalo: mv }, lift: u > 6.6 && u < 8.2 ? { lion: hopH(c.t, 5, 6), rhino: hopH(c.t + 1, 5, 6), elephant: hopH(c.t + 2, 5, 6), buffalo: hopH(c.t + 3, 5, 6) } : {} });
        snowfall(c.t, 16, .5);
      },
      says: NOTB([['elephant', "Tonight is New Year's Eve!", 4.2, 7.0, bubX('elephant'), HBY.elephant, 28], ['lion', "Let's make music!", 7.2, 9.8, bubX('lion') + 20, HBY.lion, 28],
                  ['buffalo', 'Look! Baby Pip!', 10.2, 13.0, bubX('buffalo'), HBY.buffalo, 28], ['rhino', 'He is sleeping.', 13.4, 16.4, bubX('rhino'), HBY.rhino, 28]]),
      sfx: [[.3, 'crunch', .22, -.6], [.9, 'crunch', .22, .6], [1.5, 'crunch', .22, -.5], [2.1, 'crunch', .22, .5], [2.7, 'crunch', .18, -.4], [3.3, 'crunch', .18, .4],
            [4.2, 'trumpet', .06, .5], [7.2, 'roar', .03, -.6], [7.4, 'cheer', .15], [10.2, 'bellow', .05, .6], [11.0, 'snore:1.4', .2, .05], [13.4, 'snort', .05, -.4]] },

    // 1 – "Loud or quiet?"
    { d: 10, draw: (u, c) => {
        scene(c.t, .05); bigTree(c.t, .3); pipInNest(c);
        cast(c, { lift: u > 1 && u < 2.4 ? { lion: hopH(c.t, 5, 6), buffalo: hopH(c.t + 2, 5, 6) } : {} });
        snowfall(c.t, 12, .45);
      },
      after: (u, c) => {
        if (TB) return;
        const k = win(u, 1.2, 9.4, .4); if (k <= 0) return;
        C.bigText('LOUD', 330, 196, k, 70, '#ff6b6b'); C.bigText('quiet', 640, 200, k, 40, '#a5d8ff');
        arcs(410, 196, (u - 1.4) % 2.2, [0], true, 1); arcs(700, 200, (u - 2.4) % 2.2, [0], false, 1);
      },
      big: NOTB([big('Loud or quiet?', .6, 5.0, '#ffffff', 64)]),
      says: NOTB([['elephant', "Let's listen carefully!", 5.6, 9.0, bubX('elephant'), HBY.elephant, 28]]),
      sfx: [[.6, 'twinkle:D#6', .25], [.8, 'chime:A#5', .3], [1.4, 'drum', .3, -.3], [2.4, 'softbell:D#7', .18, .3], [5.6, 'trumpet', .05, .5]] },

    roundShot(0), roundShot(1), roundShot(2), roundShot(3),
    finale(),

    // 7 – recap: LOUD / QUIET
    { d: 14, draw: (u, c) => { scene(c.t, .8); bigTree(c.t, 1); pipInNest(c); cast(c); snowfall(c.t, 10, .4); },
      after: (u, c) => {
        if (TB) return;
        const k = win(u, .5, 13.2, .5); if (k <= 0) return;
        x.save(); x.globalAlpha = k; x.fillStyle = 'rgba(255,255,255,.97)'; x.strokeStyle = INK; x.lineWidth = 4; rr(150, 120, 660, 300, 32); x.fill(); x.stroke(); x.restore();
        C.bigText('Loud and quiet!', W / 2, 66, k, 56, '#ffffff');
        const rows = [[208, 'LOUD', '#e03131', true], [340, 'quiet', '#1c7ed6', false]];
        rows.forEach(([y, word, wc, loud], j) => {
          const t0 = 1.2 + j * 4.2, kk = clamp((u - t0) / .5) * k; if (kk <= 0) return;
          const on = u > t0 && u < t0 + 4.0;
          x.save(); x.globalAlpha = kk;
          if (on) { x.fillStyle = loud ? 'rgba(255,135,135,.25)' : 'rgba(116,192,252,.25)'; rr(176, y - 58, 608, 116, 40); x.fill(); }
          if (loud) { drum(260, y + 10, c.t, on && (u - t0) % 1 < .2 ? 1 : 0); horn(360, y - 4, c.t, on ? clamp(((u - t0 - 1.6) % 2.6) / .3) : 0); }
          else { bell(260, y + 18, c.t, on ? 1 : .1); for (let p = 0; p < 4; p++) ell(340 + p * 20, y + 12 + (p % 2) * 8, 6, 3, 'rgba(90,100,170,.6)'); }
          x.restore();
          if (on) arcs(loud ? 470 : 430, y, (u - t0) % 1.4, [0], loud, 1);
          C.bigText(word, loud ? 640 : 620, y, kk, loud ? 76 : 44, wc);
        });
      },
      sfx: [[1.2, 'drum', .35, -.4], [1.8, 'drum', .3, -.4], [2.8, 'partyhorn', .25, -.2], [5.4, 'softbell:A#6', .2, -.4], [6.6, 'tiptoe', .25, -.2], [8.6, 'twinkle:D#6', .2]] },

    // 8 – whispered good night: everyone tiptoes off
    { d: 13, draw: (u, c) => {
        scene(c.t, .85); bigTree(c.t, 1); pipInNest(c);
        const ex = ease(clamp((u - 5.0) / 4.0)), exm = u > 5.0 && ex < 1;
        const X = { lion: lerp(STAND.lion[0], -300, ex), rhino: lerp(STAND.rhino[0], -200, ex), elephant: lerp(STAND.elephant[0], 1240, ex), buffalo: lerp(STAND.buffalo[0], 1320, ex) };
        const F = u > 5.0 ? { lion: false, rhino: false, elephant: true, buffalo: true } : {};
        cast(c, { x: X, flip: F, mv: { lion: exm, rhino: exm, elephant: exm, buffalo: exm } });
        snowfall(c.t, 14, .5);
      },
      says: NOTB([['elephant', 'Good night, Pip!', .6, 3.0, bubX('elephant'), HBY.elephant, 26], ['lion', 'Shh… bye-bye!', 2.6, 5.0, bubX('lion') + 30, HBY.lion, 26]]),
      sfx: [[.6, 'softbell:D#6', .15, .5], [5.2, 'tiptoe', .22, -.4], [6.2, 'tiptoe', .2, .4], [7.4, 'tiptoe', .18, -.3]] },
  ],
});
