// Calm "Snowy Mountain Morning" (90-min calm series). Periodic with P seconds (seamless loop).
// A soft pastel winter morning in the mountains: peach-to-blue sky with a big sleepy smiling sun whose rays turn slowly (it opens
// its eyes now and then), drifting clouds, three big snowy peaks and a lilac ridge with snowy pines. Across the sky runs a gondola
// cable: two little round cable cars (mint and coral) glide up and down, with waving passengers (a goat kid + a red panda, a
// marmot + a raccoon). On the right a wooden chalet with a snowy roof, heart shutters, soft chimney steam and a window where a
// little red panda sips cocoa and waves. In front: a frozen lake where two bunnies in scarves skate slow figure-eights, a marmot
// pops out of its snowy burrow and whistles a little note, and a mountain goat kid hops from rock to rock. Twice per loop Little
// Truck Toet (electric, no exhaust) drives slowly along the snowy road, stops to say hello (a little heart floats up) and drives on.
// Gentle snowfall. Every motion is periodic in P. Own characters; no text.
const C = require('../lib/common');
const T = require('../lib/toet');
const { x, W, H, clamp, lerp, hash } = C;
const P = 240, TAU = Math.PI * 2;
const DUR = +(process.env.DUR || P);
const T0 = +(process.env.T0 || 0);
const TB = !!process.env.THUMBBG;
const ph = (t, m = 1, o = 0) => Math.sin(TAU * m * t / P + o);
const frac = v => v - Math.floor(v);
const sstep = k => { k = clamp(k); return k * k * (3 - 2 * k); };
const INKE = '#3a3450';
const OUTL = 'rgba(60,50,90,.45)';
const edge = (w = 1.4, col = OUTL) => { x.strokeStyle = col; x.lineWidth = w; x.lineJoin = 'round'; x.stroke(); };
function glow(cx, cy, r, rgb, a) {
  const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
}
function eye(cx, cy, r, t, o = 0, every = 6, col = INKE) {
  const blink = ((t + o * 1.37) % every) < .2;
  if (blink) { x.strokeStyle = col; x.lineWidth = Math.max(1.2, r * .5); x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, r * .8, .2, Math.PI - .2); x.stroke(); return; }
  C.circ(cx, cy, r, col); C.circ(cx + r * .35, cy - r * .38, r * .4, '#ffffff');
}
const sleepEye = (cx, cy, r, col = INKE) => { x.strokeStyle = col; x.lineWidth = Math.max(1.3, r * .45); x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy - r * .3, r, .35, Math.PI - .35); x.stroke(); };
const smile = (cx, cy, r, w = 2, col = INKE) => { x.strokeStyle = col; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, r, .3, Math.PI - .3); x.stroke(); };
const cheek = (cx, cy, r) => C.circ(cx, cy, r, 'rgba(255,120,150,.45)');
const pulse = (t, every, a, len) => { const u = (t % every) - a; return u < 0 || u > len ? 0 : Math.sin(Math.PI * u / len); };
const ell = (cx, cy, rx, ry, col, rot = 0) => { x.fillStyle = col; x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, 7); x.fill(); };
const rrect = (a, b, w, h, r, col) => { C.rr(a, b, w, h, r); x.fillStyle = col; x.fill(); };
function heart(hx, hy, s, col, a = 1) { x.save(); x.globalAlpha *= a; x.fillStyle = col; x.beginPath(); x.moveTo(hx, hy + 6 * s); x.bezierCurveTo(hx - 12 * s, hy - 4 * s, hx - 6 * s, hy - 12 * s, hx, hy - 5 * s); x.bezierCurveTo(hx + 6 * s, hy - 12 * s, hx + 12 * s, hy - 4 * s, hx, hy + 6 * s); x.fill(); x.restore(); }
function note(nx, ny, a, col = '#6a5acd') { x.save(); x.globalAlpha *= a; C.circ(nx, ny, 4.5, col); x.strokeStyle = col; x.lineWidth = 2; x.beginPath(); x.moveTo(nx + 4, ny); x.lineTo(nx + 4, ny - 16); x.lineTo(nx + 11, ny - 12); x.stroke(); x.restore(); }

// ---------- sky, sun, clouds ----------
function sky(t) {
  const g = x.createLinearGradient(0, 0, 0, 330); g.addColorStop(0, '#9fc3ef'); g.addColorStop(.5, '#c7d8f4'); g.addColorStop(.85, '#f6d6d8'); g.addColorStop(1, '#ffe4c9');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // big sleepy morning sun with slowly turning soft rays
  const sx = 176, sy = 112; glow(sx, sy, 130, '255,236,190', .55);
  x.save(); x.translate(sx, sy); x.rotate(TAU * t / P);
  for (let i = 0; i < 12; i++) { x.rotate(TAU / 12); x.fillStyle = 'rgba(255,214,140,.55)'; x.beginPath(); x.moveTo(-8, -52); x.quadraticCurveTo(0, -78 - 4 * ph(t, 12, i), 8, -52); x.closePath(); x.fill(); }
  x.restore();
  C.circ(sx, sy, 46, '#ffd98a'); C.circ(sx - 10, sy - 12, 30, 'rgba(255,240,200,.45)');
  const peek = pulse(t, 48, 20, 6);
  if (peek > .3) { eye(sx - 15, sy - 4, 4.4, 1, 0, 1000, '#8a5a3a'); eye(sx + 15, sy - 4, 4.4, 1, 0, 1000, '#8a5a3a'); } else { sleepEye(sx - 15, sy - 2, 6, '#8a5a3a'); sleepEye(sx + 15, sy - 2, 6, '#8a5a3a'); }
  smile(sx, sy + 12, 9, 2.4, '#8a5a3a'); cheek(sx - 28, sy + 10, 6); cheek(sx + 28, sy + 10, 6);
  for (let i = 0; i < 4; i++) { const cx = frac(hash(i + 31) + (i % 2 ? 2 : 1) * t / P) * (W + 360) - 180, cy = 46 + i * 34;
    ell(cx, cy, 70, 15, 'rgba(255,255,255,.55)'); ell(cx + 34, cy - 10, 40, 14, 'rgba(255,255,255,.5)'); ell(cx - 30, cy - 6, 30, 11, 'rgba(255,255,255,.45)'); }
}
// ---------- mountains ----------
function peak(px, top, w, base, col, snow) {
  x.fillStyle = col; x.beginPath(); x.moveTo(px - w, base); x.quadraticCurveTo(px - w * .35, top + 30, px, top); x.quadraticCurveTo(px + w * .35, top + 30, px + w, base); x.closePath(); x.fill();
  x.fillStyle = snow; x.beginPath(); x.moveTo(px - w * .2, top + 36); x.quadraticCurveTo(px - w * .1, top + 8, px, top); x.quadraticCurveTo(px + w * .1, top + 8, px + w * .22, top + 36);
  for (let k = 0; k < 5; k++) { const a = px + w * .22 - (k + 1) * w * .084; x.quadraticCurveTo(a + w * .04, top + 52 - (k % 2) * 12, a, top + 40 + (k % 2) * 6); }
  x.closePath(); x.fill();
}
function mountains(t) {
  peak(360, 92, 260, 330, '#b6b3dc', '#fbfaff'); peak(640, 60, 300, 330, '#a8a6d6', '#ffffff'); peak(880, 120, 220, 330, '#bcb8de', '#fbfaff');
  // little flag on the highest peak
  x.strokeStyle = '#6a5a8a'; x.lineWidth = 2; x.beginPath(); x.moveTo(640, 60); x.lineTo(640, 36); x.stroke();
  x.fillStyle = '#ef6f86'; x.beginPath(); x.moveTo(640, 36); x.lineTo(658, 40 + 2 * ph(t, 40)); x.lineTo(640, 46); x.closePath(); x.fill();
  // lilac ridge with snowy pines
  x.fillStyle = '#cfc8ea'; x.beginPath(); x.moveTo(0, H); for (let px = 0; px <= W; px += 10) x.lineTo(px, 300 - 26 * Math.sin(px / 150 + .5) - 10 * Math.sin(px / 47)); x.lineTo(W, H); x.closePath(); x.fill();
  for (let i = 0; i < 22; i++) { const px = (i + hash(i + 300) * .7) * W / 22, y = 312 - 26 * Math.sin(px / 150 + .5) + hash(i + 9) * 18, s = .5 + hash(i + 310) * .4; pine(px, y, s, '#8f9bc8'); }
}
function pine(px, y, s, col = '#6f9a8a') {
  for (let k = 0; k < 3; k++) { const w = (26 - k * 6) * s, top = y - (24 + k * 18) * s;
    x.fillStyle = col; x.beginPath(); x.moveTo(px, top - 18 * s); x.lineTo(px - w, top + 14 * s); x.lineTo(px + w, top + 14 * s); x.closePath(); x.fill();
    x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); x.moveTo(px, top - 18 * s); x.lineTo(px - w * .45, top - 3 * s); x.quadraticCurveTo(px, top + 2 * s, px + w * .45, top - 3 * s); x.closePath(); x.fill(); }
  x.fillStyle = '#9b7a6a'; x.fillRect(px - 3 * s, y - 6 * s, 6 * s, 8 * s);
}
// ---------- gondola ----------
const CA = [34, 222], CB = [930, 64];
const cableY = px => { const k = (px - CA[0]) / (CB[0] - CA[0]); return lerp(CA[1], CB[1], k) + 34 * Math.sin(Math.PI * k); };
function head(kind, cx, cy, r, t, o, wave = 0) {
  const fur = { goat: '#f4efe8', panda: '#e0794a', marmot: '#c9996a', raccoon: '#a9a9b8' }[kind];
  if (kind === 'goat') { x.strokeStyle = '#a58a6a'; x.lineWidth = r * .22; x.lineCap = 'round'; [-1, 1].forEach(d => { x.beginPath(); x.moveTo(cx + d * r * .35, cy - r * .7); x.quadraticCurveTo(cx + d * r * .6, cy - r * 1.5, cx + d * r * 1.0, cy - r * 1.3); x.stroke(); }); }
  [-1, 1].forEach(d => { if (kind === 'goat') ell(cx + d * r * 1.05, cy - r * .1, r * .45, r * .2, fur, d * .3); else { C.circ(cx + d * r * .72, cy - r * .7, r * .32, fur); C.circ(cx + d * r * .72, cy - r * .7, r * .16, kind === 'panda' ? '#fff3e8' : '#7a5a4a'); } });
  C.circ(cx, cy, r, fur); x.beginPath(); x.arc(cx, cy, r, 0, 7); edge(1.2);
  if (kind === 'panda') { ell(cx - r * .38, cy + r * .2, r * .3, r * .22, '#fff3e8'); ell(cx + r * .38, cy + r * .2, r * .3, r * .22, '#fff3e8'); ell(cx, cy + r * .45, r * .3, r * .22, '#fff3e8'); }
  if (kind === 'raccoon') { ell(cx, cy, r * .85, r * .3, '#5a5a70'); }
  if (kind === 'marmot' || kind === 'goat') ell(cx, cy + r * .42, r * .38, r * .28, kind === 'goat' ? '#fffaf4' : '#e8cba8');
  eye(cx - r * .36, cy - r * .05, r * .16, t, o, 6, kind === 'raccoon' ? '#ffffff' : INKE); eye(cx + r * .36, cy - r * .05, r * .16, t, o + .01, 6, kind === 'raccoon' ? '#ffffff' : INKE);
  C.circ(cx, cy + r * .3, r * .1, INKE); smile(cx, cy + r * .38, r * .2, Math.max(1, r * .08)); cheek(cx - r * .6, cy + r * .32, r * .13); cheek(cx + r * .6, cy + r * .32, r * .13);
  if (wave) { x.save(); x.translate(cx + r * 1.05, cy + r * .4); x.rotate(-2.4 + .5 * Math.sin(t * 3)); ell(0, -r * .5, r * .2, r * .5, fur); x.restore(); }
}
function cabin(px, t, col, pair, o) {
  const cy = cableY(px), sw = .06 * Math.sin(t * 1.1 + o);
  x.save(); x.translate(px, cy); x.rotate(sw);
  rrect(-6, -4, 12, 8, 3, '#7a7a9a'); x.strokeStyle = '#7a7a9a'; x.lineWidth = 2.4; x.beginPath(); x.moveTo(0, 2); x.lineTo(0, 22); x.stroke();
  rrect(-30, 20, 60, 48, 16, col); C.rr(-30, 20, 60, 48, 16); edge(1.3);
  rrect(-24, 28, 48, 22, 8, '#eaf4ff');
  x.save(); C.rr(-24, 28, 48, 22, 8); x.clip(); head(pair[0], -10, 46, 9, t, o, 1); head(pair[1], 11, 46, 9, t, o + 2, 0); x.restore();
  x.fillStyle = 'rgba(255,255,255,.5)'; x.fillRect(-20, 31, 6, 14);
  rrect(-30, 56, 60, 6, 3, 'rgba(0,0,0,.08)');
  x.restore();
}
function gondola(t) {
  // stations
  rrect(8, 206, 56, 34, 6, "#e8ddd0"); x.fillStyle = "#ef6f86"; x.beginPath(); x.moveTo(2, 208); x.lineTo(36, 190); x.lineTo(70, 208); x.closePath(); x.fill();
  x.strokeStyle = '#7a7a9a'; x.lineWidth = 2; x.beginPath(); for (let px = CA[0]; px <= CB[0]; px += 8) { const y = cableY(px); px === CA[0] ? x.moveTo(px, y) : x.lineTo(px, y); } x.stroke();
  // a tower half way
  const tx = 520, ty = cableY(tx); x.strokeStyle = '#8f8fae'; x.lineWidth = 4; x.beginPath(); x.moveTo(tx - 10, 300); x.lineTo(tx, ty); x.lineTo(tx + 10, 300); x.stroke(); rrect(tx - 12, ty - 3, 24, 6, 3, '#8f8fae');
  // two cabins, one up, one down (whole trips per loop), resting a little at each end
  const pos = (k) => { const q = frac(k); const m = q < .5 ? sstep(q / .5) : 1 - sstep((q - .5) / .5); return lerp(CA[0] + 40, CB[0] - 60, m); };
  cabin(pos(t / 120), t, '#7fd8b4', ['goat', 'panda'], 1);
  cabin(pos(t / 120 + .5), t, '#f59a8e', ['marmot', 'raccoon'], 3);
}
// ---------- chalet ----------
const CHX = 700, CHY = 352;
function chalet(t) {
  ell(CHX, CHY + 6, 130, 14, 'rgba(120,110,170,.18)');
  // chimney steam (soft curls)
  for (let i = 0; i < 4; i++) { const k = frac(t / 8 + i / 4), sx = CHX + 52 + 10 * Math.sin(k * 5 + i), sy = CHY - 150 - k * 70;
    C.circ(sx, sy, 8 + k * 12, `rgba(255,255,255,${(.6 * (1 - k)).toFixed(3)})`); }
  rrect(CHX + 40, CHY - 150, 22, 40, 3, '#b07a5a');
  rrect(CHX - 90, CHY - 100, 180, 100, 6, '#c98e64');
  x.strokeStyle = 'rgba(120,70,40,.35)'; x.lineWidth = 2; for (let r = 1; r < 6; r++) { x.beginPath(); x.moveTo(CHX - 90, CHY - 100 + r * 17); x.lineTo(CHX + 90, CHY - 100 + r * 17); x.stroke(); }
  // roof with thick snow
  x.fillStyle = '#9a6248'; x.beginPath(); x.moveTo(CHX - 112, CHY - 92); x.lineTo(CHX, CHY - 172); x.lineTo(CHX + 112, CHY - 92); x.closePath(); x.fill();
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(CHX - 118, CHY - 90); x.lineTo(CHX, CHY - 180); x.lineTo(CHX + 118, CHY - 90);
  for (let k = 0; k <= 8; k++) { const px = CHX + 118 - k * 29.5; x.quadraticCurveTo(px - 8, CHY - 78 + (k % 2) * 6, px - 15, CHY - 86); } x.closePath(); x.fill();
  // round attic window with a heart
  C.circ(CHX, CHY - 124, 14, '#fff1c8'); x.beginPath(); x.arc(CHX, CHY - 124, 14, 0, 7); edge(1.4); heart(CHX, CHY - 124, .7, '#ef6f86');
  // door
  rrect(CHX + 30, CHY - 60, 38, 60, 14, '#8a5a40'); C.circ(CHX + 60, CHY - 30, 3, '#ffd98a');
  // window with the red panda sipping cocoa (waves now and then)
  const wx = CHX - 50, wy = CHY - 74; glow(wx, wy + 22, 60, '255,220,150', .35);
  rrect(wx - 34, wy - 2, 68, 50, 6, '#ffe7b0');
  x.save(); C.rr(wx - 34, wy - 2, 68, 50, 6); x.clip();
  const wave = pulse(t, 40, 14, 6);
  head('panda', wx - 2, wy + 30, 14, t, 7, wave > .2 ? 1 : 0);
  const sip = pulse(t, 20, 4, 4); rrect(wx + 10, wy + 34 - sip * 6, 14, 14, 3, '#7fd8b4');
  for (let i = 0; i < 2; i++) { const k = frac(t / 3 + i / 2); x.strokeStyle = `rgba(255,255,255,${(.8 * (1 - k)).toFixed(2)})`; x.lineWidth = 1.6; x.beginPath(); x.moveTo(wx + 15 + i * 4, wy + 30 - sip * 6 - k * 14); x.quadraticCurveTo(wx + 19 + i * 4, wy + 25 - k * 14, wx + 15 + i * 4, wy + 20 - k * 14); x.stroke(); }
  x.restore();
  x.strokeStyle = '#8a5a40'; x.lineWidth = 3; x.strokeRect(wx - 34, wy - 2, 68, 50); x.beginPath(); x.moveTo(wx, wy - 2); x.lineTo(wx, wy + 8); x.stroke();
  // heart shutters
  [-1, 1].forEach(d => { const shx = wx + d * 46; rrect(shx - 10, wy - 2, 20, 50, 3, '#ef8f86'); heart(shx, wy + 22, .6, '#fff1e8'); });
  rrect(wx - 40, wy + 48, 80, 8, 3, '#ffffff');
  // fence + pines around
  for (let i = 0; i < 9; i++) rrect(CHX - 150 + i * 14 - (i > 4 ? -200 : 0), CHY - 26, 6, 28, 2, '#d9b89a');
  pine(CHX - 150, CHY + 2, .95); pine(CHX + 160, CHY + 4, 1.1); pine(CHX + 210, CHY + 8, .8);
}
// ---------- foreground snowfield, frozen lake, rocks, burrow ----------
function snowfield() {
  const g = x.createLinearGradient(0, 330, 0, H); g.addColorStop(0, '#f6f3fd'); g.addColorStop(1, '#e8e3f6');
  x.fillStyle = g; x.beginPath(); x.moveTo(0, 344); for (let px = 0; px <= W; px += 16) x.lineTo(px, 342 + 6 * Math.sin(px / 80 + 1)); x.lineTo(W, H); x.lineTo(0, H); x.closePath(); x.fill();
}
const LX = 250, LY = 410;
function lake(t) {
  ell(LX, LY, 170, 40, '#cfe6f7'); x.beginPath(); x.ellipse(LX, LY, 170, 40, 0, 0, 7); edge(1.6, 'rgba(120,150,200,.5)');
  x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 3; x.lineCap = 'round'; [[-90, -10, 40], [30, 8, 60], [-20, 20, 30]].forEach(([a, b, l]) => { x.beginPath(); x.moveTo(LX + a, LY + b); x.lineTo(LX + a + l, LY + b - 4); x.stroke(); });
  // skate tracks: figure eight
  x.strokeStyle = 'rgba(150,170,215,.35)'; x.lineWidth = 1.4; x.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU; x.lineTo(LX + 110 * Math.sin(a), LY + 22 * Math.sin(2 * a)); } x.stroke();
  // two bunnies in scarves skate slow figure-eights one behind the other (30-s laps)
  // (one follows the other along the same path, so they never bump into each other; drawn back to front)
  [[0, '#ef6f86'], [-.22, '#7fb6ec']].map(([o, sc], i) => { const a = TAU * (t / 30 + o), px = LX + 110 * Math.sin(a), py = LY + 22 * Math.sin(2 * a) - 2, dir = Math.cos(a) >= 0 ? 1 : -1; return [px, py, sc, dir, i]; })
    .sort((p, q) => p[1] - q[1]).forEach(([px, py, sc, dir, i]) => bunny(px, py, t, sc, dir, i));
}
function bunny(px, py, t, scarf, dir, o) {
  x.save(); x.translate(px, py); x.scale(dir, 1);
  ell(0, 4, 18, 4, 'rgba(90,90,140,.2)');
  x.strokeStyle = '#8f8fae'; x.lineWidth = 2; x.beginPath(); x.moveTo(-10, 2); x.lineTo(4, 2); x.moveTo(2, 2); x.lineTo(16, 2); x.stroke();
  ell(-3, -2, 4, 4, '#f4f1fb'); ell(9, -2, 4, 4, '#f4f1fb');
  x.save(); x.rotate(.12); ell(0, -20, 14, 17, '#f8f6ff'); x.beginPath(); x.ellipse(0, -20, 14, 17, 0, 0, 7); edge(1.1); x.restore();
  ell(-12, -22, 4, 9, '#f8f6ff', -.9 + .3 * Math.sin(t * 1.4 + o));
  rrect(-10, -34, 22, 6, 3, scarf); rrect(-12, -32, 6, 14, 3, scarf);
  [-1, 1].forEach(d => { x.save(); x.translate(4 + d * 5, -56); x.rotate(d * .15 + .06 * Math.sin(t * 2 + d + o)); ell(0, -10, 4.5, 13, '#f8f6ff'); ell(0, -9, 2, 9, '#ffc8d6'); x.restore(); });
  C.circ(4, -44, 12, '#f8f6ff'); x.beginPath(); x.arc(4, -44, 12, 0, 7); edge(1.1);
  eye(8, -46, 2.2, t, 5 + o * 2); C.circ(15, -42, 1.8, '#f08aa6'); smile(11, -40, 3, 1.2); cheek(3, -39, 2.6);
  x.restore();
}
function rocks(t) {
  // two rocks with snow caps; a goat kid hops from one to the other every 40 s
  const R = [[812, 452], [896, 424]];
  R.forEach(([rx, ry], i) => { ell(rx, ry + 4, 46 - i * 6, 26 - i * 4, '#b8b2cc'); ell(rx - 8, ry - 12 - i * 2, 34 - i * 6, 12, '#ffffff'); });
  const c = t % 40; let gx, gy, flip;
  const at = i => [R[i][0], R[i][1] - 22 - i * 2];
  if (c < 16) { [gx, gy] = at(0); flip = 1; }
  else if (c < 19) { const k = sstep((c - 16) / 3); gx = lerp(at(0)[0], at(1)[0], k); gy = lerp(at(0)[1], at(1)[1], k) - Math.sin(Math.PI * k) * 40; flip = 1; }
  else if (c < 36) { [gx, gy] = at(1); flip = -1; }
  else { const k = sstep((c - 36) / 3.999); gx = lerp(at(1)[0], at(0)[0], k); gy = lerp(at(1)[1], at(0)[1], k) - Math.sin(Math.PI * k) * 40; flip = -1; }
  goat(gx, gy, t, flip);
}
function goat(px, py, t, flip) {
  x.save(); x.translate(px, py); x.scale(flip * .9, .9);
  [-14, -6, 8, 16].forEach((lx, i) => rrect(lx - 2.5, -4, 5, 16, 2.5, i % 2 ? '#e6dfd4' : '#f4efe8'));
  ell(0, -10, 24, 14, '#f4efe8'); x.beginPath(); x.ellipse(0, -10, 24, 14, 0, 0, 7); edge(1.1);
  ell(-24, -16, 5, 4, '#f4efe8');
  head('goat', 22, -28, 11, t, 9, 0);
  x.restore();
}
function burrow(t) {
  const bx = 580, by = 460;
  ell(bx, by + 6, 60, 16, '#ffffff'); ell(bx, by, 26, 9, '#8a7aa0');
  const c = t % 30, up = c > 8 && c < 20 ? sstep(Math.min((c - 8) / 1.5, (20 - c) / 1.5)) : 0;
  if (up > 0) { x.save(); x.beginPath(); x.rect(bx - 40, by - 70, 80, 70); x.clip();
    const yy = by + 30 - up * 46; ell(bx, yy + 14, 16, 24, '#c9996a'); ell(bx, yy + 18, 9, 14, '#e8cba8'); head('marmot', bx, yy - 8, 13, t, 11, 0); x.restore();
    for (let i = 0; i < 2; i++) { const k = clamp((c - 11 - i * 2.5) / 3); if (k > 0 && k < 1) note(bx + 22 + k * 22, by - 34 - k * 30 - i * 8, Math.sin(Math.PI * k)); } }
  ell(bx, by + 2, 30, 5, 'rgba(255,255,255,.9)');
}
// ---------- road + Toet ----------
const ROADY = 506, S = .5;
function road() {
  x.fillStyle = '#ddd6ee'; x.beginPath(); x.moveTo(0, 488); x.lineTo(W, 488); x.lineTo(W, 526); x.lineTo(0, 526); x.closePath(); x.fill();
  x.strokeStyle = 'rgba(160,145,200,.45)'; x.lineWidth = 2; [494, 520].forEach(yy => { x.beginPath(); x.moveTo(0, yy); for (let px = 0; px <= W; px += 20) x.lineTo(px, yy + 1.2 * Math.sin(px / 33)); x.stroke(); });
  x.fillStyle = '#f6f3fd'; x.fillRect(0, 526, W, 20);
}
function toet(t) {
  // twice per loop (every 120 s): drive in 0–24 s, stop and say hello 24–34 s, drive out 34–58 s
  const u = t % 120; if (u > 60) return;
  let px, moving;
  if (u < 24) { px = lerp(-180, 440, sstep(u / 24)); moving = u < 22.5; }
  else if (u < 34) { px = 440; moving = false; }
  else { px = lerp(440, W + 200, sstep((u - 34) / 24)); moving = u > 34.5; }
  ell(px, ROADY + 2, 80, 5, 'rgba(90,70,130,.22)');
  x.save(); x.translate(px - 75 * S, ROADY - 24 * S); x.scale(S, S); x.translate(-310, -(T.ROAD + 20));
  T.truck({ t: t % 3.6, dist: px / S, moving, bx: 310, box: '#ffd23f', happy: true, mouth: pulse(u, 1000, 26, 1.2) });
  x.restore();
  const hk = (u - 26) / 5; if (hk > 0 && hk < 1) heart(px + 40 + 6 * Math.sin(hk * 6), ROADY - 70 - hk * 50, 1.2, '#ef6f86', Math.sin(Math.PI * hk));
}
// ---------- snowfall ----------
function snow(t, front) {
  const n = front ? 18 : 36;
  for (let i = 0; i < n; i++) { const sp = (front ? 5 : 3) + (i % 3), r = front ? 2.2 + hash(i + 9) * 1.4 : 1 + hash(i + 19) * 1.1;
    const py = frac(hash(i + (front ? 700 : 800)) + sp * t / P) * (H + 20) - 10;
    const px = frac(hash(i + (front ? 720 : 820)) + (front ? 1 : 0) * t / P) * (W + 40) - 20 + 12 * ph(t, 12 + (i % 4) * 4, i);
    C.circ(px, py, r, `rgba(255,255,255,${front ? .85 : .65})`); }
}

function draw(t0) {
  const lt = t0, t = TB ? +(process.env.STILL || 0) % P : (t0 + T0) % P;
  const lift = process.env.SUBSCRIBE ? 96 * sstep((lt - (DUR - 9.5)) / 3) : 0;
  x.save();
  sky(t);
  x.save(); if (lift) x.translate(0, -lift);
  mountains(t); gondola(t); snow(t, false);
  snowfield(); chalet(t);
  lake(t); burrow(t); rocks(t);
  road(); toet(t);
  snow(t, true);
  x.restore();
  x.restore();
  const fin = process.env.FADE || process.env.FADEIN, fout = process.env.FADE || process.env.FADEOUT;
  const f = Math.max(fin ? clamp(1 - lt / 3) : 0, fout ? clamp((lt - (DUR - 6)) / 6) : 0);
  if (f > 0) { x.fillStyle = `rgba(0,0,0,${f})`; x.fillRect(0, 0, W, H); }
}
if (require.main === module) C.run(draw, DUR, {});
