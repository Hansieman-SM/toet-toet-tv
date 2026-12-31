// Learning series #53 (learn/THEMES.md #51) – ABC #18: Playground ABC with Little Truck Toet.
// A crisp, sunny winter morning in a little snowy park playground: pale-blue sky, snowy hills with pines, a wooden fence, a red
// slide, a swing frame, a sandpit with a snow cap and a little climbing house. Little Truck Toet (electric) and Kiki the kitten
// come to play. Per letter (5 s): alphabet strip at the top, the letter on a wooden SWING SEAT that swings gently on two ropes,
// a big colourful TYRE SWING ring that shows an original, gently moving playground thing (all with a friendly face), and a word
// card with the coloured first letter; Toet says "A is for Acorn!", a soft chime + a matching little sound.
// Letters: Acorn, Ball, Carousel, Dog, Elephant (spring rider), Flag, Gate, Hopscotch, Icicle, Jump rope, Kite, Ladder,
// Monkey bars, Nest, Owl, Pinwheel, Quail, Robin, Slide, Tunnel, Umbrella, Volleyball, Wagon, Xylophone (outdoor music panel),
// Yo-yo, Zip line. Recap: 26 tiles light up one by one, "Well done!"; goodbye: Kiki and Toet leave before the subscribe pill.
// New music: playabc_long (lib/audio_playabc.py – SAMPLED: bright 6/8 in A, recorder + glockenspiel lead, banjo-picked chords,
// tuba bass, tambourine + claves).
const C = require('../lib/common'), T = require('../lib/toet'), K = require('../lib/kiki');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, ell, hash, INK } = C;

const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SEG = 5, BX = 210, ROAD = T.ROAD;
const CHIME = ['A5', 'B5', 'C#6', 'E6', 'F#6', 'A6', 'B6'];
const TB = !!process.env.THUMBBG;

// ---------- helpers ----------
const st = (lw = 3.5) => { x.lineWidth = lw; x.strokeStyle = INK; x.lineJoin = 'round'; x.lineCap = 'round'; };
const box = (a, b, w, h, r, col, lw = 3.5) => { x.fillStyle = col; st(lw); rr(a, b, w, h, r); x.fill(); if (lw) x.stroke(); };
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
function heart(cx, cy, s, col, lw = 3) { x.save(); x.translate(cx, cy); x.scale(s, s); x.beginPath(); x.moveTo(0, 14); x.bezierCurveTo(-30, -6, -16, -30, 0, -14); x.bezierCurveTo(16, -30, 30, -6, 0, 14); x.closePath(); x.fillStyle = col; x.fill(); if (lw) { x.lineWidth = lw / s; x.strokeStyle = INK; x.lineJoin = 'round'; x.stroke(); } x.restore(); }
const snowGround = (y = 70, w = 104) => { cut([[-w, y], [-w * .5, y - 8, 0, y - 4], [w * .5, y, w, y - 6], [w, y + 40], [-w, y + 40]], '#f1f6ff', 3); };
function bird(cx, cy, s, body, belly, t, off = 0, beak = '#ffa94d') {   // a little round bird (robin / quail / nest chicks)
  x.save(); x.translate(cx, cy); x.scale(s, s);
  cut([[-30, 0], [-58, -10], [-50, 8]], body, 3); ell(0, 0, 36, 30, body, INK, 3.5); ell(10, 8, 22, 18, belly, null, 0);
  x.save(); x.translate(-6, 0); x.rotate(Math.sin(t * 2 + off) * .15); ell(-6, 0, 16, 11, body, INK, 2.5); x.restore();
  cut([[32, -6], [48, -2], [32, 4]], beak, 2.5); eyes(16, -10, 16, -10, 4.5, t, off); cheek(20, 2, 4);
  line([[-4, 28], [-4, 38]], 3, '#e8590c'); line([[8, 28], [8, 38]], 3, '#e8590c');
  x.restore();
}

// ---------- 26 original playground things (centred on 0,0, inside about ±100 x ±85) ----------
const V = {
  acorn(t) { x.rotate(Math.sin(t * 1.6) * .12);   // a round acorn with a knobbly cap and a little stalk
    ell(0, 14, 56, 62, '#d9a066', INK, 4); ell(-18, 0, 10, 26, 'rgba(255,255,255,.3)', null, 0);
    cut([[-66, -22], [-60, -66, 0, -68], [60, -66, 66, -22], [0, -8, -66, -22]], '#8c5a2b', 4);
    for (let i = 0; i < 5; i++) line([[-46 + i * 23, -30], [-40 + i * 23, -52]], 2.5, '#6b4219');
    line([[0, -66], [8, -88]], 6, '#6b4219'); face(0, 24, 1, t, .2); },
  ball(t) { x.translate(0, -Math.abs(Math.sin(t * 2.6)) * 18);   // a bouncy beach-style ball with coloured panels
    ell(0, 82 + Math.abs(Math.sin(t * 2.6)) * 18, 50, 8, 'rgba(0,0,0,.12)', null, 0);
    circ(0, 0, 66, '#fff', INK, 4);
    x.save(); x.beginPath(); x.arc(0, 0, 66, 0, 7); x.clip(); ['#ff6b6b', '#ffd43b', '#4dabf7'].forEach((c2, i) => { x.fillStyle = c2; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 70, i * 2.1 + t * .3, i * 2.1 + 1.05 + t * .3); x.closePath(); x.fill(); }); x.restore();
    circ(0, 0, 66, null, INK, 4); circ(0, 0, 10, '#fff', INK, 2.5); face(0, 26, .9, t, .6); },
  carousel(t) {   // a little merry-go-round turning slowly
    ell(0, 54, 96, 22, '#ced4da', INK, 3.5); ell(0, 46, 92, 20, '#ff8787', INK, 3.5);
    const a = t * .9; for (let i = 0; i < 6; i++) { const ang = a + i / 6 * Math.PI * 2, px = Math.cos(ang) * 80, py = 46 + Math.sin(ang) * 16; if (Math.sin(ang) < 0) line([[px, py], [px * .2, -52]], 4, '#fab005'); }
    line([[0, 46], [0, -58]], 8, '#868e96'); cut([[-60, -50], [0, -88], [60, -50]], '#ffd43b', 3.5);
    for (let i = 0; i < 6; i++) { const ang = a + i / 6 * Math.PI * 2, px = Math.cos(ang) * 80, py = 46 + Math.sin(ang) * 16; if (Math.sin(ang) >= 0) line([[px, py], [px * .2, -52]], 4, '#fab005'); }
    face(0, -66, .7, t, .4); },
  dog(t) {   // a little puppy in a stripy winter coat, tail wags
    x.save(); x.translate(-56, 4); x.rotate(-.6 + Math.sin(t * 7) * .35); box(-6, -36, 12, 38, 6, '#e8b07a', 3); x.restore();
    ell(-10, 20, 54, 34, '#e8b07a', INK, 4); inside([[-64, -14], [44, -14], [44, 54], [-64, 54]], () => { for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? '#ff8787' : '#4dabf7'; x.fillRect(-50 + i * 20, -16, 20, 70); } });
    ell(-10, 20, 54, 34, null, INK, 4);
    [-44, -20, 10, 30].forEach(a => box(a - 7, 44, 14, 24, 6, '#e8b07a', 3));
    circ(42, -26, 34, '#f2c48d', INK, 4); [-1, 1].forEach(d => { x.save(); x.translate(42 + d * 30, -32); x.rotate(d * .3 + Math.sin(t * 3) * .1 * d); ell(0, 14, 11, 22, '#a0673f', INK, 3); x.restore(); });
    eyes(32, -32, 54, -32, 4.5, t, .3); circ(44, -18, 6, INK); smile(44, -12, 7); cheek(26, -16, 4); cheek(62, -16, 4); },
  elephant(t) { x.rotate(Math.sin(t * 2.2) * .12);   // elephant spring rider rocking on its spring
    for (let i = 0; i < 4; i++) ell(-6, 62 + i * 8, 22, 6, null, '#868e96', 5); box(-50, 90, 90, 8, 4, '#adb5bd', 2.5);
    [-44, -22, 6, 26].forEach(a => box(a - 8, 30, 16, 28, 6, '#9775fa', 3));
    ell(-12, 12, 58, 36, '#9775fa', INK, 4); x.save(); x.translate(-68, 6); x.rotate(Math.sin(t * 5) * .3); line([[0, 0], [-14, 14]], 4); x.restore();
    box(-34, -32, 44, 12, 5, '#ffd43b', 2.5);
    x.save(); x.translate(76, -18); x.rotate(.2 + Math.sin(t * 2) * .15); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(26, 30, 14, 56); st(20); x.stroke(); x.strokeStyle = '#9775fa'; x.lineWidth = 13; x.stroke(); x.restore();
    circ(50, -24, 36, '#9775fa', INK, 4); ell(26, -22, 22, 30, '#d0bfff', INK, 3);
    eyes(58, -32, 58, -32, 5, t, .8); smile(62, -12, 7); cheek(48, -12, 4.5); },
  flag(t) {   // a waving flag on the top of the climbing house
    line([[-60, 86], [-60, -86]], 7, '#868e96'); circ(-60, -88, 7, '#ffd43b', INK, 2.5);
    const w = k => Math.sin(t * 3 - k * 3) * 10;
    cut([[-56, -78], [0, -78 + w(.3)], [70, -76 + w(1)], [70, -10 + w(1)], [0, -14 + w(.3)], [-56, -14]], '#ff6b6b', 4);
    heart(10, -46 + w(.5) * .6, .5, '#fff', 2); face(10, -46 + w(.5) * .6 + 26, .55, t, .6); },
  gate(t) {   // a little wooden garden gate that swings open and shut
    box(-96, -70, 16, 150, 4, '#c68b4f', 3.5); box(80, -70, 16, 150, 4, '#c68b4f', 3.5); circ(-88, -74, 9, '#fff', INK, 2.5); circ(88, -74, 9, '#fff', INK, 2.5);
    const op = (Math.sin(t * 1.4) + 1) / 2 * .5; x.save(); x.translate(-80, 0); x.scale(1 - op, 1);
    for (let i = 0; i < 5; i++) cut([[8 + i * 32, -40], [22 + i * 32, -56], [36 + i * 32, -40], [36 + i * 32, 66], [8 + i * 32, 66]], '#e3b37a', 3);
    box(4, -20, 160, 14, 4, '#c68b4f', 3); box(4, 36, 160, 14, 4, '#c68b4f', 3); x.restore();
    snowGround(74, 104); face(0, 10, .9, t, .1); },
  hopscotch(t) {   // a chalk hopscotch on the path with a hopping pebble
    x.save(); x.transform(1, 0, -.3, .6, 0, 20);
    const sq = [[-30, 80], [-30, 20], [-70, -40], [10, -40], [-30, -100], [-70, -160], [10, -160]];
    sq.forEach(([a, b], i) => { box(a, b, 60, 58, 4, i % 2 ? '#fff3bf' : '#e7f5ff', 3); x.font = C.FONT(30); x.fillStyle = '#1c7ed6'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(i + 1), a + 30, b + 30); });
    x.restore();
    const k = (t * .7) % 1, hp = Math.abs(Math.sin(k * Math.PI * 4)) * 26; circ(40, 30 - k * 90 - hp, 12, '#adb5bd', INK, 3); eyes(36, 28 - k * 90 - hp, 44, 28 - k * 90 - hp, 2, t, 1); },
  icicle(t) {   // three icicles hanging from a snowy roof edge, a drop forms and falls
    box(-100, -86, 200, 20, 8, '#fff', 3);
    [[-50, 70], [0, 120], [46, 84]].forEach(([a, h]) => cut([[a - 22, -68], [a + 22, -68], [a, -68 + h]], '#d0ebff', 3.5));
    x.save(); x.globalAlpha *= .6; line([[-6, -56], [-2, 10]], 4, '#fff'); x.restore();
    const k = (t * .5) % 1; circ(0, 54 + k * 40, 5 + (k < .3 ? k * 6 : 2), '#74c0fc');
    face(0, -30, .8, t, .5); },
  jumprope(t) {   // a skipping rope turning with two wooden handles
    const a = t * 3, ry = Math.sin(a) * 60;
    box(-98, -20, 16, 44, 8, '#ff922b', 3); box(82, -20, 16, 44, 8, '#ff922b', 3);
    x.beginPath(); x.moveTo(-90, -20); x.quadraticCurveTo(0, -20 + ry * 2, 90, -20); st(9); x.stroke(); x.strokeStyle = '#f783ac'; x.lineWidth = 5; x.stroke();
    face(0, 54, .8, t, .7); },
  kite(t) { x.translate(Math.sin(t * 1.1) * 8, Math.cos(t * 1.3) * 6); x.rotate(Math.sin(t * 1.1) * .1);   // a diamond kite with a bow tail
    cut([[0, -86], [60, -10], [0, 60], [-60, -10]], '#4dabf7', 4); inside([[0, -86], [60, -10], [0, 60], [-60, -10]], () => { x.fillStyle = '#ffd43b'; x.fillRect(-70, -10, 70, 80); x.fillRect(0, -90, 70, 80); });
    cut([[0, -86], [60, -10], [0, 60], [-60, -10]], null, 4); line([[0, -86], [0, 60]], 2.5); line([[-60, -10], [60, -10]], 2.5);
    for (let i = 0; i < 3; i++) { const yy = 72 + i * 16, xx = Math.sin(t * 2 + i) * 10; cut([[xx - 10, yy - 6], [xx + 10, yy + 6], [xx + 10, yy - 6], [xx - 10, yy + 6]], ['#ff6b6b', '#69db7c', '#b197fc'][i], 2); }
    face(0, -28, .8, t, .9); },
  ladder(t) {   // a little wooden ladder leaning, rungs light up one by one
    x.rotate(.1); const on = Math.floor(t * 2) % 5;
    box(-56, -90, 14, 180, 6, '#c68b4f', 3); box(42, -90, 14, 180, 6, '#c68b4f', 3);
    for (let i = 0; i < 5; i++) box(-44, 60 - i * 34, 88, 12, 5, on === i ? '#ffd43b' : '#e3b37a', 3);
    face(0, -78, .6, t, .3); },
  monkeybars(t) {   // monkey bars with a toy monkey swinging along (own design)
    line([[-96, 86], [-80, -60]], 8, '#40c057'); line([[96, 86], [80, -60]], 8, '#40c057'); box(-86, -66, 172, 10, 5, '#69db7c', 3);
    for (let i = 0; i < 6; i++) circ(-70 + i * 28, -61, 5, '#ffd43b', INK, 2);
    const k = (Math.sin(t * 1.2) + 1) / 2, mx = -60 + k * 120, sw = Math.sin(t * 4) * .3;
    x.save(); x.translate(mx, -58); x.rotate(sw); line([[0, 0], [0, 30]], 6, '#a0673f'); ell(0, 52, 20, 24, '#a0673f', INK, 3); circ(0, 22, 18, '#c68b4f', INK, 3); ell(0, 26, 12, 9, '#f2c48d', null, 0); eyes(-6, 18, 6, 18, 3, t, .2); smile(0, 26, 4, 2); x.restore(); },
  nest(t) {   // a twiggy nest on a branch with two chicks peeping
    line([[-100, 40], [100, 30]], 10, '#8c5a2b');
    [[-26, 1.4], [26, 2.1]].forEach(([a, sp], i) => { const up = Math.max(0, Math.sin(t * sp + i)) * 8; circ(a, 4 - up, 22, '#ffe066', INK, 3); cut([[a + 16, 0 - up], [a + 32, 4 - up], [a + 16, 10 - up]], '#ff922b', 2); eyes(a - 6, -2 - up, a + 6, -2 - up, 3, t, i); });
    cut([[-74, 0], [74, 0], [56, 46], [-56, 46]], '#c68b4f', 4); for (let i = 0; i < 6; i++) line([[-66 + i * 22, 6], [-50 + i * 22, 40]], 2.5, '#8c5a2b');
    for (let i = 0; i < 5; i++) line([[-60 + i * 26, 20], [-40 + i * 26, 12]], 2, '#a0673f'); },
  owl(t) {   // a fluffy owl on a fence post, head tilts
    box(-26, 50, 52, 46, 4, '#c68b4f', 3); x.rotate(Math.sin(t * 1.2) * .08);
    ell(0, -6, 52, 60, '#b08968', INK, 4); ell(0, 14, 34, 38, '#e6ccb2', null, 0);
    cut([[-40, -50], [-30, -82], [-14, -56]], '#b08968', 3); cut([[40, -50], [30, -82], [14, -56]], '#b08968', 3);
    circ(-20, -28, 18, '#fff', INK, 3); circ(20, -28, 18, '#fff', INK, 3); eyes(-20, -28, 20, -28, 7, t, .5); cut([[-6, -12], [6, -12], [0, 0]], '#ff922b', 2.5);
    for (let i = 0; i < 3; i++) smile(-14 + i * 14, 20, 6, 2); },
  pinwheel(t) {   // a spinning paper pinwheel on a stick
    line([[0, 0], [0, 90]], 7, '#40c057'); x.save(); x.rotate(t * 2.4);
    ['#ff6b6b', '#ffd43b', '#4dabf7', '#69db7c'].forEach((c2, i) => { x.save(); x.rotate(i * Math.PI / 2); cut([[0, 0], [0, -78], [44, -40]], c2, 3.5); x.restore(); }); x.restore();
    circ(0, 0, 14, '#fff', INK, 3); eyes(-4, -2, 4, -2, 2, t, .2); },
  quail(t) { x.translate(Math.sin(t * 1.5) * 16, 0);   // a round little quail with a head plume, walking
    bird(0, 10, 1.5, '#a0673f', '#f2c48d', t, .4, '#495057');
    x.save(); x.translate(18, -38); x.rotate(-.3 + Math.sin(t * 3) * .15); line([[0, 0], [8, -22]], 3); ell(10, -26, 6, 8, INK, null, 0); x.restore(); },
  robin(t) { x.translate(0, -Math.abs(Math.sin(t * 2)) * 10);   // a robin redbreast hopping on a snowy branch
    line([[-100, 54], [100, 48]], 8, '#8c5a2b'); cut([[-60, 46], [0, 38, 60, 44], [60, 52], [-60, 54]], '#fff', 2);
    bird(0, 0, 1.6, '#a0673f', '#ff6b6b', t, .1); },
  slide(t) {   // a red slide with a little ball sliding down again and again
    box(40, -86, 16, 170, 4, '#868e96', 3); for (let i = 0; i < 5; i++) box(40, -70 + i * 32, 52, 8, 3, '#adb5bd', 2.5); box(76, -86, 16, 170, 4, '#868e96', 3);
    cut([[40, -86], [-20, -10, -96, 70], [-96, 86], [-70, 86], [-6, 6, 56, -70]], '#ff6b6b', 4);
    const k = (t * .5) % 1, sx = lerp(40, -86, k), sy = lerp(-80, 70, k * k * .3 + k * .7) - 14; circ(sx, sy, 12, '#ffd43b', INK, 3);
    face(-30, 20, .6, t, .6); },
  tunnel(t) {   // a crawling tunnel with rings of colour, a little light at the end
    ell(-70, 0, 26, 56, '#ffd43b', INK, 4);
    cut([[-70, -56], [70, -56], [70, 56], [-70, 56]], '#69db7c', 0);
    for (let i = 0; i < 4; i++) { x.fillStyle = ['#69db7c', '#4dabf7', '#ff922b', '#e599f7'][i]; x.fillRect(-70 + i * 35, -56, 35, 112); }
    line([[-70, -56], [70, -56]], 4); line([[-70, 56], [70, 56]], 4); ell(70, 0, 26, 56, '#2b2b44', INK, 4); ell(70, 0, 16, 40, '#4c4c6a', null, 0);
    const pk = (Math.sin(t * 1.2) + 1) / 2; eyes(64, -8, 78, -8, 3.5 * pk + .5, t, .3); face(-10, 0, .9, t, .8); },
  umbrella(t) { x.rotate(Math.sin(t * 1.4) * .1);   // a striped umbrella with snowflakes landing on it
    cut([[-96, 0], [-90, -84, 0, -86], [90, -84, 96, 0], [72, -10, 48, 0], [24, -10, 0, 0], [-24, -10, -48, 0], [-72, -10, -96, 0]], '#ff8787', 4);
    inside([[-96, 0], [-90, -84, 0, -86], [90, -84, 96, 0], [-96, 0]], () => { [-60, 12].forEach(a => { x.fillStyle = '#fff'; x.beginPath(); x.moveTo(0, -86); x.lineTo(a, 0); x.lineTo(a + 48, 0); x.closePath(); x.fill(); }); });
    line([[0, -86], [0, 70]], 5); x.beginPath(); x.arc(-14, 70, 14, 0, Math.PI); st(5); x.stroke();
    for (let i = 0; i < 4; i++) { const k = (t * .4 + i / 4) % 1; circ(-80 + i * 50, -120 + k * 100, 4, '#fff', '#74c0fc', 1.5); }
    face(0, -36, .8, t, .2); },
  volleyball(t) { x.rotate(t * .8);   // a soft volleyball with coloured curved panels, rolling
    circ(0, 0, 70, '#fff', INK, 4);
    x.save(); x.beginPath(); x.arc(0, 0, 68, 0, 7); x.clip();
    [['#ffd43b', 0], ['#4dabf7', 2.1], ['#ff8787', 4.2]].forEach(([c2, r]) => { x.save(); x.rotate(r); x.beginPath(); x.arc(-62, 0, 62, -1.2, 1.2); x.strokeStyle = c2; x.lineWidth = 30; x.stroke(); x.beginPath(); x.arc(-62, 0, 77, -1, 1); st(3); x.stroke(); x.restore(); });
    x.restore(); circ(0, 0, 70, null, INK, 4); x.rotate(-t * .8); circ(0, 6, 26, 'rgba(255,255,255,.9)'); face(0, 4, 1, t, .4); },
  wagon(t) { x.translate(Math.sin(t * 1.2) * 14, 0);   // a little red pull wagon with a snowball inside
    circ(-52, 50, 18, INK); circ(52, 50, 18, INK); circ(-52, 50, 7, '#ced4da'); circ(52, 50, 7, '#ced4da');
    box(-86, -10, 172, 56, 10, '#e03131', 4); line([[86, 20], [116, -40]], 5); circ(116, -44, 8, '#495057');
    circ(-20, -26, 26, '#fff', '#74c0fc', 3); circ(30, -22, 20, '#fff', '#74c0fc', 3); face(0, 18, .9, t, .9); },
  xylophone(t) {   // an outdoor music panel with coloured bars and a mallet
    line([[-90, 80], [-90, -70]], 7, '#868e96'); line([[90, 80], [90, -70]], 7, '#868e96'); box(-96, -76, 192, 12, 5, '#adb5bd', 3);
    const on = Math.floor(t * 2.5) % 6;
    ['#ff6b6b', '#ff922b', '#ffd43b', '#69db7c', '#4dabf7', '#9775fa'].forEach((c2, i) => { const yy = -56 + i * 20, w = 150 - i * 14; box(-w / 2, yy + (on === i ? -2 : 0), w, 15, 5, c2, 2.5); });
    x.save(); x.translate(60, -20); x.rotate(-.5 + Math.sin(t * 5) * .25); line([[0, 0], [30, 40]], 5, '#a0673f'); circ(0, 0, 9, '#e03131', INK, 2.5); x.restore();
    face(0, 78, .5, t, .2); },
  yoyo(t) {   // a yo-yo going up and down on its string
    const k = (Math.sin(t * 2.2) + 1) / 2, yy = -40 + k * 90;
    circ(0, -84, 8, '#ffd43b', INK, 2.5); line([[0, -78], [0, yy - 40]], 2.5);
    x.save(); x.translate(0, yy); x.rotate(t * 6); circ(0, 0, 54, '#20c997', INK, 4); for (let i = 0; i < 6; i++) { x.save(); x.rotate(i * Math.PI / 3); circ(34, 0, 8, '#c3fae8'); x.restore(); } x.restore();
    circ(0, yy, 20, '#fff', INK, 3); eyes(-6, yy - 3, 6, yy - 3, 3, t, .4); smile(0, yy + 4, 5, 2); },
  zipline(t) {   // a zip line between two poles, a little seat with a fox cub glides along
    line([[-96, 90], [-96, -84]], 9, '#868e96'); line([[96, 90], [96, -44]], 9, '#868e96'); line([[-96, -80], [96, -40]], 3.5);
    const k = (Math.sin(t * .9) + 1) / 2, px = lerp(-70, 70, k), py = lerp(-76, -46, k);
    x.save(); x.translate(px, py); x.rotate(Math.sin(t * 2) * .08); circ(0, 0, 9, '#ffd43b', INK, 3); line([[0, 0], [0, 66]], 3.5); box(-34, 64, 68, 18, 8, '#ff922b', 3.5);
    circ(0, 42, 24, '#ffa94d', INK, 3.5); [-1, 1].forEach(d => cut([[d * 8, 24], [d * 20, 4], [d * 23, 30]], '#ffa94d', 3)); ell(0, 50, 12, 8, '#fff4e6', null, 0); eyes(-8, 38, 8, 38, 3.5, t, .3); circ(0, 46, 3, INK); smile(0, 50, 5, 2); x.restore(); },
};

const L = [
  ['Acorn', '#a0522d', 'acorn', 'pop'], ['Ball', '#e03131', 'ball', 'boing'], ['Carousel', '#e0a800', 'carousel', 'spin'], ['Dog', '#e8590c', 'dog', 'squeak'],
  ['Elephant', '#7048e8', 'elephant', 'boing'], ['Flag', '#e03131', 'flag', 'swish'], ['Gate', '#a0522d', 'gate', 'creak'], ['Hopscotch', '#1c7ed6', 'hopscotch', 'tiptoe'],
  ['Icicle', '#1098ad', 'icicle', 'twinkle:E7'], ['Jump rope', '#d6336c', 'jumprope', 'whoosh'], ['Kite', '#1c7ed6', 'kite', 'swish'], ['Ladder', '#a0522d', 'ladder', 'knock'],
  ['Monkey bars', '#2f9e44', 'monkeybars', 'laugh'], ['Nest', '#e0a800', 'nest', 'peep'], ['Owl', '#8c5a2b', 'owl', 'hoot'], ['Pinwheel', '#e03131', 'pinwheel', 'whirr'],
  ['Quail', '#8c5a2b', 'quail', 'tweet'], ['Robin', '#e03131', 'robin', 'tweet'], ['Slide', '#e03131', 'slide', 'slide'], ['Tunnel', '#2f9e44', 'tunnel', 'whoosh'],
  ['Umbrella', '#d6336c', 'umbrella', 'twinkle:A6'], ['Volleyball', '#1c7ed6', 'volleyball', 'boing'], ['Wagon', '#e03131', 'wagon', 'roll'], ['Xylophone', '#7048e8', 'xylophone', 'xylo'],
  ['Yo-yo', '#0ca678', 'yoyo', 'spin'], ['Zip line', '#e8590c', 'zipline', 'whoosh'],
];

// ---------- learning UI (playground colours) ----------
function abcStrip(curIdx, k = 1) {
  if (TB || k <= 0) return;
  const w = 880, x0 = W / 2 - w / 2, step = w / 26;
  x.save(); x.globalAlpha *= k; x.fillStyle = 'rgba(255,255,255,.95)'; x.strokeStyle = INK; x.lineWidth = 3; rr(x0 - 10, 18, w + 20, 46, 22); x.fill(); x.stroke();
  x.textAlign = 'center'; x.textBaseline = 'middle';
  for (let i = 0; i < 26; i++) { const cx = x0 + step * (i + .5), on = i === curIdx, done = i < curIdx;
    if (on) circ(cx, 41, 18, '#d3f9d8', INK, 2.5);
    x.font = C.FONT(on ? 28 : 21); x.fillStyle = on ? '#2b8a3e' : done ? INK : 'rgba(29,53,87,.4)'; x.fillText(ABC[i], cx, 43); }
  x.restore();
}
function swingSeat(Lt, cx, cy, s, col, k, t) {   // the letter on a wooden swing seat hanging from two ropes
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy - 120 * s); x.rotate(Math.sin(t * 1.6) * .05 + (1 - ease(k)) * .3);
  const sc = s * (.6 + .4 * ease(k)); x.scale(sc, sc);
  [-104, 104].forEach(a => line([[a * .9, -40], [a, 120]], 5, '#8c5a2b'));
  x.translate(0, 190);
  x.fillStyle = 'rgba(0,0,0,.14)'; rr(-128, -64, 256, 138, 22); x.fill();
  box(-130, -72, 260, 136, 22, '#e3b37a', 5); box(-116, -58, 232, 108, 14, '#fff8ec', 3.5);
  [-104, 104].forEach(a => circ(a, -60, 8, '#8c5a2b', INK, 2.5));
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = C.FONT('MW'.includes(Lt) ? 84 : 100); x.fillStyle = col; x.lineWidth = 6; x.strokeStyle = INK; x.lineJoin = 'round';
  x.strokeText(Lt + Lt.toLowerCase(), 0, 2); x.fillText(Lt + Lt.toLowerCase(), 0, 2);
  x.restore();
}
const FIT = { hopscotch: .8, carousel: .92, zipline: .92, monkeybars: .92, slide: .92, wagon: .86, dog: .9 };
function tyre(name, cx, cy, k, t) {   // a colourful tyre-swing ring as the picture frame
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy); const sc = (.6 + .4 * ease(k)) * .9; x.scale(sc, sc); x.rotate(Math.sin(t * 1.3) * .03);
  x.fillStyle = 'rgba(0,0,0,.16)'; x.beginPath(); x.ellipse(0, 118, 100, 12, 0, 0, 7); x.fill();
  circ(0, 0, 112, '#4dabf7', INK, 4.5);
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; x.save(); x.rotate(a); x.fillStyle = i % 2 ? '#ffd43b' : '#ff6b6b'; x.beginPath(); x.arc(0, 0, 108, -.12, .12); x.arc(0, 0, 92, .12, -.12, true); x.closePath(); x.fill(); x.restore(); }
  circ(0, 0, 88, '#f3f9ff', INK, 4);
  x.save(); x.beginPath(); x.arc(0, 0, 86, 0, 7); x.clip(); x.fillStyle = '#eaf6ff'; x.fillRect(-90, -90, 180, 180); const fs = .76 * (FIT[name] || 1); x.scale(fs, fs); V[name](t); x.restore();
  x.beginPath(); x.arc(0, 0, 100, 3.8, 4.5); x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 6; x.lineCap = 'round'; x.stroke();
  x.restore();
}
function wordCard(txt, cx, cy, col, k) {
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.font = C.FONT(txt.length > 9 ? 38 : 44); const w = x.measureText(txt).width + 56;
  x.translate(cx, cy); const sc = .7 + .3 * ease(k); x.scale(sc, sc);
  x.fillStyle = '#fff'; x.strokeStyle = INK; x.lineWidth = 4; rr(-w / 2, -32, w, 64, 30); x.fill(); x.stroke();
  x.textAlign = 'left'; x.textBaseline = 'middle'; const lw = x.measureText(txt[0]).width, px = -w / 2 + 28;
  x.fillStyle = col; x.fillText(txt[0], px, 3); x.fillStyle = INK; x.fillText(txt.slice(1), px + lw, 3); x.restore();
}

// ---------- the snowy park playground ----------
function pine(px, y, s) {
  for (let k = 0; k < 3; k++) { const w = (30 - k * 7) * s, top = y - (30 + k * 22) * s;
    x.fillStyle = '#5fae78'; x.beginPath(); x.moveTo(px, top - 22 * s); x.lineTo(px - w, top + 16 * s); x.lineTo(px + w, top + 16 * s); x.closePath(); x.fill();
    x.fillStyle = 'rgba(255,255,255,.92)'; x.beginPath(); x.moveTo(px, top - 22 * s); x.lineTo(px - w * .45, top - 4 * s); x.quadraticCurveTo(px, top + 2 * s, px + w * .45, top - 4 * s); x.closePath(); x.fill(); }
  x.fillStyle = '#8c5a2b'; x.fillRect(px - 4 * s, y - 8 * s, 8 * s, 10 * s);
}
function park(t) {
  const g = x.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, '#9fd2ff'); g.addColorStop(1, '#eef8ff'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  circ(880, 110, 56, 'rgba(255,240,170,.45)'); circ(880, 110, 36, '#ffe066');
  for (let i = 0; i < 4; i++) { const cx = ((hash(i + 41) * 1200 + t * (5 + i * 2)) % 1200) - 120, cy = 100 + hash(i + 51) * 50; x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); [[0, 0, 16], [20, -8, 22], [42, 0, 16]].forEach(([a, b, r]) => { x.moveTo(cx + a + r, cy + b); x.arc(cx + a, cy + b, r, 0, 7); }); x.fill(); }
  // far snowy hills (hazy) + pines
  x.fillStyle = '#e3eefc'; x.beginPath(); x.moveTo(0, 330); for (let px = 0; px <= W; px += 12) x.lineTo(px, 250 - 30 * Math.sin(px / 190 + .4) - 10 * Math.sin(px / 61)); x.lineTo(W, 330); x.closePath(); x.fill();
  for (let i = 0; i < 9; i++) { const px = 40 + i * 112 + hash(i + 3) * 40; pine(px, 300 + hash(i + 8) * 16, .7 + hash(i + 2) * .3); }
  x.fillStyle = '#f7fbff'; x.fillRect(0, 300, W, ROAD - 300);
  // swing frame (left, behind Toet), climbing house + red slide (right)
  line([[40, ROAD - 10], [80, 268]], 7, '#4c6ef5'); line([[120, ROAD - 10], [80, 268]], 7, '#4c6ef5'); line([[300, ROAD - 10], [340, 268]], 7, '#4c6ef5'); line([[380, ROAD - 10], [340, 268]], 7, '#4c6ef5'); line([[80, 268], [340, 268]], 7, '#4c6ef5');
  [[150, .9], [260, 1.3]].forEach(([sx, sp]) => { const a = Math.sin(t * sp) * .2; x.save(); x.translate(sx, 270); x.rotate(a); line([[-16, 0], [-16, 110]], 2.5, '#495057'); line([[16, 0], [16, 110]], 2.5, '#495057'); box(-22, 108, 44, 10, 4, '#ff922b', 2.5); x.restore(); });
  // sandpit with a snow cap
  box(410, ROAD - 34, 130, 30, 8, '#c68b4f', 3); x.fillStyle = '#fff'; x.beginPath(); x.ellipse(475, ROAD - 34, 60, 10, 0, Math.PI, 0); x.fill();
  // climbing house + slide
  box(830, ROAD - 150, 90, 140, 6, '#ffe8cc', 3); cut([[818, ROAD - 150], [875, ROAD - 196], [932, ROAD - 150]], '#ff8787', 3); x.fillStyle = '#fff'; x.fillRect(822, ROAD - 156, 106, 6);
  box(852, ROAD - 116, 40, 40, 6, '#a5d8ff', 2.5); cut([[830, ROAD - 70], [760, ROAD - 30], [740, ROAD - 10], [756, ROAD - 10], [830, ROAD - 46]], '#ff6b6b', 3);
  // wooden fence along the path
  for (let i = 0; i < 24; i++) { const fx = i * 42 + 6; if (fx > 400 && fx < 560) continue; box(fx, ROAD - 46, 12, 36, 3, '#e3b37a', 2); x.fillStyle = '#fff'; x.fillRect(fx, ROAD - 48, 12, 4); }
  // path + snow in front
  x.fillStyle = '#eef3fa'; x.fillRect(0, ROAD - 12, W, 12); x.fillStyle = '#c9d3e0'; x.fillRect(0, ROAD, W, 70);
  x.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 24; i++) { x.beginPath(); x.ellipse(i * 44 + 20, ROAD + 34 + (i % 2) * 8, 12, 4, 0, 0, 7); x.fill(); }
  x.fillStyle = '#f7fbff'; x.fillRect(0, ROAD + 70, W, H - ROAD - 70);
  for (let i = 0; i < 12; i++) { const fx = hash(i + 30) * W + Math.sin(t * .7 + i) * 12, fy = ((hash(i + 8) * 600 + t * 14) % 600) - 30; circ(fx, fy, 2 + hash(i) * 1.5, 'rgba(255,255,255,.95)'); }
}
const KX = 600;
function scene(t, o = {}) { park(t); if (!o.noKiki) K.kitten(o.kx ?? KX, ROAD + 2 - (o.kh || 0), t, .95, { look: -1, mouth: o.km || 0, flip: o.kf }); }
function truck(t, o = {}) { return T.truck(Object.assign({ t, dist: 0, moving: false, bx: BX, happy: true, night: 0 }, o)); }

// ---------- timeline ----------
const INTRO = 11, ABC_D = 26 * SEG;
const abcSays = [], abcSfx = [];
const VOL = { pop: .25, boing: .2, spin: .2, squeak: .2, swish: .2, creak: .2, tiptoe: .25, whoosh: .16, knock: .2, laugh: .16, peep: .25, hoot: .2, whirr: .18, tweet: .22, slide: .22, roll: .2, xylo: .3 };
L.forEach(([word, col, obj, snd], i) => {
  const s = i * SEG; abcSfx.push([s + .5, `chime:${CHIME[i % 7]}`, .45], [s + 1.3, snd, VOL[snd.split(':')[0]] ?? .28]);
  const txt = `${ABC[i]} is for ${word}!`;
  abcSays.push(['toet', txt, s + 1.6, s + 4.5, BX + 30, 236, txt.length > 20 ? 23 : txt.length > 16 ? 25 : 28]);
});

St.episode({
  title: ['Playground ABC', 76], sub: 'with Little Truck Toet', accent: '#2b8a3e', cardBg: '#f1fbf3',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'playabc', shift: 0 }, thumb: ['Playground ABC', 'with Little Truck Toet'],
  shots: [
    { d: INTRO, draw: (u, c) => { const k = ease(clamp((u - 1) / 5)), bx = lerp(-300, BX, k); scene(c.t, { km: c.talk('kiki') * .9, kh: u > 5.4 && u < 6.8 ? Math.abs(Math.sin(u * 6)) * 10 : 0 });
        truck(c.t, { bx, moving: k < 1 && u > 1, dist: k * 400, mouth: c.talk('toet') }); abcStrip(-1, clamp((u - 8.4) / .6)); },
      says: [['kiki', 'Snow at the playground!', 5.4, 8.0, KX, 300, 26], ['toet', "Let's play the ABC!", 8.2, 10.8, BX + 40, 236, 28]], sfx: [[4.9, 'honk', .22], [5.4, 'meow', .2], [8.4, 'twinkle:E6', .25]] },
    { d: ABC_D, draw: (u, c) => { const i = Math.min(25, Math.floor(u / SEG)), v = u - i * SEG, [word, col, obj] = L[i], out = clamp((SEG - .35 - v) / .35), dy = TB ? 62 : 0;
        scene(c.t, { kh: v > 1.2 && v < 2.2 ? Math.abs(Math.sin((v - 1.2) * Math.PI * 2)) * 9 : 0 }); truck(c.t, { dist: 400, mouth: c.talk('toet') }); abcStrip(i);
        swingSeat(ABC[i], 486, 206 + dy, .62, col, clamp((v - .4) / .45) * out, c.t); tyre(obj, 770, 200 + dy, clamp((v - .8) / .45) * out, c.t); wordCard(word, 770, 356 + dy, col, clamp((v - 1.1) / .4) * out); },
      says: TB ? [] : abcSays, sfx: abcSfx },
    // 3 – recap
    { d: 18, draw: (u, c) => {
        scene(c.t, { noKiki: true });
        truck(c.t, { dist: 400, mouth: c.talk('toet') });
        x.fillStyle = 'rgba(244,252,246,.97)'; x.fillRect(0, 0, W, 540);
        C.bigText('A to Z – what a playground!', W / 2, 74, win(u, .3, 17.6, .4), 48, '#2b8a3e');
        for (let i = 0; i < 26; i++) { const r = Math.floor(i / 9), cc = i % 9, n = r === 2 ? 8 : 9;
          const cx = W / 2 + (cc - (n - 1) / 2) * 96, cy = 164 + r * 104, t0 = 1.6 + i * .5, k = clamp((u - t0) / .3), on = u >= t0 && u < t0 + .5;
          x.save(); x.globalAlpha = .25 + .75 * k; x.translate(cx, cy); const sc = on ? 1.12 : 1; x.scale(sc, sc);
          if (on) circ(0, 0, 50, 'rgba(105,219,124,.5)');
          x.fillStyle = k > 0 ? '#fff' : '#eeeeee'; x.strokeStyle = INK; x.lineWidth = 3; rr(-40, -44, 80, 88, 14); x.fill(); x.stroke();
          x.fillStyle = k > 0 ? L[i][1] : '#bbbbbb'; rr(-40, -44, 80, 30, 14); x.fill(); x.fillRect(-40, -26, 80, 12); rr(-40, -44, 80, 88, 14); x.stroke();
          x.font = C.FONT(26); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ABC[i], 0, -27);
          if (k > 0) { x.save(); x.beginPath(); x.rect(-38, -12, 76, 54); x.clip(); x.translate(0, 15); x.scale(.25, .25); V[L[i][2]](c.t); x.restore(); }
          x.restore(); }
        C.bigText('Well done!', W / 2, 488, win(u, 15.2, 17.8, .3), 46, '#2f9e44');
      },
      sfx: Array.from({ length: 26 }, (_, i) => [1.6 + i * .5, `chime:${CHIME[i % 7]}`, .3]).concat([[15.2, 'cheer', .3]]) },

    { d: 12, draw: (u, c) => { const k = ease(clamp((u - 3.2) / 2.2)); scene(c.t, { kx: lerp(KX, 1060, k), kf: k > 0, kh: k > 0 && k < 1 ? Math.abs(Math.sin(u * 9)) * 9 : 0, km: c.talk('kiki') * .9 });
        truck(c.t, { bx: lerp(BX, 1150, ease(clamp((u - 3.5) / 2.0))), moving: u > 3.5 && u < 5.5, dist: 400 + k * 900, mouth: c.talk('toet') }); },
      says: [['toet', 'Bye-bye, playground!', .6, 3.0, BX + 50, 236, 27], ['kiki', 'Bye-bye!', .9, 3.0, KX, 300, 28]], sfx: [[.6, 'honk', .2], [1.0, 'meow', .2], [3.4, 'whoosh', .15]] },
  ],
});
