// Daily B&W sensory #55 (THEMES #31): Calm New Year Sparkles – gentle New Year's Eve things, white on black, no flashing:
// a soft firework that rises slowly and opens like a dandelion of dots (slow fade, never a flash), a kitten holding a sparkler
// whose star-sparks turn gently, a puppy in a party hat whose party horn unrolls and rolls back up, a sleepy alarm clock whose
// hands creep towards twelve and whose bells give a tiny wiggle, a mouse floating up and down under three balloons, a party
// popper that lets white confetti flutter down very slowly, a panda twirling a ribbon in soft spirals, an owl in a party hat
// staying up late (big eyes, then a slow yawn), a smiling shooting star with a sparkly tail, and a penguin ringing a hand bell.
// Background: twinkling stars and a soft paper-chain garland along the top edge.
// Outro: the clock asleep at midnight under a crescent moon, the owl asleep on top. All figures are new drawings.
// Periodic in P = 240 s.
const C = require('../lib/common'), L = require('../lib/bwlong');
const { x } = C;
const { TAU, WH, BK, dot, ell, line, eye, smile, per } = L;
const P = L.P;
const cyc = (t, n) => (((t * n / P) % 1) + 1) % 1;
const wv = (t, n) => Math.sin(TAU * n * t / P);
const sm = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
const seg = (u, a, b) => Math.max(0, Math.min(1, (u - a) / (b - a)));
const fill = (col = WH) => { x.fillStyle = col; x.fill(); };
const outline = (lw = 5, col = BK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.stroke(); };
const disc = (cx, cy, r, lw = 5) => { dot(cx, cy, r); x.beginPath(); x.arc(cx, cy, r, 0, TAU); outline(lw); };
const path = (d, lw = 5, col = WH) => { x.beginPath(); d(); x.closePath(); fill(col); outline(lw, col === WH ? BK : WH); };
const box = (a, b, w, h, r = 6, lw = 5) => { C.rr(a, b, w, h, r); fill(); outline(lw); };
const rope = (x0, y0, x1, y1, w = 7) => { x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y1); line(w); x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y1); x.setLineDash([5, 6]); line(w * .35, BK); x.setLineDash([]); };
const sleepyEye = (cx, cy, r, lw = 5, col = BK) => { x.beginPath(); x.arc(cx, cy, r, .2, Math.PI - .2); line(lw, col); };
const cheek = (cx, cy, r = 7) => { x.save(); x.globalAlpha *= .45; dot(cx, cy, r, BK); x.restore(); };
const face = (cx, cy, s, t, ph = 0, sleepy = false) => {
  if (sleepy) { sleepyEye(cx - 13 * s, cy, 6 * s, 3.5 * s); sleepyEye(cx + 13 * s, cy, 6 * s, 3.5 * s); }
  else { eye(cx - 13 * s, cy, 6 * s, t, ph); eye(cx + 13 * s, cy, 6 * s, t, ph + .2); }
  smile(cx, cy + 8 * s, 8 * s, 3.5 * s); cheek(cx - 24 * s, cy + 9 * s, 5 * s); cheek(cx + 24 * s, cy + 9 * s, 5 * s);
};
const starP = (cx, cy, r, col = WH, rot = 0, q = .48) => { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + rot + i * Math.PI / 5, rr = i % 2 ? r * q : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); fill(col); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(22 + i * 6); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 22, py - k * 60); x.restore(); } };
function crescent(cx, cy, r) { x.beginPath(); x.arc(cx, cy, r, .6, TAU - .6 + .001); x.arc(cx + r * .48, cy - r * .22, r * .82, TAU - .9, .9, true); x.closePath(); }
const ground = (w, y = 112, lw = 5) => { x.beginPath(); x.moveTo(-w, y); x.quadraticCurveTo(0, y - 10, w, y); line(lw); };
const lerp = (a, b, k) => a + (b - a) * k;
const W = 960;
// little party hat (striped cone with a pompom) at (cx, cy) – tip up
function partyHat(cx, cy, s = 1, rot = 0) { x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(s, s);
  path(() => { x.moveTo(-24, 0); x.lineTo(0, -58); x.lineTo(24, 0); }, 4);
  for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(-24 + k * 6, -k * 14.5); x.lineTo(24 - k * 6, -k * 14.5 + 6); line(4, BK); }
  disc(0, -62, 8, 3); x.restore(); }

// 1. a soft firework: a dotted trail rises slowly, then opens into a dandelion of dots that fades gently (no flashing)
function firework(t) {
  const u = cyc(t, 20);
  if (u < .22) { const k = sm(u / .22), hy = lerp(120, -40, k);
    for (let i = 0; i < 6; i++) { const yy = hy + i * 18; x.save(); x.globalAlpha *= (1 - i / 6) * .9; dot(Math.sin(yy * .05) * 4, yy, 5 - i * .6); x.restore(); }
    dot(0, hy, 9);
  } else { const k = (u - .22) / .78, r = 30 + 86 * sm(Math.min(1, k * 1.8)), a = k < .65 ? 1 : 1 - sm((k - .65) / .35) * .8;
    x.save(); x.globalAlpha *= a;
    for (let i = 0; i < 16; i++) { const an = i / 16 * TAU + .1; x.beginPath(); x.moveTo(Math.cos(an) * r * .25, -40 + Math.sin(an) * r * .25); x.lineTo(Math.cos(an) * r * .85, -40 + Math.sin(an) * r * .85); line(3);
      starP(Math.cos(an) * r, -40 + Math.sin(an) * r + k * 16, 9); }
    for (let i = 0; i < 8; i++) { const an = i / 8 * TAU + .3; dot(Math.cos(an) * r * .55, -40 + Math.sin(an) * r * .55 + k * 8, 4); }
    disc(0, -40, 16, 3); face(0, -42, .45, t, .2);
    x.restore(); }
  ground(150, 140);
}
// 2. a kitten holding a sparkler; its star-sparks turn slowly
function sparkler(t) {
  ground(130, 140);
  // body
  x.beginPath(); x.ellipse(-20, 80, 46, 54, 0, 0, TAU); fill(); outline(5);
  x.beginPath(); x.moveTo(20, 120); x.quadraticCurveTo(70, 120, 66, 80); line(9, BK); x.beginPath(); x.moveTo(20, 120); x.quadraticCurveTo(70, 120, 66, 80); line(5);
  // head
  x.save(); x.translate(-20, 0);
  [-1, 1].forEach(d => path(() => { x.moveTo(d * 12, -30); x.lineTo(d * 34, -58); x.lineTo(d * 40, -14); }, 4));
  disc(0, -4, 40, 5); eye(-14, -10, 6, t, 1.3); eye(14, -10, 6, t, 1.5); path(() => { x.moveTo(-5, 2); x.lineTo(5, 2); x.lineTo(0, 8); }, 2, BK);
  smile(-5, 8, 5, 2.5); smile(5, 8, 5, 2.5); cheek(-26, 6, 5); cheek(26, 6, 5);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 20, 4); x.lineTo(d * 48, 0); line(2, BK); x.beginPath(); x.moveTo(d * 20, 10); x.lineTo(d * 48, 12); line(2, BK); });
  x.restore();
  // paw + sparkler stick
  const sw = wv(t, 30) * .12;
  x.save(); x.translate(20, 60); x.rotate(.45 + sw);
  x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -120); line(5);
  disc(0, 0, 14, 4);
  x.translate(0, -120);
  for (let i = 0; i < 10; i++) { const an = i / 10 * TAU + t * .5, rr = 26 + (i % 2) * 18 + Math.sin(t * 2 + i) * 4; x.beginPath(); x.moveTo(Math.cos(an) * 8, Math.sin(an) * 8); x.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); line(2.5);
    starP(Math.cos(an) * (rr + 7), Math.sin(an) * (rr + 7), 6, WH, t * .3); }
  dot(0, 0, 8);
  x.restore();
}
// 3. a puppy in a party hat; its party horn unrolls and rolls back up
function partyhorn(t) {
  const u = cyc(t, 20), k = sm(seg(u, .2, .4)) - sm(seg(u, .6, .8));
  ground(150, 140);
  x.beginPath(); x.ellipse(-30, 86, 56, 50, 0, 0, TAU); fill(); outline(5);
  x.save(); x.translate(-40, 0);
  [-1, 1].forEach(d => { x.save(); x.translate(d * 36, -22); x.rotate(d * .2 + wv(t, 30) * .05 * d); x.beginPath(); x.ellipse(0, 22, 14, 30, 0, 0, TAU); fill(BK); outline(4, WH); x.restore(); });
  disc(0, 0, 40, 5); ell(0, 18, 20, 15, WH); x.beginPath(); x.ellipse(0, 18, 20, 15, 0, 0, TAU); outline(3.5);
  eye(-14, -8, 6, t, 2.1); eye(14, -8, 6, t, 2.3); ell(0, 12, 7, 5, BK); cheek(-26, 8, 5); cheek(26, 8, 5);
  partyHat(4, -34, .9, .15);
  x.restore();
  // horn: a mouthpiece + a curled paper tube that unrolls to the right
  x.save(); x.translate(-12, 22);
  box(-4, -6, 30, 12, 4, 3.5);
  const len = 30 + 130 * k;
  x.beginPath(); x.moveTo(26, 0); x.lineTo(26 + len, 0); line(16); x.beginPath(); x.moveTo(26, 0); x.lineTo(26 + len, 0); x.setLineDash([8, 10]); line(5, BK); x.setLineDash([]);
  const cr = 16 * (1 - k) + 6; x.beginPath(); x.arc(26 + len, -cr + 8, cr, Math.PI / 2, Math.PI / 2 + TAU * .9 * (1 - k * .7)); line(8);
  x.restore();
  if (k > .5) for (let i = 0; i < 3; i++) { const q = cyc(t + i * 2, 120); x.save(); x.globalAlpha *= Math.sin(Math.PI * q) * (k - .5) * 2; const nx = 150 + q * 30, ny = -10 - q * 70 - i * 14; dot(nx, ny, 6); x.beginPath(); x.moveTo(nx + 5, ny); x.lineTo(nx + 5, ny - 22); x.lineTo(nx + 14, ny - 17); line(3); x.restore(); }
}
// 4. a sleepy alarm clock; its hands creep towards twelve, then the bells give a tiny wiggle
function clock(t, end = false) {
  const u = end ? 1 : cyc(t, 20), mn = end ? 0 : (1 - sm(Math.min(1, u / .6))) * 1.4, wig = end ? 0 : sm(seg(u, .6, .66)) - sm(seg(u, .8, .9));
  if (!end) ground(140, 140);
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(d * 50, 90); x.lineTo(d * 70, 130); line(10); });
  [-1, 1].forEach(d => { x.save(); x.translate(d * 66, -86); x.rotate(d * .5 + Math.sin(t * 22) * .12 * wig); x.beginPath(); x.arc(0, 0, 30, Math.PI, 0); x.closePath(); fill(); outline(5); dot(0, 2, 5); x.restore(); });
  x.beginPath(); x.moveTo(-40, -104); x.quadraticCurveTo(0, -130, 40, -104); line(8);
  disc(0, 10, 104, 6); x.beginPath(); x.arc(0, 10, 88, 0, TAU); line(4, BK);
  for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; const r0 = i % 3 ? 80 : 74; x.beginPath(); x.moveTo(Math.cos(an) * r0, 10 + Math.sin(an) * r0); x.lineTo(Math.cos(an) * 86, 10 + Math.sin(an) * 86); line(i % 3 ? 3 : 6, BK); }
  // hands (minute creeps up to 12, hour stays near 12)
  x.save(); x.translate(0, 10); x.rotate(-mn); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -70); line(7, BK); x.restore();
  x.save(); x.translate(0, 10); x.rotate(-mn / 12 - .05); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -46); line(9, BK); x.restore();
  dot(0, 10, 9, BK);
  // sleepy face low on the dial
  sleepyEye(-30, 44, 9, 4); sleepyEye(30, 44, 9, 4); smile(0, 56, 10, 4); cheek(-48, 58, 7); cheek(48, 58, 7);
  if (end || u < .55) zzz(t, 90, -90, 2);
}
// 5. a mouse floating up and down under three balloons
function balloons(t) {
  const fy = wv(t, 20) * 24;
  x.save(); x.translate(0, fy);
  [[-50, -120, -.2], [0, -140, 0], [50, -118, .2]].forEach(([bx, by, r], i) => { x.save(); x.translate(bx, by); x.rotate(r + wv(t + i * 9, 30) * .06);
    x.beginPath(); x.ellipse(0, 0, 36, 44, 0, 0, TAU); fill(); outline(5); path(() => { x.moveTo(-6, 44); x.lineTo(6, 44); x.lineTo(0, 52); }, 3);
    if (i === 1) { for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(-30, -16 + k * 16); x.quadraticCurveTo(0, -8 + k * 16, 30, -16 + k * 16); line(4, BK); } }
    else if (i === 0) { [[-12, -14], [10, -4], [-6, 14], [14, 20]].forEach(([a, b]) => dot(a, b, 5, BK)); }
    else { starP(0, 0, 18, BK); }
    x.beginPath(); x.ellipse(-14, -20, 6, 10, -.5, 0, TAU); x.save(); x.globalAlpha *= .5; fill(BK); x.restore();
    x.restore(); });
  [[-50, -66], [0, -86], [50, -64]].forEach(([bx, by]) => { x.beginPath(); x.moveTo(bx, by); x.quadraticCurveTo(bx * .3, -30, 0, -8); line(2.5); });
  // mouse holding the strings
  x.beginPath(); x.moveTo(0, 110); x.quadraticCurveTo(40, 140, 20, 160); line(4);
  x.beginPath(); x.ellipse(0, 86, 30, 34, 0, 0, TAU); fill(); outline(5); ell(0, 92, 14, 18, BK);
  [-1, 1].forEach(d => { disc(d * 24, 22, 16, 4); dot(d * 24, 22, 8, BK); });
  disc(0, 42, 26, 5); eye(-9, 38, 5, t, 3.1); eye(9, 38, 5, t, 3.3); dot(0, 48, 4, BK); smile(0, 52, 5, 2.5);
  [-1, 1].forEach(d => { const arm = () => { x.beginPath(); x.moveTo(d * 24, 76); x.lineTo(d * 36, 30); x.lineTo(d * 6, -8); }; arm(); line(8, BK); arm(); line(4); }); dot(0, -8, 6);
  x.restore();
}
// 6. a party popper lets white confetti flutter down very slowly
function popper(t) {
  ground(150, 140);
  x.save(); x.translate(-40, 110); x.rotate(-.5);
  path(() => { x.moveTo(-20, 30); x.lineTo(20, 30); x.lineTo(34, -70); x.lineTo(-34, -70); }, 5);
  for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(-20 - k * 3.5, 30 - k * 25); x.lineTo(20 + k * 3.5, 30 - k * 25 - 10); line(4, BK); }
  x.beginPath(); x.moveTo(0, 30); x.lineTo(0, 54); line(4); disc(0, 58, 6, 3);
  x.restore();
  // confetti: little squares, circles and squiggles that drift down from a soft burst
  for (let i = 0; i < 18; i++) { const q = cyc(t + i * 240 / 18 / 3, 20), a0 = -1.9 + (i % 6) * .3;
    const px = -10 + Math.cos(a0) * 60 * sm(Math.min(1, q * 3)) + (i % 5 - 2) * 26 + Math.sin(q * 8 + i) * 12, py = -60 - Math.sin(-a0) * 70 * sm(Math.min(1, q * 3)) + q * 160 - 40;
    x.save(); x.globalAlpha *= Math.sin(Math.PI * q); x.translate(px, py); x.rotate(q * 6 + i);
    if (i % 3 === 0) { x.fillStyle = WH; x.fillRect(-6, -6, 12, 12); } else if (i % 3 === 1) dot(0, 0, 6); else { x.beginPath(); x.moveTo(-10, 0); x.quadraticCurveTo(-5, -8, 0, 0); x.quadraticCurveTo(5, 8, 10, 0); line(3); }
    x.restore(); }
}
// 7. a panda twirling a ribbon in soft spirals
function ribbon(t) {
  ground(150, 140);
  x.save(); x.translate(-30, 0);
  [-1, 1].forEach(d => ell(d * 30, 128, 22, 14, BK)); x.beginPath(); x.ellipse(0, 80, 54, 60, 0, 0, TAU); fill(); outline(5); ell(-44, 70, 14, 26, BK, .3);
  [-1, 1].forEach(d => { dot(d * 32, -34, 15, BK); });
  disc(0, 0, 44, 5);
  [-1, 1].forEach(d => { ell(d * 16, -4, 12, 15, BK, d * .5); eye(d * 16, -4, 5, t, 4.4 + d * .1); });
  ell(0, 12, 7, 5, BK); smile(0, 18, 7, 3); cheek(-30, 14, 5); cheek(30, 14, 5);
  x.restore();
  // arm + stick + ribbon spiral
  const an = -1.0 + wv(t, 40) * .3;
  x.save(); x.translate(10, 50); x.rotate(an);
  x.beginPath(); x.moveTo(0, 0); x.lineTo(46, 0); line(16, BK); x.beginPath(); x.moveTo(46, 0); x.lineTo(110, 0); line(4);
  x.restore();
  const tx = 10 + Math.cos(an) * 110, ty = 50 + Math.sin(an) * 110;
  x.beginPath();
  for (let i = 0; i <= 60; i++) { const k = i / 60, a = k * TAU * 2.2 + t * .8, r = 14 + k * 40; x.lineTo(tx + 30 + k * 90 + Math.cos(a) * r, ty + 40 + k * 40 + Math.sin(a) * r); }
  line(10); x.beginPath();
  for (let i = 0; i <= 60; i++) { const k = i / 60, a = k * TAU * 2.2 + t * .8, r = 14 + k * 40; x.lineTo(tx + 30 + k * 90 + Math.cos(a) * r, ty + 40 + k * 40 + Math.sin(a) * r); }
  line(3, BK);
  x.beginPath(); x.moveTo(tx, ty); x.lineTo(tx + 30 + Math.cos(t * .8) * 14, ty + 40 + Math.sin(t * .8) * 14); line(4);
}
// 8. an owl in a party hat staying up late: big round eyes, then a slow yawn
function owl(t, sleepy = false) {
  const u = cyc(t, 20), yawn = sleepy ? 0 : sm(seg(u, .55, .65)) - sm(seg(u, .78, .88));
  if (!sleepy) { x.beginPath(); x.moveTo(-150, 110); x.quadraticCurveTo(0, 96, 150, 112); line(14); x.beginPath(); x.moveTo(-150, 110); x.quadraticCurveTo(0, 96, 150, 112); line(4, BK); }
  x.beginPath(); x.ellipse(0, 20, 70, 90, 0, 0, TAU); fill(); outline(5);
  for (let r = 0; r < 3; r++) for (let c = -2; c <= 2; c++) { if (Math.abs(c) + r > 3) continue; x.beginPath(); x.arc(c * 18, 40 + r * 18, 8, .2, Math.PI - .2); line(3, BK); }
  [-1, 1].forEach(d => { path(() => { x.moveTo(d * 36, -56); x.lineTo(d * 56, -88); x.lineTo(d * 64, -40); }, 4); });
  [-1, 1].forEach(d => { x.beginPath(); x.ellipse(d * 62, 30, 16, 50, d * -.2, 0, TAU); fill(); outline(4); });
  [-1, 1].forEach(d => { disc(d * 26, -24, 24, 4); if (sleepy || yawn > .5) sleepyEye(d * 26, -24, 12, 5); else { dot(d * 26, -24, 14, BK); dot(d * 26 - 4, -28, 5, WH); } });
  if (yawn > .05) ell(0, 6, 10, 4 + yawn * 12, BK); else path(() => { x.moveTo(-8, -2); x.lineTo(8, -2); x.lineTo(0, 10); }, 3, BK);
  [-1, 1].forEach(d => { for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(d * 20 + k * 8, 104); x.lineTo(d * 20 + k * 10, 116); line(4); } });
  if (!sleepy) partyHat(14, -64, .9, .25);
}
// 9. a smiling shooting star with a sparkly tail
function shootingstar(t) {
  for (let i = 0; i < 12; i++) { const k = i / 12, px = -40 - i * 16, py = 10 + i * 8 + Math.sin(t * 2 + i) * 4; x.save(); x.globalAlpha *= 1 - k * .8;
    if (i % 3 === 2) starP(px, py, 9 - k * 4, WH, t * .5 + i); else dot(px, py, 6 - k * 3); x.restore(); }
  x.beginPath(); x.moveTo(-30, -10); x.quadraticCurveTo(-120, 30, -210, 100); line(4);
  starP(0, 0, 70, WH, wv(t, 20) * .15); x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + wv(t, 20) * .15 + i * Math.PI / 5, rr = i % 2 ? 70 * .48 : 70; x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } x.closePath(); outline(5);
  face(0, 6, .9, t, 5.1);
}
// 10. a penguin ringing a little hand bell
function bell(t) {
  const u = cyc(t, 40), ring = Math.sin(u * TAU * 3) * (u < .5 ? 1 : 0);
  ground(130, 140);
  x.beginPath(); x.ellipse(-20, 40, 60, 90, 0, 0, TAU); fill(BK); outline(5, WH);
  x.beginPath(); x.ellipse(-20, 56, 42, 70, 0, 0, TAU); fill();
  disc(-20, -50, 40, 0); dot(-20, -50, 40, BK); x.beginPath(); x.arc(-20, -50, 40, 0, TAU); outline(5, WH);
  [-1, 1].forEach(d => { disc(-20 + d * 15, -54, 11, 0); eye(-20 + d * 15, -54, 5.5, t, 7.1 + d * .1); });
  path(() => { x.moveTo(-30, -40); x.lineTo(-10, -40); x.lineTo(-20, -26); }, 3, WH);
  cheek(-46, -36, 5); [-1, 1].forEach(d => ell(-20 + d * 22, 128, 16, 7, WH));
  // flipper + bell
  x.save(); x.translate(26, 0); x.rotate(-.6 + ring * .35);
  x.beginPath(); x.ellipse(20, 0, 34, 12, 0, 0, TAU); fill(BK); outline(4, WH);
  x.translate(60, 0); x.rotate(.6);
  box(-6, -44, 12, 30, 5, 3); path(() => { x.moveTo(-14, -16); x.quadraticCurveTo(-18, 20, -36, 30); x.lineTo(36, 30); x.quadraticCurveTo(18, 20, 14, -16); }, 5); dot(0, 34, 8);
  x.restore();
  if (u < .5) for (let i = 0; i < 2; i++) { const q = cyc(t + i * 3, 120); x.save(); x.globalAlpha *= Math.sin(Math.PI * q); x.beginPath(); x.arc(110, -30, 20 + q * 50, -.8, .8); line(3); x.restore(); }
}

// background: twinkling stars + a soft paper-chain garland along the top edge
const TDY = +(process.env.THUMBDY || 0);
function bg(t) {
  [[70, 140], [150, 230], [56, 340], [900, 140], [820, 220], [910, 340], [250, 110], [710, 110]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 23, 14 + i % 3 * 2); x.save(); x.globalAlpha *= k; starP(a, b, 6 + k * 5); x.restore(); });
  if (TDY) return;
  x.save(); x.globalAlpha *= .5;
  for (let i = 0; i < 26; i++) { const px = 20 + i * 36, py = 26 + Math.sin(i * .45) * 4 + per(t + i * 5, 8) * 2; x.beginPath(); x.ellipse(px, py, 16, 9, i % 2 ? .3 : -.3, 0, TAU); line(3); }
  x.restore();
}
// outro: the clock asleep at midnight under a crescent moon, the owl asleep on top
function sleepyEnd(t) {
  crescent(220, -170, 36); fill(); sleepyEye(202, -170, 5, 3);
  [[-260, -150], [-200, -196], [300, -110], [340, -30]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; starP(a, b, 8 + k * 5); x.restore(); });
  x.save(); x.translate(0, 70); x.scale(.8, .8); clock(t, true); x.restore();
  x.save(); x.translate(0, -88); x.scale(.42, .42); owl(t, true); x.restore();
  zzz(t, 120, -60, 3);
}
const up = f => t => { x.translate(0, -6 + TDY); f(t); };
L.scene({
  seed: 5555,
  figs: [[up(firework), .8, 'sway'], [up(sparkler), .8, 'sway'], [up(partyhorn), .8, 'sway'], [up(t => clock(t)), .8, 'sway'], [up(balloons), .78, 'sway'],
         [up(popper), .8, 'sway'], [up(ribbon), .8, 'sway'], [up(t => owl(t)), .82, 'sway'], [up(shootingstar), .8, 'sway'], [up(bell), .8, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.45,
});
