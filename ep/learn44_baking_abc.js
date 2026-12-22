// Learning series – ABC #15 (learn/THEMES.md #42): Baking ABC with The Big Four.
// A cosy winter kitchen on the savanna: warm cream walls with a row of blue-and-white tiles, a big window onto the snowy savanna (snow
// falling, snowy acacias), a shelf with jars, a little paper-star garland, a wooden counter. The Big Four stand in the kitchen.
// Per letter (5 s): alphabet strip at the top lights the current letter, a COOKIE-shaped letter tile (scalloped gingerbread edge,
// icing dots, upper + lower case), a big round PLATE (blue rim pattern) with a gently moving original baking thing (all with a friendly
// face) and a word card with the coloured first letter; one of the Big Four says "A is for Apple!" (they take turns) and a soft kitchen
// sound plays; a tiny copy of each thing lands on the big baking tray at the front (two rows).
// Letters: Apple, Bowl, Cookie, Dough, Egg, Flour, Gingerbread, Honey, Icing, Jam, Kettle, Lemon, Milk, Nuts, Oven, Pie,
// Quiet (the dough is resting under a towel), Rolling pin, Sugar, Timer, Upside-down cake, Vanilla, Whisk, X on a bun, Yogurt, Zest.
// Recap: 26 tiles light up one by one, "Well done!"; goodbye: the oven dings, the friends wave and walk off before the subscribe pill.
// New music: bakingabc_long (lib/audio_bakingabc.py – kitchen waltz in E-flat: pipa-like tremolo lute lead, kantele-like zither
// chords, felt bass, wooden-spoon taps + whisk swirls) + new sfx whisk / ding / stir.
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, ell, hash, INK } = C;

const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SEG = 5;
const CHIME = ['D#5', 'F5', 'G5', 'G#5', 'A#5', 'C6', 'D#6'];
const ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo };
const FR = { elephant: [102, .58, true], lion: [232, .62, true], rhino: [738, .62, false], buffalo: [858, .6, false] };
const ORDER = ['elephant', 'lion', 'rhino', 'buffalo'];
const TB = !!process.env.THUMBBG;

// ---------- helpers ----------
const st = (lw = 3.5) => { x.lineWidth = lw; x.strokeStyle = INK; x.lineJoin = 'round'; x.lineCap = 'round'; };
const box = (a, b, w, h, r, col, lw = 3.5) => { x.fillStyle = col; st(lw); rr(a, b, w, h, r); x.fill(); if (lw) x.stroke(); };
const poly = (pts, col, lw = 3) => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); if (col) { x.fillStyle = col; x.fill(); } if (lw) { st(lw); x.stroke(); } };
const line = (pts, lw = 3, col = INK) => { x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); };
const cut = (pts, col, lw = 4) => { x.beginPath(); pts.forEach((p, i) => i ? (p.length === 4 ? x.quadraticCurveTo(...p) : x.lineTo(...p)) : x.moveTo(...p)); x.closePath(); if (col) { x.fillStyle = col; x.fill(); } if (lw) { st(lw); x.stroke(); } };
const inside = (pts, fn) => { x.save(); x.beginPath(); pts.forEach((p, i) => i ? (p.length === 4 ? x.quadraticCurveTo(...p) : x.lineTo(...p)) : x.moveTo(...p)); x.closePath(); x.clip(); fn(); x.restore(); };
const eyes = (ax, ay, bx, by, r, t, off = 0) => {
  const bl = ((t + off) % 3.7) > 3.55;
  [[ax, ay], [bx, by]].forEach(([a, b]) => { if (bl) { x.beginPath(); x.moveTo(a - r, b); x.lineTo(a + r, b); st(2.5); x.stroke(); } else { circ(a, b, r, INK); circ(a + r * .3, b - r * .35, r * .36, '#fff'); } });
};
const smile = (cx, cy, r, lw = 2.5) => { x.beginPath(); x.arc(cx, cy, r, .3, Math.PI - .3); st(lw); x.stroke(); };
const cheek = (cx, cy, r = 4) => circ(cx, cy, r, 'rgba(255,110,140,.45)');
const face = (cx, cy, s, t, off = 0) => { eyes(cx - 10 * s, cy, cx + 10 * s, cy, 4 * s, t, off); smile(cx, cy + 5 * s, 6 * s, 2.5); cheek(cx - 17 * s, cy + 6 * s, 3.5 * s); cheek(cx + 17 * s, cy + 6 * s, 3.5 * s); };
const sleepFace = (cx, cy, s) => { [-1, 1].forEach(d => { x.beginPath(); x.arc(cx + d * 10 * s, cy - 2 * s, 4.5 * s, .2, Math.PI - .2); st(2.5); x.stroke(); }); smile(cx, cy + 7 * s, 5 * s, 2.3); cheek(cx - 17 * s, cy + 6 * s, 3.5 * s); cheek(cx + 17 * s, cy + 6 * s, 3.5 * s); };
function starShape(cx, cy, r, col, lw = 3, rot = 0, pts = 5) {
  x.beginPath(); for (let i = 0; i < pts * 2; i++) { const a = rot - Math.PI / 2 + i * Math.PI / pts, rr2 = i % 2 ? r * .48 : r; x.lineTo(cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2); }
  x.closePath(); x.fillStyle = col; x.fill(); if (lw) { st(lw); x.stroke(); }
}
function heart(cx, cy, s, col, lw = 3) { x.save(); x.translate(cx, cy); x.scale(s, s); x.beginPath(); x.moveTo(0, 14); x.bezierCurveTo(-30, -6, -16, -30, 0, -14); x.bezierCurveTo(16, -30, 30, -6, 0, 14); x.closePath(); x.fillStyle = col; x.fill(); if (lw) { x.lineWidth = lw / s; x.strokeStyle = INK; x.lineJoin = 'round'; x.stroke(); } x.restore(); }
const zs = (t, cx, cy, n = 3, col = '#5f3dc4') => { for (let i = 0; i < n; i++) { const k = (t * .35 + i / n) % 1; x.save(); x.globalAlpha *= Math.sin(k * Math.PI); x.font = C.FONT(18 + i * 6); x.fillStyle = col; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('z', cx + k * 26 + i * 6, cy - k * 46); x.restore(); } };
const steam = (t, cx, cy, n = 3, h = 46) => { for (let i = 0; i < n; i++) { const k = (t * .5 + i / n) % 1; x.save(); x.globalAlpha *= Math.sin(k * Math.PI) * .8; x.beginPath(); const sx = cx + (i - (n - 1) / 2) * 16; x.moveTo(sx, cy - k * h); x.quadraticCurveTo(sx + 8, cy - k * h - 8, sx, cy - k * h - 16); x.quadraticCurveTo(sx - 8, cy - k * h - 24, sx, cy - k * h - 32); x.strokeStyle = '#fff'; x.lineWidth = 5; x.lineCap = 'round'; x.stroke(); x.strokeStyle = 'rgba(29,53,87,.35)'; x.lineWidth = 1.5; x.stroke(); x.restore(); } };
const bob = (t, a = 3, s = 1.8) => x.translate(0, Math.sin(t * s) * a);

// ---------- 26 original baking things (centred on 0,0, inside about ±100 x ±85) ----------
const V = {
  apple(t) { bob(t);   // shiny red baking apple with a leaf
    x.save(); x.translate(4, -64); x.rotate(.3 + Math.sin(t * 2) * .08); cut([[0, 0], [30, -30, 52, -8], [26, 10, 0, 0]], '#51cf66', 3); line([[4, -2], [40, -10]], 2, '#2b8a3e'); x.restore(); line([[0, -50], [4, -72]], 6, '#8d5a34');
    cut([[0, -46], [40, -70, 70, -30], [86, 20, 50, 62], [20, 76, 0, 64], [-20, 76, -50, 62], [-86, 20, -70, -30], [-40, -70, 0, -46]], '#f03e3e'); x.fillStyle = 'rgba(255,255,255,.5)'; x.beginPath(); x.ellipse(-40, -24, 10, 18, .5, 0, 7); x.fill(); face(2, 6, 1.1, t, .2); },
  bowl(t) {   // big mixing bowl with a wooden spoon going round
    const a = t * 1.6; x.save(); x.translate(Math.cos(a) * 30, -36); x.rotate(.35 + Math.sin(a) * .2); line([[0, 0], [0, -70]], 9, INK); line([[0, 0], [0, -70]], 5, '#d9a066'); ell(0, 6, 12, 16, '#d9a066', INK, 3); x.restore();
    ell(0, -34, 92, 18, '#ffe8cc', INK, 4); cut([[-92, -34], [-84, 40, 0, 62], [84, 40, 92, -34], [0, -16, -92, -34]], '#74c0fc'); [[-60, 10], [-20, 24], [20, 24], [60, 10]].forEach(([p, q]) => circ(p, q, 5, '#fff')); face(0, 8, 1, t, .5); },
  cookie(t) { x.rotate(Math.sin(t * 1.4) * .06);   // round cookie with chocolate chips, a bite missing
    x.beginPath(); x.arc(0, 0, 78, -.6, Math.PI * 2 - 1.1); x.quadraticCurveTo(46, -40, 40, -40); x.closePath(); x.fillStyle = '#e8a866'; x.fill(); st(4); x.stroke();
    x.beginPath(); x.arc(56, -48, 18, 2.2, 5.6, true); st(3); [[-44, -30], [-10, -50], [30, 30], [-40, 30], [8, 54], [50, 8]].forEach(([p, q], i) => ell(p, q, 8, 6, '#6b3f1f', null, 0)); face(-4, 0, 1.1, t, .9);
    for (let i = 0; i < 3; i++) { const k = (t * .6 + i / 3) % 1; circ(76 + k * 20, -60 + k * 40, 3.5, `rgba(232,168,102,${(1 - k).toFixed(2)})`); } },
  dough(t) { const s = 1 + Math.sin(t * 2.2) * .06;   // soft squishy dough ball on a floury board
    box(-96, 44, 192, 22, 10, '#d9a066', 3.5); for (let i = 0; i < 9; i++) circ(-80 + hash(i + 4) * 160, 40 + hash(i + 7) * 6, 3, 'rgba(255,255,255,.9)');
    x.save(); x.translate(0, 44); x.scale(s, 2 - s); cut([[-74, 0], [-80, -70, 0, -74], [80, -70, 74, 0]], '#ffe8b8'); x.restore(); face(0, -16, 1.05, t, 1.3); circ(-30, -44, 4, 'rgba(255,255,255,.8)'); circ(36, -32, 3, 'rgba(255,255,255,.8)'); },
  egg(t) { x.rotate(Math.sin(t * 2.4) * .12);   // egg wobbling in a little egg cup
    box(-38, 40, 76, 16, 7, '#ffa8a8', 3.5); cut([[-46, 0], [46, 0], [40, 34, 0, 44], [-40, 34, -46, 0]], '#ff6b6b'); heart(0, 22, .45, '#fff', 0);
    cut([[0, -86], [56, -80, 50, -8], [30, 16, 0, 16], [-30, 16, -50, -8], [-56, -80, 0, -86]], '#fff9ec'); face(0, -36, .95, t, .7); },
  flour(t) {   // flour sack puffing a little cloud
    for (let i = 0; i < 4; i++) { const k = (t * .55 + i / 4) % 1; x.save(); x.globalAlpha *= Math.sin(k * Math.PI) * .9; circ(-10 + i * 10 + k * 18, -66 - k * 30, 9 + k * 10, '#fff', 'rgba(29,53,87,.3)', 1.5); x.restore(); }
    cut([[-58, -50], [-30, -64, 0, -52], [30, -64, 58, -50], [68, 20, 56, 70], [0, 80, -56, 70], [-68, 20, -58, -50]], '#f8f1e4'); line([[-46, -36], [46, -36]], 6, '#e8590c'); x.font = C.FONT(22); x.fillStyle = '#e8590c'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('FLOUR', 0, 46); face(0, 2, 1, t, .2); },
  gingerbread(t) { x.rotate(Math.sin(t * 2.6) * .1);   // gingerbread friend waving (own design)
    const w = Math.sin(t * 3) * .35; const body = () => { x.beginPath(); x.arc(0, -46, 32, 0, 7); x.moveTo(-28, -18); x.lineTo(28, -18); x.lineTo(40, 30); x.lineTo(20, 78); x.lineTo(0, 46); x.lineTo(-20, 78); x.lineTo(-40, 30); x.closePath(); };
    x.save(); x.translate(26, -10); x.rotate(-.6 + w); box(-11, -12, 64, 24, 12, '#c8783a', 3.5); x.restore(); x.save(); x.translate(-26, -10); x.rotate(.6); box(-53, -12, 64, 24, 12, '#c8783a', 3.5); x.restore();
    body(); x.fillStyle = '#c8783a'; x.fill(); st(3.5); x.stroke(); x.save(); x.setLineDash([6, 6]); line([[-26, 64], [-14, 50]], 3, '#fff'); line([[26, 64], [14, 50]], 3, '#fff'); x.restore();
    [0, 18].forEach(q => circ(0, q, 6, ['#f03e3e', '#51cf66'][q / 18], INK, 2)); face(0, -48, .95, t, 1.4); x.save(); x.setLineDash([5, 5]); x.beginPath(); x.arc(0, -46, 25, .25, Math.PI - .25); x.strokeStyle = '#fff'; x.lineWidth = 2.5; x.stroke(); x.restore(); },
  honey(t) {   // honey pot with a dipper and a slow drip
    const k = (t * .4) % 1; x.save(); x.translate(40, -60); x.rotate(.5); line([[0, 0], [0, -46]], 8, '#a0673f'); for (let i = 0; i < 3; i++) ell(0, 6 + i * 9, 14 - i * 2, 5, '#fcc419', INK, 2.5); x.restore();
    circ(20, -26 + k * 30, 5 * (1 - k * .5), '#fcc419', INK, 1.5);
    cut([[-60, -36], [60, -36], [76, 20, 50, 70], [0, 80, -50, 70], [-76, 20, -60, -36]], '#ffd43b'); cut([[-60, -40], [-30, -20, 0, -36], [30, -20, 60, -40], [62, -22], [40, -4], [20, -16], [0, -2], [-20, -16], [-40, -4], [-62, -22]], '#f59f00', 3);
    box(-66, -54, 132, 18, 8, '#e67700', 3.5); face(0, 20, 1.05, t, 2.1); },
  icing(t) {   // piping bag drawing a swirl of icing on a cupcake
    const k = (t * .5) % 1; cut([[-56, 20], [56, 20], [44, 76], [-44, 76]], '#74c0fc'); for (let i = -2; i <= 2; i++) line([[i * 18, 24], [i * 16, 72]], 2.5, '#1c7ed6');
    x.beginPath(); for (let a = 0; a < 7 * k + 1; a += .2) { const r = 54 - a * 6, px = Math.cos(a * 2.3) * r, py = 16 - a * 6; a ? x.lineTo(px, py) : x.moveTo(px, py); } x.strokeStyle = INK; x.lineWidth = 20; x.lineCap = 'round'; x.stroke(); x.strokeStyle = '#ffdeeb'; x.lineWidth = 14; x.stroke();
    face(0, 50, .8, t, .4); const ex = Math.cos((7 * k + 1) * 2.3) * (54 - (7 * k + 1) * 6), ey = 16 - (7 * k + 1) * 6;
    x.save(); x.translate(ex + 4, ey - 8); x.rotate(-.5); cut([[0, 0], [-22, -60], [22, -60]], '#f8f9fa', 3.5); box(-24, -70, 48, 12, 6, '#e64980', 3); x.restore(); },
  jam(t) {   // jar of strawberry jam with a checked lid
    const p = [[-56, -40], [56, -40], [62, 60, 40, 72], [-40, 72], [-62, 60, -56, -40]]; cut(p, '#e03131'); inside(p, () => { x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(-48, -36, 14, 100); });
    x.save(); x.translate(0, -48 + Math.sin(t * 2.4) * -3); cut([[-70, 0], [-56, -22], [56, -22], [70, 0]], '#fff', 3.5); inside([[-70, 0], [-56, -22], [56, -22], [70, 0]], () => { for (let i = -6; i < 6; i++) for (let r = 0; r < 2; r++) if ((i + r) % 2) { x.fillStyle = '#f03e3e'; x.fillRect(i * 12, -22 + r * 11, 12, 11); } }); x.restore();
    box(-34, 4, 68, 40, 10, '#fff5f5', 3); poly([[-10, 18], [10, 18], [0, 34]], '#e03131', 2); face(0, -14, .9, t, 1.1); },
  kettle(t) {   // whistling kettle with steam
    steam(t, 74, -50, 3, 40); x.save(); x.rotate(Math.sin(t * 6) * .015);
    x.beginPath(); x.arc(0, -66, 44, Math.PI, 0); st(9); x.stroke(); x.beginPath(); x.arc(0, -66, 44, Math.PI, 0); x.strokeStyle = '#495057'; x.lineWidth = 4; x.stroke();
    cut([[52, -10], [86, -46], [92, -40], [64, 10]], '#20c997'); cut([[-70, 60], [-80, -30, 0, -40], [80, -30, 70, 60]], '#38d9a9'); box(-80, 54, 160, 16, 8, '#12b886', 3.5); circ(0, -44, 9, '#495057', INK, 3); face(0, 10, 1.1, t, .8); x.restore(); },
  lemon(t) { x.rotate(Math.sin(t * 1.7) * .1);   // lemon + a lemon slice
    cut([[-80, 0], [-60, -56, 0, -60], [60, -56, 80, 0], [60, 56, 0, 60], [-60, 56, -80, 0]], '#ffe066'); circ(-80, 0, 7, '#fcc419', INK, 2.5); circ(80, 0, 7, '#fcc419', INK, 2.5); face(-10, -2, 1.05, t, .3);
    x.save(); x.translate(56, 44); circ(0, 0, 30, '#fff3bf', INK, 3.5); circ(0, 0, 23, '#ffe066'); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + t * .4; line([[0, 0], [Math.cos(a) * 22, Math.sin(a) * 22]], 2.5, '#fff'); } x.restore(); },
  milk(t) { bob(t, 3, 2);   // milk bottle with a cow-spot label
    cut([[-22, -84], [22, -84], [22, -56], [46, -30], [46, 70], [-46, 70], [-46, -30], [-22, -56]], '#fff'); box(-26, -92, 52, 14, 6, '#4dabf7', 3);
    const p = [[-46, -6], [46, -6], [46, 44], [-46, 44]]; inside(p, () => { x.fillStyle = '#f1f3f5'; x.fillRect(-46, -6, 92, 50); [[-30, 4, 12], [20, 30, 10], [36, 0, 7]].forEach(([a, b, r]) => ell(a, b, r, r * .8, INK)); }); cut(p, null, 3);
    face(0, -30, .9, t, .6); },
  nuts(t) {   // three little nuts hopping (walnut, hazelnut, almond)
    [[-56, '#c68b4f', 'w'], [0, '#a0673f', 'h'], [56, '#e0a96d', 'a']].forEach(([px, col, k], i) => { x.save(); x.translate(px, 20 - Math.max(0, Math.sin(t * 3 + i * 2)) * 18);
      if (k === 'w') { circ(0, 0, 34, col, INK, 3.5); line([[0, -34], [0, 34]], 2.5); } else if (k === 'h') { cut([[0, -40], [36, -10, 30, 20], [0, 40, -30, 20], [-36, -10, 0, -40]], col, 3.5); cut([[-22, -22], [0, -48, 22, -22], [0, -14, -22, -22]], '#6b3f1f', 3); } else { cut([[0, -42], [34, -4, 0, 40], [-34, -4, 0, -42]], col, 3.5); }
      face(0, 4, .7, t, i); x.restore(); }); },
  oven(t) {   // little oven with a glowing window and a cake rising inside
    box(-86, -80, 172, 156, 16, '#ff922b', 4); box(-74, -70, 148, 24, 8, '#ffd8a8', 3); [-50, -20, 10].forEach(a => circ(a, -58, 7, '#fff', INK, 2.5)); eyes(42, -58, 60, -58, 4, t, .2);
    box(-64, -34, 128, 92, 12, '#4a2c1a', 3.5); const g = .6 + .4 * Math.sin(t * 2); x.fillStyle = `rgba(255,170,60,${(.35 + .3 * g).toFixed(2)})`; rr(-58, -28, 116, 80, 10); x.fill();
    const rise = 4 + Math.sin(t * 1.2) * 4; cut([[-36, 44], [-36, 18 - rise], [-30, 0 - rise, 0, -2 - rise], [30, 0 - rise, 36, 18 - rise], [36, 44]], '#ffd43b', 3); face(0, 16 - rise * .5, .7, t, 1); line([[-58, 52], [58, 52]], 4, '#adb5bd');
    box(-50, -46, 100, 8, 4, '#e8590c', 2.5); },
  pie(t) {   // round fruit pie with a crust edge and a heart vent
    steam(t, 0, -40, 3, 36); ell(0, 22, 92, 40, '#e9ecef', INK, 3.5); ell(0, 12, 80, 36, '#e8a866', INK, 4); x.beginPath(); for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; circ(Math.cos(a) * 76, 12 + Math.sin(a) * 33, 7, '#f0b97a', INK, 2); }
    heart(0, 2, .55, '#c92a2a', 2); face(0, 24, .9, t, .9); },
  quiet(t) {   // QUIET – the dough is resting in a bowl under a checked towel, sleeping
    ell(0, -20, 84, 18, '#ffe8cc', INK, 4); cut([[-84, -20], [-76, 50, 0, 66], [76, 50, 84, -20], [0, -4, -84, -20]], '#b197fc');
    const br = Math.sin(t * 1.3) * 5; const tow = [[-96, -24], [-60, -64 - br, 0, -66 - br], [60, -64 - br, 96, -24], [70, -6], [0, -12, -70, -6]]; cut(tow, '#fff'); inside(tow, () => { for (let i = -6; i < 6; i++) { x.fillStyle = 'rgba(230,73,128,.55)'; x.fillRect(i * 18, -90, 9, 90); x.fillRect(-100, -80 + i * 18, 200, 9); } }); cut(tow, null);
    sleepFace(0, 22, 1); zs(t, 60, -70, 3); x.save(); x.translate(-70, -62); x.font = C.FONT(30); x.fillStyle = '#7048e8'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('shh', 0, 0); x.restore(); },
  rollingpin(t) { const r = Math.sin(t * 1.6) * 34;   // rolling pin rolling a flat dough
    ell(0, 44, 92, 22, '#ffe8b8', INK, 3.5); x.save(); x.translate(r, 0); box(-104, -10, 24, 20, 10, '#a0673f', 3.5); box(80, -10, 24, 20, 10, '#a0673f', 3.5); box(-82, -30, 164, 60, 28, '#e0a96d', 4);
    for (let i = -2; i <= 2; i++) line([[i * 26 - r * .5, -24], [i * 26 - r * .5 + 4, 24]], 2, 'rgba(107,63,31,.35)'); face(0, -4, 1, t, 1.7); x.restore(); },
  sugar(t) {   // sugar bowl with sparkly cubes
    for (let i = 0; i < 3; i++) { const k = (t * .7 + i / 3) % 1; x.save(); x.globalAlpha *= Math.sin(k * Math.PI); starShape(-50 + i * 50, -70 - k * 14, 7, '#ffe066', 0, 0, 4); x.restore(); }
    [[-30, -40, -.2], [8, -46, .1], [40, -36, .3]].forEach(([a, b, r]) => { x.save(); x.translate(a, b); x.rotate(r); box(-15, -15, 30, 30, 4, '#fff', 3); x.restore(); });
    cut([[-74, -24], [74, -24], [70, 40, 30, 60], [-30, 60], [-70, 40, -74, -24]], '#e599f7'); [[-50, 0], [50, 0]].forEach(([a]) => { x.beginPath(); x.arc(a * 1.6, 8, 18, a < 0 ? Math.PI * .5 : -Math.PI * .5, a < 0 ? Math.PI * 1.5 : Math.PI * .5); st(5); x.stroke(); });
    box(-36, 58, 72, 12, 6, '#cc5de8', 3); face(0, 16, 1, t, .4); },
  timer(t) {   // round kitchen timer that ticks and wiggles
    x.rotate(Math.sin(t * 14) * .02); circ(0, 0, 78, '#ff6b6b', INK, 4); circ(0, 0, 60, '#fff', INK, 3); box(-12, -94, 24, 18, 6, '#ffd43b', 3); circ(-50, -66, 11, '#ffd43b', INK, 3); circ(50, -66, 11, '#ffd43b', INK, 3);
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line([[Math.cos(a) * 50, Math.sin(a) * 50], [Math.cos(a) * 56, Math.sin(a) * 56]], 3); }
    const a = -Math.PI / 2 + (t * .8) % (Math.PI * 2); line([[0, 0], [Math.cos(a) * 42, Math.sin(a) * 42]], 5, '#e03131'); circ(0, 0, 6, INK); face(0, 24, .75, t, 1.2); },
  upsidedown(t) { const k = Math.sin(t * 1.2);   // upside-down cake: pineapple rings + cherries on top, plate wobble
    ell(0, 52, 96, 18, '#e9ecef', INK, 3.5); x.save(); x.rotate(k * .04); box(-78, -30, 156, 74, 18, '#ffd8a8', 4); box(-78, -34, 156, 26, 13, '#e8a866', 3.5);
    [-48, 0, 48].forEach((a, i) => { circ(a, -36, 20, '#ffe066', INK, 3); circ(a, -36, 8, '#f8f9fa', INK, 2); circ(a, -36, 5, '#e03131'); }); face(0, 14, 1, t, 2.4); x.restore(); },
  vanilla(t) {   // vanilla flower + two vanilla pods
    [-1, 1].forEach(d => { x.save(); x.translate(d * 26, 30); x.rotate(d * .25); box(-8, -10, 16, 80, 8, '#5c3a21', 3); x.restore(); });
    x.save(); x.translate(0, -30); x.rotate(Math.sin(t * 1.5) * .1); for (let i = 0; i < 5; i++) { x.save(); x.rotate(i * Math.PI * 2 / 5); cut([[0, 0], [-20, -30, 0, -54], [20, -30, 0, 0]], '#fff3bf', 3); x.restore(); } circ(0, 0, 20, '#ffd43b', INK, 3); face(0, -2, .7, t, .6); x.restore(); },
  whisk(t) { x.rotate(-.2 + Math.sin(t * 6) * .12);   // a whisk spinning in a bowl of cream
    ell(0, 30, 84, 18, '#fff9db', INK, 3.5); cut([[-84, 30], [-74, 84, 0, 86], [74, 84, 84, 30], [0, 46, -84, 30]], '#ffa94d'); face(0, 62, .8, t, 1.1);
    for (let i = -2; i <= 2; i++) { x.beginPath(); x.moveTo(0, -50); x.bezierCurveTo(i * 26, -10, i * 22, 34, 0, 38); x.strokeStyle = INK; x.lineWidth = 6; x.stroke(); x.strokeStyle = '#ced4da'; x.lineWidth = 3; x.stroke(); }
    box(-10, -104, 20, 58, 9, '#e64980', 3.5); },
  xbun(t) {   // a round bun with a big white X piped on top
    bob(t, 3, 1.5); ell(0, 52, 96, 16, '#e9ecef', INK, 3); cut([[-80, 40], [-90, -50, 0, -60], [90, -50, 80, 40], [0, 52, -80, 40]], '#d9a066'); x.fillStyle = 'rgba(255,255,255,.3)'; x.beginPath(); x.ellipse(-40, -28, 18, 8, -.4, 0, 7); x.fill();
    [[[-50, -40], [50, 30]], [[50, -40], [-50, 30]]].forEach(p => { line(p, 20); line(p, 13, '#fff'); }); eyes(-30, 6, 30, 6, 6, t, .3); smile(0, 18, 8); cheek(-48, 16, 6); cheek(48, 16, 6); },
  yogurt(t) {   // yogurt pot with a spoon and a strawberry
    cut([[-56, -40], [56, -40], [44, 70], [-44, 70]], '#ffdeeb'); box(-62, -52, 124, 18, 8, '#f783ac', 3.5); ell(0, -52, 56, 10, '#fff', INK, 3);
    x.save(); x.translate(28, -62); x.rotate(.5 + Math.sin(t * 2) * .1); line([[0, 0], [0, -50]], 8); line([[0, 0], [0, -50]], 4, '#e9ecef'); x.restore();
    cut([[-30, -60], [-16, -80, 0, -62], [-14, -46, -30, -60]], '#f03e3e', 2.5); face(0, 10, 1, t, 1.9); heart(0, 46, .5, '#e64980', 2); },
  zest(t) {   // a little grater making curly lemon zest
    box(-30, -84, 60, 150, 12, '#ced4da', 4); box(-16, -110, 32, 30, 10, '#4dabf7', 3); for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) ell(-14 + c * 14, -52 + r * 18, 3.5, 2, INK);
    for (let i = 0; i < 5; i++) { const k = (t * .5 + i / 5) % 1; x.save(); x.globalAlpha *= 1 - k * .7; x.translate(56 + (i % 2) * 22, -40 + k * 110); x.rotate(k * 6); x.beginPath(); x.arc(0, 0, 8, 0, 4.5); x.strokeStyle = '#fab005'; x.lineWidth = 4; x.stroke(); x.restore(); }
    eyes(-11, 50, 11, 50, 4.5, t, .7); smile(0, 56, 7); x.save(); x.translate(-70, 30); x.rotate(-.3); cut([[-30, 0], [-20, -26, 0, -28], [20, -26, 30, 0], [20, 26, 0, 28], [-20, 26, -30, 0]], '#ffe066', 3); x.restore(); },
};

const L = [
  ['Apple', '#e03131', 'apple', 'munch'], ['Bowl', '#1c7ed6', 'bowl', 'stir'], ['Cookie', '#d9480f', 'cookie', 'munch'], ['Dough', '#e67700', 'dough', 'puf'],
  ['Egg', '#e8590c', 'egg', 'crack'], ['Flour', '#e8590c', 'flour', 'puf'], ['Gingerbread', '#a0522d', 'gingerbread', 'laugh'], ['Honey', '#e67700', 'honey', 'buzz'],
  ['Icing', '#d6336c', 'icing', 'swish'], ['Jam', '#c92a2a', 'jam', 'pop'], ['Kettle', '#0ca678', 'kettle', 'psss'], ['Lemon', '#e0a800', 'lemon', 'squeak'],
  ['Milk', '#1c7ed6', 'milk', 'splash'], ['Nuts', '#a0522d', 'nuts', 'crack'], ['Oven', '#e8590c', 'oven', 'ding'], ['Pie', '#c92a2a', 'pie', 'twinkle:G6'],
  ['Quiet', '#7048e8', 'quiet', 'yawn'], ['Rolling pin', '#a0522d', 'rollingpin', 'rustle'], ['Sugar', '#ae3ec9', 'sugar', 'twinkle:D#7'], ['Timer', '#e03131', 'timer', 'ding'],
  ['Upside-down cake', '#e8590c', 'upsidedown', 'boing'], ['Vanilla', '#e0a800', 'vanilla', 'twinkle:A#6'], ['Whisk', '#e64980', 'whisk', 'whisk'], ['X on a bun', '#e03131', 'xbun', 'pop'],
  ['Yogurt', '#d6336c', 'yogurt', 'stir'], ['Zest', '#e0a800', 'zest', 'scrape'],
];
const SAY = { 16: 'Q is for Quiet – the dough is resting!', 23: 'X is on the bun!' };

// ---------- learning UI (warm kitchen colours) ----------
function abcStrip(curIdx, k = 1) {
  if (TB || k <= 0) return;
  const w = 880, x0 = W / 2 - w / 2, step = w / 26;
  x.save(); x.globalAlpha *= k; x.fillStyle = 'rgba(255,255,255,.95)'; x.strokeStyle = INK; x.lineWidth = 3; rr(x0 - 10, 18, w + 20, 46, 22); x.fill(); x.stroke();
  x.textAlign = 'center'; x.textBaseline = 'middle';
  for (let i = 0; i < 26; i++) { const cx = x0 + step * (i + .5), on = i === curIdx, done = i < curIdx;
    if (on) circ(cx, 41, 18, '#ffe8cc', INK, 2.5);
    x.font = C.FONT(on ? 28 : 21); x.fillStyle = on ? '#d9480f' : done ? INK : 'rgba(29,53,87,.4)'; x.fillText(ABC[i], cx, 43); }
  x.restore();
}
function cookieTile(Lt, cx, cy, s, col, k, t) {   // big round cookie with a scalloped edge and icing dots, the letter in icing colour
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy + Math.sin(t * 1.5) * 3); const sc = s * (.6 + .4 * ease(k)); x.scale(sc, sc); x.rotate((1 - ease(k)) * -1 - .03);
  x.fillStyle = 'rgba(0,0,0,.18)'; x.beginPath(); x.ellipse(0, 118, 104, 12, 0, 0, 7); x.fill();
  x.beginPath(); for (let i = 0; i <= 240; i++) { const a = i / 240 * Math.PI * 2, r = 108 + Math.cos(a * 14) * 7; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fillStyle = '#e8a866'; x.fill(); st(5); x.stroke();
  circ(0, 0, 86, '#fff8ef', null, 0); x.save(); x.setLineDash([10, 9]); x.beginPath(); x.arc(0, 0, 95, 0, 7); x.strokeStyle = '#fff'; x.lineWidth = 5; x.stroke(); x.restore();
  [[-58, -58, '#f783ac'], [62, -56, '#74c0fc'], [-60, 60, '#8ce99a'], [60, 62, '#ffd43b']].forEach(([a, b, c2]) => circ(a, b, 7, c2, INK, 2));
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = C.FONT('MW'.includes(Lt) ? 82 : 100); x.fillStyle = col; x.lineWidth = 6; x.strokeStyle = INK; x.lineJoin = 'round';
  x.strokeText(Lt + Lt.toLowerCase(), 0, 4); x.fillText(Lt + Lt.toLowerCase(), 0, 4);
  x.restore();
}
const FIT = { upsidedown: .9, gingerbread: .92, kettle: .9, zest: .9, quiet: .92, icing: .92 };
function plate(name, cx, cy, k, t) {   // big white plate with a blue rim pattern
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy); const sc = (.6 + .4 * ease(k)) * .88; x.scale(sc, sc);
  x.fillStyle = 'rgba(0,0,0,.16)'; x.beginPath(); x.ellipse(0, 108, 96, 12, 0, 0, 7); x.fill();
  circ(0, 0, 104, '#fff', INK, 4); circ(0, 0, 84, '#fdfbf6', '#a5d8ff', 3);
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; x.save(); x.translate(Math.cos(a) * 94, Math.sin(a) * 94); x.rotate(a); x.fillStyle = '#4dabf7'; x.beginPath(); x.ellipse(0, 0, 3.5, 7, 0, 0, 7); x.fill(); x.restore(); }
  x.save(); x.beginPath(); x.arc(0, 0, 100, 0, 7); x.clip(); const fs = .74 * (FIT[name] || 1); x.scale(fs, fs); V[name](t); x.restore();
  x.restore();
}
function wordCard(txt, cx, cy, col, k) {
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.font = C.FONT(txt.length > 12 ? 34 : txt.length > 9 ? 38 : 42); const w = x.measureText(txt).width + 56;
  x.translate(cx, cy); const sc = .7 + .3 * ease(k); x.scale(sc, sc);
  x.fillStyle = '#fff'; x.strokeStyle = INK; x.lineWidth = 4; rr(-w / 2, -31, w, 62, 30); x.fill(); x.stroke();
  x.textAlign = 'left'; x.textBaseline = 'middle'; const lw = x.measureText(txt[0]).width; const px = -w / 2 + 28;
  x.fillStyle = col; x.fillText(txt[0], px, 3); x.fillStyle = INK; x.fillText(txt.slice(1), px + lw, 3);
  x.restore();
}
const hop = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;
const say = (c, who) => { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * .45) : 0; };

// ---------- the cosy winter kitchen ----------
const TRAY = 466;
function acacia(px, py, s) {
  x.strokeStyle = '#6b5a4a'; x.lineWidth = 4 * s; x.lineCap = 'round'; x.beginPath(); x.moveTo(px, py); x.lineTo(px, py - 40 * s); x.moveTo(px, py - 30 * s); x.lineTo(px - 18 * s, py - 50 * s); x.moveTo(px, py - 34 * s); x.lineTo(px + 20 * s, py - 52 * s); x.stroke();
  x.fillStyle = '#7a8a5a'; x.beginPath(); x.ellipse(px, py - 56 * s, 44 * s, 12 * s, 0, 0, 7); x.fill();
  x.fillStyle = '#fff'; x.beginPath(); x.ellipse(px - 4 * s, py - 64 * s, 34 * s, 5 * s, 0, 0, 7); x.fill();
}
function jar(px, py, w, h, col, lid) { box(px - w / 2, py - h, w, h, 8, 'rgba(255,255,255,.75)', 3); x.fillStyle = col; rr(px - w / 2 + 5, py - h * .62, w - 10, h * .62 - 5, 5); x.fill(); box(px - w / 2 - 3, py - h - 10, w + 6, 12, 5, lid, 3); }
function kitchen(t) {
  // wall
  x.fillStyle = '#fff3e0'; x.fillRect(0, 0, W, H);
  x.fillStyle = 'rgba(255,214,165,.35)'; for (let i = 0; i < 14; i++) x.fillRect(i * 72, 0, 36, 300);
  // window onto the snowy savanna (centre, behind the cards)
  const wx = 300, wy = 84, ww = 360, wh = 190;
  box(wx - 14, wy - 14, ww + 28, wh + 28, 14, '#c68b4f', 4);
  x.save(); rr(wx, wy, ww, wh, 6); x.clip();
  const g = x.createLinearGradient(0, wy, 0, wy + wh); g.addColorStop(0, '#a5d8ff'); g.addColorStop(1, '#e7f5ff'); x.fillStyle = g; x.fillRect(wx, wy, ww, wh);
  x.fillStyle = '#f8f9fa'; x.beginPath(); x.moveTo(wx, wy + 150); for (let a = 0; a <= ww; a += 10) x.lineTo(wx + a, wy + 140 + Math.sin(a * .02) * 10); x.lineTo(wx + ww, wy + wh); x.lineTo(wx, wy + wh); x.fill();
  acacia(wx + 70, wy + 150, .9); acacia(wx + 280, wy + 146, .7);
  for (let i = 0; i < 26; i++) { const px = wx + (hash(i + 30) * ww + Math.sin(t * .7 + i) * 10 + ww) % ww, py = wy + (hash(i + 8) * wh + t * (12 + hash(i) * 8)) % wh; circ(px, py, 2 + hash(i) * 1.5, 'rgba(255,255,255,.95)'); }
  x.restore();
  line([[wx + ww / 2, wy], [wx + ww / 2, wy + wh]], 8, '#c68b4f'); line([[wx, wy + wh / 2], [wx + ww, wy + wh / 2]], 8, '#c68b4f');
  box(wx - 26, wy + wh + 8, ww + 52, 16, 6, '#e0a96d', 3.5);
  // little paper-star garland over the window
  x.beginPath(); x.moveTo(wx - 20, wy - 22); x.quadraticCurveTo(wx + ww / 2, wy + 10, wx + ww + 20, wy - 22); x.strokeStyle = '#a0673f'; x.lineWidth = 2; x.stroke();
  for (let i = 1; i < 8; i++) { const q = i / 8, px = (1 - q) * (1 - q) * (wx - 20) + 2 * q * (1 - q) * (wx + ww / 2) + q * q * (wx + ww + 20), py = (1 - q) * (1 - q) * (wy - 22) + 2 * q * (1 - q) * (wy + 10) + q * q * (wy - 22);
    x.save(); x.translate(px, py + 10); x.rotate(Math.sin(t * 1.4 + i) * .15); starShape(0, 0, 9, ['#ff8787', '#ffd43b', '#74c0fc', '#8ce99a'][i % 4], 2); x.restore(); }
  // shelves left and right with jars
  [[24, 170], [796, 170]].forEach(([sx, sy], j) => { box(sx, sy, 140, 12, 4, '#c68b4f', 3);
    jar(sx + 28, sy, 34, 50, ['#ffd43b', '#ff8787'][j], '#e03131'); jar(sx + 72, sy, 30, 62, ['#f1f3f5', '#d0bfff'][j], '#1c7ed6'); jar(sx + 112, sy, 34, 44, ['#e8a866', '#8ce99a'][j], '#2f9e44'); });
  // tiles band + counter
  const ty = 300; x.fillStyle = '#fff'; x.fillRect(0, ty, W, 66);
  for (let i = 0; i < 30; i++) for (let r = 0; r < 2; r++) { const px = i * 33, py = ty + r * 33; x.strokeStyle = 'rgba(29,53,87,.2)'; x.lineWidth = 1.5; x.strokeRect(px, py, 33, 33); if ((i + r) % 2) { x.fillStyle = '#d0ebff'; x.beginPath(); x.arc(px + 16.5, py + 16.5, 7, 0, 7); x.fill(); } }
  x.fillStyle = '#e0a96d'; x.fillRect(0, 366, W, 16); x.strokeStyle = 'rgba(29,53,87,.45)'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(0, 366); x.lineTo(W, 366); x.moveTo(0, 382); x.lineTo(W, 382); x.stroke();
  x.fillStyle = '#ffd8a8'; x.fillRect(0, 382, W, H - 382);
  x.fillStyle = 'rgba(198,139,79,.25)'; for (let i = 0; i < 9; i++) x.fillRect(i * 110 + 20, 382, 3, 84);
  x.fillStyle = '#f2d4b0'; x.fillRect(0, 462, W, H - 462); x.fillStyle = 'rgba(160,103,63,.18)'; for (let i = 0; i < 12; i++) x.fillRect(0, 470 + i * 8, W, 1.5);
}
function trayFront() {   // the big baking tray at the front where tiny copies land
  box(480 - 214, TRAY - 6, 428, 58, 12, '#adb5bd', 3); box(480 - 202, TRAY + 2, 404, 42, 8, '#dee2e6', 2.5);
}
function friends(c, lift = () => 0, xs = {}) {
  ORDER.forEach((k, i) => { const [px, sc, fl] = FR[k]; const p = xs[k] !== undefined ? xs[k] : px;
    S.actor(ANI[k], p, !!(xs[k] !== undefined && xs.moving), say(c, k), sc, { flip: fl, blinkOff: i * .8, phase: i, lift: lift(k, i) }); });
}
const SLOT = i => { const r = Math.floor(i / 13), cc = i % 13; return [480 - 6 * 30 + cc * 30, TRAY + 14 + r * 20]; };
function trayRow(t, n, landK = 1) {
  if (TB) n = 26;
  for (let i = 0; i < n; i++) {
    const [cx, cy] = SLOT(i), k = i === n - 1 ? landK : 1; if (k <= 0) continue;
    const s = .12, e = ease(k);
    x.save(); x.globalAlpha *= clamp(k * 3); x.translate(cx, lerp(cy - 70, cy, e)); x.scale(s, s); V[L[i][2]](t + i); x.restore();
  }
}

// ---------- timeline ----------
const INTRO = 12, ABC_D = 26 * SEG, BY = 106;
const abcSays = [], abcSfx = [];
const WHO = i => ORDER[i % 4];
const BXW = { elephant: 152, lion: 232, rhino: 788, buffalo: 848 };
L.forEach(([word, col, obj, snd], i) => {
  const s = i * SEG, who = WHO(i);
  abcSfx.push([s + .5, `chime:${CHIME[i % 7]}`, .35]);
  if (snd) abcSfx.push([s + 2.0, snd, { yawn: .3, splash: .18, buzz: .22, psss: .25, scrape: .2, laugh: .25, crack: .3, ding: .35, whisk: .4 }[snd] ?? .36]);
  abcSfx.push([s + 3.7, 'pop', .16, (SLOT(i)[0] - 480) / 500]);
  const txt = SAY[i] || `${ABC[i]} is for ${word}!`;
  abcSays.push([who, txt, s + 1.4, s + 4.5, BXW[who], BY, txt.length > 26 ? 22 : txt.length > 20 ? 24 : 28]);
});
const DY = TB ? 30 : 0;

St.episode({
  title: ['Baking ABC', 74], sub: 'with The Big Four', accent: '#d9480f', cardBg: '#fff4e6',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'bakingabc', shift: 0 },
  thumb: ['Baking ABC', 'with The Big Four'],
  shots: [
    // 1 – the Big Four come into the warm kitchen
    { d: INTRO, draw: (u, c) => {
        kitchen(c.t); trayFront();
        const k = ease(clamp((u - 1) / 4)), mv = u > 1 && u < 5;
        const xs = { elephant: lerp(-120, FR.elephant[0], k), lion: lerp(-60, FR.lion[0], k), rhino: lerp(1020, FR.rhino[0], k), buffalo: lerp(1080, FR.buffalo[0], k), moving: mv };
        friends(c, (kk, i) => u > 9 && u < 10.4 ? hop(c.t + i, 4, 6) : 0, xs);
        abcStrip(-1, clamp((u - 9.4) / .6));
      },
      says: [['elephant', "It's snowing! Let's bake!", 5.4, 8.6, 200, BY + 40, 28], ['lion', "And learn the baking ABC!", 8.9, 11.6, 290, BY + 40, 26]],
      big: [['A to Z!', 9.4, 11.6, 480, 240, 66, '#e8590c']],
      sfx: [[1.2, 'rustle', .2], [3.0, 'stir', .3], [5.4, 'trumpet', .22], [8.9, 'roar', .2], [9.4, 'arp', .4]] },

    // 2 – A to Z
    { d: ABC_D, draw: (u, c) => {
        const i = Math.min(25, Math.floor(u / SEG)), v = u - i * SEG, [word, col, obj] = L[i], who = WHO(i);
        kitchen(c.t); trayFront();
        const out = clamp((SEG - .35 - v) / .35);
        trayRow(c.t, i + (v > 3.2 ? 1 : 0), clamp((v - 3.2) / .7));
        friends(c, (k, j) => k === who && v > 3.4 && v < 4.4 ? hop(c.t + j, 4.5, 8) : 0);
        abcStrip(i);
        cookieTile(ABC[i], 345, 248 + DY, .6, col, clamp((v - .4) / .45) * out, c.t);
        plate(obj, 608, 244 + DY, clamp((v - .8) / .45) * out, c.t);
        wordCard(word, 476, 384 + DY, col, clamp((v - 1.1) / .4) * out);
      },
      says: TB ? [] : abcSays, sfx: abcSfx },

    // 3 – recap: 26 cookie tiles light up one by one
    { d: 18, draw: (u, c) => {
        kitchen(c.t); trayFront(); friends(c);
        x.fillStyle = 'rgba(255,244,230,.96)'; x.fillRect(0, 0, W, 540);
        C.bigText('Baking from A to Z!', W / 2, 66, win(u, .3, 17.6, .4), 46, '#d9480f');
        for (let i = 0; i < 26; i++) { const r = Math.floor(i / 9), cc = i % 9, n = r === 2 ? 8 : 9;
          const cx = W / 2 + (cc - (n - 1) / 2) * 96, cy = 164 + r * 104, t0 = 1.6 + i * .5, k = clamp((u - t0) / .3), on = u >= t0 && u < t0 + .5;
          x.save(); x.globalAlpha = .25 + .75 * k; x.translate(cx, cy); const sc = on ? 1.12 : 1; x.scale(sc, sc);
          if (on) circ(0, 0, 50, 'rgba(255,212,59,.6)');
          x.fillStyle = k > 0 ? '#fff' : '#eeeeee'; x.strokeStyle = INK; x.lineWidth = 3; rr(-40, -44, 80, 88, 14); x.fill(); x.stroke();
          x.fillStyle = k > 0 ? L[i][1] : '#bbbbbb'; rr(-40, -44, 80, 30, 14); x.fill(); x.fillRect(-40, -26, 80, 12); rr(-40, -44, 80, 88, 14); x.stroke();
          x.font = C.FONT(26); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ABC[i], 0, -27);
          if (k > 0) { x.save(); x.beginPath(); x.rect(-38, -12, 76, 54); x.clip(); x.translate(0, 15); x.scale(.25, .25); V[L[i][2]](c.t); x.restore(); }
          x.restore(); }
        C.bigText('Well done!', W / 2, 488, win(u, 15.2, 17.8, .3), 46, '#2f9e44');
      },
      sfx: Array.from({ length: 26 }, (_, i) => [1.6 + i * .5, `chime:${CHIME[i % 7]}`, .3]).concat([[15.2, 'cheer', .4]]) },

    // 4 – goodbye: the oven dings, the friends wave and walk off before the subscribe pill
    { d: 13, draw: (u, c) => {
        kitchen(c.t); trayFront(); trayRow(c.t, 26);
        const off = ease(clamp((u - 4.6) / 1.8)), mv = u > 4.6 && u < 6.4;
        const xs = off > 0 ? { elephant: lerp(FR.elephant[0], -170, off), lion: lerp(FR.lion[0], -130, off), rhino: lerp(FR.rhino[0], 1090, off), buffalo: lerp(FR.buffalo[0], 1130, off), moving: mv } : {};
        friends(c, (k, i) => u > 2.6 && u < 4.6 ? hop(c.t + i * .4, 4, 10) : 0, xs);
      },
      says: [['rhino', 'Ding! The cookies are ready!', .4, 2.9, 700, BY + 40, 26], ['buffalo', 'Yummy! Bye-bye!', 3.0, 5.4, 780, BY + 40, 28]],
      sfx: [[.3, 'ding', .35], [3.0, 'munch', .3], [3.4, 'laugh', .3], [4.0, 'twinkle', .3]] },
  ],
});
