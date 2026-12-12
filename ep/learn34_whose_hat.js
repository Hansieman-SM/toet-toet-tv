// Learning series #34 (THEMES #32) – Can You Find It? (December, winter): Whose Hat Is It? with The Big Four.
// A crisp snowy morning on the savanna (snow-capped acacias, the pink mountain, gentle snowfall). Between two wooden posts with snow
// caps hangs a washing line with five winter hats on clothes pegs (own designs): a pink EARMUFF HAT with two big fluffy muffs, a green
// beanie with a striped HORN WARMER, a BIG orange bobble hat, a long blue stocking cap with TWO HORN HOLES and a TINY blue bobble hat.
// Below stand The Big Four, and Robin (a little round robin, new small character) sits on a snowy stump. "Brr! It's cold!"
// Per round (17 s): "Which hat is Ella's?" + a clue ("Ella has BIG ears!") while a dashed golden ring pulses around that feature,
// a slow 3-dot pause above the friend's head, then the right hat glows and wiggles, the peg pops open and the hat floats down onto its
// owner (soft woolly 'whump'), the answer in big letters ("The earmuff hat!") and a happy thank-you. Rounds: Ella (big ears ->
// earmuff hat), Nico (a horn -> horn hat), Leo (big mane -> the BIG hat), Boris (two horns -> hat with two holes), Robin (tiny ->
// the tiny hat). Recap with everyone wearing their hats + names, "Well done!", bye-bye – the friends walk off and Robin flies away
// before the subscribe pill.
// Learning moment: look carefully and match by a feature (size, ears, horns) – visual reasoning, BIG / tiny, one / two.
// New music hats_long: gentle 3/4 waltz in E – lute lead (new), boomwhacker tube pops on beats 2 + 3 (new), pizzicato bass, warm pad;
// new sfx 'peg' (clothes-peg clack) and 'hatland' (soft woolly whump).
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, hash, rr } = C;
const ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo };
const INK = '#3a2414', G = S.GROUND;
const TB = !!process.env.THUMBBG;
const NOTB = a => TB ? [] : a;
const LDY = TB ? 66 : 0;                                   // thumbnail: washing line a bit lower (title sits on top)

const SC = { elephant: .64, lion: .6, rhino: .6, buffalo: .6 };
const HL = { lion: [-58, -92], elephant: [-82, -135], rhino: [-78, -70], buffalo: [-74, -78] };
const BLINK = { elephant: .8, lion: .2, rhino: 1.6, buffalo: 2.4 };
const POS = { elephant: [150, true], lion: [385, true], rhino: [630, false], buffalo: [835, false] };
const ORDER = ['elephant', 'lion', 'rhino', 'buffalo'];
const NAME = { elephant: 'Ella', lion: 'Leo', rhino: 'Nico', buffalo: 'Boris', robin: 'Robin' };
const STUMP = 505, RH = [496, 398];                        // Robin's stump + Robin's head centre
const BYW = { elephant: 250, lion: 280, rhino: 290, buffalo: 285, robin: 300 }, QY = 40, CY = 86;
const say = (c, who, k = .45) => { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * k) : 0; };
const hopH = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;
const ell = (cx, cy, rx, ry, f, s, lw = 3) => C.ell(cx, cy, rx, ry, f, s, lw);
const st = (lw = 3, col = INK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.lineCap = 'round'; };
// head centre on screen (ignoring the small talk wobble)
const headPos = (who, px, lift = 0) => { const [hx, hy] = HL[who], sc = SC[who], fl = POS[who][1]; return [px + (fl ? -1 : 1) * hx * sc, G + hy * sc - lift]; };

// ---------- winter savanna ----------
function winterSky(t) {
  const g = x.createLinearGradient(0, 0, 0, 330); g.addColorStop(0, '#a9cdee'); g.addColorStop(1, '#eef5fc');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  ell(790, 70, 60, 60, 'rgba(255,250,225,.45)'); ell(790, 70, 38, 38, '#fff3c4');
  for (let i = 0; i < 4; i++) { const cx = ((hash(i) * 1200 - t * (5 + i * 2)) % 1200 + 1200) % 1200 - 120, cy = 40 + hash(i + 9) * 70;
    x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); [[0, 0, 20], [24, -10, 26], [50, 0, 20]].forEach(([a, b, r]) => { x.moveTo(cx + a + r, cy + b); x.arc(cx + a, cy + b, r, 0, 7); }); x.fill(); }
}
function snowyAcacia(px, py, s) {
  S.acacia(px, py, s);
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(px - 6 * s, py - 104 * s, 62 * s, 8 * s, 0, 0, 7); x.ellipse(px + 22 * s, py - 101 * s, 36 * s, 6 * s, 0, 0, 7); x.fill();
}
function winterLand(t) {
  S.mountain();
  x.fillStyle = '#e4eef8'; x.beginPath(); x.moveTo(0, 340);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 328 + Math.sin(i * .01) * 6); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  snowyAcacia(250, 350, .55); snowyAcacia(720, 346, .45);
  x.fillStyle = '#f3f8fd'; x.beginPath(); x.moveTo(0, 380);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 372 + Math.sin(i * .007 + 2) * 8); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  ell(W / 2, G + 10, 620, 38, '#e6eff8');
  x.strokeStyle = '#c9a25a'; x.lineWidth = 2.2; x.lineCap = 'round';
  for (let i = 0; i < 40; i++) { const gx = hash(i + 7) * W, gh = 6 + hash(i * 3) * 9, sw = Math.sin(t * 1.6 + gx * .02) * 2;
    x.beginPath(); x.moveTo(gx, 378); x.quadraticCurveTo(gx + sw * .5, 378 - gh * .6, gx + sw, 378 - gh); x.stroke(); }
}
function snowfall(t, n = 30) {
  for (let i = 0; i < n; i++) { const sp = 18 + hash(i + 2) * 16, r = 1.6 + hash(i + 4) * 2;
    const fx = (hash(i) * (W + 40) + Math.sin(t * .8 + i) * 16) - 20, fy = ((hash(i + 5) * 600 + t * sp) % 600) - 30;
    ell(fx, fy, r, r, 'rgba(255,255,255,.95)', 'rgba(110,140,180,.45)', 1); }
}
// ---------- washing line ----------
const P0 = 60, P1 = 900;
const lineY = lx => 104 + LDY + 26 * Math.sin(Math.PI * clamp((lx - P0) / (P1 - P0)));
function posts() {
  [P0, P1].forEach(px => {
    x.fillStyle = '#a8703f'; st(3); rr(px - 8, 92 + LDY, 16, G + 6 - 92 - LDY, 5); x.fill(); x.stroke();
    st(1.4, 'rgba(110,70,40,.4)'); [150, 240, 330].forEach(yy => { x.beginPath(); x.moveTo(px - 4, yy + LDY * .5); x.lineTo(px + 3, yy + 8 + LDY * .5); x.stroke(); });
    ell(px, 92 + LDY, 14, 7, '#ffffff', 'rgba(110,140,180,.5)', 1.5);
    ell(px, G + 6, 26, 6, 'rgba(90,120,160,.25)');
  });
}
function line() {
  st(2.6, '#8d6e63'); x.beginPath();
  for (let lx = P0; lx <= P1; lx += 10) { const ly = lineY(lx); lx === P0 ? x.moveTo(lx, ly) : x.lineTo(lx, ly); } x.stroke();
}
function peg(px, py, open = 0) {
  x.save(); x.translate(px, py); x.rotate(open * .5);
  x.fillStyle = '#d9a066'; st(1.8); rr(-3.5, -7, 7, 18, 2.5); x.fill(); x.stroke();
  x.fillStyle = '#adb5bd'; x.fillRect(-4, 0, 8, 3);
  x.restore();
}

// ---------- the hats (drawn in the owner's head units, origin = head centre) ----------
function fluffy(cx, cy, r, col = '#ffffff') {
  x.fillStyle = col; st(2.2);
  x.beginPath(); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; x.moveTo(cx + Math.cos(a) * r * .72 + r * .34, cy + Math.sin(a) * r * .72); x.arc(cx + Math.cos(a) * r * .72, cy + Math.sin(a) * r * .72, r * .34, 0, 7); }
  x.fill(); x.stroke(); ell(cx, cy, r * .8, r * .8, col);
}
function knitLines(x0, x1, y0, y1, step, col) {
  st(1.6, col); for (let k = x0; k <= x1; k += step) { x.beginPath(); x.moveTo(k, y0); x.lineTo(k, y1); x.stroke(); }
}
function hatElla(t) {
  st(4, '#c2255c'); [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 36, -36); x.quadraticCurveTo(d * 60, -40, d * 60, -18); x.stroke(); });
  [-1, 1].forEach(d => { fluffy(d * 60, -2, 22, '#ffffff'); ell(d * 60, -2, 13, 13, '#f783ac', INK, 2.2); ell(d * 56, -7, 4, 3, 'rgba(255,255,255,.7)'); });
  x.fillStyle = '#f06595'; st(3); x.beginPath(); x.moveTo(-40, -32); x.bezierCurveTo(-40, -96, 40, -96, 40, -32); x.closePath(); x.fill(); x.stroke();
  st(2.4, '#ffffff'); [-74, -60].forEach(yy => { x.beginPath(); for (let k = -30; k <= 30; k += 10) { const w = Math.sqrt(Math.max(0, 1 - ((yy + 32) / 64) ** 2)); x.lineTo(k * (w + .15), yy + (k / 10 % 2 ? 4 : -4)); } x.stroke(); });
  x.fillStyle = '#ffd8e8'; st(2.6); rr(-44, -42, 88, 16, 8); x.fill(); x.stroke();
  knitLines(-38, 38, -40, -28, 8, 'rgba(194,37,92,.3)');
  fluffy(0, -96, 12, '#ffffff');
}
function hatLeo(t) {
  x.fillStyle = '#ffa94d'; st(3); x.beginPath(); x.moveTo(-60, -38); x.bezierCurveTo(-60, -110, 60, -110, 60, -38); x.closePath(); x.fill(); x.stroke();
  [[-28, -72], [0, -84], [28, -72], [-14, -58], [14, -58], [-42, -52], [42, -52]].forEach(([a, b], i) => {
    x.fillStyle = i % 2 ? '#fff3bf' : '#ffd43b'; x.beginPath();
    for (let j = 0; j < 10; j++) { const q = j / 10 * Math.PI * 2 - Math.PI / 2, r = j % 2 ? 2.6 : 6; x.lineTo(a + Math.cos(q) * r, b + Math.sin(q) * r); } x.closePath(); x.fill(); });
  x.fillStyle = '#e8590c'; st(2.8); rr(-64, -48, 128, 20, 10); x.fill(); x.stroke();
  knitLines(-56, 56, -46, -30, 9, 'rgba(255,255,255,.35)');
  fluffy(0, -106, 15, '#ffd43b');
}
function hatNico(t) {
  // striped horn warmer (fits over the horn), hangs from the beanie
  x.save(); x.beginPath(); x.moveTo(-14, 14); x.lineTo(2, -40); x.lineTo(14, 14); x.closePath(); x.fillStyle = '#ff6b6b'; x.fill(); x.clip();
  x.fillStyle = '#ffffff'; for (let k = -36; k < 16; k += 14) x.fillRect(-20, k, 40, 6); x.restore();
  st(2.6); x.beginPath(); x.moveTo(-14, 14); x.lineTo(2, -40); x.lineTo(14, 14); x.closePath(); x.stroke();
  x.fillStyle = '#ffffff'; st(2.2); rr(-16, 8, 32, 9, 4.5); x.fill(); x.stroke();
  // beanie
  x.fillStyle = '#69db7c'; st(3); x.beginPath(); x.moveTo(-34, -30); x.bezierCurveTo(-34, -78, 34, -78, 34, -30); x.closePath(); x.fill(); x.stroke();
  knitLines(-24, 24, -62, -40, 8, 'rgba(43,138,62,.35)');
  x.fillStyle = '#2b8a3e'; st(2.6); rr(-37, -38, 74, 14, 7); x.fill(); x.stroke();
  st(4, '#2b8a3e'); x.beginPath(); x.moveTo(0, -66); x.quadraticCurveTo(4, -76, 10, -74); x.stroke();
}
function hatBoris(t) {
  const fl = Math.sin(t * 2) * 3;
  x.fillStyle = '#748ffc'; st(3); x.beginPath(); x.moveTo(-28, -34); x.bezierCurveTo(-30, -84, 16, -96, 40 + fl, -84); x.quadraticCurveTo(30, -60, 28, -34); x.closePath(); x.fill(); x.stroke();
  x.save(); x.beginPath(); x.moveTo(-28, -34); x.bezierCurveTo(-30, -84, 16, -96, 40 + fl, -84); x.quadraticCurveTo(30, -60, 28, -34); x.closePath(); x.clip();
  x.fillStyle = '#ffffff'; [-50, -66, -80].forEach(yy => x.fillRect(-40, yy, 90, 6)); x.restore();
  x.fillStyle = '#4263eb'; st(2.6); rr(-32, -40, 64, 16, 8); x.fill(); x.stroke();
  [-1, 1].forEach(d => ell(d * 22, -32, 7, 4.5, '#1d2b6b', INK, 1.6));          // the two horn holes
  fluffy(42 + fl, -88, 11, '#ffffff');
}
function hatRobin(t) {
  x.fillStyle = '#4dabf7'; st(2.2); x.beginPath(); x.moveTo(-11, -6); x.bezierCurveTo(-11, -24, 11, -24, 11, -6); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = '#ffffff'; st(1.8); rr(-12, -10, 24, 6, 3); x.fill(); x.stroke();
  fluffy(0, -22, 5, '#ffd43b');
}
const HAT = {
  elephant: { draw: hatElla, top: -110, col: '#d6336c' },
  lion: { draw: hatLeo, top: -122, col: '#e8590c' },
  rhino: { draw: hatNico, top: -80, col: '#2b8a3e' },
  buffalo: { draw: hatBoris, top: -100, col: '#4263eb' },
  robin: { draw: hatRobin, top: -28, col: '#1c7ed6' },
};
const hatScale = who => who === 'robin' ? 1.25 : SC[who];
const LINEX = { buffalo: 180, robin: 322, elephant: 468, lion: 630, rhino: 790 };
// pose of a hat on the line: origin + scale + swing
function linePose(who, t) {
  const lx = LINEX[who], ly = lineY(lx) + 4, s = { elephant: .85, lion: 1, rhino: 1, buffalo: 1, robin: 2 }[who];
  const rot = Math.sin(t * 1.3 + lx * .02) * .05;
  return { hx: lx, hy: ly, s, rot, top: HAT[who].top };
}
function drawLineHat(who, t, o = {}) {
  const p = linePose(who, t), wig = o.wiggle ? Math.sin(t * 16) * .08 * o.wiggle : 0;
  x.save(); x.translate(p.hx, p.hy); x.rotate(p.rot + wig);
  if (o.glow) { x.save(); x.globalAlpha = o.glow; const r = who === 'robin' ? 34 : 64; const g = x.createRadialGradient(0, r * .7, 4, 0, r * .7, r * 1.3);
    g.addColorStop(0, 'rgba(255,236,140,.95)'); g.addColorStop(1, 'rgba(255,236,140,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, r * .7, r * 1.3, 0, 7); x.fill(); x.restore(); }
  x.translate(0, -p.top * p.s); x.scale(p.s, p.s); HAT[who].draw(t); x.restore();
  if (!o.noPegs) { const dx = who === 'robin' ? 0 : 16; (dx ? [-dx, dx] : [0]).forEach(d => peg(p.hx + d, p.hy - 2, o.open || 0)); }
}

// ---------- Robin (new small character: round little robin with a red breast, faces left) ----------
function stump() {
  x.fillStyle = '#8b5e3c'; st(3); rr(STUMP - 26, 432, 52, G + 6 - 432, 6); x.fill(); x.stroke();
  ell(STUMP, 432, 26, 7, '#c9925f', INK, 2.5); st(1.4, 'rgba(90,50,20,.5)'); x.beginPath(); x.ellipse(STUMP, 432, 14, 3.5, 0, 0, 7); x.stroke();
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(STUMP - 6, 429, 18, 4, 0, Math.PI, 0); x.fill();
  ell(STUMP, G + 6, 34, 6, 'rgba(90,120,160,.25)');
}
function robin(t, o = {}) {
  const fx = o.x ?? 0, fy = o.y ?? 0, hop = o.hop || 0, flap = o.fly ? Math.sin(t * 22) : 0;
  x.save(); x.translate(fx, fy - hop);
  if (!o.fly) { st(2.2, '#e8590c'); [500, 508].forEach(lx => { x.beginPath(); x.moveTo(lx, 424); x.lineTo(lx - 2, 433); x.stroke(); }); }
  x.fillStyle = '#8a5a3c'; st(2.4); x.beginPath(); x.moveTo(516, 414); x.lineTo(534, 404); x.lineTo(532, 420); x.closePath(); x.fill(); x.stroke();
  ell(507, 413, 17, 14, '#9c6b46', INK, 2.6);
  ell(500, 416, 11, 10, '#ff6b4a');
  x.save(); x.translate(512, 410); x.rotate(-.3 - flap * .6); ell(0, 0, 11, 7, '#7a5236', INK, 2); x.restore();
  ell(RH[0], RH[1], 10.5, 10, '#9c6b46', INK, 2.4); ell(RH[0] - 3, RH[1] + 5, 6, 4, '#ff6b4a');
  x.fillStyle = '#ffc61a'; st(1.6); x.beginPath(); x.moveTo(RH[0] - 9, RH[1] - 1); x.lineTo(RH[0] - 17, RH[1] + 1); x.lineTo(RH[0] - 9, RH[1] + 3); x.closePath(); x.fill(); x.stroke();
  if ((t + .5) % 3.7 > 3.56) { st(1.8); x.beginPath(); x.moveTo(RH[0] - 6, RH[1] - 2); x.lineTo(RH[0] - 1, RH[1] - 2); x.stroke(); }
  else { ell(RH[0] - 3.5, RH[1] - 2, 2.4, 2.4, INK); ell(RH[0] - 2.8, RH[1] - 2.8, .8, .8, '#fff'); }
  ell(RH[0] + 2, RH[1] + 3, 2.4, 1.8, 'rgba(255,110,140,.5)');
  if (o.hat) { x.save(); x.translate(...RH); x.scale(1.25, 1.25); hatRobin(t); x.restore(); }
  x.restore();
}

// ---------- actors ----------
function actor(who, px, flip, c, o = {}) {
  ell(px, G + 2, 92 * SC[who], 7, 'rgba(90,120,160,.22)');
  S.actor(ANI[who], px, !!o.moving, o.act ?? say(c, who), SC[who], { flip, blinkOff: BLINK[who], phase: BLINK[who], lift: o.lift || 0, noShadow: true });
}
// draw fn(act) in the head's own coordinates (same transform as lib/safari.js)
function onHead(who, px, flip, c, o, fn) {
  const act = o.act ?? say(c, who), t = c.t;
  x.save(); x.translate(px, G + (o.moving ? -Math.abs(Math.sin(t * 7)) * 3 : 0) - (o.lift || 0));
  const sc = SC[who]; x.scale(sc * (flip ? -1 : 1), sc);
  const [hx, hy] = HL[who];
  if (who === 'rhino') { x.translate(hx, hy + act * 6); x.rotate(act * .1 * Math.sin(t * 20)); }
  else if (who === 'buffalo') { x.translate(hx, hy); x.rotate(-act * .15); }
  else if (who === 'lion') { x.translate(hx, hy); x.rotate(-act * .12); x.translate(Math.sin(t * 60) * act * 2, 0); }
  else x.translate(hx, hy);
  fn(act); x.restore();
}
// dashed golden ring around the clue feature (head units)
const RING = { elephant: [[-56, 2, 40, 48], [56, 2, 40, 48]], lion: [[0, 0, 64, 62]], rhino: [[1, -10, 20, 34]], buffalo: [[-50, -22, 26, 18], [50, -22, 26, 18]] };
function ring(k, t, rings, lw = 5) {
  if (k <= 0 || TB) return;
  x.save(); x.globalAlpha = k * (.75 + .25 * Math.sin(t * 5)); x.setLineDash([10, 8]); x.lineDashOffset = -t * 20;
  rings.forEach(([a, b, rx, ry]) => { const p = 1 + .05 * Math.sin(t * 5); x.beginPath(); x.ellipse(a, b, rx * p, ry * p, 0, 0, 7); x.strokeStyle = '#fff3a0'; x.lineWidth = lw + 4; x.stroke(); x.strokeStyle = '#f59f00'; x.lineWidth = lw; x.stroke(); });
  x.restore();
}
// state: worn = set of owners already wearing their hat; o[who] = {x, flip, moving, lift, act, ring}
function friends(c, worn, o = {}) {
  ORDER.forEach(k => {
    const [px0, fl0] = POS[k], ov = o[k] || {}, px = ov.x ?? px0, fl = ov.flip ?? fl0;
    actor(k, px, fl, c, ov);
    if (worn.has(k) || ov.ring) onHead(k, px, fl, c, ov, () => { if (worn.has(k)) HAT[k].draw(c.t); if (ov.ring) ring(ov.ring, c.t, RING[k], 5 / SC[k]); });
  });
}

// ---------- rounds ----------
const RND = [
  { who: 'elephant', clue: 'Ella has BIG ears!', ans: 'The earmuff hat!', thanks: 'My ears are warm!', snd: 'trumpet', note: 'E6' },
  { who: 'rhino', clue: 'Nico has a horn!', ans: 'The horn hat!', thanks: 'My horn is cozy!', snd: 'snort', note: 'F#6' },
  { who: 'lion', clue: 'Leo has a BIG mane!', ans: 'The BIG hat!', thanks: 'It fits my mane!', snd: 'roar', note: 'G#6' },
  { who: 'buffalo', clue: 'Boris has TWO horns!', ans: 'The hat with two holes!', thanks: 'My horns fit!', snd: 'bellow', note: 'A6' },
  { who: 'robin', clue: 'Robin is tiny!', ans: 'The tiny hat!', thanks: 'Tweet! Thank you!', snd: 'tweet', note: 'B6' },
];
const SEG = 17, QT = 3.6, ANS = 8.6, UNCLIP = 9.4, LAND = 11.6;
const PILLY = { elephant: 298, lion: 322, rhino: 342, buffalo: 340, robin: 300 };
const headScreen = who => who === 'robin' ? RH : headPos(who, POS[who][0]);
const hatPoseHead = who => { const [hx, hy] = headScreen(who); return { hx, hy, s: hatScale(who), rot: 0 }; };
function dots(u, t, who) {
  if (TB) return;
  const kp = clamp((u - QT - 1.5) / .3) * clamp((ANS - .1 - u) / .2), cx = clamp(headScreen(who)[0], 110, W - 110), cy = PILLY[who];
  if (kp > 0) { x.save(); x.globalAlpha = kp; x.fillStyle = 'rgba(255,255,255,.94)'; st(3, '#1d3557'); rr(cx - 62, cy - 20, 124, 40, 20); x.fill(); x.stroke(); x.restore(); }
  for (let k = 0; k < 3; k++) { const a = QT + 1.6 + k * .8; if (u < a || u > ANS - .1) continue;
    const kk = clamp((u - a) / .25), r = 9 * (.6 + .4 * ease(kk)) * (1 + .1 * Math.sin(t * 6 + k));
    ell(cx - 34 + k * 34, cy, r, r, '#1d3557'); }
}
// floating hat from the line to the owner's head (k 0..1)
function floatHat(who, t, k) {
  const a = linePose(who, t), b = hatPoseHead(who), e = ease(k);
  const hx = lerp(a.hx, b.hx, e) + Math.sin(k * Math.PI * 2) * 22, s = lerp(a.s, b.s, e);
  const ay = a.hy - a.top * a.s;                                  // head-centre equivalent while hanging
  const hy = lerp(ay, b.hy, e) - Math.sin(k * Math.PI) * 30;
  x.save(); x.translate(hx, hy); x.rotate(Math.sin(k * Math.PI * 3) * .18 * (1 - e)); x.scale(s, s); HAT[who].draw(t); x.restore();
  if (k < 1) C.sparkles(hx, hy + HAT[who].top * s * .5, t, 6, who === 'robin' ? 26 : 50, '#ffe066');
}
function roundShot(i) {
  const R = RND[i], who = R.who, worn = new Set(RND.slice(0, i).map(r => r.who)), wornAfter = new Set([...worn, who]);
  return { d: SEG, noFadeIn: true, draw: (u, c) => {
      S.setT(c.t); winterSky(c.t); winterLand(c.t); posts(); line();
      const fk = clamp((u - UNCLIP) / (LAND - UNCLIP)), landed = u >= LAND;
      // hats still on the line
      RND.slice(i).forEach(r => { if (r.who === who) { if (u < UNCLIP) drawLineHat(who, c.t, { glow: u > ANS ? clamp((u - ANS) / .3) * (.7 + .3 * Math.sin(c.t * 6)) : 0, wiggle: u > ANS ? 1 : 0 }); else { const p = linePose(who, c.t); const dx = who === 'robin' ? 0 : 16; (dx ? [-dx, dx] : [0]).forEach(d => peg(p.hx + d, p.hy - 2, clamp((u - UNCLIP) / .3))); } }
        else drawLineHat(r.who, c.t); });
      stump();
      const hop = landed && u < LAND + 1.3 ? hopH(u - LAND, 6, 9) : 0;
      const ringK = win(u, 1.8, LAND + .4, .4);
      const o = {}; if (who !== 'robin') o[who] = { lift: hop, ring: TB ? 0 : ringK };
      friends(c, landed ? wornAfter : worn, o);
      robin(c.t, { hat: (who === 'robin' && landed) || false, hop: who === 'robin' ? hop : 0 });
      if (who === 'robin' && !TB && ringK > 0) { x.save(); ring(ringK, c.t, [[503, 412, 34, 30]], 4); x.restore(); }
      if (u >= UNCLIP && !landed) floatHat(who, c.t, fk);
      if (landed && u < LAND + 1.4) { const [hx, hy] = headScreen(who); C.sparkles(hx, hy - 30, c.t, 10, who === 'robin' ? 40 : 70, '#ffd43b'); }
      snowfall(c.t, 26);
    },
    after: (u, c) => dots(u, c.t, who),
    big: NOTB([[`Which hat is ${NAME[who]}'s?`, .4, ANS - .15, W / 2, QY, 42, HAT[who].col], [R.clue, 1.8, ANS - .15, W / 2, CY, 30, '#5f3dc4'],
               [R.ans, ANS + .3, SEG - .5, W / 2, QY, 44, HAT[who].col]]),
    says: NOTB([[who, R.thanks, LAND + .6, SEG - .8, headScreen(who)[0], BYW[who], 28]]),
    sfx: [[.4, `chime:${R.note}`, .3, .2], [1.8, 'twinkle:E6', .25, (headScreen(who)[0] - 480) / 600], ...[0, 1, 2].map(k => [QT + 1.6 + k * .8, 'pztock', .45, .2]),
          [ANS, `chime:${R.note}`, .45, .2], [ANS + .05, 'twinkle:B6', .25, .2], [UNCLIP, 'peg', .6, (LINEX[who] - 480) / 600], [UNCLIP + .2, 'whoosh', .15],
          [LAND, 'hatland', .7, (headScreen(who)[0] - 480) / 600], [LAND + .05, 'tada', .3], [LAND + .3, 'cheer', .18], [LAND + .6, R.snd, who === 'robin' ? .3 : .12, (headScreen(who)[0] - 480) / 600]] };
}

const ALL = new Set(ORDER);
const walk = (u, a, b, from, to) => lerp(from, to, ease(clamp((u - a) / (b - a))));
St.episode({
  title: ['Whose Hat Is It?', 72], sub: 'Can You Find It? with The Big Four', accent: '#d6336c', cardBg: '#fff4f8',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'hats', shift: 0 },
  shots: [
    // 1 – a cold snowy morning: the friends, Robin on the stump and a washing line full of winter hats
    { d: 14, draw: (u, c) => {
        S.setT(c.t); winterSky(c.t); winterLand(c.t); posts(); line();
        RND.forEach(r => drawLineHat(r.who, c.t)); stump();
        const shiver = u > 5.0 && u < 7.8 ? Math.sin(c.t * 40) * 2 : 0;
        friends(c, new Set(), { elephant: { x: POS.elephant[0] + shiver } });
        robin(c.t, { hop: u > 10.4 && u < 11.4 ? hopH(u, 7, 6) : 0 });
        snowfall(c.t, 30);
      },
      says: [['elephant', "Brr! It's cold!", 5.2, 7.8, headPos('elephant', POS.elephant[0])[0], BYW.elephant, 28], ['buffalo', 'Look! Warm hats!', 7.9, 10.3, headPos('buffalo', POS.buffalo[0])[0], BYW.buffalo, 28],
             ['lion', "But whose hat is whose?", 10.5, 13.6, headPos('lion', POS.lion[0])[0], BYW.lion, 28]],
      sfx: [[5.2, 'trumpet', .1], [7.9, 'bellow', .1], [10.5, 'tweet', .25, .05], [11.0, 'twinkle:E6', .25]] },
    ...RND.map((_, i) => roundShot(i)),
    // recap – everyone wears a hat
    { d: 15, noFadeIn: true, draw: (u, c) => {
        S.setT(c.t); winterSky(c.t); winterLand(c.t); posts(); line(); stump();
        const party = u > 8.0 && u < 10.4, L = {};
        ORDER.forEach((k, j) => { L[k] = { lift: party ? hopH(c.t + j * .7, 5, 8) : 0 }; });
        friends(c, ALL, L); robin(c.t, { hat: true, hop: party ? hopH(c.t + 3, 7, 7) : 0 });
        if (party) C.sparkles(W / 2, 300, c.t, 14, 360, '#ffe066');
        snowfall(c.t, 26);
        if (!TB) [['elephant', 0], ['lion', 1], ['robin', 2], ['rhino', 3], ['buffalo', 4]].forEach(([k, i]) => {
          const t0 = 1.6 + i * 1.1, kk = win(u, t0, 14.4, .3), cx = k === 'robin' ? STUMP : headScreen(k)[0];
          C.bigText(NAME[k].toUpperCase(), cx, k === 'robin' ? 336 : 484, kk, 28, HAT[k].col); });
      },
      big: NOTB([['Everyone has a warm hat!', .4, 7.6, W / 2, QY, 42, '#d6336c'], ['Well done!', 8.0, 14.6, W / 2, QY, 52, '#e8590c']]),
      sfx: [[.4, 'twinkle:E6', .3], ...['E6', 'F#6', 'G#6', 'A6', 'B6'].map((n, i) => [1.6 + i * 1.1, `chime:${n}`, .4, -.6 + i * .3]), [8.0, 'tada', .35], [8.2, 'cheer', .3], [8.6, 'tweet', .25, .05]] },
    // goodbye – the friends walk off and Robin flies away before the subscribe pill (pill from u = 5.5)
    { d: 12, noFadeIn: true, draw: (u, c) => {
        S.setT(c.t); winterSky(c.t); winterLand(c.t); posts(); line(); stump();
        const mv = u > 3.0 && u < 5.4;
        friends(c, ALL, {
          elephant: { x: walk(u, 3.0, 5.4, POS.elephant[0], -230), flip: u > 3.0 ? false : true, moving: mv },
          lion: { x: walk(u, 3.1, 5.4, POS.lion[0], -200), flip: u > 3.0 ? false : true, moving: mv },
          rhino: { x: walk(u, 3.0, 5.3, POS.rhino[0], W + 230), flip: u > 3.0 ? true : false, moving: mv },
          buffalo: { x: walk(u, 3.1, 5.4, POS.buffalo[0], W + 220), flip: u > 3.0 ? true : false, moving: mv } });
        const fk = ease(clamp((u - 3.2) / 2.0));
        robin(c.t, { hat: true, fly: u > 3.2 && fk < 1, x: fk * 520, y: -fk * 470 });
        snowfall(c.t, 26);
      },
      says: NOTB([['elephant', 'Bye-bye!', .6, 2.9, headPos('elephant', POS.elephant[0])[0], BYW.elephant, 28], ['buffalo', 'See you soon!', .8, 2.9, headPos('buffalo', POS.buffalo[0])[0], BYW.buffalo, 28]]),
      sfx: [[.6, 'trumpet', .1], [3.2, 'tweet', .3, .4], [3.3, 'whoosh', .12, .4]] },
  ],
});
