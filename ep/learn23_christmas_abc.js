// Learning series – ABC #7: Christmas ABC with Little Truck Toet (December).
// Toet drives into a little snowy Christmas market street at soft blue dusk: wooden market huts with snowy roofs and warm lit
// counters, a garland of fairy lights across the street, a big decorated Christmas tree with a star at the end of the street,
// snowy rooftops, gently falling snow. Per letter (5 s): alphabet strip at the top lights the current letter, a letter block
// (upper + lower case, with a little holly sprig), a picture card with a gently moving original Christmas drawing + a word card
// with the coloured first letter, Toet says "A is for Advent calendar!", soft chime + a matching sound now and then.
// Recap: 26 blocks light up one by one, "Well done!"; Toet says "Merry Christmas!" and rolls away (electric, no exhaust)
// before the subscribe pill appears. Our own Santa design (round, red suit, white cloud beard, red hat bending back with a pompom).
// New music: christmasabc_long (glockenspiel lead, alto-flute countermelody, pizzicato, upright bass, sleigh-bell shimmer; D major 6/8).
const C = require('../lib/common'), T = require('../lib/toet');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, ell, hash, INK } = C;

const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SEG = 5, BX = 210, ROAD = T.ROAD;
const CHIME = ['D5', 'E5', 'F#5', 'A5', 'B5', 'D6', 'E6'];
const TB = !!process.env.THUMBBG;

// ---------- helpers ----------
const st = (lw = 3.5) => { x.lineWidth = lw; x.strokeStyle = INK; x.lineJoin = 'round'; x.lineCap = 'round'; };
const box = (a, b, w, h, r, col, lw = 3.5) => { x.fillStyle = col; st(lw); rr(a, b, w, h, r); x.fill(); x.stroke(); };
const poly = (pts, col, lw = 3) => { x.fillStyle = col; st(lw); x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fill(); if (lw) x.stroke(); };
const line = (pts, lw = 3, col = INK) => { x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); };
const eyes = (ax, ay, bx2, by2, r, t, off = 0) => {
  const bl = ((t + off) % 3.4) > 3.25;
  [[ax, ay], [bx2, by2]].forEach(([a, b]) => { if (bl) { x.beginPath(); x.moveTo(a - r, b); x.lineTo(a + r, b); st(2.5); x.stroke(); } else { circ(a, b, r, INK); circ(a + r * .3, b - r * .35, r * .36, '#fff'); } });
};
const smile = (cx, cy, r, lw = 2.5) => { x.beginPath(); x.arc(cx, cy, r, .3, Math.PI - .3); st(lw); x.stroke(); };
const cheek = (cx, cy, r = 4) => circ(cx, cy, r, 'rgba(255,110,140,.45)');
function star5(cx, cy, r, col = '#ffd23f', lw = 2.5, rot = 0) {
  x.save(); x.translate(cx, cy); x.rotate(rot); x.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * .45 : r; x.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); }
  x.closePath(); x.fillStyle = col; x.fill(); if (lw) { st(lw); x.stroke(); } x.restore();
}
function sparkle(cx, cy, r, a = 1) { x.save(); x.globalAlpha *= a; x.strokeStyle = '#ffd23f'; x.lineWidth = 2.5; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx - r, cy); x.lineTo(cx + r, cy); x.moveTo(cx, cy - r); x.lineTo(cx, cy + r); x.stroke(); x.restore(); }
function cardSnow(t, n = 7) { for (let i = 0; i < n; i++) { const k = ((t * .22 + hash(i + 3)) % 1); circ(-92 + hash(i + 11) * 184 + Math.sin(t * 1.4 + i) * 5, -90 + k * 180, 2 + (i % 3), '#ffffff', 'rgba(120,160,200,.6)', 1); } }
function bellShape(col) {   // bell centred on 0,0 (top at -44, rim at 34)
  x.fillStyle = col; st(3.5); x.beginPath(); x.moveTo(-8, -44); x.quadraticCurveTo(-30, -42, -30, -6); x.quadraticCurveTo(-30, 22, -44, 30);
  x.quadraticCurveTo(0, 42, 44, 30); x.quadraticCurveTo(30, 22, 30, -6); x.quadraticCurveTo(30, -42, 8, -44); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 4; x.beginPath(); x.moveTo(-18, -26); x.quadraticCurveTo(-22, 0, -24, 16); x.stroke();
}
function santaFig(t, o = {}) {   // our own Santa: round red body, white cloud beard, red hat bending back with a pompom
  const wave = o.wave ?? 1, sleepy = o.sleepy || 0;
  box(-38, 34, 26, 22, 10, '#3a3f4b', 3); box(12, 34, 26, 22, 10, '#3a3f4b', 3);
  circ(0, 14, 40, '#d62828', INK, 3.5); x.fillStyle = '#ffffff'; rr(-7, -22, 14, 74, 7); x.fill();
  box(-40, 24, 80, 12, 5, '#3a3f4b', 2.5); box(-8, 22, 16, 16, 3, '#ffd23f', 2.5);
  // arms
  x.save(); x.translate(34, 0); x.rotate(-1.1 - wave * Math.sin(t * 3) * .35); box(-6, -6, 34, 14, 7, '#d62828', 2.5); circ(32, 1, 8, '#ffffff', INK, 2.5); x.restore();
  x.save(); x.translate(-34, 4); x.rotate(.5); box(-30, -6, 30, 14, 7, '#d62828', 2.5); circ(-32, 1, 8, '#ffffff', INK, 2.5); x.restore();
  // head + cloud beard
  const hy = -34;
  circ(0, hy, 22, '#ffd9b8', INK, 3);
  x.fillStyle = '#ffffff'; st(2.5); x.beginPath(); [[-16, hy + 12, 11], [0, hy + 18, 13], [16, hy + 12, 11], [-8, hy + 26, 9], [9, hy + 26, 9]].forEach(([a, b, r]) => { x.moveTo(a + r, b); x.arc(a, b, r, 0, 7); }); x.fill(); x.stroke();
  x.beginPath(); [[-16, hy + 12, 9.5], [0, hy + 18, 11.5], [16, hy + 12, 9.5], [-8, hy + 26, 7.5], [9, hy + 26, 7.5]].forEach(([a, b, r]) => { x.moveTo(a + r, b); x.arc(a, b, r, 0, 7); }); x.fill();
  ell(-7, hy + 9, 9, 5, '#ffffff', INK, 2); ell(7, hy + 9, 9, 5, '#ffffff', INK, 2); circ(0, hy + 4, 4.5, '#ff9e9e', INK, 2);
  if (sleepy) { line([[-12, hy - 3], [-4, hy - 3]], 2.5); line([[4, hy - 3], [12, hy - 3]], 2.5); } else eyes(-8, hy - 4, 8, hy - 4, 3, t, .8);
  cheek(-15, hy + 2, 3.5); cheek(15, hy + 2, 3.5);
  // hat bending back with pompom
  x.fillStyle = '#d62828'; st(3); x.beginPath(); x.moveTo(-22, hy - 10); x.quadraticCurveTo(-14, hy - 46, 16, hy - 40); x.quadraticCurveTo(34, hy - 36, 38, hy - 22); x.quadraticCurveTo(26, hy - 26, 22, hy - 10); x.closePath(); x.fill(); x.stroke();
  circ(40, hy - 20 + Math.sin(t * 2.4) * 2, 8, '#ffffff', INK, 2.5); box(-26, hy - 16, 52, 12, 6, '#ffffff', 2.5);
}

// ---------- 26 original Christmas pictures (centred on 0,0, inside a ±100 x ±85 card area) ----------
const V = {
  advent(t) {   // advent calendar: 3x3 numbered doors, one door slowly swings open to show a star
    box(-84, -78, 168, 150, 10, '#2f9e44'); x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(-88, -74); x.quadraticCurveTo(-40, -92, 0, -82); x.quadraticCurveTo(40, -94, 88, -74); x.quadraticCurveTo(50, -66, 0, -72); x.quadraticCurveTo(-50, -64, -88, -74); x.fill(); st(2.5); x.stroke();
    const nums = [7, 2, 15, 11, 24, 4, 19, 9, 1], cols = ['#ffd23f', '#ff8fab', '#a9def9', '#ffffff', '#ffd23f', '#ffadad', '#caffbf', '#ffd6a5', '#ffffff'];
    const op = (Math.sin(t * 1.2) * .5 + .5);
    for (let i = 0; i < 9; i++) { const cx = -52 + (i % 3) * 52, cy = -36 + Math.floor(i / 3) * 44;
      if (i === 4) { box(cx - 21, cy - 18, 42, 36, 5, '#1f6f3a', 2.5); star5(cx, cy, 14 * (.6 + .4 * op), '#ffd23f', 2);
        x.save(); x.translate(cx - 21, cy); x.scale(Math.max(.08, 1 - op * .92), 1); box(0, -18, 42, 36, 5, cols[i], 2.5); x.font = C.FONT(22); x.fillStyle = INK; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('24', 21, 2); x.restore();
        if (op > .6) sparkle(cx + 24, cy - 20, 5, (op - .6) / .4); continue; }
      box(cx - 21, cy - 18, 42, 36, 5, cols[i], 2.5);
      x.font = C.FONT(22); x.fillStyle = INK; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(nums[i]), cx, cy + 2); }
  },
  bell(t) {   // golden bell swinging with a red bow, little ring arcs
    const sw = Math.sin(t * 2.4) * .22;
    x.save(); x.translate(0, -56); x.rotate(sw); x.translate(0, 56);
    circ(0, 40 + Math.sin(t * 2.4 + 1) * 3, 9, '#e9a800', INK, 3);
    bellShape('#ffd23f'); eyes(-10, -4, 10, -4, 3.4, t, .4); smile(0, 6, 7); cheek(-17, 6); cheek(17, 6);
    x.restore();
    poly([[0, -58], [-30, -76], [-30, -48]], '#e63946'); poly([[0, -58], [30, -76], [30, -48]], '#e63946'); circ(0, -58, 8, '#c1121f', INK, 2.5);
    const k = Math.abs(Math.sin(t * 2.4)); x.strokeStyle = `rgba(233,168,0,${k})`; x.lineWidth = 3;
    [-1, 1].forEach(s => { [0, 1].forEach(j => { x.beginPath(); x.arc(s * 50, 10, 10 + j * 10, s > 0 ? -.7 : Math.PI - .7, s > 0 ? .7 : Math.PI + .7); x.stroke(); }); });
  },
  candycane(t) {   // striped candy cane rocking
    x.save(); x.translate(0, 70); x.rotate(Math.sin(t * 1.6) * .12);
    const path = () => { x.beginPath(); x.moveTo(-6, 0); x.lineTo(-6, -110); x.arc(20, -110, 26, Math.PI, 0); x.lineTo(46, -94); };
    path(); x.lineCap = 'round'; x.strokeStyle = INK; x.lineWidth = 30; x.stroke(); x.strokeStyle = '#ffffff'; x.lineWidth = 23; x.stroke();
    x.save(); path(); x.lineCap = 'butt'; x.lineWidth = 23; x.strokeStyle = '#e63946'; x.setLineDash([11, 13]); x.lineDashOffset = -t * 6; x.stroke(); x.restore();
    x.restore();
    sparkle(58, -54, 6, .5 + .5 * Math.sin(t * 3)); sparkle(-58, 10, 5, .5 + .5 * Math.sin(t * 3 + 2));
  },
  dove(t) {   // white dove with a little green twig, wings flapping gently
    const b = Math.sin(t * 1.6) * 5, fl = Math.sin(t * 4);
    x.save(); x.translate(0, b);
    poly([[-48, 8], [-86, -6], [-80, 12], [-88, 26]], '#ffffff');
    ell(-4, 10, 50, 28, '#ffffff', INK, 3.5);
    x.save(); x.translate(-6, 0); x.scale(1, .5 + .5 * fl); poly([[0, 0], [-36, -62], [-6, -56], [26, -10]], '#f1f6ff'); x.restore();
    circ(40, -14, 20, '#ffffff', INK, 3.5); poly([[58, -16], [74, -10], [58, -6]], '#ffb703', 2.5);
    line([[66, -8], [92, 6]], 3, '#5a8f3a'); ell(80, -2, 7, 4, '#6ab04c', INK, 1.5); ell(88, 8, 7, 4, '#6ab04c', INK, 1.5);
    eyes(44, -18, 44, -18, 3.2, t, .6); cheek(38, -6, 3);
    x.restore();
    for (let i = 0; i < 3; i++) star5(-70 + i * 60, -70 + (i % 2) * 14, 6, '#ffd23f', 0);
  },
  elfhat(t) {   // green elf hat with a curly tip and a jingling bell
    const w = Math.sin(t * 2.2) * .25;
    box(-70, 30, 140, 30, 14, '#ffffff', 3.5);
    x.fillStyle = '#2f9e44'; st(3.5); x.beginPath(); x.moveTo(-62, 32); x.quadraticCurveTo(-40, -40, 10, -54);
    const tx = 10 + Math.cos(-.9 + w) * 70, ty = -54 + Math.sin(-.9 + w) * 40 + 40;
    x.quadraticCurveTo(40, -66, tx, ty); x.quadraticCurveTo(40, -36, 62, 32); x.closePath(); x.fill(); x.stroke();
    x.strokeStyle = '#ffd23f'; x.lineWidth = 4; x.beginPath(); x.moveTo(-40, -2); x.quadraticCurveTo(0, -14, 44, 2); x.stroke();
    x.save(); x.translate(tx, ty); x.rotate(Math.sin(t * 6) * .3); x.scale(.32, .32); circ(0, 40, 9, '#e9a800', INK, 6); bellShape('#ffd23f'); x.restore();
    [-44, -16, 12, 40].forEach(a => circ(a, 45, 5, '#e63946'));
  },
  fairylights(t) {   // garland of coloured bulbs twinkling in turn
    const cols = ['#e63946', '#ffd23f', '#3a86ff', '#2f9e44', '#ff8fab', '#ff9f1c'];
    [[-56, 0], [10, 1]].forEach(([yy, row]) => {
      x.strokeStyle = '#2b5d34'; x.lineWidth = 3; x.beginPath(); x.moveTo(-100, yy - 20); x.quadraticCurveTo(-50, yy + 26, 0, yy - 4); x.quadraticCurveTo(50, yy + 26, 100, yy - 20); x.stroke();
      for (let i = 0; i < 6; i++) { const u = (i + .5) / 6, px = -100 + u * 200, h = u < .5 ? u * 2 : (u - .5) * 2, py = yy - 20 + Math.sin(h * Math.PI) * 18 - 2 + (u < .5 ? 0 : 0);
        const on = .45 + .55 * (Math.sin(t * 3 - i * 1.1 - row * 2) * .5 + .5), c = cols[(i + row * 3) % 6];
        circ(px, py + 16, 16 * on, `rgba(255,240,170,${.35 * on})`);
        box(px - 5, py - 2, 10, 8, 2, '#3a3f4b', 2); x.save(); x.translate(px, py + 16); x.fillStyle = c; st(2.5); x.beginPath(); x.ellipse(0, 0, 9, 13, 0, 0, 7); x.fill(); x.stroke();
        x.globalAlpha = on; circ(-3, -4, 3, '#ffffff'); x.restore(); }
    });
  },
  gingerbread(t) {   // gingerbread man waving, white icing
    const c = '#c87b3e';
    x.save(); x.translate(0, 6);
    [[-22, 60], [22, 60]].forEach(([a]) => box(a - 15, 20, 30, 50, 15, c, 3.5));
    x.save(); x.translate(-36, -14); x.rotate(.5); box(-44, -14, 48, 28, 14, c, 3.5); x.restore();
    x.save(); x.translate(36, -14); x.rotate(-.6 - Math.sin(t * 3) * .45); box(-4, -14, 48, 28, 14, c, 3.5); x.restore();
    box(-34, -30, 68, 70, 26, c, 3.5); circ(0, -50, 30, c, INK, 3.5);
    x.strokeStyle = '#ffffff'; x.lineWidth = 3.5; x.setLineDash([6, 5]);
    [[-22, 58], [22, 58]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a - 10, b); x.quadraticCurveTo(a, b - 6, a + 10, b); x.stroke(); }); x.setLineDash([]);
    [-10, 6, 22].forEach(yy => circ(0, yy - 6, 5, ['#e63946', '#2f9e44', '#ffd23f'][(yy + 10) / 16 | 0], INK, 2));
    eyes(-10, -56, 10, -56, 3.6, t, 1.2); x.strokeStyle = '#ffffff'; x.lineWidth = 3; x.beginPath(); x.arc(0, -46, 10, .3, Math.PI - .3); x.stroke(); cheek(-18, -44); cheek(18, -44);
    x.restore();
  },
  holly(t) {   // three holly leaves with three smiling red berries
    const leaf = (rot) => { x.save(); x.rotate(rot); x.fillStyle = '#2f9e44'; st(3); x.beginPath(); x.moveTo(0, 0);
      const pts = [[14, -12], [12, -26], [26, -34], [24, -50], [38, -56], [44, -74], [22, -70], [12, -56], [0, -60], [-6, -44], [-18, -40], [-12, -24], [-22, -14]];
      pts.forEach(([a, b]) => x.lineTo(a * 1.05, b * 1.05)); x.closePath(); x.fill(); x.stroke(); line([[0, 0], [30, -62]], 2.5, '#1f6f3a'); x.restore(); };
    x.save(); x.translate(0, 34); x.rotate(Math.sin(t * 1.5) * .05); leaf(-1.2); leaf(-.1); leaf(1.0);
    [[-14, -4, 0], [14, -6, 1], [0, 16, 2]].forEach(([a, b, i]) => { const bb = Math.sin(t * 2.6 + i * 2) * 3; circ(a, b + bb, 15, '#e63946', INK, 3); circ(a - 5, b + bb - 5, 4, 'rgba(255,255,255,.7)');
      eyes(a - 5, b + bb - 1, a + 5, b + bb - 1, 2.2, t, i); smile(a, b + bb + 4, 4, 2); });
    x.restore();
  },
  icicles(t) {   // snowy roof edge with icicles, one drop drips and sparkles
    box(-100, -84, 200, 34, 6, '#a0522d', 3); x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(-104, -76);
    for (let px = -104; px <= 104; px += 13) x.lineTo(px, -64 + Math.sin(px * .3) * 4); x.lineTo(104, -90); x.quadraticCurveTo(0, -102, -104, -90); x.closePath(); x.fill(); st(2.5); x.stroke();
    const L = [52, 82, 40, 96, 60, 74, 46];
    L.forEach((h, i) => { const px = -78 + i * 26; poly([[px - 10, -60], [px + 10, -60], [px + 1, -60 + h]], '#cfefff', 2.5); x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(px - 4, -56); x.lineTo(px, -60 + h * .6); x.stroke(); });
    const k = (t * .55) % 1, dx = -78 + 3 * 26 + 1; x.fillStyle = '#7fc8f8'; x.beginPath(); x.ellipse(dx, 40 + k * 44, 4, 6, 0, 0, 7); x.fill();
    if (k > .85) { ell(dx, 86, 14 * (k - .85) / .15 + 4, 3, 'rgba(127,200,248,.6)', null); }
    sparkle(-78 + 5 * 26, 0, 6, .5 + .5 * Math.sin(t * 3)); sparkle(-78 + 26, -6, 5, .5 + .5 * Math.sin(t * 3 + 2));
  },
  jinglebells(t) {   // two golden bells on a red ribbon, jingling together
    line([[-60, -74], [0, -40], [60, -74]], 6, '#e63946'); circ(0, -40, 9, '#c1121f', INK, 2.5);
    [[-1, -.3], [1, .3]].forEach(([s, base], i) => {
      x.save(); x.translate(s * 26, -36); x.rotate(base + Math.sin(t * 5 + i * Math.PI) * .25); x.translate(0, 56); x.scale(.82, .82);
      circ(0, 40, 9, '#e9a800', INK, 3); bellShape(i ? '#ffc300' : '#ffd23f'); eyes(-10, -4, 10, -4, 3.4, t, i * .7); smile(0, 6, 7); cheek(-17, 6); cheek(17, 6); x.restore(); });
    const k = Math.abs(Math.sin(t * 5)); sparkle(-78, 30, 6, k); sparkle(78, 30, 6, 1 - k); sparkle(0, 76, 5, k);
  },
  kitten(t) {   // kitten peeking out of a present box, ears twitching
    const peek = Math.sin(t * 1.4) * .5 + .5;
    x.save(); x.translate(0, 24 - peek * 22);
    const tw = Math.sin(t * 7) > .8 ? .2 : 0;
    poly([[-30, -26], [-30 - 4, -60], [-6, -40]], '#ffb86b'); poly([[30, -26], [30 + 4 + tw * 10, -60], [6, -40]], '#ffb86b');
    poly([[-27, -32], [-28, -52], [-12, -40]], '#ffd6e0', 0); poly([[27, -32], [28, -52], [12, -40]], '#ffd6e0', 0);
    ell(0, -16, 38, 32, '#ffb86b', INK, 3.5); [-14, 0, 14].forEach(a => line([[a, -46], [a, -38]], 3, '#e08a3a'));
    eyes(-13, -20, 13, -20, 4, t, .3); poly([[-4, -8], [4, -8], [0, -3]], '#ff8fab', 2); smile(-5, -3, 5, 2); smile(5, -3, 5, 2);
    line([[-20, -6], [-44, -10]], 2); line([[-20, -2], [-44, 2]], 2); line([[20, -6], [44, -10]], 2); line([[20, -2], [44, 2]], 2);
    x.restore();
    box(-62, 14, 124, 70, 6, '#3a86ff'); box(-70, 0, 140, 22, 6, '#4895ef');
    x.fillStyle = '#ffd23f'; x.fillRect(-10, 0, 20, 84); st(3); x.strokeRect(-10, 0, 20, 84);
    poly([[0, 2], [-30, -18], [-26, 10]], '#ffd23f'); poly([[0, 2], [30, -18], [26, 10]], '#ffd23f');
    [[-40, 40], [36, 56], [-30, 66], [44, 30]].forEach(([a, b]) => star5(a, b, 7, '#ffffff', 0));
  },
  letter(t) {   // letter to Santa with a heart seal, gently floating
    const b = Math.sin(t * 1.8) * 6, r = Math.sin(t * 1.3) * .06;
    x.save(); x.translate(0, b); x.rotate(r);
    box(-86, -52, 172, 108, 8, '#fffaf0');
    x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(-84, -50); x.lineTo(0, 12); x.lineTo(84, -50); x.stroke();
    x.beginPath(); x.moveTo(-84, 54); x.lineTo(-20, 0); x.moveTo(84, 54); x.lineTo(20, 0); x.stroke();
    box(48, -42, 28, 32, 3, '#ff8fab', 2.5); star5(62, -26, 8, '#ffd23f', 1.5);
    x.save(); x.translate(0, 12); x.fillStyle = '#e63946'; st(2.5); x.beginPath(); x.moveTo(0, 12); x.bezierCurveTo(-26, -6, -12, -26, 0, -12); x.bezierCurveTo(12, -26, 26, -6, 0, 12); x.fill(); x.stroke(); x.restore();
    line([[-66, 30], [-36, 30]], 3, 'rgba(29,53,87,.4)'); line([[-66, 40], [-44, 40]], 3, 'rgba(29,53,87,.4)');
    x.restore();
    sparkle(-88, -66, 6, .5 + .5 * Math.sin(t * 3)); sparkle(90, 64, 5, .5 + .5 * Math.sin(t * 3 + 1.5));
  },
  milk(t) {   // glass of milk and a plate of cookies for Santa
    ell(26, 58, 70, 14, '#ffffff', INK, 3);
    [[0, 44], [36, 48], [64, 38]].forEach(([a, b], i) => { circ(a, b - (i === 1 ? 4 : 0), 22, '#e0a96d', INK, 3); [[-8, -6], [6, -2], [-2, 8], [9, 9]].forEach(([p, q]) => circ(a + p, b + q - (i === 1 ? 4 : 0), 3, '#6b3e26')); });
    eyes(28, 38, 44, 38, 2.6, t, 1); smile(36, 46, 5, 2);
    x.fillStyle = 'rgba(214,240,255,.7)'; st(3.5); x.beginPath(); x.moveTo(-82, -68); x.lineTo(-30, -68); x.lineTo(-36, 54); x.lineTo(-76, 54); x.closePath(); x.fill(); x.stroke();
    const lvl = -40 + Math.sin(t * 1.5) * 3; x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(-81, lvl); x.quadraticCurveTo(-56, lvl - 6, -31, lvl); x.lineTo(-36, 52); x.lineTo(-76, 52); x.closePath(); x.fill();
    eyes(-64, 0, -48, 0, 3.2, t, .2); smile(-56, 10, 6); cheek(-70, 12, 3); cheek(-42, 12, 3);
    line([[-40, -60], [-28, -90]], 5, '#e63946');
  },
  northpole(t) {   // red-and-white striped pole with a star sign and a snow heap
    ell(0, 66, 90, 14, '#ffffff', 'rgba(29,53,87,.3)', 2);
    x.save(); x.beginPath(); rr(-12, -72, 24, 140, 8); x.clip(); x.fillStyle = '#ffffff'; x.fillRect(-12, -72, 24, 140);
    x.fillStyle = '#e63946'; for (let k = -6; k < 10; k++) { x.beginPath(); const yy = -72 + k * 20 + (t * 8 % 20); x.moveTo(-12, yy); x.lineTo(12, yy - 10); x.lineTo(12, yy); x.lineTo(-12, yy + 10); x.fill(); } x.restore();
    st(3); rr(-12, -72, 24, 140, 8); x.stroke();
    circ(0, -78, 13, '#ffd23f', INK, 3);
    x.save(); x.translate(12, -36); x.rotate(Math.sin(t * 1.4) * .05);
    poly([[0, -18], [64, -18], [82, 0], [64, 18], [0, 18]], '#a0673f'); star5(40, 0, 11, '#ffd23f', 2); x.restore();
    x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(0, -66, 18, 6, 0, Math.PI, 0); x.fill();
    star5(-60, -50, 8, '#ffffff', 0); star5(-76, 6, 6, '#ffffff', 0); cardSnow(t, 6);
  },
  ornament(t) {   // big round bauble with zig-zag pattern, slowly turning shine
    const sw = Math.sin(t * 1.6) * .1;
    line([[0, -86], [0, -70]], 3); x.save(); x.translate(0, -86); x.rotate(sw); x.translate(0, 86);
    box(-12, -72, 24, 14, 3, '#ffd23f', 2.5);
    circ(0, 4, 62, '#3a86ff', INK, 3.5);
    x.save(); x.beginPath(); x.arc(0, 4, 60, 0, 7); x.clip();
    x.strokeStyle = '#ffd23f'; x.lineWidth = 7; x.beginPath(); for (let px = -64; px <= 64; px += 16) x.lineTo(px, -18 + ((px + 64) / 16 % 2 ? -10 : 10)); x.stroke();
    x.strokeStyle = '#ffffff'; x.lineWidth = 5; x.beginPath(); for (let px = -64; px <= 64; px += 16) x.lineTo(px, 38 + ((px + 64) / 16 % 2 ? 10 : -10)); x.stroke();
    const sh = ((t * .3) % 1) * 200 - 100; x.fillStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.ellipse(sh, 4, 12, 70, .4, 0, 7); x.fill();
    x.restore();
    eyes(-14, 8, 14, 8, 4, t, .9); smile(0, 18, 8); cheek(-24, 20); cheek(24, 20);
    x.restore();
  },
  present(t) {   // wrapped present hopping, ribbon + big bow
    const hop = Math.max(0, Math.sin(t * 2.6)) * 12, sq = 1 - (hop < 1 ? .05 : 0);
    ell(0, 74, 70 - hop, 8, 'rgba(29,53,87,.15)', null);
    x.save(); x.translate(0, -hop); x.scale(1 / sq, sq);
    box(-64, -8, 128, 76, 6, '#e63946'); box(-72, -30, 144, 26, 6, '#ff5d6c');
    x.fillStyle = '#2f9e44'; x.fillRect(-11, -30, 22, 98); st(3); x.strokeRect(-11, -30, 22, 98);
    x.fillStyle = '#ffffff'; [[-44, 20], [40, 44], [-36, 52], [44, 10]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 5, 0, 7); x.fill(); });
    poly([[0, -30], [-40, -66], [-46, -32]], '#2f9e44'); poly([[0, -30], [40, -66], [46, -32]], '#2f9e44'); circ(0, -32, 10, '#1f8a3a', INK, 3);
    eyes(-26, 24, 26, 24, 3.6, t, .5); smile(0, 34, 8);
    x.restore();
  },
  quietnight(t) {   // a little snowy house under a sleepy crescent moon, stars twinkling (shh!)
    const g = x.createLinearGradient(0, -90, 0, 90); g.addColorStop(0, '#2b3a67'); g.addColorStop(1, '#5a6fa8'); x.fillStyle = g; x.fillRect(-110, -92, 220, 184);
    for (let i = 0; i < 9; i++) { const a = .4 + .6 * (Math.sin(t * 2 + i * 1.7) * .5 + .5); x.globalAlpha = a; star5(-90 + hash(i + 1) * 180, -84 + hash(i + 7) * 70, 4 + (i % 3) * 1.5, '#fff6b0', 0); } x.globalAlpha = 1;
    x.save(); x.translate(56, -44); x.rotate(-.3 + Math.sin(t * .8) * .05); circ(0, 0, 28, '#fff6b0', INK, 2.5); circ(13, -8, 25, '#3a4c84'); line([[-14, -2], [-6, 2]], 2.5); smile(-12, 8, 5, 2); x.restore();
    x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(-110, 92); x.lineTo(-110, 52); x.quadraticCurveTo(0, 30, 110, 54); x.lineTo(110, 92); x.fill();
    poly([[-64, -4], [-20, -42], [24, -4]], '#c1121f'); box(-56, -6, 72, 60, 3, '#ffd6a5', 3);
    x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(-68, -2); x.lineTo(-20, -46); x.lineTo(28, -2); x.lineTo(16, -6); x.lineTo(-20, -36); x.lineTo(-56, -6); x.closePath(); x.fill();
    const gl = .7 + .3 * Math.sin(t * 1.4); box(-46, 8, 20, 18, 2, `rgba(255,214,90,${gl})`, 2.5); box(-14, 8, 20, 18, 2, `rgba(255,214,90,${gl})`, 2.5); box(-28, 32, 16, 22, 2, '#8b5a3c', 2);
    x.font = C.FONT(22); x.fillStyle = '#fff6b0'; x.textAlign = 'center'; x.fillText('z', 46 + Math.sin(t) * 3, 10 - (t * 8 % 22)); x.fillText('z', 62, -6 - ((t * 8 + 11) % 22));
  },
  reindeer(t) {   // friendly reindeer with antlers, nodding, little bell collar
    const nod = Math.sin(t * 1.5) * .07;
    [-38, -18, 20, 38].forEach(a => box(a - 6, 24, 12, 40, 6, '#a0673f', 3));
    ell(0, 18, 54, 28, '#a0673f', INK, 3.5); ell(0, 24, 34, 14, '#e8c39e', null); ell(-52, 6, 9, 7, '#ffffff', INK, 2);
    x.save(); x.translate(40, -6); x.rotate(nod);
    line([[-2, -32], [-14, -62], [-28, -70]], 5, '#6b3e26'); line([[-10, -52], [2, -66]], 5, '#6b3e26'); line([[-18, -64], [-26, -80]], 4, '#6b3e26');
    line([[26, -32], [36, -62], [50, -70]], 5, '#6b3e26'); line([[33, -52], [22, -66]], 5, '#6b3e26'); line([[42, -64], [48, -80]], 4, '#6b3e26');
    poly([[-2, -30], [-18, -40], [-4, -20]], '#a0673f'); poly([[28, -30], [44, -40], [30, -18]], '#a0673f');
    ell(13, -16, 24, 22, '#a0673f', INK, 3.5); ell(18, 0, 15, 11, '#e8c39e', INK, 2.5); circ(24, -2, 5, '#6b3e26');
    eyes(5, -20, 21, -20, 3.2, t, 1.4); cheek(2, -8, 3);
    x.restore();
    line([[26, 6], [46, 12]], 5, '#e63946'); circ(36, 18, 6, '#ffd23f', INK, 2);
  },
  santa(t) {   // our own Santa waving
    x.save(); x.translate(0, 8); x.scale(.98, .98); santaFig(t, { wave: 1 }); x.restore();
    star5(-80, -60, 7, '#ffd23f', 0); star5(78, 54, 6, '#ffd23f', 0); cardSnow(t, 5);
  },
  tree(t) {   // decorated Christmas tree with a star and twinkling lights
    box(-12, 52, 24, 22, 3, '#8b5a3c', 3); box(-30, 66, 60, 18, 4, '#e63946', 3);
    [[-14, 70, 62], [-44, 52, 50], [-70, 34, 36]].forEach(([top, bot, w]) => poly([[0, top], [w, bot], [-w, bot]], '#2f9e44'));
    x.strokeStyle = '#ffd23f'; x.lineWidth = 3; x.beginPath(); x.moveTo(-40, 30); x.quadraticCurveTo(0, 44, 46, 22); x.moveTo(-28, -6); x.quadraticCurveTo(4, 6, 32, -14); x.stroke();
    const cols = ['#e63946', '#3a86ff', '#ffd23f', '#ff8fab', '#ffffff'];
    [[-36, 46], [-4, 40], [32, 48], [-20, 20], [18, 16], [-6, -8], [14, -24], [-10, -34]].forEach(([a, b], i) => { const on = Math.sin(t * 3 + i * 1.3) > -.2; if (on) circ(a, b, 9, 'rgba(255,240,170,.45)'); circ(a, b, 5.5, cols[i % 5], INK, 2); });
    x.save(); x.translate(0, -74); x.rotate(Math.sin(t * 1.2) * .08); circ(0, 0, 18 + Math.sin(t * 3) * 3, 'rgba(255,214,90,.35)'); star5(0, 0, 18, '#ffd23f', 2.5); x.restore();
  },
  unwrap(t) {   // a present whose lid lifts by itself – sparkles and a little star pop out
    const op = Math.max(0, Math.sin(t * 1.3)), lid = ease(op);
    box(-60, -6, 120, 76, 6, '#9b5de5'); x.fillStyle = '#ffd23f'; x.fillRect(-10, -6, 20, 76); st(3); x.strokeRect(-10, -6, 20, 76);
    if (lid > .2) { const k = (lid - .2) / .8; x.globalAlpha = k; star5(0, -16 - k * 34, 16, '#ffd23f', 2.5); sparkle(-34, -30 - k * 20, 6, k); sparkle(36, -40 - k * 16, 5, k); sparkle(14, -70 - k * 10, 4, k); x.globalAlpha = 1;
      eyes(-6, -18 - k * 34, 6, -18 - k * 34, 2, t, 0); }
    x.save(); x.translate(-68, -6); x.rotate(-lid * .7); box(0, -24, 136, 24, 6, '#b47ff0'); x.fillStyle = '#ffd23f'; x.fillRect(58, -24, 20, 24); st(3); x.strokeRect(58, -24, 20, 24);
    poly([[68, -24], [42, -50], [40, -24]], '#ffd23f'); poly([[68, -24], [94, -50], [96, -24]], '#ffd23f'); x.restore();
    eyes(-30, 28, 30, 28, 3.6, t, 1.1); smile(0, 38, 8);
    x.strokeStyle = 'rgba(29,53,87,.3)'; x.lineWidth = 2; [[-40, 70], [44, 70]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a - 16, b + 6); x.lineTo(a + 16, b + 6); x.stroke(); });
  },
  velvetbow(t) {   // big red velvet bow, ribbon tails swaying
    const sw = Math.sin(t * 1.8) * 8;
    poly([[-8, 6], [-30 + sw, 74], [-14 + sw, 64], [-2 + sw * .5, 80], [6, 10]], '#c1121f');
    poly([[8, 6], [26 + sw, 76], [36 + sw, 62], [50 + sw, 70], [14, 4]], '#c1121f');
    const puff = 1 + Math.sin(t * 2.2) * .04;
    x.save(); x.scale(puff, puff);
    x.fillStyle = '#e63946'; st(3.5); x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(-30, -60, -96, -40, -82, 4); x.bezierCurveTo(-70, 38, -24, 22, 0, 0); x.fill(); x.stroke();
    x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(30, -60, 96, -40, 82, 4); x.bezierCurveTo(70, 38, 24, 22, 0, 0); x.fill(); x.stroke();
    x.strokeStyle = 'rgba(255,255,255,.4)'; x.lineWidth = 4; x.beginPath(); x.moveTo(-66, -14); x.quadraticCurveTo(-46, -36, -24, -20); x.moveTo(66, -14); x.quadraticCurveTo(46, -36, 24, -20); x.stroke();
    box(-18, -18, 36, 36, 12, '#c1121f'); eyes(-7, -4, 7, -4, 2.8, t, .6); smile(0, 4, 4, 2);
    x.restore();
    sparkle(-80, -60, 6, .5 + .5 * Math.sin(t * 3)); sparkle(82, -56, 5, .5 + .5 * Math.sin(t * 3 + 2));
  },
  wreath(t) {   // green wreath with berries and a red bow, gently swinging
    x.save(); x.translate(0, -80); x.rotate(Math.sin(t * 1.4) * .05); x.translate(0, 80);
    line([[0, -86], [0, -70]], 3);
    for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2; x.save(); x.translate(Math.cos(a) * 56, Math.sin(a) * 56 - 2); x.rotate(a + Math.PI / 2 + (i % 2 ? .4 : -.4)); ell(0, 0, 18, 9, i % 2 ? '#2f9e44' : '#3fae55', INK, 2.5); x.restore(); }
    for (let i = 0; i < 7; i++) { const a = .5 + i / 7 * Math.PI * 2, tw = Math.sin(t * 3 + i) > .5; circ(Math.cos(a) * 54, Math.sin(a) * 54 - 2, 6, tw ? '#ff5d6c' : '#e63946', INK, 2); }
    poly([[0, 52], [-34, 34], [-34, 70]], '#e63946'); poly([[0, 52], [34, 34], [34, 70]], '#e63946'); circ(0, 52, 9, '#c1121f', INK, 2.5);
    x.restore();
  },
  xmasstocking(t) {   // Christmas stocking on a hook, a candy cane peeking out
    x.save(); x.translate(0, -78); x.rotate(Math.sin(t * 1.6) * .08); x.translate(0, 78);
    circ(0, -82, 6, null, INK, 3);
    x.save(); x.translate(26, -62); x.rotate(.2 + Math.sin(t * 2) * .05); x.lineCap = 'round'; x.strokeStyle = INK; x.lineWidth = 14; x.beginPath(); x.moveTo(0, 30); x.lineTo(0, -10); x.arc(12, -10, 12, Math.PI, 0); x.stroke(); x.strokeStyle = '#ffffff'; x.lineWidth = 9; x.stroke(); x.setLineDash([6, 6]); x.strokeStyle = '#e63946'; x.stroke(); x.setLineDash([]); x.restore();
    x.fillStyle = '#e63946'; st(3.5); x.beginPath(); x.moveTo(-40, -48); x.lineTo(28, -48); x.lineTo(28, 30); x.quadraticCurveTo(70, 34, 66, 62); x.quadraticCurveTo(60, 86, 14, 80); x.lineTo(-24, 74); x.quadraticCurveTo(-48, 68, -42, 40); x.closePath(); x.fill(); x.stroke();
    box(-48, -72, 84, 28, 12, '#ffffff', 3);
    [[-14, 0], [6, 30], [36, 60], [-20, 46]].forEach(([a, b]) => star5(a, b, 8, '#ffd23f', 1.5));
    x.restore();
  },
  yulelog(t) {   // chocolate log cake with a swirly end, holly on top, sugar snow falling
    box(-80, -10, 150, 60, 28, '#7b4a2a');
    x.strokeStyle = '#5c341b'; x.lineWidth = 3; [0, 18, 34].forEach(yy => { x.beginPath(); x.moveTo(-60, yy); x.quadraticCurveTo(-10, yy + 4, 40, yy - 2); x.stroke(); });
    ell(64, 20, 22, 30, '#c58b5a', INK, 3.5); x.strokeStyle = '#5c341b'; x.lineWidth = 3; x.beginPath(); for (let a = 0; a < 12; a += .3) { const r = a * 1.6; x.lineTo(64 + Math.cos(a) * r * .7, 20 + Math.sin(a) * r); } x.stroke();
    ell(0, 58, 104, 10, '#ffffff', INK, 3);
    x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(-70, -6); x.quadraticCurveTo(-20, -24, 40, -10); x.quadraticCurveTo(10, -2, -20, -4); x.quadraticCurveTo(-50, 2, -70, -6); x.fill();
    ell(-14, -22, 12, 6, '#2f9e44', INK, 2); ell(6, -24, 12, 6, '#2f9e44', INK, 2); circ(-4, -22, 5, '#e63946', INK, 2);
    eyes(-40, 20, -16, 20, 3.4, t, .4); smile(-28, 30, 6); cheek(-50, 30); cheek(-6, 30);
    cardSnow(t, 6);
  },
  zzz(t) {   // sleepy teddy in a little bed with a night cap, z z z
    const br = 1 + Math.sin(t * 1.4) * .03;
    box(-90, 10, 180, 14, 4, '#a0673f', 3); box(-96, -30, 18, 80, 6, '#a0673f', 3); box(78, -6, 18, 56, 6, '#a0673f', 3);
    box(-82, -8, 52, 24, 12, '#ffffff', 3);
    x.save(); x.translate(-40, -14); x.scale(br, br);
    circ(-18, -18, 9, '#c08552', INK, 2.5); circ(16, -20, 9, '#c08552', INK, 2.5); circ(0, 0, 24, '#c08552', INK, 3);
    ell(0, 8, 11, 8, '#e8c39e', INK, 2); circ(0, 4, 3.5, INK); line([[-12, -4], [-4, -4]], 2.5); line([[4, -4], [12, -4]], 2.5);
    x.fillStyle = '#3a86ff'; st(2.5); x.beginPath(); x.moveTo(-22, -12); x.quadraticCurveTo(-6, -46, 26, -34); x.quadraticCurveTo(38, -28, 40, -14); x.quadraticCurveTo(24, -22, 22, -10); x.closePath(); x.fill(); x.stroke(); circ(42, -12, 6, '#ffffff', INK, 2);
    x.restore();
    x.fillStyle = '#ff8fab'; st(3); x.beginPath(); x.moveTo(-26, 0); x.quadraticCurveTo(20, -22 * br, 80, -4); x.lineTo(80, 14); x.lineTo(-26, 14); x.closePath(); x.fill(); x.stroke();
    [[-6, 4], [24, 0], [54, 4]].forEach(([a, b]) => star5(a, b, 6, '#ffffff', 0));
    x.fillStyle = '#3a86ff'; x.textAlign = 'center'; x.strokeStyle = '#ffffff'; x.lineWidth = 4;
    for (let i = 0; i < 3; i++) { const k = ((t * .3 + i / 3) % 1); x.globalAlpha = Math.min(1, Math.sin(k * Math.PI) * 1.6); x.font = C.FONT(22 + k * 18); x.strokeText('z', -4 + k * 46, -34 - k * 40); x.fillText('z', -4 + k * 46, -34 - k * 40); } x.globalAlpha = 1;
  },
};
// word, colour, picture, sound effect (optional)
const L = [
  ['Advent calendar', '#2f9e44', 'advent', 'twinkle'], ['Bell', '#e9a800', 'bell', 'sleigh'], ['Candy cane', '#e63946', 'candycane'], ['Dove', '#4895ef', 'dove', 'tweet'],
  ['Elf hat', '#2f9e44', 'elfhat', 'sleigh'], ['Fairy lights', '#ff9f1c', 'fairylights', 'twinkle'], ['Gingerbread', '#c87b3e', 'gingerbread'], ['Holly', '#2f9e44', 'holly'],
  ['Icicles', '#4895ef', 'icicles', 'twinkle'], ['Jingle bells', '#e9a800', 'jinglebells', 'sleigh'], ['Kitten', '#ff9f1c', 'kitten', 'meow'], ['Letter', '#e63946', 'letter'],
  ['Milk & cookies', '#4895ef', 'milk', 'munch'], ['North Pole', '#e63946', 'northpole'], ['Ornament', '#3a86ff', 'ornament', 'twinkle'], ['Present', '#e63946', 'present', 'boing'],
  ['Quiet night', '#5a4fcf', 'quietnight'], ['Reindeer', '#a0673f', 'reindeer', 'sleigh'], ['Santa', '#d62828', 'santa', 'sleigh'], ['Tree', '#2f9e44', 'tree', 'twinkle'],
  ['Unwrap', '#9b5de5', 'unwrap', 'pop'], ['Velvet bow', '#c1121f', 'velvetbow'], ['Wreath', '#2f9e44', 'wreath'], ['Xmas stocking', '#e63946', 'xmasstocking'],
  ['Yule log', '#7b4a2a', 'yulelog'], ['Zzz', '#4895ef', 'zzz', 'snore'],
];

// ---------- learning UI (festive colours) ----------
function abcStrip(curIdx, k = 1) {
  if (TB) return;
  const w = 880, x0 = W / 2 - w / 2, step = w / 26;
  x.save(); x.globalAlpha *= k; x.fillStyle = 'rgba(255,255,255,.94)'; x.strokeStyle = INK; x.lineWidth = 3; rr(x0 - 10, 18, w + 20, 46, 22); x.fill(); x.stroke();
  x.textAlign = 'center'; x.textBaseline = 'middle';
  for (let i = 0; i < 26; i++) { const cx = x0 + step * (i + .5), on = i === curIdx, done = i < curIdx;
    if (on) circ(cx, 41, 18, '#ffd6d6', INK, 2.5);
    x.font = C.FONT(on ? 28 : 21); x.fillStyle = on ? '#c1121f' : done ? INK : 'rgba(29,53,87,.4)'; x.fillText(ABC[i], cx, 43); }
  x.restore();
}
function letterBlock(Lt, cx, cy, s, col, k) {
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy); const sc = s * (.6 + .4 * ease(k)); x.scale(sc, sc); x.rotate(-.04);
  x.fillStyle = 'rgba(0,0,0,.15)'; x.beginPath(); x.ellipse(0, 112, 110, 12, 0, 0, 7); x.fill();
  x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = 5; rr(-100, -100, 200, 200, 26); x.fill(); x.stroke();
  x.fillStyle = 'rgba(255,255,255,.93)'; rr(-80, -80, 160, 160, 18); x.fill();
  // holly sprig on the corner
  x.save(); x.translate(72, -86); [-.6, .5].forEach(r => { x.save(); x.rotate(r); ell(0, -20, 10, 22, '#2f9e44', INK, 3); x.restore(); }); circ(-6, 0, 9, '#e63946', INK, 3); circ(8, 4, 9, '#e63946', INK, 3); x.restore();
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = C.FONT(112); x.fillStyle = col; x.lineWidth = 6; x.strokeStyle = INK;
  x.strokeText(Lt + Lt.toLowerCase(), 0, 10); x.fillText(Lt + Lt.toLowerCase(), 0, 10);
  x.restore();
}
function pictureCard(name, cx, cy, k, t) {
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy); const sc = .6 + .4 * ease(k); x.scale(sc, sc);
  x.fillStyle = '#ffffff'; x.strokeStyle = INK; x.lineWidth = 4; rr(-110, -92, 220, 184, 30); x.fill(); x.stroke();
  x.save(); rr(-108, -90, 216, 180, 28); x.clip(); const g = x.createLinearGradient(0, -92, 0, 92); g.addColorStop(0, '#fff1e6'); g.addColorStop(1, '#fffaf5'); x.fillStyle = g; x.fillRect(-110, -92, 220, 184);
  x.translate(0, 4); x.scale(.92, .92); V[name](t); x.restore();
  x.strokeStyle = INK; x.lineWidth = 4; rr(-110, -92, 220, 184, 30); x.stroke();
  x.restore();
}
function wordCard(txt, cx, cy, col, k) {
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.font = C.FONT(txt.length > 13 ? 34 : txt.length > 10 ? 38 : 44); const w = x.measureText(txt).width + 56;
  x.translate(cx, cy); const sc = .7 + .3 * ease(k); x.scale(sc, sc);
  x.fillStyle = '#fff'; x.strokeStyle = INK; x.lineWidth = 4; rr(-w / 2, -32, w, 64, 30); x.fill(); x.stroke();
  x.textAlign = 'left'; x.textBaseline = 'middle'; const lw = x.measureText(txt[0]).width; const px = -w / 2 + 28;
  x.fillStyle = col; x.fillText(txt[0], px, 3); x.fillStyle = INK; x.fillText(txt.slice(1), px + lw, 3);
  x.restore();
}

// ---------- snowy Christmas market street at soft blue dusk ----------
const BULB = ['#ff5d6c', '#ffd23f', '#7fc8f8', '#7ee08a', '#ff9ec4', '#ffb86b'];
function hut(px, by, w, h, roof, t, i) {   // wooden market hut with a snowy roof, lit counter and a mini garland
  const top = by - h;
  x.fillStyle = '#b07548'; x.fillRect(px - w / 2, top, w, h); x.strokeStyle = 'rgba(29,53,87,.35)'; x.lineWidth = 1.5;
  for (let k = 1; k < 5; k++) { x.beginPath(); x.moveTo(px - w / 2, top + k * h / 5); x.lineTo(px + w / 2, top + k * h / 5); x.stroke(); }
  const gl = .75 + .25 * Math.sin(t * 1.3 + i * 2);
  x.fillStyle = `rgba(255,214,120,${gl})`; x.fillRect(px - w / 2 + 10, top + 16, w - 20, h * .42);
  x.fillStyle = 'rgba(255,240,190,.35)'; x.beginPath(); x.ellipse(px, top + 16 + h * .21, w * .55, h * .4, 0, 0, 7); x.fill();
  // little wares on the counter
  for (let k = 0; k < 4; k++) circ(px - w / 2 + 22 + k * (w - 44) / 3, top + 12 + h * .42, 6, ['#e63946', '#2f9e44', '#ffd23f', '#3a86ff'][(k + i) % 4], 'rgba(29,53,87,.5)', 1.5);
  x.fillStyle = '#8b5a3c'; x.fillRect(px - w / 2 + 6, top + 18 + h * .42, w - 12, 8);
  // roof
  x.fillStyle = roof; x.beginPath(); x.moveTo(px - w / 2 - 14, top + 4); x.lineTo(px, top - 34); x.lineTo(px + w / 2 + 14, top + 4); x.closePath(); x.fill();
  x.strokeStyle = 'rgba(29,53,87,.4)'; x.lineWidth = 2; x.stroke();
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(px - w / 2 - 16, top + 4); x.lineTo(px, top - 36); x.lineTo(px + w / 2 + 16, top + 4); x.quadraticCurveTo(px + w / 4, top - 6, px, top - 22); x.quadraticCurveTo(px - w / 4, top - 6, px - w / 2 - 16, top + 4); x.fill();
  for (let k = 0; k < 6; k++) { const u = (k + .5) / 6, bx = px - w / 2 + u * w, byy = top + 8 + Math.sin(u * Math.PI) * 6, on = Math.sin(t * 2.4 + k + i) > -.3;
    circ(bx, byy, on ? 4 : 3, on ? BULB[(k + i) % 6] : 'rgba(255,255,255,.5)'); }
}
function bigTree(t, cx, base) {
  x.fillStyle = '#6b4a2e'; x.fillRect(cx - 7, base - 18, 14, 18);
  [[base - 150, base - 92, 32], [base - 116, base - 52, 46], [base - 80, base - 12, 60]].forEach(([top, bot, w]) => { x.fillStyle = '#2f7d46'; x.beginPath(); x.moveTo(cx, top); x.lineTo(cx + w, bot); x.lineTo(cx - w, bot); x.closePath(); x.fill();
    x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(cx - w, bot); x.quadraticCurveTo(cx, bot - 10, cx + w, bot); x.lineTo(cx + w - 6, bot + 3); x.quadraticCurveTo(cx, bot - 4, cx - w + 6, bot + 3); x.fill(); });
  for (let i = 0; i < 18; i++) { const r = hash(i + 40), lv = Math.floor(r * 3), yy = base - 20 - hash(i + 60) * 118, half = (yy - (base - 150)) / 138 * 58;
    const px = cx + (hash(i + 80) * 2 - 1) * half * .85, on = Math.sin(t * 2 + i * 1.7) > -.4; if (on) circ(px, yy, 6, 'rgba(255,240,170,.4)'); circ(px, yy, 3.5, BULB[i % 6]); }
  circ(cx, base - 154, 16 + Math.sin(t * 2) * 2, 'rgba(255,214,90,.35)'); star5(cx, base - 154, 13, '#ffd23f', 2);
}
function market(t) {
  const g = x.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, '#6f86c6'); g.addColorStop(.6, '#b9b3e0'); g.addColorStop(1, '#f2d9e6');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { const tw = .4 + .6 * (Math.sin(t * 2 + i * 1.3) * .5 + .5); x.fillStyle = `rgba(255,255,230,${.8 * tw})`; x.fillRect(hash(i + 7) * W, 70 + hash(i + 91) * 150, 2, 2); }
  // sleepy crescent moon
  circ(860, 120, 44, 'rgba(255,246,214,.25)'); circ(860, 120, 26, '#fff6d6'); circ(872, 112, 23, '#8996cf');
  // far snowy rooftops with warm windows
  for (let i = 0; i < 9; i++) { const px = -20 + i * 120 + hash(i) * 30, w = 80 + hash(i + 3) * 40, h = 70 + hash(i + 5) * 50, by = 360;
    x.fillStyle = ['#8d7fb8', '#9a8bc4', '#8579b0'][i % 3]; x.fillRect(px, by - h, w, h + 10);
    x.beginPath(); x.moveTo(px - 8, by - h); x.lineTo(px + w / 2, by - h - 34); x.lineTo(px + w + 8, by - h); x.closePath(); x.fill();
    x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(px - 10, by - h); x.lineTo(px + w / 2, by - h - 36); x.lineTo(px + w + 10, by - h); x.quadraticCurveTo(px + w / 2, by - h - 16, px - 10, by - h); x.fill();
    for (let k = 0; k < 2; k++) { const on = Math.sin(t * .7 + i * 2 + k) > -.6; x.fillStyle = on ? 'rgba(255,220,130,.9)' : 'rgba(255,255,255,.25)'; x.fillRect(px + 14 + k * (w - 44), by - h + 18, 16, 16); } }
  // big tree at the end of the street
  bigTree(t, 470, 372);
  // garland of fairy lights across the street
  x.strokeStyle = 'rgba(40,60,50,.6)'; x.lineWidth = 2;
  [[0, 96, W, 96, 36]].forEach(([a, b, c2, d, sag]) => { x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(W / 2, b + sag * 2, c2, d); x.stroke();
    for (let k = 0; k < 22; k++) { const u = (k + .5) / 22, px = u * W, py = b + 4 * sag * u * (1 - u) + 4, on = Math.sin(t * 2.2 + k * .9) > -.2;
      if (on) circ(px, py, 7, 'rgba(255,240,170,.35)'); circ(px, py, 3.5, on ? BULB[k % 6] : 'rgba(255,255,255,.5)'); } });
  // snowy ground behind the huts
  x.fillStyle = '#f4f2fb'; x.fillRect(0, 360, W, 60);
  // market huts on both sides
  [[66, 92, 84, '#c1121f'], [190, 100, 92, '#2f7d46'], [756, 96, 88, '#c1121f'], [892, 100, 94, '#2f7d46'], [626, 70, 64, '#e9a800'], [316, 70, 62, '#e9a800']].forEach(([px, w, h, roof], i) => hut(px, 414, w, h, roof, t, i));
  // road + snow banks
  x.fillStyle = '#f7f6fc'; x.fillRect(0, 412, W, ROAD - 412);
  x.fillStyle = '#6c7590'; x.fillRect(0, ROAD, W, 70);
  x.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 13; i++) x.fillRect(i * 80, ROAD + 33, 44, 5);
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(0, ROAD + 4); for (let px = 0; px <= W; px += 16) x.lineTo(px, ROAD - 2 + Math.sin(px * .09) * 3); x.lineTo(W, ROAD + 4); x.fill();
  x.fillStyle = '#f7f6fc'; x.fillRect(0, ROAD + 70, W, H - ROAD - 70);
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(0, ROAD + 66); for (let px = 0; px <= W; px += 16) x.lineTo(px, ROAD + 72 + Math.sin(px * .07 + 1) * 3); x.lineTo(W, ROAD + 66); x.fill();
}
function snowfall(t) {
  for (let i = 0; i < 46; i++) { const sp = .05 + (i % 4) * .015, k = (hash(i + 300) + t * sp) % 1, sx = hash(i + 330) * W + Math.sin(t * .8 + i) * 12, sy = -10 + k * (H + 20);
    x.globalAlpha = .75; circ(sx, sy, 1.2 + (i % 3) * .8, '#ffffff', 'rgba(140,150,210,.5)', .8); }
  x.globalAlpha = 1;
}
const scene = (t) => market(t);
function truck(t, o = {}) { return T.truck(Object.assign({ t, dist: 0, moving: false, bx: BX, happy: true }, o)); }
function roofSnow(bx) { x.fillStyle = '#ffffff'; x.strokeStyle = 'rgba(29,53,87,.4)'; x.lineWidth = 1.5; const by = ROAD + 20;
  x.beginPath(); x.moveTo(bx - 68, by - 118); x.quadraticCurveTo(bx - 20, by - 134, bx + 30, by - 124); x.quadraticCurveTo(bx + 80, by - 136, bx + 118, by - 118); x.closePath(); x.fill(); x.stroke(); }

// ---------- timeline ----------
const INTRO = 11, ABC_D = 26 * SEG;
const abcSays = [], abcSfx = [];
L.forEach(([word, col, obj, snd], i) => {
  const s = i * SEG;
  abcSfx.push([s + .5, `chime:${CHIME[i % 7]}`, .5]);
  if (snd) abcSfx.push([s + 1.3, snd, .3]);
  abcSays.push(['toet', `${ABC[i]} is for ${word}!`, s + 1.6, s + 4.5, BX + 30, 236, word.length > 12 ? 22 : word.length > 9 ? 24 : word.length > 6 ? 27 : 30]);
});

St.episode({
  title: ['Christmas ABC', 70], sub: 'with Little Truck Toet', accent: '#c1121f', cardBg: '#fff5f5',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'christmasabc', shift: 0 },
  shots: [
    // 1 – Toet drives into the Christmas market and parks
    { d: INTRO, draw: (u, c) => {
        const k = ease(clamp((u - 1) / 5)), bx = lerp(-300, BX, k);
        scene(c.t);
        truck(c.t, { bx, moving: k < 1 && u > 1, dist: k * 400, mouth: c.talk('toet') }); roofSnow(bx);
        snowfall(c.t);
        abcStrip(-1, clamp((u - 8.6) / .6));
      },
      says: [['toet', 'The Christmas market!', 5.8, 8.4, BX + 50, 236, 27], ["toet", "Let's learn the ABC!", 8.6, 10.8, BX + 40, 236, 27]],
      sfx: [[5.4, 'honk', .4], [6.0, 'sleigh', .25]] },

    // 2 – A to Z
    { d: ABC_D, draw: (u, c) => {
        const i = Math.min(25, Math.floor(u / SEG)), v = u - i * SEG, [word, col, obj] = L[i];
        scene(c.t);
        const out = clamp((SEG - .35 - v) / .35);
        truck(c.t, { dist: 400, mouth: c.talk('toet') }); roofSnow(BX);
        snowfall(c.t);
        abcStrip(i);
        const dy = TB ? 70 : 0;
        letterBlock(ABC[i], 488, 206 + dy, .7, col, clamp((v - .4) / .45) * out);
        pictureCard(obj, 764, 182 + dy, clamp((v - .8) / .45) * out, c.t);
        wordCard(word, 764, 326 + dy, col, clamp((v - 1.1) / .4) * out);
      },
      says: abcSays, sfx: abcSfx },

    // 3 – recap
    { d: 18, draw: (u, c) => {
        scene(c.t);
        truck(c.t, { dist: 400, mouth: c.talk('toet') });
        x.fillStyle = 'rgba(255,245,245,.95)'; x.fillRect(0, 0, W, 540);
        C.bigText('A to Z – all together!', W / 2, 74, win(u, .3, 17.6, .4), 50, '#c1121f');
        const cols = ['#e63946', '#2f9e44', '#e9a800', '#3a86ff', '#9b5de5', '#ff7a45'];
        for (let i = 0; i < 26; i++) { const r = Math.floor(i / 9), cc = i % 9, n = r === 2 ? 8 : 9;
          const cx = W / 2 + (cc - (n - 1) / 2) * 92, cy = 170 + r * 96, t0 = 1.6 + i * .5, k = clamp((u - t0) / .3), on = u >= t0 && u < t0 + .5;
          x.save(); x.globalAlpha = .25 + .75 * k; x.translate(cx, cy); const sc = on ? 1.14 : 1; x.scale(sc, sc);
          if (on) circ(0, 0, 46, 'rgba(255,214,90,.6)');
          x.fillStyle = k > 0 ? cols[i % 6] : '#c9c9c9'; x.strokeStyle = INK; x.lineWidth = 3; rr(-34, -34, 68, 68, 12); x.fill(); x.stroke();
          x.font = C.FONT(44); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ABC[i], 0, 4); x.restore(); }
        C.bigText('Well done!', W / 2, 482, win(u, 15.2, 17.8, .3), 46, '#2f9e44');
        snowfall(c.t);
      },
      sfx: Array.from({ length: 26 }, (_, i) => [1.6 + i * .5, `chime:${CHIME[i % 7]}`, .32]).concat([[15.2, 'cheer', .4]]) },

    // 4 – Merry Christmas! Toet rolls away before the subscribe pill appears (pill from u = 5.5)
    { d: 12, draw: (u, c) => {
        const k = ease(clamp((u - 2.9) / 2.3)), bx = lerp(BX, 1150, k);
        scene(c.t);
        truck(c.t, { bx, moving: u > 2.9 && k < 1, dist: 400 + k * 900, mouth: c.talk('toet') }); if (k < 1) roofSnow(bx);
        snowfall(c.t);
      },
      says: [['toet', 'Merry Christmas!', .6, 2.8, BX + 40, 236, 28]],
      sfx: [[2.9, 'honk', .4], [3.0, 'sleigh', .3]] },
  ],
});
