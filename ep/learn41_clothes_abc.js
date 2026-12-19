// Learning series – ABC #14: Clothes ABC with Little Truck Toet.
// A bright winter day on a little shopping street (pastel shops with striped awnings and snow on the roofs). Little Truck Toet
// (electric) and Kiki the kitten stand in front of the clothes shop. Per letter (5 s): alphabet strip, the letter on a big round
// coat button with a stitched edge, an open wardrobe with an original, gently moving piece of clothing (all with a smile) and a
// word card with the coloured first letter; Toet says "A is for Apron!", a soft chime + a matching little sound.
// Letters: Apron, Boots, Cap, Dress, Earmuffs, Flip-flops, Gloves, Hat, Ice skates, Jeans, Kilt, Laces, Mittens, Necktie, Overalls,
// Pajamas, Quilted coat, Raincoat, Socks, T-shirt, Underpants, Vest, Woolly sweater, X is a stitch, Yarn, Zipper.
// Recap: 26 tiles light up one by one, "Well done!"; goodbye, Toet rolls away before the subscribe pill.
// New music: clothesabc_long (lib/audio_clothesabc.py: concertina, harp guitar, quiet treadle sewing machine, D) + sfx zip/snip/cloth.
const C = require('../lib/common'), T = require('../lib/toet'), K = require('../lib/kiki');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, ell, hash, INK } = C;

const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SEG = 5, BX = 210, ROAD = T.ROAD;
const CHIME = ['D5', 'E5', 'F#5', 'A5', 'B5', 'D6', 'E6'];
const TB = !!process.env.THUMBBG;
const TAU = Math.PI * 2;

// ---------- helpers ----------
const st = (lw = 3.5) => { x.lineWidth = lw; x.strokeStyle = INK; x.lineJoin = 'round'; x.lineCap = 'round'; };
const box = (a, b, w, h, r, col, lw = 3.5) => { x.fillStyle = col; st(lw); rr(a, b, w, h, r); x.fill(); if (lw) x.stroke(); };
const poly = (pts, col, lw = 3) => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); if (col) { x.fillStyle = col; x.fill(); } if (lw) { st(lw); x.stroke(); } };
const line = (pts, lw = 3, col = INK) => { x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); };
const eyes = (ax, ay, bx, by, r, t, off = 0, col = INK) => {
  const bl = ((t + off) % 3.7) > 3.55;
  [[ax, ay], [bx, by]].forEach(([a, b]) => { if (bl) { x.beginPath(); x.moveTo(a - r, b); x.lineTo(a + r, b); x.lineWidth = 2.5; x.strokeStyle = col; x.lineCap = 'round'; x.stroke(); } else { circ(a, b, r, col); circ(a + r * .3, b - r * .35, r * .36, '#fff'); } });
};
const sleepy = (ax, ay, bx, by, r, lw = 2.8) => [[ax, ay], [bx, by]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b - r * .4, r, .25, Math.PI - .25); st(lw); x.stroke(); });
const smile = (cx, cy, r, lw = 2.5, col = INK) => { x.beginPath(); x.arc(cx, cy, r, .3, Math.PI - .3); x.lineWidth = lw; x.strokeStyle = col; x.lineCap = 'round'; x.stroke(); };
const cheek = (cx, cy, r = 4) => circ(cx, cy, r, 'rgba(255,110,140,.45)');
const face = (cx, cy, s, t, off = 0) => { eyes(cx - 10 * s, cy, cx + 10 * s, cy, 4 * s, t, off); smile(cx, cy + 5 * s, 6 * s, 2.5); cheek(cx - 17 * s, cy + 6 * s, 3.5 * s); cheek(cx + 17 * s, cy + 6 * s, 3.5 * s); };
const sleepFace = (cx, cy, s) => { sleepy(cx - 10 * s, cy, cx + 10 * s, cy, 4.5 * s); smile(cx, cy + 6 * s, 5 * s, 2.4); cheek(cx - 17 * s, cy + 6 * s, 3.5 * s); cheek(cx + 17 * s, cy + 6 * s, 3.5 * s); };
function star5(cx, cy, r, col, lw = 2.5, rot = 0) { const p = []; for (let i = 0; i < 10; i++) { const a = rot - Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * .47 : r; p.push([cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2]); } poly(p, col, lw); }
function heart(cx, cy, s, col, lw = 3) { x.save(); x.translate(cx, cy); x.scale(s, s); x.beginPath(); x.moveTo(0, 14); x.bezierCurveTo(-30, -6, -16, -30, 0, -14); x.bezierCurveTo(16, -30, 30, -6, 0, 14); x.closePath(); x.fillStyle = col; x.fill(); if (lw) { x.lineWidth = lw / s; x.strokeStyle = INK; x.lineJoin = 'round'; x.stroke(); } x.restore(); }
const floatHearts = (t, cx, cy, n = 3) => { for (let i = 0; i < n; i++) { const k = (t * .45 + i / n) % 1; x.save(); x.globalAlpha *= Math.sin(k * Math.PI); heart(cx + Math.sin(t * 2 + i * 2) * 10 + i * 14, cy - k * 50, .45, ['#ff6b9a', '#e63946', '#f783ac'][i % 3], 0); x.restore(); } };
const zs = (t, cx, cy, n = 3, col = '#5f3dc4') => { for (let i = 0; i < n; i++) { const k = (t * .35 + i / n) % 1; x.save(); x.globalAlpha *= Math.sin(k * Math.PI); x.font = C.FONT(18 + i * 6); x.fillStyle = col; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('z', cx + k * 26 + i * 6, cy - k * 46); x.restore(); } };
const sparkle = (cx, cy, r, col = '#ffe066') => { x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r); x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); x.fillStyle = col; x.fill(); };

// free shape: list of [x,y] (line) or [cx,cy,x,y] (curve)
const cut = (pts, col, lw = 4) => { x.beginPath(); pts.forEach((p, i) => i ? (p.length === 4 ? x.quadraticCurveTo(...p) : x.lineTo(...p)) : x.moveTo(...p)); x.closePath(); if (col) { x.fillStyle = col; x.fill(); } if (lw) { st(lw); x.stroke(); } };
const inside = (pts, fn) => { x.save(); x.beginPath(); pts.forEach((p, i) => i ? (p.length === 4 ? x.quadraticCurveTo(...p) : x.lineTo(...p)) : x.moveTo(...p)); x.closePath(); x.clip(); fn(); x.restore(); };
const stitch = (pts, col = 'rgba(255,255,255,.9)', lw = 2.5) => { x.save(); x.setLineDash([7, 6]); x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'butt'; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); x.restore(); };
const button = (a, b, r, col) => { circ(a, b, r, col, INK, 2); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([p, q]) => circ(a + p * r * .3, b + q * r * .3, r * .14, INK)); };
const mir = fn => [-1, 1].forEach(d => { x.save(); x.scale(d, 1); fn(d); x.restore(); });
const hang = t => x.rotate(Math.sin(t * 1.5) * .035);

// ---------- 26 original clothes (centred on 0,0, inside a ±100 x ±85 area) ----------
const V = {
  apron(t) { hang(t);   // red apron with a big pocket and a wooden spoon
    x.beginPath(); x.arc(0, -56, 26, Math.PI, 0); st(9); x.stroke(); x.beginPath(); x.arc(0, -56, 26, Math.PI, 0); x.strokeStyle = '#fff'; x.lineWidth = 4; x.stroke();
    mir(() => line([[56, 2], [84, 14 + Math.sin(t * 2) * 4], [92, 34]], 6, '#c92a2a'));
    cut([[-34, -58], [34, -58], [38, -14, 60, 0], [66, 74], [0, 88, -66, 74], [-60, 0], [-38, -14, -34, -58]], '#ff6b6b');
    line([[18, 20], [26, -2]], 5, '#b07a45'); ell(27, -6, 8, 10, '#d9a066', INK, 2.5);
    box(-36, 20, 72, 40, 10, '#fff5f5', 3); stitch([[-30, 27], [30, 27]], '#ff6b6b'); face(0, -26, .95, t, .2); heart(0, 44, .7, '#ff6b6b', 2); },
  boots(t) {   // yellow rain boots stomping
    [-1, 1].forEach(d => { x.save(); x.translate(d * 44, -Math.max(0, Math.sin(t * 2.6 + (d > 0 ? Math.PI : 0))) * 10); const p = [[-26, -62], [22, -62], [22, 14], [26, 20, 44, 26], [54, 34, 48, 56], [-26, 56]];
      cut(p, '#ffd43b'); box(-30, -70, 56, 16, 7, '#f08c00', 3); box(-28, 50, 78, 12, 5, '#f08c00', 3); face(-1, -20, .72, t, d); x.restore(); }); },
  cap(t) {   // green baseball cap
    x.save(); x.translate(-6, 4 + Math.sin(t * 2) * 3); x.rotate(-.06);
    cut([[50, 22], [100, 20, 102, 42], [70, 50, 20, 40]], '#2b8a3e'); cut([[-72, 34], [-78, -54, 0, -56], [76, -54, 74, 34], [0, 46, -72, 34]], '#51cf66');
    x.beginPath(); x.moveTo(-24, -50); x.quadraticCurveTo(-34, 0, -26, 38); x.moveTo(24, -50); x.quadraticCurveTo(34, 0, 28, 38); st(2.5); x.stroke(); circ(0, -58, 7, '#2b8a3e', INK, 3); face(0, 4, 1, t, .6); x.restore(); },
  dress(t) { hang(t); const w = Math.sin(t * 2) * 5;   // twirly polka-dot dress
    const p = [[-30, -70], [-14, -54, 0, -54], [14, -54, 30, -70], [44, -58], [30, -14], [64 + w, 30, 82 + w, 66], [54, 82, 28 + w, 70], [0, 84, -28 + w, 70], [-54, 82, -82 + w, 66], [-64 + w, 30, -30, -14], [-44, -58]];
    cut(p, '#f783ac'); inside(p, () => { for (let r = 0; r < 4; r++) for (let i = -4; i < 5; i++) circ(i * 24 + (r % 2) * 12, 10 + r * 18, 4.5, 'rgba(255,255,255,.85)'); }); box(-32, -20, 64, 13, 5, '#e64980', 3); heart(0, -12, .5, '#fff', 2); face(0, -38, .6, t, 1); },
  earmuffs(t) {   // fluffy purple earmuffs
    x.beginPath(); x.arc(0, 10, 62, Math.PI * 1.02, -Math.PI * .02); st(15); x.stroke(); x.beginPath(); x.arc(0, 10, 62, Math.PI * 1.02, -Math.PI * .02); x.strokeStyle = '#ffd43b'; x.lineWidth = 8; x.stroke();
    [-1, 1].forEach(d => { const cx = d * 62; for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + Math.sin(t * 1.5) * .1; circ(cx + Math.cos(a) * 26, 26 + Math.sin(a) * 28, 10, '#b197fc', INK, 2.5); } ell(cx, 26, 28, 30, '#b197fc'); face(cx, 22, .72, t, d); }); },
  flipflops(t) {   // a pair of summer flip-flops
    [-1, 1].forEach(d => { x.save(); x.translate(d * 42, 2 + Math.sin(t * 2.4 + d) * 4); x.rotate(d * .12); cut([[-28, -50], [0, -88, 28, -50], [34, -10, 24, 20], [32, 76, 0, 78], [-32, 76, -24, 20], [-34, -10, -28, -50]], '#3bc9db');
      const strap = (c, l) => { x.beginPath(); x.moveTo(-28, 2); x.quadraticCurveTo(-12, -26, 0, -44); x.quadraticCurveTo(12, -26, 28, 2); x.strokeStyle = c; x.lineWidth = l; x.lineCap = 'round'; x.stroke(); }; strap(INK, 13); strap('#ff922b', 7); circ(0, -44, 7, '#ffd43b', INK, 2.5); face(0, 34, .7, t, d + 2); x.restore(); }); },
  gloves(t) {   // blue five-finger gloves waving
    mir(d => { x.save(); x.translate(46, 26); x.rotate(.14 + Math.sin(t * 2.6 + d) * .07); [[-22, -54, -.12], [-7, -64, -.04], [9, -62, .04], [24, -50, .14]].forEach(([a, b, r]) => { x.save(); x.translate(a, -8); x.rotate(r); box(-8, b + 10, 16, 56, 8, '#4dabf7', 3.5); x.restore(); });
      x.save(); x.translate(-28, 12); x.rotate(-.75); box(-8, -36, 17, 44, 8, '#4dabf7', 3.5); x.restore(); box(-32, -18, 64, 50, 16, '#4dabf7', 3.5); x.fillStyle = '#4dabf7'; x.fillRect(-28, -22, 56, 20); box(-30, 28, 60, 18, 7, '#1c7ed6', 3.5); x.save(); x.scale(d, 1); face(0, 2, .72, t, d); x.restore(); x.restore(); }); },
  hat(t) {   // straw sun hat with a ribbon and a flower
    x.save(); x.translate(0, Math.sin(t * 1.8) * 4); ell(0, 34, 96, 24, '#ffe8a3', INK, 4); cut([[-52, 32], [-58, -50, 0, -54], [58, -50, 52, 32], [0, 48, -52, 32]], '#ffe066'); cut([[-54, 12], [0, 30, 54, 12], [53, 32], [0, 48, -53, 32]], '#ff6b6b', 3.5);
    face(0, -14, 1, t, .4); for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + t * .4; circ(44 + Math.cos(a) * 10, 24 + Math.sin(a) * 10, 7.5, '#fff', INK, 2); } circ(44, 24, 6, '#ffd43b', INK, 2); x.restore(); },
  iceskates(t) {   // white skates with silver blades
    [-1, 1].forEach(d => { x.save(); x.translate(d * 44 - 6 + Math.sin(t * 1.8 + d) * 5, -6 + (d > 0 ? 8 : -4)); line([[-30, 72], [44, 72], [52, 64]], 7, '#748ffc'); line([[-18, 52], [-18, 70]], 5); line([[28, 52], [28, 70]], 5); cut([[-24, -62], [18, -62], [18, 8], [24, 16, 40, 22], [52, 30, 46, 52], [-26, 52], [-30, 0, -24, -62]], '#f8f9fa'); box(-28, -72, 50, 18, 9, '#ffc9c9', 3); [-34, -18, -2].forEach(b => line([[2, b], [17, b + 4]], 3, '#e64980')); face(-4, 24, .62, t, d); x.restore(); }); },
  jeans(t) { hang(t); const p = [[-46, -70], [46, -70], [62, 74], [12, 78], [0, -4], [-12, 78], [-62, 74]];   // blue jeans
    cut(p, '#4263eb'); box(-47, -76, 94, 16, 5, '#364fc7', 3.5); stitch([[-30, -54], [-40, -30], [-50, -28]]); stitch([[30, -54], [40, -30], [50, -28]]); [-1, 1].forEach(d => { box(d * 37 - 26, 64, 52, 14, 5, '#91a7ff', 3); }); button(0, -68, 6, '#ffd43b'); face(0, -34, .8, t, 1.1); box(22, 16, 24, 22, 4, '#ff922b', 2.5); stitch([[26, 20], [42, 20], [42, 34], [26, 34], [26, 20]]); },
  kilt(t) { hang(t); const w = Math.sin(t * 2) * 4, p = [[-48, -48], [48, -48], [80 + w, 60], [0, 78, -80 + w, 60]];   // tartan kilt
    cut(p, '#e03131'); inside(p, () => { for (let i = -5; i <= 5; i++) { x.beginPath(); x.moveTo(i * 10, -50); x.lineTo(i * 17 + w, 80); x.strokeStyle = i % 2 ? '#2b8a3e' : '#ffd43b'; x.lineWidth = i % 2 ? 6 : 2.5; x.stroke(); } [-24, 2, 28, 54].forEach((b, i) => { x.fillStyle = i % 2 ? 'rgba(255,212,59,.75)' : 'rgba(43,138,62,.65)'; x.fillRect(-100, b, 200, i % 2 ? 4 : 9); }); }); cut(p, null); box(-52, -60, 104, 20, 7, '#343a40', 3.5); circ(0, 10, 25, '#fff5f5', INK, 3); face(0, 6, .72, t, 1.4); },
  laces(t) {   // sneaker with big laces tied in a bow
    const b = Math.sin(t * 2.4) * .12; cut([[-84, 40], [-84, -10, -70, -44], [-40, -36, -26, -50], [0, -10, 44, 2], [88, 8, 88, 40]], '#ff922b'); box(-90, 36, 182, 20, 9, '#fff', 4); stitch([[-76, 46], [78, 46]], '#ff922b');
    [[-22, -34], [-8, -20], [8, -9]].forEach(([a, c]) => line([[a - 10, c + 12], [a + 14, c - 2]], 6, '#fff')); [-1, 1].forEach(d => { x.save(); x.translate(-18, -46); x.rotate(d * (.5 + b)); ell(d * 24, -8, 24, 12, null, INK, 10); ell(d * 24, -8, 24, 12, null, '#fff', 5); x.restore(); line([[-18, -46], [-18 + d * 14, -18]], 5, '#e9ecef'); }); circ(-18, -46, 8, '#fff', INK, 3); face(-48, 8, .85, t, .9); star5(44, 22, 10, '#fff', 2); },
  mittens(t) {   // red mittens on a string with snowflakes
    x.beginPath(); x.moveTo(-50, -30); x.quadraticCurveTo(0, -96 + Math.sin(t * 2) * 4, 50, -30); st(5); x.strokeStyle = '#ffd43b'; x.stroke(); mir(d => { x.save(); x.translate(48, 0); x.rotate(-.08 + Math.sin(t * 2 + d) * .06); x.save(); x.translate(-30, 14); x.rotate(.7); box(-11, -16, 22, 42, 11, '#e03131'); x.restore(); cut([[-30, -18], [30, -18], [40, 62, 0, 66], [-40, 62, -30, -18]], '#e03131'); box(-34, -36, 68, 22, 9, '#fff5f5', 3.5); x.save(); x.scale(d, 1); face(0, 14, .85, t, d); x.restore(); for (let i = 0; i < 3; i++) { x.save(); x.translate(0, 44); x.rotate(i * Math.PI / 3); line([[0, -9], [0, 9]], 3, '#fff'); x.restore(); } x.restore(); }); },
  necktie(t) { hang(t); const p = [[-13, -44], [13, -44], [30, 52], [0, 84], [-30, 52]];   // striped necktie on a collar
    cut(p, '#7950f2'); inside(p, () => { for (let i = -2; i < 8; i++) { x.save(); x.translate(0, -30 + i * 24); x.rotate(-.5); x.fillStyle = '#ffd43b'; x.fillRect(-60, 0, 120, 7); x.restore(); } }); cut(p, null); cut([[0, -50], [-34, -82], [-70, -44], [-40, -22]], '#fff'); cut([[0, -50], [34, -82], [70, -44], [40, -22]], '#fff'); cut([[-19, -68], [19, -68], [13, -40], [-13, -40]], '#7950f2'); circ(0, 38, 24, '#f3f0ff', INK, 3); face(0, 34, .7, t, .3); },
  overalls(t) { hang(t);   // denim overalls with straps
    mir(() => { line([[26, -30], [34, -84]], 14); line([[26, -30], [34, -84]], 7, '#339af0'); }); cut([[-34, -38], [34, -38], [38, 0], [54, 6], [60, 76], [12, 80], [0, 34], [-12, 80], [-60, 76], [-54, 6], [-38, 0]], '#339af0'); box(-22, -10, 44, 30, 7, '#74c0fc', 3); stitch([[-17, -4], [17, -4]]); button(-26, -32, 7, '#ffd43b'); button(26, -32, 7, '#ffd43b'); [-1, 1].forEach(d => box(d * 36 - 25, 66, 50, 13, 5, '#d0ebff', 3)); face(0, -22, .62, t, 1.7); star5(0, 8, 8, '#ffd43b', 2); },
  pajamas(t) { hang(t); const p = [[-24, -70], [0, -58, 24, -70], [78, -42], [64, -8], [42, -18], [44, 36], [-44, 36], [-42, -18], [-64, -8], [-78, -42]];   // star pajamas
    cut([[-38, 26], [38, 26], [42, 82], [8, 82], [0, 50], [-8, 82], [-42, 82]], '#748ffc'); cut(p, '#91a7ff'); [[-28, 16], [26, -6], [-56, -32], [56, -30], [28, 22], [-26, 60], [24, 62]].forEach(([a, b], i) => star5(a, b, 7, '#fff3bf', 1.5, i)); [-30, 18].forEach(b => button(0, b === -30 ? -48 : 24, 5, '#fff')); sleepFace(0, -16, .95); zs(t, 52, -50, 2); },
  quiltedcoat(t) { hang(t); const p = [[-26, -62], [26, -62], [84, -30], [78, 34], [52, 34], [50, 2], [52, 76], [-52, 76], [-50, 2], [-52, 34], [-78, 34], [-84, -30]];   // puffy quilted coat
    cut(p, '#20c997'); inside(p, () => { for (let i = -6; i < 8; i++) { line([[i * 26 - 60, -70], [i * 26 + 90, 80]], 2, 'rgba(9,90,70,.55)'); line([[i * 26 + 60, -70], [i * 26 - 90, 80]], 2, 'rgba(9,90,70,.55)'); } }); cut(p, null); for (let i = 0; i < 7; i++) circ(-30 + i * 10, -62 + Math.abs(i - 3) * -2, 9, '#fff4e6', INK, 2); line([[0, -50], [0, 76]], 3); circ(0, 2, 26, '#e6fcf5', INK, 3); face(0, -2, .78, t, .8); button(0, 44, 6, '#ffd43b'); button(0, 64, 6, '#ffd43b'); },
  raincoat(t) {   // yellow raincoat with a hood and drops
    for (let i = 0; i < 6; i++) { const k = (t * .7 + i / 6) % 1; x.globalAlpha = Math.sin(k * Math.PI); ell(-92 + i * 37, -84 + k * 150, 3.5, 6, '#4dabf7'); } x.globalAlpha = 1; hang(t); const p = [[-30, -40], [30, -40], [78, 14], [56, 34], [44, 18], [62, 78], [-62, 78], [-44, 18], [-56, 34], [-78, 14]];
    cut(p, '#ffd43b'); circ(0, -46, 36, '#ffd43b', INK, 4); ell(0, -42, 25, 26, '#fff9db', INK, 3); face(0, -44, .72, t, .5); line([[0, -10], [0, 78]], 3); [6, 30, 54].forEach(b => box(-9, b, 18, 7, 3, '#f08c00', 2)); [-1, 1].forEach(d => box(d * 32 - 13, 40, 26, 16, 5, '#fcc419', 2.5)); },
  socks(t) {   // two odd striped socks dancing
    [-1, 1].forEach(d => { x.save(); x.translate(d * 40 - 8, Math.sin(t * 2.4 + d) * 5); const p = [[-20, -72], [22, -72], [22, 14], [60, 24, 54, 48], [46, 70, 0, 66], [-28, 62, -22, 20]]; cut(p, d > 0 ? '#ffa8a8' : '#a9e34b'); inside(p, () => { for (let i = 0; i < 4; i++) { x.fillStyle = d > 0 ? '#f03e3e' : '#5c940d'; x.fillRect(-30, -54 + i * 18, 60, 7); } circ(46, 52, 20, d > 0 ? '#f03e3e' : '#5c940d'); }); cut(p, null); box(-24, -80, 50, 15, 7, '#fff', 3); x.save(); circ(2, 30, 21, '#fff', INK, 2.5); face(2, 27, .62, t, d); x.restore(); x.restore(); }); },
  tshirt(t) { hang(t); const p = [[-28, -62], [0, -40, 28, -62], [84, -34], [66, 4], [44, -8], [46, 72], [-46, 72], [-44, -8], [-66, 4], [-84, -34]];   // orange t-shirt with a smiling sun
    cut(p, '#ff922b'); x.beginPath(); x.moveTo(-28, -62); x.quadraticCurveTo(0, -40, 28, -62); st(8); x.strokeStyle = '#fff'; x.stroke(); for (let i = 0; i < 10; i++) { const a = i * TAU / 10 + t * .3; line([[Math.cos(a) * 30, 16 + Math.sin(a) * 30], [Math.cos(a) * 38, 16 + Math.sin(a) * 38]], 5, '#ffe066'); } circ(0, 16, 25, '#ffe066', INK, 3); face(0, 12, .78, t, 1.2); },
  underpants(t) { x.rotate(Math.sin(t * 2.4) * .05); const p = [[-72, -46], [72, -46], [74, 8, 62, 20], [24, 20, 18, 58], [-18, 58], [-24, 20, -62, 20], [-74, 8, -72, -46]];   // funny dotted underpants
    cut(p, '#fff'); inside(p, () => { for (let i = 0; i < 16; i++) circ(-70 + (i * 41) % 150, -30 + (i % 5) * 18, 6, ['#ffa8a8', '#74c0fc', '#8ce99a'][i % 3]); }); cut(p, null); box(-76, -60, 152, 20, 8, '#4dabf7', 3.5); circ(0, 0, 25, '#fff', INK, 2.5); face(0, -4, .78, t, .2); },
  vest(t) { hang(t);   // smart purple vest with a pocket watch chain
    mir(d => { cut([[4, 76], [4, -8], [26, -70], [46, -66], [48, -30, 58, -14], [60, 54], [30, 82]], '#845ef7'); }); cut([[-24, -68], [0, -8], [24, -68], [0, -58, -24, -68]], '#f3d9fa', 3); [8, 30, 52].forEach(b => button(-4, b, 6, '#ffd43b')); [-1, 1].forEach(d => { eyes(d * 30 - 8, -14, d * 30 + 8, -14, d > 0 ? 3.6 : 3.6, t, .6); smile(d * 30, -8, 5, 2.4); }); box(18, 26, 30, 8, 4, '#5f3dc4', 2.5); box(-48, 26, 30, 8, 4, '#5f3dc4', 2.5); x.beginPath(); x.moveTo(2, 30); x.quadraticCurveTo(18, 52 + Math.sin(t * 2) * 3, 34, 32); x.strokeStyle = '#fcc419'; x.lineWidth = 3.5; x.stroke(); },
  woollysweater(t) { hang(t); const p = [[-26, -64], [26, -64], [64, -46], [92, 44], [64, 54], [46, 0], [48, 70], [-48, 70], [-46, 0], [-64, 54], [-92, 44], [-64, -46]];   // knitted sweater
    cut(p, '#4dabf7'); inside(p, () => { [-32, 46].forEach(b => { for (let i = -10; i < 11; i++) poly([[i * 12 - 6, b + 7], [i * 12, b - 5], [i * 12 + 6, b + 7]], i % 2 ? '#fff' : '#ffd43b', 0); }); }); cut(p, null); box(-28, -76, 56, 18, 8, '#1c7ed6', 3.5); box(-50, 62, 100, 15, 6, '#1c7ed6', 3.5); circ(0, 8, 27, '#e7f5ff', INK, 3); face(0, 4, .82, t, 1.9); },
  xstitch(t) {   // embroidery hoop: a big red X made of thread, needle
    circ(0, 2, 74, '#b07a45', INK, 4); circ(0, 2, 64, '#fffdf5', INK, 3); x.save(); x.beginPath(); x.arc(0, 2, 62, 0, 7); x.clip(); for (let i = -6; i < 7; i++) { line([[i * 11, -70], [i * 11, 74]], 1, 'rgba(160,140,110,.35)'); line([[-70, i * 11 + 2], [70, i * 11 + 2]], 1, 'rgba(160,140,110,.35)'); } x.restore();
    const k = clamp((Math.sin(t * .9 - 1) + 1.1)); line([[-32, -32], [32, 32]], 20); line([[-32, -32], [32, 32]], 12, '#f03e3e'); line([[32, -32], [-32, 32]], 20); line([[32, -32], [-32, 32]], 12, '#ff6b6b'); face(0, -2, .6, t, .4); x.save(); x.translate(52 + Math.sin(t * 2) * 4, 30 + Math.cos(t * 2) * 3); x.rotate(.7); line([[0, -26], [0, 26]], 5, '#868e96'); ell(0, -22, 2, 5, '#fff'); x.restore(); box(-11, -86, 22, 16, 5, '#fcc419', 3); },
  yarn(t) {   // pink ball of yarn with knitting needles
    const r = Math.sin(t * 1.4) * .12; [-1, 1].forEach(d => { x.save(); x.rotate(d * .6); line([[0, 30], [0, -84]], 8); line([[0, 30], [0, -84]], 4, '#d9a066'); circ(0, -86, 7, '#4dabf7', INK, 2.5); x.restore(); });
    x.beginPath(); x.moveTo(30, 58); x.bezierCurveTo(90, 84, 60, 40 + Math.sin(t * 2) * 5, 96, 62); st(6); x.strokeStyle = '#f783ac'; x.stroke(); x.save(); x.translate(0, 16); x.rotate(r); circ(0, 0, 56, '#f783ac', INK, 4); x.beginPath(); x.arc(0, 0, 54, 0, 7); x.clip(); for (let i = 0; i < 5; i++) { x.beginPath(); x.ellipse(-30 + i * 6, -30 + i * 4, 62, 26 + i * 9, .7, 0, 7); x.strokeStyle = '#e64980'; x.lineWidth = 3; x.stroke(); } x.restore(); circ(4, 20, 26, '#fff0f6', INK, 2.5); face(4, 16, .8, t, 1.5); },
  zipper(t) {   // a big zipper going up and down
    const k = .5 - .5 * Math.cos(t * 1.4), zy = lerp(56, -38, k); [-1, 1].forEach(d => { cut([[d * 4, 78], [d * 4, zy], [d * 8, zy - 20, d * 24, -78], [d * 66, -78], [d * 66, 78]], '#fa5252'); stitch([[d * 56, -70], [d * 56, 70]]); });
    for (let b = -74; b < 78; b += 9) { const op = b < zy ? clamp((zy - b) / 40) * 12 * clamp((zy - b) / 30) : 0; [-1, 1].forEach(d => { x.fillStyle = '#ffd43b'; x.fillRect(d * (op + 4) - 5, b + (d > 0 ? 4 : 0), 10, 4.5); x.strokeStyle = INK; x.lineWidth = 1; x.strokeRect(d * (op + 4) - 5, b + (d > 0 ? 4 : 0), 10, 4.5); }); }
    box(-13, zy - 10, 26, 22, 6, '#ced4da', 3); box(-6, zy + 12, 12, 24, 5, '#f1f3f5', 3); face(-38, 34, .62, t, .7); face(38, 34, .62, t, .7); },
};

const L = [
  ['Apron', '#e03131', 'apron', 'cloth'], ['Boots', '#e8590c', 'boots', 'squeakyboot'], ['Cap', '#2b8a3e', 'cap', 'pop'], ['Dress', '#d6336c', 'dress', 'cloth'],
  ['Earmuffs', '#7048e8', 'earmuffs', 'puf'], ['Flip-flops', '#0c8599', 'flipflops', 'clap'], ['Gloves', '#1c7ed6', 'gloves', 'cloth'], ['Hat', '#e8590c', 'hat', 'hatland'],
  ['Ice skates', '#4263eb', 'iceskates', 'scrape'], ['Jeans', '#364fc7', 'jeans', 'zip'], ['Kilt', '#c92a2a', 'kilt', 'cloth'], ['Laces', '#e8590c', 'laces', 'swish'],
  ['Mittens', '#e03131', 'mittens', 'puf'], ['Necktie', '#7048e8', 'necktie', 'swish'], ['Overalls', '#1c7ed6', 'overalls', 'pop'], ['Pajamas', '#4263eb', 'pajamas', 'yawn'],
  ['Quilted coat', '#099268', 'quiltedcoat', 'cloth'], ['Raincoat', '#e67700', 'raincoat', 'splash'], ['Socks', '#e03131', 'socks', 'tiptoe'], ['T-shirt', '#e8590c', 'tshirt', 'cloth'],
  ['Underpants', '#1c7ed6', 'underpants', 'laugh'], ['Vest', '#7048e8', 'vest', 'pop'], ['Woolly sweater', '#1c7ed6', 'woollysweater', 'puf'], ['X is a stitch', '#e03131', 'xstitch', 'snip'],
  ['Yarn', '#d6336c', 'yarn', 'purr'], ['Zipper', '#e03131', 'zipper', 'zip'],
];

// ---------- learning UI ----------
function abcStrip(curIdx, k = 1) {
  if (TB || k <= 0) return;
  const w = 880, x0 = W / 2 - w / 2, step = w / 26;
  x.save(); x.globalAlpha *= k; x.fillStyle = 'rgba(255,255,255,.95)'; x.strokeStyle = INK; x.lineWidth = 3; rr(x0 - 10, 18, w + 20, 46, 22); x.fill(); x.stroke();
  x.textAlign = 'center'; x.textBaseline = 'middle';
  for (let i = 0; i < 26; i++) { const cx = x0 + step * (i + .5), on = i === curIdx, done = i < curIdx;
    if (on) circ(cx, 41, 18, '#ffe3e3', INK, 2.5);
    x.font = C.FONT(on ? 28 : 21); x.fillStyle = on ? '#e03131' : done ? INK : 'rgba(29,53,87,.4)'; x.fillText(ABC[i], cx, 43); }
  x.restore();
}
function letterButton(Lt, cx, cy, s, col, k, t) {   // the letter on a big round coat button with a stitched edge
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy); const sc = s * (.6 + .4 * ease(k)); x.scale(sc, sc); x.rotate((1 - ease(k)) * -1.2 + Math.sin(t * 1.2) * .03);
  circ(0, 8, 116, 'rgba(0,0,0,.16)'); circ(0, 0, 114, col, INK, 5); circ(0, 0, 88, '#fff', INK, 4);
  x.save(); x.setLineDash([13, 10]); x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 5; x.beginPath(); x.arc(0, 0, 101, 0, 7); x.stroke(); x.restore();
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = C.FONT('MW'.includes(Lt) ? 78 : 104); x.fillStyle = col; x.lineWidth = 6; x.strokeStyle = INK; x.lineJoin = 'round';
  x.strokeText(Lt + Lt.toLowerCase(), 0, 10); x.fillText(Lt + Lt.toLowerCase(), 0, 10); x.restore();
}
function wardrobe(name, cx, cy, k, t) {   // an open wardrobe with the piece of clothing inside
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy); const op = ease(k);
  [-1, 1].forEach(d => { const w = lerp(60, 34, op) * d, a = 112 * d; if (op < .5) return; x.fillStyle = '#d9a066'; st(4); x.beginPath(); x.moveTo(a, -98); x.lineTo(a + w, -84); x.lineTo(a + w, 100); x.lineTo(a, 92); x.closePath(); x.fill(); x.stroke(); circ(a + w * .8, 6, 4.5, '#ffd43b', INK, 2); });
  box(-114, -100, 228, 196, 14, '#c68b4f', 4); box(-102, -88, 204, 172, 8, '#fff9f0', 3);
  x.save(); rr(-101, -87, 202, 170, 8); x.clip(); for (let i = 0; i < 6; i++) { x.fillStyle = i % 2 ? '#fff3e0' : '#fffaf3'; x.fillRect(-102 + i * 34, -88, 34, 172); } line([[-102, -78], [102, -78]], 5, '#adb5bd');
  x.translate(0, 4); x.scale(.86, .86); V[name](t); x.restore();
  cut([[-100, -100], [0, -126, 100, -100]], '#d9a066', 4); heart(0, -108, .42, '#ff6b6b', 2); [-84, 84].forEach(a => box(a - 10, 95, 20, 9, 4, '#a0673f', 3)); x.restore();
}
function wordCard(txt, cx, cy, col, k) {
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.font = C.FONT(txt.length > 12 ? 36 : 44); const w = x.measureText(txt).width + 56;
  x.translate(cx, cy); const sc = .7 + .3 * ease(k); x.scale(sc, sc);
  x.fillStyle = '#fff'; x.strokeStyle = INK; x.lineWidth = 4; rr(-w / 2, -32, w, 64, 30); x.fill(); x.stroke();
  x.textAlign = 'left'; x.textBaseline = 'middle'; const lw = x.measureText(txt[0]).width, px = -w / 2 + 28;
  x.fillStyle = col; x.fillText(txt[0], px, 3); x.fillStyle = INK; x.fillText(txt.slice(1), px + lw, 3); x.restore();
}

// ---------- the little shopping street on a bright winter day ----------
const SHOPS = [[-30, 170, 190, '#ffd8a8', '#e8590c'], [140, 190, 214, '#d0ebff', '#1c7ed6'], [330, 180, 186, '#ffdeeb', '#d6336c'], [510, 200, 220, '#d3f9d8', '#2b8a3e'], [710, 170, 192, '#fff3bf', '#e67700'], [880, 130, 210, '#e5dbff', '#7048e8']];
function street(t) {
  const g = x.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#a5d8ff'); g.addColorStop(1, '#f3fbff'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  circ(96, 116, 52, 'rgba(255,240,170,.5)'); circ(96, 116, 34, '#ffe066');
  for (let i = 0; i < 4; i++) { const cx = ((hash(i + 21) * 1200 + t * (4 + i * 2)) % 1200) - 120, cy = 96 + hash(i + 31) * 60; x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); [[0, 0, 16], [20, -8, 22], [42, 0, 16]].forEach(([a, b, r]) => { x.moveTo(cx + a + r, cy + b); x.arc(cx + a, cy + b, r, 0, 7); }); x.fill(); }
  const by = ROAD - 14;
  SHOPS.forEach(([sx, sw, sh, col, ac], i) => { const top = by - sh; x.fillStyle = col; x.strokeStyle = 'rgba(29,53,87,.35)'; x.lineWidth = 2.5; x.beginPath(); x.rect(sx, top, sw, sh); x.fill(); x.stroke();
    x.fillStyle = '#fff'; x.beginPath(); x.moveTo(sx - 6, top + 8); for (let a = 0; a <= sw; a += sw / 5) x.quadraticCurveTo(sx + a - sw / 10, top + 18 + (i % 2) * 4, sx + a, top + 8); x.lineTo(sx + sw + 6, top - 8); x.lineTo(sx - 6, top - 8); x.closePath(); x.fill();
    [0, 1].forEach(q => { x.fillStyle = 'rgba(255,255,255,.75)'; rr(sx + sw * (.16 + q * .42), top + 34, sw * .24, 40, 5); x.fill(); x.stroke(); });
    const ay = by - 100, n = 7; for (let q = 0; q < n; q++) { x.fillStyle = q % 2 ? '#fff' : ac; x.globalAlpha = .75; x.beginPath(); const a = sx + 10 + q * (sw - 20) / n, w = (sw - 20) / n; x.moveTo(a, ay); x.lineTo(a + w, ay); x.lineTo(a + w, ay + 20); x.arc(a + w / 2, ay + 20, w / 2, 0, Math.PI); x.closePath(); x.fill(); x.globalAlpha = 1; }
    x.fillStyle = 'rgba(255,255,255,.7)'; rr(sx + 18, by - 62, sw * .5, 48, 5); x.fill(); x.stroke(); x.fillStyle = ac; x.globalAlpha = .55; rr(sx + sw * .68, by - 66, sw * .2, 66, 5); x.fill(); x.globalAlpha = 1; });
  x.fillStyle = '#eef5fb'; x.fillRect(0, ROAD - 16, W, 16); x.fillStyle = '#8d99a8'; x.fillRect(0, ROAD, W, 70);
  x.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 13; i++) x.fillRect(i * 80, ROAD + 33, 44, 5); x.fillStyle = '#f4f9fd'; x.fillRect(0, ROAD + 70, W, H - ROAD - 70);
  for (let i = 0; i < 12; i++) { const fx = hash(i + 30) * W + Math.sin(t * .7 + i) * 12, fy = ((hash(i + 8) * 600 + t * 15) % 600) - 30; circ(fx, fy, 2 + hash(i) * 1.5, 'rgba(255,255,255,.95)'); }
}
const KX = 560;
function scene(t, o = {}) { street(t); if (!o.noKiki) K.kitten(o.kx ?? KX, ROAD + 2 - (o.kh || 0), t, .95, { look: -1, mouth: o.km || 0, flip: o.kf }); }
function truck(t, o = {}) { return T.truck(Object.assign({ t, dist: 0, moving: false, bx: BX, happy: true, night: 0 }, o)); }

// ---------- timeline ----------
const INTRO = 11, ABC_D = 26 * SEG;
const abcSays = [], abcSfx = [];
L.forEach(([word, col, obj, snd], i) => {
  const s = i * SEG; abcSfx.push([s + .5, `chime:${CHIME[i % 7]}`, .45], [s + 1.3, snd, { laugh: .16, yawn: .18, splash: .2, scrape: .12, zip: .22, purr: .2 }[snd] ?? .28]);
  const txt = word === 'X is a stitch' ? 'X is a stitch!' : `${ABC[i]} is for ${word}!`;
  abcSays.push(['toet', txt, s + 1.6, s + 4.5, BX + 30, 236, txt.length > 20 ? 23 : txt.length > 16 ? 25 : 28]);
});

St.episode({
  title: ['Clothes ABC', 76], sub: 'with Little Truck Toet', accent: '#e03131', cardBg: '#fff7f5',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'clothesabc', shift: 0 }, thumb: ['Clothes ABC', 'with Little Truck Toet'],
  shots: [
    { d: INTRO, draw: (u, c) => { const k = ease(clamp((u - 1) / 5)), bx = lerp(-300, BX, k); scene(c.t, { km: c.talk('kiki') * .9, kh: u > 5.4 && u < 6.8 ? Math.abs(Math.sin(u * 6)) * 10 : 0 });
        truck(c.t, { bx, moving: k < 1 && u > 1, dist: k * 400, mouth: c.talk('toet') }); abcStrip(-1, clamp((u - 8.4) / .6)); },
      says: [['kiki', 'What can I wear?', 5.4, 8.0, KX, 300, 28], ['toet', "Let's learn the ABC!", 8.2, 10.8, BX + 40, 236, 28]], sfx: [[4.9, 'honk', .22], [5.4, 'meow', .2], [8.4, 'twinkle:D6', .25]] },
    { d: ABC_D, draw: (u, c) => { const i = Math.min(25, Math.floor(u / SEG)), v = u - i * SEG, [word, col, obj] = L[i], out = clamp((SEG - .35 - v) / .35), dy = TB ? 62 : 0;
        scene(c.t, { kh: v > 1.2 && v < 2.2 ? Math.abs(Math.sin((v - 1.2) * Math.PI * 2)) * 9 : 0 }); truck(c.t, { dist: 400, mouth: c.talk('toet') }); abcStrip(i);
        letterButton(ABC[i], 490, 196 + dy, .68, col, clamp((v - .4) / .45) * out, c.t); wardrobe(obj, 762, 206 + dy, clamp((v - .8) / .45) * out, c.t); wordCard(word, 762, 352 + dy, col, clamp((v - 1.1) / .4) * out); },
      says: TB ? [] : abcSays, sfx: abcSfx },
    // 3 – recap
    { d: 18, draw: (u, c) => {
        scene(c.t, { noKiki: true });
        truck(c.t, { dist: 400, mouth: c.talk('toet') });
        x.fillStyle = 'rgba(255,248,245,.97)'; x.fillRect(0, 0, W, 540);
        C.bigText('A to Z – all together!', W / 2, 74, win(u, .3, 17.6, .4), 50, '#e03131');
        const cols = ['#e63946', '#2f9e44', '#e9a800', '#3a86ff', '#9b5de5', '#ff7a45'];
        for (let i = 0; i < 26; i++) { const r = Math.floor(i / 9), cc = i % 9, n = r === 2 ? 8 : 9;
          const cx = W / 2 + (cc - (n - 1) / 2) * 92, cy = 170 + r * 96, t0 = 1.6 + i * .5, k = clamp((u - t0) / .3), on = u >= t0 && u < t0 + .5;
          x.save(); x.globalAlpha = .25 + .75 * k; x.translate(cx, cy); const sc = on ? 1.14 : 1; x.scale(sc, sc);
          if (on) circ(0, 0, 46, 'rgba(255,214,90,.6)');
          x.fillStyle = k > 0 ? cols[i % 6] : '#c9c9c9'; x.strokeStyle = INK; x.lineWidth = 3; rr(-34, -34, 68, 68, 12); x.fill(); x.stroke();
          x.font = C.FONT(44); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ABC[i], 0, 4); x.restore(); }
        C.bigText('Well done!', W / 2, 482, win(u, 15.2, 17.8, .3), 46, '#2f9e44');
      },
      sfx: Array.from({ length: 26 }, (_, i) => [1.6 + i * .5, `chime:${CHIME[i % 7]}`, .3]).concat([[15.2, 'cheer', .3]]) },

    { d: 12, draw: (u, c) => { const k = ease(clamp((u - 3.2) / 2.2)); scene(c.t, { kx: lerp(KX, 1060, k), kf: k > 0, kh: k > 0 && k < 1 ? Math.abs(Math.sin(u * 9)) * 9 : 0, km: c.talk('kiki') * .9 });
        truck(c.t, { bx: lerp(BX, 1150, ease(clamp((u - 3.5) / 2.0))), moving: u > 3.5 && u < 5.5, dist: 400 + k * 900, mouth: c.talk('toet') }); },
      says: [['toet', 'Bye-bye, friends!', .6, 3.0, BX + 50, 236, 28], ['kiki', 'Bye-bye!', .9, 3.0, KX, 300, 28]], sfx: [[.6, 'honk', .2], [1.0, 'meow', .2], [3.4, 'whoosh', .15]] },
  ],
});
