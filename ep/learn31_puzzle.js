// Learning series #31 (THEMES #29) – Can You Find It? (December): Find the Missing Piece! Winter Puzzles with Little Truck Toet.
// A soft snowy winter day (pale blue sky, snowy hills with little pines, gentle falling snow). Little Truck Toet (electric, no exhaust)
// parks next to a big wooden puzzle board on an easel with a snowy top; in front of it stands a low wooden bench. Per round (16 s):
// a winter picture fades onto the board with ONE jigsaw-shaped hole, three loose jigsaw pieces pop up on the bench (one shows the
// missing part, the other two a part of another picture or the wrong colour), "Which piece fits?" + slow 3-dot pause (soft woodblock
// tocks), then the right piece glows, slides into the hole with a soft wooden 'click', the picture comes alive (waves, swings, slides,
// flaps, puffs, sings) and its word appears big. Rounds: SNOWMAN (scarf), MITTEN (thumb), SLED (curly runner), PENGUIN (scarf),
// HOUSE (smoking chimney), BIRD (on a pine branch). Slow recap of all six pictures with their words, "Bye-bye, puzzles!" and Toet rolls
// away before the subscribe pill.
// Learning moment: visual reasoning – look carefully at shapes, colours and details to find the part that completes the picture.
// New music puzzle_long: gentle 6/8 'thinking' tune in A – tine-glock lead (new: kalimba tine doubled with a glockenspiel shimmer),
// pizzicato string section off-beats (new), pizzicato bass, warm pad; sfx: soft woodblock tocks (pause), wooden puzzle click (new).
const C = require('../lib/common'), T = require('../lib/toet');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, ell, hash, INK } = C;

const TB = !!process.env.THUMBBG;
const NOTB = a => TB ? [] : a;
const BX = 92, ROAD = T.ROAD;
const DY = TB ? 74 : 0;
const PW = 320, PH = 220, BS = 1.25, BW = PW * BS, BH = PH * BS;   // picture size (local) + scale on the board
const PX0 = 342, PY0 = 92 + DY;                                     // picture top-left on screen
const RACK = 852, PCY = [138, 272, 406];                            // piece rack: x centre, piece centres
const TXT_X = PX0 + BW / 2, TXT_Y = 47;
const BB = [BX + 60, 270];                               // Toet's speech bubbles
const NOTES = ['A5', 'B5', 'C#6', 'D6', 'E6', 'F#6'];   // A major, matches the music

// ---------- helpers ----------
const st = (lw = 3, col = INK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.lineCap = 'round'; };
const poly = (pts, col, lw = 3) => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); if (col) { x.fillStyle = col; x.fill(); } if (lw) { st(lw); x.stroke(); } };
const eyes = (ax, ay, bx, by, r, t, off = 0) => {
  const bl = ((t + off) % 4.1) > 3.96;
  [[ax, ay], [bx, by]].forEach(([a, b]) => { if (bl) { st(2.2); x.beginPath(); x.moveTo(a - r, b); x.lineTo(a + r, b); x.stroke(); } else { circ(a, b, r, INK); circ(a + r * .3, b - r * .35, r * .36, '#fff'); } });
};
const smile = (cx, cy, r, lw = 2.4) => { st(lw); x.beginPath(); x.arc(cx, cy, r, .3, Math.PI - .3); x.stroke(); };
const cheek = (cx, cy, r = 3.6) => circ(cx, cy, r, 'rgba(255,110,140,.45)');
function heartP(hx, hy, r) { x.beginPath(); x.moveTo(hx, hy + r * .9); x.bezierCurveTo(hx - r * 1.5, hy - r * .1, hx - r * .8, hy - r * 1.2, hx, hy - r * .45); x.bezierCurveTo(hx + r * .8, hy - r * 1.2, hx + r * 1.5, hy - r * .1, hx, hy + r * .9); }
function picBg(c1, c2) { const g = x.createLinearGradient(0, 0, 0, PH); g.addColorStop(0, c1); g.addColorStop(1, c2); x.fillStyle = g; x.fillRect(0, 0, PW, PH); }
function flakes(t, n, seed) { for (let i = 0; i < n; i++) { const fx = hash(i + seed) * PW, fy = ((hash(i + seed + 50) * PH + t * 8) % PH); circ(fx, fy, 1.6 + hash(i + seed + 9) * 1.4, 'rgba(255,255,255,.9)'); } }

// jigsaw piece outline centred at (cx, cy): knobs out at top + bottom, notches in at left + right (64 wide, 94 tall)
const PA = 32, PR = 10, PN = 9;
function piecePath(cx, cy, s = 1) {
  const a = PA * s, r = PR * s, n = PN * s, PI = Math.PI;
  x.beginPath(); x.moveTo(cx - a, cy - a);
  x.lineTo(cx - .866 * r, cy - a); x.arc(cx, cy - a - .5 * r, r, 5 * PI / 6, 2 * PI + PI / 6, false);
  x.lineTo(cx + a, cy - a); x.lineTo(cx + a, cy - .866 * n); x.arc(cx + a - .5 * n, cy, n, -PI / 3, PI / 3, true);
  x.lineTo(cx + a, cy + a); x.lineTo(cx + .866 * r, cy + a); x.arc(cx, cy + a + .5 * r, r, -PI / 6, 7 * PI / 6, false);
  x.lineTo(cx - a, cy + a); x.lineTo(cx - a, cy + .866 * n); x.arc(cx - a + .5 * n, cy, n, 2 * PI / 3, -2 * PI / 3, true);
  x.closePath();
}

// ---------- the six winter pictures (local coords 0..PW x 0..PH); v = variant, h = 'alive' amount ----------
function snowman(v, t, h) {
  picBg('#cfe6fa', '#f2f8ff');
  x.fillStyle = '#e3eefa'; x.beginPath(); x.ellipse(60, 196, 120, 40, 0, 0, 7); x.ellipse(270, 200, 110, 34, 0, 0, 7); x.fill();
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(0, 190); for (let i = 0; i <= PW; i += 10) x.lineTo(i, 186 + Math.sin(i * .03) * 4); x.lineTo(PW, PH); x.lineTo(0, PH); x.fill();
  flakes(t, 10, 3);
  const b = h * Math.abs(Math.sin(t * 5)) * 5, wave = h * Math.sin(t * 8) * 14;
  x.save(); x.translate(0, -b);
  st(4, '#6d4f45'); x.beginPath(); x.moveTo(134, 104); x.lineTo(96, 86); x.moveTo(108, 92); x.lineTo(100, 76); x.stroke();
  x.beginPath(); x.moveTo(186, 104); x.lineTo(224, 84 - wave); x.moveTo(212, 91 - wave * .7); x.lineTo(222, 76 - wave * .8); x.stroke();
  circ(160, 156, 40, '#ffffff', INK, 3); circ(160, 106, 30, '#ffffff', INK, 3); circ(160, 58, 24, '#ffffff', INK, 3);
  [96, 114, 146, 164].forEach(by => circ(160, by, 3.4, INK));
  const sc = v.scarf || '#e63946';
  x.fillStyle = sc; rr(136, 78, 48, 11, 5); x.fill(); st(2.5); x.stroke();
  x.fillStyle = sc; rr(166, 82, 12, 52, 4); x.fill(); x.stroke();
  st(2, 'rgba(255,255,255,.8)'); [96, 110, 124].forEach(yy => { x.beginPath(); x.moveTo(168, yy); x.lineTo(176, yy); x.stroke(); });
  x.fillStyle = '#343a40'; rr(138, 32, 44, 7, 3); x.fill(); st(2.5); x.stroke(); rr(146, 10, 28, 24, 4); x.fill(); x.stroke();
  x.fillStyle = '#e63946'; x.fillRect(147, 26, 26, 5);
  eyes(152, 52, 168, 52, 3, t, .4);
  poly([[160, 58], [181, 62], [160, 65]], '#ff922b', 2);
  smile(160, 64, 7 + 2 * h); cheek(146, 64); cheek(174, 64);
  x.restore();
}
function mittenShape(col, t) {   // learn-style mitten, about 64 wide, centre (0,0)
  const body = () => { x.beginPath(); x.moveTo(-22, -22); x.lineTo(-24, 18); x.quadraticCurveTo(-25, 44, 0, 44); x.quadraticCurveTo(24, 44, 23, 20);
    x.lineTo(23, 8); x.quadraticCurveTo(38, 2, 37, -10); x.quadraticCurveTo(35, -20, 24, -12); x.lineTo(23, -22); x.closePath(); };
  body(); x.fillStyle = col; x.fill(); st(2.4); x.stroke();
  x.fillStyle = '#fff'; heartP(-2, 27, 8); x.fill(); x.stroke();
  x.fillStyle = '#fff'; rr(-26, -40, 52, 20, 7); x.fill(); x.stroke();
  st(1.3, 'rgba(42,36,64,.25)'); for (let k = -18; k <= 18; k += 7) { x.beginPath(); x.moveTo(k, -37); x.lineTo(k, -23); x.stroke(); }
  eyes(-8, 0, 6, 0, 2.4, t, 1.1); smile(-1, 5, 3.6, 1.8); cheek(-14, 7, 2.6); cheek(12, 7, 2.6);
}
function mitten(v, t, h) {
  picBg('#fdf0c8', '#fffaf0');
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(0, 198); for (let i = 0; i <= PW; i += 10) x.lineTo(i, 194 + Math.sin(i * .04 + 1) * 3); x.lineTo(PW, PH); x.lineTo(0, PH); x.fill();
  flakes(t, 8, 21);
  st(2.5, '#8d6e63'); x.beginPath(); x.moveTo(-10, 34); x.quadraticCurveTo(160, 62, 330, 34); x.stroke();
  // a little green sock + a small blue star sock on the line (static)
  x.save(); x.translate(52, 44); x.fillStyle = '#2f9e44'; x.beginPath(); x.moveTo(-10, 0); x.lineTo(-10, 34); x.quadraticCurveTo(-10, 46, 2, 46); x.lineTo(14, 46); x.quadraticCurveTo(20, 40, 14, 34); x.lineTo(8, 34); x.lineTo(8, 0); x.closePath(); x.fill(); st(2.2); x.stroke();
  x.fillStyle = '#fff'; x.fillRect(-9, 4, 16, 5); x.restore();
  x.save(); x.translate(282, 42); x.fillStyle = '#4dabf7'; x.beginPath(); x.moveTo(-9, 0); x.lineTo(-9, 30); x.quadraticCurveTo(-9, 40, 1, 40); x.lineTo(12, 40); x.quadraticCurveTo(18, 35, 12, 30); x.lineTo(7, 30); x.lineTo(7, 0); x.closePath(); x.fill(); st(2.2); x.stroke(); x.restore();
  x.fillStyle = '#c68a4f'; [[44, 40], [62, 41], [274, 39], [290, 39]].forEach(([a, b]) => { rr(a - 2, b - 6, 5, 14, 2); x.fill(); });
  // the big mitten swings on its pegs
  const rot = h * Math.sin(t * 3) * .12;
  x.save(); x.translate(150, 50); x.rotate(rot);
  x.save(); x.translate(0, 66); x.scale(1.5, 1.5); mittenShape(v.col || '#e63946', t); x.restore();
  x.fillStyle = '#c68a4f'; [-18, 18].forEach(px => { rr(px - 3, -2, 7, 16, 2); x.fill(); st(1.6); x.stroke(); });
  x.restore();
}
function sled(v, t, h) {
  picBg('#fde0ea', '#fff4f7');
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(0, 116); x.quadraticCurveTo(160, 140, PW, 186); x.lineTo(PW, PH); x.lineTo(0, PH); x.closePath(); x.fill();
  st(2, 'rgba(214,51,108,.25)'); x.beginPath(); x.moveTo(0, 116); x.quadraticCurveTo(160, 140, PW, 186); x.stroke();
  // two little pines on the hill top (far left)
  [[26, 112, .8], [62, 116, .6]].forEach(([px, py, s]) => { poly([[px, py - 46 * s], [px - 18 * s, py], [px + 18 * s, py]], '#5c9e72', 2); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(px, py - 46 * s); x.lineTo(px - 7 * s, py - 28 * s); x.lineTo(px + 7 * s, py - 28 * s); x.fill(); });
  flakes(t, 9, 41);
  const sl = h * Math.sin(t * 2.4) * 12, ang = .25;
  x.save(); x.translate(140 + sl * Math.cos(ang), 152 + sl * Math.sin(ang)); x.rotate(ang);
  if (h > 0) for (let k = 0; k < 4; k++) circ(-96 - k * 9, -4 - hash(k + Math.floor(t * 6)) * 8, 4 + k, `rgba(255,255,255,${(.8 * h).toFixed(2)})`);
  // runners with a curly front
  st(5, '#c92a2a'); x.beginPath(); x.moveTo(-88, -6); x.quadraticCurveTo(-84, 0, -76, 0); x.lineTo(82, 0); x.quadraticCurveTo(106, 0, 110, -18); x.arc(98, -22, 12, .3, -Math.PI * 1.1, true); x.stroke();
  st(4, '#c92a2a'); [-60, -20, 20, 60].forEach(px => { x.beginPath(); x.moveTo(px, 0); x.lineTo(px, -16); x.stroke(); });
  x.fillStyle = '#d9a066'; rr(-90, -38, 176, 24, 9); x.fill(); st(3); x.stroke();
  st(1.5, 'rgba(110,70,40,.45)'); [-46, 0, 46].forEach(px => { x.beginPath(); x.moveTo(px, -36); x.lineTo(px, -16); x.stroke(); });
  x.fillStyle = '#ff6b9a'; heartP(-66, -27, 6); x.fill(); st(1.4); x.stroke();
  eyes(-12, -29, 12, -29, 3, t, 2.2); smile(0, -24, 5 + h * 2, 2); cheek(-22, -23, 3); cheek(22, -23, 3);
  x.restore();
}
function penguin(v, t, h) {
  picBg('#cdeef2', '#effbfc');
  x.fillStyle = '#e6f6fa'; x.fillRect(0, 182, PW, PH - 182); st(1.5, 'rgba(80,150,170,.35)');
  [[30, 196, 70, 204], [230, 194, 290, 200], [120, 208, 150, 214]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); });
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(40, 184, 50, 14, 0, Math.PI, 0); x.ellipse(282, 184, 46, 12, 0, Math.PI, 0); x.fill();
  flakes(t, 9, 61);
  const b = h * Math.abs(Math.sin(t * 5)) * 6, flap = h * Math.sin(t * 10) * .4;
  x.save(); x.translate(0, -b);
  ell(146, 190, 13, 5, '#ff922b', INK, 2.5); ell(174, 190, 13, 5, '#ff922b', INK, 2.5);
  [[118, 124, .3 + flap], [202, 124, -.3 - flap]].forEach(([wx, wy, a]) => { x.save(); x.translate(wx, wy - 26); x.rotate(a); x.fillStyle = '#2b3a55'; x.beginPath(); x.ellipse(0, 26, 11, 34, 0, 0, 7); x.fill(); st(2.5); x.stroke(); x.restore(); });
  ell(160, 122, 44, 64, '#2b3a55', INK, 3);
  ell(160, 136, 30, 46, '#ffffff');
  ell(160, 80, 25, 18, '#ffffff');
  eyes(151, 76, 169, 76, 3.6, t, 2.9);
  poly([[152, 84], [168, 84], [160, 94]], '#ff922b', 2);
  cheek(140, 86); cheek(180, 86);
  const sc = v.scarf || '#e63946';
  x.fillStyle = sc; rr(124, 100, 72, 11, 5); x.fill(); st(2.5); x.stroke();
  x.fillStyle = sc; rr(116, 104, 12, 42, 4); x.fill(); x.stroke();
  st(2, 'rgba(255,255,255,.8)'); [118, 132].forEach(yy => { x.beginPath(); x.moveTo(118, yy); x.lineTo(126, yy); x.stroke(); });
  x.restore();
}
function house(v, t, h) {
  picBg('#d9d2f3', '#f4f0ff');
  for (let i = 0; i < 9; i++) { const sx = 14 + hash(i + 81) * 150, sy = 10 + hash(i + 91) * 50, tw = .5 + .5 * Math.sin(t * 2 + i * 1.9); circ(sx, sy, 1.3 + tw, `rgba(255,248,210,${(.5 + .5 * tw).toFixed(2)})`); }
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(0, 190); for (let i = 0; i <= PW; i += 10) x.lineTo(i, 186 + Math.sin(i * .035 + 2) * 3); x.lineTo(PW, PH); x.lineTo(0, PH); x.fill();
  // little pine on the right
  poly([[284, 110], [258, 186], [310, 186]], '#5c9e72', 2.5); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(284, 110); x.lineTo(275, 136); x.lineTo(293, 136); x.fill();
  // chimney (behind the roof) + smoke puffs
  x.fillStyle = '#c0605a'; rr(192, 56, 26, 46, 3); x.fill(); st(2.5); x.stroke();
  st(1.2, 'rgba(90,30,30,.45)'); [68, 80, 92].forEach(yy => { x.beginPath(); x.moveTo(192, yy); x.lineTo(218, yy); x.stroke(); });
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(205, 56, 16, 5, 0, 0, 7); x.fill(); st(1.5, 'rgba(120,110,160,.6)'); x.stroke();
  for (let k = 0; k < 4; k++) { const ph = (t * .35 + k / 4) % 1, py = 46 - ph * 46, px = 205 + Math.sin(ph * 5 + k) * 6 + ph * 10;
    circ(px, py, (4 + ph * 8) * (1 + .35 * h), `rgba(255,255,255,${(.9 * (1 - ph * .8)).toFixed(3)})`, 'rgba(150,140,190,.35)', 1.2); }
  // walls + roof with snow
  x.fillStyle = '#f4a261'; rr(92, 112, 136, 76, 6); x.fill(); st(3); x.stroke();
  poly([[76, 118], [160, 58], [244, 118]], '#b5544a', 3);
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(80, 114); x.lineTo(160, 60); x.lineTo(240, 114); x.lineTo(232, 116); x.quadraticCurveTo(200, 96, 160, 72); x.quadraticCurveTo(120, 96, 88, 116); x.closePath(); x.fill();
  // windows as eyes (they glow brighter when alive), door, smile
  const glow = .7 + .3 * h * (.5 + .5 * Math.sin(t * 6));
  [[118, 128], [178, 128]].forEach(([wx, wy]) => { x.fillStyle = C.mix('#ffe08a', '#fff6c8', glow - .7); rr(wx, wy, 26, 24, 4); x.fill(); st(2.5); x.stroke(); });
  eyes(131, 141, 191, 141, 4, t, 3.3);
  smile(160, 146, 7 + 2 * h); cheek(110, 160, 4); cheek(210, 160, 4);
  x.fillStyle = '#7a4b3a'; rr(148, 158, 24, 30, 6); x.fill(); st(2.5); x.stroke(); circ(166, 174, 2, '#ffd23f');
}
function bird(v, t, h) {
  picBg('#d6f2dc', '#f2fbf3');
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(0, 198); for (let i = 0; i <= PW; i += 10) x.lineTo(i, 194 + Math.sin(i * .05) * 3); x.lineTo(PW, PH); x.lineTo(0, PH); x.fill();
  flakes(t, 8, 71);
  x.fillStyle = '#7a5640'; x.fillRect(72, 160, 16, 40);
  [[80, 16, 46, 72], [80, 46, 58, 118], [80, 88, 70, 168]].forEach(([px, py, w, by]) => {
    poly([[px, py], [px - w, by], [px + w, by]], '#3f8f5a', 2.5);
    x.fillStyle = '#fff'; x.beginPath(); x.moveTo(px - w + 6, by - 2); x.quadraticCurveTo(px, by - 14, px + w - 6, by - 2); x.lineTo(px + w * .5, by - 8); x.quadraticCurveTo(px, by - 18, px - w * .5, by - 8); x.closePath(); x.fill(); });
  // a long branch to the right with needles + snow
  st(6, '#7a5640'); x.beginPath(); x.moveTo(110, 126); x.quadraticCurveTo(200, 118, 300, 122); x.stroke();
  st(2, '#3f8f5a'); for (let k = 0; k < 12; k++) { const bx = 130 + k * 14, by = 121 - k * .2; x.beginPath(); x.moveTo(bx, by); x.lineTo(bx + 7, by + 9); x.moveTo(bx, by); x.lineTo(bx - 5, by + 9); x.stroke(); }
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(260, 118, 30, 4, 0, Math.PI, 0); x.fill();
  // the round little bird (faces right, long tail to the left)
  const b = h * Math.abs(Math.sin(t * 6)) * 7, flap = h * Math.sin(t * 12) * .5, col = v.col || '#e63946';
  x.save(); x.translate(0, -b);
  poly([[188, 100], [150, 84], [156, 108]], col, 2.5);
  circ(204, 96, 22, col, INK, 3);
  ell(210, 104, 13, 11, '#ffd6a5');
  x.save(); x.translate(196, 98); x.rotate(-.4 - flap); x.fillStyle = C.mix(col.length === 7 ? col : '#e63946', '#000000', .2); x.beginPath(); x.ellipse(0, 0, 12, 7, 0, 0, 7); x.fill(); st(2); x.stroke(); x.restore();
  poly([[225, 92], [238, 96], [225, 100]], '#ffc61a', 2);
  eyes(214, 88, 214, 88, 3, t, 1.7); cheek(220, 98, 3);
  st(2.5, '#ff922b'); x.beginPath(); x.moveTo(198, 117); x.lineTo(198, 123); x.moveTo(208, 117); x.lineTo(208, 123); x.stroke();
  x.restore();
  if (h > 0) for (let k = 0; k < 3; k++) { const ph = (t * .6 + k / 3) % 1, nx = 246 + ph * 40 + k * 6, ny = 80 - ph * 60;
    x.save(); x.globalAlpha = h * (1 - ph); x.fillStyle = ['#e8590c', '#1c7ed6', '#9c36b5'][k]; x.beginPath(); x.ellipse(nx, ny, 5, 4, -.4, 0, 7); x.fill(); x.fillRect(nx + 3, ny - 16, 2.2, 16); x.restore(); }
}
const PICS = { snowman, mitten, sled, penguin, house, bird };
function drawPic(name, v, t, h) { x.save(); x.beginPath(); x.rect(0, 0, PW, PH); x.clip(); PICS[name](v || {}, t, h || 0); x.restore(); }

// ---------- rounds ----------
// hole = centre of the missing piece in picture coords; opts = 3 pieces {pic, v, at}; ans = index of the right piece
const HOLE = { snowman: [160, 72], mitten: [205, 104], sled: [246, 140], penguin: [160, 92], house: [206, 54], bird: [200, 96] };
const P = (pic, v = {}) => ({ pic, v, at: HOLE[pic] });
const RND = [
  { pic: 'snowman', word: 'SNOWMAN', col: '#1c7ed6', say: 'Hello, snowman!', snd: 'laugh', opts: [P('penguin'), P('snowman'), P('snowman', { scarf: '#3a86ff' })], ans: 1 },
  { pic: 'mitten', word: 'MITTEN', col: '#e63946', say: 'A cozy mitten!', snd: 'swish', opts: [P('mitten'), P('mitten', { col: '#3a86ff' }), P('sled')], ans: 0 },
  { pic: 'sled', word: 'SLED', col: '#d6336c', say: 'Whee, a sled!', snd: 'whoosh', opts: [P('house'), P('bird'), P('sled')], ans: 2 },
  { pic: 'penguin', word: 'PENGUIN', col: '#0b7285', say: 'Hello, penguin!', snd: 'squeak', opts: [P('mitten'), P('penguin'), P('penguin', { scarf: '#2f9e44' })], ans: 1 },
  { pic: 'house', word: 'HOUSE', col: '#e8590c', say: 'Puff, puff, smoke!', snd: 'puf', opts: [P('house'), P('bird'), P('sled')], ans: 0 },
  { pic: 'bird', word: 'BIRD', col: '#2f9e44', say: 'Tweet, tweet, bird!', snd: 'tweet', opts: [P('snowman'), P('bird', { col: '#3a86ff' }), P('bird')], ans: 2 },
];
const SEG = 16, PIC_IN = .3, POPO = [1.8, 2.4, 3.0], QT = 3.6, ANS = 8.8, SL0 = 9.5, SNAP = 10.7;

// one jigsaw piece on screen: (cx, cy) = piece centre
function piece(cx, cy, spec, t, o = {}) {
  const a = o.a ?? 1, s = o.s ?? 1; if (a <= 0 || s <= 0) return;
  x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.rotate(o.rot || 0);
  if (o.glow) { piecePath(0, 0); x.strokeStyle = `rgba(255,214,60,${(.75 * o.glow).toFixed(3)})`; x.lineWidth = 18; x.lineJoin = 'round'; x.stroke(); }
  x.save(); x.translate(3, 5); piecePath(0, 0); x.fillStyle = 'rgba(42,36,64,.2)'; x.fill(); x.restore();
  x.save(); piecePath(0, 0); x.clip(); x.translate(-spec.at[0], -spec.at[1]); drawPic(spec.pic, spec.v, t, 0); x.restore();
  piecePath(0, 0); st(3); x.stroke();
  x.save(); x.translate(-1, -1); piecePath(0, 0, .94); x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1.4; x.stroke(); x.restore();
  x.restore();
}
// the hole in the picture (picture coords)
function hole(hx, hy, t) {
  piecePath(hx, hy); const g = x.createLinearGradient(0, hy - 47, 0, hy + 47); g.addColorStop(0, '#8d9cb4'); g.addColorStop(1, '#b8c4d6'); x.fillStyle = g; x.fill();
  x.save(); piecePath(hx, hy); x.clip(); piecePath(hx + 4, hy + 5); x.strokeStyle = 'rgba(40,50,80,.35)'; x.lineWidth = 8; x.stroke(); x.restore();
  x.save(); x.setLineDash([6, 6]); x.lineDashOffset = -t * 8; piecePath(hx, hy); x.strokeStyle = '#ffffff'; x.lineWidth = 2.6; x.stroke(); x.restore();
  x.save(); x.font = C.FONT(40); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = `rgba(255,255,255,${(.65 + .2 * Math.sin(t * 3)).toFixed(3)})`; x.fillText('?', hx, hy + 3); x.restore();
}

// ---------- the snowy day + easel + bench ----------
function pine(px, py, s) {
  x.fillStyle = '#6e8f7a'; x.beginPath(); x.moveTo(px, py - 70 * s); x.lineTo(px - 24 * s, py); x.lineTo(px + 24 * s, py); x.closePath(); x.fill();
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(px, py - 70 * s); x.lineTo(px - 9 * s, py - 44 * s); x.lineTo(px + 9 * s, py - 44 * s); x.closePath(); x.fill();
}
function scene(t) {
  const g = x.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#b9d8f2'); g.addColorStop(.6, '#e4f0fb'); g.addColorStop(1, '#fbeef3');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  circ(250, 96, 58, 'rgba(255,240,200,.35)'); circ(250, 96, 34, '#fff3c9');
  for (let i = 0; i < 4; i++) { const cx = ((hash(i + 11) * 1200 + t * (3 + i * 1.5)) % 1200) - 120, cy = 70 + hash(i + 17) * 120;
    x.fillStyle = 'rgba(255,255,255,.88)'; x.beginPath(); [[0, 0, 18], [22, -9, 24], [46, 0, 18], [68, 4, 12]].forEach(([a, b, r]) => { x.moveTo(cx + a + r, cy + b); x.arc(cx + a, cy + b, r, 0, 7); }); x.fill(); }
  x.fillStyle = '#e9f1fa'; x.beginPath(); x.moveTo(0, 340); for (let a = 0; a <= W; a += 10) x.lineTo(a, 316 + Math.sin(a * .006 + 2) * 20 + Math.sin(a * .019) * 7); x.lineTo(W, 420); x.lineTo(0, 420); x.fill();
  for (let i = 0; i < 16; i++) { const px = 20 + i * 62 + hash(i + 50) * 26; pine(px, 322 + Math.sin(px * .006 + 2) * 20 + Math.sin(px * .019) * 7 + 6, .55 + hash(i + 70) * .35); }
  x.fillStyle = '#f7f9fd'; x.beginPath(); x.moveTo(0, 376); for (let a = 0; a <= W; a += 10) x.lineTo(a, 366 + Math.sin(a * .011 + 1) * 8); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  // tyre tracks in the snow
  x.fillStyle = 'rgba(160,175,205,.25)'; x.fillRect(0, ROAD + 22, W, 6); x.fillRect(0, ROAD + 40, W, 6);
  x.fillStyle = '#ffffff'; x.fillRect(0, 506, W, 34);
}
function easel() {
  const fx = PX0 - 16, fy = PY0 - 16, fw = BW + 32, fh = BH + 32;
  st(3); x.fillStyle = '#a8703f';
  [[fx + 40, fx + 20], [fx + fw - 40, fx + fw - 20]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a - 7, fy + fh - 4); x.lineTo(a + 7, fy + fh - 4); x.lineTo(b + 7, 492); x.lineTo(b - 7, 492); x.closePath(); x.fill(); x.stroke(); });
  x.fillStyle = 'rgba(150,160,200,.3)'; x.beginPath(); x.ellipse(PX0 + BW / 2, 494, 230, 8, 0, 0, 7); x.fill();
  x.fillStyle = '#c68a4f'; rr(fx, fy, fw, fh, 14); x.fill(); st(3.5); x.stroke();
  st(1.4, 'rgba(110,70,40,.35)'); [6, 10].forEach(d => { x.beginPath(); x.moveTo(fx + 20, fy + d); x.lineTo(fx + fw - 20, fy + d); x.stroke(); });
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(fx + 6, fy + 2); x.quadraticCurveTo(fx + fw / 2, fy - 16, fx + fw - 6, fy + 2); x.quadraticCurveTo(fx + fw / 2, fy - 4, fx + 6, fy + 2); x.fill();
}
function blankBoard() {
  x.fillStyle = '#f6e7cc'; x.fillRect(PX0, PY0, BW, BH);
  st(1.5, 'rgba(160,110,60,.22)');
  for (let k = 1; k < 5; k++) { x.beginPath(); x.moveTo(PX0 + k * BW / 5, PY0); x.lineTo(PX0 + k * BW / 5, PY0 + BH); x.stroke(); }
  for (let k = 1; k < 3; k++) { x.beginPath(); x.moveTo(PX0, PY0 + k * BH / 3); x.lineTo(PX0 + BW, PY0 + k * BH / 3); x.stroke(); }
}
function boardFrameInner() { st(3); x.strokeRect(PX0, PY0, BW, BH); }
// tall wooden piece rack on the right with three little ledges
function bench() {
  if (TB) return;
  const top = 58;
  x.fillStyle = '#a8703f'; st(3); [RACK - 38, RACK + 38].forEach(px => { rr(px - 6, 470, 12, 24, 3); x.fill(); x.stroke(); });
  x.fillStyle = 'rgba(150,160,200,.3)'; x.beginPath(); x.ellipse(RACK, 494, 70, 6, 0, 0, 7); x.fill();
  x.fillStyle = '#e2b77f'; rr(RACK - 58, top, 116, 476 - top, 14); x.fill(); x.stroke();
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(RACK - 54, top + 3); x.quadraticCurveTo(RACK, top - 12, RACK + 54, top + 3); x.quadraticCurveTo(RACK, top - 2, RACK - 54, top + 3); x.fill();
  if (!TB) PCY.forEach(py => { x.fillStyle = '#c68a4f'; rr(RACK - 52, py + 60, 104, 9, 4); x.fill(); st(2.5); x.stroke(); });
}
function snowfall(t, n = 30) {
  for (let i = 0; i < n; i++) { const sp = .04 + (i % 4) * .012, k = (hash(i + 400) + t * sp) % 1, sx = hash(i + 430) * W + Math.sin(t * .8 + i) * 12, sy = -10 + k * (H + 20);
    circ(sx, sy, 1.2 + (i % 3) * .7, 'rgba(255,255,255,.8)', 'rgba(140,160,210,.45)', .7); }
}
function truck(t, o = {}) { return T.truck(Object.assign({ t, dist: 0, moving: false, bx: BX, happy: true }, o)); }
function roofSnow(bx, hp = 0) { x.fillStyle = '#ffffff'; x.strokeStyle = 'rgba(29,53,87,.4)'; x.lineWidth = 1.5; const by = ROAD + 20 - hp;
  x.beginPath(); x.moveTo(bx - 68, by - 118); x.quadraticCurveTo(bx - 20, by - 134, bx + 30, by - 124); x.quadraticCurveTo(bx + 80, by - 136, bx + 118, by - 118); x.closePath(); x.fill(); x.stroke(); }

// picture on the board: k = how much the picture is shown (0 = blank board)
function boardPic(R, t, k, h, holeOn) {
  easel(); blankBoard();
  if (k > 0) {
    x.save(); x.globalAlpha = k; x.translate(PX0, PY0); x.scale(BS, BS); drawPic(R.pic, {}, t, h);
    if (holeOn) hole(HOLE[R.pic][0], HOLE[R.pic][1], t);
    x.restore();
  }
  boardFrameInner();
}
function dots(u, t) {
  if (TB) return;
  const kp = clamp((u - QT - 1.5) / .3) * clamp((ANS - .1 - u) / .2), cx = TXT_X, cy = PY0 + BH + 40;
  if (kp > 0) { x.save(); x.globalAlpha = kp; x.fillStyle = 'rgba(255,255,255,.94)'; st(3, '#1d3557'); rr(cx - 62, cy - 20, 124, 40, 20); x.fill(); x.stroke(); x.restore(); }
  for (let k = 0; k < 3; k++) { const a = QT + 1.6 + k * .8; if (u < a || u > ANS - .1) continue;
    const kk = clamp((u - a) / .25), r = 9 * (.6 + .4 * ease(kk)) * (1 + .1 * Math.sin(t * 6 + k));
    ell(cx - 34 + k * 34, cy, r, r, '#1d3557'); }
}
function roundShot(i) {
  const R = RND[i], [hx, hy] = HOLE[R.pic], HX = PX0 + hx * BS, HY = PY0 + hy * BS, from = [RACK, TB ? 330 : PCY[R.ans]];
  return { d: SEG, noFadeIn: true, draw: (u, c) => {
      scene(c.t);
      const out = clamp((SEG - .1 - u) / .6), pk = clamp((u - PIC_IN) / .6) * out;
      const h = u > SNAP ? clamp((u - SNAP) / .4) : 0;
      const hp = u > SNAP && u < SNAP + 1.3 ? Math.abs(Math.sin((u - SNAP) * 6)) * 6 : 0;
      truck(c.t, { mouth: c.talk('toet'), hop: hp }); roofSnow(BX, hp);
      boardPic(R, c.t, pk, h, u < SNAP);
      if (u >= SNAP && u < SNAP + .9) { x.save(); x.globalAlpha = (1 - (u - SNAP) / .9) * out; piecePath(HX, HY, BS); x.strokeStyle = '#ffffff'; x.lineWidth = 7; x.stroke(); x.restore(); }
      bench();
      // the three pieces on the bench
      const rk = clamp((u - ANS - .3) / 1.0);
      R.opts.forEach((p, j) => {
        const k = clamp((u - POPO[j]) / .4), ok = j === R.ans; if (k <= 0) return;
        if (TB && !ok) return;
        const pop = ((.6 + .4 * ease(k)) + Math.sin(k * Math.PI) * .12) * BS;
        if (!ok) { piece(RACK, PCY[j] + Math.sin(c.t * 1.6 + j) * 2, p, c.t, { s: pop, a: clamp(k * 2) * (1 - .75 * rk) * out }); return; }
        if (u >= SNAP) return;
        const glow = u > ANS ? clamp((u - ANS) / .3) * (.6 + .4 * Math.sin(c.t * 5)) : 0;
        if (u < SL0) piece(from[0], from[1] + Math.sin(c.t * 1.6 + j) * 2 - (u > ANS ? 6 * ease(clamp((u - ANS) / .4)) : 0), p, c.t,
          { s: pop * (u > ANS ? 1 + .06 * ease(clamp((u - ANS) / .4)) : 1), a: clamp(k * 2) * out, glow, rot: u > ANS && u < ANS + .6 ? Math.sin(c.t * 14) * .05 : 0 });
        else { const m = ease(clamp((u - SL0) / (SNAP - SL0)));
          piece(lerp(from[0], HX, m), lerp(from[1] - 6, HY, m) - Math.sin(m * Math.PI) * 50, p, c.t, { s: lerp(1.06, 1, m) * BS, glow: glow * (1 - m * .5) }); }
      });
      if (u >= SNAP && u < SNAP + 1.4) C.sparkles(HX, HY, c.t, 10, 80, '#ffd23f');
      snowfall(c.t, 24);
    },
    after: (u, c) => dots(u, c.t),
    big: NOTB([['Find the missing piece!', PIC_IN + .5, QT - .15, TXT_X, TXT_Y, 42, '#e8590c'], ['Which piece fits?', QT, ANS - .15, TXT_X, TXT_Y, 46, '#ff922b'],
               [R.word, SNAP + .2, SEG - .6, TXT_X, TXT_Y, 50, R.col]]),
    says: NOTB([['toet', R.say, SNAP + .8, SEG - 1.3, ...BB, 28]]),
    sfx: [[PIC_IN, 'twinkle:E6', .22, .3], ...POPO.map((a, j) => [a, 'pop', .25, -.1 + j * .2]), [QT, `chime:${NOTES[i]}`, .3, .3],
          ...[0, 1, 2].map(k => [QT + 1.6 + k * .8, 'pztock', .45, .2]), [ANS, `chime:${NOTES[i]}`, .45, .2], [ANS + .05, 'twinkle:A6', .25, .2],
          [SL0, 'pzslide', .35, .3], [SNAP, 'pzclick', .7, .3], [SNAP + .1, 'tada', .3], [SNAP + .3, 'cheer', .18], [SNAP + .6, R.snd, .22, .3]] };
}

St.episode({
  title: ['Find the Missing Piece!', 60], sub: 'Can You Find It?', accent: '#e8590c', cardBg: '#fff6ee',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'puzzle', shift: 0 },
  shots: [
    // 1 – Toet drives up to the big puzzle board in the snow
    { d: 12, draw: (u, c) => {
        const k = ease(clamp((u - 1) / 4.5)), bx = lerp(-320, BX, k);
        scene(c.t); easel(); blankBoard(); boardFrameInner(); bench();
        truck(c.t, { bx, moving: k < 1 && u > 1, dist: k * 420, mouth: c.talk('toet') }); roofSnow(bx);
        snowfall(c.t, 24);
      },
      says: [['toet', 'A puzzle in the snow!', 5.9, 8.5, ...BB, 28], ['toet', "Let's find the pieces!", 8.7, 11.4, ...BB, 28]],
      sfx: [[5.5, 'honk', .35], [8.8, 'twinkle:E6', .25]] },
    ...RND.map((_, i) => roundShot(i)),
    // recap – all six pictures with their words
    { d: 17, noFadeIn: true, draw: (u, c) => {
        scene(c.t); easel(); blankBoard(); boardFrameInner(); bench();
        truck(c.t, { mouth: c.talk('toet'), hop: u > 11.4 && u < 12.8 ? Math.abs(Math.sin(u * 6)) * 6 : 0 }); roofSnow(BX, u > 11.4 && u < 12.8 ? Math.abs(Math.sin(u * 6)) * 6 : 0);
        snowfall(c.t, 20);
      },
      after: (u, c) => {
        const k = win(u, .4, 11.0, .5); if (k <= 0) return;
        x.save(); x.globalAlpha = k; x.fillStyle = 'rgba(255,250,244,.97)'; st(4, '#1d3557'); rr(40, 6, 880, 330, 30); x.fill(); x.stroke(); x.restore();
        C.bigText('All the puzzles!', W / 2, 38, k, 36, '#e8590c');
        RND.forEach((R, i) => { const t0 = 1.2 + i * 1.5, kk = clamp((u - t0) / .4) * k, on = u >= t0 && u < t0 + 1.5; if (kk <= 0) return;
          const cx = 200 + (i % 3) * 280, cy = 110 + Math.floor(i / 3) * 132, s = .36 * (.7 + .3 * ease(kk)) * (on ? 1.06 : 1);
          x.save(); x.globalAlpha = kk; x.translate(cx, cy); x.scale(s, s);
          if (on) { x.fillStyle = 'rgba(255,214,60,.55)'; rr(-PW / 2 - 22, -PH / 2 - 22, PW + 44, PH + 44, 30); x.fill(); }
          x.fillStyle = '#c68a4f'; rr(-PW / 2 - 12, -PH / 2 - 12, PW + 24, PH + 24, 18); x.fill(); st(6); x.stroke();
          x.translate(-PW / 2, -PH / 2); drawPic(R.pic, {}, c.t, on ? 1 : 0); st(5); x.strokeRect(0, 0, PW, PH); x.restore();
          C.bigText(R.word, cx, cy + 62, kk, 26, R.col); });
      },
      says: [['toet', 'You did it!', 11.4, 13.8, ...BB, 28], ['toet', 'Well done!', 14.0, 16.4, ...BB, 28]],
      sfx: [...RND.map((R, i) => [1.2 + i * 1.5, `chime:${NOTES[i]}`, .4, -.5 + i * .2]), [10.2, 'tada', .3], [11.4, 'cheer', .3], [11.6, 'honk', .3]] },
    // goodbye – Toet rolls away before the subscribe pill appears (pill from u = 5.5)
    { d: 12, noFadeIn: true, draw: (u, c) => {
        const k = ease(clamp((u - 2.9) / 2.3)), bx = lerp(BX, 1150, k);
        scene(c.t); easel(); blankBoard(); boardFrameInner(); bench();
        truck(c.t, { bx, moving: u > 2.9 && k < 1, dist: k * 900, mouth: c.talk('toet') }); if (k < 1) roofSnow(bx);
        snowfall(c.t, 24);
      },
      says: [['toet', 'Bye-bye, puzzles!', .6, 2.8, ...BB, 28]],
      sfx: [[2.9, 'honk', .35]] },
  ],
});
