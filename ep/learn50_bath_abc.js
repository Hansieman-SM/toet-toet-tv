// Learning series – ABC #17 (learn/THEMES.md #48): Bath Time ABC with The Big Four.
// A bright, tiled bathroom on a winter evening: pale-aqua square wall tiles, a round frosty porthole window with falling snow, a
// towel rail with striped towels, a little shelf with bottles, a big white claw-foot bathtub with a mountain of foam at the back,
// and a long bath-mat ledge at the front where tiny copies of the things land. The Big Four stand in the bathroom.
// Per letter (5 s): alphabet strip at the top lights the current letter, a big shiny SOAP BUBBLE letter tile (rainbow shimmer,
// upper + lower case), a round PORTHOLE MIRROR with bolts that shows a gently moving original bath thing (all with a friendly
// face), and a word card with the coloured first letter; one of the Big Four says "A is for Alligator!" (they take turns) and a
// soft bath sound plays; little bubbles rise in the room.
// Letters: Alligator (squeaky toy), Bubbles, Comb, Duck, Elephant (toy watering can), Fish (wind-up), Goggles, Hairbrush,
// Island (floating toy), Jug, Kitten (in a towel), Lighthouse (toy), Mirror, Nailbrush, Octopus (toy), Pyjamas, Queen (rubber
// duck with a crown), Robe, Soap, Towel, Unicorn (toy), Van (floating toy), Washcloth, Xylophone (bath toy), Yacht, Zipper (wash bag).
// Recap: 26 tiles light up one by one, "Well done!"; goodbye: the friends wave and walk off before the subscribe pill.
// New music: bathabc_long (lib/audio_bathabc.py – gentle bouncy 6/8 in G: soft steel-pan lead with a watery chorus,
// plucked bass ukulele, soft brushed bongos) + new sfx bubbles / drip / scrub.
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, ell, hash, INK } = C;

const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SEG = 5;
const CHIME = ['G5', 'A5', 'B5', 'D6', 'E6', 'G6', 'A6'];
const ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo };
const FR = { elephant: [102, .58, true], lion: [232, .62, true], rhino: [738, .62, false], buffalo: [858, .6, false] };
const ORDER = ['lion', 'elephant', 'buffalo', 'rhino'];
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
const leg = (a, b, h, col = '#a0673f') => box(a - 6, b, 12, h, 4, col, 3);

const wave = (t, a = 4, s = 1.6) => x.translate(Math.sin(t * s) * a, Math.cos(t * s * .8) * a * .5);
const water = (t, y = 60, w = 100) => { x.save(); x.beginPath(); x.moveTo(-w, y); for (let a = -w; a <= w; a += 10) x.lineTo(a, y + Math.sin(a * .08 + t * 2.4) * 4); x.lineTo(w, y + 40); x.lineTo(-w, y + 40); x.closePath(); x.fillStyle = 'rgba(116,192,252,.55)'; x.fill(); x.restore(); };
const bub = (t, cx, cy, n = 4, h = 70) => { for (let i = 0; i < n; i++) { const k = (t * .4 + i / n) % 1; x.save(); x.globalAlpha *= Math.sin(k * Math.PI); circ(cx + Math.sin(k * 9 + i) * 8 + (i - n / 2) * 10, cy - k * h, 5 + (i % 3) * 2, 'rgba(231,245,255,.7)', '#4dabf7', 2); circ(cx + Math.sin(k * 9 + i) * 8 + (i - n / 2) * 10 - 2, cy - k * h - 2, 1.6, '#fff'); x.restore(); } };

// ---------- 26 original bath-time things (centred on 0,0, inside about ±100 x ±85) ----------
const V = {
  alligator(t) { wave(t, 3);   // squeaky toy alligator floating, tail wiggles
    water(t, 34, 104);
    x.save(); x.translate(-70, 10); x.rotate(Math.sin(t * 3) * .25); cut([[0, -12], [-30, 0], [0, 12]], '#69db7c', 3); x.restore();
    ell(-10, 12, 62, 26, '#51cf66', INK, 3.5); for (let i = 0; i < 4; i++) cut([[-48 + i * 22, -10], [-40 + i * 22, -24], [-32 + i * 22, -10]], '#40c057', 2.5);
    box(30, -10, 70, 30, 14, '#51cf66', 3.5); line([[48, 12], [96, 12]], 2.5); circ(42, -16, 11, '#fff', INK, 3); eyes(42, -16, 42, -16, 4, t, .2); circ(88, -4, 2.5, INK); circ(78, -4, 2.5, INK);
    smile(64, 4, 9, 2.5); cheek(30, 6, 4); },
  bubbles(t) {   // a cluster of shiny bubbles; the biggest one smiles, little ones float up
    [[-46, 20, 34], [44, 26, 28], [0, 52, 22], [-60, -40, 18], [56, -36, 20]].forEach(([a, b, r], i) => { const yy = b + Math.sin(t * 1.5 + i) * 5;
      circ(a, yy, r, 'rgba(231,245,255,.75)', '#4dabf7', 3); x.beginPath(); x.arc(a, yy, r * .7, 3.6, 4.4); x.strokeStyle = '#fff'; x.lineWidth = 3; x.stroke(); });
    const yy = -6 + Math.sin(t * 1.2) * 6; circ(0, yy, 46, 'rgba(208,235,255,.8)', '#4dabf7', 4);
    x.beginPath(); x.arc(0, yy, 34, 3.5, 4.6); x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 5; x.stroke();
    x.beginPath(); x.arc(0, yy, 40, .2, 1.0); x.strokeStyle = 'rgba(204,93,232,.45)'; x.lineWidth = 4; x.stroke(); face(0, yy + 6, 1, t, .5); bub(t, 0, -40, 3, 50); },
  comb(t) { x.rotate(-.15 + Math.sin(t * 1.8) * .1);   // a friendly comb
    box(-96, -40, 192, 34, 14, '#f783ac', 4); for (let i = 0; i < 17; i++) box(-88 + i * 10.6, -10, 6, 48 - (i % 2) * 10, 3, '#faa2c1', 2);
    face(0, -24, .8, t, .9); },
  duck(t) { wave(t, 4);   // classic yellow bath duck (own design) bobbing on the water
    water(t, 46, 104);
    cut([[-70, 10], [-76, -10, -60, -16], [-30, -6], [40, -6], [70, -6, 66, 30], [40, 54, -20, 54], [-66, 44, -70, 10]], '#ffd43b', 4);
    cut([[-40, 6], [-16, -6, 6, 10], [-14, 26, -40, 6]], '#fcc419', 3);
    circ(36, -34, 32, '#ffd43b', INK, 4); cut([[60, -30], [92, -26], [64, -16]], '#ff922b', 3); eyes(30, -42, 46, -42, 4, t, .6); cheek(26, -26, 4.5); },
  elephant(t) {   // toy elephant watering can: water sprinkles from the trunk
    box(-60, -30, 110, 80, 36, '#b197fc', 4); ell(-62, -10, 24, 30, '#d0bfff', INK, 3);
    x.save(); x.translate(44, -10); x.rotate(-.4 + Math.sin(t * 1.6) * .1); box(0, -10, 50, 20, 10, '#b197fc', 3.5); circ(52, 0, 10, '#d0bfff', INK, 3); x.restore();
    for (let i = 0; i < 6; i++) { const k = (t * .8 + i / 6) % 1; circ(96 + k * 12 + (i % 3) * 4, -34 + k * 90, 3, '#4dabf7'); }
    eyes(4, -6, 26, -6, 4, t, .2); smile(14, 10, 7); cheek(-6, 6, 4); box(-50, 46, 18, 14, 6, '#9775fa', 3); box(20, 46, 18, 14, 6, '#9775fa', 3); },
  fish(t) { wave(t, 6, 1.3);   // wind-up fish with a turning key
    x.save(); x.translate(64, 0); x.rotate(Math.sin(t * 6) * .4); cut([[0, 0], [30, -26], [26, 0], [30, 26]], '#ff8787', 3.5); x.restore();
    ell(0, 0, 70, 44, '#ff922b', INK, 4); for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(-10 + i * 22, 0, 16, -1.1, 1.1); st(2.5); x.stroke(); }
    x.save(); x.translate(10, -44); x.rotate(t * 2); box(-16, -6, 32, 12, 6, '#ffd43b', 3); x.restore(); box(6, -48, 8, 8, 2, '#ced4da', 2);
    eyes(-40, -8, -40, -8, 5, t, .4); smile(-46, 14, 8); },
  goggles(t) { x.rotate(Math.sin(t * 1.5) * .06);   // swimming goggles with eyes peeking through
    x.beginPath(); x.moveTo(-104, 0); x.quadraticCurveTo(0, -60, 104, 0); st(8); x.strokeStyle = '#1c7ed6'; x.stroke();
    [-40, 40].forEach(d => { ell(d, 4, 36, 28, 'rgba(165,216,255,.85)', INK, 6); });
    box(-8, -2, 16, 10, 4, '#1c7ed6', 2.5); eyes(-40, 6, 40, 6, 8, t, .3); smile(0, 44, 12, 3.5); bub(t, 74, -20, 3, 40); },
  hairbrush(t) { x.rotate(-.5 + Math.sin(t * 1.4) * .12);   // round hairbrush with bristles
    box(-12, 10, 24, 80, 12, '#e599f7', 3.5); ell(0, -30, 54, 48, '#cc5de8', INK, 4); ell(0, -30, 40, 34, '#f3d9fa', INK, 2.5);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) circ(-24 + c * 12, -50 + r * 13, 2.5, INK);
    face(0, 46, .6, t, 1.3); },
  island(t) { wave(t, 3, 1.2);   // little floating toy island with a palm tree and a sun
    water(t, 40, 104); ell(0, 40, 78, 24, '#ffe066', INK, 3.5);
    line([[10, 36], [6, -20], [-4, -56]], 8, '#a0673f'); [[-1, -.3], [1, .3], [-1, .6], [1, -.6]].forEach(([d, r]) => { x.save(); x.translate(-4, -58); x.rotate(r + d * .4 + Math.sin(t * 2) * .06); cut([[0, 0], [d * 30, -18, d * 60, 4], [d * 30, -4, 0, 0]], '#51cf66', 3); x.restore(); });
    circ(-16, -50, 6, '#a0673f'); circ(4, -50, 6, '#a0673f'); face(0, 32, .6, t, .7); starShape(64, -60, 18, '#ffd43b', 2.5, t * .3, 8); },
  jug(t) { x.rotate(Math.sin(t * 1.2) * .1 - .1);   // a little plastic jug pouring a stream of water
    x.beginPath(); x.arc(62, -6, 26, -1.2, 1.2); st(8); x.strokeStyle = '#1098ad'; x.stroke();
    cut([[-50, -60], [50, -60], [44, 64], [-44, 64]], '#3bc9db', 4); cut([[-50, -60], [-80, -70], [-60, -44]], '#3bc9db', 3);
    for (let i = 0; i < 5; i++) { const k = (t * 1.2 + i / 5) % 1; circ(-80 - k * 6, -64 + k * 140, 4, '#74c0fc'); }
    line([[-38, 20], [38, 20]], 3, '#fff'); face(0, -14, .9, t, .1); },
  kitten(t) {   // Kiki-like kitten (own design) wrapped in a fluffy towel, ears wiggle
    cut([[-70, 80], [-80, 10, -40, -20], [40, -20], [80, 10, 70, 80]], '#ffc9c9', 4); for (let i = 0; i < 4; i++) line([[-60 + i * 40, 20], [-60 + i * 40, 76]], 2.5, '#ffa8a8');
    [-1, 1].forEach(d => { x.save(); x.translate(d * 30, -62); x.rotate(d * .3 + Math.sin(t * 3) * .1 * d); cut([[-14, 6], [0, -26], [14, 6]], '#ffa94d', 3); x.restore(); });
    circ(0, -34, 42, '#ffa94d', INK, 4); ell(0, -22, 20, 14, '#fff4e6'); eyes(-15, -40, 15, -40, 5, t, .8); circ(0, -26, 4, '#f06595'); smile(-6, -22, 6, 2.3); smile(6, -22, 6, 2.3);
    line([[-24, -26], [-50, -30]], 2); line([[24, -26], [50, -30]], 2); cut([[-42, 0], [0, 14, 42, 0], [0, 22, -42, 0]], '#ff8787', 3); },
  lighthouse(t) { wave(t, 2, 1.2);   // little floating toy lighthouse with a turning light
    water(t, 56, 104); const k = (Math.sin(t * 1.6) + 1) / 2;
    x.save(); x.globalAlpha *= .4 + .4 * k; cut([[0, -60], [-104, -84], [-104, -40]], '#fff3bf', 0); cut([[0, -60], [104, -84], [104, -40]], '#fff3bf', 0); x.restore();
    cut([[-34, 62], [-24, -40], [24, -40], [34, 62]], '#fff', 4); inside([[-34, 62], [-24, -40], [24, -40], [34, 62]], () => { [-14, 26].forEach(y => { x.fillStyle = '#ff6b6b'; x.fillRect(-40, y, 80, 20); }); });
    cut([[-34, 62], [-24, -40], [24, -40], [34, 62]], null, 4); box(-22, -72, 44, 32, 8, '#ffe066', 3.5); cut([[-28, -72], [0, -96], [28, -72]], '#ff6b6b', 3.5); face(0, 46, .6, t, 1.5); },
  mirror(t) {   // a round bathroom mirror, a little foggy, with a heart drawn in the mist
    box(-6, -96, 12, 16, 4, '#adb5bd', 2.5); circ(0, -4, 82, '#e9ecef', INK, 4); circ(0, -4, 70, '#e7f5ff', INK, 3);
    x.save(); x.beginPath(); x.arc(0, -4, 70, 0, 7); x.clip(); x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(-80, -80, 160, 160);
    const k = (t * .5) % 1; x.lineWidth = 10; x.strokeStyle = "#74c0fc"; x.lineCap = 'round'; x.setLineDash([140 * Math.min(1, k * 1.6), 400]); x.beginPath(); x.moveTo(0, -30); x.bezierCurveTo(-30, -62, -60, -24, 0, 14); x.bezierCurveTo(60, -24, 30, -62, 0, -30); x.stroke(); x.setLineDash([]); x.restore();
    face(0, 40, 1.6, t, .8); },
  nailbrush(t) { x.translate(Math.sin(t * 3) * 10, 0);   // a little nailbrush scrubbing to and fro with soapy bubbles
    box(-80, -30, 160, 50, 20, '#20c997', 4); for (let i = 0; i < 14; i++) box(-70 + i * 10.4, 20, 5, 22, 2, '#fff', 1.5); face(0, -6, .9, t, 1.1); bub(t, 60, 40, 3, 60); },
  octopus(t) { bob(t, 4, 1.6);   // squeezy toy octopus with wiggly arms
    for (let i = 0; i < 6; i++) { const a = -52 + i * 21; x.beginPath(); x.moveTo(a, 10); x.quadraticCurveTo(a + Math.sin(t * 2.5 + i) * 18, 50, a + Math.sin(t * 2 + i) * 10 - 4, 76); st(16); x.strokeStyle = INK; x.stroke(); x.lineWidth = 11; x.strokeStyle = '#f783ac'; x.stroke(); }
    ell(0, -16, 62, 56, '#f783ac', INK, 4); [[-30, -46], [24, -52], [36, -26]].forEach(([a, b]) => circ(a, b, 6, '#fcc2d7')); face(0, -6, 1.1, t, .9); },
  pyjamas(t) { x.rotate(Math.sin(t * 1.4) * .05);   // starry pyjamas on a hanger
    line([[0, -86], [0, -96]], 3); x.beginPath(); x.arc(0, -100, 6, 3.4, 0.4); st(3); x.stroke(); line([[-70, -60], [0, -86], [70, -60]], 4);
    const p = [[-30, -70], [30, -70], [80, -40], [66, -14], [40, -28], [40, 60], [-40, 60], [-40, -28], [-66, -14], [-80, -40]]; cut(p, '#74c0fc');
    inside(p, () => { for (let i = 0; i < 9; i++) starShape(-60 + (i % 3) * 50 + (Math.floor(i / 3) % 2) * 20, -46 + Math.floor(i / 3) * 34, 8, '#fff', 0); });
    cut(p, null); for (let i = 0; i < 3; i++) circ(0, -30 + i * 26, 4, '#ffd43b', INK, 2); face(0, 30, .7, t, 1.7); },
  queen(t) { wave(t, 3);   // rubber duck queen with a little golden crown
    water(t, 48, 104);
    cut([[-66, 14], [-72, -6, -56, -12], [-26, -2], [40, -2], [68, -2, 62, 32], [38, 56, -20, 56], [-62, 46, -66, 14]], '#ffa8a8', 4);
    circ(32, -30, 30, '#ffa8a8', INK, 4); cut([[56, -26], [86, -22], [58, -12]], '#ff922b', 3); eyes(26, -36, 42, -36, 4, t, .4); cheek(22, -22, 4.5);
    cut([[10, -56], [14, -82], [24, -66], [34, -86], [44, -66], [54, -82], [56, -56]], '#ffd43b', 3); circ(34, -68, 3.5, '#e03131'); },
  robe(t) { x.rotate(Math.sin(t * 1.2) * .05);   // fluffy bathrobe on a hook with a belt
    circ(0, -88, 8, '#adb5bd', INK, 2.5);
    const p = [[-24, -80], [24, -80], [74, -50], [62, -20], [46, -30], [56, 80], [-56, 80], [-46, -30], [-62, -20], [-74, -50]]; cut(p, '#fff');
    inside(p, () => { for (let r = 0; r < 12; r++) for (let c = 0; c < 10; c++) circ(-70 + c * 16 + (r % 2) * 8, -80 + r * 15, 2, 'rgba(116,192,252,.5)'); });
    cut(p, null); line([[-24, -80], [8, 20]], 3); line([[24, -80], [-8, 20]], 3); box(-60, 16, 120, 14, 6, '#74c0fc', 2.5);
    x.save(); x.translate(10, 30); x.rotate(Math.sin(t * 2) * .2); box(-4, 0, 10, 40, 4, '#74c0fc', 2.5); x.restore(); face(0, -10, .7, t, .6); },
  soap(t) { x.rotate(Math.sin(t * 1.6) * .08);   // a slippery bar of soap with bubbles
    box(-80, -36, 160, 80, 34, '#ffc9c9', 4); box(-60, -26, 120, 30, 15, '#ffe3e3', 0); heart(0, 28, .4, '#ff8787', 0); face(0, 0, 1, t, .2); bub(t, -50, -40, 3, 50); bub(t, 50, -40, 2, 50); },
  towel(t) {   // striped towel hanging on a rail, gently swaying
    box(-96, -80, 192, 12, 6, '#adb5bd', 3); const sw = Math.sin(t * 1.3) * 6;
    const p = [[-70, -74], [70, -74], [70 + sw, 70], [-70 + sw, 70]]; cut(p, '#ffd43b');
    inside(p, () => { [-30, 10, 50].forEach(y => { x.fillStyle = '#ff922b'; x.fillRect(-80, y, 170, 12); }); });
    cut(p, null); for (let i = 0; i < 9; i++) line([[-64 + i * 16 + sw, 70], [-64 + i * 16 + sw, 80]], 3, '#ff922b'); face(sw * .5, -46, .8, t, 1.4); },
  unicorn(t) { wave(t, 3, 1.3);   // floating toy unicorn with a rainbow mane
    water(t, 50, 104); ell(-6, 26, 64, 30, '#fff', INK, 4);
    ['#ff8787', '#ffd43b', '#69db7c', '#74c0fc'].forEach((c2, i) => { x.beginPath(); x.arc(20, -22, 34 - i * 6, 3.4, 5.4); st(7); x.strokeStyle = c2; x.stroke(); });
    ell(36, -18, 30, 26, '#fff', INK, 4); cut([[34, -40], [46, -84], [52, -38]], '#ffd43b', 3); eyes(42, -20, 42, -20, 4, t, .3); circ(58, -8, 3, '#ffa8a8'); smile(44, -6, 6); cheek(30, -8, 4);
    cut([[-66, 20], [-96, 0], [-90, 34]], '#b197fc', 3); },
  van(t) { wave(t, 3, 1.4);   // floating toy van (own design) with a smile
    water(t, 46, 104); box(-80, -40, 160, 74, 18, '#63e6be', 4); box(-60, -28, 50, 28, 6, '#e3fafc', 3); box(10, -28, 52, 28, 6, '#e3fafc', 3);
    circ(-46, 36, 14, INK); circ(46, 36, 14, INK); circ(-46, 36, 5, '#ced4da'); circ(46, 36, 5, '#ced4da'); eyes(28, -16, 46, -16, 3.5, t, 1.0); smile(36, 12, 9); circ(76, 10, 5, '#ffe066'); },
  washcloth(t) { x.rotate(Math.sin(t * 1.5) * .1);   // folded washcloth with a waving corner
    const k = Math.sin(t * 2) * 12; const p = [[-70, -60], [70, -60], [70, 60], [-70, 60]]; cut(p, '#99e9f2');
    inside(p, () => { for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if ((r + c) % 2) { x.fillStyle = 'rgba(255,255,255,.4)'; x.fillRect(-70 + c * 18, -60 + r * 16, 18, 16); } });
    cut(p, null); cut([[70, -60], [70, -60 + 40], [70 - 40 + k, -60 - k * .3]], '#66d9e8', 3); face(0, 6, 1, t, 1.6); },
  xylophone(t) {   // floating bath xylophone: the bars light up one after another
    box(-96, 30, 192, 18, 8, '#ced4da', 3); const on = Math.floor(t * 2.5) % 6;
    ['#ff6b6b', '#ff922b', '#ffd43b', '#69db7c', '#4dabf7', '#9775fa'].forEach((c2, i) => { const h = 90 - i * 10, yy = on === i ? -4 : 0; box(-90 + i * 31, -h / 2 - 4 + yy, 26, h, 6, c2, 3); circ(-77 + i * 31, -h / 2 + 4 + yy, 3, '#fff'); circ(-77 + i * 31, h / 2 - 12 + yy, 3, '#fff'); });
    x.save(); x.translate(60, -64); x.rotate(-.6 + Math.sin(t * 5) * .25); line([[0, 0], [-30, 40]], 5, '#a0673f'); circ(0, 0, 9, '#e03131', INK, 2.5); x.restore(); face(-20, 64, .6, t, .2); },
  yacht(t) { wave(t, 4, 1.2);   // little toy sailing yacht with a flag
    water(t, 46, 104); cut([[-80, 20], [80, 20], [56, 50], [-56, 50]], '#e03131', 4); line([[0, 20], [0, -86]], 4);
    cut([[4, -80], [4, 10], [70 + Math.sin(t * 2) * 4, 10]], '#fff', 3.5); cut([[-4, -66], [-4, 10], [-60, 10]], '#d0ebff', 3.5);
    cut([[0, -86], [24, -80 + Math.sin(t * 4) * 3], [0, -74]], '#ffd43b', 2.5); face(0, 34, .6, t, .5); },
  zipper(t) {   // a wash bag with a zipper that opens and closes
    const k = (Math.sin(t * 1.5) + 1) / 2; cut([[-90, -30], [90, -30], [80, 60], [-80, 60]], '#ffa94d', 4);
    for (let i = 0; i < 16; i++) box(-84 + i * 10.6, -36, 6, 12, 2, '#adb5bd', 1.5);
    if (k > .1) { box(-84, -30, 168 * k, 10, 4, '#fff4e6', 0); }
    x.save(); x.translate(-84 + 168 * k, -30); box(-7, -6, 14, 14, 4, '#ced4da', 2.5); box(-4, 8, 8, 22, 4, '#ced4da', 2.5); x.restore();
    face(0, 16, 1, t, .1); },
};

const L = [
  ['Alligator', '#2f9e44', 'alligator', 'squeak'], ['Bubbles', '#1c7ed6', 'bubbles', 'bubbles'], ['Comb', '#d6336c', 'comb', 'scrub'], ['Duck', '#e0a800', 'duck', 'quack'],
  ['Elephant', '#7048e8', 'elephant', 'drip'], ['Fish', '#e8590c', 'fish', 'whirr'], ['Goggles', '#1971c2', 'goggles', 'boing'], ['Hairbrush', '#ae3ec9', 'hairbrush', 'scrub'],
  ['Island', '#2f9e44', 'island', 'splash'], ['Jug', '#1098ad', 'jug', 'pour'], ['Kitten', '#e8590c', 'kitten', 'meow'], ['Lighthouse', '#e03131', 'lighthouse', 'twinkle:A6'],
  ['Mirror', '#1971c2', 'mirror', 'twinkle:D7'], ['Nailbrush', '#0ca678', 'nailbrush', 'scrub'], ['Octopus', '#d6336c', 'octopus', 'squish'], ['Pyjamas', '#1c7ed6', 'pyjamas', 'yawn'],
  ['Queen', '#e0a800', 'queen', 'squeak'], ['Robe', '#1971c2', 'robe', 'swish'], ['Soap', '#e03131', 'soap', 'bubbles'], ['Towel', '#e8590c', 'towel', 'rustle'],
  ['Unicorn', '#7048e8', 'unicorn', 'twinkle:F#6'], ['Van', '#0ca678', 'van', 'beep'], ['Washcloth', '#1098ad', 'washcloth', 'drip'], ['Xylophone', '#e03131', 'xylophone', 'xylo'],
  ['Yacht', '#e03131', 'yacht', 'splash'], ['Zipper', '#e8590c', 'zipper', 'whoosh'],
];
const SAY = {};

// ---------- learning UI (fresh bathroom colours) ----------
function abcStrip(curIdx, k = 1) {
  if (TB || k <= 0) return;
  const w = 880, x0 = W / 2 - w / 2, step = w / 26;
  x.save(); x.globalAlpha *= k; x.fillStyle = 'rgba(255,255,255,.95)'; x.strokeStyle = INK; x.lineWidth = 3; rr(x0 - 10, 18, w + 20, 46, 22); x.fill(); x.stroke();
  x.textAlign = 'center'; x.textBaseline = 'middle';
  for (let i = 0; i < 26; i++) { const cx = x0 + step * (i + .5), on = i === curIdx, done = i < curIdx;
    if (on) circ(cx, 41, 18, '#d0ebff', INK, 2.5);
    x.font = C.FONT(on ? 28 : 21); x.fillStyle = on ? '#1971c2' : done ? INK : 'rgba(29,53,87,.4)'; x.fillText(ABC[i], cx, 43); }
  x.restore();
}
function bubbleTile(Lt, cx, cy, s, col, k, t) {   // a big shiny soap bubble with a rainbow shimmer; the letter in colour
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy + Math.sin(t * 1.5) * 4); const sc = s * (.6 + .4 * ease(k)) * (1 + Math.sin(t * 2.2) * .012); x.scale(sc, sc);
  x.fillStyle = 'rgba(0,0,0,.14)'; x.beginPath(); x.ellipse(0, 128, 96, 12, 0, 0, 7); x.fill();
  const g = x.createRadialGradient(-30, -40, 10, 0, 0, 116); g.addColorStop(0, 'rgba(255,255,255,.98)'); g.addColorStop(.7, 'rgba(231,245,255,.96)'); g.addColorStop(1, 'rgba(208,235,255,.96)');
  x.fillStyle = g; x.beginPath(); x.arc(0, 0, 112, 0, 7); x.fill(); x.lineWidth = 5; x.strokeStyle = '#4dabf7'; x.stroke();
  ['rgba(204,93,232,.35)', 'rgba(77,171,247,.35)', 'rgba(105,219,124,.35)'].forEach((c2, i) => { x.beginPath(); x.arc(0, 0, 104 - i * 6, .3 + i * .1 + t * .2, 1.3 + i * .1 + t * .2); x.strokeStyle = c2; x.lineWidth = 6; x.stroke(); });
  x.beginPath(); x.arc(0, 0, 90, 3.5, 4.4); x.strokeStyle = '#fff'; x.lineWidth = 10; x.lineCap = 'round'; x.stroke(); circ(-50, -70, 7, '#fff');
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = C.FONT('MW'.includes(Lt) ? 82 : 100); x.fillStyle = col; x.lineWidth = 6; x.strokeStyle = INK; x.lineJoin = 'round';
  x.strokeText(Lt + Lt.toLowerCase(), 0, 6); x.fillText(Lt + Lt.toLowerCase(), 0, 6);
  x.restore();
}
const FIT = { goggles: .9, alligator: .92, duck: .92, queen: .92, unicorn: .9, island: .92, comb: .9, xylophone: .9, robe: .92 };
function frame(name, cx, cy, k, t) {   // round porthole mirror with a chrome rim and little bolts
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy); const sc = (.6 + .4 * ease(k)) * .88; x.scale(sc, sc);
  x.fillStyle = 'rgba(0,0,0,.16)'; x.beginPath(); x.ellipse(0, 112, 96, 12, 0, 0, 7); x.fill();
  circ(0, 0, 106, '#dee2e6', INK, 4); circ(0, 0, 86, '#f8fbff', INK, 3);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + .2; circ(Math.cos(a) * 96, Math.sin(a) * 96, 5, '#adb5bd', INK, 1.5); }
  x.save(); x.beginPath(); x.arc(0, 0, 84, 0, 7); x.clip(); const fs = .74 * (FIT[name] || 1); x.scale(fs, fs); V[name](t); x.restore();
  x.beginPath(); x.arc(0, 0, 74, 3.7, 4.3); x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = 7; x.lineCap = 'round'; x.stroke();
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

// ---------- the bathroom ----------
const SHELF = 466;
function room(t) {
  x.fillStyle = '#e3fafc'; x.fillRect(0, 0, W, H);
  x.strokeStyle = 'rgba(102,217,232,.45)'; x.lineWidth = 2; for (let i = 0; i <= 24; i++) { x.beginPath(); x.moveTo(i * 42, 0); x.lineTo(i * 42, 336); x.stroke(); } for (let r = 0; r <= 8; r++) { x.beginPath(); x.moveTo(0, r * 42); x.lineTo(W, r * 42); x.stroke(); }
  for (let i = 0; i < 24; i += 3) for (let r = 1; r < 8; r += 3) { x.fillStyle = 'rgba(77,171,247,.18)'; x.fillRect(i * 42 + 2, r * 42 + 2, 38, 38); }
  // round frosty porthole window with falling snow (top centre-left, behind the cards)
  if (!TB) {
  const wx = 470, wy = 112, wr = 32;
  circ(wx, wy, wr + 9, "#fff", INK, 4);
  x.save(); x.beginPath(); x.arc(wx, wy, wr, 0, 7); x.clip();
  const g = x.createLinearGradient(0, wy - wr, 0, wy + wr); g.addColorStop(0, '#5c7cfa'); g.addColorStop(1, '#bac8ff'); x.fillStyle = g; x.fillRect(wx - wr, wy - wr, wr * 2, wr * 2);
  x.fillStyle = '#f8f9fa'; x.beginPath(); x.moveTo(wx - wr, wy + 20); x.quadraticCurveTo(wx, wy + 10, wx + wr, wy + 22); x.lineTo(wx + wr, wy + wr); x.lineTo(wx - wr, wy + wr); x.fill();
  circ(wx + 14, wy - 16, 7, "#fff9db");
  for (let i = 0; i < 16; i++) { const px = wx - wr + (hash(i + 30) * wr * 2 + Math.sin(t * .7 + i) * 8 + wr * 2) % (wr * 2), py = wy - wr + (hash(i + 8) * wr * 2 + t * (10 + hash(i) * 8)) % (wr * 2); circ(px, py, 1.6 + hash(i) * 1.4, 'rgba(255,255,255,.95)'); }
  x.restore();
  }
  // towel rail with striped towels (left) and a little shelf with bottles (right)
  box(28, 112, 180, 10, 5, '#adb5bd', 2.5);
  [[44, '#ffc9c9', '#ff8787'], [126, '#b2f2bb', '#51cf66']].forEach(([px, c1, c2], i) => { const sw = Math.sin(t * .9 + i) * 3;
    box(px, 116, 66, 150 + sw, 6, c1, 3); x.fillStyle = c2; x.fillRect(px + 2, 236 + sw, 62, 10); x.fillRect(px + 2, 252 + sw, 62, 5); });
  box(760, 150, 170, 12, 5, '#c68b4f', 2.5);
  [[774, '#ff8787', 50], [812, '#ffd43b', 38], [846, '#74c0fc', 56], [884, '#b197fc', 44]].forEach(([px, c2, h]) => { box(px, 150 - h, 28, h, 8, c2, 2.5); box(px + 8, 150 - h - 10, 12, 12, 3, '#fff', 2); });

  // skirting + floor tiles
  x.fillStyle = '#fff'; x.fillRect(0, 336, W, 14); x.strokeStyle = 'rgba(29,53,87,.45)'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(0, 336); x.lineTo(W, 336); x.moveTo(0, 350); x.lineTo(W, 350); x.stroke();
  x.fillStyle = '#d0ebff'; x.fillRect(0, 350, W, H - 350);
  for (let r = 0; r < 7; r++) for (let i = 0; i < 20; i++) if ((r + i) % 2) { x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(i * 48, 350 + r * 32, 48, 32); }
  // rising room bubbles (periodic)
  for (let i = 0; i < 9; i++) { const k = ((t * .05 + hash(i + 3)) % 1), px = 200 + hash(i + 11) * 560 + Math.sin(t * .8 + i) * 12, py = 340 - k * 300;
    x.save(); x.globalAlpha = Math.sin(k * Math.PI) * .7; circ(px, py, 5 + hash(i) * 6, 'rgba(231,245,255,.6)', '#74c0fc', 1.5); x.restore(); }
}
function shelfFront() {   // the long bath-mat ledge at the front where tiny copies land
  box(480 - 214, SHELF - 6, 428, 58, 18, '#fff', 3); box(480 - 202, SHELF + 2, 404, 42, 14, '#a5d8ff', 2.5);
  for (let i = 0; i < 25; i++) circ(480 - 192 + i * 16, SHELF + 23, 2.2, 'rgba(255,255,255,.8)');
}
function friends(c, lift = () => 0, xs = {}) {
  ORDER.forEach((k, i) => { const [px, sc, fl] = FR[k]; const p = xs[k] !== undefined ? xs[k] : px;
    S.actor(ANI[k], p, !!(xs[k] !== undefined && xs.moving), say(c, k), sc, { flip: fl, blinkOff: i * .8, phase: i, lift: lift(k, i) }); });
}
const SLOT = i => { const r = Math.floor(i / 13), cc = i % 13; return [480 - 6 * 30 + cc * 30, SHELF + 12 + r * 21]; };
function shelfRow(t, n, landK = 1) {
  if (TB) n = 26;
  for (let i = 0; i < n; i++) {
    const [cx, cy] = SLOT(i), k = i === n - 1 ? landK : 1; if (k <= 0) continue;
    const s = .11, e = ease(k);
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
  if (snd) abcSfx.push([s + 2.0, snd, { squeak: .3, bubbles: .4, scrub: .35, quack: .3, drip: .4, whirr: .25, boing: .3, splash: .3, pour: .3, meow: .3, squish: .3, yawn: .3, swish: .25, rustle: .25, beep: .25, xylo: .35, whoosh: .25 }[snd] ?? .36]);
  abcSfx.push([s + 3.7, 'pop', .16, (SLOT(i)[0] - 480) / 500]);
  const txt = SAY[i] || `${ABC[i]} is for ${word}!`;
  abcSays.push([who, txt, s + 1.4, s + 4.5, BXW[who], BY, txt.length > 26 ? 22 : txt.length > 20 ? 24 : 28]);
});
const DY = TB ? 30 : 0;

St.episode({
  title: ['Bath Time ABC', 74], sub: 'with The Big Four', accent: '#1971c2', cardBg: '#e7f5ff',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'bathabc', shift: 0 },
  thumb: ['Bath Time ABC', 'with The Big Four'],
  shots: [
    // 1 – the Big Four come into the bathroom
    { d: INTRO, draw: (u, c) => {
        room(c.t); shelfFront();
        const k = ease(clamp((u - 1) / 4)), mv = u > 1 && u < 5;
        const xs = { elephant: lerp(-120, FR.elephant[0], k), lion: lerp(-60, FR.lion[0], k), rhino: lerp(1020, FR.rhino[0], k), buffalo: lerp(1080, FR.buffalo[0], k), moving: mv };
        friends(c, (kk, i) => u > 9 && u < 10.4 ? hop(c.t + i, 4, 6) : 0, xs);
        abcStrip(-1, clamp((u - 9.4) / .6));
      },
      says: [['elephant', "Splish, splash! Bath time!", 5.4, 8.6, 220, BY + 40, 28], ['lion', "Let's find the bath ABC!", 8.9, 11.6, 260, BY + 40, 26]],
      big: [['A to Z!', 9.4, 11.6, 480, 260, 66, '#1971c2']],
      sfx: [[1.2, 'drip', .35], [3.0, 'tiptoe', .3], [5.4, 'splash', .3], [8.9, 'roar', .18], [9.4, 'arp', .4]] },

    // 2 – A to Z
    { d: ABC_D, draw: (u, c) => {
        const i = Math.min(25, Math.floor(u / SEG)), v = u - i * SEG, [word, col, obj] = L[i], who = WHO(i);
        room(c.t); shelfFront();
        const out = clamp((SEG - .35 - v) / .35);
        shelfRow(c.t, i + (v > 3.2 ? 1 : 0), clamp((v - 3.2) / .7));
        friends(c, (k, j) => k === who && v > 3.4 && v < 4.4 ? hop(c.t + j, 4.5, 8) : 0);
        abcStrip(i);
        bubbleTile(ABC[i], 345, 248 + DY, .6, col, clamp((v - .4) / .45) * out, c.t);
        frame(obj, 608, 244 + DY, clamp((v - .8) / .45) * out, c.t);
        wordCard(word, 476, 384 + DY, col, clamp((v - 1.1) / .4) * out);
      },
      says: TB ? [] : abcSays, sfx: abcSfx },

    // 3 – recap: 26 tiles light up one by one
    { d: 18, draw: (u, c) => {
        room(c.t); shelfFront(); friends(c);
        x.fillStyle = 'rgba(231,245,255,.96)'; x.fillRect(0, 0, W, 540);
        C.bigText('Bath time from A to Z!', W / 2, 66, win(u, .3, 17.6, .4), 46, '#1971c2');
        for (let i = 0; i < 26; i++) { const r = Math.floor(i / 9), cc = i % 9, n = r === 2 ? 8 : 9;
          const cx = W / 2 + (cc - (n - 1) / 2) * 96, cy = 164 + r * 104, t0 = 1.6 + i * .5, k = clamp((u - t0) / .3), on = u >= t0 && u < t0 + .5;
          x.save(); x.globalAlpha = .25 + .75 * k; x.translate(cx, cy); const sc = on ? 1.12 : 1; x.scale(sc, sc);
          if (on) circ(0, 0, 50, 'rgba(116,192,252,.6)');
          x.fillStyle = k > 0 ? '#fff' : '#eeeeee'; x.strokeStyle = INK; x.lineWidth = 3; rr(-40, -44, 80, 88, 14); x.fill(); x.stroke();
          x.fillStyle = k > 0 ? L[i][1] : '#bbbbbb'; rr(-40, -44, 80, 30, 14); x.fill(); x.fillRect(-40, -26, 80, 12); rr(-40, -44, 80, 88, 14); x.stroke();
          x.font = C.FONT(26); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ABC[i], 0, -27);
          if (k > 0) { x.save(); x.beginPath(); x.rect(-38, -12, 76, 54); x.clip(); x.translate(0, 15); x.scale(.25, .25); V[L[i][2]](c.t); x.restore(); }
          x.restore(); }
        C.bigText('Well done!', W / 2, 488, win(u, 15.2, 17.8, .3), 46, '#1c7ed6');
      },
      sfx: Array.from({ length: 26 }, (_, i) => [1.6 + i * .5, `chime:${CHIME[i % 7]}`, .3]).concat([[15.2, 'cheer', .4]]) },

    // 4 – goodbye: the friends wave and walk off before the subscribe pill
    { d: 13, draw: (u, c) => {
        room(c.t); shelfFront(); shelfRow(c.t, 26);
        const off = ease(clamp((u - 4.6) / 1.8)), mv = u > 4.6 && u < 6.4;
        const xs = off > 0 ? { elephant: lerp(FR.elephant[0], -170, off), lion: lerp(FR.lion[0], -130, off), rhino: lerp(FR.rhino[0], 1090, off), buffalo: lerp(FR.buffalo[0], 1130, off), moving: mv } : {};
        friends(c, (k, i) => u > 2.6 && u < 4.6 ? hop(c.t + i * .4, 4, 10) : 0, xs);
      },
      says: [['buffalo', 'Squeaky clean!', .4, 2.9, 780, BY + 40, 28], ['rhino', 'Good night, friends!', 3.0, 5.4, 700, BY + 40, 28]],
      sfx: [[.3, 'bubbles', .35], [3.0, 'laugh', .3], [4.0, 'twinkle', .3]] },
  ],
});
