// Daily B&W sensory #28: Snow Day – friendly white winter figures with happy faces on black:
// a snowman with a fluttering striped scarf waving a twig arm, a big smiling snowflake slowly turning with tiny flakes circling it,
// a pair of mittens on a string swinging (one with a heart, one with stripes), a bunny on a little sled gliding down and back up a slope,
// a bobble hat whose pompom bounces, a cocoa mug with steam curls and two bobbing marshmallows, an ice skate drawing a figure-eight,
// a snow globe with a tiny house and swirling flakes, a cosy cottage with a smoking chimney and windows switching on and off,
// and a puppy in earmuffs catching snowflakes on its tongue.
// Background: soft snowy hills with little pine outlines, twinkling stars, gently falling snowflakes.
// Outro: the snowman asleep with his hat tipped over one eye, under a crescent moon, z z z.
// All figures are new drawings for this video (own design, no existing characters). Everything periodic in P = 240 s.
const C = require('../lib/common'), L = require('../lib/bwlong');
const { x } = C;
const { per, TAU, WH, BK, dot, ell, line, eye, smile, hash } = L;
const P = L.P;

const sleepyEye = (cx, cy, r, lw = 5) => { x.beginPath(); x.arc(cx, cy, r, .2, Math.PI - .2); line(lw, BK); };
const cheek = (cx, cy, r = 7) => { x.save(); x.globalAlpha *= .45; dot(cx, cy, r, BK); x.restore(); };
const cyc = (t, n) => (((t * n / P) % 1) + 1) % 1;
const fill = (col = WH) => { x.fillStyle = col; x.fill(); };
const outline = (lw = 5) => { x.lineWidth = lw; x.strokeStyle = BK; x.lineJoin = 'round'; x.stroke(); };
const oval = (cx, cy, rx, ry, rot = 0, lw = 5) => { ell(cx, cy, rx, ry, WH, rot); x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, TAU); outline(lw); };
const disc = (cx, cy, r, lw = 5) => { dot(cx, cy, r); x.beginPath(); x.arc(cx, cy, r, 0, TAU); outline(lw); };
const face = (cx, cy, s, t, ph) => { eye(cx - 14 * s, cy - 4 * s, 6 * s, t, ph); eye(cx + 14 * s, cy - 4 * s, 6 * s, t, ph + .25);
  smile(cx, cy + 6 * s, 9 * s, 4 * s); cheek(cx - 26 * s, cy + 8 * s, 5 * s); cheek(cx + 26 * s, cy + 8 * s, 5 * s); };
const zzz = (t, px, py, n = 3) => { for (let i = 0; i < n; i++) { const k = cyc(t + i * 80 / n, 60); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
  x.font = C.FONT(24 + i * 7); x.fillStyle = WH; x.textAlign = 'center'; x.fillText('z', px + k * 24, py - k * 70); x.restore(); } };
const rrect = (x0, y0, w, h, r) => { x.beginPath(); x.moveTo(x0 + r, y0); x.arcTo(x0 + w, y0, x0 + w, y0 + h, r); x.arcTo(x0 + w, y0 + h, x0, y0 + h, r); x.arcTo(x0, y0 + h, x0, y0, r); x.arcTo(x0, y0, x0 + w, y0, r); x.closePath(); };
function flake(cx, cy, r, rot, lw = 4, col = WH) {
  x.save(); x.translate(cx, cy); x.rotate(rot);
  for (let i = 0; i < 6; i++) { x.rotate(TAU / 6); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -r); x.moveTo(0, -r * .55); x.lineTo(-r * .3, -r * .82); x.moveTo(0, -r * .55); x.lineTo(r * .3, -r * .82); line(lw, col); }
  x.restore();
}

// snowman body (used by fig 1 and the outro)
function snowmanBody(t, sleepy = false) {
  disc(0, 60, 74); disc(0, -30, 54);
  [-50, -20, 10].forEach((d, i) => dot(0, 30 + i * 28 - 20 + (i ? 0 : 6), 6, BK));
  // head
  x.save(); x.translate(0, -112);
  disc(0, 0, 44);
  if (sleepy) { sleepyEye(-15, -8, 7, 4); sleepyEye(15, -8, 7, 4); } else { eye(-15, -8, 7, t, .2); eye(15, -8, 7, t, .45); }
  // carrot nose (white with black outline + stripes)
  x.beginPath(); x.moveTo(-2, 0); x.lineTo(34, 8); x.lineTo(-2, 10); x.closePath(); fill(); outline(3.5);
  x.beginPath(); x.moveTo(10, 2); x.lineTo(10, 9); x.moveTo(20, 4); x.lineTo(20, 9); line(2.5, BK);
  [-14, -7, 0, 7, 14].forEach((d, i) => dot(d, 24 + Math.abs(d) * -.25, 3, BK));
  cheek(-28, 12, 6); cheek(28, 12, 6);
  x.restore();
}
function topHat(cx, cy, rot = 0) {
  x.save(); x.translate(cx, cy); x.rotate(rot);
  rrect(-48, -6, 96, 14, 6); fill(); outline(4);
  rrect(-32, -64, 64, 60, 6); fill(); outline(4);
  x.fillStyle = BK; x.fillRect(-30, -22, 60, 12);
  x.restore();
}
// 1. snowman with a fluttering scarf, waving a twig arm
function snowman(t) {
  // twig arms
  x.save(); x.translate(-50, -40); x.rotate(-.5); x.beginPath(); x.moveTo(0, 0); x.lineTo(-70, -10); x.moveTo(-46, -6); x.lineTo(-60, -26); line(7); x.beginPath(); x.moveTo(0, 0); x.lineTo(-70, -10); x.moveTo(-46, -6); x.lineTo(-60, -26); line(3, BK); x.restore();
  x.save(); x.translate(50, -40); x.rotate(-.9 + per(t, 40) * .4); x.beginPath(); x.moveTo(0, 0); x.lineTo(72, 0); x.moveTo(48, 0); x.lineTo(62, -18); x.moveTo(60, 0); x.lineTo(76, 12); line(7); x.beginPath(); x.moveTo(0, 0); x.lineTo(72, 0); x.moveTo(48, 0); x.lineTo(62, -18); x.moveTo(60, 0); x.lineTo(76, 12); line(3, BK); x.restore();
  snowmanBody(t);
  // striped scarf: band + fluttering tail
  rrect(-50, -78, 100, 22, 10); fill(); outline(4);
  for (let k = 0; k < 4; k++) { x.fillStyle = BK; x.fillRect(-36 + k * 22, -76, 8, 18); }
  const fl = per(t, 30);
  x.beginPath(); x.moveTo(26, -64); x.quadraticCurveTo(70, -60 + fl * 10, 96, -44 + fl * 16); x.lineTo(90, -26 + fl * 16); x.quadraticCurveTo(64, -40 + fl * 8, 30, -48); x.closePath(); fill(); outline(4);
  [[46, -56], [66, -50], [84, -40]].forEach(([a, b], i) => { x.beginPath(); x.moveTo(a, b + fl * (4 + i * 4) - 6); x.lineTo(a + 4, b + fl * (4 + i * 4) + 8); line(5, BK); });
  topHat(0, -150, per(t, 20) * .05);
}
// 2. big smiling snowflake, slowly turning, tiny flakes circling
function bigFlake(t) {
  const rot = TAU * cyc(t, 4) / 6;
  x.save(); x.translate(0, 0); x.rotate(rot);
  for (let i = 0; i < 6; i++) { x.rotate(TAU / 6); x.beginPath(); x.moveTo(0, -20); x.lineTo(0, -118); x.moveTo(0, -66); x.lineTo(-36, -98); x.moveTo(0, -66); x.lineTo(36, -98); line(10); }
  x.restore();
  disc(0, 0, 42); face(0, 2, 1.1, t, 1.2);
  for (let i = 0; i < 5; i++) { const a = TAU * (cyc(t, 6) + i / 5), r = 150 + per(t + i * 20, 12) * 8;
    flake(Math.cos(a) * r, Math.sin(a) * r * .7, 13, -a, 3); }
}
// mitten shape (thumb to the left), used by fig 3
function mitten(t, deco, ph) {
  x.beginPath(); x.moveTo(-34, 70); x.lineTo(-38, -10);
  x.bezierCurveTo(-60, -10, -70, -46, -50, -54); x.bezierCurveTo(-40, -58, -34, -46, -34, -38);
  x.bezierCurveTo(-36, -80, 40, -86, 40, -30); x.lineTo(38, 70); x.closePath(); fill(); outline(5);
  rrect(-42, 60, 88, 32, 10); fill(); outline(5);
  for (let k = 0; k < 6; k++) { x.beginPath(); x.moveTo(-32 + k * 14, 64); x.lineTo(-32 + k * 14, 88); line(4, BK); }
  if (deco === 'heart') { x.save(); x.translate(4, 34); x.scale(1.4, 1.4); x.beginPath(); x.moveTo(0, 8); x.bezierCurveTo(-14, -2, -8, -14, 0, -6); x.bezierCurveTo(8, -14, 14, -2, 0, 8); fill(BK); x.restore(); }
  else { [20, 40].forEach(yy => { x.beginPath(); x.moveTo(-36, yy); x.lineTo(38, yy); line(7, BK); }); }
  face(4, -20, .9, t, ph);
}
// 3. a pair of mittens on a string, swinging
function mittens(t) {
  const sw = per(t, 30) * .22;
  x.beginPath(); x.moveTo(-90, -110); x.quadraticCurveTo(0, -150, 90, -110); line(5);
  x.save(); x.translate(-90, -110); x.rotate(sw); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 40); line(5); x.translate(0, 100); x.scale(.95, .95); mitten(t, 'heart', .1); x.restore();
  x.save(); x.translate(90, -110); x.rotate(-sw * .8); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 40); line(5); x.translate(0, 100); x.scale(-.95, .95); mitten(t, 'stripes', .7); x.restore();
}
// bunny (side view, facing right), used by fig 4
function bunny(t) {
  const fl = per(t, 40) * .2;
  x.save(); x.translate(-6, -56); x.rotate(-.3 + fl); oval(0, -30, 11, 32, 0, 4); ell(0, -30, 4, 22, BK); x.restore();
  x.save(); x.translate(10, -58); x.rotate(.15 - fl); oval(0, -30, 11, 32, 0, 4); ell(0, -30, 4, 22, BK); x.restore();
  oval(-14, 4, 40, 34); disc(-52, 8, 12, 4);
  disc(10, -36, 30);
  eye(20, -42, 5, t, 3.1); ell(38, -32, 5, 4, BK); x.beginPath(); x.arc(30, -26, 6, .3, Math.PI - .3); line(2.5, BK); cheek(14, -26, 5);
  oval(18, 22, 14, 9, 0, 4);
}
// 4. bunny on a sled, gliding down a slope and back
function sled(t) {
  const k = .5 - .5 * Math.cos(TAU * cyc(t, 20)), px = -70 + k * 140, sl = .18;
  x.beginPath(); x.moveTo(-160, 30 - 160 * sl + 60); x.lineTo(160, 30 + 160 * sl + 60); line(6);
  for (let i = 0; i < 5; i++) { const a = (cyc(t, 40) + i / 5) % 1; x.save(); x.globalAlpha *= 1 - a; dot(px - 60 - a * 40, 60 + px * sl - 14 - a * 20, 4); x.restore(); }
  x.save(); x.translate(px, 60 + px * sl); x.rotate(sl);
  // runners
  x.beginPath(); x.moveTo(-70, 0); x.lineTo(60, 0); x.quadraticCurveTo(84, 0, 84, -22); line(6);
  [-40, 30].forEach(a => { x.beginPath(); x.moveTo(a, 0); x.lineTo(a, -16); line(5); });
  rrect(-74, -34, 140, 20, 8); fill(); outline(4);
  for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(-50 + i * 34, -32); x.lineTo(-50 + i * 34, -16); line(3, BK); }
  x.translate(-4, -40); x.scale(.95, .95); bunny(t);
  x.restore();
}
// 5. bobble hat with stripes, a face, and a bouncing pompom
function bobbleHat(t) {
  const b = Math.abs(Math.sin(TAU * cyc(t, 40))), sq = 1 - b * .15;
  x.beginPath(); x.moveTo(-100, 40); x.bezierCurveTo(-104, -70, 104, -70, 100, 40); x.closePath(); fill(); outline(5);
  x.save(); x.beginPath(); x.moveTo(-100, 40); x.bezierCurveTo(-104, -70, 104, -70, 100, 40); x.closePath(); x.clip();
  [-38, -14].forEach(yy => { x.fillStyle = BK; x.fillRect(-110, yy, 220, 10); });
  for (let i = 0; i < 9; i++) { x.save(); x.translate(-80 + i * 20, -54); x.rotate(.8); x.fillStyle = BK; x.fillRect(-3, -3, 6, 6); x.restore(); }
  x.restore();
  rrect(-112, 30, 224, 50, 18); fill(); outline(5);
  for (let i = 0; i < 12; i++) { x.beginPath(); x.moveTo(-100 + i * 18, 36); x.lineTo(-100 + i * 18, 74); line(4, BK); }
  // face on the band area above the brim
  face(0, 6, 1.1, t, 2.2);
  // pompom (fluffy)
  const py = -78 - b * 34;
  x.save(); x.translate(0, py); x.scale(1 / sq * .98 + .02, sq);
  for (let i = 0; i < 10; i++) { const a = i * TAU / 10; disc(Math.cos(a) * 22, Math.sin(a) * 22, 14, 3.5); }
  dot(0, 0, 24); x.restore();
}
// 6. cocoa mug with steam curls and two bobbing marshmallows
function cocoa(t) {
  for (let i = 0; i < 3; i++) { const k = cyc(t + i * 26, 30); x.save(); x.globalAlpha *= Math.sin(Math.PI * k) * .9;
    const sx = -40 + i * 40; x.beginPath(); x.moveTo(sx, -70 - k * 40);
    for (let j = 1; j <= 10; j++) x.lineTo(sx + Math.sin(j * .9 + k * 8 + i) * 10, -70 - k * 40 - j * 8);
    line(6); x.restore(); }
  // handle
  x.beginPath(); x.arc(92, 20, 38, -Math.PI / 2, Math.PI / 2); line(22); x.beginPath(); x.arc(92, 20, 38, -Math.PI / 2, Math.PI / 2); line(10, BK);
  // mug
  x.beginPath(); x.moveTo(-90, -50); x.lineTo(-80, 90); x.quadraticCurveTo(-78, 100, -66, 100); x.lineTo(66, 100); x.quadraticCurveTo(78, 100, 80, 90); x.lineTo(90, -50); x.closePath(); fill(); outline(5);
  ell(0, -50, 90, 16, WH); x.beginPath(); x.ellipse(0, -50, 90, 16, 0, 0, TAU); outline(5);
  ell(0, -48, 78, 10, BK);
  // marshmallows bobbing on the cocoa
  [[-32, 0], [26, 1]].forEach(([mx, i]) => { const by = per(t + i * 30, 30) * 4; x.save(); x.translate(mx, -54 + by); x.rotate(i ? .3 : -.2);
    rrect(-16, -12, 32, 22, 6); fill(); outline(3.5); x.restore(); });
  // heart pattern + face
  [[-60, 70], [60, 70]].forEach(([a, b]) => { x.save(); x.translate(a, b); x.beginPath(); x.moveTo(0, 6); x.bezierCurveTo(-10, -2, -6, -10, 0, -4); x.bezierCurveTo(6, -10, 10, -2, 0, 6); fill(BK); x.restore(); });
  face(0, 26, 1.2, t, 3.4);
}
// 7. ice skate gliding and drawing a figure-eight
function skate(t) {
  const a = TAU * cyc(t, 12), px = Math.sin(a) * 110, py = Math.sin(2 * a) * 40 + 70;
  // trail of the figure eight (dotted, behind the skate)
  for (let i = 1; i < 26; i++) { const b = a - i * .12, tx = Math.sin(b) * 110, ty = Math.sin(2 * b) * 40 + 70 + 40; x.save(); x.globalAlpha *= 1 - i / 26; dot(tx, ty, 3.5); x.restore(); }
  const dir = Math.cos(a) >= 0 ? 1 : -1;
  x.save(); x.translate(px, py - 30); x.scale(dir * .9, .9);
  // blade
  x.beginPath(); x.moveTo(-70, 70); x.lineTo(70, 70); x.quadraticCurveTo(96, 70, 92, 48); line(7);
  [-46, 40].forEach(b => { x.beginPath(); x.moveTo(b, 70); x.lineTo(b, 52); line(6); });
  // boot
  x.beginPath(); x.moveTo(-64, 52); x.lineTo(-60, -70); x.quadraticCurveTo(-58, -86, -40, -86); x.lineTo(0, -86); x.quadraticCurveTo(10, -86, 10, -74);
  x.lineTo(10, -10); x.quadraticCurveTo(70, -6, 76, 30); x.lineTo(76, 52); x.closePath(); fill(); outline(5);
  for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(-20, -62 + i * 16); x.lineTo(6, -56 + i * 16); x.moveTo(-20, -56 + i * 16); x.lineTo(6, -62 + i * 16); line(3, BK); }
  rrect(-66, -92, 82, 18, 8); fill(); outline(4);
  for (let i = 0; i < 5; i++) dot(-52 + i * 16, -83, 3.5, BK);
  face(-30, 8, .9, t, 4.4);
  x.restore();
}
// 8. snow globe with a tiny house and swirling flakes
function snowGlobe(t) {
  // base
  x.beginPath(); x.moveTo(-96, 80); x.lineTo(-80, 40); x.lineTo(80, 40); x.lineTo(96, 80); x.quadraticCurveTo(96, 96, 80, 96); x.lineTo(-80, 96); x.quadraticCurveTo(-96, 96, -96, 80); x.closePath(); fill(); outline(5);
  face(0, 66, .9, t, 5.1);
  // glass
  x.beginPath(); x.arc(0, -40, 100, 0, TAU); fill(BK); x.beginPath(); x.arc(0, -40, 100, 0, TAU); line(7);
  x.save(); x.beginPath(); x.arc(0, -40, 96, 0, TAU); x.clip();
  // snowy ground + tiny house + little tree
  ell(0, 46, 110, 40, WH);
  x.beginPath(); x.moveTo(-40, 20); x.lineTo(-40, -22); x.lineTo(10, -22); x.lineTo(10, 20); x.closePath(); fill(); outline(4);
  x.beginPath(); x.moveTo(-50, -20); x.lineTo(-15, -54); x.lineTo(20, -20); x.closePath(); fill(); outline(4);
  rrect(-30, -12, 14, 14, 2); fill(BK); rrect(-8, -2, 12, 22, 3); fill(BK);
  x.beginPath(); x.moveTo(52, 22); x.lineTo(36, 22); x.lineTo(52, -26); x.lineTo(68, 22); x.closePath(); fill(); outline(4);
  for (let i = 0; i < 18; i++) { const a = TAU * (cyc(t, 8) * (i % 2 ? 1 : -1) + hash(i) ), r = 20 + hash(i + 4) * 70, yy = -40 + Math.sin(a) * r * .8;
    dot(Math.cos(a) * r, yy + (per(t + i * 9, 20) * 6), 2.8 + hash(i + 2) * 2); }
  x.restore();
  // shine
  x.beginPath(); x.arc(0, -40, 82, Math.PI * 1.1, Math.PI * 1.35); line(6);
}
// 9. cosy cottage with a smoking chimney and windows switching on and off
function cottage(t) {
  for (let i = 0; i < 3; i++) { const k = cyc(t + i * 20, 20); x.save(); x.globalAlpha *= Math.sin(Math.PI * k);
    disc(60 + Math.sin(k * 6 + i) * 10 + k * 20, -120 - k * 70, 10 + k * 14, 3.5); x.restore(); }
  x.beginPath(); x.moveTo(48, -110); x.lineTo(48, -60); x.lineTo(78, -40); x.lineTo(78, -110); x.closePath(); fill(); outline(4);
  rrect(42, -118, 42, 12, 4); fill(); outline(4);
  // house
  x.beginPath(); x.moveTo(-100, 90); x.lineTo(-100, -10); x.lineTo(100, -10); x.lineTo(100, 90); x.closePath(); fill(); outline(5);
  for (let r = 0; r < 4; r++) { x.beginPath(); x.moveTo(-100, 10 + r * 22); x.lineTo(100, 10 + r * 22); line(2.5, BK); }
  // snowy roof
  x.beginPath(); x.moveTo(-124, -4); x.lineTo(0, -104); x.lineTo(124, -4); x.closePath(); fill(); outline(5);
  x.beginPath(); x.moveTo(-124, -4); for (let i = 0; i <= 8; i++) x.quadraticCurveTo(-124 + i * 31 - 15, 14, -124 + i * 31, -4); line(5, BK);
  // windows (light switches: lit = white with black cross, dark = black)
  [[-66, 10], [42, 10]].forEach(([wx, wy], i) => { const on = per(t + i * 40, 10) > -.2;
    rrect(wx, wy, 34, 34, 4); fill(on ? WH : BK); outline(4); x.beginPath(); x.moveTo(wx + 17, wy); x.lineTo(wx + 17, wy + 34); x.moveTo(wx, wy + 17); x.lineTo(wx + 34, wy + 17); line(3, on ? BK : WH); });
  // door with a wreath
  rrect(-18, 26, 40, 64, 18); fill(BK); disc(2, 46, 9, 3);
  // face under the roof
  face(0, -40, .85, t, 6.2);
  // icicles
  for (let i = 0; i < 6; i++) { const ix = -96 + i * 38, l = 14 + (i % 3) * 6 + per(t + i * 10, 6) * 2; x.beginPath(); x.moveTo(ix - 5, -8); x.lineTo(ix, -8 + l + 10); x.lineTo(ix + 5, -8); x.closePath(); fill(); outline(2.5); }
}
// 10. puppy in earmuffs catching snowflakes on its tongue
function puppy(t) {
  // falling flakes towards the tongue
  for (let i = 0; i < 3; i++) { const k = cyc(t + i * 27, 30); x.save(); x.globalAlpha *= Math.min(1, (1 - k) * 4);
    flake(-30 + i * 34 + Math.sin(k * 6 + i) * 18, -170 + k * 150, 10, k * 4, 3); x.restore(); }
  // body
  oval(0, 90, 70, 44);
  oval(-40, 122, 18, 12, 0, 4); oval(40, 122, 18, 12, 0, 4);
  x.beginPath(); x.moveTo(64, 80); x.quadraticCurveTo(100, 60 + per(t, 60) * 14, 96, 40); line(14); x.beginPath(); x.moveTo(64, 80); x.quadraticCurveTo(100, 60 + per(t, 60) * 14, 96, 40); line(5, BK);
  // head tilted up
  x.save(); x.translate(0, 0); x.rotate(-.12 + per(t, 20) * .05);
  // floppy ears under the muffs
  oval(-62, 18, 20, 38, .3, 4); oval(62, 18, 20, 38, -.3, 4);
  disc(0, 0, 66);
  // earmuffs: band over the head + two fluffy muffs
  x.beginPath(); x.arc(0, 0, 76, Math.PI * 1.08, Math.PI * 1.92); line(16); x.beginPath(); x.arc(0, 0, 76, Math.PI * 1.08, Math.PI * 1.92); line(6, BK);
  [-70, 70].forEach(mx => { for (let i = 0; i < 8; i++) { const a = i * TAU / 8; disc(mx + Math.cos(a) * 14, -10 + Math.sin(a) * 14, 11, 3); } dot(mx, -10, 18); });
  // spot over one eye
  ell(22, -16, 20, 16, BK);
  eye(-22, -14, 7, t, 7.3); dot(22, -14, 9, WH); dot(22, -14, 6, BK); dot(20, -16, 2, WH);
  ell(0, 14, 13, 9, BK);
  // open mouth + tongue sticking up
  x.beginPath(); x.arc(0, 30, 16, .1, Math.PI - .1); fill(BK);
  const tg = 6 + Math.abs(Math.sin(TAU * cyc(t, 30))) * 8;
  x.beginPath(); x.ellipse(0, 40 + tg * .2, 10, tg, 0, 0, TAU); fill(); outline(3); x.beginPath(); x.moveTo(0, 36); x.lineTo(0, 44 + tg * .6); line(2, BK);
  x.restore();
}

function bg(t) {
  for (let i = 0; i < 16; i++) { const tw = .5 + .5 * per(t + i * 13, 10 + (i % 4) * 4), side = i % 2 ? 1 : -1;
    const sx = 480 + side * (300 + hash(i + 91) * 160), sy = 24 + hash(i + 57) * 200;
    x.save(); x.globalAlpha *= tw; dot(sx, sy, 2.2); x.restore(); }
  // gently falling snowflakes at the sides (and a few across)
  for (let i = 0; i < 22; i++) { const k = cyc(t + i * 11, 4 + (i % 3)), side = i % 2 ? 1 : -1;
    const sx = i < 16 ? 480 + side * (290 + hash(i + 5) * 170) + Math.sin(k * TAU * 2 + i) * 16 : hash(i + 40) * 960 + Math.sin(k * TAU + i) * 20;
    const sy = -20 + k * 520;
    x.save(); x.globalAlpha *= Math.min(1, (1 - k) * 5) * (i < 16 ? .9 : .5);
    if (i % 4 === 0) flake(sx, sy, 7, k * 6, 2); else dot(sx, sy, 2.6 + hash(i) * 1.6); x.restore(); }
  // snowy hills along the bottom with little pine outlines
  x.beginPath(); x.moveTo(0, 520); x.quadraticCurveTo(120, 470, 260, 500); x.quadraticCurveTo(380, 525, 480, 505); x.quadraticCurveTo(620, 480, 740, 502); x.quadraticCurveTo(860, 522, 960, 488); line(3);
  [[60, 492, 1], [110, 488, .8], [860, 498, .9], [915, 486, 1.1]].forEach(([px, py, s], i) => { x.save(); x.translate(px, py); x.scale(s, s); x.rotate(per(t + i * 7, 6) * .03);
    x.beginPath(); x.moveTo(0, -56); x.lineTo(-18, -24); x.lineTo(-10, -24); x.lineTo(-24, 0); x.lineTo(24, 0); x.lineTo(10, -24); x.lineTo(18, -24); x.closePath(); line(3);
    x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 10); line(3); x.restore(); });
}

// outro: the snowman asleep, hat tipped over one eye, under a crescent moon
function sleepyEnd(t) {
  const br = per(t, 8);
  x.save(); x.translate(210, -170); x.beginPath(); x.arc(0, 0, 46, .6, TAU - .6 + .001); x.arc(22, -10, 38, TAU - .9, .9, true); x.closePath(); fill(); sleepyEye(-18, 0, 7, 3.5); x.restore();
  ell(0, 150, 200, 22, WH);
  x.save(); x.translate(0, 30 + br * 2); x.scale(.9, .9);
  snowmanBody(t, true);
  // scarf
  rrect(-50, -78, 100, 22, 10); fill(); outline(4);
  for (let k = 0; k < 4; k++) { x.fillStyle = BK; x.fillRect(-36 + k * 22, -76, 8, 18); }
  x.beginPath(); x.moveTo(-30, -60); x.lineTo(-40, -10); x.lineTo(-18, -12); x.lineTo(-12, -58); x.closePath(); fill(); outline(4);
  topHat(-6, -146, -.32);
  x.restore();
  zzz(t, 110, -60);
}

const TDY = +(process.env.THUMBDY || 0);   // thumbnail only: move the figure down below the title
const up = f => t => { x.translate(0, -24 + TDY); f(t); };
L.scene({
  seed: 282,
  figs: [[t => { x.translate(0, 22); up(snowman)(t); }, .66, 'sway'], [up(bigFlake), .82, 'sway'], [up(mittens), .8, 'sway'], [up(sled), .8, 'sway'], [up(bobbleHat), .8, 'sway'],
         [up(cocoa), .8, 'sway'], [up(skate), .8, 'sway'], [up(snowGlobe), .8, 'float'], [up(cottage), .8, 'sway'], [up(puppy), .78, 'sway']],
  bg, end: up(sleepyEnd), scale: 1.3,
});
