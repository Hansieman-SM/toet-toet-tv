// Learning series – ABC #16 (learn/THEMES.md #45): Home ABC with The Big Four.
// A cosy living room on a snowy winter day: soft green striped wallpaper, a big window onto the snowy savanna, a bookshelf, two
// little picture frames, a warm wooden floor and a long low toy shelf at the front. The Big Four stand in the room.
// Per letter (5 s): alphabet strip at the top lights the current letter, a soft square CUSHION letter tile (stitched edge, four
// tassels, upper + lower case), a round golden PICTURE FRAME with a gently moving original thing from home (all with a friendly
// face) and a word card with the coloured first letter; one of the Big Four says "A is for Armchair!" (they take turns) and a soft
// home sound plays; a tiny copy of each thing lands on the toy shelf at the front (two rows).
// Letters: Armchair, Bed, Clock, Door, Envelope, Fireplace, Glasses, Hot-water bottle, Iron, Jigsaw, Key, Lamp, Mirror, Nightlight,
// Oven mitt, Pillow, Quilt, Rug, Sofa, Teapot, Umbrella, Vase, Window, X in a game (noughts and crosses), Yo-yo, Zebra slippers.
// Recap: 26 tiles light up one by one, "Well done!"; goodbye: the friends wave and walk off before the subscribe pill.
// New music: homeabc_long (lib/audio_homeabc.py – slow cosy 4/4 in D: shakuhachi-like breathy bamboo flute lead, Rhodes-like tine
// piano chords, round fretless-style bass, soft clock-tick woodblock) + new sfx clocktick / pageflip / crackle2.
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, ell, hash, INK } = C;

const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SEG = 5;
const CHIME = ['D5', 'E5', 'F#5', 'A5', 'B5', 'D6', 'E6'];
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

// ---------- 26 original things from home (centred on 0,0, inside about ±100 x ±85) ----------
const V = {
  armchair(t) { x.rotate(Math.sin(t * 1.2) * .03);   // round plump armchair with a little cushion
    leg(-56, 50, 26); leg(56, 50, 26); box(-74, -70, 148, 100, 34, '#f06595', 4); box(-92, -18, 40, 74, 18, '#e64980', 4); box(52, -18, 40, 74, 18, '#e64980', 4);
    box(-56, 18, 112, 38, 14, '#f783ac', 4); x.save(); x.translate(0, -24); x.rotate(Math.sin(t * 2) * .08); box(-30, -22, 60, 44, 14, '#ffe066', 3.5); face(0, -2, .8, t, .3); x.restore(); },
  bed(t) {   // little bed with a sleepy pillow and a duvet that breathes
    box(-96, -66, 22, 128, 8, '#a0673f', 3.5); box(74, -30, 22, 92, 8, '#a0673f', 3.5); box(-80, 20, 160, 26, 6, '#c68b4f', 3.5);
    box(-74, -18, 46, 34, 14, '#fff', 3.5); sleepFace(-51, -2, .8);
    const br = Math.sin(t * 1.3) * 4; cut([[-26, 22], [-26, -16 - br], [10, -26 - br, 74, -14 - br], [74, 22]], '#74c0fc'); inside([[-26, 22], [-26, -16 - br], [10, -26 - br, 74, -14 - br], [74, 22]], () => { for (let i = 0; i < 6; i++) circ(-10 + i * 16, 0 - (i % 2) * 8, 4, '#fff'); });
    zs(t, -40, -40, 3); },
  clock(t) {   // round alarm-style wall clock with a swinging pendulum
    const sw = Math.sin(t * 3) * .4; x.save(); x.translate(0, 30); x.rotate(sw); line([[0, 0], [0, 50]], 4, '#a0673f'); circ(0, 56, 12, '#ffd43b', INK, 3); x.restore();
    box(-24, 20, 48, 30, 8, '#a0673f', 3.5); circ(0, -18, 62, '#ffa94d', INK, 4); circ(0, -18, 48, '#fff', INK, 3);
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; circ(Math.cos(a) * 40, -18 + Math.sin(a) * 40, 2.5, INK); }
    line([[0, -18], [0, -48]], 4); line([[0, -18], [22, -6]], 4); circ(0, -18, 5, INK); face(0, 4, .6, t, .7); },
  door(t) {   // front door with a round window and a wreath; it opens a little now and then
    const op = Math.max(0, Math.sin(t * 1.1)) * .25; box(-62, -86, 124, 168, 10, '#ced4da', 3.5);
    x.save(); x.translate(-52, 0); x.scale(1 - op, 1); box(0, -78, 104, 156, 8, '#e03131', 4); circ(52, -46, 18, '#d0ebff', INK, 3); circ(86, 8, 6, '#ffd43b', INK, 2.5);
    x.beginPath(); x.arc(52, 10, 22, 0, 7); st(9); x.strokeStyle = '#2f9e44'; x.stroke(); circ(52, 32, 5, '#e03131', INK, 2); face(52, 40, .8, t, .2); x.restore(); },
  envelope(t) { bob(t, 4, 2);   // envelope with a heart seal; the flap lifts and a letter peeks out
    const op = (Math.sin(t * 1.4) + 1) / 2; if (op > .4) { box(-50, -60 - op * 26, 100, 70, 6, '#fff9db', 3); line([[-34, -46 - op * 26], [30, -46 - op * 26]], 3, '#adb5bd'); }
    box(-80, -40, 160, 100, 10, '#fff', 4); line([[-80, 60], [0, 4], [80, 60]], 3);
    x.save(); x.translate(0, -40); x.scale(1, 1 - op * 1.6); cut([[-80, 0], [80, 0], [0, 56]], '#e7f5ff', 3.5); x.restore(); heart(0, 18, .6, '#f03e3e', 2); face(0, 34, .7, t, 1.2); },
  fireplace(t) {   // little brick fireplace with a cosy fire and a stocking
    box(-96, -82, 192, 20, 6, '#a0673f', 3.5); box(-84, -62, 168, 134, 8, '#e8590c', 4);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) { x.strokeStyle = 'rgba(29,53,87,.3)'; x.lineWidth = 1.5; x.strokeRect(-84 + c * 28 + (r % 2) * 14, -62 + r * 27, 28, 27); }
    box(-50, -20, 100, 92, 40, '#343a40', 3.5); const f = Math.sin(t * 7) * 4;
    cut([[-32, 66], [-36, 20, -10, 0 + f], [-8, 26], [0, -22 - f], [12, 22], [30, -2 + f], [38, 30, 32, 66]], '#ff922b', 3); cut([[-14, 66], [-12, 36], [0, 18 - f], [10, 38], [14, 66]], '#ffd43b', 2.5);
    box(-46, 60, 92, 10, 4, '#a0673f', 2.5); face(0, -48, .7, t, .9); },
  glasses(t) { x.rotate(Math.sin(t * 1.5) * .08);   // round reading glasses with eyes peeking through
    [-46, 46].forEach(d => { circ(d, 0, 38, 'rgba(208,235,255,.8)', INK, 6); }); line([[-10, -6], [0, -14], [10, -6]], 6);
    line([[-84, -6], [-104, -20], [-108, 4]], 5); line([[84, -6], [104, -20], [108, 4]], 5);
    eyes(-46, 2, 46, 2, 9, t, .4); smile(0, 40, 12, 3.5); cheek(-62, 30, 6); cheek(62, 30, 6); },
  hotwaterbottle(t) { x.rotate(Math.sin(t * 1.3) * .06);   // hot-water bottle in a knitted cover, warm and sleepy
    box(-16, -86, 32, 24, 6, '#ced4da', 3); box(-24, -66, 48, 14, 5, '#adb5bd', 3);
    const p = [[-40, -54], [40, -54], [62, -30, 62, 0], [62, 70], [-62, 70], [-62, 0], [-62, -30, -40, -54]]; cut(p, '#ff8787');
    inside(p, () => { for (let r = 0; r < 9; r++) for (let c = 0; c < 8; c++) { x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 2; x.beginPath(); x.moveTo(-60 + c * 16, -40 + r * 14); x.lineTo(-52 + c * 16, -34 + r * 14); x.lineTo(-44 + c * 16, -40 + r * 14); x.stroke(); } });
    cut(p, null); sleepFace(0, 14, 1); heart(0, 48, .4, '#fff', 0); },
  iron(t) { bob(t, 2, 2.4);   // a little steam iron gliding on a cloth (puffs of steam)
    ell(0, 54, 96, 14, '#e7f5ff', INK, 3); const gx = Math.sin(t * 1.4) * 20; x.save(); x.translate(gx, 0);
    cut([[-74, 44], [-60, -6, 40, -10], [80, 10, 86, 44]], '#4dabf7'); box(-70, 34, 156, 12, 6, '#ced4da', 3);
    cut([[-40, -6], [-34, -46, 0, -46], [30, -46, 34, -10]], null, 7); face(10, 18, .8, t, 1.6); x.restore(); steam(t, 80 + gx, 30, 2, 30); },
  jigsaw(t) {   // four jigsaw pieces; one hops into its place
    const k = (Math.sin(t * 1.2) + 1) / 2, cols = ['#ff8787', '#ffd43b', '#69db7c', '#74c0fc'];
    const pc = (cx, cy, col, i) => { x.save(); x.translate(cx, cy); cut([[-36, -36], [-8, -36], [-12, -50, 0, -52], [12, -50, 8, -36], [36, -36], [36, -8], [50, -12, 52, 0], [50, 12, 36, 8], [36, 36], [-36, 36]], col, 3.5); face(0, 2, .7, t, i); x.restore(); };
    pc(-38, -38, cols[0], 0); pc(38, -38, cols[1], 1); pc(-38, 38, cols[2], 2); pc(38 + k * 40, 38 + k * 26, cols[3], 3); },
  key(t) { x.rotate(-.4 + Math.sin(t * 2) * .2);   // big friendly door key on a ring
    x.beginPath(); x.arc(-56, 0, 18, 0, 7); st(5); x.stroke(); circ(-14, 0, 34, '#ffd43b', INK, 4); circ(-14, 0, 12, '#fff8e1', INK, 3);
    box(16, -10, 84, 20, 8, '#ffd43b', 3.5); box(64, 8, 12, 22, 3, '#ffd43b', 3); box(84, 8, 12, 30, 3, '#ffd43b', 3); eyes(-24, -16, -4, -16, 3.5, t, .5); smile(-14, 18, 6); },
  lamp(t) {   // little table lamp that glows softly
    const g = .6 + .4 * Math.sin(t * 2); ell(0, -24, 90 * g, 60 * g, `rgba(255,236,153,${(.35 * g).toFixed(2)})`);
    box(-8, 4, 16, 54, 6, '#a0673f', 3); ell(0, 64, 46, 12, '#e8590c', INK, 3.5); cut([[-34, -62], [34, -62], [64, 6], [-64, 6]], '#ffe066'); line([[-64, 6], [64, 6]], 4, '#f59f00'); face(0, -26, .9, t, 1.1); },
  mirror(t) {   // oval mirror on the wall with a shine that slides across
    ell(0, 0, 70, 86, '#ffd8a8', INK, 4); ell(0, 0, 56, 72, '#e7f5ff', INK, 3);
    x.save(); x.beginPath(); x.ellipse(0, 0, 56, 72, 0, 0, 7); x.clip(); const sx = ((t * 40) % 220) - 110; x.fillStyle = 'rgba(255,255,255,.85)'; x.save(); x.translate(sx, 0); x.rotate(.5); x.fillRect(-8, -100, 16, 200); x.fillRect(16, -100, 6, 200); x.restore(); x.restore();
    face(0, 4, 1.1, t, .8); starShape(0, -94, 12, '#ffd43b', 2.5); },
  nightlight(t) {   // moon-shaped night-light in a socket, glowing, sleepy
    const g = .6 + .4 * Math.sin(t * 1.5); circ(0, 0, 80 * g, `rgba(255,244,214,${(.35 * g).toFixed(2)})`);
    box(-40, -70, 80, 140, 18, '#f1f3f5', 3.5); circ(-12, 44, 5, INK); circ(12, 44, 5, INK);
    x.fillStyle = '#ffe066'; x.beginPath(); x.arc(0, -10, 40, .6, Math.PI * 2 - .6); x.arc(18, -18, 32, Math.PI * 2 - .9, .9, true); x.closePath(); x.fill(); st(3.5); x.stroke(); sleepFace(-12, -8, .7); zs(t, 30, -50, 2); },
  ovenmitt(t) { x.rotate(Math.sin(t * 2.2) * .12);   // oven mitt waving its thumb
    const w = Math.sin(t * 3) * .2; const p = [[-44, 70], [-50, -40], [-48, -70, -10, -74], [30, -74, 36, -40], [40, 70]]; cut(p, '#ff6b6b'); inside(p, () => { for (let i = -6; i < 6; i++) { x.fillStyle = 'rgba(255,255,255,.4)'; x.fillRect(i * 20, -90, 8, 180); } }); cut(p, null);
    x.save(); x.translate(34, -6); x.rotate(-.6 + w); cut([[0, 0], [30, -16, 40, -40], [54, -30, 46, 0], [30, 24, 0, 24]], '#ff6b6b', 3.5); x.restore(); box(-52, 56, 100, 22, 8, '#fff', 3.5); face(-6, -16, 1, t, 2.2); },
  pillow(t) { const s = 1 + Math.sin(t * 1.6) * .04;   // fluffy pillow with tufted corners
    x.save(); x.scale(s, 2 - s); cut([[-90, -50], [0, -38, 90, -50], [78, 0, 90, 50], [0, 38, -90, 50], [-78, 0, -90, -50]], '#e5dbff'); x.restore();
    [[-30, -12], [30, -12], [0, 26]].forEach(([a, b]) => circ(a + 30, b + 10, 3, 'rgba(112,72,232,.35)')); face(-14, -4, 1, t, .5); },
  quilt(t) {   // patchwork quilt folded over a rail, gently waving
    box(-94, -76, 188, 12, 6, '#a0673f', 3); const wv = i => Math.sin(t * 1.5 + i) * 3;
    const cols = ['#ffa8a8', '#ffe066', '#8ce99a', '#74c0fc', '#d0bfff', '#ffc078'];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { const px = -80 + c * 32, py = -64 + r * 34 + wv(c); x.fillStyle = cols[(r * 2 + c) % 6]; x.fillRect(px, py, 32, 34); x.strokeStyle = 'rgba(29,53,87,.5)'; x.lineWidth = 2; x.setLineDash([4, 4]); x.strokeRect(px + 3, py + 3, 26, 28); x.setLineDash([]); }
    st(3.5); x.strokeRect(-80, -64, 160, 136); for (let c = 0; c < 6; c++) circ(-80 + c * 32, 76 + wv(c), 5, '#fff', INK, 2); face(0, 6, .9, t, 1.4); },
  rug(t) {   // round braided rug with a sleepy kitten-ball of wool... just the rug with a face and stripes
    const s = 1 + Math.sin(t * 1.2) * .02; x.scale(s, s); ell(0, 20, 100, 52, '#ff922b', INK, 4); ell(0, 20, 80, 40, '#ffd43b', INK, 2.5); ell(0, 20, 60, 30, '#69db7c', INK, 2.5); ell(0, 20, 40, 20, '#74c0fc', INK, 2.5);
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; line([[Math.cos(a) * 100, 20 + Math.sin(a) * 52], [Math.cos(a) * 112, 20 + Math.sin(a) * 58]], 3); } face(0, 16, .8, t, .3); },
  sofa(t) {   // a long comfy sofa with two cushions that wiggle
    leg(-74, 46, 22); leg(74, 46, 22); box(-96, -46, 192, 70, 28, '#20c997', 4); box(-104, -10, 40, 62, 18, '#12b886', 4); box(64, -10, 40, 62, 18, '#12b886', 4); box(-66, 14, 132, 36, 12, '#38d9a9', 4);
    [-34, 34].forEach((d, i) => { x.save(); x.translate(d, -16); x.rotate(Math.sin(t * 2 + i * 2) * .1); box(-26, -20, 52, 40, 12, ['#ffe066', '#ff8787'][i], 3.5); x.restore(); }); face(0, 30, .8, t, 2.1); },
  teapot(t) { x.rotate(Math.sin(t * 1.4) * .05);   // round teapot with steam and a little cup
    steam(t, 60, -40, 2, 34); cut([[56, -4], [92, -40], [98, -34], [66, 20]], '#a5d8ff'); x.beginPath(); x.arc(-62, 0, 24, Math.PI * .5, Math.PI * 1.5); st(9); x.stroke();
    ell(0, 6, 64, 54, '#74c0fc', INK, 4); box(-36, -54, 72, 12, 6, '#4dabf7', 3); circ(0, -60, 8, '#ffd43b', INK, 3); [-30, 0, 30].forEach(a => circ(a, 30, 5, '#fff')); face(0, -4, 1, t, .9); },
  umbrella(t) { x.rotate(Math.sin(t * 1.6) * .12);   // striped umbrella with a curly handle and a raindrop
    const p = [[-92, 0], [-86, -70, 0, -74], [86, -70, 92, 0], [70, -10, 46, 0], [23, -10, 0, 0], [-23, -10, -46, 0], [-70, -10, -92, 0]]; cut(p, '#f03e3e');
    inside(p, () => { [-46, 46].forEach(a => { x.fillStyle = '#ffd43b'; x.beginPath(); x.moveTo(0, -74); x.lineTo(a - 23, 0); x.lineTo(a + 23, 0); x.closePath(); x.fill(); }); }); cut(p, null);
    line([[0, -74], [0, -86]], 5); line([[0, 0], [0, 60]], 6); x.beginPath(); x.arc(-14, 60, 14, 0, Math.PI); st(6); x.stroke(); face(0, -30, .9, t, .6);
    const k = (t * .6) % 1; cut([[60, -40 + k * 60], [68, -26 + k * 60, 60, -20 + k * 60], [52, -26 + k * 60, 60, -40 + k * 60]], '#74c0fc', 2); },
  vase(t) {   // round vase with three tulips swaying
    [-26, 0, 26].forEach((d, i) => { const sw = Math.sin(t * 1.5 + i) * .12; x.save(); x.translate(d * .5, -10); x.rotate(sw + d * .012); line([[0, 0], [0, -56]], 4, '#2f9e44');
      cut([[-14, -56], [-16, -86], [-6, -76], [0, -90], [6, -76], [16, -86], [14, -56], [0, -48, -14, -56]], ['#ff8787', '#ffd43b', '#f783ac'][i], 3); x.restore(); });
    cut([[-26, -14], [26, -14], [62, 20, 40, 74], [-40, 74], [-62, 20, -26, -14]], '#d0bfff'); line([[-50, 30], [50, 30]], 3, '#7048e8'); face(0, 46, .9, t, 1.8); },
  window(t) {   // window with little curtains and snow falling outside
    box(-82, -80, 164, 150, 8, '#fff', 4); x.save(); rr(-72, -70, 144, 130, 4); x.clip(); x.fillStyle = '#a5d8ff'; x.fillRect(-72, -70, 144, 130);
    for (let i = 0; i < 12; i++) circ(-70 + hash(i) * 140, -70 + ((hash(i + 4) * 130 + t * 20) % 130), 3, '#fff'); x.fillStyle = '#fff'; x.fillRect(-72, 40, 144, 20); x.restore();
    line([[0, -70], [0, 60]], 6, '#c68b4f'); line([[-72, -6], [72, -6]], 6, '#c68b4f');
    [-1, 1].forEach(d => cut([[d * 92, -86], [d * 52, -86], [d * 68 + Math.sin(t * 1.3) * 4 * d, 0, d * 92, 70]], '#ffa8a8', 3.5)); box(-96, 66, 192, 12, 5, '#c68b4f', 3); face(0, 30, .8, t, 2.4); },
  xgame(t) {   // noughts and crosses: a big X pops in
    const k = (t * .5) % 1; box(-86, -86, 172, 172, 18, '#fff9db', 4);
    [-28, 28].forEach(a => { line([[a, -70], [a, 70]], 5, '#a0673f'); line([[-70, a], [70, a]], 5, '#a0673f'); });
    [[-56, -56], [56, 0], [0, 56]].forEach(([a, b]) => circ(a, b, 16, null, '#1c7ed6', 6));
    const s = 1 + Math.sin(k * Math.PI) * .15; x.save(); x.scale(s, s); line([[-20, -20], [20, 20]], 14, '#e03131'); line([[20, -20], [-20, 20]], 14, '#e03131'); x.restore();
    eyes(-62, 54, -46, 54, 3, t, .2); },
  yoyo(t) { const k = (Math.sin(t * 2.2) + 1) / 2;   // yo-yo going up and down on its string
    line([[0, -86], [0, -40 + k * 60]], 3); circ(0, -88, 8, '#ffd43b', INK, 3); x.save(); x.translate(0, -20 + k * 60); x.rotate(t * 4);
    circ(0, 0, 42, '#7048e8', INK, 4); circ(0, 0, 26, '#b197fc', INK, 3); for (let i = 0; i < 4; i++) { x.rotate(Math.PI / 2); circ(0, 34, 4, '#ffd43b'); } x.restore(); x.save(); x.translate(0, -20 + k * 60); face(0, 0, .6, t, 1.3); x.restore(); },
  zebraslippers(t) {   // a pair of fluffy zebra slippers (own design), ears wiggle
    [-48, 48].forEach((d, i) => { x.save(); x.translate(d, 10 + (i ? Math.sin(t * 2) * 3 : 0)); const p = [[-34, 50], [-40, 0], [-36, -46, 0, -54], [36, -46, 40, 0], [34, 50]]; cut(p, '#fff');
      inside(p, () => { for (let k = 0; k < 6; k++) { x.fillStyle = INK; x.beginPath(); x.moveTo(-50, -40 + k * 18); x.quadraticCurveTo(0, -30 + k * 18, 50, -44 + k * 18); x.lineTo(50, -36 + k * 18); x.quadraticCurveTo(0, -22 + k * 18, -50, -32 + k * 18); x.closePath(); x.fill(); } }); cut(p, null);
      [-1, 1].forEach(e => { x.save(); x.translate(e * 18, -50); x.rotate(e * (.4 + Math.sin(t * 3 + i) * .15)); cut([[0, 0], [-8, -22, 0, -28], [8, -22, 0, 0]], '#fff', 3); x.restore(); });
      box(-24, -24, 48, 28, 12, '#ffc9c9', 3); eyes(-10, -32, 10, -32, 4, t, i); x.restore(); }); },
};

const L = [
  ['Armchair', '#d6336c', 'armchair', 'puf'], ['Bed', '#1c7ed6', 'bed', 'yawn'], ['Clock', '#e8590c', 'clock', 'clocktick'], ['Door', '#e03131', 'door', 'knock'],
  ['Envelope', '#1c7ed6', 'envelope', 'pageflip'], ['Fireplace', '#e8590c', 'fireplace', 'crackle2'], ['Glasses', '#1971c2', 'glasses', 'boing'], ['Hot-water bottle', '#e03131', 'hotwaterbottle', 'squish'],
  ['Iron', '#1c7ed6', 'iron', 'psss'], ['Jigsaw', '#2f9e44', 'jigsaw', 'pop'], ['Key', '#e0a800', 'key', 'twinkle:A6'], ['Lamp', '#e0a800', 'lamp', 'lampclick'],
  ['Mirror', '#1971c2', 'mirror', 'twinkle:D7'], ['Nightlight', '#7048e8', 'nightlight', 'yawn'], ['Oven mitt', '#e03131', 'ovenmitt', 'clap'], ['Pillow', '#7048e8', 'pillow', 'puf'],
  ['Quilt', '#e8590c', 'quilt', 'rustle'], ['Rug', '#e8590c', 'rug', 'brushes:1.2'], ['Sofa', '#0ca678', 'sofa', 'boing'], ['Teapot', '#1c7ed6', 'teapot', 'pour'],
  ['Umbrella', '#e03131', 'umbrella', 'rain:1.5'], ['Vase', '#7048e8', 'vase', 'twinkle:F#6'], ['Window', '#1971c2', 'window', 'swish'], ['X in a game', '#e03131', 'xgame', 'pop'],
  ['Yo-yo', '#7048e8', 'yoyo', 'whoosh'], ['Zebra slippers', '#343a40', 'zebraslippers', 'tiptoe'],
];
const SAY = { 23: 'X is in the game!', 7: 'H is for Hot-water bottle!' };

// ---------- learning UI (cosy living-room colours) ----------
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
function cushionTile(Lt, cx, cy, s, col, k, t) {   // soft square cushion with a stitched edge and four tassels; the letter in colour
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy + Math.sin(t * 1.5) * 3); const sc = s * (.6 + .4 * ease(k)); x.scale(sc, sc); x.rotate((1 - ease(k)) * -1 - .03);
  x.fillStyle = 'rgba(0,0,0,.18)'; x.beginPath(); x.ellipse(0, 122, 108, 12, 0, 0, 7); x.fill();
  cut([[-104, -104], [0, -88, 104, -104], [90, 0, 104, 104], [0, 88, -104, 104], [-90, 0, -104, -104]], '#ebfbee', 5);
  x.save(); x.setLineDash([10, 9]); cut([[-86, -86], [0, -74, 86, -86], [74, 0, 86, 86], [0, 74, -86, 86], [-74, 0, -86, -86]], null, 0); x.strokeStyle = '#8ce99a'; x.lineWidth = 5; x.stroke(); x.restore();
  [[-104, -104], [104, -104], [104, 104], [-104, 104]].forEach(([a, b], i) => { x.save(); x.translate(a, b); x.rotate(Math.atan2(b, a) - Math.PI / 2 + Math.sin(t * 2 + i) * .15);
    line([[0, 0], [0, 12]], 3); cut([[-7, 10], [7, 10], [9, 30], [-9, 30]], ['#ff8787', '#ffd43b', '#74c0fc', '#b197fc'][i], 2.5); x.restore(); });
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = C.FONT('MW'.includes(Lt) ? 82 : 100); x.fillStyle = col; x.lineWidth = 6; x.strokeStyle = INK; x.lineJoin = 'round';
  x.strokeText(Lt + Lt.toLowerCase(), 0, 4); x.fillText(Lt + Lt.toLowerCase(), 0, 4);
  x.restore();
}
const FIT = { hotwaterbottle: .92, fireplace: .9, door: .9, glasses: .86, umbrella: .92, sofa: .9, armchair: .92, window: .9, zebraslippers: .9, quilt: .9 };
function frame(name, cx, cy, k, t) {   // round golden picture frame with little beads
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy); const sc = (.6 + .4 * ease(k)) * .88; x.scale(sc, sc);
  x.fillStyle = 'rgba(0,0,0,.16)'; x.beginPath(); x.ellipse(0, 112, 96, 12, 0, 0, 7); x.fill();
  circ(0, 0, 106, '#fcc419', INK, 4); circ(0, 0, 86, '#fffdf5', INK, 3);
  for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; circ(Math.cos(a) * 96, Math.sin(a) * 96, 3.5, '#fff3bf'); }
  x.save(); x.beginPath(); x.arc(0, 0, 84, 0, 7); x.clip(); const fs = .74 * (FIT[name] || 1); x.scale(fs, fs); V[name](t); x.restore();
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

// ---------- the cosy living room ----------
const SHELF = 466;
function acacia(px, py, s) {
  x.strokeStyle = '#6b5a4a'; x.lineWidth = 4 * s; x.lineCap = 'round'; x.beginPath(); x.moveTo(px, py); x.lineTo(px, py - 40 * s); x.moveTo(px, py - 30 * s); x.lineTo(px - 18 * s, py - 50 * s); x.moveTo(px, py - 34 * s); x.lineTo(px + 20 * s, py - 52 * s); x.stroke();
  x.fillStyle = '#7a8a5a'; x.beginPath(); x.ellipse(px, py - 56 * s, 44 * s, 12 * s, 0, 0, 7); x.fill();
  x.fillStyle = '#fff'; x.beginPath(); x.ellipse(px - 4 * s, py - 64 * s, 34 * s, 5 * s, 0, 0, 7); x.fill();
}
function room(t) {
  // striped wallpaper
  x.fillStyle = '#ebfbee'; x.fillRect(0, 0, W, H);
  x.fillStyle = 'rgba(140,233,154,.28)'; for (let i = 0; i < 24; i++) x.fillRect(i * 44, 0, 18, 340);
  for (let i = 0; i < 24; i++) for (let r = 0; r < 6; r++) circ(i * 44 + 31, 30 + r * 54 + (i % 2) * 27, 2.5, 'rgba(255,255,255,.8)');
  // big window onto the snowy savanna (centre, behind the cards)
  const wx = 300, wy = 84, ww = 360, wh = 190;
  box(wx - 14, wy - 14, ww + 28, wh + 28, 14, '#fff', 4);
  x.save(); rr(wx, wy, ww, wh, 6); x.clip();
  const g = x.createLinearGradient(0, wy, 0, wy + wh); g.addColorStop(0, '#b0c4de'); g.addColorStop(1, '#eef3fa'); x.fillStyle = g; x.fillRect(wx, wy, ww, wh);
  x.fillStyle = '#f8f9fa'; x.beginPath(); x.moveTo(wx, wy + 150); for (let a = 0; a <= ww; a += 10) x.lineTo(wx + a, wy + 140 + Math.sin(a * .02 + 1) * 10); x.lineTo(wx + ww, wy + wh); x.lineTo(wx, wy + wh); x.fill();
  acacia(wx + 90, wy + 150, .8); acacia(wx + 260, wy + 146, .95);
  for (let i = 0; i < 26; i++) { const px = wx + (hash(i + 30) * ww + Math.sin(t * .7 + i) * 10 + ww) % ww, py = wy + (hash(i + 8) * wh + t * (12 + hash(i) * 8)) % wh; circ(px, py, 2 + hash(i) * 1.5, 'rgba(255,255,255,.95)'); }
  x.restore();
  line([[wx + ww / 2, wy], [wx + ww / 2, wy + wh]], 8, '#fff'); line([[wx, wy + wh / 2], [wx + ww, wy + wh / 2]], 8, '#fff');
  x.strokeStyle = INK; x.lineWidth = 2; x.strokeRect(wx, wy, ww, wh);
  // curtains
  [[wx - 40, 1], [wx + ww + 40, -1]].forEach(([cx, d]) => { cut([[cx - 26, 70], [cx + 26, 70], [cx + 18 + d * 6, 190, cx + 30 * d + Math.sin(t * .9) * 3, 300], [cx - 30 * d, 300], [cx - 18, 190, cx - 26, 70]], '#ffc9c9', 3);
    box(cx - 30, 64, 60, 10, 4, '#e03131', 2.5); });
  box(wx - 70, 62, ww + 140, 8, 4, '#a0673f', 2.5);
  // bookshelf (left) + picture frames (right)
  box(30, 150, 130, 140, 8, '#c68b4f', 3.5); [190, 236].forEach(y => box(36, y, 118, 8, 3, '#a0673f', 2.5));
  [['#ff8787', 14, 36], ['#74c0fc', 12, 40], ['#ffd43b', 16, 34], ['#8ce99a', 12, 38], ['#b197fc', 14, 32], ['#ffa94d', 12, 36]].forEach(([c2, w, h], i) => { let px = 44; for (let j = 0; j < i; j++) px += [14, 12, 16, 12, 14, 12][j] + 3; box(px, 188 - h, w, h, 2, c2, 2); });
  ell(110, 270, 26, 16, '#fff', INK, 2.5); heart(110, 268, .45, '#f06595', 1.5);
  box(806, 120, 80, 64, 6, '#fcc419', 3); box(814, 128, 64, 48, 3, '#d0ebff', 2); starShape(846, 152, 12, '#ffd43b', 2);
  box(826, 206, 104, 76, 6, '#fcc419', 3); box(834, 214, 88, 60, 3, '#fff3bf', 2); heart(878, 246, .7, '#ff8787', 2);
  // skirting + wooden floor
  x.fillStyle = '#fff'; x.fillRect(0, 336, W, 14); x.strokeStyle = 'rgba(29,53,87,.45)'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(0, 336); x.lineTo(W, 336); x.moveTo(0, 350); x.lineTo(W, 350); x.stroke();
  x.fillStyle = '#e8b98a'; x.fillRect(0, 350, W, H - 350);
  x.strokeStyle = 'rgba(160,103,63,.3)'; x.lineWidth = 2; for (let r = 0; r < 7; r++) { const y = 350 + r * 28; x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); for (let i = 0; i < 6; i++) { const px = ((i * 190 + r * 97) % 1000) - 20; x.beginPath(); x.moveTo(px, y); x.lineTo(px, y + 28); x.stroke(); } }
}
function shelfFront() {   // the long low toy shelf at the front where tiny copies land
  box(480 - 214, SHELF - 6, 428, 58, 12, '#c68b4f', 3); box(480 - 202, SHELF + 2, 404, 42, 8, '#e0a96d', 2.5); line([[480 - 202, SHELF + 23], [480 + 202, SHELF + 23]], 2.5, '#a0673f');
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
  if (snd) abcSfx.push([s + 2.0, snd, { yawn: .3, 'rain:1.5': .16, psss: .25, rustle: .25, 'brushes:1.2': .3, squish: .3, pour: .3, whoosh: .25, tiptoe: .35, lampclick: .4, clap: .3, crackle2: .35 }[snd] ?? .36]);
  abcSfx.push([s + 3.7, 'pop', .16, (SLOT(i)[0] - 480) / 500]);
  const txt = SAY[i] || `${ABC[i]} is for ${word}!`;
  abcSays.push([who, txt, s + 1.4, s + 4.5, BXW[who], BY, txt.length > 26 ? 22 : txt.length > 20 ? 24 : 28]);
});
const DY = TB ? 30 : 0;

St.episode({
  title: ['Home ABC', 74], sub: 'with The Big Four', accent: '#2b8a3e', cardBg: '#ebfbee',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'homeabc', shift: 0 },
  thumb: ['Home ABC', 'with The Big Four'],
  shots: [
    // 1 – the Big Four come into the cosy living room
    { d: INTRO, draw: (u, c) => {
        room(c.t); shelfFront();
        const k = ease(clamp((u - 1) / 4)), mv = u > 1 && u < 5;
        const xs = { elephant: lerp(-120, FR.elephant[0], k), lion: lerp(-60, FR.lion[0], k), rhino: lerp(1020, FR.rhino[0], k), buffalo: lerp(1080, FR.buffalo[0], k), moving: mv };
        friends(c, (kk, i) => u > 9 && u < 10.4 ? hop(c.t + i, 4, 6) : 0, xs);
        abcStrip(-1, clamp((u - 9.4) / .6));
      },
      says: [['lion', "Brrr! It's snowy outside!", 5.4, 8.6, 260, BY + 40, 28], ['elephant', "Let's find the home ABC!", 8.9, 11.6, 220, BY + 40, 26]],
      big: [['A to Z!', 9.4, 11.6, 480, 240, 66, '#2b8a3e']],
      sfx: [[1.2, 'knock', .3], [3.0, 'tiptoe', .3], [5.4, 'roar', .18], [8.9, 'trumpet', .2], [9.4, 'arp', .4]] },

    // 2 – A to Z
    { d: ABC_D, draw: (u, c) => {
        const i = Math.min(25, Math.floor(u / SEG)), v = u - i * SEG, [word, col, obj] = L[i], who = WHO(i);
        room(c.t); shelfFront();
        const out = clamp((SEG - .35 - v) / .35);
        shelfRow(c.t, i + (v > 3.2 ? 1 : 0), clamp((v - 3.2) / .7));
        friends(c, (k, j) => k === who && v > 3.4 && v < 4.4 ? hop(c.t + j, 4.5, 8) : 0);
        abcStrip(i);
        cushionTile(ABC[i], 345, 248 + DY, .6, col, clamp((v - .4) / .45) * out, c.t);
        frame(obj, 608, 244 + DY, clamp((v - .8) / .45) * out, c.t);
        wordCard(word, 476, 384 + DY, col, clamp((v - 1.1) / .4) * out);
      },
      says: TB ? [] : abcSays, sfx: abcSfx },

    // 3 – recap: 26 tiles light up one by one
    { d: 18, draw: (u, c) => {
        room(c.t); shelfFront(); friends(c);
        x.fillStyle = 'rgba(235,251,238,.96)'; x.fillRect(0, 0, W, 540);
        C.bigText('Home from A to Z!', W / 2, 66, win(u, .3, 17.6, .4), 46, '#2b8a3e');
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

    // 4 – goodbye: the friends wave and walk off before the subscribe pill
    { d: 13, draw: (u, c) => {
        room(c.t); shelfFront(); shelfRow(c.t, 26);
        const off = ease(clamp((u - 4.6) / 1.8)), mv = u > 4.6 && u < 6.4;
        const xs = off > 0 ? { elephant: lerp(FR.elephant[0], -170, off), lion: lerp(FR.lion[0], -130, off), rhino: lerp(FR.rhino[0], 1090, off), buffalo: lerp(FR.buffalo[0], 1130, off), moving: mv } : {};
        friends(c, (k, i) => u > 2.6 && u < 4.6 ? hop(c.t + i * .4, 4, 10) : 0, xs);
      },
      says: [['buffalo', 'Home sweet home!', .4, 2.9, 780, BY + 40, 28], ['rhino', 'Bye-bye, friends!', 3.0, 5.4, 700, BY + 40, 28]],
      sfx: [[.3, 'clocktick', .35], [3.0, 'laugh', .3], [4.0, 'twinkle', .3]] },
  ],
});
