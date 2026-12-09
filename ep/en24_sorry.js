// The Big Four – Sorry, Nico! (English story episode). A snowy December morning on the savanna: Nico the Rhino proudly builds a
// snowman – one, two, three snowballs (1 BIG, 2 MEDIUM, 3 SMALL), stick arms, a carrot nose and his red scarf. "My snowman!" – Nico
// feels HAPPY (feeling card). Boris the Buffalo (in his blue woolly hat) comes running to play, slides over a patch of ice, can't stop
// and – poof! – bumps the snowman over (gentle, comedic, a big snow puff). Nico feels SAD: pause question "How does Nico feel?" +
// slow 3-dot pause – "Sad." Ella: "Look, Boris. Nico is sad." – "What can Boris say?" + 3-dot pause – Boris: "I'm sorry, Nico."
// Nico: "That's okay, Boris." Boris: "Let's build it again, together!" All four build a new snowman: BIG ball (Ella), MEDIUM ball
// (Leo), SMALL ball (Boris), Nico adds the carrot nose and Boris gives his own woolly hat. "It's even better!" – Nico is HAPPY again.
// Recap card SAD -> "I'm sorry." -> HAPPY, bye-bye, the friends walk off before the subscribe pill.
// Learning moments: feelings (happy / sad), saying sorry and forgiving, sizes BIG / MEDIUM / SMALL, counting 1-2-3.
// New music sorry_long: warm gentle 4/4 in F – chalumeau clarinet lead (new: low woody clarinet with breath + slow vibrato),
// fingerpicked steel-string guitar (new: Karplus-Strong), bowed cello bass (new), soft brushes; a tender D-minor passage for the
// sad part and a brighter return. New sfx: crunch (snow steps), poof (snow puff), roll (snowball rolling).
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, hash, rr, mix } = C;
const ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo };
const INK = '#3a2414', G = S.GROUND, GY = 464;
const TB = !!process.env.THUMBBG;
const NOTB = a => TB ? [] : a;

const SC = { elephant: .64, lion: .6, rhino: .6, buffalo: .6 };
const HOFF = { elephant: 82, lion: 58, rhino: 78, buffalo: 74 };
const BLINK = { elephant: .8, lion: .2, rhino: 1.6, buffalo: 2.4 };
const headX = (who, px, flip) => px + (flip ? 1 : -1) * HOFF[who] * SC[who];
const BY = 300, BBY = 288, EBY = 262, QY = 72;
const say = (c, who, k = .45) => { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * k) : 0; };
const hopH = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;
const ell = (cx, cy, rx, ry, f, s, lw = 3) => C.ell(cx, cy, rx, ry, f, s, lw);

// ---------- part 1 layout (Nico's first snowman) ----------
const P1 = { lion: [110, true], elephant: [280, true], rhino: [440, true], buffalo: [760, false] };
const SX = 568;                        // first snowman
// ---------- part 2 layout (building together) ----------
const P2 = { buffalo: [120, true], elephant: [320, true], lion: [700, false], rhino: [870, false] };
const SX2 = 500;                       // the new snowman
// shot starts (for the music cue)
const D = [18, 12, 12.5, 11, 20, 26, 12, 26];
const ST = D.map((_, i) => D.slice(0, i).reduce((a, b) => a + b, 0));

// ---------- winter savanna ----------
function winterSky(t) {
  const g = x.createLinearGradient(0, 0, 0, 330); g.addColorStop(0, '#a9cdee'); g.addColorStop(1, '#eef5fc');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  ell(790, 104, 66, 66, 'rgba(255,250,225,.45)'); ell(790, 104, 42, 42, '#fff3c4');
  for (let i = 0; i < 4; i++) { const cx = ((hash(i) * 1200 - t * (5 + i * 2)) % 1200 + 1200) % 1200 - 120, cy = 46 + hash(i + 9) * 80;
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
  snowyAcacia(120, 350, .6); snowyAcacia(860, 346, .5); snowyAcacia(660, 352, .4);
  x.fillStyle = '#f3f8fd'; x.beginPath(); x.moveTo(0, 380);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 372 + Math.sin(i * .007 + 2) * 8); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  snowyAcacia(330, 395, 1); snowyAcacia(905, 400, .85);
  ell(W / 2, G + 10, 620, 38, '#e6eff8');
  // dry grass tips poking out of the snow
  x.strokeStyle = '#c9a25a'; x.lineWidth = 2.2; x.lineCap = 'round';
  for (let i = 0; i < 40; i++) { const gx = hash(i + 7) * W, gh = 6 + hash(i * 3) * 9, sw = Math.sin(t * 1.6 + gx * .02) * 2;
    x.beginPath(); x.moveTo(gx, 378); x.quadraticCurveTo(gx + sw * .5, 378 - gh * .6, gx + sw, 378 - gh); x.stroke(); }
}
function snowfall(t, n = 34) {
  for (let i = 0; i < n; i++) { const sp = 18 + hash(i + 2) * 16, r = 1.6 + hash(i + 4) * 2;
    const fx = (hash(i) * (W + 40) + Math.sin(t * .8 + i) * 16) - 20, fy = ((hash(i + 5) * 600 + t * sp) % 600) - 30;
    ell(fx, fy, r, r, 'rgba(255,255,255,.95)', 'rgba(110,140,180,.45)', 1); }
}
function scene(t) { S.setT(t); winterSky(t); winterLand(t); }
function ice(t) {
  ell(830, 478, 175, 17, '#cfe8fa', '#8fb8dc', 2.5);
  x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 3; x.lineCap = 'round';
  [[720, 474, 50], [820, 482, 70], [900, 472, 30]].forEach(([a, b, w]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(a + w, b - 2); x.stroke(); });
}

// ---------- actors ----------
function actor(who, px, flip, c, o = {}) {
  ell(px, G + 2, 92 * (o.sc || SC[who]), 7, 'rgba(90,120,160,.22)');
  if (o.lean) { x.save(); x.translate(px, G); x.rotate(o.lean); x.translate(-px, -G); }
  S.actor(ANI[who], px, !!o.moving, o.act ?? say(c, who), o.sc || SC[who], { flip, blinkOff: BLINK[who], phase: BLINK[who], lift: o.lift || 0, noShadow: true });
  if (o.lean) x.restore();
}
// draw fn(c) in the head's own coordinates (same transform as lib/safari.js)
const HL = { lion: [-58, -92], elephant: [-82, -135], rhino: [-78, -70], buffalo: [-74, -78] };
function onHead(who, px, flip, c, o, fn) {
  const act = o.act ?? say(c, who), t = c.t;
  x.save(); x.translate(px, G + (o.moving ? -Math.abs(Math.sin(t * 7)) * 3 : 0) - (o.lift || 0));
  if (o.lean) { x.rotate(o.lean); }
  const sc = o.sc || SC[who]; x.scale(sc * (flip ? -1 : 1), sc);
  const [hx, hy] = HL[who];
  if (who === 'rhino') { x.translate(hx, hy + act * 6); x.rotate(act * .1 * Math.sin(t * 20)); }
  else if (who === 'buffalo') { x.translate(hx, hy); x.rotate(-act * .15); }
  else if (who === 'lion') { x.translate(hx, hy); x.rotate(-act * .12); x.translate(Math.sin(t * 60) * act * 2, 0); }
  else x.translate(hx, hy);
  fn(act); x.restore();
}
// sad face overlay for Nico (rhino head coords): sad brows, a tear, a small frown when not talking
function rhinoSad(c, tear = true) {
  return act => {
    x.strokeStyle = INK; x.lineWidth = 3; x.lineCap = 'round';
    [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 6, -22); x.lineTo(d * 22, -15); x.stroke(); });
    if (act < .08) { ell(0, 34, 11, 6, '#b9b0a3'); x.beginPath(); x.arc(0, 42, 7, Math.PI + .5, Math.PI * 2 - .5); x.stroke(); }
    if (tear) { const k = (c.t * .7) % 1; x.save(); x.globalAlpha = 1 - k * .6; ell(-15, -1 + k * 20, 3.6, 5, '#a5d8ff', '#4dabf7', 1.5); x.restore(); }
  };
}
// worried 'sorry' brows for Boris (buffalo head coords)
const buffaloSorry = act => { x.strokeStyle = '#f1f3f5'; x.lineWidth = 3; x.lineCap = 'round'; [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 5, -18); x.lineTo(d * 19, -12); x.stroke(); });
  if (act < .08) { ell(0, 32, 9, 5, '#7a7076'); x.strokeStyle = INK; x.beginPath(); x.arc(0, 38, 6, Math.PI + .5, Math.PI * 2 - .5); x.stroke(); } };
// Boris's blue woolly hat (buffalo head coords) – later the snowman wears it
function woollyHat(cx, cy, s) {
  x.save(); x.translate(cx, cy); x.scale(s, s);
  x.fillStyle = '#4dabf7'; x.strokeStyle = INK; x.lineWidth = 3;
  x.beginPath(); x.moveTo(-22, 0); x.quadraticCurveTo(-22, -30, 0, -32); x.quadraticCurveTo(22, -30, 22, 0); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 2.5; [-10, 0, 10].forEach(o => { x.beginPath(); x.moveTo(o, -4); x.lineTo(o * 1.1, -26); x.stroke(); });
  x.fillStyle = '#ffd43b'; x.strokeStyle = INK; x.lineWidth = 3; rr(-25, -6, 50, 12, 6); x.fill(); x.stroke();
  ell(0, -36, 9, 9, '#ffffff', INK, 2.5);
  x.restore();
}
const borisHat = () => woollyHat(0, -24, 1);

// ---------- snowman ----------
function snowball(cx, cy, r, rot = 0, rx = r, ry = r) {
  x.save(); x.translate(cx, cy);
  x.beginPath(); x.ellipse(0, 0, rx, ry, 0, 0, 7); x.fillStyle = '#ffffff'; x.fill();
  x.save(); x.clip(); ell(rx * .35, ry * .4, rx * .95, ry * .85, '#e3edf7'); ell(-rx * .3, -ry * .35, rx * .45, ry * .3, '#ffffff'); x.restore();
  x.strokeStyle = '#c3d4e6'; x.lineWidth = 2; x.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const a = rot + i * 2.1, px = Math.cos(a) * rx * .55, py = Math.sin(a) * ry * .55;
    x.beginPath(); x.arc(px, py, r * .14, a, a + 1.6); x.stroke(); }
  x.beginPath(); x.ellipse(0, 0, rx, ry, 0, 0, 7); x.strokeStyle = '#5b7da3'; x.lineWidth = 3; x.stroke();
  x.restore();
}
const BIGR = 56, MEDR = 40, SMR = 28;
const stackPos = (px, gy) => ({ big: [px, gy - 56], med: [px, gy - 140], small: [px, gy - 200] });
function coal(cx, cy, r = 3.5) { ell(cx, cy, r, r, '#343a40'); }
function face(cx, cy, rot, blink, o = {}) {
  x.save(); x.translate(cx, cy); x.rotate(rot);
  if (blink) { x.strokeStyle = '#343a40'; x.lineWidth = 2.5; [-9, 9].forEach(e => { x.beginPath(); x.moveTo(e - 4, -6); x.lineTo(e + 4, -6); x.stroke(); }); }
  else { coal(-9, -6, 3.8); coal(9, -6, 3.8); ell(-10, -7.5, 1.2, 1.2, '#fff'); ell(8, -7.5, 1.2, 1.2, '#fff'); }
  for (let i = 0; i < 5; i++) { const a = .45 + i * .56; coal(Math.cos(a) * 13, 3 + Math.sin(a) * 8, 1.9); }
  if (o.cheeks) { x.fillStyle = 'rgba(255,120,140,.45)'; [-1, 1].forEach(d => { x.beginPath(); x.arc(d * 17, 4, 4.5, 0, 7); x.fill(); }); }
  x.restore();
}
function carrot(cx, cy, ang, s = 1) {
  x.save(); x.translate(cx, cy); x.rotate(ang); x.scale(s, s);
  x.fillStyle = '#ff922b'; x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(0, -5); x.lineTo(26, 0); x.lineTo(0, 5); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = '#d9480f'; x.lineWidth = 1.5; [8, 15].forEach(p => { x.beginPath(); x.moveTo(p, -3); x.lineTo(p + 2, 1); x.stroke(); });
  x.restore();
}
function stickArm(x0, y0, x1, y1) {
  x.strokeStyle = '#7a4e2a'; x.lineWidth = 5; x.lineCap = 'round';
  x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y1); x.stroke();
  const mx = lerp(x0, x1, .7), my = lerp(y0, y1, .7), d = Math.sign(x1 - x0) || 1;
  x.lineWidth = 3.5; x.beginPath(); x.moveTo(mx, my); x.lineTo(mx + d * 10, my - 14); x.moveTo(x1, y1); x.lineTo(x1 + d * 10, y1 - 4); x.moveTo(x1, y1); x.lineTo(x1 + d * 3, y1 - 12); x.stroke();
}
function scarf(px, y, col = '#e03131', col2 = '#fff') {
  x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = 2.5;
  rr(px - 32, y - 7, 64, 14, 7); x.fill(); x.stroke();
  x.beginPath(); x.moveTo(px + 10, y + 4); x.lineTo(px + 26, y + 40); x.lineTo(px + 12, y + 44); x.lineTo(px + 2, y + 6); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = col2; [[px - 18, y - 7, 6, 14], [px - 2, y - 7, 6, 14], [px + 14, y - 7, 6, 14]].forEach(([a, b, w, h]) => x.fillRect(a, b + 2, w, h - 4));
  x.strokeStyle = col2; x.lineWidth = 3; [[px + 14, y + 20, px + 24, y + 18], [px + 18, y + 30, px + 27, y + 28]].forEach(([a, b, c2, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c2, d); x.stroke(); });
}
// o: {big, med, small (bools), arms, nose, scarf, hat, buttons, cheeks, blink}
function snowman(px, gy, o) {
  const P = stackPos(px, gy);
  if (o.arms) { stickArm(px - 34, gy - 148, px - 82, gy - 182); stickArm(px + 34, gy - 148, px + 82, gy - 180); }
  if (o.big) snowball(...P.big, BIGR, .3);
  if (o.med) { snowball(...P.med, MEDR, 1.2); [0, 1, 2].forEach(i => coal(px, gy - 156 + i * 15, 3.6)); }
  if (o.small) { snowball(...P.small, SMR, 2.2); face(px, gy - 200, 0, o.blink, { cheeks: o.cheeks }); }
  if (o.scarf) scarf(px, gy - 172);
  if (o.nose) carrot(px + 1, gy - 199, .08);
  if (o.hat) woollyHat(px, gy - 222, .95);
}
// the topple (k 0..1)
function fallen(px, gy, k, t) {
  const e = ease(k), P = stackPos(px, gy);
  const arc = (a, b, h, kk) => [lerp(a[0], b[0], kk), lerp(a[1], b[1], kk) - Math.sin(kk * Math.PI) * h];
  // arms lying in the snow
  const la = arc([px - 58, gy - 165], [px - 40, gy + 2], 30, e), ra = arc([px + 58, gy - 164], [px + 76, gy + 10], 40, e);
  [[la, -1, lerp(-.6, .12, e)], [ra, 1, lerp(.6, -.1, e)]].forEach(([[ax, ay], d, an]) => { x.save(); x.translate(ax, ay); x.rotate(an); stickArm(-d * 26, 0, d * 26, 0); x.restore(); });
  // big ball squashes into a mound
  const sq = clamp((k - .15) / .6), ry = BIGR * (1 - .45 * ease(sq)), rxx = BIGR * (1 + .18 * ease(sq));
  snowball(px, gy - ry, BIGR, .3, rxx, ry);
  // scarf lands on the mound
  if (k > .55) { x.save(); x.translate(px - 6, gy - ry * 2 + 6); x.rotate(-.15); x.fillStyle = '#e03131'; x.strokeStyle = INK; x.lineWidth = 2.5;
    x.beginPath(); x.moveTo(-34, 0); x.quadraticCurveTo(-10, -12, 10, -2); x.quadraticCurveTo(26, 6, 38, -4); x.lineTo(40, 6); x.quadraticCurveTo(26, 16, 10, 8); x.quadraticCurveTo(-10, -2, -34, 10); x.closePath(); x.fill(); x.stroke(); x.restore(); }
  // medium ball rolls off to the left, the small one to the right
  const mk = clamp(k / .8), mp = arc(P.med, [px - 48, gy + 12], 46, ease(mk));
  snowball(mp[0], mp[1], MEDR, 1.2 - 3.4 * ease(mk));
  const sk = clamp(k / .9), sp = arc(P.small, [px + 64, gy + 16], 70, ease(sk)), rot = 7.1 * ease(sk);
  snowball(sp[0], sp[1], SMR, 2.2 + rot); face(sp[0], sp[1], rot, false);
  // the carrot flips through the air and sticks in the mound
  const ck = clamp(k / .85), cp = arc([px + 1, gy - 199], [px + 18, gy - ry * 2 + 4], 90, ease(ck));
  carrot(cp[0], cp[1], lerp(.08, -1.9 + Math.PI * 2, ease(ck)) - (ck >= 1 ? Math.PI * 2 : 0));
}
function puff(px, py, u, a) {
  const k = (u - a) / 1.6; if (k < 0 || k > 1) return;
  for (let i = 0; i < 11; i++) { const an = hash(i + 1) * Math.PI * 2, d = (30 + hash(i + 3) * 70) * ease(clamp(k * 2.2)), r = (18 + hash(i + 6) * 22) * (.5 + k);
    ell(px + Math.cos(an) * d * 1.4, py + Math.sin(an) * d * .7, r, r * .85, `rgba(255,255,255,${(.95 * (1 - k)).toFixed(3)})`, `rgba(120,150,190,${(.4 * (1 - k)).toFixed(3)})`, 2); }
}
function dizzy(cx, cy, t, k) {
  if (k <= 0) return;
  for (let i = 0; i < 3; i++) { const a = t * 4 + i * 2.1, px = cx + Math.cos(a) * 30, py = cy + Math.sin(a) * 8;
    x.save(); x.globalAlpha = k; x.translate(px, py); x.fillStyle = '#ffd43b'; x.strokeStyle = INK; x.lineWidth = 1.5; x.beginPath();
    for (let j = 0; j < 10; j++) { const b = j / 10 * Math.PI * 2 - Math.PI / 2, q = j % 2 ? 3.5 : 8; x.lineTo(Math.cos(b) * q, Math.sin(b) * q); }
    x.closePath(); x.fill(); x.stroke(); x.restore(); }
}
function hearts(px, py, u, a, b) {
  if (u < a || u > b) return;
  for (let i = 0; i < 6; i++) { const k = ((u - a) * .5 + i / 6) % 1;
    const hx = px + Math.sin(k * 6 + i) * 24 + (i - 2.5) * 10, hy = py - k * 80, r = 7 + 3 * Math.sin(i);
    x.save(); x.globalAlpha = Math.sin(k * Math.PI) * clamp((b - u) / .5); x.translate(hx, hy); x.fillStyle = '#ff6b8b'; x.strokeStyle = INK; x.lineWidth = 1.5;
    x.beginPath(); x.moveTo(0, r * .9); x.bezierCurveTo(-r * 1.5, -r * .1, -r * .8, -r * 1.2, 0, -r * .45); x.bezierCurveTo(r * .8, -r * 1.2, r * 1.5, -r * .1, 0, r * .9); x.fill(); x.stroke(); x.restore(); }
}
// ---------- feeling faces + card ----------
function feelFace(cx, cy, r, kind, t) {
  const happy = kind === 'happy';
  ell(cx, cy, r, r, happy ? '#ffd43b' : '#74c0fc', '#1d3557', 3.5);
  x.strokeStyle = '#1d3557'; x.lineWidth = r * .09; x.lineCap = 'round';
  [-1, 1].forEach(d => {
    if (happy) { x.beginPath(); x.arc(cx + d * r * .36, cy - r * .12, r * .14, Math.PI * 1.1, Math.PI * 1.9); x.stroke(); }
    else { ell(cx + d * r * .36, cy - r * .14, r * .1, r * .13, '#1d3557'); x.beginPath(); x.moveTo(cx + d * r * .14, cy - r * .44); x.lineTo(cx + d * r * .52, cy - r * .34); x.stroke(); }
  });
  if (happy) { x.beginPath(); x.arc(cx, cy + r * .05, r * .5, .25, Math.PI - .25); x.stroke(); x.fillStyle = 'rgba(255,110,120,.45)'; [-1, 1].forEach(d => { x.beginPath(); x.arc(cx + d * r * .6, cy + r * .18, r * .13, 0, 7); x.fill(); }); }
  else { x.beginPath(); x.arc(cx, cy + r * .6, r * .32, Math.PI + .5, Math.PI * 2 - .5); x.stroke();
    const k = (t * .6) % 1; ell(cx - r * .4, cy + r * (.1 + k * .35), r * .09, r * .13, '#e7f5ff', '#1c7ed6', 1.5); }
}
function feelCard(kind, cx, k, t, label = 'Nico feels') {
  if (TB || k <= 0) return;
  const s = .7 + .3 * ease(k), col = kind === 'happy' ? '#e8590c' : '#1c7ed6';
  x.save(); x.globalAlpha = clamp(k * 1.5); x.translate(cx, 133); x.scale(s, s);
  x.fillStyle = 'rgba(255,255,255,.96)'; x.strokeStyle = col; x.lineWidth = 5; rr(-95, -97, 190, 194, 26); x.fill(); x.stroke();
  x.font = C.FONT(22); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#1d3557'; x.fillText(label, 0, -72);
  feelFace(0, -10, 40, kind, t);
  x.restore();
  C.bigText(kind.toUpperCase(), cx, 133 + 64 * s, clamp(k * 1.5), 40, col);
}
// 3-dot pause pill under a question
function dots(u, c, qT, ansT) {
  if (TB) return;
  const kp = clamp((u - qT - 1.5) / .3) * clamp((ansT - .1 - u) / .2);
  if (kp > 0) { x.save(); x.globalAlpha = kp; x.fillStyle = 'rgba(255,255,255,.92)'; x.strokeStyle = '#1d3557'; x.lineWidth = 3; rr(W / 2 - 62, 112, 124, 40, 20); x.fill(); x.stroke(); x.restore(); }
  for (let k = 0; k < 3; k++) { const a = qT + 1.6 + k * .8; if (u < a || u > ansT - .1) continue;
    const kk = clamp((u - a) / .25), r = 9 * (.6 + .4 * ease(kk)) * (1 + .1 * Math.sin(c.t * 6 + k));
    C.ell(W / 2 - 34 + k * 34, 132, r, r, '#1d3557'); }
}
const dotSfx = qT => [0, 1, 2].map(k => [qT + 1.6 + k * .8, 'tick', .3]);
const count = (n, word, a, b, col) => [`${n}  ${word}`, a, b, W / 2, QY, 60, col];
const arcP = (a, b, h, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k) - Math.sin(k * Math.PI) * h];

// ---------- part 1 helpers ----------
const nicoHead = () => headX('rhino', ...P1.rhino);                    // 487
const borisHead = bx => bx - HOFF.buffalo * SC.buffalo;
// Boris in shot 2: runs in, slides on the ice, bumps the snowman, bounces back
const BUMP = 5.0;
function borisX(u) {
  if (u < 1.0) return 1140;
  if (u < 2.4) return lerp(1140, 920, ease((u - 1.0) / 1.4) * .5 + (u - 1.0) / 1.4 * .5);
  if (u < BUMP) return lerp(920, 694, (u - 2.4) / (BUMP - 2.4));
  return lerp(694, 760, ease((u - BUMP) / .8));
}
function part1Friends(c, o = {}) {
  ['lion', 'elephant'].forEach(k => { const [px, fl] = P1[k], ov = o[k] || {}; actor(k, ov.x ?? px, ov.flip ?? fl, c, ov); });
}
function nico1(c, ov = {}, sad = 0) {
  const [px, fl] = P1.rhino, X = ov.x ?? px;
  actor('rhino', X, ov.flip ?? fl, c, ov);
  if (sad) onHead('rhino', X, ov.flip ?? fl, c, ov, rhinoSad(c));
}
function boris1(c, bx, ov = {}, sorry = 0) {
  actor('buffalo', bx, false, c, ov);
  onHead('buffalo', bx, false, c, ov, act => { if (sorry) buffaloSorry(act); borisHat(); });
}

St.episode({
  title: ['Sorry, Nico!', 76], sub: 'The Big Four', accent: '#1c7ed6', cardBg: '#f1f8ff',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'sorry', shift: 0, sad: [ST[2] + 6.0, ST[4] + 12.0] },
  thumb: ['Sorry, Nico!', 'The Big Four'],
  shots: [
    // 0 – snowy morning: Nico pushes in a BIG ball, then packs a MEDIUM and a SMALL one – 1, 2, 3
    { d: D[0], draw: (u, c) => {
        scene(c.t);
        const nx = lerp(-170, P1.rhino[0], ease(clamp((u - 4.8) / 3.8))), pushing = u > 4.8 && u < 8.6;
        const P = stackPos(SX, GY);
        // the balls on the stack
        const bigX = nx + 128;
        const medK = clamp((u - 11.6) / .8), smK = clamp((u - 14.8) / .8);
        snowman(SX, GY, { med: medK >= 1, small: smK >= 1, blink: c.blink(.9) });
        snowball(Math.min(bigX, SX), P.big[1], BIGR, Math.min(bigX, SX) / BIGR);
        const scoop = (u > 10.4 && u < 11.6) || (u > 13.6 && u < 14.8);
        nico1(c, { x: nx, moving: pushing, act: scoop ? .3 + Math.abs(Math.sin(c.t * 9)) * .3 : undefined });
        // packing a ball in front of Nico, then hop! onto the stack
        const packed = (a, r, dst) => { const g = clamp((u - a) / 1.0), kk = clamp((u - a - 1.2) / .8);
          if (g <= 0 || kk >= 1) return;
          const from = [P1.rhino[0] + 40, GY + 14 - r * g];
          if (kk <= 0) snowball(from[0], from[1], r * (.3 + .7 * ease(g)), c.t * 3);
          else { const [px, py] = arcP(from, dst, 120, ease(kk)); snowball(px, py, r, c.t * 3 + kk * 4); } };
        part1Friends(c, { lion: { lift: u > 9.0 && u < 10.6 ? hopH(c.t, 5, 6) : 0 }, elephant: { act: u > 12.2 && u < 13.4 ? .5 : undefined } });
        packed(10.4, MEDR, P.med); packed(13.6, SMR, P.small);
        snowfall(c.t);
      },
      big: NOTB([count(1, 'BIG', 8.8, 10.9, '#1c7ed6'), count(2, 'MEDIUM', 12.4, 14.4, '#2b8a3e'), count(3, 'SMALL', 15.6, 17.7, '#e8590c')]),
      says: NOTB([[ 'lion', 'What are you making, Nico?', 5.0, 8.2, headX('lion', ...P1.lion), BY, 28], ['rhino', 'A snowman!', 9.0, 10.8, 380, BY, 28]]),
      sfx: [[4.9, 'roll', .35, -.3], [5.6, 'crunch', .3, -.3], [6.6, 'crunch', .3, -.2], [7.6, 'crunch', .3, -.1], [8.6, 'bump', .2], [8.8, 'chime:C6', .4],
            [10.4, 'crunch', .3], [11.6, 'boing', .25], [12.4, 'pop', .3], [12.4, 'chime:E6', .4], [13.6, 'crunch', .3], [14.8, 'boing', .25], [15.6, 'pop', .3], [15.6, 'chime:G6', .4]] },

    // 1 – arms, carrot nose, scarf – "My snowman!" – Nico feels HAPPY
    { d: D[1], draw: (u, c) => {
        scene(c.t);
        const noseK = clamp((u - 1.6) / .8);
        snowman(SX, GY, { big: true, med: true, small: true, arms: u > .8, nose: noseK >= 1, scarf: u > 2.8, blink: c.blink(.9) });
        if (u > .8 && u < 1.6) C.sparkles(SX, GY - 165, c.t, 8, 70);
        if (u > 2.8 && u < 3.6) C.sparkles(SX, GY - 172, c.t, 8, 45, '#ff8787');
        const hop = u > 4.0 && u < 6.6;
        part1Friends(c, { lion: { lift: u > 8.0 && u < 10.0 ? hopH(c.t + 1, 5, 6) : 0 } });
        nico1(c, { lift: hop ? hopH(c.t, 5, 9) : 0, act: noseK > 0 && noseK < 1 ? .5 : undefined });
        if (noseK > 0 && noseK < 1) { const [px, py] = arcP([nicoHead(), 400], [SX + 1, GY - 199], 70, ease(noseK)); carrot(px, py, .08 + (1 - noseK) * 5); }
        if (u > 6.6 && u < 8.4) C.sparkles(SX, GY - 140, c.t, 10, 90);
        snowfall(c.t);
      },
      after: (u, c) => feelCard('happy', 820, win(u, 6.8, 11.4, .4), c.t),
      says: NOTB([['rhino', 'My snowman!', 4.0, 6.6, 350, BY, 30], ['elephant', "It's beautiful, Nico!", 7.4, 10.6, headX('elephant', ...P1.elephant), EBY, 28]]),
      sfx: [[.8, 'pop', .3], [.9, 'twinkle:E6', .25], [1.6, 'whoosh', .12], [2.4, 'pop', .3], [2.8, 'pop', .3], [2.9, 'twinkle:G6', .25], [4.0, 'boing', .2], [4.3, 'cheer', .2], [6.8, 'chime:C6', .4], [6.9, 'twinkle:C7', .3], [7.4, 'trumpet', .14]] },

    // 2 – Boris comes running, slides on the ice, can't stop – POOF! the snowman falls over. Nico is sad.
    { d: D[2], draw: (u, c) => {
        scene(c.t); ice(c.t);
        const bx = borisX(u), fk = clamp((u - BUMP) / 1.1);
        if (u < BUMP) snowman(SX, GY, { big: true, med: true, small: true, arms: true, nose: true, scarf: true, blink: c.blink(.9) });
        else fallen(SX, GY, fk, c.t);
        part1Friends(c, { lion: { act: u > BUMP + .2 && u < BUMP + 1.2 ? .6 : undefined }, elephant: { act: u > BUMP + .2 && u < BUMP + 1.2 ? .9 : undefined } });
        nico1(c, { act: u > BUMP && u < BUMP + 1 ? .7 : undefined }, u > 7.2);
        const sliding = u > 2.4 && u < BUMP, back = u > BUMP && u < BUMP + .8;
        const ov = { moving: u > 1.0 && u < 2.4, lean: sliding ? .07 : 0, lift: back ? Math.sin(clamp((u - BUMP) / .8) * Math.PI) * 14 : 0 };
        boris1(c, bx, ov, u > 7.8);
        if (sliding) { x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 3; x.lineCap = 'round'; [0, 1, 2].forEach(i => { const lx = bx + 70 + i * 16; x.beginPath(); x.moveTo(lx, 420 + i * 14); x.lineTo(lx + 30, 420 + i * 14); x.stroke(); }); }
        dizzy(borisHead(bx), 352, c.t, win(u, BUMP + .3, BUMP + 2.6, .3));
        puff(SX, GY - 110, u, BUMP - .05);
        snowfall(c.t);
      },
      after: (u, c) => { if (!TB) C.burst('Poof!', SX - 40, 196, clamp((u - BUMP) / 1.6), c.t, '#e7f5ff', '#1c7ed6'); },
      says: NOTB([['buffalo', 'Wheee!', 1.0, 2.5, u => borisHead(borisX(u)), BBY, 30], ['buffalo', "Oops! I can't stop!", 2.7, 4.9, u => borisHead(borisX(u)), BBY, 28],
                  ['buffalo', 'Oh no!', 7.8, 9.8, borisHead(760), BBY, 28], ['rhino', 'My snowman...', 10.0, 12.2, nicoHead(), BY, 28]]),
      sfx: [[1.0, 'crunch', .3, .6], [1.4, 'crunch', .3, .6], [1.8, 'crunch', .3, .5], [2.2, 'crunch', .3, .4], [2.4, 'swish', .25, .3], [3.6, 'swish', .2, .2],
            [BUMP, 'poof', .55, 0, .8], [BUMP + .1, 'bump', .3], [BUMP + .5, 'boing', .2], [BUMP + .6, 'twinkle:E6', .2], [7.8, 'bellow', .1], [8.4, 'sad', .25], [10.0, 'snort', .1]] },

    // 3 – "How does Nico feel?" ... "Sad."
    { d: D[3], draw: (u, c) => {
        scene(c.t); ice(c.t);
        fallen(SX, GY, 1, c.t);
        part1Friends(c);
        nico1(c, {}, 1);
        boris1(c, 760, {}, 1);
        snowfall(c.t);
      },
      after: (u, c) => { dots(u, c, .8, 5.4); feelCard('sad', 820, win(u, 5.5, 10.6, .4), c.t); },
      big: NOTB([['How does Nico feel?', .8, 5.25, W / 2, QY, 50, '#1c7ed6'], ['Sad.', 5.6, 9.0, W / 2, QY, 64, '#1c7ed6']]),
      sfx: [[.8, 'twinkle:E6', .25], ...dotSfx(.8), [5.5, 'chime:A5', .4], [5.7, 'sad', .2]] },

    // 4 – "What can Boris say?" ... "I'm sorry, Nico." – "That's okay, Boris." – "Let's build it again, together!"
    { d: D[4], draw: (u, c) => {
        scene(c.t); ice(c.t);
        fallen(SX, GY, 1, c.t);
        const glad = u > 12.0;
        part1Friends(c, { elephant: { act: c.talk('elephant') ? undefined : 0 }, lion: { lift: u > 18.2 ? hopH(c.t, 5, 6) : 0 }, ...(u > 18.2 ? { elephant: { lift: hopH(c.t + 1, 5, 6) } } : {}) });
        nico1(c, { lift: u > 18.2 ? hopH(c.t + 2, 5, 7) : 0 }, glad ? 0 : 1);
        boris1(c, 760, { lift: u > 18.2 ? hopH(c.t + 3, 5, 7) : 0 }, u < 11.8);
        hearts((nicoHead() + borisHead(760)) / 2 + 40, 360, u, 12.4, 16.0);
        snowfall(c.t);
      },
      after: (u, c) => dots(u, c, 4.0, 8.6),
      big: NOTB([['What can Boris say?', 4.0, 8.45, W / 2, QY, 50, '#e8590c']]),
      says: NOTB([['elephant', 'Look, Boris. Nico is sad.', .5, 3.8, headX('elephant', ...P1.elephant), EBY, 28],
                  ['buffalo', "I'm sorry, Nico.", 8.6, 11.8, borisHead(760), BBY, 32], ['rhino', "That's okay, Boris.", 12.0, 14.8, nicoHead(), BY, 30],
                  ['buffalo', "Let's build it again, together!", 15.0, 18.2, borisHead(760), BBY, 28]]),
      sfx: [[.5, 'trumpet', .1], [4.0, 'twinkle:E6', .25], ...dotSfx(4.0), [8.6, 'chime:F6', .35], [12.0, 'chime:C6', .35], [12.4, 'twinkle:G6', .25], [15.0, 'bellow', .1], [18.2, 'cheer', .3], [18.4, 'tada', .3]] },

    // 5 – building together: BIG (Ella), MEDIUM (Leo), SMALL (Boris), Nico adds the nose, Boris gives his hat
    { d: D[5], draw: (u, c) => {
        scene(c.t);
        const P = stackPos(SX2, GY);
        const medUp = clamp((u - 9.6) / .8), smUp = clamp((u - 15.6) / 1.0), noseK = clamp((u - 19.2) / .8), hatK = clamp((u - 22.4) / 1.0);
        snowman(SX2, GY, { med: medUp >= 1, small: smUp >= 1, arms: u > 20.4, scarf: u > 21.2, nose: noseK >= 1, hat: hatK >= 1, cheeks: hatK >= 1, blink: c.blink(.9) });
        // Ella rolls the BIG ball (it grows as it rolls)
        const bg = clamp((u - .8) / 3.4), bigR = BIGR * (.35 + .65 * ease(bg)), bigX = lerp(418, SX2, ease(bg));
        if (u > .8) snowball(bigX, GY - bigR, bigR, bigX / 20);
        const trunkUp = (u > 9.2 && u < 10.6) || (u > 15.2 && u < 16.8);
        const o = {
          buffalo: { act: u > 13.0 && u < 15.4 ? .25 + Math.abs(Math.sin(c.t * 8)) * .2 : undefined },
          elephant: { act: trunkUp ? .9 : (u > .8 && u < 4.2 ? .3 : undefined) },
          lion: { act: u > 6.6 && u < 9.4 ? .3 + Math.abs(Math.sin(c.t * 8)) * .2 : undefined },
          rhino: { act: noseK > 0 && noseK < 1 ? .5 : undefined },
        };
        ['buffalo', 'elephant', 'lion', 'rhino'].forEach(k => { const [px, fl] = P2[k];
          const lift = u > 23.6 && u < 25.6 ? hopH(c.t + BLINK[k], 5, 7) : 0;
          actor(k, px, fl, c, { ...o[k], lift });
          if (k === 'buffalo' && hatK <= 0) onHead(k, px, fl, c, { ...o[k], lift }, borisHat); });
        // Leo's MEDIUM ball grows in front of him, then hops up
        const mg = clamp((u - 6.6) / 2.8), from = [594, GY + 6 - MEDR];
        if (u > 6.6 && medUp < 1) { if (medUp <= 0) snowball(from[0], GY + 6 - MEDR * (.35 + .65 * ease(mg)), MEDR * (.35 + .65 * ease(mg)), -c.t * 2);
          else { const [px, py] = arcP(from, P.med, 90, ease(medUp)); snowball(px, py, MEDR, medUp * 3); } }
        // Boris's SMALL ball
        const sg = clamp((u - 13.0) / 2.4), sfrom = [212, GY + 6 - SMR];
        if (u > 13.0 && smUp < 1) { if (smUp <= 0) snowball(sfrom[0], GY + 6 - SMR * (.35 + .65 * ease(sg)), SMR * (.35 + .65 * ease(sg)), c.t * 2);
          else { const [px, py] = arcP(sfrom, P.small, 150, ease(smUp)); snowball(px, py, SMR, smUp * 4); } }
        // nose from Nico, hat from Boris
        if (noseK > 0 && noseK < 1) { const [px, py] = arcP([headX('rhino', ...P2.rhino), 400], [SX2 + 1, GY - 199], 80, ease(noseK)); carrot(px, py, .08 + (1 - noseK) * 5); }
        if (hatK > 0 && hatK < 1) { const [px, py] = arcP([headX('buffalo', ...P2.buffalo), 392], [SX2, GY - 222], 110, ease(hatK)); woollyHat(px, py, .95); }
        if (u > 20.4 && u < 21.2) C.sparkles(SX2, GY - 165, c.t, 8, 70);
        if (u > 21.2 && u < 22.0) C.sparkles(SX2, GY - 172, c.t, 8, 45, '#ff8787');
        if (u > 23.4 && u < 25.4) C.sparkles(SX2, GY - 150, c.t, 12, 100);
        snowfall(c.t);
      },
      big: NOTB([count(1, 'BIG', 4.3, 6.4, '#1c7ed6'), count(2, 'MEDIUM', 10.6, 12.8, '#2b8a3e'), count(3, 'SMALL', 16.8, 19.0, '#e8590c')]),
      says: NOTB([['buffalo', 'Here is my hat!', 20.6, 23.2, headX('buffalo', ...P2.buffalo), BBY, 28]]),
      sfx: [[.8, 'roll', .35, -.2], [4.3, 'chime:C6', .4], [4.3, 'pop', .25], [6.6, 'roll', .3, .3], [9.6, 'boing', .25], [10.4, 'bump', .15], [10.6, 'chime:E6', .4], [10.6, 'pop', .25],
            [13.0, 'roll', .3, -.5], [15.6, 'boing', .25], [16.6, 'bump', .15], [16.8, 'chime:G6', .4], [16.8, 'pop', .25], [19.2, 'whoosh', .12], [20.0, 'pop', .3],
            [20.4, 'pop', .3], [21.2, 'pop', .3], [22.4, 'whoosh', .15], [23.4, 'pop', .3], [23.5, 'tada', .35], [23.7, 'cheer', .25]] },

    // 6 – "It's even better!" – Nico is HAPPY again
    { d: D[6], draw: (u, c) => {
        scene(c.t);
        snowman(SX2, GY, { big: true, med: true, small: true, arms: true, scarf: true, nose: true, hat: true, cheeks: true, blink: c.blink(.9) });
        ['buffalo', 'elephant', 'lion', 'rhino'].forEach(k => { const [px, fl] = P2[k];
          const lift = (u > 7.6 && u < 11.2) || (k === 'rhino' && u > .5 && u < 3.4) ? hopH(c.t + BLINK[k], 5, 8) : 0;
          actor(k, px, fl, c, { lift }); });
        if (u > 7.6 && u < 11.2) C.sparkles(SX2, GY - 150, c.t, 12, 110);
        snowfall(c.t);
      },
      after: (u, c) => feelCard('happy', 150, win(u, 3.6, 8.0, .4), c.t, 'Nico feels'),
      says: NOTB([['rhino', "It's even better!", .5, 3.4, headX('rhino', ...P2.rhino), BY, 30], ['elephant', 'Hooray!', 4.0, 6.4, headX('elephant', ...P2.elephant), EBY, 30],
                  ['buffalo', 'Friends again!', 8.4, 11.0, headX('buffalo', ...P2.buffalo), BBY, 28]]),
      sfx: [[.5, 'snort', .1], [3.6, 'chime:C6', .4], [3.7, 'twinkle:C7', .3], [4.0, 'trumpet', .14], [7.6, 'cheer', .3], [8.4, 'laugh', .25]] },

    // 7 – recap SAD -> "I'm sorry." -> HAPPY, bye-bye, the friends walk off (gone before the subscribe pill)
    { d: D[7], draw: (u, c) => {
        scene(c.t);
        snowman(SX2, GY, { big: true, med: true, small: true, arms: true, scarf: true, nose: true, hat: true, cheeks: true, blink: c.blink(.9) });
        const ex = ease(clamp((u - 16.0) / 3.4)), exm = u > 16.0 && ex < 1;
        ['buffalo', 'elephant', 'lion', 'rhino'].forEach((k, i) => { const [px, fl] = P2[k], left = fl;
          actor(k, lerp(px, left ? px - 620 : px + 620, ex), u > 16.0 ? !left : fl, c, { moving: exm, lift: u > 13.0 && u < 15.4 ? hopH(c.t + i, 5, 7) : 0 }); });
        snowfall(c.t);
      },
      after: (u, c) => {
        if (TB) return;
        const k = win(u, .6, 12.4, .5); if (k <= 0) return;
        x.save(); x.globalAlpha = k; x.fillStyle = 'rgba(255,250,242,.97)'; x.strokeStyle = '#1d3557'; x.lineWidth = 4; rr(80, 124, 800, 290, 32); x.fill(); x.stroke(); x.restore();
        C.bigText('Saying sorry helps!', W / 2, 66, k, 50, '#e8590c');
        const items = [[200, 1.4, 'SAD', '#1c7ed6'], [480, 3.6, '"I\'m sorry."', '#d6336c'], [760, 5.8, 'HAPPY', '#e8590c']];
        items.forEach(([cx, t0, word, col], i) => { const kk = clamp((u - t0) / .4) * k; if (kk <= 0) return;
          x.save(); x.globalAlpha = kk;
          if (i === 0) feelFace(cx, 245, 62, 'sad', c.t);
          else if (i === 2) feelFace(cx, 245, 62, 'happy', c.t);
          else { x.fillStyle = '#fff'; x.strokeStyle = '#1d3557'; x.lineWidth = 4; rr(cx - 78, 192, 156, 100, 30); x.fill(); x.stroke();
            x.beginPath(); x.moveTo(cx - 28, 290); x.lineTo(cx - 40, 318); x.lineTo(cx - 6, 290); x.fill(); x.stroke(); x.fillStyle = '#fff'; x.fillRect(cx - 30, 286, 26, 6);
            const r = 16 * (1 + .08 * Math.sin(c.t * 5));
            x.fillStyle = '#ff6b8b'; x.strokeStyle = '#1d3557'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(cx, 242 + r * .9); x.bezierCurveTo(cx - r * 1.5, 242 - r * .1, cx - r * .8, 242 - r * 1.2, cx, 242 - r * .45);
            x.bezierCurveTo(cx + r * .8, 242 - r * 1.2, cx + r * 1.5, 242 - r * .1, cx, 242 + r * .9); x.fill(); x.stroke(); }
          x.restore();
          C.bigText(word, cx, 362, kk, 42, col);
          if (i < 2) { const ka = clamp((u - t0 - .9) / .4) * k; if (ka > 0) { x.save(); x.globalAlpha = ka; x.strokeStyle = '#1d3557'; x.lineWidth = 6; x.lineCap = 'round'; x.lineJoin = 'round';
            const ax = cx + 140; x.beginPath(); x.moveTo(ax - 30, 245); x.lineTo(ax + 30, 245); x.moveTo(ax + 14, 231); x.lineTo(ax + 30, 245); x.lineTo(ax + 14, 259); x.stroke(); x.restore(); } }
        });
      },
      says: NOTB([['elephant', 'Bye-bye, friends!', 13.0, 15.8, 300, EBY, 28], ['rhino', 'Bye-bye!', 13.4, 15.8, headX('rhino', ...P2.rhino), BY, 28]]),
      sfx: [[1.4, 'chime:A5', .35], [1.5, 'sad', .12], [3.6, 'chime:C6', .35], [5.8, 'chime:F6', .4], [5.9, 'twinkle:C7', .3], [13.0, 'trumpet', .14], [13.6, 'cheer', .25],
            [16.2, 'crunch', .25, -.5], [16.8, 'crunch', .25, .5], [17.4, 'crunch', .25, -.5], [18.0, 'crunch', .25, .5], [18.6, 'crunch', .2, 0]] },
  ],
});
