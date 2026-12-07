// Learning series #30 (THEMES #28) – Counting (December): 10 Gingerbread Cookies with The Big Four (snowy savanna at pink dusk).
// A little round brick oven with a snowy dome, a puffing chimney, two blinking eyes and a door that opens like a mouth stands in the
// middle of the snowy savanna; above it a long wooden cooling shelf with a garland of soft twinkling lights. Rhino sniffs: "Mmm, what
// smells so good?" – one by one ten gingerbread friends (each with its own icing: red bow tie, blue buttons, yellow star, green scarf,
// purple bobble hat, orange boots, pink heart, white snowflake, rainbow sprinkles, golden crown – all with smiling faces) hop out of the
// oven door and land on their own spot on the shelf. Tray of 10 at the top, numeral + number word, rising chime per cookie. TEN!, recap
// 1–10, the first stars come out, "Let's share them!" and the friends wave bye-bye and walk off before the subscribe pill.
// New music: gingerbread_long (cosy 4/4 'bakery stroll' in B-flat – FM bell lead (new), felt piano off-beats, upright bass, brushes,
// wooden-spoon taps (new), oven-timer ding at the end).
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, hash } = C;

const G = S.GROUND, ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo };
const INK = '#2a2440';
const TB = !!process.env.THUMBBG;
const NUM = ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN'];
const NOTES = ['A#5', 'C6', 'D6', 'D#6', 'F6', 'G6', 'A6', 'A#6', 'C7', 'D7'];   // B-flat major, matches the music
const AC = ['#e63946', '#3a86ff', '#ffc61a', '#2fb35a', '#9b5de5', '#ff8c1a', '#ff6fae', '#ffffff', '#14b8a6', '#f2b400'];
const NCOL = ['#e63946', '#2f7de1', '#e8a400', '#2f9e44', '#9b5de5', '#ff8c1a', '#ff5fa2', '#7c8a99', '#0ca59a', '#c92a2a'];
const POS = { elephant: [112, .66, true], lion: [272, .7, true], rhino: [700, .64, false], buffalo: [862, .64, false] };
const ORDER = ['elephant', 'lion', 'rhino', 'buffalo'];
const BUBX = { elephant: 190, lion: 290, rhino: 690, buffalo: 800 }, BUBY = 304;
const SAY = [['lion', 'A red bow tie!'], ['elephant', 'Blue buttons!'], ['rhino', 'A yellow star!'], ['buffalo', 'A green scarf!'],
             ['lion', 'A purple hat!'], ['elephant', 'Orange boots!'], ['rhino', 'A pink heart!'], ['buffalo', 'A snowflake!'],
             ['lion', 'Sprinkles!'], ['elephant', 'A golden crown!']];
const SEG = 7, HOP = .7, LAND = 2.3;
const SH = 254, SH0 = 158, SH1 = 802;                       // cooling shelf: top y, left, right
const SPOT = Array.from({ length: 10 }, (_, i) => [192 + i * 64, SH]);
const OV = [480, 442];                                      // oven: centre bottom
const DOOR = [480, 436];                                    // feet of a cookie standing in the oven door

const walk = (u, a, b, x0, x1) => u < a ? x0 : u > b ? x1 : lerp(x0, x1, ease((u - a) / (b - a)));
const hop = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;

// ---------- pink dusk over the snowy savanna ----------
function sky(t, night = 0) {
  const g = x.createLinearGradient(0, 0, 0, 380);
  g.addColorStop(0, C.mix('#8f86c9', '#4b4a8f', night)); g.addColorStop(.6, C.mix('#e7b3cf', '#9a86c0', night)); g.addColorStop(1, C.mix('#ffd9c2', '#e2b9cf', night));
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // low pink sun just above the hills (fades as the night comes)
  const sa = 1 - night; if (sa > 0) { circ(820, 318, 60, `rgba(255,200,170,${(.35 * sa).toFixed(3)})`); circ(820, 318, 34, `rgba(255,170,140,${(.9 * sa).toFixed(3)})`); }
  // first stars (always a few, more at night)
  for (let i = 0; i < 26; i++) { const sx = hash(i + 31) * W, sy = 20 + hash(i + 77) * 230, tw = .5 + .5 * Math.sin(t * 1.6 + i * 2.3);
    const a = (i < 6 ? .35 : 0) + night * .75; if (a <= 0) continue;
    circ(sx, sy, 1.2 + hash(i) * 1.4, `rgba(255,250,225,${(Math.min(1, a) * (.5 + .5 * tw)).toFixed(3)})`); }
  [[160, 112, .9], [470, 80, .7], [760, 130, .8]].forEach(([cx, cy, s], i) => { const px = (cx + t * 3.5 * (i + 1)) % (W + 200) - 100;
    x.fillStyle = `rgba(255,236,242,${(.75 - .35 * night).toFixed(3)})`; x.beginPath(); x.ellipse(px, cy, 58 * s, 18 * s, 0, 0, 7); x.ellipse(px - 30 * s, cy + 4, 34 * s, 14 * s, 0, 0, 7); x.ellipse(px + 32 * s, cy + 5, 32 * s, 13 * s, 0, 0, 7); x.fill(); });
}
function snowyTree(px, py, s) {
  x.save(); x.translate(px, py); x.scale(s, s); x.strokeStyle = '#6e5242'; x.lineCap = 'round';
  x.lineWidth = 9; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(5, -38, -3, -68); x.stroke();
  x.lineWidth = 5; x.beginPath(); x.moveTo(-1, -52); x.quadraticCurveTo(-24, -64, -42, -78); x.moveTo(0, -60); x.quadraticCurveTo(22, -70, 40, -82); x.stroke();
  x.fillStyle = '#5b7f63'; x.beginPath(); x.ellipse(0, -90, 76, 15, 0, 0, 7); x.ellipse(12, -98, 52, 11, 0, 0, 7); x.fill();
  x.fillStyle = '#fff7fb'; x.beginPath(); x.ellipse(4, -102, 58, 7, 0, 0, 7); x.ellipse(-24, -98, 36, 6, 0, 0, 7); x.fill();
  x.restore();
}
function land(t) {
  S.setT(t);
  x.fillStyle = '#efe3ef'; x.beginPath(); x.moveTo(0, 340);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 334 + Math.sin(i * .009 + 2) * 9 + Math.sin(i * .023) * 4); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  snowyTree(70, 352, .5); snowyTree(898, 350, .55);
  x.fillStyle = '#fbf6fa'; x.beginPath(); x.moveTo(0, 382);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 376 + Math.sin(i * .006 + 1) * 8); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  x.fillStyle = 'rgba(190,160,200,.3)'; x.beginPath(); x.ellipse(W / 2, G + 10, 620, 38, 0, 0, 7); x.fill();
  x.strokeStyle = '#c9a66b'; x.lineWidth = 2; x.lineCap = 'round';
  for (let i = 0; i < 34; i++) { const gx = hash(i + 15) * W, gy = 388 + hash(i + 19) * 48; if (Math.abs(gx - 480) < 80) continue; x.beginPath(); x.moveTo(gx, gy); x.lineTo(gx - 3 + hash(i + 4) * 6, gy - 7 - hash(i + 6) * 8); x.stroke(); }
}
function front() {
  x.fillStyle = '#ffffff'; x.fillRect(0, 500, W, 40);
  x.fillStyle = 'rgba(190,160,200,.28)'; for (let i = 0; i < 8; i++) { x.beginPath(); x.ellipse(60 + i * 125, 506, 50, 6, 0, 0, 7); x.fill(); }
}
function snowfall(t, n = 26, a = .8) {
  for (let i = 0; i < n; i++) {
    const sp = 14 + hash(i + 3) * 18, r = 1.3 + hash(i + 9) * 2;
    const py = ((hash(i + 7) * (H + 30) + t * sp) % (H + 30)) - 15;
    const px = ((hash(i) * W + Math.sin(t * .6 + i * 1.7) * 14 - t * 4) % W + W) % W;
    x.fillStyle = `rgba(255,255,255,${(a * (.6 + hash(i + 1) * .4)).toFixed(3)})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill();
  }
}
// ---------- cooling shelf with a light garland ----------
function shelf(t, bright = 0) {
  [SH0 + 16, SH1 - 16].forEach(px => { x.fillStyle = '#8f5f3e'; x.strokeStyle = INK; x.lineWidth = 3; rr(px - 6, SH + 8, 12, 424 - SH, 4); x.fill(); x.stroke();
    x.fillStyle = 'rgba(190,160,200,.4)'; x.beginPath(); x.ellipse(px, 432, 20, 5, 0, 0, 7); x.fill(); });
  x.fillStyle = '#b77b4c'; x.strokeStyle = INK; x.lineWidth = 3; rr(SH0, SH, SH1 - SH0, 13, 5); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(110,70,40,.45)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(SH0 + 8, SH + 6.5); x.lineTo(SH1 - 8, SH + 6.5); x.stroke();
  x.fillStyle = '#ffffff'; [[SH0 + 22, 22], [SH1 - 26, 26]].forEach(([sx, w]) => { x.beginPath(); x.ellipse(sx, SH, w, 4.5, 0, Math.PI, 0); x.fill(); });
  // garland of little lights drooping under the shelf
  x.strokeStyle = '#3f5c46'; x.lineWidth = 1.6; x.beginPath();
  for (let k = 0; k < 8; k++) { const a = SH0 + 10 + k * 79, b = a + 79; x.moveTo(a, SH + 13); x.quadraticCurveTo((a + b) / 2, SH + 30, b, SH + 13); }
  x.stroke();
  const LC = ['#ff6b6b', '#ffd23f', '#5ec2ff', '#7ee08a', '#ff9de2'];
  for (let k = 0; k < 24; k++) { const seg = Math.floor(k / 3), f = (k % 3 + 1) / 4, a = SH0 + 10 + seg * 79, b = a + 79;
    const lx = lerp(a, b, f), ly = SH + 13 + 2 * f * (1 - f) * 34 + 3; const on = .55 + .45 * Math.sin(t * 2 + k * 1.3);
    const col = LC[k % 5], al = clamp(.5 + .3 * on + bright * .3);
    circ(lx, ly + 3, 6 + bright * 2, C.mix(col, '#ffffff', .2) + Math.round(al * 70).toString(16).padStart(2, '0'));
    x.fillStyle = col; x.globalAlpha = al; x.beginPath(); x.ellipse(lx, ly + 3, 2.6, 3.6, 0, 0, 7); x.fill(); x.globalAlpha = 1; }
}
// ---------- the little oven (door opens like a mouth) ----------
function oven(t, open = 0, glow = 0) {
  const [ox, oy] = OV;
  x.fillStyle = 'rgba(190,160,200,.45)'; x.beginPath(); x.ellipse(ox, oy + 2, 80, 9, 0, 0, 7); x.fill();
  // chimney + steam puffs
  x.fillStyle = '#c0605a'; x.strokeStyle = INK; x.lineWidth = 3; rr(ox + 26, oy - 150, 20, 36, 3); x.fill(); x.stroke();
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(ox + 36, oy - 151, 13, 4, 0, 0, 7); x.fill();
  for (let k = 0; k < 4; k++) { const ph = (t * .35 + k / 4) % 1, py = oy - 160 - ph * 70, px = ox + 36 + Math.sin(ph * 6 + k) * 8;
    circ(px, py, 6 + ph * 10, `rgba(255,255,255,${(.7 * (1 - ph)).toFixed(3)})`); }
  // dome body
  const body = () => { x.beginPath(); x.moveTo(ox - 66, oy); x.lineTo(ox - 66, oy - 60); x.arc(ox, oy - 60, 66, Math.PI, 0); x.lineTo(ox + 66, oy); x.closePath(); };
  body(); x.fillStyle = '#d9785e'; x.fill();
  x.save(); body(); x.clip(); x.strokeStyle = 'rgba(120,50,40,.35)'; x.lineWidth = 1.6;
  for (let r = 0; r < 9; r++) { const by = oy - 8 - r * 15; x.beginPath(); x.moveTo(ox - 70, by); x.lineTo(ox + 70, by); x.stroke();
    for (let c = 0; c < 6; c++) { const bx = ox - 70 + c * 28 + (r % 2) * 14; x.beginPath(); x.moveTo(bx, by); x.lineTo(bx, by + 15); x.stroke(); } }
  x.restore();
  x.strokeStyle = INK; x.lineWidth = 3.5; body(); x.stroke();
  // snow cap on the dome
  x.fillStyle = '#ffffff'; x.beginPath(); x.arc(ox, oy - 60, 67, Math.PI * 1.08, Math.PI * 1.92); x.quadraticCurveTo(ox + 40, oy - 104, ox + 22, oy - 112);
  for (let k = 0; k <= 6; k++) x.lineTo(ox + 22 - k * 7.3, oy - 112 + (k % 2 ? 6 : 0));
  x.quadraticCurveTo(ox - 44, oy - 104, ox - 62, oy - 84); x.closePath(); x.fill(); x.lineWidth = 1.5; x.strokeStyle = '#c9b6cf'; x.stroke();
  // eyes (blink)
  const bl = (t % 4.6) > 4.42, ey = oy - 76;
  x.strokeStyle = INK; x.lineWidth = 2.6; x.lineCap = 'round';
  [-20, 20].forEach(ex => { if (bl) { x.beginPath(); x.moveTo(ox + ex - 5, ey); x.lineTo(ox + ex + 5, ey); x.stroke(); }
    else { circ(ox + ex, ey, 6.5, '#ffffff', INK, 2.2); circ(ox + ex + 1, ey + 1, 3.6, INK); circ(ox + ex + 2.2, ey - .6, 1.2, '#fff'); } });
  x.fillStyle = 'rgba(255,120,140,.45)'; [-36, 36].forEach(ex => { x.beginPath(); x.ellipse(ox + ex, ey + 12, 7, 4, 0, 0, 7); x.fill(); });
  // door = mouth: warm glowing arch, the door flap opens downward
  const dw = 30, dt = oy - 56;
  const arch = () => { x.beginPath(); x.moveTo(ox - dw, oy - 4); x.lineTo(ox - dw, dt + dw); x.arc(ox, dt + dw, dw, Math.PI, 0); x.lineTo(ox + dw, oy - 4); x.closePath(); };
  arch(); const gg = x.createRadialGradient(ox, oy - 22, 4, ox, oy - 22, 44); gg.addColorStop(0, C.mix('#ffcf6b', '#fff1b8', glow)); gg.addColorStop(1, '#e0703a');
  x.fillStyle = gg; x.fill(); x.strokeStyle = INK; x.lineWidth = 3; x.stroke();
  if (open < 1) {   // door flap (hinge at the bottom)
    x.save(); x.translate(ox, oy - 4); x.scale(1, Math.cos(open * Math.PI / 2)); x.translate(-ox, -(oy - 4));
    arch(); x.fillStyle = '#5a4a5c'; x.fill(); x.strokeStyle = INK; x.stroke();
    x.fillStyle = 'rgba(255,190,110,.75)'; x.beginPath(); x.arc(ox, dt + dw + 4, 15, 0, 7); x.fill();
    x.strokeStyle = '#d9c39a'; x.lineWidth = 3; x.beginPath(); x.moveTo(ox - 10, oy - 14); x.lineTo(ox + 10, oy - 14); x.stroke();
    x.restore();
  } else { x.fillStyle = '#5a4a5c'; x.strokeStyle = INK; x.lineWidth = 2.5; rr(ox - dw, oy - 4, dw * 2, 7, 2); x.fill(); x.stroke(); }
}

// ---------- a gingerbread friend (feet centre at (cx, cy)) ----------
function cookie(cx, cy, i, t, o = {}) {
  const a = o.a ?? 1, s = o.s ?? 1; if (a <= 0 || s <= 0) return;
  x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.rotate(o.rot || 0);
  if (o.glow) circ(0, -30, 40, `rgba(255,235,150,${(.55 * o.glow).toFixed(3)})`);
  const wave = o.wave || 0;
  const limbs = [[-8, -18, -11, -2, 11], [8, -18, 11, -2, 11], [-6, -32, -20, -27 - wave * 10, 10], [6, -32, 20, -27, 10]];
  x.lineCap = 'round';
  const shape = (extra, col) => { x.strokeStyle = col; x.fillStyle = col;
    x.lineWidth = 22 + extra; x.beginPath(); x.moveTo(0, -33); x.lineTo(0, -20); x.stroke();
    limbs.forEach(([a1, b1, a2, b2, w]) => { x.lineWidth = w + extra; x.beginPath(); x.moveTo(a1, b1); x.lineTo(a2, b2); x.stroke(); });
    x.beginPath(); x.arc(0, -47, 13 + extra / 2, 0, 7); x.fill(); };
  shape(5, INK); shape(0, '#c8803f');
  x.fillStyle = 'rgba(255,220,170,.35)'; x.beginPath(); x.ellipse(-3, -51, 6, 4, -.4, 0, 7); x.fill();
  // white icing zigzags on hands + feet
  x.strokeStyle = '#ffffff'; x.lineWidth = 1.8; x.lineJoin = 'round';
  limbs.forEach(([a1, b1, a2, b2]) => { const mx = a1 + (a2 - a1) * .78, my = b1 + (b2 - b1) * .78, nx = -(b2 - b1), ny = a2 - a1, L = Math.hypot(nx, ny);
    const ux = nx / L * 4, uy = ny / L * 4, dx = (a2 - a1) / 10, dy = (b2 - b1) / 10;
    x.beginPath(); for (let k = 0; k < 5; k++) x.lineTo(mx - ux + dx * (k - 2) * .6 + (k % 2 ? 2 * ux : 0), my - uy + dy * (k - 2) * .6 + (k % 2 ? 2 * uy : 0)); x.stroke(); });
  const col = AC[i];
  // accessory per cookie
  const star = (sx, sy, r, c) => { x.fillStyle = c; x.beginPath(); for (let k = 0; k < 10; k++) { const an = -Math.PI / 2 + k * Math.PI / 5, rr2 = k % 2 ? r * .45 : r; x.lineTo(sx + Math.cos(an) * rr2, sy + Math.sin(an) * rr2); } x.closePath(); x.fill(); x.strokeStyle = INK; x.lineWidth = 1.2; x.stroke(); };
  const heart = (hx, hy, r, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(hx, hy + r); x.bezierCurveTo(hx - r * 1.5, hy, hx - r, hy - r * 1.2, hx, hy - r * .4); x.bezierCurveTo(hx + r, hy - r * 1.2, hx + r * 1.5, hy, hx, hy + r); x.fill(); x.strokeStyle = INK; x.lineWidth = 1.2; x.stroke(); };
  const btn = c => [-29, -23].forEach(by => circ(0, by, 2.4, c, INK, 1));
  if (i === 0) { x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = 1.4; x.beginPath(); x.moveTo(0, -33); x.lineTo(-8, -38); x.lineTo(-8, -28); x.closePath(); x.moveTo(0, -33); x.lineTo(8, -38); x.lineTo(8, -28); x.closePath(); x.fill(); x.stroke(); circ(0, -33, 2.4, col, INK, 1.2); btn('#ffffff'); }
  if (i === 1) [-31, -25, -19].forEach(by => circ(0, by, 3, col, INK, 1.2));
  if (i === 2) star(0, -26, 7.5, col);
  if (i === 3) { x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = 1.4; rr(-11, -37, 22, 6, 3); x.fill(); x.stroke(); rr(4, -34, 6, 13, 2); x.fill(); x.stroke();
    x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 1.2; [-6, 0].forEach(sx => { x.beginPath(); x.moveTo(sx, -37); x.lineTo(sx, -31); x.stroke(); }); btn('#ffffff'); }
  if (i === 4) { x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = 1.4; x.beginPath(); x.arc(0, -52, 13.5, Math.PI * 1.05, Math.PI * 1.95); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = '#ffffff'; rr(-14, -56, 28, 5, 2.5); x.fill(); x.stroke(); circ(0, -67, 4, '#ffffff', INK, 1.2); btn('#ffffff'); }
  if (i === 5) { [[-11, -2], [11, -2]].forEach(([bx, by]) => { x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = 1.3; x.beginPath(); x.ellipse(bx + (bx < 0 ? -1 : 1), by, 7, 5, 0, 0, 7); x.fill(); x.stroke(); }); btn('#ffffff'); }
  if (i === 6) heart(0, -26, 6, col);
  if (i === 7) { x.strokeStyle = '#ffffff'; x.lineWidth = 2; for (let k = 0; k < 3; k++) { const an = k * Math.PI / 3; x.beginPath(); x.moveTo(-Math.cos(an) * 7, -26 - Math.sin(an) * 7); x.lineTo(Math.cos(an) * 7, -26 + Math.sin(an) * 7); x.stroke(); } circ(0, -26, 1.6, '#ffffff'); }
  if (i === 8) { const SP = ['#ff6b6b', '#ffd23f', '#5ec2ff', '#7ee08a', '#ff9de2', '#b388ff']; for (let k = 0; k < 9; k++) { const sx = -7 + (k % 3) * 7, sy = -31 + Math.floor(k / 3) * 6;
    x.save(); x.translate(sx, sy); x.rotate(k * 1.1); x.fillStyle = SP[k % 6]; rr(-2.2, -.9, 4.4, 1.8, .9); x.fill(); x.restore(); } }
  if (i === 9) { x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = 1.4; x.beginPath(); x.moveTo(-10, -57); x.lineTo(-11, -67); x.lineTo(-5, -62); x.lineTo(0, -70); x.lineTo(5, -62); x.lineTo(11, -67); x.lineTo(10, -57); x.closePath(); x.fill(); x.stroke();
    circ(0, -63, 1.6, '#e63946'); btn('#ffffff'); }
  // face
  const bl = o.sleep || (t + i * .77) % 4.3 > 4.15, fy = -47;
  x.strokeStyle = INK; x.lineWidth = 1.8;
  [-4.6, 4.6].forEach(ex => { if (bl) { x.beginPath(); x.moveTo(ex - 2.2, fy - 2); x.lineTo(ex + 2.2, fy - 2); x.stroke(); } else { circ(ex, fy - 2, 2.1, INK); circ(ex + .7, fy - 2.8, .7, '#fff'); } });
  x.strokeStyle = '#ffffff'; x.lineWidth = 1.8; x.beginPath(); x.arc(0, fy + 2, 4.2, .35, Math.PI - .35); x.stroke();
  x.fillStyle = 'rgba(255,110,140,.55)'; [-8, 8].forEach(ex => { x.beginPath(); x.arc(ex, fy + 2.5, 2, 0, 7); x.fill(); });
  x.restore();
}
// a cookie on the shelf bobs a little
function onShelf(i, t, glow = 0) { const [px, py] = SPOT[i]; cookie(px, py, i, t, { glow, s: 1.15, rot: Math.sin(t * 1.4 + i * 1.7) * .03 }); }
function row(n, t, cur = -1, glow = 0) { for (let i = 0; i < n; i++) onShelf(i, t, i === cur ? glow : 0); }

// ---------- the friends ----------
function sayLevel(c, who) { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * .45) : 0; }
function friends(c, st = {}) {
  ORDER.forEach((k, i) => {
    const [px0, sc, fl] = POS[k], X = st.x || {}, M = st.mv || {}, L = st.lift || {}, A = st.act || {};
    S.actor(ANI[k], X[k] ?? px0, !!M[k], Math.max(A[k] || 0, sayLevel(c, k)), sc, { flip: X[k] !== undefined && st.flipX && st.flipX[k] !== undefined ? st.flipX[k] : fl, blinkOff: i * .8, phase: i, lift: L[k] || 0 });
  });
}
function tray(n, glow = 0, t = 0) {
  const w = 640, x0 = W / 2 - w / 2;
  x.save(); x.fillStyle = 'rgba(255,255,255,.93)'; x.strokeStyle = INK; x.lineWidth = 4; rr(x0, 18, w, 70, 30); x.fill(); x.stroke();
  for (let i = 0; i < 10; i++) { const cx = x0 + 44 + i * 61, cy = 53;
    if (i < n) { if (i === n - 1 && glow > 0) circ(cx, cy, 27, `rgba(255,210,63,${(.6 * glow).toFixed(3)})`); cookie(cx, cy + 24, i, t, { s: .66 }); }
    else { x.setLineDash([5, 5]); circ(cx, cy, 19, null, 'rgba(42,36,64,.35)', 3); x.setLineDash([]); } }
  x.restore();
}
// cookie i at time w inside its segment -> [x, y, rot, alpha, scale]; door opens 0..HOP
function flyPos(i, w) {
  const [ex, ey] = SPOT[i];
  if (w < HOP) { const k = ease(clamp((w - .25) / (HOP - .25))); return [DOOR[0], DOOR[1] - 4 * k, 0, clamp((w - .2) / .15), .55 + .35 * k]; }
  const k = ease(clamp((w - HOP) / (LAND - HOP)));
  return [lerp(DOOR[0], ex, k), lerp(DOOR[1], ey, k) - Math.sin(k * Math.PI) * 70, Math.sin(k * Math.PI * 2) * .35 * (1 - k), 1, lerp(.9, 1.15, k)];
}
const doorOpen = w => w < .3 ? ease(clamp(w / .3)) : w < HOP + .4 ? 1 : 1 - ease(clamp((w - HOP - .4) / .4));

// ---------- counting timeline ----------
const COUNT_D = 10 * SEG + 1;
const countSfx = [], countSays = [];
for (let i = 0; i < 10; i++) {
  const s = i * SEG, who = SAY[i][0], pan = (SPOT[i][0] - 480) / 600;
  countSfx.push([s + .05, "spoontap", .3, 0], [s + HOP, 'boing', .14, 0], [s + LAND, `chime:${NOTES[i]}`, .55, pan], [s + LAND + .02, 'clave', .18, pan]);
  countSays.push([who, SAY[i][1], s + LAND + .3, s + LAND + 3.2, BUBX[who], BUBY, 26]);
}
countSfx.push([1 * SEG + LAND + .4, 'trumpet', .12], [3 * SEG + LAND + .4, 'bellow', .12], [4 * SEG + LAND + .4, 'roar', .09]);

St.episode({
  title: ['10 Gingerbread Cookies', 60], sub: 'Count with The Big Four', accent: '#b5541c', cardBg: '#fff4ea',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'gingerbread', shift: 0 },
  shots: [
    // 1 – pink dusk, the friends walk in; the little oven puffs and smells good
    { d: 14, draw: (u, c) => {
        sky(c.t); land(c.t); shelf(c.t); oven(c.t, 0, .3 + .3 * Math.sin(c.t * 2));
        const X = { elephant: walk(u, 1.5, 5.5, -160, POS.elephant[0]), lion: walk(u, 1.8, 5.6, -120, POS.lion[0]),
                    rhino: walk(u, 1.6, 5.5, W + 140, POS.rhino[0]), buffalo: walk(u, 1.9, 5.8, W + 160, POS.buffalo[0]) };
        const M = { elephant: u > 1.5 && u < 5.5, lion: u > 1.8 && u < 5.6, rhino: u > 1.6 && u < 5.5, buffalo: u > 1.9 && u < 5.8 };
        friends(c, { x: X, mv: M }); front(); snowfall(c.t);
        if (u > 11.9 && !TB) tray(0, 0, c.t);
      },
      says: [['rhino', 'Mmm, what smells so good?', 6.2, 9.0, BUBX.rhino - 30, BUBY, 28], ['elephant', 'Gingerbread cookies!', 9.3, 11.8, BUBX.elephant + 50, BUBY, 28],
             ['lion', "Let's count them!", 12.0, 13.9, BUBX.lion, BUBY, 28]],
      sfx: [[6.4, 'snort', .12], [9.4, 'trumpet', .12], [12.0, 'roar', .08]] },

    // 2 – counting: ten gingerbread friends hop out of the oven onto the shelf
    { d: COUNT_D, draw: (u, c) => {
        const cur = Math.floor(u / SEG), w = u - cur * SEG, i = Math.min(cur, 9);
        const landed = cur > 9 ? 10 : i + (w >= LAND ? 1 : 0);
        const st = { lift: {} };
        if (cur <= 9) { const who = SAY[i][0]; if (w >= LAND && w < LAND + .5) st.lift[who] = Math.sin((w - LAND) / .5 * Math.PI) * 9; }
        sky(c.t); land(c.t); shelf(c.t);
        row(landed, c.t, cur <= 9 && w >= LAND ? i : -1, cur <= 9 && w >= LAND ? clamp(1 - (w - LAND) / 2) : 0);
        oven(c.t, cur <= 9 ? doorOpen(w) : 0, cur <= 9 && w < LAND ? 1 : .3);
        friends(c, st); front();
        if (cur <= 9 && w < LAND && w > .2) { const [px, py, rot, a, s] = flyPos(i, w); cookie(px, py, i, c.t, { rot, a, s, wave: w > HOP ? 1 : 0 }); }
        if (cur <= 9 && w >= LAND && w < LAND + .9) { const [a, b] = SPOT[i]; C.sparkles(a, b - 34, c.t, 8, 36, '#fff6c8'); }
        snowfall(c.t);
        if (!TB) tray(landed, cur <= 9 && w >= LAND ? clamp(1 - (w - LAND) / 4) : 0, c.t);
        if (cur <= 9 && !TB) { const kk = win(w, LAND, SEG - .5, .3);
          C.bigText(String(i + 1), W / 2 - 70, 138, kk, 80, NCOL[i]); C.bigText(NUM[i], W / 2 + 70, 140, kk, 44, '#5a2a14'); }
      },
      says: TB ? [] : countSays, sfx: countSfx },

    // 3 – TEN cookies!
    { d: 9, draw: (u, c) => {
        sky(c.t); land(c.t); shelf(c.t, .5); row(10, c.t); oven(c.t, 0, .3);
        const happy = u > .4 && u < 3.4, L = {};
        ORDER.forEach((k, j) => { L[k] = happy ? hop(c.t + j * .7, 4, 7) : 0; });
        friends(c, { lift: L }); front(); snowfall(c.t);
        if (!TB) { tray(10, clamp(1 - u / 3), c.t); C.bigText('10', W / 2 - 70, 138, win(u, .3, 8.4, .3), 80, NCOL[9]); C.bigText('TEN', W / 2 + 70, 140, win(u, .3, 8.4, .3), 44, '#5a2a14'); }
      },
      says: TB ? [] : [['buffalo', 'Ten gingerbread cookies!', 1.0, 4.4, BUBX.buffalo - 50, BUBY, 28], ['lion', 'Well counted!', 4.8, 8.4, BUBX.lion, BUBY, 28]],
      sfx: [[.4, 'tada', .4], [.7, 'cheer', .25]] },

    // 4 – recap: count 1..10 again
    { d: 17, draw: (u, c) => {
        sky(c.t); land(c.t); oven(c.t, 0, .3); friends(c); front();
        x.fillStyle = 'rgba(78,40,30,.93)'; x.fillRect(0, 0, W, H);
        C.bigText("Let's count again!", W / 2, 84, win(u, .4, 16.6, .4), 54, '#ffd23f');
        for (let i = 0; i < 10; i++) { const t0 = 2 + i * 1.25, k = clamp((u - t0) / .35), on = u >= t0 && u < t0 + 1.25;
          const cx = 120 + (i % 5) * 180, cy = 214 + Math.floor(i / 5) * 160;
          if (k <= 0) continue;
          if (on) circ(cx - 14, cy, 54 * ease(k), 'rgba(255,230,140,.3)');
          cookie(cx - 14, cy + 44, i, c.t, { s: 1.45 * (.5 + .5 * ease(k)) * (on ? 1.08 : 1), a: k, rot: on ? Math.sin(c.t * 3) * .08 : 0 });
          C.bigText(String(i + 1), cx + 54, cy + 6, k, 44, NCOL[i] === '#7c8a99' ? '#dee2e6' : NCOL[i]); }
        C.bigText('Well done!', W / 2, 500, win(u, 14.6, 16.8, .3), 44, '#ffd23f');
      },
      sfx: Array.from({ length: 10 }, (_, i) => [2 + i * 1.25, `chime:${NOTES[i]}`, .5]).concat([[14.6, 'cheer', .3]]) },

    // 5 – the stars come out, "Let's share them!"; bye-bye – the friends walk off before the subscribe pill
    { d: 16, draw: (u, c) => {
        const night = ease(clamp((u - .5) / 4));
        sky(c.t, night); land(c.t); shelf(c.t, night); row(10, c.t); oven(c.t, 0, .3);
        const wave = u > 4 && u < 9, A = {};
        if (wave) ORDER.forEach((k, j) => { A[k] = .3 + .3 * Math.sin(c.t * 6 + j); });
        const X = { elephant: walk(u, 9.4, 13, POS.elephant[0], -200), lion: walk(u, 9.6, 13, POS.lion[0], -180),
                    rhino: walk(u, 9.4, 13, POS.rhino[0], W + 200), buffalo: walk(u, 9.7, 13, POS.buffalo[0], W + 200) };
        const M = { elephant: u > 9.4 && u < 13, lion: u > 9.6 && u < 13, rhino: u > 9.4 && u < 13, buffalo: u > 9.7 && u < 13 };
        friends(c, { act: A, x: X, mv: M, flipX: u > 9.3 ? { elephant: false, lion: false, rhino: true, buffalo: true } : null }); front();
        snowfall(c.t, 20);
      },
      says: [['elephant', "Let's share them!", .8, 3.6, BUBX.elephant + 40, BUBY, 28], ['lion', 'Bye-bye!', 4.4, 6.6, BUBX.lion, BUBY, 28], ['rhino', 'See you soon!', 6.8, 9.2, BUBX.rhino, BUBY, 28]],
      sfx: [[1.0, 'twinkle:F6', .3], [4.6, 'roar', .08], [7.0, 'snort', .1], [9.6, 'trumpet', .1]] },
  ],
});
