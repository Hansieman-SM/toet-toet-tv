// Calm "Twinkly Christmas Tree" (90-min calm series, December). Periodic with P seconds (seamless loop).
// A cosy pastel living room on a snowy Christmas evening: a big window with falling snow, a crescent moon and a little snowman outside
// who blinks and tips his hat now and then; in the middle a big soft-green Christmas tree with slowly twinkling pastel lights, a garland
// of beads, eight smiling baubles that sway gently and a smiling star on top that glows and turns a little. Around the tree a wooden toy
// train (smiling engine, a teddy bear waving from the wagon, a carriage with a little penguin) circles slowly on its track every 24 s;
// under the tree three presents – now and then the lid of the striped one lifts and a little mouse peeks out. A puppy sits on the rug
// wagging its tail and watching the train, a kitten sleeps curled up in a basket by the softly flickering fireplace with three stockings
// on the mantelpiece. Everything moves slowly; eyes blink; no text.
const C = require('../lib/common');
const { x, W, H, clamp, lerp, hash, mix } = C;
const P = 240, TAU = Math.PI * 2;
const DUR = +(process.env.DUR || P);
const T0 = +(process.env.T0 || 0);
const TB = !!process.env.THUMBBG;
const ph = (t, m = 1, o = 0) => Math.sin(TAU * m * t / P + o);
const frac = v => v - Math.floor(v);
const sstep = k => { k = clamp(k); return k * k * (3 - 2 * k); };
const INKE = '#4a3b52';
const OUTL = 'rgba(70,50,80,.35)';
const edge = (w = 1.4) => { x.strokeStyle = OUTL; x.lineWidth = w; x.stroke(); };
function glow(cx, cy, r, rgb, a) {
  const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
}
// blink period must divide 240 so the loop stays seamless
function eye(cx, cy, r, t, o = 0, every = 6) {
  const blink = ((t + o * 1.37) % every) < .17;
  if (blink) { x.strokeStyle = INKE; x.lineWidth = Math.max(1.2, r * .5); x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, r * .8, .2, Math.PI - .2); x.stroke(); return; }
  C.circ(cx, cy, r, INKE); C.circ(cx + r * .35, cy - r * .38, r * .4, '#ffffff');
}
const sleepEye = (cx, cy, r) => { x.strokeStyle = INKE; x.lineWidth = Math.max(1.3, r * .45); x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy - r * .3, r, .35, Math.PI - .35); x.stroke(); };
const smile = (cx, cy, r, w = 2) => { x.strokeStyle = INKE; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, r, .3, Math.PI - .3); x.stroke(); };
const cheek = (cx, cy, r) => C.circ(cx, cy, r, 'rgba(255,120,150,.4)');
// a pulse that is 0 most of the time and eases to 1 inside [a, a+len] of every 'every' seconds (every divides 240)
const pulse = (t, every, a, len) => { const u = (t % every) - a; return u < 0 || u > len ? 0 : Math.sin(Math.PI * u / len); };

// ---------- room ----------
function wall(t) {
  const g = x.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#7f78b8'); g.addColorStop(1, '#a99bcf');
  x.fillStyle = g; x.fillRect(0, 0, W, H + 200);
  // soft wallpaper: little dots and diamonds
  for (let r = 0; r < 9; r++) for (let c = 0; c < 18; c++) { const px = c * 56 + (r % 2) * 28 + 10, py = r * 46 + 18;
    C.circ(px, py, 1.8, 'rgba(255,240,250,.22)'); }
  // warm glow from the tree and the fireplace
  glow(480, 250, 320, '255,214,170', .22 + .03 * ph(t, 30));
  glow(820, 360, 200, '255,180,120', .2 + .04 * ph(t, 48, 1));
  // skirting board
  x.fillStyle = '#efe2f0'; x.fillRect(0, 392, W, 10);
}
function floor() {
  x.fillStyle = '#d7a985'; x.fillRect(0, 400, W, H + 200);
  x.strokeStyle = 'rgba(140,90,70,.22)'; x.lineWidth = 1.5;
  let y = 400, h = 9; while (y < H + 200) { x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); y += h; h *= 1.18; }
  for (let i = -8; i < 24; i++) { const xa = i * 70, xb = (xa - 480) * 2.4 + 480; x.beginPath(); x.moveTo(xa, 400); x.lineTo(xb, H + 200); x.stroke(); }
  // round rug
  x.fillStyle = '#f6c6d6'; x.beginPath(); x.ellipse(470, 452, 330, 52, 0, 0, 7); x.fill();
  x.strokeStyle = '#fbe2ea'; x.lineWidth = 6; x.beginPath(); x.ellipse(470, 452, 300, 44, 0, 0, 7); x.stroke();
  x.strokeStyle = 'rgba(230,150,180,.6)'; x.lineWidth = 2; x.setLineDash([6, 8]); x.beginPath(); x.ellipse(470, 452, 318, 48, 0, 0, 7); x.stroke(); x.setLineDash([]);
}
// ---------- window with snow, moon and a snowman ----------
function windowView(t) {
  const X0 = 46, Y0 = 70, WW = 190, WH = 214;
  x.save(); C.rr(X0, Y0, WW, WH, 14); x.clip();
  const g = x.createLinearGradient(0, Y0, 0, Y0 + WH); g.addColorStop(0, '#2f3570'); g.addColorStop(1, '#6a6fae'); x.fillStyle = g; x.fillRect(X0, Y0, WW, WH);
  for (let i = 0; i < 14; i++) { const sx = X0 + hash(i + 300) * WW, sy = Y0 + hash(i + 330) * 110; C.circ(sx, sy, 1 + hash(i) * .8, `rgba(255,250,220,${(.4 + .4 * (.5 + .5 * ph(t, 20 + i * 4, i))).toFixed(3)})`); }
  // crescent moon with a sleepy face
  const mx = X0 + 146, my = Y0 + 46; glow(mx, my, 40, '255,245,200', .35);
  C.circ(mx, my, 20, '#fff4c8'); C.circ(mx + 9, my - 6, 17, '#3a3f7a');
  sleepEye(mx - 9, my - 1, 2.6); smile(mx - 9, my + 6, 3, 1.4);
  // snowy hills + a pine
  x.fillStyle = '#e8ecfa'; x.beginPath(); x.moveTo(X0, Y0 + 168); x.quadraticCurveTo(X0 + 70, Y0 + 140, X0 + WW, Y0 + 160); x.lineTo(X0 + WW, Y0 + WH); x.lineTo(X0, Y0 + WH); x.fill();
  x.fillStyle = '#6f8f86'; x.beginPath(); x.moveTo(X0 + 34, Y0 + 104); x.lineTo(X0 + 54, Y0 + 152); x.lineTo(X0 + 14, Y0 + 152); x.fill();
  x.fillStyle = '#f5f7ff'; x.beginPath(); x.moveTo(X0 + 34, Y0 + 104); x.lineTo(X0 + 42, Y0 + 124); x.lineTo(X0 + 26, Y0 + 124); x.fill();
  // snowman (blinks, tips his hat every 40 s)
  const sx = X0 + 120, sy = Y0 + 196, tip = pulse(t, 40, 20, 3);
  C.circ(sx, sy - 16, 22, '#ffffff'); C.circ(sx, sy - 48, 15, '#ffffff');
  C.circ(sx, sy - 22, 2.2, '#6a6fae'); C.circ(sx, sy - 12, 2.2, '#6a6fae');
  x.fillStyle = '#ff9fb3'; x.fillRect(sx - 14, sy - 37, 28, 6); x.fillRect(sx + 4, sy - 37, 6, 16);
  eye(sx - 5, sy - 52, 2, t, 4, 8); eye(sx + 5, sy - 52, 2, t, 4.02, 8);
  x.fillStyle = '#ffaa55'; x.beginPath(); x.moveTo(sx, sy - 47); x.lineTo(sx + 11, sy - 45); x.lineTo(sx, sy - 43); x.fill(); smile(sx, sy - 43, 3.6, 1.4);
  x.save(); x.translate(sx - 2, sy - 60); x.rotate(-.5 * tip); x.translate(0, -8 * tip);
  x.fillStyle = '#5c5f99'; x.fillRect(-13, 0, 26, 4); x.fillRect(-8, -14, 16, 14); x.fillStyle = '#ff9fb3'; x.fillRect(-8, -4, 16, 3); x.restore();
  // falling snow
  for (let i = 0; i < 34; i++) { const k = frac(hash(i + 50) + t * (6 + i % 4) / P), px = X0 + frac(hash(i + 90) + .05 * ph(t, 8, i)) * WW, py = Y0 - 6 + k * (WH + 12);
    C.circ(px, py, 1.3 + (i % 3) * .5, 'rgba(255,255,255,.9)'); }
  x.restore();
  // frame + cross bars + sill
  x.strokeStyle = '#fff6f2'; x.lineWidth = 9; C.rr(X0, Y0, WW, WH, 14); x.stroke();
  x.lineWidth = 6; x.beginPath(); x.moveTo(X0 + WW / 2, Y0); x.lineTo(X0 + WW / 2, Y0 + WH); x.moveTo(X0, Y0 + WH * .45); x.lineTo(X0 + WW, Y0 + WH * .45); x.stroke();
  x.fillStyle = '#fff6f2'; C.rr(X0 - 14, Y0 + WH + 2, WW + 28, 12, 4); x.fill();
  // little pine wreath with a bow at the top of the window
  for (let k = 0; k < 14; k++) { const a = k / 14 * TAU; C.circ(X0 + WW / 2 + Math.cos(a) * 15, Y0 - 2 + Math.sin(a) * 15, 6, k % 2 ? '#7fae8c' : '#6a9c7a'); }
  x.fillStyle = '#ff8fa8'; x.beginPath(); x.moveTo(X0 + WW / 2, Y0 + 12); x.lineTo(X0 + WW / 2 - 11, Y0 + 6); x.lineTo(X0 + WW / 2 - 11, Y0 + 18); x.closePath(); x.moveTo(X0 + WW / 2, Y0 + 12); x.lineTo(X0 + WW / 2 + 11, Y0 + 6); x.lineTo(X0 + WW / 2 + 11, Y0 + 18); x.closePath(); x.fill();
  // curtains sway a little
  [[X0 - 26, 1], [X0 + WW + 26, -1]].forEach(([cx, sd], i) => {
    const sw = 3 * ph(t, 4, i);
    x.fillStyle = '#f3b7c9'; x.beginPath(); x.moveTo(cx - 18, 54); x.lineTo(cx + 18, 54);
    x.quadraticCurveTo(cx + 14 + sw, 200, cx + 22 * sd * -.2 + 18 + sw, 330); x.lineTo(cx - 18 + sw, 330); x.quadraticCurveTo(cx - 14 + sw, 200, cx - 18, 54); x.fill();
    x.strokeStyle = 'rgba(220,130,160,.5)'; x.lineWidth = 1.5; for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(cx + k * 8, 58); x.quadraticCurveTo(cx + k * 8 + sw, 200, cx + k * 9 + sw, 326); x.stroke(); }
  });
  x.fillStyle = '#e7d3c0'; C.rr(X0 - 50, 48, WW + 100, 8, 4); x.fill();
}
// ---------- fireplace with stockings ----------
function fireplace(t) {
  const X0 = 724, X1 = 924, TOP = 238, BOT = 404;
  x.fillStyle = 'rgba(80,50,70,.16)'; x.fillRect(X0 + 4, TOP + 6, X1 - X0, BOT - TOP);
  x.fillStyle = '#efc9b6'; x.fillRect(X0, TOP, X1 - X0, BOT - TOP);
  x.strokeStyle = 'rgba(200,140,130,.45)'; x.lineWidth = 1.4;
  for (let r = 0; r < 8; r++) { const by = TOP + 20 + r * 20; x.beginPath(); x.moveTo(X0, by); x.lineTo(X1, by); x.stroke();
    for (let c = 0; c < 6; c++) { const bx = X0 + c * 40 + (r % 2) * 20; if (bx >= X1 - 2) continue; x.beginPath(); x.moveTo(bx, by - 20); x.lineTo(bx, by); x.stroke(); } }
  // opening
  const ox = (X0 + X1) / 2, oy = BOT;
  x.fillStyle = '#4e3a55'; x.beginPath(); x.moveTo(ox - 60, oy); x.lineTo(ox - 60, oy - 70); x.arc(ox, oy - 70, 60, Math.PI, 0); x.lineTo(ox + 60, oy); x.closePath(); x.fill();
  glow(ox, oy - 30, 90, '255,170,90', .35 + .06 * ph(t, 97));
  // logs + soft flames
  x.fillStyle = '#a0704f'; C.rr(ox - 44, oy - 16, 88, 12, 6); x.fill(); C.rr(ox - 36, oy - 26, 72, 11, 6); x.fill();
  [['#ff9e5e', 1, 0], ['#ffc46b', .72, 1.3], ['#fff0a8', .42, 2.1]].forEach(([col, s, o]) => {
    x.fillStyle = col; x.beginPath();
    for (let k = 0; k <= 4; k++) { const fx = ox - 36 * s + k * 18 * s, fh = (50 + 10 * ph(t, 113 + k * 7, o + k) + 6 * ph(t, 61 + k * 3, k)) * s;
      if (k === 0) x.moveTo(fx, oy - 24); x.quadraticCurveTo(fx + 9 * s, oy - 24 - fh, fx + 18 * s, oy - 24); }
    x.closePath(); x.fill(); });
  // mantelpiece
  x.fillStyle = '#fff3ea'; C.rr(X0 - 14, TOP - 14, X1 - X0 + 28, 16, 5); x.fill(); edge(1.2);
  // garland on the mantel
  for (let k = 0; k < 18; k++) C.circ(X0 - 6 + k * 12, TOP - 16 + Math.sin(k * 1.3) * 2, 6, k % 2 ? '#7fae8c' : '#6a9c7a');
  [0, 6, 12, 17].forEach(k => C.circ(X0 - 6 + k * 12, TOP - 18, 3.2, '#ff8fa8'));
  // stockings with faces (sway slowly)
  [[X0 + 36, '#ff9fb3', '#ffffff'], [X0 + 100, '#9fd8c4', '#ffffff'], [X0 + 164, '#b9b2f0', '#ffffff']].forEach(([sx, col, cuff], i) => {
    x.save(); x.translate(sx, TOP - 2); x.rotate(.05 * ph(t, 6, i * 2));
    x.fillStyle = col; x.beginPath(); x.moveTo(-13, 10); x.lineTo(-13, 44); x.quadraticCurveTo(-13, 60, 4, 60); x.lineTo(16, 60); x.quadraticCurveTo(26, 60, 26, 52); x.quadraticCurveTo(26, 44, 13, 42); x.lineTo(13, 10); x.closePath(); x.fill(); edge(1.2);
    x.fillStyle = cuff; C.rr(-16, 2, 32, 12, 5); x.fill(); edge(1);
    x.fillStyle = 'rgba(255,255,255,.55)'; [24, 36].forEach(yy => x.fillRect(-13, yy, 26, 4));
    eye(-5, 30, 2.2, t, 10 + i, 8); eye(5, 30, 2.2, t, 10.02 + i, 8); smile(0, 35, 3, 1.3);
    x.restore(); });
}
// ---------- the tree ----------
const TX = 480, TBASE = 404;
const TIERS = [[100, 196, 64], [160, 290, 102], [240, 384, 146]];   // [top y, bottom y, half width]
function tierPath(top, bot, hw) {
  x.beginPath(); x.moveTo(TX, top);
  x.quadraticCurveTo(TX + hw * .5, top + (bot - top) * .5, TX + hw, bot - 8);
  for (let k = 0; k <= 6; k++) { const px = TX + hw - k * (hw * 2 / 6); x.quadraticCurveTo(px - hw / 6, bot + 10, px - hw / 3, bot - 6); if (k === 5) break; }
  x.quadraticCurveTo(TX - hw * .5, top + (bot - top) * .5, TX, top); x.closePath();
}
function tree(t) {
  // trunk + pot
  x.fillStyle = '#a0704f'; x.fillRect(TX - 14, 370, 28, 30);
  x.fillStyle = '#f19aa8'; x.beginPath(); x.moveTo(TX - 38, 384); x.lineTo(TX + 38, 384); x.lineTo(TX + 30, TBASE + 8); x.lineTo(TX - 30, TBASE + 8); x.closePath(); x.fill(); edge(1.2);
  x.fillStyle = '#f7b8c3'; C.rr(TX - 42, 380, 84, 10, 4); x.fill();
  const sway = .006 * ph(t, 5);
  x.save(); x.translate(TX, TBASE); x.rotate(sway); x.translate(-TX, -TBASE);
  TIERS.slice().reverse().forEach(([top, bot, hw], i) => {
    tierPath(top, bot, hw); x.fillStyle = ['#6fb294', '#7cbf9f', '#8ccaa9'][i]; x.fill(); edge(1.6);
    // soft snow-like highlights on the left of each tier
    x.save(); tierPath(top, bot, hw); x.clip(); x.fillStyle = 'rgba(255,255,255,.12)'; x.beginPath(); x.ellipse(TX - hw * .45, (top + bot) / 2 + 10, hw * .35, (bot - top) * .45, -.3, 0, 7); x.fill(); x.restore();
  });
  // bead garlands (swoops)
  [[168, 52, 186], [252, 86, 276], [340, 124, 366]].forEach(([y0, hw, y1], gi) => {
    for (let k = 0; k <= 18; k++) { const f = k / 18, px = TX - hw + f * hw * 2, py = lerp(y0, y1, f) + Math.sin(f * Math.PI) * 14;
      C.circ(px, py, 2.4, gi % 2 ? '#fff1b8' : '#ffffff'); } });
  // twinkling lights
  for (let i = 0; i < 26; i++) {
    const tier = TIERS[i % 3], f = hash(i + 400), v = hash(i + 430);
    const py = lerp(tier[0] + 30, tier[1] - 12, v), hw = (py - tier[0]) / (tier[1] - tier[0]) * tier[2] * .85, px = TX + (f * 2 - 1) * hw;
    const col = ['255,170,190', '255,230,140', '160,220,255', '180,240,190', '220,190,255'][i % 5];
    const b = .45 + .55 * (.5 + .5 * ph(t, 24 + (i % 6) * 8, i * 1.7));
    glow(px, py, 12, col, .55 * b); C.circ(px, py, 3.2, `rgba(${col},${(.6 + .4 * b).toFixed(3)})`); C.circ(px - .8, py - 1, 1.1, 'rgba(255,255,255,.9)');
  }
  // smiling baubles
  BAUBLES.forEach(([bx, by, r, col], i) => {
    const a = .12 * ph(t, 8 + (i % 3) * 4, i * 1.9), hx = bx, hy = by - r - 8;
    x.strokeStyle = 'rgba(255,240,200,.8)'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(hx, hy); x.lineTo(hx + Math.sin(a) * 8, hy + Math.cos(a) * 8); x.stroke();
    const cx = hx + Math.sin(a) * (8 + r), cy = hy + Math.cos(a) * (8 + r);
    x.fillStyle = '#f4e3a6'; C.rr(cx - 3.5, cy - r - 4, 7, 5, 1.5); x.fill();
    C.circ(cx, cy, r, col); C.circ(cx - r * .38, cy - r * .4, r * .25, 'rgba(255,255,255,.55)');
    x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 1.4; x.beginPath(); x.arc(cx, cy, r * .72, .4, Math.PI - .4); x.stroke();
    eye(cx - r * .32, cy - r * .05, r * .14, t, i * 2.1, 6); eye(cx + r * .32, cy - r * .05, r * .14, t, i * 2.1 + .02, 6);
    smile(cx, cy + r * .18, r * .2, 1.3); cheek(cx - r * .55, cy + r * .2, r * .13); cheek(cx + r * .55, cy + r * .2, r * .13);
  });
  // star on top (glows + turns gently)
  const sx = TX, sy = 82, sr = 26, rot = .12 * ph(t, 4), sg = .5 + .5 * ph(t, 16);
  glow(sx, sy, 70, '255,236,150', .35 + .25 * sg);
  x.save(); x.translate(sx, sy); x.rotate(rot);
  x.fillStyle = '#ffd96a'; x.beginPath(); for (let k = 0; k < 10; k++) { const an = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? sr * .5 : sr; x.lineTo(Math.cos(an) * r, Math.sin(an) * r); } x.closePath(); x.fill();
  x.strokeStyle = '#f0b93a'; x.lineWidth = 2; x.lineJoin = 'round'; x.stroke();
  eye(-6, -1, 2.6, t, 1, 6); eye(6, -1, 2.6, t, 1.02, 6); smile(0, 4, 3.6, 1.6); cheek(-11, 5, 3); cheek(11, 5, 3);
  x.restore();
  x.restore();
}
const BAUBLES = [[456, 160, 9, '#ff9fb3'], [506, 178, 9, '#a9d8ff'],
                 [420, 238, 11, '#ffd36b'], [470, 262, 11, '#c6b6ff'], [538, 246, 11, '#ff9fb3'],
                 [392, 330, 12, '#9fe0bf'], [470, 352, 12, '#ffb38a'], [560, 330, 12, '#a9d8ff']];
// ---------- presents (one with a peeking mouse) ----------
function presents(t, part) {
  if (part === 0) {
    gift(392, 412, 52, 40, '#b9b2f0', '#fff4c8', t, 0);
    gift(580, 410, 44, 34, '#9fd8c4', '#ff9fb3', t, 0);
  } else {
    gift(546, 432, 58, 44, '#ffb3c6', '#ffffff', t, 1);   // striped one in front with the mouse
  }
}
function gift(cx, by, w, h, col, rib, t, mouse) {
  x.fillStyle = 'rgba(90,50,70,.18)'; x.beginPath(); x.ellipse(cx, by + 2, w * .62, 6, 0, 0, 7); x.fill();
  x.fillStyle = col; x.fillRect(cx - w / 2, by - h, w, h);
  if (mouse) { x.save(); x.beginPath(); x.rect(cx - w / 2, by - h, w, h); x.clip(); x.fillStyle = 'rgba(255,255,255,.45)';
    for (let k = -4; k < 8; k++) { x.beginPath(); x.moveTo(cx - w / 2 + k * 14, by); x.lineTo(cx - w / 2 + k * 14 + 7, by); x.lineTo(cx - w / 2 + k * 14 + 7 + h, by - h); x.lineTo(cx - w / 2 + k * 14 + h, by - h); x.fill(); } x.restore(); }
  x.fillStyle = rib; x.fillRect(cx - 4, by - h, 8, h);
  // lid (lifts with the mouse)
  const lift = mouse ? pulse(t, 60, 30, 9) : 0, peek = mouse ? sstep(clamp(lift * 1.6 - .2)) : 0;
  if (mouse && peek > 0) {   // mouse peeks out between box and lid
    const my = by - h - 10 * peek;
    x.save(); x.beginPath(); x.rect(cx - w / 2, by - h - 40, w, 40); x.clip();
    C.circ(cx - 9, my - 8, 6, '#c9bcc9'); C.circ(cx + 9, my - 8, 6, '#c9bcc9'); C.circ(cx - 9, my - 8, 3.4, '#ffc2d4'); C.circ(cx + 9, my - 8, 3.4, '#ffc2d4');
    x.fillStyle = '#d9cdd9'; x.beginPath(); x.ellipse(cx, my + 2, 12, 10, 0, 0, 7); x.fill();
    eye(cx - 4.5, my, 1.9, t, 6, 6); eye(cx + 4.5, my, 1.9, t, 6.02, 6); C.circ(cx, my + 4, 1.8, '#ff8fa8'); smile(cx, my + 5, 2.4, 1.1);
    x.restore();
  }
  x.save(); x.translate(cx - w / 2 - 3, by - h); x.rotate(-.35 * peek); x.translate(0, -16 * peek);
  x.fillStyle = mix(col, '#ffffff', .25); x.fillRect(0, -8, w + 6, 10); x.fillStyle = rib; x.fillRect(w / 2 - 1, -8, 8, 10);
  x.fillStyle = rib; x.beginPath(); x.ellipse(w / 2 - 6, -12, 8, 5, -.5, 0, 7); x.ellipse(w / 2 + 12, -12, 8, 5, .5, 0, 7); x.fill(); C.circ(w / 2 + 3, -10, 3.5, rib);
  x.restore();
}
// ---------- toy train around the tree ----------
const TRK = { cx: 470, cy: 438, rx: 236, ry: 30 }, LAP = 24;
function track() {
  x.strokeStyle = '#b78562'; x.lineWidth = 3;
  [-7, 7].forEach(o => { x.beginPath(); x.ellipse(TRK.cx, TRK.cy, TRK.rx + o, TRK.ry + o * .15, 0, 0, 7); x.stroke(); });
  x.strokeStyle = 'rgba(150,100,70,.55)'; x.lineWidth = 3;
  for (let k = 0; k < 48; k++) { const a = k / 48 * TAU, c = Math.cos(a), s = Math.sin(a);
    x.beginPath(); x.moveTo(TRK.cx + c * (TRK.rx - 9), TRK.cy + s * (TRK.ry - 2)); x.lineTo(TRK.cx + c * (TRK.rx + 9), TRK.cy + s * (TRK.ry + 2)); x.stroke(); }
}
function cars(t) {
  const base = TAU * t / LAP;   // counter-clockwise when seen from above: front moves right
  return [0, 1, 2].map(k => { const a = base - k * .3; return { k, a, x: TRK.cx + Math.cos(a) * TRK.rx, y: TRK.cy + Math.sin(a) * TRK.ry, dir: -Math.sin(a) }; });
}
function car(c, t) {
  const s = .78 + .22 * (Math.sin(c.a) + 1) / 2, flip = c.dir < 0 ? -1 : 1;   // a bit smaller at the back
  x.save(); x.translate(c.x, c.y); x.scale(s * flip, s);
  x.fillStyle = 'rgba(90,50,70,.2)'; x.beginPath(); x.ellipse(0, 2, 26, 4, 0, 0, 7); x.fill();
  const wheel = (wx) => { C.circ(wx, -6, 6.5, '#6c5a7a'); C.circ(wx, -6, 2.4, '#f2d98a'); };
  if (c.k === 0) {   // engine
    x.fillStyle = '#ff8fa8'; C.rr(-22, -30, 30, 22, 4); x.fill(); edge(1);
    x.fillStyle = '#a9d8ff'; C.rr(-22, -48, 18, 20, 3); x.fill(); edge(1); x.fillStyle = '#fff6d8'; C.rr(-18, -44, 10, 8, 2); x.fill();
    x.fillStyle = '#7f78b8'; C.rr(-24, -52, 22, 6, 2); x.fill();
    x.fillStyle = '#ffd36b'; C.rr(6, -28, 18, 20, 9); x.fill(); edge(1);
    x.fillStyle = '#7f78b8'; x.fillRect(10, -38, 7, 10);
    for (let p = 0; p < 3; p++) { const k = frac(t / 2 + p / 3); C.circ(14 - k * 16, -42 - k * 22, 3 + k * 5, `rgba(255,255,255,${(.6 * (1 - k)).toFixed(3)})`); }
    // face on the front
    eye(12, -21, 1.8, t, 9, 6); eye(19, -21, 1.8, t, 9.02, 6); smile(15.5, -16, 2.4, 1.1);
    wheel(-14); wheel(2); wheel(16);
  } else if (c.k === 1) {   // wagon with a waving teddy
    x.fillStyle = '#9fd8c4'; C.rr(-20, -26, 40, 18, 4); x.fill(); edge(1);
    const wv = Math.sin(TAU * t / 2) * .5;
    x.fillStyle = '#d9a37a'; C.circ(-2, -34, 9, '#d9a37a'); C.circ(-9, -41, 3.6, '#d9a37a'); C.circ(5, -41, 3.6, '#d9a37a'); C.circ(-2, -31, 4, '#f2cfa8');
    eye(-5.5, -36, 1.4, t, 11, 8); eye(1.5, -36, 1.4, t, 11.02, 8); C.circ(-2, -31.5, 1.3, INKE);
    x.strokeStyle = '#d9a37a'; x.lineWidth = 4; x.lineCap = 'round'; x.beginPath(); x.moveTo(5, -30); x.lineTo(5 + Math.cos(-1.2 + wv) * 10, -30 + Math.sin(-1.2 + wv) * 10); x.stroke();
    wheel(-11); wheel(11);
  } else {   // carriage with a little penguin
    x.fillStyle = '#c6b6ff'; C.rr(-20, -30, 40, 22, 4); x.fill(); edge(1);
    x.fillStyle = '#4e4a6e'; x.beginPath(); x.ellipse(0, -36, 8, 10, 0, 0, 7); x.fill(); x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(0, -34, 5.4, 7, 0, 0, 7); x.fill();
    eye(-2.4, -39, 1.2, t, 12, 6); eye(2.4, -39, 1.2, t, 12.02, 6); x.fillStyle = '#ffaa55'; x.beginPath(); x.moveTo(-2, -36); x.lineTo(2, -36); x.lineTo(0, -33.5); x.fill();
    x.fillStyle = '#ff9fb3'; x.fillRect(-6, -30, 12, 3);
    wheel(-11); wheel(11);
  }
  x.restore();
}
// ---------- puppy on the rug ----------
function puppy(t) {
  const cx = 168, cy = 470;
  x.fillStyle = 'rgba(90,50,70,.18)'; x.beginPath(); x.ellipse(cx, cy + 2, 40, 7, 0, 0, 7); x.fill();
  const wag = Math.sin(TAU * t / 1.5) * .5;
  x.save(); x.translate(cx - 28, cy - 14); x.rotate(-1.1 + wag); x.fillStyle = '#f2d2a9'; C.rr(-3, -20, 7, 22, 3.5); x.fill(); x.restore();
  x.fillStyle = '#f7ddb8'; x.beginPath(); x.ellipse(cx - 6, cy - 18, 30, 20, 0, 0, 7); x.fill();
  x.fillStyle = '#f2d2a9'; C.rr(cx + 2, cy - 14, 11, 16, 5); x.fill(); C.rr(cx + 16, cy - 14, 11, 16, 5); x.fill();
  // head looks towards the train (slowly follows its x position)
  const tr = cars(t)[0], look = clamp((tr.x - 300) / 400, -1, 1) * 4;
  const hx = cx + 22 + look, hy = cy - 46;
  x.fillStyle = '#b98f6a'; x.beginPath(); x.ellipse(hx - 17, hy + 2, 7, 14, .3, 0, 7); x.ellipse(hx + 17, hy + 2, 7, 14, -.3, 0, 7); x.fill();
  C.circ(hx, hy, 19, '#f7ddb8');
  C.circ(hx + 8, hy - 6, 6, 'rgba(185,143,106,.6)');
  eye(hx - 7, hy - 3, 2.8, t, 3, 6); eye(hx + 7, hy - 3, 2.8, t, 3.02, 6);
  x.fillStyle = '#fff3e3'; x.beginPath(); x.ellipse(hx, hy + 7, 9, 6, 0, 0, 7); x.fill(); C.circ(hx, hy + 4, 2.8, INKE); smile(hx, hy + 8, 3, 1.3);
  cheek(hx - 12, hy + 6, 3.2); cheek(hx + 12, hy + 6, 3.2);
  x.fillStyle = '#ff9fb3'; C.rr(hx - 13, hy + 14, 26, 5, 2.5); x.fill(); C.circ(hx, hy + 21, 3, '#ffd36b');
}
// ---------- kitten asleep in a basket ----------
function kitten(t) {
  const cx = 812, cy = 470, br = 1 + .03 * ph(t, 60);
  x.fillStyle = 'rgba(90,50,70,.18)'; x.beginPath(); x.ellipse(cx, cy + 3, 58, 8, 0, 0, 7); x.fill();
  x.fillStyle = '#d4a77c'; x.beginPath(); x.ellipse(cx, cy - 18, 56, 14, 0, 0, 7); x.fill();
  x.fillStyle = '#b3d9f2'; x.beginPath(); x.ellipse(cx, cy - 20, 46, 9, 0, 0, 7); x.fill();
  x.save(); x.translate(cx, cy - 24); x.scale(br, br);
  x.fillStyle = '#c9c3d6'; x.beginPath(); x.ellipse(0, 0, 34, 14, 0, 0, 7); x.fill();
  x.strokeStyle = '#c9c3d6'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(28, 2); x.quadraticCurveTo(40, -6, 26, -12); x.stroke();
  const ear = pulse(t, 30, 12, .6) * .25;
  x.fillStyle = '#c9c3d6'; x.beginPath(); x.moveTo(-34, -10); x.lineTo(-30, -26 - ear * 20); x.lineTo(-22, -14); x.moveTo(-20, -12); x.lineTo(-12, -25); x.lineTo(-8, -10); x.fill();
  C.circ(-20, -6, 14, '#d6d0e2');
  sleepEye(-26, -7, 2.6); sleepEye(-14, -7, 2.6); C.circ(-20, -2, 1.6, '#ff8fa8'); cheek(-30, -1, 2.8); cheek(-10, -1, 2.8);
  x.restore();
  x.fillStyle = '#c99368'; x.beginPath(); x.moveTo(cx - 56, cy - 18); x.quadraticCurveTo(cx - 50, cy + 4, cx - 30, cy + 2); x.lineTo(cx + 30, cy + 2); x.quadraticCurveTo(cx + 50, cy + 4, cx + 56, cy - 18); x.quadraticCurveTo(cx, cy - 6, cx - 56, cy - 18); x.fill();
  x.strokeStyle = 'rgba(140,90,60,.45)'; x.lineWidth = 1.5; for (let k = -4; k <= 4; k++) { x.beginPath(); x.moveTo(cx + k * 12, cy - 10); x.lineTo(cx + k * 11, cy + 1); x.stroke(); }
  // little z's
  for (let i = 0; i < 3; i++) { const k = frac(t / 4 + i / 3); x.globalAlpha = Math.sin(k * Math.PI) * .7; x.fillStyle = '#ffffff'; x.font = C.FONT(10 + k * 6); x.fillText('z', cx - 40 - k * 10, cy - 46 - k * 30); }
  x.globalAlpha = 1;
}
function specks(t) {
  for (let i = 0; i < 14; i++) { const k = frac(hash(i + 700) + t * (2 + i % 3) / P), sx = 260 + hash(i + 740) * 440 + 20 * ph(t, 3, i), sy = 380 - k * 320;
    x.globalAlpha = Math.sin(k * Math.PI) * .5; C.circ(sx, sy, 1.6 + (i % 2), '#fff6d8'); }
  x.globalAlpha = 1;
}

function draw(t0) {
  const lt = t0, t = TB ? +(process.env.STILL || 0) % P : (t0 + T0) % P;
  // SUBSCRIBE outro: the pill + badge fade in at DUR-6.5 s (top ≈ y 432). From DUR-9.5 s the scene eases up by 96 px.
  const lift = process.env.SUBSCRIBE ? 96 * sstep((lt - (DUR - 9.5)) / 3) : 0;
  x.save(); if (lift) x.translate(0, -lift);
  if (TB) { x.fillStyle = '#7f78b8'; x.fillRect(0, 0, W, 100); x.translate(0, 92); }   // thumbnail: move the scene down so the title does not cover the star
  wall(t); floor(); windowView(t); fireplace(t);
  track();
  const cs = cars(t);
  cs.filter(c => Math.sin(c.a) < 0).sort((a, b) => a.y - b.y).forEach(c => car(c, t));
  presents(t, 0);
  tree(t);
  cs.filter(c => Math.sin(c.a) >= 0).sort((a, b) => a.y - b.y).forEach(c => car(c, t));
  presents(t, 1);
  puppy(t); kitten(t); specks(t);
  x.restore();
  const fin = process.env.FADE || process.env.FADEIN, fout = process.env.FADE || process.env.FADEOUT;
  const f = Math.max(fin ? clamp(1 - lt / 3) : 0, fout ? clamp((lt - (DUR - 6)) / 6) : 0);
  if (f > 0) { x.fillStyle = `rgba(0,0,0,${f})`; x.fillRect(0, 0, W, H); }
}
if (require.main === module) C.run(draw, DUR, {});
