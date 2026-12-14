// Calm "Sleepy Harbour" (90-min calm series). Periodic with P seconds (seamless loop).
// A soft pastel harbour in the evening: peach-lilac sky with a sleepy crescent moon, first stars and drifting clouds; a little hill
// with cosy houses whose windows light up one by one; a small lighthouse with a friendly face on a rocky point – its lamp glows
// softly and a pale beam sweeps slowly round (no flashing); calm water with moon and lighthouse reflections and ripple lines.
// A wooden pier with a warm lamp post; a seagull on the last pier post tilts its head; a little crab walks slowly along the pier
// and back; a sailboat rocks at its rope, a little tugboat bobs and puffs soft steam rings, a tiny rowing boat drifts at anchor;
// a seal on a striped buoy bobs and claps its flippers once a minute; an otter floats on its back holding a shell; a puffin
// stands on the lighthouse rocks; now and then a little fish jumps and leaves rings. Everything slow; eyes blink; no text.
// Own characters and drawings.
const C = require('../lib/common');
const { x, W, H, clamp, lerp, hash } = C;
const P = 240, TAU = Math.PI * 2;
const DUR = +(process.env.DUR || P);
const T0 = +(process.env.T0 || 0);
const TB = !!process.env.THUMBBG;
const ph = (t, m = 1, o = 0) => Math.sin(TAU * m * t / P + o);
const frac = v => v - Math.floor(v);
const sstep = k => { k = clamp(k); return k * k * (3 - 2 * k); };
const INKE = '#3e3550';
const OUTL = 'rgba(60,45,80,.35)';
const edge = (w = 1.4) => { x.strokeStyle = OUTL; x.lineWidth = w; x.stroke(); };
function glow(cx, cy, r, rgb, a) {
  const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
}
// blink period must divide 240 so the loop stays seamless
function eye(cx, cy, r, t, o = 0, every = 6) {
  const blink = ((t + o * 1.37) % every) < .2;
  if (blink) { x.strokeStyle = INKE; x.lineWidth = Math.max(1.2, r * .5); x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, r * .8, .2, Math.PI - .2); x.stroke(); return; }
  C.circ(cx, cy, r, INKE); C.circ(cx + r * .35, cy - r * .38, r * .4, '#ffffff');
}
const sleepEye = (cx, cy, r) => { x.strokeStyle = INKE; x.lineWidth = Math.max(1.3, r * .45); x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy - r * .3, r, .35, Math.PI - .35); x.stroke(); };
const smile = (cx, cy, r, w = 2) => { x.strokeStyle = INKE; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, r, .3, Math.PI - .3); x.stroke(); };
const cheek = (cx, cy, r) => C.circ(cx, cy, r, 'rgba(255,120,150,.4)');
const pulse = (t, every, a, len) => { const u = (t % every) - a; return u < 0 || u > len ? 0 : Math.sin(Math.PI * u / len); };
const HZ = 296;   // far water line

// ---------- sky (not lifted at the end) ----------
function sky(t) {
  const g = x.createLinearGradient(0, 0, 0, HZ); g.addColorStop(0, '#8f8ccc'); g.addColorStop(.55, '#d9abc9'); g.addColorStop(1, '#ffd6b4');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 20; i++) { const sx = hash(i + 20) * W, sy = 12 + hash(i + 60) * 120; C.circ(sx, sy, .9 + hash(i + 3) * 1, `rgba(255,250,230,${(.3 + .45 * (.5 + .5 * ph(t, 12 + i * 4, i))).toFixed(3)})`); }
  // sleepy crescent moon with a nightcap-free friendly face
  const mx = 560, my = 72; glow(mx, my, 66, '255,245,210', .35);
  C.circ(mx, my, 25, '#fff6d6'); C.circ(mx + 12, my - 7, 22, '#b3a3d0');
  sleepEye(mx - 12, my - 1, 3.2); smile(mx - 11, my + 9, 3.8, 1.5); cheek(mx - 18, my + 6, 2.6);
  // drifting clouds
  for (let i = 0; i < 4; i++) { const cx = frac(hash(i + 5) + t * (1 + (i % 2)) / P) * (W + 260) - 130, cy = 104 + (i % 3) * 36;
    x.fillStyle = 'rgba(255,232,238,.55)'; x.beginPath(); [[0, 0, 15], [20, -8, 21], [42, 0, 15], [60, 3, 10]].forEach(([a, b, r]) => { x.moveTo(cx + a + r, cy + b); x.arc(cx + a, cy + b, r, 0, 7); }); x.fill(); }
}
// ---------- far sea, hill with houses ----------
function sea(t) {
  const g = x.createLinearGradient(0, HZ, 0, H); g.addColorStop(0, '#c9b9df'); g.addColorStop(.35, '#a5b8e0'); g.addColorStop(1, '#7f9fd0');
  x.fillStyle = g; x.fillRect(0, HZ, W, H - HZ + 130);
  // far headland
  x.fillStyle = '#b3a7d2'; x.beginPath(); x.moveTo(380, HZ); x.quadraticCurveTo(470, HZ - 22, 560, HZ - 8); x.quadraticCurveTo(620, HZ - 16, 700, HZ); x.fill();
  // moon reflection
  for (let i = 0; i < 9; i++) { const y = HZ + 8 + i * 14, w = 30 - i * 2 + 8 * ph(t, 20 + i * 4, i);
    x.strokeStyle = `rgba(255,246,214,${(.55 - i * .045).toFixed(3)})`; x.lineWidth = 2.4; x.beginPath(); x.moveTo(560 - w / 2 + 4 * ph(t, 16, i), y); x.lineTo(560 + w / 2 + 4 * ph(t, 16, i), y); x.stroke(); }
  // gentle ripple lines
  for (let i = 0; i < 22; i++) { const a = hash(i + 300) * W, b = HZ + 20 + hash(i + 330) * 230, s = .5 + .5 * ph(t, 20 + (i % 6) * 4, i), w = 14 + hash(i + 360) * 22;
    x.strokeStyle = `rgba(255,255,255,${(.12 + .25 * s).toFixed(3)})`; x.lineWidth = 1.8; x.beginPath(); x.moveTo(a - w / 2 + 6 * ph(t, 8, i), b); x.lineTo(a + w / 2 + 6 * ph(t, 8, i), b); x.stroke(); }
}
const HOUSES = [[30, 214, 44, 40, '#ffd1a8', '#e88f87'], [86, 200, 40, 46, '#cfe6ff', '#8e86c4'], [140, 222, 46, 36, '#ffe6a6', '#d98c6a'], [196, 240, 40, 38, '#ffcfe0', '#8a9fd0'], [250, 262, 38, 32, '#d7f0d0', '#c98a8a']];
function hill(t) {
  x.fillStyle = '#9fb7a6'; x.beginPath(); x.moveTo(-10, HZ + 30); x.lineTo(-10, 196); x.quadraticCurveTo(110, 176, 210, 230); x.quadraticCurveTo(290, 270, 340, HZ + 30); x.fill();
  x.fillStyle = '#b4c9b0'; x.beginPath(); x.moveTo(-10, HZ + 30); x.lineTo(-10, 240); x.quadraticCurveTo(140, 230, 250, 280); x.quadraticCurveTo(300, 296, 330, HZ + 30); x.fill();
  // little pines
  [[12, 196], [300, 276], [168, 214]].forEach(([px, py]) => { x.fillStyle = '#7f9f8c'; x.beginPath(); x.moveTo(px, py - 30); x.lineTo(px - 10, py); x.lineTo(px + 10, py); x.closePath(); x.fill(); });
  HOUSES.forEach(([hx, hy, w, h, wall, roof], i) => {
    x.fillStyle = wall; x.fillRect(hx, hy - h, w, h); x.strokeStyle = OUTL; x.lineWidth = 1.2; x.strokeRect(hx, hy - h, w, h);
    x.fillStyle = roof; x.beginPath(); x.moveTo(hx - 5, hy - h); x.lineTo(hx + w / 2, hy - h - 20); x.lineTo(hx + w + 5, hy - h); x.closePath(); x.fill(); edge(1.2);
    // windows light up one by one (each house once per 240 s cycle, staying lit for a while)
    for (let k = 0; k < 2; k++) {
      const on = sstep((frac((t + i * 37 + k * 19) / P) - .1) * 8) * sstep((.85 - frac((t + i * 37 + k * 19) / P)) * 8);
      const wx = hx + 7 + k * (w - 21), wy = hy - h + 8;
      if (on > .05) glow(wx + 7, wy + 7, 16, '255,225,140', .45 * on);
      x.fillStyle = C.mix('#7b78a8', '#ffe39a', on); x.fillRect(wx, wy, 14, 13);
      x.strokeStyle = 'rgba(255,255,255,.6)'; x.lineWidth = 1; x.beginPath(); x.moveTo(wx + 7, wy); x.lineTo(wx + 7, wy + 13); x.moveTo(wx, wy + 6.5); x.lineTo(wx + 14, wy + 6.5); x.stroke();
    }
    // door
    x.fillStyle = '#a07a68'; C.rr(hx + w / 2 - 5, hy - 14, 10, 14, 4); x.fill();
  });
}
// ---------- lighthouse on its rocks + puffin ----------
const LX = 850;
function lighthouse(t) {
  // reflection
  x.save(); x.globalAlpha = .18; x.fillStyle = '#ffffff'; for (let i = 0; i < 8; i++) { const y = 322 + i * 11; x.fillRect(LX - 14 + 3 * ph(t, 24, i), y, 28 - i * 2, 4); } x.restore();
  // rocks
  x.fillStyle = '#8f8aa8'; x.beginPath(); x.ellipse(LX, 316, 90, 22, 0, Math.PI, 0); x.fill();
  [[LX - 58, 304, 16], [LX + 54, 306, 14], [LX - 26, 298, 18], [LX + 28, 300, 17]].forEach(([a, b, r]) => { x.fillStyle = '#a29dbb'; x.beginPath(); x.ellipse(a, b, r, r * .7, 0, Math.PI, 0); x.fill(); });
  x.fillStyle = '#8f8aa8'; x.fillRect(LX - 92, 314, 184, 8);
  // beam: pale wedge slowly sweeping round (period 16 s); stays very soft
  const ang = TAU * t / 16, sweep = Math.sin(ang), front = Math.cos(ang);
  const lampY = 134;
  if (front < 0) {
    const len = 260 * Math.abs(sweep) + 30, dir = sweep < 0 ? -1 : 1;
    const g = x.createLinearGradient(LX, lampY, LX + dir * len, lampY); g.addColorStop(0, 'rgba(255,244,200,.28)'); g.addColorStop(1, 'rgba(255,244,200,0)');
    x.fillStyle = g; x.beginPath(); x.moveTo(LX, lampY - 4); x.lineTo(LX + dir * len, lampY - 22); x.lineTo(LX + dir * len, lampY + 22); x.lineTo(LX, lampY + 4); x.closePath(); x.fill();
  }
  glow(LX, lampY, 46 + 10 * Math.max(0, front), '255,236,170', .35 + .12 * Math.max(0, front));
  // tower (tapered, red-white stripes)
  const tw = y => 22 - (300 - y) * .045;
  x.save(); x.beginPath(); x.moveTo(LX - tw(300), 302); x.lineTo(LX - tw(152), 152); x.lineTo(LX + tw(152), 152); x.lineTo(LX + tw(300), 302); x.closePath(); x.clip();
  x.fillStyle = '#fff6ee'; x.fillRect(LX - 30, 150, 60, 156);
  x.fillStyle = '#f29a9a'; [170, 222, 274].forEach(y => x.fillRect(LX - 30, y, 60, 22));
  x.restore();
  x.beginPath(); x.moveTo(LX - tw(300), 302); x.lineTo(LX - tw(152), 152); x.lineTo(LX + tw(152), 152); x.lineTo(LX + tw(300), 302); x.closePath(); edge(1.4);
  // little door + window
  x.fillStyle = '#8e86c4'; C.rr(LX - 6, 286, 12, 16, 5); x.fill();
  // gallery + lantern room + roof
  x.fillStyle = '#6f6a94'; C.rr(LX - 22, 148, 44, 6, 3); x.fill();
  x.fillStyle = '#fff2b8'; C.rr(LX - 13, 124, 26, 24, 4); x.fill(); edge(1.2);
  x.strokeStyle = 'rgba(110,100,150,.6)'; x.lineWidth = 1.4; x.beginPath(); x.moveTo(LX - 4, 124); x.lineTo(LX - 4, 148); x.moveTo(LX + 4, 124); x.lineTo(LX + 4, 148); x.stroke();
  x.fillStyle = '#f08f8f'; x.beginPath(); x.moveTo(LX - 18, 125); x.quadraticCurveTo(LX, 98, LX + 18, 125); x.closePath(); x.fill(); edge(1.2);
  C.circ(LX, 102, 3.4, '#6f6a94');
  // friendly face on the white band
  eye(LX - 6, 205, 2.6, t, 4, 8); eye(LX + 6, 205, 2.6, t, 4.02, 8); smile(LX, 210, 4, 1.6); cheek(LX - 11, 211, 2.4); cheek(LX + 11, 211, 2.4);
}
function puffin(t) {
  const cx = 788, cy = 300, bob = 1.2 * ph(t, 24), tilt = .15 * pulse(t, 40, 22, 5);
  x.save(); x.translate(cx, cy + bob);
  x.fillStyle = '#ff9a5c'; x.fillRect(-7, -4, 4, 6); x.fillRect(3, -4, 4, 6);
  x.fillStyle = '#4c4870'; x.beginPath(); x.ellipse(0, -20, 13, 18, 0, 0, 7); x.fill();
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(2, -16, 8, 12, 0, 0, 7); x.fill();
  x.save(); x.translate(0, -40); x.rotate(tilt);
  C.circ(0, 0, 11, '#4c4870'); x.fillStyle = '#f6f2f8'; x.beginPath(); x.ellipse(-2, 1, 7.5, 7, 0, 0, 7); x.fill();
  x.fillStyle = '#ff8a5c'; x.beginPath(); x.moveTo(-6, -6); x.quadraticCurveTo(-22, -2, -20, 6); x.quadraticCurveTo(-12, 8, -6, 5); x.closePath(); x.fill(); edge(1);
  x.fillStyle = '#ffd36b'; x.beginPath(); x.moveTo(-6, -6); x.lineTo(-10, -4.5); x.lineTo(-10, 6.5); x.lineTo(-6, 5); x.fill();
  x.strokeStyle = '#ffd36b'; x.lineWidth = 1.4; x.beginPath(); x.moveTo(-15, -3); x.quadraticCurveTo(-17, 1, -15, 6); x.stroke();
  eye(-2, -2, 2, t, 6, 6); cheek(0, 4, 2);
  x.restore(); x.restore();
}
// ---------- seal on a buoy ----------
function seal(t) {
  const cx = 640, wl = 432, bob = 3 * Math.sin(TAU * t / 6), rock = .05 * Math.sin(TAU * t / 6 + 1);
  const clap = pulse(t, 60, 24, 4), cl = clap > 0 ? Math.abs(Math.sin(TAU * t * 1.5)) : 1;
  x.save(); x.translate(cx, wl + bob); x.rotate(rock);
  // buoy (striped, half under water)
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(0, -6, 34, 26, 0, Math.PI, 0); x.fill();
  x.save(); x.beginPath(); x.ellipse(0, -6, 34, 26, 0, Math.PI, 0); x.clip(); x.fillStyle = '#f28f8f'; x.fillRect(-12, -40, 24, 40); x.restore();
  x.beginPath(); x.ellipse(0, -6, 34, 26, 0, Math.PI, 0); edge(1.2);
  x.fillStyle = '#e8e0f2'; C.rr(-36, -8, 72, 8, 4); x.fill();
  // seal body sitting on top
  x.fillStyle = '#9a9ab8'; x.beginPath(); x.ellipse(4, -40, 20, 16, -.2, 0, 7); x.fill();
  x.fillStyle = '#8d8daf'; x.beginPath(); x.moveTo(20, -32); x.quadraticCurveTo(40, -36, 42, -26); x.quadraticCurveTo(30, -24, 18, -28); x.fill();
  // head
  C.circ(-8, -58, 15, '#a6a6c4'); x.fillStyle = '#d8d6ea'; x.beginPath(); x.ellipse(-12, -53, 8, 6, 0, 0, 7); x.fill();
  eye(-14, -61, 2.6, t, 8, 6); eye(-3, -61, 2.6, t, 8.02, 6); C.circ(-10, -55, 2.4, INKE); smile(-10, -53, 3, 1.3); cheek(-20, -54, 2.4);
  x.strokeStyle = 'rgba(80,70,110,.5)'; x.lineWidth = 1; [-1, 1].forEach(d => { x.beginPath(); x.moveTo(-10 + d * 4, -54); x.lineTo(-10 + d * 12, -55 + d); x.stroke(); });
  // flippers: resting down at the sides; once a minute they come up in front of the chest and clap
  x.fillStyle = '#8484a6';
  [-1, 1].forEach(d => { x.save(); x.translate(-4 + d * 10, -32);
    if (clap > 0) { x.rotate(-d * (.25 + .55 * cl)); x.beginPath(); x.ellipse(0, -8, 4.5, 10, 0, 0, 7); x.fill(); }
    else { x.rotate(d * .5); x.beginPath(); x.ellipse(0, 8, 4.5, 10, 0, 0, 7); x.fill(); }
    x.restore(); });
  if (clap > 0 && cl < .3) { x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = 1.6; [-1, 1].forEach(d => { x.beginPath(); x.moveTo(-4 + d * 14, -44); x.lineTo(-4 + d * 21, -49); x.stroke(); }); }
  x.restore();
  // water ring around buoy
  x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 2; x.beginPath(); x.ellipse(cx, wl + bob + 1, 40, 6, 0, 0, Math.PI); x.stroke();
}
// ---------- otter floating on its back ----------
function otter(t) {
  const cx = 790 + 60 * Math.sin(TAU * t / 120), cy = 498 + 2 * Math.sin(TAU * t / 5), r = .05 * Math.sin(TAU * t / 5);
  x.save(); x.translate(cx, cy); x.rotate(r);
  x.strokeStyle = 'rgba(255,255,255,.45)'; x.lineWidth = 2; x.beginPath(); x.ellipse(0, 8, 62, 8, 0, 0, Math.PI); x.stroke();
  // tail
  x.fillStyle = '#a77d62'; x.beginPath(); x.moveTo(36, 2); x.quadraticCurveTo(62, -2, 66, 4); x.quadraticCurveTo(56, 8, 36, 8); x.fill();
  // body on its back
  x.fillStyle = '#b88a6c'; x.beginPath(); x.ellipse(4, 0, 38, 13, 0, Math.PI, 0); x.fill(); x.fillRect(-34, -1, 76, 7); edge(1.1);
  x.fillStyle = '#ead3bc'; x.beginPath(); x.ellipse(6, -2, 26, 8, 0, Math.PI, 0); x.fill();
  // feet up
  x.fillStyle = '#9b7258'; x.beginPath(); x.ellipse(36, -10, 5, 8, .5, 0, 7); x.ellipse(28, -12, 5, 8, .2, 0, 7); x.fill();
  // shell on tummy, held by paws
  x.save(); x.translate(4, -12); x.rotate(.1 * Math.sin(TAU * t / 10));
  x.fillStyle = '#ffd8e4'; x.beginPath(); x.moveTo(-9, 4); x.quadraticCurveTo(0, -14, 9, 4); x.closePath(); x.fill(); edge(1);
  x.strokeStyle = 'rgba(200,120,150,.6)'; x.lineWidth = 1; for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(0, 3); x.lineTo(k * 5, -6); x.stroke(); }
  x.restore();
  x.fillStyle = '#9b7258'; C.circ(-6, -10, 4, '#9b7258'); C.circ(13, -10, 4, '#9b7258');
  // head
  C.circ(-36, -6, 14, '#b88a6c'); C.circ(-44, -16, 4, '#b88a6c'); C.circ(-28, -18, 4, '#b88a6c');
  x.fillStyle = '#ead3bc'; x.beginPath(); x.ellipse(-37, -2, 9, 6, 0, 0, 7); x.fill();
  eye(-42, -8, 2.2, t, 9, 6); eye(-31, -9, 2.2, t, 9.02, 6); C.circ(-37, -4, 2, INKE); smile(-37, -2, 2.6, 1.2); cheek(-46, -2, 2.2);
  x.restore();
}
// ---------- jumping fish ----------
const FISH = [[520, 420, 0, '#ffb07a'], [720, 360, 15, '#9fe0d0'], [250, 500, 30, '#ffc2d8'], [560, 500, 45, '#ffd98a']];
function fish(t) {
  FISH.forEach(([fx, fy, off, col], i) => {
    const u = (t + 60 - off) % 60;   // every 60 s, each at its own time
    if (u < 1.4) { const k = u / 1.4, px = fx - 30 + 60 * k, py = fy - Math.sin(k * Math.PI) * 44;
      x.save(); x.translate(px, py); x.rotate(-Math.cos(k * Math.PI) * .9);
      x.fillStyle = col; x.beginPath(); x.ellipse(0, 0, 11, 6, 0, 0, 7); x.fill();
      x.beginPath(); x.moveTo(-9, 0); x.lineTo(-17, -6); x.lineTo(-17, 6); x.closePath(); x.fill();
      eye(5, -1.5, 1.6, t, i, 6); x.restore();
      if (k < .25) { for (let d = 0; d < 3; d++) C.circ(fx - 30 + d * 4, fy - 6 - d * 5 * (k * 4), 1.8, 'rgba(255,255,255,.8)'); }
    }
    [0, 1.4].forEach((s, j) => { const v = u - s; if (v >= 0 && v < 5) { const k = v / 5;
      x.strokeStyle = `rgba(255,255,255,${(.6 * (1 - k)).toFixed(3)})`; x.lineWidth = 1.8; x.beginPath(); x.ellipse(fx + (j ? 30 : -30), fy, 6 + k * 34, 2 + k * 6, 0, 0, 7); x.stroke(); } });
  });
}
// ---------- pier, lamp, seagull, crab ----------
const DECK = 360;
function pier(t) {
  // posts + reflections
  [30, 130, 230, 330, 420].forEach((px, i) => {
    x.fillStyle = 'rgba(120,100,140,.25)'; x.fillRect(px - 6, 440, 12, 34 + 4 * ph(t, 12, i));
    x.fillStyle = '#9b7a68'; x.fillRect(px - 7, DECK, 14, 82); x.fillStyle = '#b48f78'; x.fillRect(px - 7, DECK, 4, 82);
    x.strokeStyle = 'rgba(255,255,255,.4)'; x.lineWidth = 1.6; x.beginPath(); x.ellipse(px, 442, 11, 2.5, 0, 0, 7); x.stroke();
  });
  // deck
  x.fillStyle = '#c49f84'; x.fillRect(-10, DECK - 12, 440, 14);
  x.fillStyle = '#a9846c'; x.fillRect(-10, DECK + 2, 440, 5);
  x.strokeStyle = 'rgba(110,80,70,.4)'; x.lineWidth = 1; for (let px = 10; px < 430; px += 26) { x.beginPath(); x.moveTo(px, DECK - 12); x.lineTo(px, DECK + 2); x.stroke(); }
  // last post sticks up for the seagull
  x.fillStyle = '#9b7a68'; x.fillRect(413, DECK - 44, 14, 34); x.fillStyle = '#b48f78'; x.fillRect(413, DECK - 44, 4, 34);
  x.fillStyle = '#c49f84'; x.beginPath(); x.ellipse(420, DECK - 44, 7, 2.5, 0, 0, 7); x.fill();
  // rope railing
  x.strokeStyle = '#d9c3a8'; x.lineWidth = 2; x.beginPath(); x.moveTo(20, DECK - 30); x.quadraticCurveTo(110, DECK - 18, 200, DECK - 30); x.quadraticCurveTo(300, DECK - 18, 413, DECK - 36); x.stroke();
  [20, 200].forEach(px => { x.fillStyle = '#9b7a68'; x.fillRect(px - 3, DECK - 34, 6, 22); });
  // warm lamp post
  x.fillStyle = '#6f6a94'; x.fillRect(96, DECK - 92, 5, 80);
  glow(98, DECK - 100, 34 + 3 * ph(t, 30), '255,226,150', .5);
  x.fillStyle = '#6f6a94'; C.rr(89, DECK - 110, 18, 6, 2); x.fill(); x.fillStyle = '#fff0b0'; C.rr(91, DECK - 104, 14, 14, 3); x.fill();
}
function seagull(t) {
  const cx = 420, cy = DECK - 46, tilt = .22 * pulse(t, 20, 6, 3) - .18 * pulse(t, 20, 14, 3);
  const fl = pulse(t, 120, 70, 3);
  x.save(); x.translate(cx, cy);
  x.fillStyle = '#ffb36b'; x.fillRect(-5, -6, 2.5, 6); x.fillRect(3, -6, 2.5, 6);
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(0, -18, 15, 12, 0, 0, 7); x.fill(); edge(1);
  // wing (lifts a little now and then)
  x.fillStyle = '#b9b6d2'; x.save(); x.translate(2, -20); x.rotate(-fl * .9); x.beginPath(); x.ellipse(6, 0, 13, 6, .2, 0, 7); x.fill(); x.restore();
  x.fillStyle = '#9a96b8'; x.beginPath(); x.moveTo(14, -18); x.lineTo(24, -14); x.lineTo(14, -12); x.closePath(); x.fill();
  x.save(); x.translate(-8, -32); x.rotate(tilt);
  C.circ(0, 0, 10, '#ffffff'); x.beginPath(); x.arc(0, 0, 10, 0, 7); edge(1);
  x.fillStyle = '#ffc05a'; x.beginPath(); x.moveTo(-8, 0); x.lineTo(-20, 2); x.lineTo(-8, 5); x.closePath(); x.fill();
  eye(-2, -2, 2, t, 10, 8); cheek(1, 4, 2);
  x.restore(); x.restore();
}
function crab(t) {
  // walks slowly along the deck to the right and back (period 80 s, rests at both ends)
  const u = (t % 80) / 80, k = u < .1 ? 0 : u < .45 ? sstep((u - .1) / .35) : u < .6 ? 1 : 1 - sstep((u - .6) / .35);
  const cx = lerp(150, 370, k), cy = DECK - 12, step = Math.sin(TAU * t * 2) * (k > 0 && k < 1 ? 1 : 0);
  x.save(); x.translate(cx, cy);
  x.strokeStyle = '#e8746e'; x.lineWidth = 2.4; x.lineCap = 'round';
  for (let i = 0; i < 3; i++) [-1, 1].forEach(d => { const s = (i % 2 ? step : -step) * 2; x.beginPath(); x.moveTo(d * 8, -6 + i * 2); x.lineTo(d * 16, -8 + i * 3 + s); x.lineTo(d * 19, 0); x.stroke(); });
  x.fillStyle = '#ff8f86'; x.beginPath(); x.ellipse(0, -9, 13, 8, 0, 0, 7); x.fill(); edge(1);
  const wave = pulse(t, 80, 44, 4);
  [-1, 1].forEach(d => { x.save(); x.translate(d * 12, -14); x.rotate(d * (.4 + (d > 0 ? wave * .8 : 0))); C.circ(d * 5, -4, 5, '#ff8f86'); x.fillStyle = '#ffd2cc'; x.beginPath(); x.moveTo(d * 5, -4); x.lineTo(d * 10, -8); x.lineTo(d * 9, -1); x.fill(); x.restore(); });
  x.strokeStyle = '#e8746e'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(-4, -15); x.lineTo(-4, -20); x.moveTo(4, -15); x.lineTo(4, -20); x.stroke();
  eye(-4, -21, 2.2, t, 11, 6); eye(4, -21, 2.2, t, 11.02, 6); smile(0, -8, 3, 1.2);
  x.restore();
}
// ---------- boats ----------
function sailboat(t) {
  const cx = 176, wl = 472, rock = .06 * Math.sin(TAU * t / 8), bob = 2.5 * Math.sin(TAU * t / 8 + 1);
  x.strokeStyle = '#d9c3a8'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(130, DECK + 8); x.quadraticCurveTo(140, 440 + bob, cx - 40, wl - 16 + bob); x.stroke();
  x.save(); x.translate(cx, wl + bob); x.rotate(rock);
  // mast + sails
  x.fillStyle = '#8a6a5a'; x.fillRect(-2, -150, 4, 132);
  x.fillStyle = '#fffaf2'; x.beginPath(); x.moveTo(4, -146); x.quadraticCurveTo(54, -80, 56, -26); x.lineTo(4, -26); x.closePath(); x.fill(); edge(1.2);
  x.fillStyle = '#ffd7e2'; x.beginPath(); x.moveTo(-4, -130); x.quadraticCurveTo(-34, -80, -40, -30); x.lineTo(-4, -30); x.closePath(); x.fill(); edge(1.2);
  x.fillStyle = '#9fd0ff'; x.beginPath(); x.moveTo(2, -150); x.lineTo(20, -144 + 2 * Math.sin(TAU * t)); x.lineTo(2, -138); x.fill();
  // hull with face
  x.fillStyle = '#7fa8e0'; x.beginPath(); x.moveTo(-58, -22); x.lineTo(62, -22); x.quadraticCurveTo(56, 6, 30, 10); x.lineTo(-36, 10); x.quadraticCurveTo(-54, 4, -58, -22); x.fill(); edge(1.4);
  x.fillStyle = '#ffffff'; x.fillRect(-56, -22, 117, 5);
  eye(-14, -6, 2.8, t, 12, 6); eye(2, -6, 2.8, t, 12.02, 6); smile(-6, -1, 4.4, 1.6); cheek(-22, 0, 3); cheek(10, 0, 3);
  x.restore();
  x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 2; x.beginPath(); x.ellipse(cx, wl + 11 + bob, 64, 5, 0, 0, Math.PI); x.stroke();
}
function tugboat(t) {
  const cx = 336, wl = 476, bob = 2.5 * Math.sin(TAU * t / 6 + 2), rock = .04 * Math.sin(TAU * t / 6 + 3);
  x.strokeStyle = '#d9c3a8'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(330, DECK + 8); x.quadraticCurveTo(320, 440 + bob, cx - 50, wl - 20 + bob); x.stroke();
  // steam rings (soft puffs every 8 s)
  for (let i = 0; i < 3; i++) { const k = frac(t / 8 + i / 3); if (k > .8) continue; const a = .6 * (1 - k / .8);
    C.circ(cx + 14 + k * 30, wl - 92 + bob - k * 80, 7 + k * 14, `rgba(255,255,255,${a.toFixed(3)})`); }
  x.save(); x.translate(cx, wl + bob); x.rotate(rock);
  // funnel
  x.fillStyle = '#f2a65a'; C.rr(6, -88, 18, 30, 3); x.fill(); x.fillStyle = '#6f6a94'; x.fillRect(6, -88, 18, 6);
  // cabin
  x.fillStyle = '#fff3dc'; C.rr(-30, -62, 46, 38, 6); x.fill(); edge(1.2);
  x.fillStyle = '#9fd0ff'; C.rr(-24, -54, 14, 12, 3); x.fill(); C.rr(-4, -54, 14, 12, 3); x.fill();
  x.fillStyle = '#f08f8f'; C.rr(-34, -66, 54, 7, 3); x.fill();
  // hull
  x.fillStyle = '#f0807a'; x.beginPath(); x.moveTo(-52, -26); x.lineTo(56, -26); x.quadraticCurveTo(56, 4, 34, 10); x.lineTo(-40, 10); x.quadraticCurveTo(-54, 2, -52, -26); x.fill(); edge(1.4);
  // fender tyres
  [-30, -4, 22].forEach(a => { x.strokeStyle = '#5e5a7e'; x.lineWidth = 3.4; x.beginPath(); x.arc(a, -12, 5, 0, 7); x.stroke(); });
  x.fillStyle = '#fff3dc'; x.fillRect(-52, -26, 108, 4);
  // face on the bow
  eye(34, -16, 2.6, t, 13, 8); eye(46, -16, 2.6, t, 13.02, 8); smile(40, -10, 3.8, 1.5); cheek(30, -9, 2.6);
  x.restore();
  x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 2; x.beginPath(); x.ellipse(cx, wl + 11 + bob, 58, 5, 0, 0, Math.PI); x.stroke();
}
function rowboat(t) {
  const cx = 520 + 10 * Math.sin(TAU * t / 60), wl = 372, bob = 1.6 * Math.sin(TAU * t / 5 + 4), rock = .05 * Math.sin(TAU * t / 5);
  x.save(); x.translate(cx, wl + bob); x.rotate(rock);
  x.fillStyle = '#ffe29a'; x.beginPath(); x.moveTo(-30, -12); x.lineTo(30, -12); x.quadraticCurveTo(26, 4, 14, 6); x.lineTo(-16, 6); x.quadraticCurveTo(-28, 2, -30, -12); x.fill(); edge(1.1);
  x.strokeStyle = '#a07a68'; x.lineWidth = 2; x.beginPath(); x.moveTo(-10, -14); x.lineTo(-24, 4); x.stroke();
  eye(4, -4, 1.9, t, 14, 6); eye(14, -4, 1.9, t, 14.02, 6); smile(9, -1, 2.8, 1.2);
  x.restore();
  x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 1.6; x.beginPath(); x.ellipse(cx, wl + 7 + bob, 32, 3, 0, 0, Math.PI); x.stroke();
}
// ---------- sparkles on the water ----------
function sparkles(t) {
  for (let i = 0; i < 10; i++) { const k = .5 + .5 * ph(t, 24 + i * 6, i * 2.1); if (k < .6) continue;
    const sx = 60 + hash(i + 700) * 840, sy = 330 + hash(i + 730) * 190; x.strokeStyle = `rgba(255,255,255,${((k - .6) * 2).toFixed(3)})`; x.lineWidth = 1.4;
    x.beginPath(); x.moveTo(sx - 4, sy); x.lineTo(sx + 4, sy); x.moveTo(sx, sy - 4); x.lineTo(sx, sy + 4); x.stroke(); }
}

function draw(t0) {
  const lt = t0, t = TB ? +(process.env.STILL || 0) % P : (t0 + T0) % P;
  const lift = process.env.SUBSCRIBE ? 96 * sstep((lt - (DUR - 9.5)) / 3) : 0;
  x.save();
  sky(t);   // sky, moon, stars and clouds stay put during the subscribe lift
  x.save(); if (lift) x.translate(0, -lift);
  sea(t); hill(t);
  x.save(); if (lift) x.translate(0, lift); lighthouse(t); puffin(t); x.restore();   // lighthouse top stays inside the frame
  rowboat(t); fish(t); seal(t);
  pier(t); seagull(t); crab(t); sailboat(t); tugboat(t); otter(t); sparkles(t);
  x.restore();
  x.restore();
  const fin = process.env.FADE || process.env.FADEIN, fout = process.env.FADE || process.env.FADEOUT;
  const f = Math.max(fin ? clamp(1 - lt / 3) : 0, fout ? clamp((lt - (DUR - 6)) / 6) : 0);
  if (f > 0) { x.fillStyle = `rgba(0,0,0,${f})`; x.fillRect(0, 0, W, H); }
}
if (require.main === module) C.run(draw, DUR, {});
