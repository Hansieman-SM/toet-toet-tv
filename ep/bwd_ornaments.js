// Daily B&W sensory #46 (THEMES #47): Christmas Ornaments – little ornaments from the tree with gentle faces, white on black, each
// hanging from a ribbon: a wooden rocking horse, a nutcracker whose mouth opens and closes, a glass bird with a feather tail, a straw
// star that slowly turns, a walnut-shell cradle with a tiny sleeping mouse, a knitted mini jumper on a hanger, a gnome with a long beard
// and a hat over its eyes, a cuckoo clock whose bird peeks out, an orange slice with cinnamon sticks, a glass drop with a snowy village
// inside. Background: fir twigs in the corners and draped beads. Outro: the gnome and the glass bird asleep under a crescent moon.
// All figures are new drawings for this video (own design). Everything periodic in P = 240 s.
const C = require('../lib/common'), L = require('../lib/bwlong');
const { x } = C;
const { per, TAU, WH, BK, dot, ell, line, eye, smile, hash } = L;
const P = L.P;

const cyc = (t, n) => (((t * n / P) % 1) + 1) % 1;
const wv = (t, n) => Math.sin(TAU * n * t / P);        // periodic wave, n whole cycles per loop
const fill = (col = WH) => { x.fillStyle = col; x.fill(); };
const outline = (lw = 5, col = BK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.stroke(); };
const oval = (cx, cy, rx, ry, rot = 0, lw = 5) => { ell(cx, cy, rx, ry, WH, rot); x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, TAU); outline(lw); };
const disc = (cx, cy, r, lw = 5) => { dot(cx, cy, r); x.beginPath(); x.arc(cx, cy, r, 0, TAU); outline(lw); };
const shape = (pts, lw = 5) => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); fill(); outline(lw); };
const sleepyEye = (cx, cy, r, lw = 5, col = BK) => { x.beginPath(); x.arc(cx, cy, r, .2, Math.PI - .2); line(lw, col); };
const cheek = (cx, cy, r = 7) => { x.save(); x.globalAlpha *= .45; dot(cx, cy, r, BK); x.restore(); };
const face = (cx, cy, s, t, ph = 0) => { eye(cx - 13 * s, cy, 6 * s, t, ph); eye(cx + 13 * s, cy, 6 * s, t, ph + .2); smile(cx, cy + 8 * s, 8 * s, 3.5 * s); cheek(cx - 24 * s, cy + 9 * s, 5 * s); cheek(cx + 24 * s, cy + 9 * s, 5 * s); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(22 + i * 6); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 22, py - k * 60); x.restore(); } };
function sparkle(cx, cy, r, col = WH) {
  x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r);
  x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); fill(col);
}
function crescent(cx, cy, r) { x.beginPath(); x.arc(cx, cy, r, .6, TAU - .6 + .001); x.arc(cx + r * .48, cy - r * .22, r * .82, TAU - .9, .9, true); x.closePath(); }

const path = (d, lw = 5) => { x.beginPath(); d(); x.closePath(); fill(); outline(lw); };
const ring = (cx, cy, r, lw, col = WH) => { x.beginPath(); x.arc(cx, cy, r, 0, TAU); line(lw, col); };
const starP = (cx, cy, r, col = WH, rot = 0, q = .48) => { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + rot + i * Math.PI / 5, rr = i % 2 ? r * q : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); fill(col); };
const heartP = (cx, cy, s, col = WH) => { x.beginPath(); x.moveTo(cx, cy + s); x.bezierCurveTo(cx - s * 1.9, cy - s * .2, cx - s * .9, cy - s * 1.4, cx, cy - s * .45); x.bezierCurveTo(cx + s * .9, cy - s * 1.4, cx + s * 1.9, cy - s * .2, cx, cy + s); x.closePath(); fill(col); };
const box = (a, b, w, h, r = 6, lw = 5) => { C.rr(a, b, w, h, r); fill(); outline(lw); };
const ho = wv;


const TDY = +(process.env.THUMBDY || 0);   // thumbnail only: figure lower (below the title), no twigs / string behind the title
const K = v => Math.max(0, Math.min(1, v));
const zface = (cx, cy, s) => { sleepyEye(cx - 13 * s, cy, 6.5 * s, 3.6 * s); sleepyEye(cx + 13 * s, cy, 6.5 * s, 3.6 * s); smile(cx, cy + 8 * s, 6 * s, 3.2 * s); };
// the ribbon every ornament hangs from: string + bow; the whole ornament swings around the top
function hang(t, n, amp, fn, top = -150) { x.save(); x.translate(0, -250); x.rotate(wv(t, n) * amp); x.translate(0, 250);
  x.beginPath(); x.moveTo(0, TDY ? top : -420); x.lineTo(0, top); line(4); fn();
  [-1, 1].forEach(d => path(() => { x.moveTo(0, top); x.quadraticCurveTo(d * 16, top - 22, d * 30, top - 12); x.quadraticCurveTo(d * 32, top + 10, 0, top); }, 3)); dot(0, top, 6); x.restore(); }

// 1. wooden rocking horse
function horse(t) { hang(t, 20, .03, () => { x.save(); x.beginPath(); x.moveTo(0, -120); x.lineTo(-30, -6); x.moveTo(0, -120); x.lineTo(62, -6); line(4); x.translate(0, 110); x.rotate(wv(t, 40) * .1); x.translate(0, -110);
  x.beginPath(); x.moveTo(-128, 92); x.quadraticCurveTo(0, 158, 128, 92); line(17); x.beginPath(); x.moveTo(-112, 102); x.quadraticCurveTo(0, 150, 112, 102); line(4, BK);
  [[-66, -78], [-34, -30], [40, 36], [66, 82]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a, 40); x.lineTo(b, 112); line(26); x.beginPath(); x.moveTo(b - 12, 100); x.lineTo(b + 12, 100); line(5, BK); });
  path(() => { x.moveTo(94, -8); x.bezierCurveTo(140, -18, 150, 30, 130, 76 + wv(t, 60) * 6); x.bezierCurveTo(124, 46, 112, 30, 88, 24); });
  path(() => { x.moveTo(-92, 44); x.quadraticCurveTo(-98, 0, -70, -18); x.lineTo(70, -18); x.quadraticCurveTo(104, -10, 98, 34); x.quadraticCurveTo(90, 66, 0, 62); x.quadraticCurveTo(-76, 66, -92, 44); });
  path(() => { x.moveTo(-34, -20); x.lineTo(38, -20); x.lineTo(44, 34); x.lineTo(-38, 34); }, 5); for (let k = 0; k < 5; k++) { x.beginPath(); x.moveTo(-30 + k * 16, -14); x.lineTo(-32 + k * 17, 28); line(6, BK); }
  path(() => { x.moveTo(-60, -8); x.quadraticCurveTo(-58, -78, -82, -118); x.quadraticCurveTo(-104, -132, -128, -108); x.lineTo(-174, -62); x.quadraticCurveTo(-178, -40, -154, -36); x.quadraticCurveTo(-128, -40, -116, -54); x.quadraticCurveTo(-112, -8, -92, 30); });
  for (let k = 0; k < 5; k++) disc(-76 + k * 7, -112 + k * 22, 13, 4); path(() => { x.moveTo(-100, -116); x.lineTo(-96, -146); x.lineTo(-78, -116); }, 4);
  eye(-118, -84, 8, t, .5); dot(-160, -54, 4, BK); x.beginPath(); x.arc(-146, -54, 12, .5, 1.8); line(4, BK); cheek(-110, -62, 7); x.beginPath(); x.moveTo(-136, -102); x.lineTo(-128, -46); line(4, BK); heartP(-70, 12, 10, BK); x.restore(); }, -120); }
// 2. nutcracker: the mouth opens and closes slowly
function nutcracker(t) { const m = (.5 - .5 * Math.cos(TAU * cyc(t, 30))) * 17; hang(t, 16, .04, () => {
  [-1, 1].forEach(d => { box(d * 22 - 15, 92, 30, 44, 5); path(() => { x.moveTo(d * 8, 132); x.lineTo(d * 48, 132); x.lineTo(d * 48, 148); x.lineTo(d * 8, 148); }, 4); x.save(); x.translate(d * 52, 12); x.rotate(-d * (.14 + wv(t + d * 6, 30) * .1)); box(-12, 0, 24, 74, 10); disc(0, 82, 12, 4); x.restore(); disc(d * 52, 12, 18, 4); for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(d * 52, 12); x.lineTo(d * 52 + (k - 1.5) * 9, 28); line(3, BK); } });
  box(-44, 4, 88, 94, 10); [0, 1, 2].forEach(k => { x.beginPath(); x.moveTo(-34, 24 + k * 22); x.quadraticCurveTo(0, 34 + k * 22, 34, 24 + k * 22); line(4, BK); dot(0, 29 + k * 22, 6, BK); }); x.fillStyle = BK; x.fillRect(-44, 82, 88, 10); 
  box(-40, -74, 80, 80, 16); box(-13, -18, 26, 20 + m, 5, 4); x.fillStyle = BK; x.fillRect(-11, -20, 22, 3 + m); x.fillStyle = WH; x.fillRect(-9, -20, 18, 5); path(() => { x.moveTo(-14, 2 + m); x.lineTo(14, 2 + m); x.lineTo(0, 34 + m); }, 4);
  eye(-18, -48, 8, t, 1.2); eye(18, -48, 8, t, 1.4); dot(0, -36, 5, BK); [-1, 1].forEach(d => { x.beginPath(); x.moveTo(0, -27); x.quadraticCurveTo(d * 16, -36, d * 30, -22); line(6, BK); }); cheek(-27, -34, 5); cheek(27, -34, 5);
  path(() => { x.moveTo(-42, -70); x.lineTo(-48, -142); x.lineTo(48, -142); x.lineTo(42, -70); }); x.fillStyle = BK; x.fillRect(-43, -86, 86, 8); starP(0, -112, 18, BK); box(-50, -76, 100, 11, 5, 4); }, -146); }
// 3. glass bird with a long feather tail, gently bobbing
function bird(t, sleepy = false) { const g = () => { [-.28, -.1, .08, .26].forEach((a, i) => { x.save(); x.translate(66, 18); x.rotate(a + wv(t + i * 3, 24) * .05); path(() => { x.moveTo(0, -8); x.quadraticCurveTo(60, -22, 122, 0); x.quadraticCurveTo(60, 20, 0, 8); }, 4); x.beginPath(); x.moveTo(8, 0); x.lineTo(108, 0); line(4, BK); for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(36 + k * 18, -9); x.lineTo(46 + k * 18, 0); x.lineTo(36 + k * 18, 9); line(3, BK); } x.restore(); });
  path(() => { x.moveTo(-86, -44); x.bezierCurveTo(-96, -108, 4, -108, 8, -46); x.bezierCurveTo(24, -16, 70, -8, 92, 16); x.bezierCurveTo(60, 96, -60, 104, -84, 28); x.bezierCurveTo(-92, 6, -90, -20, -86, -44); });
  path(() => { x.moveTo(-86, -52); x.lineTo(-122, -40); x.lineTo(-86, -28); }, 4); if (sleepy) sleepyEye(-48, -54, 10, 5); else eye(-48, -54, 10, t, 2); cheek(-60, -30, 8);
  for (let k = 0; k < 3; k++) { x.beginPath(); x.arc(-30, 26, 26 + k * 17, .1, 1.9); line(5, BK); } x.save(); x.translate(16, 12); x.rotate(sleepy ? 0 : wv(t, 48) * .14); path(() => { x.moveTo(-26, -14); x.quadraticCurveTo(30, -26, 62, 14); x.quadraticCurveTo(10, 44, -26, -14); }, 5); [0, 1, 2].forEach(k => dot(4 + k * 15, 4 + k * 4, 4, BK)); x.restore();
  x.beginPath(); x.arc(-38, -48, 34, 3.6, 4.6); line(4, BK); if (!sleepy) sparkle(-70, 10, 12, BK); };
  if (sleepy) { g(); return; } hang(t, 20, .05, () => { x.save(); x.translate(0, wv(t, 40) * 4); g(); disc(-38, -100, 11, 4); x.restore(); x.beginPath(); x.moveTo(-38, -104); x.lineTo(0, -150); line(4); }, -150); }
// 4. straw star that slowly turns and sparkles
function straw(t) { hang(t, 14, .04, () => { x.beginPath(); x.moveTo(0, -152); x.lineTo(0, 0); line(4); x.save(); x.rotate(wv(t, 10) * .35); for (let k = 0; k < 8; k++) { x.save(); x.rotate(k * Math.PI / 4); const R = k % 2 ? 106 : 130; [-.16, 0, .16].forEach(a => { x.save(); x.rotate(a); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -R + Math.abs(a) * 60); line(9); x.beginPath(); x.moveTo(0, -56); x.lineTo(0, -R + 4 + Math.abs(a) * 60); line(1.6, BK); x.restore(); }); x.beginPath(); x.moveTo(-15, -86); x.lineTo(15, -86); line(9, BK); x.beginPath(); x.moveTo(-14, -86); x.lineTo(14, -86); line(4); x.restore(); }
  x.restore(); disc(0, 0, 52); x.beginPath(); for (let k = 0; k < 24; k++) { const a = k * TAU / 24; x.moveTo(Math.cos(a) * 43, Math.sin(a) * 43); x.lineTo(Math.cos(a) * 50, Math.sin(a) * 50); } line(4, BK); face(0, -6, 1.25, t, 2.6); }, -152); }
// 5. walnut-shell cradle with a tiny sleeping mouse
function walnut(t) { hang(t, 24, .07, () => { const br = 1 + wv(t, 60) * .03;
  x.beginPath(); x.moveTo(0, -120); x.lineTo(-104, 20); x.moveTo(0, -120); x.lineTo(104, 20); line(5); 
  x.save(); x.translate(0, 24); x.scale(1, br); path(() => { x.moveTo(-96, 22); x.bezierCurveTo(-90, -40, 60, -54, 94, 22); }); for (let k = 0; k < 4; k++) heartP(-6 + k * 26, -10 + Math.abs(k - 1.2) * 5, 9, BK); x.restore();
  [[-82, -38], [-30, -48]].forEach(([a, b]) => { disc(a, b, 21); dot(a, b, 11, BK); }); oval(-54, -8, 42, 35); sleepyEye(-70, -8, 7, 4); sleepyEye(-40, -8, 7, 4); dot(-56, 6, 5, BK); smile(-56, 8, 7, 3.5); cheek(-80, 6, 5); cheek(-30, 6, 5);
  path(() => { x.moveTo(-116, 20); x.lineTo(116, 20); x.bezierCurveTo(116, 130, -116, 130, -116, 20); }); box(-122, 12, 244, 16, 8, 4);
  [[-80, 52, -70, 74], [-46, 46, -50, 96], [-10, 46, -8, 104], [28, 46, 34, 98], [66, 48, 62, 84]].forEach(([a, b, c, d], i) => { x.beginPath(); x.moveTo(a, b); x.bezierCurveTo(a + 14, b + 14, c - 16, d - 16, c, d); line(5, BK); });
  zzz(t, 72, -50, 2); }, -122); }
// 6. knitted mini jumper on a hanger
function jumper(t) { hang(t, 18, .06, () => { x.beginPath(); x.arc(0, -122, 13, Math.PI, .6 + Math.PI * .5); line(6); x.beginPath(); x.moveTo(0, -108); x.lineTo(-62, -74); x.moveTo(0, -108); x.lineTo(62, -74); line(7);
  [-1, 1].forEach(d => { x.save(); x.translate(d * 66, -62); x.rotate(-d * (.42 + wv(t + d * 5, 30) * .07)); box(-26, -8, 52, 138, 18); [44, 62, 80].forEach(y => { x.beginPath(); for (let k = 0; k <= 4; k++) x.lineTo(-22 + k * 11, y + (k % 2 ? -7 : 5)); line(4, BK); }); box(-28, 108, 56, 26, 8, 4); for (let k = -2; k <= 2; k++) { x.beginPath(); x.moveTo(k * 10, 113); x.lineTo(k * 10, 129); line(3.5, BK); } x.restore(); });
  path(() => { x.moveTo(-34, -84); x.quadraticCurveTo(0, -62, 34, -84); x.lineTo(80, -62); x.lineTo(74, 106); x.lineTo(-74, 106); x.lineTo(-80, -62); }); x.beginPath(); x.moveTo(-34, -80); x.quadraticCurveTo(0, -56, 34, -80); line(6, BK);
  [-48, -28].forEach((y, r) => { x.beginPath(); for (let k = 0; k <= 12; k++) x.lineTo(-70 + k * 11.6, y + (k % 2 ? -7 : 6)); line(5, BK); }); face(0, 14, 1.7, t, 3.4);
  for (let k = -2; k <= 2; k++) starP(k * 28, 62, 10, BK); box(-80, 84, 160, 30, 9); for (let k = -6; k <= 6; k++) { x.beginPath(); x.moveTo(k * 11.5, 90); x.lineTo(k * 11.5, 108); line(4, BK); } }, -138); }
// 7. gnome with a long beard, hat over its eyes
function gnome(t, sleepy = false) { const g = () => { [-1, 1].forEach(d => { oval(d * 34, 132, 34, 17, 0); disc(d * 70, 70 + wv(t + d * 6, 30) * 5, 18); });
  path(() => { x.moveTo(-66, 126); x.quadraticCurveTo(-78, 20, -40, -20); x.lineTo(40, -20); x.quadraticCurveTo(78, 20, 66, 126); }); for (let k = 0; k < 5; k++) { dot(-56 + (k % 2) * 4, 30 + k * 20, 4.5, BK); dot(56 - (k % 2) * 4, 30 + k * 20, 4.5, BK); }
  const b = wv(t, 24) * 5; path(() => { x.moveTo(-54, -24); x.bezierCurveTo(-62, 40, -34, 88, b, 120); x.bezierCurveTo(34, 88, 62, 40, 54, -24); }); [-30, -12, 12, 30].forEach((a, i) => { x.beginPath(); x.moveTo(a, 2); x.quadraticCurveTo(a * 1.15, 40, a * .5 + b * .7, 84 - Math.abs(a) * .5); line(4.5, BK); });
  path(() => { x.moveTo(-78, -22); x.quadraticCurveTo(-50, -120, 12 + wv(t, 20) * 6, -158); x.quadraticCurveTo(46, -152, 56 + wv(t, 20) * 8, -122); x.quadraticCurveTo(36, -126, 30, -112); x.quadraticCurveTo(62, -70, 78, -22); x.quadraticCurveTo(0, 4, -78, -22); });
  x.save(); x.beginPath(); x.moveTo(-74, -26); x.quadraticCurveTo(-50, -118, 12, -154); x.quadraticCurveTo(60, -80, 74, -26); x.quadraticCurveTo(0, 0, -74, -26); x.clip(); [-58, -92].forEach(y => { x.beginPath(); x.moveTo(-80, y + 8); x.quadraticCurveTo(0, y + 26, 80, y + 8); line(13, BK); }); x.restore(); disc(58 + wv(t, 20) * 8, -114, 13, 4);
  disc(0, -8, 19); cheek(-34, 4, 8); cheek(34, 4, 8); x.beginPath(); x.arc(0, 14, 12, .3, Math.PI - .3); line(5, BK); };
  if (sleepy) { g(); return; } hang(t, 16, .05, g, -166); }
// 8. cuckoo clock: the little bird peeks out
function cuckoo(t) { const u = cyc(t, 20), out = K((u - .3) / .08) * K((.8 - u) / .08), pend = wv(t, 60); hang(t, 12, .02, () => {
  x.save(); x.translate(0, 74); x.rotate(pend * .32); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 58); line(5); disc(0, 64, 15, 4); heartP(0, 64, 7, BK); x.restore();
  box(-74, -54, 148, 138, 6); path(() => { x.moveTo(-104, -44); x.lineTo(0, -136); x.lineTo(104, -44); x.lineTo(92, -32); x.lineTo(0, -108); x.lineTo(-92, -32); }, 4); path(() => { x.moveTo(-74, -48); x.lineTo(0, -108); x.lineTo(74, -48); }, 1);
  for (let k = 0; k < 4; k++) { dot(-78 + k * 20, -54 - k * 17, 5, BK); dot(78 - k * 20, -54 - k * 17, 5, BK); } 
  disc(0, 30, 46); for (let k = 0; k < 12; k++) { const a = k * TAU / 12; dot(Math.cos(a) * 37, 30 + Math.sin(a) * 37, k % 3 ? 2.6 : 4.4, BK); } face(0, 26, 1, t, 4.3);
  x.beginPath(); x.arc(0, -58, 25, Math.PI, 0); x.lineTo(25, -24); x.lineTo(-25, -24); x.closePath(); fill(BK);
  [-1, 1].forEach(d => { const w = 25 * (1 - out * .75); x.save(); x.beginPath(); x.rect(-60, -90, 120, 70); x.clip(); path(() => { x.moveTo(d * 25 + (out > 0 ? d * out * 20 : 0), -24); x.lineTo(d * 25 + d * out * 20, -60); x.quadraticCurveTo(d * (25 + out * 20 - w * .4), -78 + out * 8, d * (25 + out * 20 - w), -82 + out * 14); x.lineTo(d * (25 + out * 20 - w), -24); }, 4); x.restore(); });
  if (out > .02) { x.save(); x.translate(0, -42); x.scale(.4 + .75 * out, .4 + .75 * out); disc(0, 0, 21, 4); eye(-8, -5, 4.2, t, 5); eye(8, -5, 4.2, t, 5); path(() => { x.moveTo(-7, 3); x.lineTo(7, 3); x.lineTo(0, 13 + wv(t, 120) * 2); }, 3); [-1, 0, 1].forEach(k => { x.beginPath(); x.moveTo(0, -20); x.lineTo(k * 7, -30); line(4); }); x.restore(); }
  [-1, 1].forEach(d => path(() => { x.moveTo(d * 74, 60); x.quadraticCurveTo(d * 112, 44, d * 108, 84); x.quadraticCurveTo(d * 86, 96, d * 74, 84); }, 4)); }, -140); }
// 9. dried orange slice with cinnamon sticks
function orange(t) { hang(t, 22, .06, () => { x.save(); x.translate(0, 66); [-.5, 0, .5].forEach((a, i) => { x.save(); x.rotate(a + wv(t + i * 4, 24) * .04); box(-13, -10, 26, 92, 12); x.beginPath(); x.moveTo(-3, 0); x.lineTo(-3, 72); x.moveTo(5, 8); x.lineTo(5, 62); line(4, BK); x.restore(); }); x.restore();
  x.save(); x.translate(0, -20); x.rotate(wv(t, 10) * .12); disc(0, 0, 108); dot(0, 0, 95, BK); for (let k = 0; k < 9; k++) { x.save(); x.rotate(k * TAU / 9); x.beginPath(); x.moveTo(0, -36); x.lineTo(-23, -74); x.quadraticCurveTo(0, -96, 23, -74); x.closePath(); fill(); line(6); x.beginPath(); x.ellipse(0, -66, 3.4, 7, 0, 0, 7); fill(BK); x.restore(); } dot(0, 0, 49, BK); x.restore(); dot(0, -20, 44); face(0, -26, 1.3, t, 5.2);
  x.save(); x.translate(0, 84); [-1, 1].forEach(d => path(() => { x.moveTo(0, 0); x.quadraticCurveTo(d * 26, -28, d * 48, -12); x.quadraticCurveTo(d * 44, 20, 0, 0); }, 4)); disc(0, 0, 9, 4); x.restore(); }, -134); }
// 10. glass drop with a tiny snowy village inside
function drop(t) { hang(t, 18, .05, () => { const sh = () => { x.beginPath(); x.moveTo(0, -126); x.bezierCurveTo(20, -70, 112, -40, 112, 40); x.bezierCurveTo(112, 106, 58, 140, 0, 140); x.bezierCurveTo(-58, 140, -112, 106, -112, 40); x.bezierCurveTo(-112, -40, -20, -70, 0, -126); x.closePath(); };
  x.save(); sh(); fill(BK); sh(); x.clip();
  for (let k = 0; k < 22; k++) { const y = -90 + ((hash(k) + cyc(t, 10 + (k % 3) * 2)) % 1) * 190, a = -100 + hash(k + 40) * 200 + wv(t + k * 5, 20) * 6; dot(a, y, 2.5 + hash(k + 9) * 2.5); }
  dot(44, -12, 18); dot(52, -17, 14, BK); path(() => { x.moveTo(-130, 78); x.quadraticCurveTo(-50, 44, 10, 74); x.quadraticCurveTo(70, 92, 130, 66); x.lineTo(130, 150); x.lineTo(-130, 150); }, 4);
  [[-62, 66, .9, 1], [2, 78, 1.25, 0], [64, 74, .85, 2]].forEach(([a, b, s, i]) => { x.save(); x.translate(a, b); x.scale(s, s); box(-22, -34, 44, 38, 3, 4); path(() => { x.moveTo(-30, -32); x.lineTo(0, -62); x.lineTo(30, -32); }, 4); if (i) { const on = .5 + .5 * per(t + i * 20, 14); box(-9, -26, 18, 16, 2, 3); x.save(); x.globalAlpha *= 1 - on * .75; x.fillStyle = BK; x.fillRect(-8, -25, 16, 14); x.restore(); } else face(0, -18, .62, t, 1.7); x.restore(); });
  path(() => { x.moveTo(-34, 110); x.lineTo(-20, 72); x.lineTo(-6, 110); }, 3); path(() => { x.moveTo(28, 116); x.lineTo(42, 78); x.lineTo(56, 116); }, 3); x.restore();
  sh(); line(9); x.beginPath(); x.arc(0, 40, 94, 2.7, 3.5); line(7); disc(0, -126, 12, 4); sparkle(96, -60, 12 + 5 * wv(t, 40)); }, -140); }

function twig(px, py, rot, s, t, i) { x.save(); x.translate(px, py); x.rotate(rot + wv(t + i * 13, 16) * .03); x.scale(s, s); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(80, 10, 170, 0); line(6);
  for (let k = 0; k < 13; k++) { const a = 8 + k * 12.5, l = 34 - k * 1.2, y = Math.sin(a / 170 * Math.PI) * 5; [-1, 1].forEach(d => { x.beginPath(); x.moveTo(a, y); x.lineTo(a + l * .7, y + d * l); line(4); }); } x.restore(); }
function bg(t) {
  // fir twigs in the four corners + draped strings of beads
  if (!TDY) { twig(-12, 46, .12, 1, t, 0); twig(34, -16, .95, .9, t, 1); x.save(); x.translate(960, 0); x.scale(-1, 1); twig(-12, 46, .12, 1, t, 2); twig(34, -16, .95, .9, t, 3); x.restore(); }
  for (let s = 0; s < 2; s++) { x.save(); if (s) { x.translate(960, 0); x.scale(-1, 1); } for (let k = 0; k < 11; k++) { const q = k / 10, px = 14 + q * 112, py = 366 + Math.sin(q * Math.PI * .5) * 112 + wv(t + s * 9, 12) * 3 * Math.sin(q * Math.PI), tw = .5 + .5 * per(t + k * 9 + s * 31, 12 + (k % 3) * 2); x.save(); x.globalAlpha *= .35 + .65 * tw; if (k % 4 === 2) starP(px, py, 12); else dot(px, py, k % 2 ? 4.5 : 8); x.restore(); } x.restore(); }
  [[70, 250], [128, 320], [40, 310], [890, 250], [832, 320], [920, 310]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 23, 14 + i % 3 * 2); x.save(); x.globalAlpha *= k; sparkle(a, b, 8 + k * 5); x.restore(); });
}
// outro: gnome and glass bird asleep under a crescent moon
function sleepyEnd(t) {
  crescent(250, -128, 44); fill(); sleepyEye(228, -128, 7, 3.5);
  [[-250, -140], [-190, -190], [40, -190], [214, -20]].forEach(([a, b], i) => { const k = .5 + .5 * per(t + i * 19, 14 + i * 2); x.save(); x.globalAlpha *= k; starP(a, b, 8 + k * 5); x.restore(); });
  const br = 1 + wv(t, 48) * .02; x.save(); x.translate(-96, 24); x.scale(.86, .86 * br); gnome(t, true); x.restore(); x.save(); x.translate(92, 82); x.scale(.72, .72 * br); bird(t, true); x.restore();
  zzz(t, 10, -60, 2); zzz(t + 30, 110, 0, 2);
}
const up = f => t => { x.translate(0, -16 + TDY); f(t); };
L.scene({
  seed: 4747,
  figs: [[up(t => { x.translate(10, 14); horse(t); }), .84, 'sway'], [up(nutcracker), .9, 'sway'], [up(t => { x.translate(-18, 20); bird(t); }), .92, 'sway'], [up(straw), .84, 'sway'], [up(walnut), .92, 'sway'],
         [up(t => { x.translate(0, 14); jumper(t); }), .86, 'sway'], [up(gnome), .88, 'sway'], [up(cuckoo), .88, 'sway'], [up(orange), .84, 'sway'], [up(drop), .88, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
