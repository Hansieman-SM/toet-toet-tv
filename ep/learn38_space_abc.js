// Learning series – ABC #13 (learn/THEMES.md #36): Space ABC with The Big Four.
// A clear, calm winter night on the snowy savanna: The Big Four sit on a little snowy hill around a small brass telescope on a tripod,
// a soft navy sky full of twinkling stars, a big gentle moon, a slow shooting star now and then, snowy acacias far away.
// Per letter (5 s): alphabet strip at the top lights the current letter, a letter tile with little stars (upper + lower case),
// a round silver PORTHOLE window (bolts on the rim, night-blue glass) with a gently moving original space picture (everything friendly,
// most with eyes + a smile) and a word card with the coloured first letter; one of the Big Four says "A is for Astronaut!"
// (they take turns) and a soft space sound plays; a tiny copy of each picture floats down onto the snowy ledge in front (two rows).
// Letters: Astronaut, Blast-off!, Comet, Dish, Earth, Footprints, Galaxy, Helmet, Ice planet, Jupiter, Kite (a star kite in the night
// sky), Lander, Moon, Night, Orbit, Planet, Quick! (a quick shooting star), Rocket, Star, Telescope, UFO, Venus, Wish, X marks the spot,
// Yawn (a sleepy little star), Zoom! (a little moon buggy).
// Recap: 26 tiles light up one by one, "Well done!"; goodbye: the little pictures float up into the sky as stars, the friends wave
// and walk off before the subscribe pill.
// New music: spaceabc_long (lib/audio_spaceabc.py – calm starry-night tune in F: theremin-like gliding sine lead, crystal-glass
// arpeggios, breathing nebula pad, felt sub bass, stardust shaker) + new sfx sparkle / spwhoosh / spbeep.
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, ell, hash, INK } = C;

const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SEG = 5;
const CHIME = ['F5', 'G5', 'A5', 'C6', 'D6', 'F6', 'G6'];
const ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo };
const FR = { elephant: [102, .58, true], lion: [232, .62, true], rhino: [738, .62, false], buffalo: [858, .6, false] };
const ORDER = ['elephant', 'lion', 'rhino', 'buffalo'];
// ---------- helpers ----------
const st = (lw = 3.5) => { x.lineWidth = lw; x.strokeStyle = INK; x.lineJoin = 'round'; x.lineCap = 'round'; };
const box = (a, b, w, h, r, col, lw = 3.5) => { x.fillStyle = col; st(lw); rr(a, b, w, h, r); x.fill(); if (lw) x.stroke(); };
const poly = (pts, col, lw = 3) => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); if (col) { x.fillStyle = col; x.fill(); } if (lw) { st(lw); x.stroke(); } };
const line = (pts, lw = 3, col = INK) => { x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); };
const eyes = (ax, ay, bx, by, r, t, off = 0) => {
  const bl = ((t + off) % 3.7) > 3.55;
  [[ax, ay], [bx, by]].forEach(([a, b]) => { if (bl) { x.beginPath(); x.moveTo(a - r, b); x.lineTo(a + r, b); st(2.5); x.stroke(); } else { circ(a, b, r, INK); circ(a + r * .3, b - r * .35, r * .36, '#fff'); } });
};
const smile = (cx, cy, r, lw = 2.5) => { x.beginPath(); x.arc(cx, cy, r, .3, Math.PI - .3); st(lw); x.stroke(); };
const cheek = (cx, cy, r = 4) => circ(cx, cy, r, 'rgba(255,110,140,.45)');
const face = (cx, cy, s, t, off = 0) => { eyes(cx - 10 * s, cy, cx + 10 * s, cy, 4 * s, t, off); smile(cx, cy + 5 * s, 6 * s, 2.5); cheek(cx - 17 * s, cy + 6 * s, 3.5 * s); cheek(cx + 17 * s, cy + 6 * s, 3.5 * s); };
const sleepyFace = (cx, cy, s) => { [-1, 1].forEach(d => { x.beginPath(); x.arc(cx + d * 10 * s, cy, 4.5 * s, .2, Math.PI - .2); st(2.5); x.stroke(); }); smile(cx, cy + 7 * s, 5 * s, 2.3); cheek(cx - 17 * s, cy + 6 * s, 3.5 * s); cheek(cx + 17 * s, cy + 6 * s, 3.5 * s); };
function starShape(cx, cy, r, col, lw = 3, rot = 0, pts = 5) {
  x.beginPath(); for (let i = 0; i < pts * 2; i++) { const a = rot - Math.PI / 2 + i * Math.PI / pts, rr2 = i % 2 ? r * .48 : r; x.lineTo(cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2); }
  x.closePath(); x.fillStyle = col; x.fill(); if (lw) { st(lw); x.stroke(); }
}
const twinkles = (t, pts, col = '#fff3bf') => pts.forEach(([a, b, r], i) => { const k = .5 + .5 * Math.sin(t * 2.4 + i * 1.7); x.save(); x.globalAlpha *= .4 + .6 * k; starShape(a, b, r * (.8 + .3 * k), col, 0, 0, 4); x.restore(); });
function rocketBody(t, flame = 1) {   // shared little red-and-white rocket (centred, nose up)
  if (flame > 0) { const fl = 1 + Math.sin(t * 22) * .15;
    x.fillStyle = '#ffb703'; x.beginPath(); x.moveTo(-18, 56); x.quadraticCurveTo(0, 56 + 50 * fl * flame, 18, 56); x.fill();
    x.fillStyle = '#fff3bf'; x.beginPath(); x.moveTo(-9, 56); x.quadraticCurveTo(0, 56 + 28 * fl * flame, 9, 56); x.fill(); }
  poly([[-30, 20], [-52, 60], [-24, 52]], '#e63946', 3); poly([[30, 20], [52, 60], [24, 52]], '#e63946', 3);
  x.fillStyle = '#f8f9fa'; st(3.5); x.beginPath(); x.moveTo(-30, 56); x.lineTo(-30, -20); x.quadraticCurveTo(-28, -64, 0, -88); x.quadraticCurveTo(28, -64, 30, -20); x.lineTo(30, 56); x.closePath(); x.fill(); x.stroke();
  x.save(); x.clip(); x.fillStyle = '#e63946'; x.fillRect(-40, -100, 80, 36); x.restore();
  x.beginPath(); x.moveTo(-30, 56); x.lineTo(-30, -20); x.quadraticCurveTo(-28, -64, 0, -88); x.quadraticCurveTo(28, -64, 30, -20); x.lineTo(30, 56); x.closePath(); st(3.5); x.stroke();
  box(-24, 50, 48, 10, 4, '#adb5bd', 2.5);
  circ(0, -22, 16, '#74c0fc', INK, 3); circ(-5, -27, 5, 'rgba(255,255,255,.8)');
  eyes(-9, 16, 9, 16, 3.2, t, .3); smile(0, 22, 5, 2.2);
}
function planetFace(r, col, ring, t, off = 0, bands = null) {
  if (ring) { x.save(); x.rotate(-.25); x.strokeStyle = INK; x.lineWidth = 12; x.beginPath(); x.ellipse(0, 0, r * 1.6, r * .42, 0, Math.PI, Math.PI * 2); x.stroke(); x.strokeStyle = ring; x.lineWidth = 7; x.stroke(); x.restore(); }
  circ(0, 0, r, col, INK, 3.5);
  if (bands) { x.save(); x.beginPath(); x.arc(0, 0, r - 2, 0, 7); x.clip(); bands.forEach(([yy, h, c]) => { x.fillStyle = c; x.fillRect(-r, yy, 2 * r, h); }); x.restore(); circ(0, 0, r, null, INK, 3.5); }
  face(0, r * .12, r / 46, t, off);
  if (ring) { x.save(); x.rotate(-.25); x.strokeStyle = INK; x.lineWidth = 12; x.beginPath(); x.ellipse(0, 0, r * 1.6, r * .42, 0, 0, Math.PI); x.stroke(); x.strokeStyle = ring; x.lineWidth = 7; x.stroke(); x.restore(); }
}

// ---------- 26 original space pictures (centred on 0,0, inside a ±85 circle) ----------
const V = {
  astronaut(t) {   // little astronaut floating, waving
    const fl = Math.sin(t * 1.3) * 6;
    x.save(); x.translate(0, fl); x.rotate(Math.sin(t * .9) * .08);
    box(-30, 10, 60, 56, 18, '#f1f3f5'); box(-34, 54, 28, 22, 8, '#ced4da', 3); box(6, 54, 28, 22, 8, '#ced4da', 3);
    box(-14, 22, 28, 18, 5, '#4dabf7', 2.5); circ(-6, 31, 3, '#ff6b6b'); circ(6, 31, 3, '#ffd43b');
    x.save(); x.translate(30, 18); x.rotate(-1.9 + Math.sin(t * 4) * .35); box(-8, 0, 16, 40, 8, '#f1f3f5', 3); circ(0, 42, 9, '#ced4da', INK, 3); x.restore();
    x.save(); x.translate(-30, 22); x.rotate(.5); box(-8, 0, 16, 36, 8, '#f1f3f5', 3); circ(0, 38, 9, '#ced4da', INK, 3); x.restore();
    circ(0, -26, 38, '#f1f3f5', INK, 3.5); box(-28, -48, 56, 42, 20, '#a5d8ff', 3);
    x.fillStyle = '#ffd8a8'; x.beginPath(); x.ellipse(0, -26, 20, 16, 0, 0, 7); x.fill(); face(0, -30, .75, t, .4);
    circ(-16, -42, 5, 'rgba(255,255,255,.75)'); line([[0, -64], [0, -76]], 3); circ(0, -79, 5, '#ff6b6b', INK, 2);
    x.restore();
  },
  blastoff(t) {   // rocket lifting off from a puffy cloud
    const k = (t * .35) % 1, up = -k * 26;
    x.save(); x.translate(0, -4 + up); x.scale(.82, .82); rocketBody(t, 1.2); x.restore();
    [[-56, 70, 24], [-24, 78, 28], [12, 80, 30], [48, 72, 24], [-40, 56, 18], [36, 56, 18]].forEach(([a, b, r], i) => circ(a + Math.sin(t * 2 + i) * 3, b, r + Math.sin(t * 3 + i) * 2, '#f1f3f5', INK, 3));
    [[-56, 70, 24], [-24, 78, 28], [12, 80, 30], [48, 72, 24], [-40, 56, 18], [36, 56, 18]].forEach(([a, b, r], i) => circ(a + Math.sin(t * 2 + i) * 3, b, r - 2 + Math.sin(t * 3 + i) * 2, '#f8f9fa'));
  },
  comet(t) {   // smiling comet with a long sparkly tail
    x.save(); x.translate(Math.sin(t * .8) * 6, Math.cos(t * .8) * 4); x.rotate(-.5);
    const g = x.createLinearGradient(-120, 0, 0, 0); g.addColorStop(0, 'rgba(165,216,255,0)'); g.addColorStop(1, 'rgba(165,216,255,.95)');
    x.fillStyle = g; x.beginPath(); x.moveTo(10, -30); x.quadraticCurveTo(-60, -24, -130, 0); x.quadraticCurveTo(-60, 24, 10, 30); x.fill();
    for (let i = 0; i < 5; i++) { const k = (t * .6 + i / 5) % 1; starShape(-20 - k * 100, Math.sin(i * 2 + t) * 14, 7 * (1 - k), '#fff3bf', 0, 0, 4); }
    circ(22, 0, 32, '#fff3bf', INK, 3.5); x.rotate(.5); face(22 * Math.cos(.5) + 2, -22 * Math.sin(.5) + 4, .75, t, .8); x.restore();
  },
  dish(t) {   // satellite dish on a little stand, listening to the stars
    x.save(); x.translate(0, 20); box(-10, 6, 20, 46, 4, '#adb5bd'); box(-40, 50, 80, 16, 6, '#868e96');
    x.save(); x.rotate(-.5 + Math.sin(t * .8) * .12);
    x.fillStyle = '#f1f3f5'; st(3.5); x.beginPath(); x.ellipse(0, -10, 62, 22, 0, 0, Math.PI); x.lineTo(-62, -10); x.fill(); x.stroke();
    ell(0, -10, 62, 12, '#dee2e6', INK, 3); line([[0, -10], [0, -58]], 3); circ(0, -60, 7, '#ff6b6b', INK, 2.5);
    eyes(-16, 6, 16, 6, 3.4, t, 1.2); smile(0, 12, 5, 2.2);
    x.restore(); x.restore();
    for (let i = 0; i < 3; i++) { const k = (t * .9 + i / 3) % 1; x.save(); x.globalAlpha *= 1 - k; x.strokeStyle = '#ffd43b'; x.lineWidth = 3; x.beginPath(); x.arc(-34, -46, 12 + k * 30, -2.6, -1.2); x.stroke(); x.restore(); }
  },
  earth(t) {   // smiling Earth with land and a little cloud
    circ(0, 0, 66, '#4dabf7', INK, 3.5);
    x.save(); x.beginPath(); x.arc(0, 0, 64, 0, 7); x.clip(); const o = (t * 8) % 140;
    [[-60 + o, -30, 34, 22], [10 + o, 30, 40, 20], [-110 + o, 34, 30, 16], [80 + o - 140, -36, 30, 18]].forEach(([a, b, w, h]) => ell(a, b, w, h, '#69db7c', INK, 2.5));
    ell(-20 + Math.sin(t) * 6, -48, 26, 8, 'rgba(255,255,255,.9)', null); x.restore();
    circ(0, 0, 66, null, INK, 3.5); face(0, 2, .95, t, 1.5);
  },
  footprints(t) {   // footprints on the grey moon ground, one by one
    ell(0, 30, 96, 52, '#ced4da', INK, 3.5); [[-50, 18, 10], [40, 46, 8], [10, 10, 6]].forEach(([a, b, r]) => ell(a, b, r * 1.4, r * .6, '#adb5bd', null));
    const n = Math.floor((t * 1.5) % 7);
    for (let i = 0; i < Math.min(n, 5); i++) { const a = -64 + i * 32, b = 40 + (i % 2 ? -14 : 8); x.save(); x.translate(a, b); x.rotate(-.2);
      ell(0, 0, 9, 13, '#868e96', null); [-6, -2, 2, 6].forEach((d, j) => circ(d * 1.1, -16 - (j === 1 || j === 2 ? 2 : 0), 3, '#868e96')); x.restore(); }
    x.save(); x.translate(56, -40); x.rotate(.1); line([[0, 30], [0, -34]], 4, '#868e96'); box(0, -34, 40, 26, 4, '#ffd43b', 3); starShape(20, -21, 8, '#fff', 2); x.restore();
    eyes(-30, 6, -10, 6, 3.4, t, 2.2); smile(-20, 13, 5, 2.2);
  },
  galaxy(t) {   // swirling pastel galaxy with a sleepy happy centre
    x.save(); x.rotate(t * .25);
    for (let arm = 0; arm < 2; arm++) { x.save(); x.rotate(arm * Math.PI); for (let i = 0; i < 26; i++) { const a = i * .28, r = 10 + i * 2.8; circ(Math.cos(a) * r, Math.sin(a) * r * .7, 9 - i * .25, arm ? 'rgba(204,93,232,.7)' : 'rgba(116,192,252,.75)'); } x.restore(); }
    for (let i = 0; i < 10; i++) { const a = hash(i) * 7, r = 20 + hash(i + 4) * 60; starShape(Math.cos(a) * r, Math.sin(a) * r * .7, 4, '#fff', 0, 0, 4); }
    x.restore(); circ(0, 0, 26, '#fff3bf', INK, 3); face(0, 0, .55, t, 2.6);
  },
  helmet(t) {   // shiny space helmet with a reflection of stars
    box(-44, 52, 88, 22, 10, '#ced4da'); circ(0, -6, 64, '#f1f3f5', INK, 3.5);
    x.save(); x.beginPath(); x.ellipse(0, -2, 48, 40, 0, 0, 7); x.fillStyle = '#364fc7'; x.fill(); st(3); x.stroke(); x.clip();
    twinkles(t, [[-20, -20, 6], [16, -26, 5], [24, 8, 4], [-12, 14, 4]]); x.fillStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.ellipse(-22, -18, 12, 22, -.5, 0, 7); x.fill(); x.restore();
    line([[40, -58], [54, -80]], 3); circ(56, -84, 6, '#69db7c', INK, 2); box(-58, -6, 12, 26, 5, '#ff6b6b', 2.5); box(46, -6, 12, 26, 5, '#ff6b6b', 2.5);
  },
  iceplanet(t) {   // icy blue planet with snowflake sparkles
    planetFace(56, '#d0ebff', null, t, 3.1, [[-30, 10, '#a5d8ff'], [12, 12, '#e7f5ff'], [34, 10, '#a5d8ff']]);
    for (let i = 0; i < 3; i++) { const a = t * .5 + i * 2.1; x.save(); x.translate(Math.cos(a) * 80, Math.sin(a) * 56); x.rotate(t);
      for (let k = 0; k < 3; k++) { x.rotate(Math.PI / 3); line([[-9, 0], [9, 0]], 3, '#e7f5ff'); } x.restore(); }
  },
  jupiter(t) {   // big striped planet with its round spot
    planetFace(68, '#ffd8a8', null, t, 1.9, [[-56, 12, '#e8a87c'], [-30, 10, '#f4c99b'], [26, 12, '#e8a87c'], [48, 14, '#d9895b']]);
    ell(36, 34, 14, 8, '#e8590c', INK, 2.5);
  },
  kite(t) {   // a star-shaped kite flying in the night sky
    const sw = Math.sin(t * 1.4) * .15;
    x.save(); x.translate(10, -20); x.rotate(sw); starShape(0, 0, 54, '#ffd43b', 3.5, 0, 5); eyes(-12, -2, 12, -2, 3.6, t, .5); smile(0, 6, 6, 2.4); cheek(-22, 8, 4); cheek(22, 8, 4);
    x.strokeStyle = INK; x.lineWidth = 2.5; x.beginPath(); x.moveTo(0, 26); x.quadraticCurveTo(-30 + sw * 40, 70, -70, 96); x.stroke();
    [[-14, 46, '#ff6b6b'], [-32, 64, '#74c0fc'], [-50, 80, '#69db7c']].forEach(([a, b, c]) => { x.save(); x.translate(a, b); x.rotate(.6); poly([[0, -7], [10, 0], [0, 7], [-10, 0]], c, 2); x.restore(); });
    x.restore();
  },
  lander(t) {   // little moon lander on four legs, gently bouncing
    const b = Math.abs(Math.sin(t * 1.6)) * 6;
    ell(0, 74, 90, 12, '#ced4da', INK, 2.5);
    x.save(); x.translate(0, -b);
    [[-1, 1], [1, 1]].forEach(([d]) => { line([[d * 30, 30], [d * 58, 70]], 5, '#868e96'); box(d * 58 - 12, 66, 24, 7, 3, '#868e96', 2); });
    box(-46, 0, 92, 40, 10, '#ffd43b'); box(-36, -54, 72, 58, 26, '#f1f3f5'); circ(0, -28, 17, '#74c0fc', INK, 3); circ(-5, -33, 4, 'rgba(255,255,255,.8)');
    line([[24, -50], [40, -74]], 3); x.fillStyle = '#e9ecef'; st(2.5); x.beginPath(); x.arc(42, -78, 12, Math.PI * .1, Math.PI * 1.1); x.fill(); x.stroke();
    eyes(-14, 18, 14, 18, 3.4, t, .9); smile(0, 24, 5, 2.2);
    x.restore();
  },
  moon(t) {   // big friendly full moon with craters
    circ(0, 0, 68, '#fff3bf', INK, 3.5); [[-34, -30, 10], [30, -38, 7], [36, 26, 12], [-40, 30, 6]].forEach(([a, b, r]) => circ(a, b, r, '#ffe8a3', INK, 2));
    face(0, 4, 1, t, .2);
    twinkles(t, [[-78, -60, 8], [74, -66, 7], [80, 54, 6]]);
  },
  night(t) {   // dark blue night sky over a little sleeping house with a lit window
    x.save(); x.beginPath(); x.arc(0, 0, 84, 0, 7); x.clip(); x.fillStyle = '#1b2559'; x.fillRect(-90, -90, 180, 180);
    twinkles(t, [[-50, -50, 7], [-10, -64, 5], [30, -48, 6], [60, -20, 5], [-66, -14, 5], [14, -24, 4]]);
    x.beginPath(); x.arc(46, -50, 16, 0, 7); x.fillStyle = '#fff3bf'; x.fill(); x.beginPath(); x.arc(54, -56, 14, 0, 7); x.fillStyle = '#1b2559'; x.fill();
    x.fillStyle = '#e9ecef'; x.beginPath(); x.ellipse(0, 90, 120, 50, 0, 0, 7); x.fill();
    box(-34, 10, 68, 50, 4, '#ffc9c9', 3); poly([[-44, 12], [0, -24], [44, 12]], '#e64980', 3);
    const lit = .6 + .4 * Math.sin(t * 1.2); box(-22, 22, 20, 18, 3, `rgba(255,212,59,${lit.toFixed(2)})`, 2.5); box(4, 30, 18, 30, 3, '#a0673f', 2.5);
    x.restore();
  },
  orbit(t) {   // a tiny moon going round and round a little planet
    x.save(); x.strokeStyle = 'rgba(255,255,255,.6)'; x.setLineDash([6, 8]); x.lineWidth = 3; x.beginPath(); x.ellipse(0, 0, 82, 40, -.2, 0, 7); x.stroke(); x.restore();
    const a = t * 1.2, mx = Math.cos(a) * 82 * Math.cos(-.2) - Math.sin(a) * 40 * Math.sin(-.2), my = Math.cos(a) * 82 * Math.sin(-.2) + Math.sin(a) * 40 * Math.cos(-.2);
    const front = Math.sin(a) > 0;
    if (!front) { circ(mx, my, 14, '#dee2e6', INK, 2.5); }
    planetFace(40, '#b2f2bb', null, t, 2.2);
    if (front) { circ(mx, my, 14, '#dee2e6', INK, 2.5); circ(mx - 4, my - 3, 2, INK); circ(mx + 4, my - 3, 2, INK); }
  },
  planet(t) {   // ringed planet tilting gently
    x.save(); x.rotate(Math.sin(t * .7) * .08); planetFace(46, '#d0bfff', '#ffd8a8', t, .6, [[-22, 8, '#b197fc'], [14, 8, '#e5dbff']]); x.restore();
  },
  quick(t) {   // a quick little shooting star whizzing by
    const k = (t * .7) % 1, px = lerp(-70, 70, k), py = lerp(40, -30, k);
    x.save(); x.globalAlpha *= Math.sin(k * Math.PI) * .9 + .1;
    const g = x.createLinearGradient(px - 90, py + 50, px, py); g.addColorStop(0, 'rgba(255,243,191,0)'); g.addColorStop(1, 'rgba(255,243,191,.95)');
    x.strokeStyle = g; x.lineWidth = 12; x.lineCap = 'round'; x.beginPath(); x.moveTo(px - 90, py + 50); x.lineTo(px, py); x.stroke();
    starShape(px, py, 26, '#ffd43b', 3, t * 3); eyes(px - 7, py - 2, px + 7, py - 2, 2.8, t, 1); smile(px, py + 4, 4, 2);
    x.restore();
    for (let i = 0; i < 3; i++) line([[-70 + i * 10, 60 + i * 10], [-50 + i * 10, 60 + i * 10]], 3, 'rgba(255,255,255,.5)');
  },
  rocket(t) {   // rocket standing ready on its pad
    x.save(); x.translate(0, -6 + Math.sin(t * 2) * 1.5); x.scale(.9, .9); rocketBody(t, .35 + .15 * Math.sin(t * 6)); x.restore();
    box(-60, 70, 120, 12, 5, '#868e96', 2.5);
  },
  star(t) {   // big happy star, twinkling
    const s = 1 + Math.sin(t * 2.2) * .06; x.save(); x.scale(s, s); starShape(0, 4, 72, '#ffd43b', 4); face(0, 6, 1, t, 2.8); x.restore();
    twinkles(t, [[-74, -54, 9], [70, -60, 8], [74, 50, 7], [-70, 56, 6]]);
  },
  telescope(t) {   // little brass telescope on a tripod, looking up
    line([[0, 20], [-44, 84]], 5, '#8d5a34'); line([[0, 20], [44, 84]], 5, '#8d5a34'); line([[0, 20], [6, 86]], 5, '#6b3f1f');
    x.save(); x.translate(0, 10); x.rotate(-.55 + Math.sin(t * .7) * .06);
    box(-70, -16, 110, 32, 12, '#e9b949'); box(36, -22, 30, 44, 10, '#c08a2a'); box(-84, -10, 18, 20, 5, '#c08a2a', 3);
    box(-20, -20, 8, 40, 3, '#a0673f', 2); eyes(-46, -2, -30, -2, 3.2, t, 1.7); smile(-38, 4, 4.5, 2);
    x.restore(); twinkles(t, [[58, -70, 10], [24, -82, 6]]);
  },
  ufo(t) {   // friendly flying saucer with a little green friend waving
    const b = Math.sin(t * 1.5) * 6; x.save(); x.translate(0, b);
    for (let i = 0; i < 3; i++) { const k = (t * .8 + i / 3) % 1; x.save(); x.globalAlpha *= (1 - k) * .5; x.fillStyle = '#d3f9d8'; x.beginPath(); x.moveTo(-14 - k * 30, 22 + k * 50); x.lineTo(14 + k * 30, 22 + k * 50); x.lineTo(8, 22); x.lineTo(-8, 22); x.fill(); x.restore(); }
    circ(0, -14, 32, '#c5f6fa', INK, 3); x.save(); x.beginPath(); x.arc(0, -14, 30, 0, 7); x.clip();
    circ(0, -6, 18, '#8ce99a', INK, 2.5); line([[-8, -22], [-12, -34]], 2.5); line([[8, -22], [12, -34]], 2.5); circ(-12, -35, 3, '#ffd43b'); circ(12, -35, 3, '#ffd43b');
    eyes(-6, -8, 6, -8, 2.6, t, .4); smile(0, -3, 3.5, 1.8); x.restore();
    ell(0, 8, 84, 20, '#ced4da', INK, 3.5); ell(0, 2, 56, 10, '#e9ecef', null);
    for (let i = 0; i < 5; i++) { const on = (Math.floor(t * 4) + i) % 3 === 0; circ(-56 + i * 28, 12, 6, on ? '#ffd43b' : '#ff8787', INK, 2); }
    x.restore();
  },
  venus(t) {   // warm golden planet with swirly clouds
    planetFace(62, '#ffe066', null, t, 3.4);
    x.save(); x.beginPath(); x.arc(0, 0, 60, 0, 7); x.clip(); x.strokeStyle = 'rgba(255,255,255,.6)'; x.lineWidth = 4;
    for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(-30 + i * 30 + Math.sin(t + i) * 4, -36 + i * 34, 16, .4, 3.6); x.stroke(); } x.restore();
    face(0, 8, 1.2, t, 3.4);
  },
  wish(t) {   // a wishing star with a little heart sparkle
    const s = 1 + Math.sin(t * 2) * .05; x.save(); x.translate(0, -10); x.scale(s, s); starShape(0, 0, 60, '#fff3bf', 3.5, .1); face(0, 4, .85, t, .7); x.restore();
    for (let i = 0; i < 3; i++) { const k = (t * .45 + i / 3) % 1; x.save(); x.globalAlpha *= Math.sin(k * Math.PI); x.translate(-50 + i * 50, 70 - k * 40); x.scale(.5, .5);
      x.fillStyle = ['#ff8fab', '#74c0fc', '#ffd43b'][i]; x.beginPath(); x.moveTo(0, 12); x.bezierCurveTo(-22, -4, -12, -22, 0, -10); x.bezierCurveTo(12, -22, 22, -4, 0, 12); x.fill(); x.restore(); }
  },
  xspot(t) {   // a big red X on the moon ground where the lander will land
    ell(0, 34, 96, 46, '#ced4da', INK, 3.5); [[-56, 24, 9], [50, 50, 7]].forEach(([a, b, r]) => ell(a, b, r * 1.4, r * .6, '#adb5bd', null));
    const p = 1 + Math.sin(t * 3) * .06; x.save(); x.translate(0, 30); x.scale(p, p * .6);
    x.lineCap = 'round'; x.strokeStyle = INK; x.lineWidth = 22; x.beginPath(); x.moveTo(-34, -34); x.lineTo(34, 34); x.moveTo(34, -34); x.lineTo(-34, 34); x.stroke();
    x.strokeStyle = '#e03131'; x.lineWidth = 14; x.stroke(); x.restore();
    const d = Math.sin(t * 1.2) * 8; x.save(); x.translate(0, -54 + d); x.scale(.42, .42); V.lander(t + 1); x.restore();
  },
  yawn(t) {   // a sleepy little star yawning on a cloud
    [[-50, 46, 24], [-16, 38, 30], [22, 44, 26], [52, 50, 18]].forEach(([a, b, r]) => circ(a, b, r, '#f8f9fa', INK, 3)); [[-50, 46, 24], [-16, 38, 30], [22, 44, 26], [52, 50, 18]].forEach(([a, b, r]) => circ(a, b, r - 2, '#f8f9fa'));
    const y = .5 + .5 * Math.sin(t * 1.1); x.save(); x.translate(0, -14); x.rotate(-.12);
    starShape(0, 0, 50, '#ffe066', 3.5, 0);
    [-1, 1].forEach(d => { x.beginPath(); x.arc(d * 11, -4, 5, .2, Math.PI - .2); st(2.5); x.stroke(); });
    ell(0, 13, 6, 3 + y * 6, '#e8590c', INK, 2); cheek(-20, 8, 4); cheek(20, 8, 4); x.restore();
    for (let i = 0; i < 2; i++) { const k = (t * .3 + i / 2) % 1; x.save(); x.globalAlpha *= Math.sin(k * Math.PI); x.font = C.FONT(18 + i * 4); x.fillStyle = '#fff3bf'; x.textAlign = 'center'; x.fillText('z', 50 + k * 18, -40 - k * 30); x.restore(); }
  },
  zoom(t) {   // little electric moon buggy zooming over the bumps
    ell(0, 62, 98, 18, '#ced4da', INK, 3);
    const b = Math.abs(Math.sin(t * 5)) * 4; x.save(); x.translate(0, -b);
    for (let i = 0; i < 3; i++) line([[-96 - i * 8, -6 + i * 12], [-70 - i * 8, -6 + i * 12]], 3, 'rgba(255,255,255,.7)');
    box(-58, 0, 116, 34, 12, '#69db7c'); box(-30, -30, 50, 32, 12, '#c5f6fa', 3); line([[30, 0], [40, -36]], 3); circ(42, -40, 6, '#ffd43b', INK, 2);
    poly([[-4, -24], [-14, -10], [-6, -10], [-12, 2], [4, -14], [-4, -14]], '#ffd43b', 1.5);   // little lightning bolt (electric)
    [-34, 34].forEach(a => { x.save(); x.translate(a, 40); x.rotate(t * 6); circ(0, 0, 17, '#495057', INK, 3); line([[-10, 0], [10, 0]], 3, '#adb5bd'); line([[0, -10], [0, 10]], 3, '#adb5bd'); x.restore(); });
    eyes(18, 14, 36, 14, 3.2, t, 2.4); smile(27, 21, 4.5, 2);
    x.restore();
  },
};

// word, colour, picture, sound effect
const L = [
  ['Astronaut', '#e8590c', 'astronaut', 'spbeep'], ['Blast-off!', '#e03131', 'blastoff', 'spwhoosh'], ['Comet', '#1c7ed6', 'comet', 'sparkle'], ['Dish', '#868e96', 'dish', 'spbeep'],
  ['Earth', '#2f9e44', 'earth', 'twinkle:G6'], ['Footprints', '#495057', 'footprints', 'pop'], ['Galaxy', '#ae3ec9', 'galaxy', 'sparkle'], ['Helmet', '#364fc7', 'helmet', 'clank'],
  ['Ice planet', '#1c7ed6', 'iceplanet', 'chime:E7'], ['Jupiter', '#d9480f', 'jupiter', 'arp'], ['Kite', '#f59f00', 'kite', 'swish'], ['Lander', '#e0a800', 'lander', 'spbeep'],
  ['Moon', '#f59f00', 'moon', 'twinkle:C7'], ['Night', '#364fc7', 'night', 'chime:C6'], ['Orbit', '#2f9e44', 'orbit', 'swish'], ['Planet', '#7048e8', 'planet', 'arp'],
  ['Quick!', '#f59f00', 'quick', 'whoosh'], ['Rocket', '#e03131', 'rocket', 'spwhoosh'], ['Star', '#f59f00', 'star', 'sparkle'], ['Telescope', '#a0673f', 'telescope', 'tick'],
  ['UFO', '#2f9e44', 'ufo', 'spbeep'], ['Venus', '#e0a800', 'venus', 'twinkle:A6'], ['Wish', '#e64980', 'wish', 'sparkle'], ['X marks the spot', '#e03131', 'xspot', 'pop'],
  ['Yawn', '#f59f00', 'yawn', 'yawn'], ['Zoom!', '#2f9e44', 'zoom', 'whoosh'],
];

// ---------- learning UI (night colours) ----------
function abcStrip(curIdx, k = 1) {
  if (process.env.THUMBBG || k <= 0) return;
  const w = 880, x0 = W / 2 - w / 2, step = w / 26;
  x.save(); x.globalAlpha *= k; x.fillStyle = 'rgba(255,255,255,.94)'; x.strokeStyle = INK; x.lineWidth = 3; rr(x0 - 10, 18, w + 20, 46, 22); x.fill(); x.stroke();
  x.textAlign = 'center'; x.textBaseline = 'middle';
  for (let i = 0; i < 26; i++) { const cx = x0 + step * (i + .5), on = i === curIdx, done = i < curIdx;
    if (on) circ(cx, 41, 18, '#fff3bf', INK, 2.5);
    x.font = C.FONT(on ? 28 : 21); x.fillStyle = on ? '#364fc7' : done ? INK : 'rgba(29,53,87,.4)'; x.fillText(ABC[i], cx, 43); }
  x.restore();
}
function letterTile(Lt, cx, cy, s, col, k, t) {   // tile with little stars in the corners
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy + Math.sin(t * 1.5) * 3); const sc = s * (.6 + .4 * ease(k)); x.scale(sc, sc); x.rotate(-.03);
  x.fillStyle = 'rgba(0,0,0,.2)'; x.beginPath(); x.ellipse(0, 112, 104, 12, 0, 0, 7); x.fill();
  x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = 5; rr(-100, -100, 200, 200, 34); x.fill(); x.stroke();
  x.fillStyle = 'rgba(255,255,255,.95)'; rr(-82, -82, 164, 164, 26); x.fill();
  starShape(-62, -62, 12, '#ffd43b', 2.5, .2); starShape(64, 62, 10, '#ffd43b', 2.5, -.2); starShape(66, -64, 7, '#a5d8ff', 2, 0);
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = C.FONT(104); x.fillStyle = col; x.lineWidth = 6; x.strokeStyle = INK;
  x.strokeText(Lt + Lt.toLowerCase(), 0, 0); x.fillText(Lt + Lt.toLowerCase(), 0, 0);
  x.restore();
}
const FIT = { telescope: .86, astronaut: .9, lander: .9, zoom: .84, xspot: .9, kite: .88, footprints: .9, dish: .92, comet: .86, quick: .9 };
function porthole(name, cx, cy, k, t) {   // round silver porthole window with bolts, night-blue glass
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.translate(cx, cy); const sc = (.6 + .4 * ease(k)) * .88; x.scale(sc, sc);
  circ(0, 0, 100, '#ced4da', INK, 4); circ(0, 0, 94, null, '#f8f9fa', 3);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; circ(Math.cos(a) * 91, Math.sin(a) * 91, 4.5, '#868e96', INK, 1.5); }
  x.save(); x.beginPath(); x.arc(0, 0, 82, 0, 7); x.clip();
  const g = x.createRadialGradient(-20, -30, 10, 0, 0, 95); g.addColorStop(0, '#4c5fb5'); g.addColorStop(1, '#1f2a63'); x.fillStyle = g; x.fillRect(-90, -90, 180, 180);
  for (let i = 0; i < 14; i++) { const k2 = .5 + .5 * Math.sin(t * 2 + i); circ(-80 + hash(i + 50) * 160, -80 + hash(i + 70) * 160, 1.2 + k2 * 1.2, `rgba(255,255,255,${(.35 + .5 * k2).toFixed(2)})`); }
  const fs = .78 * (FIT[name] || 1); x.scale(fs, fs); V[name](t); x.restore();
  circ(0, 0, 82, null, INK, 4);
  x.fillStyle = 'rgba(255,255,255,.18)'; x.beginPath(); x.ellipse(-36, -44, 16, 30, -.7, 0, 7); x.fill();
  x.restore();
}
function wordCard(txt, cx, cy, col, k) {
  if (k <= 0) return;
  x.save(); x.globalAlpha *= clamp(k * 1.5); x.font = C.FONT(txt.length > 10 ? 36 : 42); const w = x.measureText(txt).width + 56;
  x.translate(cx, cy); const sc = .7 + .3 * ease(k); x.scale(sc, sc);
  x.fillStyle = '#fff'; x.strokeStyle = INK; x.lineWidth = 4; rr(-w / 2, -31, w, 62, 30); x.fill(); x.stroke();
  x.textAlign = 'left'; x.textBaseline = 'middle'; const lw = x.measureText(txt[0]).width; const px = -w / 2 + 28;
  x.fillStyle = col; x.fillText(txt[0], px, 3); x.fillStyle = INK; x.fillText(txt.slice(1), px + lw, 3);
  x.restore();
}
const hop = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;
const say = (c, who) => { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * .45) : 0; };

// ---------- the snowy savanna at night ----------
const LEDGE = 462;
function acacia(px, py, s) {
  x.strokeStyle = '#3d4466'; x.lineWidth = 4 * s; x.lineCap = 'round'; x.beginPath(); x.moveTo(px, py); x.lineTo(px, py - 40 * s); x.moveTo(px, py - 30 * s); x.lineTo(px - 18 * s, py - 50 * s); x.moveTo(px, py - 34 * s); x.lineTo(px + 20 * s, py - 52 * s); x.stroke();
  x.fillStyle = '#4a5585'; x.beginPath(); x.ellipse(px, py - 56 * s, 44 * s, 12 * s, 0, 0, 7); x.fill();
  x.fillStyle = '#e7ecff'; x.beginPath(); x.ellipse(px - 4 * s, py - 64 * s, 34 * s, 5 * s, 0, 0, 7); x.fill();
}
function telescopeBig(t, cx, gy, s = 1) {   // the friends' brass telescope on a tripod
  x.save(); x.translate(cx, gy); x.scale(s, s);
  line([[0, -60], [-30, 0]], 5, '#8d5a34'); line([[0, -60], [30, 0]], 5, '#8d5a34'); line([[0, -60], [4, 2]], 5, '#6b3f1f');
  x.translate(0, -64); x.rotate(-.5 + Math.sin(t * .4) * .04);
  box(-50, -11, 84, 22, 9, '#e9b949', 3); box(28, -15, 22, 30, 7, '#c08a2a', 3); box(-60, -7, 12, 14, 4, '#c08a2a', 2.5);
  x.restore();
}
function nightScene(t, scopeK = 1) {
  const g = x.createLinearGradient(0, 0, 0, 340); g.addColorStop(0, '#16204f'); g.addColorStop(.65, '#2c3a7a'); g.addColorStop(1, '#5a5f9e'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) { const px = hash(i * 3 + 1) * W, py = 70 + hash(i * 5 + 2) * 250, k = .5 + .5 * Math.sin(t * (1 + hash(i) * 1.5) + i);
    circ(px, py, .8 + hash(i + 9) * 1.4 + k * .5, `rgba(255,250,220,${(.3 + .6 * k).toFixed(2)})`); }
  // the moon (top right, below the strip)
  circ(842, 126, 52, 'rgba(255,243,191,.18)'); circ(842, 126, 34, '#fff3bf'); [[830, 116, 6], [852, 136, 5], [846, 110, 3]].forEach(([a, b, r]) => circ(a, b, r, '#ffe8a3'));
  // a slow shooting star now and then
  const sk = (t % 11) / 1.6; if (sk < 1) { const sx0 = 150 + sk * 260, sy0 = 90 + sk * 70; x.save(); x.globalAlpha = Math.sin(sk * Math.PI) * .9;
    const gg = x.createLinearGradient(sx0 - 80, sy0 - 22, sx0, sy0); gg.addColorStop(0, 'rgba(255,255,255,0)'); gg.addColorStop(1, 'rgba(255,255,255,.95)'); x.strokeStyle = gg; x.lineWidth = 3; x.beginPath(); x.moveTo(sx0 - 80, sy0 - 22); x.lineTo(sx0, sy0); x.stroke(); circ(sx0, sy0, 3, '#fff'); x.restore(); }
  // far snowy hills with acacias
  x.fillStyle = '#9aa3cf'; x.beginPath(); x.moveTo(0, 326); for (let a = 0; a <= W; a += 10) x.lineTo(a, 312 + Math.sin(a * .007 + 1) * 14); x.lineTo(W, 420); x.lineTo(0, 420); x.fill();
  [[60, 326, .8], [176, 318, .6], [800, 322, .75], [920, 330, .55]].forEach(([a, b, s]) => acacia(a, b, s));
  // snowy ground (moonlit) + a soft hill in the middle with the telescope
  x.fillStyle = '#c9d1f0'; x.fillRect(0, 334, W, H);
  x.fillStyle = '#dde3fa'; x.beginPath(); x.ellipse(480, 380, 300, 60, 0, Math.PI, 0); x.fill();
  if (scopeK > 0) { x.save(); x.globalAlpha *= scopeK; telescopeBig(t, 480, 340, 1); x.restore(); }
  x.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 34; i++) { const px = hash(i * 7 + 2) * W, py = 350 + hash(i * 3 + 5) * 180; x.beginPath(); x.ellipse(px, py, 14 + hash(i) * 20, 3 + hash(i + 9) * 2, 0, 0, 7); x.fill(); }
  // snowy ledge in front where the little pictures land
  x.fillStyle = '#eef1ff'; x.strokeStyle = 'rgba(29,53,87,.4)'; x.lineWidth = 2.5; rr(480 - 200, LEDGE, 400, 18, 9); x.fill(); x.stroke();
  x.fillStyle = '#e3e8fb'; rr(480 - 222, LEDGE + 22, 444, 20, 10); x.fill(); x.stroke();
  // gentle falling snow sparkles
  for (let i = 0; i < 18; i++) { const px = (hash(i + 30) * W + Math.sin(t * .6 + i) * 20) % W, py = (hash(i + 40) * 540 + t * (10 + hash(i) * 8)) % 540; circ(px, py, 1.6, 'rgba(255,255,255,.7)'); }
}
function front(t) {
  x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.moveTo(0, 540); for (let a = 0; a <= W; a += 16) x.lineTo(a, 528 + Math.sin(a * .05 + 1) * 3); x.lineTo(W, 540); x.fill();
}
function friends(c, lift = () => 0, xs = {}) {
  ORDER.forEach((k, i) => { const [px, sc, fl] = FR[k]; const p = xs[k] !== undefined ? xs[k] : px;
    S.actor(ANI[k], p, !!(xs[k] !== undefined && xs.moving), say(c, k), sc, { flip: fl, blinkOff: i * .8, phase: i, lift: lift(k, i) }); });
}

// ---------- tiny pictures floating down onto the snowy ledge ----------
const SLOT = i => { const r = Math.floor(i / 13), cc = i % 13; return [480 - 6 * 28 + cc * 28, LEDGE + 2 + r * 22]; };
function stepRow(t, n, landK = 1, away = 0) {
  if (process.env.THUMBBG) n = 26;
  for (let i = 0; i < n; i++) {
    const [cx, cy] = SLOT(i), k = i === n - 1 ? landK : 1; if (k <= 0) continue;
    const s = .13 + Math.floor(i / 13) * .015;
    const e = ease(k), aw = ease(clamp(away * 1.4 - (i % 13) * .03));
    const py = cy - 10 - aw * 300;
    x.save(); x.globalAlpha *= clamp(k * 3) * (1 - aw); x.translate(cx + Math.sin(aw * 6 + i) * 10 * aw, lerp(cy - 70, py, e)); x.scale(s, s); V[L[i][2]](t + i); x.restore();
    if (aw > .3) { x.save(); x.globalAlpha *= Math.sin(clamp((aw - .3) / .7) * Math.PI); starShape(cx, cy - 10 - aw * 320, 6, '#fff3bf', 0); x.restore(); }
  }
}

// ---------- timeline ----------
const INTRO = 12, ABC_D = 26 * SEG, BY = 106;
const abcSays = [], abcSfx = [];
const WHO = i => ORDER[i % 4];
L.forEach(([word, col, obj, snd], i) => {
  const s = i * SEG, who = WHO(i);
  abcSfx.push([s + .5, `chime:${CHIME[i % 7]}`, .35]);
  if (snd) abcSfx.push([s + 2.0, snd, snd === 'yawn' ? .3 : .38]);
  abcSfx.push([s + 3.7, 'pop', .18, (SLOT(i)[0] - 480) / 500]);
  const txt = i === 23 ? 'X marks the spot!' : `${ABC[i]} is for ${word.replace('!', '')}!`;
  abcSays.push([who, txt, s + 1.4, s + 4.5, FR[who][0] + (who === 'elephant' ? 50 : who === 'buffalo' ? -10 : who === 'rhino' ? 50 : 0), BY, txt.length > 20 ? 24 : 28]);
});
const DY = process.env.THUMBBG ? 26 : 0;

St.episode({
  title: ['Space ABC', 74], sub: 'with The Big Four', accent: '#364fc7', cardBg: '#edf2ff',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'spaceabc', shift: 0 },
  thumb: ['Space ABC', 'with The Big Four'],
  shots: [
    // 1 – the Big Four walk up to the telescope on the snowy hill
    { d: INTRO, draw: (u, c) => {
        nightScene(c.t);
        const k = ease(clamp((u - 1) / 4)), mv = u > 1 && u < 5;
        const xs = { elephant: lerp(-120, FR.elephant[0], k), lion: lerp(-60, FR.lion[0], k), rhino: lerp(1020, FR.rhino[0], k), buffalo: lerp(1080, FR.buffalo[0], k), moving: mv };
        friends(c, (kk, i) => u > 9 && u < 10.4 ? hop(c.t + i, 4, 6) : 0, xs);
        front(c.t);
        abcStrip(-1, clamp((u - 9.4) / .6));
      },
      says: [['lion', 'Look! So many stars!', 5.4, 8.6, FR.lion[0], BY + 40, 28], ['elephant', "Let's learn the space ABC!", 8.9, 11.6, FR.elephant[0] + 50, BY + 40, 26]],
      big: [['A to Z!', 9.4, 11.6, 480, 250, 66, '#ffd43b']],
      sfx: [[1.2, 'rustle', .2], [3.0, 'sparkle', .3], [5.4, 'roar', .2], [8.9, 'trumpet', .25], [9.4, 'arp', .4]] },

    // 2 – A to Z
    { d: ABC_D, draw: (u, c) => {
        const i = Math.min(25, Math.floor(u / SEG)), v = u - i * SEG, [word, col, obj] = L[i], who = WHO(i);
        nightScene(c.t);
        const out = clamp((SEG - .35 - v) / .35);
        stepRow(c.t, i + (v > 3.2 ? 1 : 0), clamp((v - 3.2) / .7));
        friends(c, (k, j) => k === who && v > 3.4 && v < 4.4 ? hop(c.t + j, 4.5, 8) : 0);
        front(c.t);
        abcStrip(i);
        letterTile(ABC[i], 345, 244 + DY, .62, col, clamp((v - .4) / .45) * out, c.t);
        porthole(obj, 604, 240 + DY, clamp((v - .8) / .45) * out, c.t);
        wordCard(word, 466, 372 + DY, col, clamp((v - 1.1) / .4) * out);
      },
      says: process.env.THUMBBG ? [] : abcSays, sfx: abcSfx },

    // 3 – recap: 26 tiles light up one by one
    { d: 18, draw: (u, c) => {
        nightScene(c.t); friends(c); front(c.t);
        x.fillStyle = 'rgba(237,242,255,.95)'; x.fillRect(0, 0, W, 540);
        C.bigText('Space from A to Z!', W / 2, 66, win(u, .3, 17.6, .4), 46, '#364fc7');
        for (let i = 0; i < 26; i++) { const r = Math.floor(i / 9), cc = i % 9, n = r === 2 ? 8 : 9;
          const cx = W / 2 + (cc - (n - 1) / 2) * 96, cy = 164 + r * 104, t0 = 1.6 + i * .5, k = clamp((u - t0) / .3), on = u >= t0 && u < t0 + .5;
          x.save(); x.globalAlpha = .25 + .75 * k; x.translate(cx, cy); const sc = on ? 1.12 : 1; x.scale(sc, sc);
          if (on) circ(0, 0, 50, 'rgba(186,200,255,.75)');
          x.fillStyle = k > 0 ? '#2c3a7a' : '#dddddd'; x.strokeStyle = INK; x.lineWidth = 3; rr(-40, -44, 80, 88, 14); x.fill(); x.stroke();
          x.fillStyle = k > 0 ? L[i][1] : '#bbbbbb'; rr(-40, -44, 80, 30, 14); x.fill(); x.fillRect(-40, -26, 80, 12); rr(-40, -44, 80, 88, 14); x.stroke();
          x.font = C.FONT(26); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ABC[i], 0, -27);
          if (k > 0) { x.save(); x.beginPath(); x.rect(-38, -12, 76, 54); x.clip(); x.translate(0, 15); x.scale(.27, .27); V[L[i][2]](c.t); x.restore(); }
          x.restore(); }
        C.bigText('Well done!', W / 2, 488, win(u, 15.2, 17.8, .3), 46, '#2f9e44');
      },
      sfx: Array.from({ length: 26 }, (_, i) => [1.6 + i * .5, `chime:${CHIME[i % 7]}`, .3]).concat([[15.2, 'cheer', .4]]) },

    // 4 – goodbye: the little pictures float up into the sky as stars, the friends wave and walk off before the subscribe pill
    { d: 13, draw: (u, c) => {
        nightScene(c.t);
        stepRow(c.t, 26, 1, clamp((u - 3.0) / 2.2));
        const off = ease(clamp((u - 4.6) / 1.8)), mv = u > 4.6 && u < 6.4;
        const xs = off > 0 ? { elephant: lerp(FR.elephant[0], -170, off), lion: lerp(FR.lion[0], -130, off), rhino: lerp(FR.rhino[0], 1090, off), buffalo: lerp(FR.buffalo[0], 1130, off), moving: mv } : {};
        friends(c, (k, i) => u > 3.0 && u < 4.6 ? hop(c.t + i * .4, 4, 10) : 0, xs);
        front(c.t);
      },
      says: [['lion', 'Which one do you like best?', .6, 2.9, FR.lion[0] + 30, BY + 40, 24], ['rhino', 'Good night, stars!', 3.0, 5.4, FR.rhino[0] - 20, BY + 40, 28]],
      sfx: [[.6, 'roar', .2], [3.0, 'sparkle', .35], [3.4, 'laugh', .3], [4.0, 'twinkle', .3]] },
  ],
});
