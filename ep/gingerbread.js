// Calm "Gingerbread Village" (90-min calm series). Periodic with P seconds (seamless loop).
// A cosy pastel gingerbread village on a snowy Christmas evening: four gingerbread houses (own design) with white icing roofs,
// candy-dot trim, gumdrops and peppermint door knobs; warm windows that softly glow, with gingerbread friends (each different)
// who slowly wave, nod with a cocoa mug or yawn; a frosted pine with tiny twinkling lights, candy-cane lamp posts, gumdrop bushes,
// soft chimney steam. Lilac-navy sky with a sleepy crescent moon (blinks now and then), twinkling stars, gentle snowfall.
// In front: a gingerbread friend slides down a little snow hill on a sled and pulls it back up; another builds a marshmallow
// snowman and keeps fixing its gumdrop hat. Twice per loop Little Truck Toet (electric, no exhaust) drives slowly along the
// snowy lane, stops, a cookie parcel hops from his cargo box onto a doorstep, the door opens, the parcel slides in, a little
// heart floats up, the door closes and Toet drives on. Every motion is periodic in P. Own characters; no text.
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
const OUTL = 'rgba(90,50,40,.45)';
const edge = (w = 1.4, col = OUTL) => { x.strokeStyle = col; x.lineWidth = w; x.lineJoin = 'round'; x.stroke(); };
function glow(cx, cy, r, rgb, a) {
  const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
}
// blink periods divide 240 so the loop stays seamless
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

const COOKIE = '#cf9060', COOKIE2 = '#b9774a', ICING = '#fffaf2';
const GY = 376;     // base line of the houses
const LANE = 452;   // where Toet's wheels touch the snowy lane
const CANDY = ['#ef6f86', '#7fcf9f', '#f6c95c', '#8fb6ec', '#c49be6'];

// ---------- sky ----------
function sky(t) {
  const g = x.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, '#36407a'); g.addColorStop(.45, '#6f68a6'); g.addColorStop(.82, '#c4a0cc'); g.addColorStop(1, '#f0c6d2');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 48; i++) {
    const sx = hash(i + 40) * W, sy = 8 + hash(i + 80) * 190, a = .35 + .55 * (.5 + .5 * ph(t, 8 + (i % 7) * 3, i)), r = .8 + hash(i + 7) * 1.3;
    C.circ(sx, sy, r * 2.6, `rgba(255,248,220,${(.12 * a).toFixed(3)})`); C.circ(sx, sy, r, `rgba(255,250,232,${a.toFixed(3)})`);
  }
  // sleepy crescent moon that opens one eye now and then
  const mx = 150, my = 78; glow(mx, my, 90, '255,244,210', .35);
  x.fillStyle = '#fff4cf'; x.beginPath(); x.arc(mx, my, 38, .55 * Math.PI, 1.45 * Math.PI, true); x.arc(mx - 20, my - 4, 32, 1.36 * Math.PI, .64 * Math.PI, false); x.closePath(); x.fill();
  const peek = pulse(t, 60, 30, 5);
  if (peek > .3) eye(mx + 14, my - 4, 3.4, 1, 0, 1000); else sleepEye(mx + 14, my - 2, 4);
  smile(mx + 16, my + 14, 5, 1.8); cheek(mx + 26, my + 8, 3.4);
  // soft drifting clouds (whole passes per loop)
  for (let i = 0; i < 3; i++) { const cx = frac(hash(i + 11) + 2 * t / P) * (W + 360) - 180, cy = 140 + i * 28;
    ell(cx, cy, 90, 13, 'rgba(250,220,235,.26)'); ell(cx + 40, cy - 8, 52, 11, 'rgba(250,220,235,.22)'); }
}
// ---------- far snowy hills with tiny far windows ----------
function farHills(t) {
  const band = (base, a1, a2, s, col) => {
    x.fillStyle = col; x.beginPath(); x.moveTo(0, H);
    for (let px = 0; px <= W; px += 8) x.lineTo(px, base - a1 * (.5 + .5 * Math.sin(TAU * 1.5 * px / W + s)) - a2 * (.5 + .5 * Math.sin(TAU * 4 * px / W + s * 2)));
    x.lineTo(W, H); x.closePath(); x.fill();
  };
  band(290, 46, 12, .4, '#a59cce');
  for (let i = 0; i < 7; i++) { const px = 60 + i * 140 + hash(i + 3) * 50, py = 268 + hash(i + 9) * 14, a = .55 + .35 * ph(t, 6 + i, i);
    glow(px, py, 9, '255,220,150', .5 * a); rrect(px - 3, py - 3, 6, 5, 1, `rgba(255,226,150,${a.toFixed(3)})`); }
  band(320, 30, 10, 2.2, '#b8b0db');
  // tiny far pines
  for (let i = 0; i < 16; i++) { const px = (i + hash(i + 200) * .6) * W / 16, y = 312 + hash(i + 7) * 10, s = .45 + hash(i + 210) * .3;
    x.fillStyle = '#958fc2'; x.beginPath(); x.moveTo(px, y - 34 * s); x.lineTo(px - 11 * s, y); x.lineTo(px + 11 * s, y); x.closePath(); x.fill();
    x.fillStyle = 'rgba(255,255,255,.8)'; x.beginPath(); x.moveTo(px, y - 34 * s); x.lineTo(px - 4 * s, y - 22 * s); x.lineTo(px + 4 * s, y - 22 * s); x.closePath(); x.fill(); }
  // snowy ground behind the houses
  const g = x.createLinearGradient(0, 330, 0, H); g.addColorStop(0, '#f4effb'); g.addColorStop(1, '#e3dcf2');
  x.fillStyle = g; x.beginPath(); x.moveTo(0, 352); for (let px = 0; px <= W; px += 16) x.lineTo(px, 350 + 6 * Math.sin(px / 70)); x.lineTo(W, H); x.lineTo(0, H); x.closePath(); x.fill();
}

// ---------- gingerbread friends (own design) ----------
function gbHead(cx, cy, r, t, o, opt = {}) {
  C.circ(cx, cy, r, COOKIE); x.beginPath(); x.arc(cx, cy, r, 0, 7); edge(1.2);
  // icing squiggle around the head
  x.strokeStyle = ICING; x.lineWidth = Math.max(1, r * .1); x.setLineDash([r * .25, r * .2]); x.beginPath(); x.arc(cx, cy, r * .86, 0, 7); x.stroke(); x.setLineDash([]);
  if (opt.sleepy) { sleepEye(cx - r * .36, cy - r * .1, r * .18, '#4a2a20'); sleepEye(cx + r * .36, cy - r * .1, r * .18, '#4a2a20'); }
  else { eye(cx - r * .36, cy - r * .12, r * .15, t, o, opt.every || 6, '#4a2a20'); eye(cx + r * .36, cy - r * .12, r * .15, t, o + .01, opt.every || 6, '#4a2a20'); }
  if (opt.yawn > .05) ell(cx, cy + r * .4, r * .16, r * (.1 + .25 * opt.yawn), '#7a3a32');
  else smile(cx, cy + r * .22, r * .3, Math.max(1.2, r * .12), ICING);
  cheek(cx - r * .58, cy + r * .28, r * .16); cheek(cx + r * .58, cy + r * .28, r * .16);
  if (opt.bow) { x.fillStyle = opt.bow; x.beginPath(); x.moveTo(cx + r * .3, cy - r * .9); x.lineTo(cx + r * .9, cy - r * 1.25); x.lineTo(cx + r * .95, cy - r * .55); x.closePath(); x.fill();
    x.beginPath(); x.moveTo(cx + r * .3, cy - r * .9); x.lineTo(cx - r * .2, cy - r * 1.3); x.lineTo(cx - r * .3, cy - r * .6); x.closePath(); x.fill(); C.circ(cx + r * .3, cy - r * .9, r * .16, opt.bow); }
  if (opt.hat) { x.fillStyle = opt.hat; x.beginPath(); x.moveTo(cx - r * .9, cy - r * .55); x.quadraticCurveTo(cx, cy - r * 1.6, cx + r * .9, cy - r * .55); x.closePath(); x.fill();
    rrect(cx - r, cy - r * .72, r * 2, r * .34, r * .15, ICING); C.circ(cx + r * .2, cy - r * 1.45, r * .26, ICING); }
}
// full-body gingerbread friend; pose: { armL, armR (radians, 0 = down), legs (step phase), sit }
function gbBody(cx, by, s, t, o, pose = {}, opt = {}) {
  x.save(); x.translate(cx, by); x.scale(s, s);
  const arm = (side, a) => { x.save(); x.translate(side * 11, -34); x.rotate(side * (.5 + a)); rrect(-5, -2, 10, 22, 5, COOKIE); C.rr(-5, -2, 10, 22, 5); edge(1);
    x.strokeStyle = ICING; x.lineWidth = 1.6; x.beginPath(); x.moveTo(-4, 15); x.quadraticCurveTo(0, 18, 4, 15); x.stroke(); x.restore(); };
  if (pose.sit) {
    rrect(-12, -20, 24, 10, 5, COOKIE); rrect(-12, -40, 24, 26, 9, COOKIE); C.rr(-12, -40, 24, 26, 9); edge(1);
    rrect(6, -18, 20, 9, 4.5, COOKIE); C.rr(6, -18, 20, 9, 4.5); edge(1);
  } else {
    const st = pose.legs ? Math.sin(pose.legs) * .35 : 0;
    [[-1, st], [1, -st]].forEach(([sd, a]) => { x.save(); x.translate(sd * 6, -16); x.rotate(a); rrect(-5.5, -2, 11, 20, 5.5, COOKIE); C.rr(-5.5, -2, 11, 20, 5.5); edge(1);
      x.strokeStyle = ICING; x.lineWidth = 1.6; x.beginPath(); x.moveTo(-4, 13); x.quadraticCurveTo(0, 16, 4, 13); x.stroke(); x.restore(); });
    rrect(-12, -42, 24, 30, 9, COOKIE); C.rr(-12, -42, 24, 30, 9); edge(1);
  }
  arm(-1, pose.armL || 0); arm(1, pose.armR || 0);
  [-34, -26, -18].forEach((yy, i) => { if (pose.sit && i === 2) return; C.circ(0, yy, 2.6, CANDY[(i + (opt.btn || 0)) % CANDY.length]); });
  if (opt.scarf) { rrect(-12, -45, 24, 6, 3, opt.scarf); rrect(4, -43, 6, 14, 3, opt.scarf); }
  gbHead(0, -55, 14, t, o, opt);
  x.restore();
}

// ---------- houses ----------
function scallop(a, b, y, n, r, col) { x.fillStyle = col; x.beginPath(); x.moveTo(a, y - 1); for (let i = 0; i < n; i++) { const cx = a + (i + .5) * (b - a) / n; x.arc(cx, y, r, Math.PI, 0, true); } x.lineTo(b, y - 1); x.closePath(); x.fill(); }
function windowLit(wx, wy, ww, wh, t, o, who) {
  const lit = .85 + .15 * ph(t, 12, o);
  glow(wx + ww / 2, wy + wh / 2, ww * 1.1, '255,214,140', .4 * lit);
  x.save(); C.rr(wx, wy, ww, wh, 6); x.clip();
  x.fillStyle = '#ffe2a0'; x.fillRect(wx, wy, ww, wh);
  glow(wx + ww * .3, wy + wh * .3, ww * .8, '255,250,220', .5 * lit);
  if (who) who(wx + ww / 2, wy + wh, t);
  // little curtain swags
  x.fillStyle = 'rgba(239,111,134,.8)'; x.beginPath(); x.moveTo(wx, wy); x.quadraticCurveTo(wx + ww * .18, wy + wh * .3, wx, wy + wh * .55); x.closePath(); x.fill();
  x.beginPath(); x.moveTo(wx + ww, wy); x.quadraticCurveTo(wx + ww * .82, wy + wh * .3, wx + ww, wy + wh * .55); x.closePath(); x.fill();
  x.restore();
  C.rr(wx, wy, ww, wh, 6); x.strokeStyle = ICING; x.lineWidth = 3.4; x.stroke();
  scallop(wx - 2, wx + ww + 2, wy + wh + 1, Math.round(ww / 8), 3.6, ICING);
}
function door(dx, gy, open, col) {
  rrect(dx - 13, gy - 40, 26, 40, 11, '#6b3f2c');       // dark inside
  if (open > .02) glow(dx, gy - 18, 26, '255,214,140', .6 * open);
  const w = 26 * (1 - .82 * open);
  x.save(); x.translate(dx - 13, 0);
  rrect(0, gy - 40, w, 40, Math.min(11, w / 2), col); C.rr(0, gy - 40, w, 40, Math.min(11, w / 2)); edge(1.2);
  if (w > 10) { C.circ(w - 6, gy - 18, 3.6, ICING); x.strokeStyle = '#ef6f86'; x.lineWidth = 1.4; x.beginPath(); x.moveTo(w - 9, gy - 18); x.lineTo(w - 3, gy - 18); x.moveTo(w - 6, gy - 21); x.lineTo(w - 6, gy - 15); x.stroke();
    x.strokeStyle = ICING; x.lineWidth = 1.6; x.beginPath(); x.arc(w / 2, gy - 28, w * .25, Math.PI, 0); x.stroke(); }
  x.restore();
  x.strokeStyle = ICING; x.lineWidth = 3; x.beginPath(); x.moveTo(dx - 15, gy); x.lineTo(dx - 15, gy - 30); x.arc(dx, gy - 29, 15, Math.PI, 0); x.lineTo(dx + 15, gy); x.stroke();
  rrect(dx - 18, gy - 3, 36, 5, 2.5, '#efe6f6');
}
function chimneySteam(cx, cy, t, o) {
  for (let k = 0; k < 4; k++) { const u = frac(k / 4 + 20 * t / P + o), yy = cy - u * 70, xx = cx + 8 * Math.sin(u * 5 + o * 7) * u, r = 5 + u * 9;
    C.circ(xx, yy, r, `rgba(255,248,255,${(.42 * Math.sin(Math.PI * u)).toFixed(3)})`); }
}
// house: cx, w, h (wall), roofH, roof colour, door x offset, windows [{dx, dy, w, h, who}], door colour
function house(hs, t, open) {
  const { cx, w, h, rh, roof, dox, wins, dcol, o } = hs, L = cx - w / 2, R = cx + w / 2, top = GY - h;
  ell(cx, GY + 2, w * .62, 7, 'rgba(120,100,160,.22)');
  // chimney behind roof
  const chx = cx + w * .22; rrect(chx - 9, top - rh * .78, 18, rh * .6, 3, COOKIE2); C.rr(chx - 9, top - rh * .78, 18, rh * .6, 3); edge(1.2);
  rrect(chx - 12, top - rh * .82, 24, 8, 4, ICING);
  chimneySteam(chx, top - rh * .86, t, o);
  // wall
  rrect(L, top, w, h, 6, COOKIE); C.rr(L, top, w, h, 6); edge(1.5);
  x.strokeStyle = ICING; x.lineWidth = 2.4; x.beginPath(); for (let px = L + 4; px <= R - 4; px += 9) { x.moveTo(px, GY - 10); x.quadraticCurveTo(px + 4.5, GY - 3, px + 9, GY - 10); } x.stroke();
  [L + 5, R - 5].forEach(px => { x.setLineDash([3, 5]); x.beginPath(); x.moveTo(px, top + 6); x.lineTo(px, GY - 12); x.stroke(); x.setLineDash([]); });
  // roof
  x.fillStyle = roof; x.beginPath(); x.moveTo(L - 16, top + 6); x.lineTo(cx, top - rh); x.lineTo(R + 16, top + 6); x.closePath(); x.fill(); edge(1.5);
  // roof tiles = little candy rows
  x.save(); x.beginPath(); x.moveTo(L - 16, top + 6); x.lineTo(cx, top - rh); x.lineTo(R + 16, top + 6); x.closePath(); x.clip();
  x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 2; for (let yy = top - rh + 16; yy < top + 6; yy += 12) { x.setLineDash([6, 6]); x.beginPath(); x.moveTo(L - 20, yy); x.lineTo(R + 20, yy); x.stroke(); } x.setLineDash([]);
  x.restore();
  // thick icing snow along both roof edges with drips
  x.strokeStyle = ICING; x.lineWidth = 9; x.lineCap = 'round'; x.lineJoin = 'round';
  x.beginPath(); x.moveTo(L - 16, top + 6); x.lineTo(cx, top - rh); x.lineTo(R + 16, top + 6); x.stroke();
  for (let i = 1; i < 6; i++) { const k = i / 6;
    [[lerp(L - 16, cx, k), lerp(top + 6, top - rh, k)], [lerp(R + 16, cx, k), lerp(top + 6, top - rh, k)]].forEach(([px, py], j) => {
      const len = 6 + 7 * hash(i * 3 + j + o * 10); rrect(px - 3, py, 6, len, 3, ICING);
      C.circ(px + (j ? -6 : 6), py - 6, 3.4, CANDY[(i + j * 2 + o) % CANDY.length]); }); }
  C.circ(cx, top - rh - 2, 7, '#ef6f86'); C.circ(cx - 2, top - rh - 4, 2.4, 'rgba(255,255,255,.8)');
  // windows + door
  wins.forEach((wn, i) => windowLit(cx + wn.dx, top + wn.dy, wn.w, wn.h, t, o + i, wn.who));
  door(cx + dox, GY, open, dcol);
  // gumdrop bushes at the base
  [[L - 8, 1], [R + 8, 3]].forEach(([px, ci]) => { x.fillStyle = CANDY[(ci + o) % CANDY.length]; x.beginPath(); x.moveTo(px - 11, GY + 2); x.quadraticCurveTo(px - 10, GY - 18, px, GY - 18); x.quadraticCurveTo(px + 10, GY - 18, px + 11, GY + 2); x.closePath(); x.fill();
    C.circ(px - 3, GY - 12, 2.4, 'rgba(255,255,255,.6)'); });
}
// window people
const whoWaver = (cx, by, t) => { const wave = pulse(t, 40, 6, 7);
  x.save(); x.translate(cx, by); rrect(-14, -14, 28, 22, 8, COOKIE);
  x.save(); x.translate(12, -12); x.rotate(-.6 - wave * 1.4 + wave * .3 * Math.sin(t * 7)); rrect(-4, -18, 8, 18, 4, COOKIE); x.restore();
  C.circ(-3, -6, 2, '#ef6f86'); gbHead(0, -26, 12, t, 1); x.restore(); };
const whoBow = (cx, by, t) => { const wave = pulse(t, 48, 30, 7), sway = .06 * ph(t, 24);
  x.save(); x.translate(cx, by); x.rotate(sway); rrect(-14, -14, 28, 22, 8, COOKIE);
  x.save(); x.translate(-12, -12); x.rotate(.6 + wave * 1.4 - wave * .3 * Math.sin(t * 7)); rrect(-4, -18, 8, 18, 4, COOKIE); x.restore();
  C.circ(3, -6, 2, '#7fcf9f'); gbHead(0, -26, 12, t, 2, { bow: '#ef6f86' }); x.restore(); };
const whoMug = (cx, by, t) => { const sip = pulse(t, 30, 12, 4);
  x.save(); x.translate(cx, by); rrect(-14, -14, 28, 22, 8, COOKIE);
  gbHead(0, -26 + sip * 1.5, 12, t, 3, { hat: '#8fb6ec', sleepy: sip > .4 });
  const my = -8 - sip * 6; rrect(4, my - 10, 14, 13, 3, '#8fb6ec'); x.strokeStyle = '#8fb6ec'; x.lineWidth = 2.4; x.beginPath(); x.arc(18, my - 4, 4, -1.2, 1.2); x.stroke();
  rrect(5, my - 12, 12, 4, 2, ICING);
  for (let k = 0; k < 2; k++) { const u = frac(k / 2 + 30 * t / P); C.circ(10 + 3 * Math.sin(u * 6 + k), my - 14 - u * 14, 2 + u * 2, `rgba(255,255,255,${(.6 * Math.sin(Math.PI * u)).toFixed(3)})`); }
  x.restore(); };
const whoBaby = (cx, by, t) => { const yawn = pulse(t, 60, 40, 4);
  x.save(); x.translate(cx, by); rrect(-11, -10, 22, 18, 7, COOKIE); rrect(-13, -6, 26, 14, 6, '#c49be6');
  gbHead(0, -20, 10, t, 4, { sleepy: true, yawn, hat: '#7fcf9f' }); x.restore(); };

const HOUSES = [
  { cx: 120, w: 118, h: 96, rh: 62, roof: '#f3a9bf', dox: 28, dcol: '#7fcf9f', o: 0, wins: [{ dx: -48, dy: 22, w: 46, h: 44, who: whoWaver }] },
  { cx: 330, w: 140, h: 120, rh: 70, roof: '#a9dcc7', dox: -34, dcol: '#ef6f86', o: 1, wins: [{ dx: -10, dy: 18, w: 48, h: 44, who: whoBow }, { dx: 44, dy: 18, w: 0, h: 0 }] },
  { cx: 646, w: 124, h: 100, rh: 64, roof: '#c7b3e6', dox: 30, dcol: '#f6c95c', o: 2, wins: [{ dx: -50, dy: 22, w: 46, h: 44, who: whoMug }] },
  { cx: 840, w: 112, h: 92, rh: 60, roof: '#f6d58e', dox: -26, dcol: '#8fb6ec', o: 3, wins: [{ dx: 2, dy: 20, w: 42, h: 40, who: whoBaby }] },
];
HOUSES[1].wins = [{ dx: -6, dy: 20, w: 52, h: 46, who: whoBow }];

// ---------- frosted pine with twinkling lights ----------
function pine(px, gy, s, t) {
  ell(px, gy + 2, 44 * s, 6 * s, 'rgba(120,100,160,.22)');
  x.fillStyle = '#7a5a4a'; x.fillRect(px - 5 * s, gy - 14 * s, 10 * s, 15 * s);
  const tiers = [[0, 60, 44], [38, 48, 34], [72, 36, 24]];
  tiers.forEach(([dy, hw, th], i) => {
    const yb = gy - 10 * s - dy * s;
    x.fillStyle = ['#5f9a86', '#69a690', '#74b29b'][i]; x.beginPath(); x.moveTo(px - hw * s, yb); x.lineTo(px, yb - (th + 30) * s); x.lineTo(px + hw * s, yb); x.closePath(); x.fill();
    x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(px - hw * s, yb); for (let k = 0; k <= 6; k++) x.quadraticCurveTo(px - hw * s + (k - .5) * hw * s / 3, yb + 6 * s, px - hw * s + k * hw * s / 3, yb - 3 * s); x.lineTo(px + hw * s, yb - 6 * s); x.lineTo(px, yb - 20 * s); x.closePath(); x.fill();
  });
  for (let i = 0; i < 16; i++) { const tier = i % 3, k = hash(i + 50) * 2 - 1, yb = gy - 10 * s - tiers[tier][0] * s - (8 + hash(i + 60) * (tiers[tier][2])) * s;
    const half = tiers[tier][1] * s * (1 - (gy - 10 * s - tiers[tier][0] * s - yb) / ((tiers[tier][2] + 30) * s)) * .85;
    const lx = px + k * half, a = .5 + .5 * ph(t, 10 + (i % 5) * 2, i);
    glow(lx, yb, 7, ['255,140,160', '255,220,120', '150,200,255', '170,240,190'][i % 4], .6 * a); C.circ(lx, yb, 2.2, CANDY[i % 4]); }
  // golden star with a sleepy face
  const sy = gy - 10 * s - 136 * s; glow(px, sy, 26, '255,230,140', .5 + .2 * ph(t, 8));
  x.fillStyle = '#ffd96a'; x.beginPath(); for (let k = 0; k < 10; k++) { const r = (k % 2 ? 6 : 14) * s, a = -Math.PI / 2 + k * Math.PI / 5; x.lineTo(px + r * Math.cos(a), sy + r * Math.sin(a)); } x.closePath(); x.fill();
  eye(px - 3.5 * s, sy, 1.6 * s, t, 9, 8); eye(px + 3.5 * s, sy, 1.6 * s, t, 9.01, 8); smile(px, sy + 3 * s, 2.4 * s, 1.1);
}
// ---------- candy-cane lamp post ----------
function lamp(px, gy, t, o) {
  x.save(); x.lineCap = 'round';
  x.strokeStyle = '#ffffff'; x.lineWidth = 7; x.beginPath(); x.moveTo(px, gy); x.lineTo(px, gy - 74); x.arc(px + 12, gy - 74, 12, Math.PI, 0); x.stroke();
  x.strokeStyle = '#ef6f86'; x.lineWidth = 7; x.setLineDash([6, 7]); x.lineDashOffset = 0; x.beginPath(); x.moveTo(px, gy); x.lineTo(px, gy - 74); x.arc(px + 12, gy - 74, 12, Math.PI, 0); x.stroke(); x.setLineDash([]);
  x.restore();
  const lg = .8 + .2 * ph(t, 12, o);
  glow(px + 24, gy - 62, 40, '255,226,150', .5 * lg);
  rrect(px + 17, gy - 70, 14, 16, 4, '#fff1b8'); x.strokeStyle = '#ef6f86'; x.lineWidth = 2; C.rr(px + 17, gy - 70, 14, 16, 4); x.stroke();
  ell(px, gy + 1, 12, 3, 'rgba(120,100,160,.25)');
}

// ---------- Toet's cookie deliveries (two per loop) ----------
const S = .5;
const DELIV = [{ t0: 8, house: 1 }, { t0: 128, house: 2 }];
function delivery(t) {
  for (const d of DELIV) {
    const u = t - d.t0; if (u < 0 || u > 70) continue;
    const hs = HOUSES[d.house], doorX = hs.cx + hs.dox;
    const stopX = doorX + 10;                               // Toet's centre when parked (box under the door)
    let px, moving;
    if (u < 22) { px = lerp(-140, stopX, sstep(u / 22)); moving = u < 20; }
    else if (u < 44) { px = stopX; moving = false; }
    else { px = lerp(stopX, W + 180, sstep((u - 44) / 24)); moving = true; }
    return { px, moving, doorX, u, hs, d };
  }
  return null;
}
function doorOpen(t, hi) { const dl = delivery(t); if (!dl || dl.d.house !== hi) return 0; return sstep((dl.u - 29) / 1.2) * (1 - sstep((dl.u - 35) / 1.5)); }
function parcel(px, py, s, t, a = 1) {
  x.save(); x.globalAlpha = a; x.translate(px, py); x.scale(s, s);
  rrect(-13, -22, 26, 22, 3, '#d9a36e'); C.rr(-13, -22, 26, 22, 3); edge(1.2);
  x.fillStyle = '#ef6f86'; x.fillRect(-2.5, -22, 5, 22); x.fillRect(-13, -13, 26, 5);
  x.fillStyle = '#ef6f86'; x.beginPath(); x.ellipse(-6, -25, 6, 3.5, .5, 0, 7); x.ellipse(6, -25, 6, 3.5, -.5, 0, 7); x.fill();
  // little cookie star tag
  x.fillStyle = COOKIE; x.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 3 : 6.5, an = -Math.PI / 2 + k * Math.PI / 5; x.lineTo(8 + r * Math.cos(an), -6 + r * Math.sin(an)); } x.closePath(); x.fill();
  x.restore();
}
function toet(t) {
  const dl = delivery(t); if (!dl) return;
  const { px, moving, u, doorX } = dl;
  ell(px + 0, LANE + 2, 80, 5, 'rgba(90,70,130,.22)');
  x.save(); x.translate(px - 75 * S, LANE - 24 * S); x.scale(S, S); x.translate(-310, -(T.ROAD + 20));
  T.truck({ t: t % 3.6 + (u > 22 && u < 44 ? 0 : 0), dist: px / S, moving, bx: 310, box: '#ffd23f', happy: true, night: 1, mouth: pulse(u, 1000, 24, 1.2) + pulse(u, 1000, 37, 1.2) });
  x.restore();
  // parcel: sits in the box, hops to the doorstep, slides in through the open door
  const boxX = px + (25 - 75) * S, boxY = LANE + (-120 - 24) * S;
  if (u < 26) parcel(boxX, boxY + 2, .8, t);
  else if (u < 30) { const k = sstep((u - 26) / 3.4), hx = lerp(boxX, doorX, k), hy = lerp(boxY, GY, k) - Math.sin(Math.PI * clamp((u - 26) / 3.4)) * 40; parcel(hx, hy, .8, t); }
  else if (u < 33.5) { const k = sstep((u - 31) / 2.2); parcel(doorX, GY - k * 4, .8 * (1 - .4 * k), t, 1 - k); }
  // a little heart floats up from the doorway
  const hk = (u - 33) / 5; if (hk > 0 && hk < 1) { const hy = GY - 44 - hk * 50, a = Math.sin(Math.PI * hk), hx = doorX + 6 * Math.sin(hk * 6);
    x.save(); x.globalAlpha = a; x.fillStyle = '#ef6f86'; x.beginPath(); x.moveTo(hx, hy + 6); x.bezierCurveTo(hx - 12, hy - 4, hx - 6, hy - 12, hx, hy - 5); x.bezierCurveTo(hx + 6, hy - 12, hx + 12, hy - 4, hx, hy + 6); x.fill(); x.restore(); }
}

// ---------- foreground: sled hill + marshmallow snowman ----------
const moundY = xx => 568 - 120 * Math.sqrt(Math.max(0, 1 - ((xx - 40) / 280) ** 2));
function sledding(t) {
  // mound
  x.fillStyle = '#fbf8ff'; x.beginPath(); x.ellipse(40, 568, 280, 120, 0, Math.PI, 0); x.fill();
  x.strokeStyle = 'rgba(180,165,215,.5)'; x.lineWidth = 2; x.beginPath(); x.ellipse(40, 568, 280, 120, 0, Math.PI * 1.02, Math.PI * 1.98); x.stroke();
  // sled run: 40-s cycle, glide down 5 s, rest 3 s, walk back up 22 s, rest 10 s
  const c = t % 40; let xx, mode, k = 0;
  if (c < 5) { k = sstep(c / 5); xx = lerp(70, 300, k); mode = 'down'; }
  else if (c < 8) { xx = 300; mode = 'rest'; }
  else if (c < 30) { k = (c - 8) / 22; xx = lerp(300, 70, sstep(k)); mode = 'up'; }
  else { xx = 70; mode = 'top'; }
  const yy = moundY(xx), dydx = (moundY(xx + 2) - moundY(xx - 2)) / 4, ang = Math.atan(dydx);
  // tracks
  x.strokeStyle = 'rgba(170,150,210,.35)'; x.lineWidth = 2; x.beginPath(); for (let q = 70; q <= 300; q += 6) { const y = moundY(q) + 1; q === 70 ? x.moveTo(q, y) : x.lineTo(q, y); } x.stroke();
  const sledAt = (sx, rider) => { const sy = moundY(sx), a = Math.atan((moundY(sx + 2) - moundY(sx - 2)) / 4);
    x.save(); x.translate(sx, sy - 1); x.rotate(a);
    x.strokeStyle = '#ef6f86'; x.lineWidth = 3; x.lineCap = 'round'; x.beginPath(); x.moveTo(-24, 0); x.lineTo(20, 0); x.quadraticCurveTo(28, 0, 28, -8); x.stroke();
    rrect(-22, -10, 42, 7, 3, '#8fb6ec'); [-12, 8].forEach(q => { x.fillStyle = '#ef6f86'; x.fillRect(q, -4, 3, 4); });
    if (rider) { const glee = mode === 'down' ? .6 + .3 * Math.sin(t * 6) : .3; gbBody(-2, -6, .62, t, 21, { sit: 1, armL: -glee * 2, armR: -glee * 2.2 }, { scarf: '#7fcf9f', btn: 1 }); }
    x.restore(); };
  if (mode === 'up') {
    // friend walks uphill (left) pulling the sled on a rope
    const fx = xx - 30, fy = moundY(fx);
    sledAt(xx, false);
    x.strokeStyle = '#c98a55'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(xx - 22, moundY(xx) - 6); x.quadraticCurveTo(xx - 26, fy - 8, fx + 6, fy - 26); x.stroke();
    x.save(); x.translate(fx, fy); x.rotate(Math.atan((moundY(fx + 2) - moundY(fx - 2)) / 4) * .5); x.scale(-1, 1);
    gbBody(0, 0, .62, t, 21, { legs: t * 4, armR: -1.0, armL: .2 * Math.sin(t * 4) }, { scarf: '#7fcf9f', btn: 1 }); x.restore();
  } else sledAt(xx, true);
  void ang;
}
function snowmanScene(t) {
  ell(842, 532, 120, 26, '#fbf8ff');
  const sx = 878, sy = 528;
  ell(sx, sy + 2, 32, 5, 'rgba(120,100,160,.25)');
  // marshmallow snowman: three soft cylinders
  const mm = (cy, w, h) => { rrect(sx - w / 2, cy - h, w, h, w * .3, '#fffdfb'); C.rr(sx - w / 2, cy - h, w, h, w * .3); edge(1.2, 'rgba(180,160,200,.7)'); ell(sx, cy - h + 3, w / 2 - 2, 3, 'rgba(240,226,246,.9)'); };
  mm(sy, 46, 34); mm(sy - 32, 38, 28); mm(sy - 58, 30, 26);
  [sy - 22, sy - 12].forEach(yy => C.circ(sx, yy, 3, '#ef6f86')); C.circ(sx, sy - 46, 3, '#7fcf9f');
  const hy = sy - 72;
  eye(sx - 6, hy, 2.4, t, 13, 8); eye(sx + 6, hy, 2.4, t, 13.01, 8);
  x.fillStyle = '#f6a04c'; x.beginPath(); x.moveTo(sx, hy + 3); x.lineTo(sx + 12, hy + 6); x.lineTo(sx, hy + 8); x.closePath(); x.fill();
  smile(sx, hy + 9, 4, 1.4); cheek(sx - 10, hy + 7, 2.6); cheek(sx + 10, hy + 7, 2.6);
  // pretzel-stick arms
  x.strokeStyle = '#a8643a'; x.lineWidth = 3; x.lineCap = 'round'; const wv = .15 * ph(t, 20);
  x.beginPath(); x.moveTo(sx - 18, sy - 46); x.lineTo(sx - 38, sy - 58 + wv * 20); x.moveTo(sx + 18, sy - 46); x.lineTo(sx + 38, sy - 60 - wv * 20); x.stroke();
  // friend lifts the gumdrop hat, fixes it and puts it back (30-s cycle)
  const c = t % 30, lift = c > 10 && c < 18 ? Math.sin(Math.PI * (c - 10) / 8) : 0, tilt = c > 18 && c < 22 ? .15 * Math.sin(Math.PI * (c - 18) / 4) : 0;
  const fx = 818, fy = 530;
  gbBody(fx, fy, .78, t, 31, { armR: -1.2 - lift * .9, armL: .1 + .1 * ph(t, 40), legs: 0 }, { bow: '#c49be6', btn: 3 });
  x.save(); x.translate(sx, sy - 84 - lift * 18); x.rotate(tilt - lift * .2);
  x.fillStyle = '#ef6f86'; x.beginPath(); x.moveTo(-14, 0); x.quadraticCurveTo(-12, -22, 0, -22); x.quadraticCurveTo(12, -22, 14, 0); x.closePath(); x.fill();
  C.circ(-4, -14, 2.4, 'rgba(255,255,255,.55)'); for (let k = 0; k < 6; k++) C.circ(-9 + hash(k + 3) * 18, -3 - hash(k + 9) * 15, 1, 'rgba(255,255,255,.8)');
  x.restore();
}
// ---------- lane + front snow ----------
function lane() {
  x.fillStyle = '#e6def3'; x.beginPath(); x.moveTo(0, 402); x.lineTo(W, 402); x.lineTo(W, 466); x.lineTo(0, 466); x.closePath(); x.fill();
  x.strokeStyle = 'rgba(180,165,215,.45)'; x.lineWidth = 2; [418, 458].forEach(yy => { x.beginPath(); x.moveTo(0, yy); for (let px = 0; px <= W; px += 20) x.lineTo(px, yy + 1.5 * Math.sin(px / 33)); x.stroke(); });
  // cookie-stone border on the house side
  for (let i = 0; i < 30; i++) { const px = i * 33 + 10; ell(px, 400, 12, 5, i % 2 ? '#d9a36e' : '#cf9060'); ell(px, 398, 8, 2, 'rgba(255,250,242,.8)'); }
  x.fillStyle = '#f6f2fc'; x.beginPath(); x.moveTo(0, 466); for (let px = 0; px <= W; px += 16) x.lineTo(px, 466 + 4 * Math.sin(px / 41)); x.lineTo(W, H); x.lineTo(0, H); x.closePath(); x.fill();
}
// ---------- snowfall (periodic) ----------
function snow(t, front) {
  const n = front ? 22 : 44;
  for (let i = 0; i < n; i++) { const sp = (front ? 5 : 3) + (i % 3), r = front ? 2.2 + hash(i + 9) * 1.6 : 1 + hash(i + 19) * 1.1;
    const py = frac(hash(i + (front ? 500 : 600)) + sp * t / P) * (H + 20) - 10;
    const px = frac(hash(i + (front ? 520 : 620)) + (front ? 1 : 0) * t / P) * (W + 40) - 20 + 12 * ph(t, 12 + (i % 4) * 4, i);
    C.circ(px, py, r, `rgba(255,255,255,${front ? .85 : .6})`); }
}

function draw(t0) {
  const lt = t0, t = TB ? +(process.env.STILL || 0) % P : (t0 + T0) % P;
  const lift = process.env.SUBSCRIBE ? 96 * sstep((lt - (DUR - 9.5)) / 3) : 0;
  x.save();
  sky(t);
  x.save(); if (lift) x.translate(0, -lift);
  farHills(t); snow(t, false);
  HOUSES.forEach((hs, i) => { if (i === 2) pine(484, GY + 4, 1, t); house(hs, t, doorOpen(t, i)); });
  [222, 560, 744].forEach((px, i) => lamp(px, GY + 12, t, i));
  lane();
  toet(t);
  sledding(t);
  snowmanScene(t);
  snow(t, true);
  x.restore();
  x.restore();
  const fin = process.env.FADE || process.env.FADEIN, fout = process.env.FADE || process.env.FADEOUT;
  const f = Math.max(fin ? clamp(1 - lt / 3) : 0, fout ? clamp((lt - (DUR - 6)) / 6) : 0);
  if (f > 0) { x.fillStyle = `rgba(0,0,0,${f})`; x.fillRect(0, 0, W, H); }
}
if (require.main === module) C.run(draw, DUR, {});
