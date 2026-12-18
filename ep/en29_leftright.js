// Little Truck Toet – Left or Right? (English story episode). A snowy December day: Little Truck Toet (electric) has a smiling star
// for Kiki's tree, but he doesn't know the way. Olli the Owl (new character: round grey-blue owl with round glasses and a yellow
// scarf) sits on a signpost and unrolls his map: LEFT, RIGHT, LEFT. New look for the channel: a picture-map world seen from above –
// at every fork two arrow signs LEFT / RIGHT, a slow question with a 3-dot pause ("Which way is left?"), then the right arrow glows
// and Toet drives on. Fork 1: left, past the snowman. Fork 2: right, past the frozen pond with a skating duck. Fork 3: oops – Toet
// goes the wrong way, a sheep stops him at a big pile of snow ("Baa! Wrong way!"), he drives back, "Let's try again!" – left, over
// the little bridge. Kiki's house: the star hops onto the tree. Recap LEFT / RIGHT, bye-bye.
// Learning moment: LEFT and RIGHT (as seen on screen), following a route in order, trying again after a mistake.
// New music leftright_long (lib/audio_leftright.py): a left–right conversation between charango (left) and balafon (right).
const C = require('../lib/common'), T = require('../lib/toet'), F = require('../lib/toetfriends');
const St = require('../lib/story');
const { kitten } = require('../lib/kiki');
const { x, W, H, clamp, ease, lerp, win, circ, ell, rr, hash, INK } = C;
const { drive } = St;
const GY = T.ROAD + 46, LC = '#e8590c', RC = '#1c7ed6';      // LEFT is orange, RIGHT is blue
const TB = !!process.env.THUMBBG, NOTB = a => TB ? [] : a;
const MSG = [(u, c) => c.bx + 150, (u, c) => c.Tk.by - 212];
const blinkAt = (t, off = 0) => (t + off) % 4.2 > 4.05;
const stroke = (lw = 3, col = INK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.lineCap = 'round'; x.stroke(); };

// ---------- the star ----------
function star(cx, cy, r, t, o = {}) {
  x.save(); x.translate(cx, cy); x.rotate((o.rot || 0) + Math.sin(t * 1.8) * .05);
  if (o.glow) circ(0, 0, r * 1.9, `rgba(255,224,110,${(.4 * o.glow).toFixed(3)})`);
  x.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? r * .56 : r; x.lineTo(Math.cos(a) * q, Math.sin(a) * q); } x.closePath();
  x.fillStyle = '#ffd43b'; x.fill(); stroke(Math.max(2, r * .1));
  const b = blinkAt(t, .6);
  [-1, 1].forEach(d => { if (b) { x.beginPath(); x.moveTo(d * r * .22 - r * .09, -r * .05); x.lineTo(d * r * .22 + r * .09, -r * .05); stroke(r * .07); } else circ(d * r * .22, -r * .05, r * .085, INK); });
  x.beginPath(); x.arc(0, r * .1, r * .17, .3, Math.PI - .3); stroke(r * .07);
  [-1, 1].forEach(d => circ(d * r * .38, r * .12, r * .08, 'rgba(255,120,90,.55)'));
  x.restore();
}
// ---------- Olli the Owl (own design); origin = his feet ----------
function olli(px, py, s, t, o = {}) {
  x.save(); x.translate(px, py); x.scale(s, s);
  const wing = o.wave ? Math.sin(t * 7) * .35 + .9 : .1;
  [-1, 1].forEach(d => { x.save(); x.translate(d * 30, -44); x.rotate(-d * (d > 0 ? wing : .1)); ell(d * 3, 16, 11, 25, '#6c8ebf', INK, 3); x.restore(); });
  ell(0, -38, 34, 38, '#8fb0dc', INK, 3.5); ell(0, -28, 22, 25, '#eef4fc');
  for (let r = 0; r < 2; r++) for (let k = -1; k <= 1; k++) { x.beginPath(); x.arc(k * 11 + (r ? 0 : 0), -30 + r * 11, 4, .2, Math.PI - .2); stroke(2, 'rgba(90,120,170,.6)'); }
  // ear tufts + head
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 12, -92); x.lineTo(d * 32, -108); x.lineTo(d * 33, -80); x.closePath(); x.fillStyle = '#6c8ebf'; x.fill(); stroke(3); });
  ell(0, -74, 36, 28, '#8fb0dc', INK, 3.5);
  [-1, 1].forEach(d => { circ(d * 14, -75, 14, '#ffffff'); if (blinkAt(t, 2.2)) { x.beginPath(); x.moveTo(d * 14 - 7, -75); x.lineTo(d * 14 + 7, -75); stroke(3); } else { circ(d * 14 + (o.look || 0) * 4, -75, 7, INK); circ(d * 14 + (o.look || 0) * 4 + 2, -78, 2.4, '#fff'); }
    x.beginPath(); x.arc(d * 14, -75, 14, 0, 7); stroke(3.5, '#c2410c'); });
  x.beginPath(); x.moveTo(-3, -78); x.lineTo(3, -78); stroke(3.5, '#c2410c');
  const m = o.mouth || 0; x.beginPath(); x.moveTo(-6, -64); x.lineTo(6, -64); x.lineTo(0, -54 + m * 5); x.closePath(); x.fillStyle = '#ffa94d'; x.fill(); stroke(2.5);
  // scarf
  x.fillStyle = '#ffd43b'; rr(-27, -54, 54, 11, 5.5); x.fill(); stroke(2.5); x.save(); x.translate(14, -46); x.rotate(-.1 + Math.sin(t * 2) * .05); rr(-6, 0, 13, 24, 4); x.fillStyle = '#ffd43b'; x.fill(); stroke(2.5); x.restore();
  [-9, 9].forEach(d => ell(d, 0, 8, 4, '#ffa94d', INK, 2));
  x.restore();
}
// ---------- arrow sign: side -1 = LEFT, 1 = RIGHT; (cx, cy) centre ----------
function arrowSign(cx, cy, side, s = 1, o = {}) {
  const w = 138, h = 50, col = side < 0 ? LC : RC;
  x.save(); x.translate(cx, cy); x.scale(s, s); x.rotate(o.rot || 0); x.globalAlpha *= o.a ?? 1;
  const path = g => { x.beginPath(); x.moveTo(-side * (w / 2 + g), -h / 2 - g); x.lineTo(side * (w / 2 - 20), -h / 2 - g); x.lineTo(side * (w / 2 + 14 + g * 1.3), 0); x.lineTo(side * (w / 2 - 20), h / 2 + g); x.lineTo(-side * (w / 2 + g), h / 2 + g); x.closePath(); };
  if (o.glow) { path(10); x.fillStyle = `rgba(255,220,70,${(.85 * o.glow).toFixed(3)})`; x.fill(); }
  path(0); x.fillStyle = col; x.fill(); stroke(4);
  x.fillStyle = '#fff'; x.font = C.FONT(30); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(side < 0 ? 'LEFT' : 'RIGHT', -side * 5, 2);
  x.restore();
}
// plain arrow (no text) for the route strip and recap
function arrow(cx, cy, side, s, col, lw = 4) {
  x.save(); x.translate(cx, cy); x.scale(s * side, s); x.beginPath(); x.moveTo(-34, -11); x.lineTo(4, -11); x.lineTo(4, -27); x.lineTo(38, 0); x.lineTo(4, 27); x.lineTo(4, 11); x.lineTo(-34, 11); x.closePath();
  x.fillStyle = col; x.fill(); stroke(lw); x.restore();
}
const ROUTE = [-1, 1, -1];
function strip(cur, done, t) {    // Olli's route, always in the corner
  if (TB) return;
  x.save(); x.fillStyle = '#fff6e0'; rr(752, 26, 168, 58, 16); x.fill(); stroke(3.5);
  ROUTE.forEach((sd, i) => { const cx = 786 + i * 50, on = i === cur, ok = i < done;
    if (on) { x.fillStyle = 'rgba(255,212,59,.65)'; rr(cx - 23, 31, 46, 48, 10); x.fill(); }
    x.globalAlpha = on || ok ? 1 : .45; arrow(cx, 55, sd, .46 * (on ? 1 + .06 * Math.sin(t * 4) : 1), sd < 0 ? LC : RC, 5); x.globalAlpha = 1;
    if (ok) { x.beginPath(); x.moveTo(cx + 3, 72); x.lineTo(cx + 9, 78); x.lineTo(cx + 20, 64); stroke(7, '#ffffff'); x.beginPath(); x.moveTo(cx + 3, 72); x.lineTo(cx + 9, 78); x.lineTo(cx + 20, 64); stroke(4, '#2f9e44'); } });
  x.restore();
}

// ---------- the picture map ----------
const LX = 205, RX = 755;                                    // the two upper roads
const bez = (a, b, c, k) => [lerp(lerp(a[0], b[0], k), lerp(b[0], c[0], k), k), lerp(lerp(a[1], b[1], k), lerp(b[1], c[1], k), k)];
function branch(side) {                                      // centre line points from the bottom, round the fork, to the top
  const X = side < 0 ? LX : RX, d = side, pts = [];
  for (let y = 700; y > 470; y -= 10) pts.push([480, y]);
  for (let k = 0; k <= 1; k += .05) pts.push(bez([480, 470], [480, 400], [480 + d * 90, 385], k));
  for (let k = .05; k <= 1; k += .05) pts.push([lerp(480 + d * 90, X - d * 70, k), lerp(385, 365, k)]);
  for (let k = .05; k <= 1; k += .05) pts.push(bez([X - d * 70, 365], [X, 352], [X, 280], k));
  for (let y = 270; y > -120; y -= 10) pts.push([X, y]);
  const len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return { pts, len, L: len[len.length - 1] };
}
const BR = { '-1': branch(-1), 1: branch(1) };
function at(side, s) { const b = BR[side]; s = clamp(s, 0, b.L); let i = 1; while (i < b.len.length - 1 && b.len[i] < s) i++; const k = (s - b.len[i - 1]) / (b.len[i] - b.len[i - 1] || 1);
  return [lerp(b.pts[i - 1][0], b.pts[i][0], k), lerp(b.pts[i - 1][1], b.pts[i][1], k)]; }
const STOPS = 216;                                           // path length at the waiting spot (y = 484)
function pine(px, py, s, i = 0) {
  x.save(); x.translate(px, py); x.scale(s, s); ell(0, 2, 26, 6, 'rgba(90,120,160,.22)'); x.fillStyle = '#8d6e63'; x.fillRect(-5, -14, 10, 16);
  [[-12, 34, 34], [-32, 28, 32], [-52, 21, 28]].forEach(([y, w, h]) => { x.beginPath(); x.moveTo(-w, y); x.quadraticCurveTo(0, y + 9, w, y); x.lineTo(0, y - h); x.closePath(); x.fillStyle = i % 2 ? '#5aa27a' : '#4b9470'; x.fill(); stroke(2.5, '#2f6b52');
    x.beginPath(); x.moveTo(-w * .45, y - h * .52); x.lineTo(0, y - h); x.lineTo(w * .45, y - h * .52); x.quadraticCurveTo(0, y - h * .3, -w * .45, y - h * .52); x.closePath(); x.fillStyle = '#fff'; x.fill(); });
  x.restore();
}
function roads() {
  const path = sd => { const p = BR[sd].pts; x.beginPath(); p.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); };
  [-1, 1].forEach(sd => { path(sd); stroke(112, '#cfdeee'); }); [-1, 1].forEach(sd => { path(sd); stroke(96, '#8494a8'); });
  x.setLineDash([22, 22]); [-1, 1].forEach(sd => { path(sd); x.lineCap = 'butt'; x.lineWidth = 4; x.strokeStyle = 'rgba(255,255,255,.9)'; x.stroke(); }); x.setLineDash([]);
}
function mapBase(t, trees) {
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#e6f0fa'); g.addColorStop(1, '#f7fbff'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) { const a = hash(i + 5) * W, b = hash(i + 55) * H; x.beginPath(); x.arc(a, b, 16 + hash(i) * 18, Math.PI * 1.15, Math.PI * 1.85); stroke(3, 'rgba(170,195,222,.45)'); }
  roads(); trees.filter(q => !(TB && q[1] === 172)).forEach(([a, b, s], i) => pine(a, b, s, i));
}
const flakes = (t, n = 24) => { for (let i = 0; i < n; i++) { const fx = hash(i + 30) * W + Math.sin(t * .7 + i) * 14, fy = ((hash(i + 8) * 600 + t * (14 + hash(i + 2) * 12)) % 600) - 30; circ(fx, fy, 1.8 + hash(i + 4) * 1.8, 'rgba(255,255,255,.95)', 'rgba(120,150,190,.45)', 1); } };
// Toet as a game piece on the map: (px, gy) = wheels; flip = faces left (the lettering on his box always stays readable)
function toetPiece(px, gy, t, o = {}) {
  const s = .5, flip = !!o.flip, by = GY;
  x.save(); x.translate(px, gy); x.scale(s * (flip ? -1 : 1), s); x.translate(-380, -GY);
  star(310 + 22, T.ROAD + 20 - 134, 40, t);
  T.truck({ t, dist: o.dist || 0, moving: !!o.moving, bx: 310, happy: !o.oops, mouth: o.mouth || 0 });
  if (flip) { x.save(); x.translate(310 + 48, T.ROAD + 20 - 62); x.scale(-1, 1); x.fillStyle = '#ffd23f'; x.fillRect(-57, -26, 114, 50); x.fillStyle = INK; x.font = C.FONT(42); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('TOET', 0, 0); x.restore(); }
  x.restore();
}
// landmarks
function snowman(px, py, s, t) {
  x.save(); x.translate(px, py); x.scale(s, s); ell(0, 2, 46, 9, 'rgba(90,120,160,.22)'); circ(0, -32, 36, '#fff', INK, 3.5); circ(0, -86, 26, '#fff', INK, 3.5);
  [[-34, -50, -66, -74], [34, -50, 66, -74 + Math.sin(t * 4) * 8]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); stroke(5, '#8d6e63'); });
  x.fillStyle = '#e03131'; rr(-24, -68, 48, 11, 5); x.fill(); stroke(2.5); rr(8, -62, 12, 28, 4); x.fill(); stroke(2.5);
  const b = blinkAt(t, 1); [-9, 9].forEach(e => { if (b) { x.beginPath(); x.moveTo(e - 4, -92); x.lineTo(e + 4, -92); stroke(3); } else circ(e, -92, 3.6, INK); });
  x.beginPath(); x.moveTo(0, -87); x.lineTo(20, -82); x.lineTo(0, -79); x.closePath(); x.fillStyle = '#ff922b'; x.fill(); stroke(2); x.beginPath(); x.arc(-3, -80, 9, .5, Math.PI - .5); stroke(2.5);
  x.fillStyle = '#37b24d'; rr(-30, -112, 60, 9, 4); x.fill(); stroke(3); rr(-19, -138, 38, 28, 5); x.fill(); stroke(3); circ(0, -24, 3.5, INK); circ(0, -42, 3.5, INK);
  x.restore();
}
function pond(px, py, t) {
  ell(px, py, 68, 44, '#ffffff', '#b9cfe6', 3); ell(px, py, 59, 35, '#bfe3fa', '#7fb2dc', 3); x.beginPath(); x.moveTo(px - 40, py - 10); x.lineTo(px - 14, py - 16); x.moveTo(px + 8, py + 16); x.lineTo(px + 38, py + 9); stroke(3, 'rgba(255,255,255,.95)');
  const a = t * .8, dx = Math.cos(a) * 24, dy = Math.sin(a) * 12; F.duck(px + dx, py + dy + 6, .95, '#ffd23f', Math.sin(a) > 0);
  x.fillStyle = '#e64980'; const f = Math.sin(a) > 0 ? -1 : 1; rr(px + dx + f * 9 - 8, py + dy - 17, 17, 6, 3); x.fill(); stroke(2);
}
function bridge(X, t) {   // little wooden bridge over a stream, across the upper road at X
  x.beginPath(); x.moveTo(X - 190, 196); x.bezierCurveTo(X - 110, 170, X - 60, 222, X, 200); x.bezierCurveTo(X + 60, 178, X + 80, 224, X + 125, 204); stroke(48, '#ffffff'); x.beginPath(); x.moveTo(X - 190, 196); x.bezierCurveTo(X - 110, 170, X - 60, 222, X, 200); x.bezierCurveTo(X + 60, 178, X + 80, 224, X + 125, 204); stroke(38, '#8ccaf2');
  for (let k = 0; k < 5; k++) { const q = ((t * .12 + k / 5) % 1), a = X - 180 + q * 290; if (Math.abs(a - X) < 66) continue; x.beginPath(); x.moveTo(a, 196 + Math.sin(a * .03) * 8); x.lineTo(a + 14, 195 + Math.sin(a * .03) * 8); stroke(3, 'rgba(255,255,255,.9)'); }
  for (let k = 0; k < 6; k++) { x.fillStyle = k % 2 ? '#c68b59' : '#d59c68'; rr(X - 54, 160 + k * 14, 108, 13, 3); x.fill(); stroke(2); }
  [-1, 1].forEach(d => { x.fillStyle = '#a56c3f'; rr(X + d * 56 - 5, 148, 10, 106, 4); x.fill(); stroke(2.5); });
}
function sheep(px, py, s, t, o = {}) {
  x.save(); x.translate(px, py); x.scale(s, s); ell(0, 2, 42, 8, 'rgba(90,120,160,.22)'); [-20, -8, 10, 22].forEach(l => { x.fillStyle = '#495057'; rr(l - 4, -18, 8, 20, 3); x.fill(); });
  x.beginPath(); [[-24, -34, 18], [-6, -46, 20], [16, -44, 19], [28, -30, 16], [0, -26, 22], [-18, -24, 16]].forEach(([a, b, r]) => { x.moveTo(a + r, b); x.arc(a, b, r, 0, 7); }); stroke(6); x.fillStyle = '#fffdf7'; x.fill();
  ell(-36, -46, 15, 17, '#5c677d', INK, 3); [-1, 1].forEach(d => ell(-36 + d * 17, -52, 8, 4.5, '#5c677d', INK, 2.5)); circ(-36, -62, 10, '#fffdf7', INK, 2.5);
  const b = blinkAt(t, 3); [-41, -31].forEach(e => { if (b) { x.beginPath(); x.moveTo(e - 3, -48); x.lineTo(e + 3, -48); stroke(2.5, '#fff'); } else { circ(e, -48, 4, '#fff'); circ(e, -47, 2.2, INK); } });
  ell(-36, -37, 4.5, 2 + (o.mouth || 0) * 5, '#ffa8b8'); x.restore();
}
function snowPile(px, py) { x.beginPath(); x.moveTo(px - 84, py); x.quadraticCurveTo(px - 76, py - 50, px - 34, py - 48); x.quadraticCurveTo(px - 8, py - 92, px + 28, py - 56); x.quadraticCurveTo(px + 74, py - 54, px + 84, py); x.closePath(); x.fillStyle = '#fff'; x.fill(); stroke(3.5, '#9db9d6'); x.beginPath(); x.arc(px - 22, py - 20, 18, 3.5, 5.6); stroke(3, '#cfdeee'); x.beginPath(); x.arc(px + 32, py - 18, 16, 3.5, 5.6); stroke(3, '#cfdeee'); }

// signpost with both arrow signs in the middle of the fork; ans = side that glows (k 0..1)
function signpost(t, ans = 0, k = 0, dy = 0) {
  x.fillStyle = '#8d6e63'; rr(473, 176 + dy, 14, 116, 4); x.fill(); stroke(3); ell(480, 292 + dy, 26, 7, '#ffffff', '#b9cfe6', 2.5); ell(480, 174 + dy, 15, 7, '#fff', '#b9cfe6', 2.5);
  [-1, 1].forEach(sd => arrowSign(480 + sd * 92, 222 + dy, sd, 1 + (ans === sd ? .08 * k * Math.abs(Math.sin(t * 4)) : 0), { glow: ans === sd ? k : 0, a: ans && ans !== sd ? 1 - .45 * k : 1 }));
}
// glowing chevrons on the road that show the way
function chevrons(side, t, k) {
  if (k <= 0) return; const b = BR[side];
  for (let i = 0; i < 7; i++) { const s = 300 + ((i * 62 + t * 60) % 434), [a, c] = at(side, s), [a2, c2] = at(side, s + 6), an = Math.atan2(c2 - c, a2 - a);
    x.save(); x.translate(a, c); x.rotate(an); x.globalAlpha = k * clamp((s - 300) / 60) * clamp((734 - s) / 60); x.beginPath(); x.moveTo(-9, -20); x.lineTo(9, 0); x.lineTo(-9, 20); stroke(13, INK); x.beginPath(); x.moveTo(-9, -20); x.lineTo(9, 0); x.lineTo(-9, 20); stroke(8, '#ffd43b'); x.restore(); }
}
function dots(u, c, a, b) {
  if (TB) return; const kp = clamp((u - a) / .3) * clamp((b - u) / .2); if (kp <= 0) return;
  x.save(); x.globalAlpha = kp; x.fillStyle = 'rgba(255,255,255,.95)'; rr(W / 2 - 62, 106, 124, 38, 19); x.fill(); stroke(3); x.restore();
  for (let k = 0; k < 3; k++) { const q = clamp((u - a - .1 - k * .9) / .25); if (q > 0) circ(W / 2 - 34 + k * 34, 125, 9 * (.6 + .4 * ease(q)), INK); }
}

const TREES = [[[60, 520, 1], [140, 480, .8], [330, 530, .9], [640, 528, .95], [830, 500, 1], [905, 455, .8], [298, 172, .62], [890, 160, .9], [664, 172, .62], [60, 130, .75]],
  [[90, 510, 1], [190, 530, .8], [300, 500, .85], [660, 520, .8], [770, 530, 1], [890, 490, .9], [70, 250, .9], [298, 172, .62], [60, 150, .7], [664, 172, .62]],
  [[70, 480, .9], [170, 520, 1], [330, 520, .8], [650, 530, .9], [800, 480, .85], [900, 530, 1], [298, 172, .62], [890, 240, .9], [664, 172, .62]]];
// one fork: say (Toet), question, dots, answer, drive on past the landmark
const Q = 4.2, ANS = 8.8, GO = 11.4;
function fork(i, o) {
  const side = ROUTE[i], name = side < 0 ? 'LEFT' : 'RIGHT', col = side < 0 ? LC : RC;
  const sAt = u => u < 3 ? lerp(40, STOPS, ease(u / 3)) : u < GO ? STOPS : lerp(STOPS, BR[side].L, ease((u - GO) / 6.2) * .96);
  return { d: o.d, draw: (u, c) => {
      mapBase(c.t, TREES[i]); o.land(c.t, u);
      const k = win(u, ANS, 15, .4); chevrons(side, c.t, win(u, ANS + .4, GO + 1.4, .4)); signpost(c.t, side, k);
      const s = sAt(u), [a, b] = at(side, s);
      toetPiece(a, b + 14, c.t, { flip: side < 0 && s > 290, moving: u < 3 || u > GO, dist: s * 2, mouth: c.talk('toet') });
      flakes(c.t); strip(i, u > ANS ? i + 1 : i, c.t); },
    after: (u, c) => dots(u, c, Q + 1.4, ANS - .1),
    big: NOTB([[`Which way is ${name}?`, Q, ANS - .1, 470, 62, 46, col], [`${name}!`, ANS, 12.6, 480, 80, 72, col]]),
    says: NOTB([['toet', o.say, 2.2, 4.1, 480, 332, 26], ['toet', o.go, ANS + .5, GO + .2, 480, 332, 26], ...(o.says || [])]),
    sfx: [[.3, 'whirr', .12], [2.2, 'honk', .22], [Q, 'twinkle:E6', .22], ...[0, 1, 2].map(k => [Q + 1.5 + k * .9, 'tick', .3]), [ANS, side < 0 ? 'goleft' : 'goright', .5, side * .5], [ANS + .1, 'chime:C6', .3], [GO, 'whirr', .16, side * .3], ...(o.sfx || [])] };
}

// ---------- fork 3: the wrong way first ----------
const W0 = 6.6, W1 = 9.6, B0 = 13.8, B1 = 16.8, A3 = 23.8, G3 = 26.2;
function s3(u) { // [side, s]
  if (u < 3) return [1, lerp(40, STOPS, ease(u / 3))]; if (u < W0) return [1, STOPS]; if (u < W1) return [1, lerp(STOPS, 540, ease((u - W0) / (W1 - W0)))];
  if (u < B0) return [1, 540]; if (u < B1) return [1, lerp(540, STOPS, ease((u - B0) / (B1 - B0)))]; if (u < G3) return [-1, STOPS];
  return [-1, lerp(STOPS, BR[-1].L, ease((u - G3) / 6.2) * .96)];
}

// ---------- Kiki's house in the side-view world ----------
const HX = 640, TRX = 846;
function kikiHouse(wx, t, lit) {
  const X = HX + wx, B = 418; x.fillStyle = '#ffd8a8'; rr(X - 88, B - 112, 176, 112, 8); x.fill(); stroke(4);
  x.beginPath(); x.moveTo(X - 108, B - 106); x.lineTo(X, B - 186); x.lineTo(X + 108, B - 106); x.closePath(); x.fillStyle = '#c0563f'; x.fill(); stroke(4);
  x.beginPath(); x.moveTo(X - 112, B - 106); x.lineTo(X, B - 190); x.lineTo(X + 112, B - 106); x.quadraticCurveTo(X + 80, B - 118, X + 56, B - 130); x.quadraticCurveTo(X + 20, B - 142, X, B - 158); x.quadraticCurveTo(X - 24, B - 138, X - 60, B - 130); x.quadraticCurveTo(X - 84, B - 112, X - 112, B - 106); x.closePath(); x.fillStyle = '#fff'; x.fill(); stroke(3, '#9db9d6');
  x.fillStyle = '#5c9ecf'; rr(X - 66, B - 78, 46, 78, 8); x.fill(); stroke(3); circ(X - 30, B - 38, 3.5, '#ffd43b', INK, 1.5);
  x.fillStyle = '#ffe994'; rr(X + 8, B - 82, 58, 46, 6); x.fill(); stroke(3.5); x.beginPath(); x.moveTo(X + 37, B - 82); x.lineTo(X + 37, B - 36); x.moveTo(X + 8, B - 59); x.lineTo(X + 66, B - 59); stroke(2.5);
  // cat-ear sign over the door
  x.fillStyle = '#fff6e0'; rr(X - 76, B - 104, 66, 20, 6); x.fill(); stroke(2.5); x.fillStyle = LC; x.font = C.FONT(17); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('KIKI', X - 43, B - 93);
  // the tree
  const tx = TRX + wx, by = 436; x.save(); x.translate(tx, by); x.scale(1.9, 1.9); ell(0, 2, 30, 6, 'rgba(90,120,160,.25)'); x.fillStyle = '#8d6e63'; x.fillRect(-5, -14, 10, 16);
  [[-12, 34, 34], [-32, 28, 32], [-52, 21, 28]].forEach(([y, w, h]) => { x.beginPath(); x.moveTo(-w, y); x.quadraticCurveTo(0, y + 9, w, y); x.lineTo(0, y - h); x.closePath(); x.fillStyle = '#3f8f68'; x.fill(); stroke(2, '#2f6b52'); });
  const CL = ['#ff6b6b', '#ffd43b', '#4dabf7', '#f783ac', '#69db7c']; [[-20, -17], [2, -12], [20, -18], [-13, -37], [10, -35], [-5, -57], [8, -60]].forEach(([a, b], k) => { const on = lit * (.6 + .4 * Math.sin(t * 2 + k * 1.7)); if (on > .05) circ(a, b, 7, `rgba(255,240,170,${(.55 * on).toFixed(3)})`); circ(a, b, 3.2, C.mix('#b8c4d0', CL[k % 5], lit), INK, 1); });
  x.restore();
}
const TREETOP = [TRX, 436 - 80 * 1.9 - 12], M2 = T.motion([[0, 150], [1.5, 150], [5, 0], [60, 0]]), STOP2 = M2.distAt(5);
const FLY0 = 10.2, FLY1 = 12.4;
const cargoStar = (c, a = 1) => { if (a > 0) star(c.bx + 22, T.ROAD + 20 - 134, 40, c.t); };

St.episode({
  title: ['Left or Right?', 76], sub: 'with Little Truck Toet', accent: LC, cardBg: '#fffaf0',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'leftright', shift: 0 }, thumb: ['Left or Right?', 'Little Truck Toet'],
  shots: [
    // 0 – Toet drives through the snow with a star for Kiki
    { d: 17, draw: drive({ segs: [[0, 150], [13, 150], [16, 0], [60, 0]], bx: 210, noLeaves: true, near: 'trees', skyP: .1, snow: 1,
        beforeTruck: (u, c) => cargoStar(c), truck: () => ({ happy: true }), front: (u, c) => flakes(c.t) }),
      says: NOTB([['toet', "Hi! I'm Little Truck Toet!", 5.0, 7.8, ...MSG], ['toet', "I have a star for Kiki's tree!", 8.2, 11.6, ...MSG], ['toet', 'But where does Kiki live?', 12.2, 16.2, ...MSG]]),
      sfx: [[1.2, 'honk', .45], [5.2, 'honk', .3], [8.6, 'twinkle:G6', .25]] },
    // 1 – Olli the Owl on his signpost: the map, this is LEFT, this is RIGHT
    { d: 25, draw: drive({ segs: [[0, 130], [2.6, 0], [60, 0]], bx: 84, noLeaves: true, near: 'trees', skyP: .1, snow: 1,
        behind: (u, c) => { const px = 690 + T.motion([[0, 130], [2.6, 0]]).distAt(2.6) - c.dist;
          x.fillStyle = '#8d6e63'; rr(px - 9, 300, 18, 138, 5); x.fill(); stroke(3.5); x.fillStyle = '#b98a63'; rr(px - 58, 294, 116, 16, 7); x.fill(); stroke(3.5); ell(px, 438, 46, 10, '#fff', '#b9cfe6', 3);
          olli(px, 295, 1.12, c.t, { mouth: c.talk('olli'), look: -1, wave: u > 3 && u < 5.6 }); },
        beforeTruck: (u, c) => cargoStar(c), truck: () => ({ happy: true }), front: (u, c) => flakes(c.t) }),
      after: (u, c) => {
        const k = ease(clamp((u - 10.2) / .7)) * ease(clamp((24.2 - u) / .6)); if (k <= 0) return;
        // Olli's map unrolls over the screen
        x.save(); x.globalAlpha = clamp(k * 2); x.fillStyle = `rgba(29,53,87,${(.86 * k).toFixed(3)})`; x.fillRect(0, 0, W, H);
        const h = 396 * k; x.fillStyle = '#fff3d6'; rr(120, 262 - h / 2, 720, Math.max(60, h), 22); x.fill(); stroke(5, '#8a5a2e');
        [262 - h / 2, 262 + h / 2].forEach(y => { x.fillStyle = '#d9a066'; rr(102, y - 12, 756, 24, 12); x.fill(); stroke(4, '#8a5a2e'); });
        if (k > .95) {
          [[-1, 11.2], [1, 14.4]].forEach(([sd, t0]) => { const q = clamp((u - t0) / .4); if (q > 0) { const pul = u < t0 + 2.6 ? Math.sin((u - t0) * 5) * 10 : 0;
            arrowSign(480 + sd * 178 + sd * pul, 152, sd, 1.55 * (.6 + .4 * ease(q)), { a: q }); } });
          const q = clamp((u - 17.6) / .4); if (q > 0) { x.save(); x.globalAlpha = q; x.font = C.FONT(34); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = INK; x.fillText("The way to Kiki's house:", 480, 244); x.restore(); }
          ROUTE.forEach((sd, i) => { const qq = clamp((u - 18.6 - i * 1.3) / .35); if (qq <= 0) return; const cx = 290 + i * 190;
            x.save(); x.globalAlpha = qq; circ(cx, 330, 60 * (.7 + .3 * ease(qq)), '#ffffff', '#8a5a2e', 4); arrow(cx, 326, sd, 1.15, sd < 0 ? LC : RC); x.font = C.FONT(26); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = sd < 0 ? LC : RC; x.fillText(`${i + 1}. ${sd < 0 ? 'left' : 'right'}`, cx, 412); x.restore(); });
        }
        x.restore(); },
      says: NOTB([['olli', 'Hoo-hoo! I am Olli the Owl!', 3.0, 6.0, 690, 122, 27], ['olli', 'I have a map for you!', 6.4, 9.8, 690, 122, 27]]),
      sfx: [[1.0, 'whirr', .15], [3.0, 'hoot', .5, .3], [6.5, 'hoot', .35, .3], [10.2, 'mapopen', .5], [11.2, 'goleft', .6, -.6], [14.4, 'goright', .6, .6], [18.6, 'pop', .3, -.4], [19.9, 'pop', .3], [21.2, 'pop', .3, .4], [23.8, 'mapopen', .35]] },
    // 2 – fork 1: LEFT, past the snowman
    fork(0, { d: 18.4, say: 'First, we go left!', go: 'Hello, snowman!', land: t => { snowman(80, 350, 1, t); pond(884, 330, t); } }),
    // 3 – fork 2: RIGHT, past the pond
    fork(1, { d: 18.4, say: 'Now we go right!', go: 'Look! A skating duck!', land: t => { pond(884, 318, t + 3); snowman(84, 400, .8, t); }, sfx: [[ANS + 1.2, 'quack', .3, .5]] }),
    // 4 – fork 3: oops, the wrong way first – then LEFT, over the bridge
    { d: 33.2, draw: (u, c) => {
        mapBase(c.t, TREES[2]); bridge(LX, c.t); snowPile(RX, 190); sheep(874, 256, .98, c.t, { mouth: c.talk('sheep') });
        const [side, s] = s3(u), [a, b] = at(side, s), k = win(u, A3, 30.2, .4);
        chevrons(-1, c.t, win(u, A3 + .4, G3 + 1.4, .4)); signpost(c.t, -1, k);
        toetPiece(a, b + 14, c.t, { flip: side < 0 && s > 290, moving: u < 3 || (u > W0 && u < W1) || (u > B0 && u < B1) || u > G3, dist: s * 2, mouth: c.talk('toet'), oops: u > W1 && u < B1 });
        flakes(c.t); strip(2, u > A3 ? 3 : 2, c.t); },
      after: (u, c) => dots(u, c, 20.6, A3 - .1),
      big: NOTB([['Which way is LEFT?', 19.4, A3 - .1, 470, 62, 46, LC], ['LEFT!', A3, 27.4, 480, 80, 72, LC]]),
      says: NOTB([['toet', 'Almost there! This way!', 3.2, 6.4, 480, 332, 26], ['sheep', 'Baa! Wrong way!', 9.8, 12.0, 838, 150, 27], ['toet', 'Oops!', 12.2, 14.0, 742, 186, 28], ['toet', "Let's try again!", 16.8, 19.2, 480, 332, 26], ['toet', 'Over the bridge!', A3 + .5, G3 + .4, 480, 332, 26]]),
      sfx: [[.3, 'whirr', .12], [3.2, 'honk', .22], [W0, 'whirr', .16, .3], [9.8, 'baa', .4, .5], [12.0, 'boing', .22, .3], [B0, 'beep', .18, .3], [B0 + 1.1, 'beep', .18, .2], [B0 + 2.2, 'beep', .18, 0], [19.4, 'twinkle:E6', .22], [20.7, 'tick', .3], [21.6, 'tick', .3], [22.5, 'tick', .3], [A3, 'goleft', .5, -.5], [A3 + .1, 'chime:C6', .3], [G3, 'whirr', .16, -.3]] },
    // 5 – Kiki's house: the star hops onto the tree
    { d: 24, draw: (u, c) => {
        const lit = ease(clamp((u - FLY1 - .2) / 1)), k = clamp((u - FLY0) / (FLY1 - FLY0));
        drive({ segs: [[0, 150], [1.5, 150], [5, 0], [60, 0]], bx: 84, noLeaves: true, near: 'trees', skyP: .1, snow: 1, behind: (uu, cc) => kikiHouse(STOP2 - cc.dist, cc.t, lit),
          beforeTruck: (uu, cc) => { const wx = STOP2 - cc.dist; if (k <= 0) cargoStar(cc); kitten(520 + wx, GY - 2 - (u > 13 && u < 16 ? Math.abs(Math.sin(u * 6)) * 12 : 0), cc.t, 1.05, { mouth: cc.talk('kiki'), look: u > FLY0 && u < 14 ? 1 : -1, tail: u > 13 ? 8 : 2.4 }); },
          truck: uu => ({ happy: true, hop: uu > 13 && uu < 15.6 ? Math.abs(Math.sin((uu - 13) * 6)) * 7 : 0 }) })(u, c);
        if (k > 0) { const q = ease(k), a = [106, T.ROAD + 20 - 134]; star(lerp(a[0], TREETOP[0], q), lerp(a[1], TREETOP[1], q) - Math.sin(q * Math.PI) * 130, lerp(40, 30, q), c.t, { rot: q * Math.PI * 2, glow: k >= 1 ? 1 : .4 }); }
        if (k >= 1 && u < 17) C.sparkles(TREETOP[0], TREETOP[1] + 40, c.t, 10, 84, '#fff3bf'); flakes(c.t); },
      big: NOTB([['You found the way!', 19.6, 23.4, 480, 84, 60, LC]]),
      says: NOTB([['kiki', 'Toet! You found me!', 5.2, 7.8, 540, 340, 27], ['toet', 'A star for your tree!', 7.9, 10.6, 260, 262, 27], ['kiki', 'Wow! Thank you, Toet!', 13.4, 16.4, 540, 340, 27], ['toet', 'Left, right, left!', 16.8, 19.4, 260, 262, 27]]),
      sfx: [[.6, 'whirr', .15], [4.8, 'honk', .35], [5.2, 'meow', .3, .1], [FLY0, 'whoosh', .25], [FLY1, 'twinkle:C7', .4, .4], [FLY1 + .3, 'tada', .35, .3], [13.4, 'meow:1.2', .3, .1], [16.9, 'goleft', .3, -.4], [17.8, 'goright', .3, .4], [19.6, 'cheer', .28]] },
    // 6 – recap LEFT / RIGHT, then bye-bye
    { d: 26, draw: (u, c) => {
        drive({ segs: [[0, 0], [15, 0], [16.5, 160], [60, 160]], bx: uu => lerp(84, 1240, ease(clamp((uu - 15.2) / 3.2))), noLeaves: true, near: 'trees', skyP: .1, snow: 1, behind: (uu, cc) => { kikiHouse(-cc.dist, cc.t, 1); star(TREETOP[0] - cc.dist, TREETOP[1], 30, cc.t, { glow: 1 }); },
          beforeTruck: (uu, cc) => kitten(520 - cc.dist, GY - 2, cc.t, 1.05, { mouth: cc.talk('kiki'), look: uu > 15 ? 1 : -1, tail: 6 }), truck: () => ({ happy: true }) })(u, c); flakes(c.t);
        const k = clamp((u - .3) / .5) * clamp((11.4 - u) / .5); if (k <= 0) return;
        x.save(); x.globalAlpha = k; x.fillStyle = '#f4f9ff'; x.fillRect(0, 0, W, H);
        [[-1, 264, 1.0], [1, 696, 4.6]].forEach(([sd, cx, t0]) => { const q = clamp((u - t0) / .4); if (q <= 0) return; const on = u < t0 + 3.2, v = on ? Math.sin((u - t0) * 2.4) : 0;
          x.save(); x.globalAlpha = k * q; x.fillStyle = '#fff'; rr(cx - 184, 138, 368, 330, 28); x.fill(); stroke(4); x.save(); rr(cx - 182, 140, 364, 326, 26); x.clip(); x.fillStyle = '#8494a8'; x.fillRect(cx - 184, 396, 368, 46); x.fillStyle = '#fff'; for (let i = -5; i < 6; i++) x.fillRect(cx + i * 48 - ((sd * u * 40) % 48), 417, 24, 4);
          toetPiece(cx + sd * clamp((u - t0) / 3.2) * 50 - sd * 25, 432, c.t, { flip: sd < 0, moving: on, dist: u * 90 }); x.restore();
          arrowSign(cx + sd * v * 12, 222, sd, 1.75); x.restore(); });
        x.restore(); },
      big: NOTB([['Left and right!', .6, 11.2, W / 2, 78, 58, '#7048e8']]),
      says: NOTB([['kiki', 'Bye-bye, Toet!', 12.2, 14.6, 540, 340, 27], ['toet', 'Bye-bye, Kiki!', 13.0, 15.4, 220, 262, 27]]),
      sfx: [[1.0, 'goleft', .6, -.6], [4.6, 'goright', .6, .6], [8.6, 'twinkle:C7', .25], [12.2, 'meow', .3, .1], [13.2, 'honk', .35], [15.4, 'whirr', .18], [16.2, 'honk', .25, .4]] },
  ],
});
