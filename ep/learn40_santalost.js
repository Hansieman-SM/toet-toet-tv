// Learning series #40 (THEMES #38) – Can You Find It? (December): Santa's Lost Things with The Big Four.
// A calm snowy Christmas night on the savanna. Santa (our own design, here standing: round, red suit, cloud beard, brown curls) lost
// six things in the snow: his hat, bell, boot, lantern, mitten and sack. All six are in view all the time – it is one big look-and-find
// picture: the hat sits on Nico's horn, the bell hangs in the left acacia, the boot sticks out of a snowdrift, the lantern hangs in the
// right acacia, the mitten is on the little snowman's stick arm, the sack peeks out behind a rock. Decoys: a red ball, a pine cone.
// Per round (15 s): Santa asks "Where is my hat?", "Can you find the HAT?" with a picture hint and a slow 3-dot pause, the night goes
// soft and dark except for a round light on the thing, the word in big letters, it floats to Santa who puts it on. After six rounds
// Santa is complete; recap of the six words; he flies over in his sleigh, "Merry Christmas!", the friends walk home.
// Learning moment: looking carefully, six everyday words, helping someone.
// New music santalost_long (lib/audio_santalost.py): cor anglais lead, bowed psaltery pad, ice-harp arpeggios; sfx spot, jinglebell, puton.
const C = require('../lib/common'), S = require('../lib/safari'), SN = require('../lib/santa');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, hash, rr, circ, ell } = C;
const ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo };
const INK = '#1d3557', G = S.GROUND;
const TB = !!process.env.THUMBBG, NOTB = a => TB ? [] : a;
const SC = { elephant: .56, lion: .54, rhino: .56, buffalo: .54 }, BLINK = { elephant: .8, lion: .2, rhino: 1.6, buffalo: 2.4 };
const STAND = { lion: [84, true], rhino: [232, true], elephant: [752, false], buffalo: [894, false] };
const SX = 480;
const stroke = (lw = 3, col = INK) => { x.lineWidth = lw; x.strokeStyle = col; x.lineJoin = 'round'; x.lineCap = 'round'; x.stroke(); };
const RED = '#d62828';

// ---------- night sky + snowy savanna ----------
function sky(t) {
  const g = x.createLinearGradient(0, 0, 0, 350); g.addColorStop(0, '#26336f'); g.addColorStop(.6, '#5566a8'); g.addColorStop(1, '#b9a9d6'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 60; i++) { const a = .5 + .5 * Math.sin(t * (1 + hash(i) * 1.5) + i), r = .9 + hash(i + 3) * 1.6, sx = hash(i + 41) * W, sy = hash(i + 77) * 250; circ(sx, sy, r * 2.4, `rgba(255,250,220,${(.14 * a).toFixed(3)})`); circ(sx, sy, r, `rgba(255,252,235,${(.45 + .5 * a).toFixed(3)})`); }
  circ(84, 96, 62, 'rgba(255,244,205,.13)'); circ(84, 96, 46, 'rgba(255,244,205,.18)'); circ(84, 96, 34, '#fff3c4'); circ(72, 86, 5, 'rgba(225,205,150,.5)'); circ(96, 108, 7, 'rgba(225,205,150,.4)');
  [-11, 11].forEach(d => { x.beginPath(); x.arc(84 + d, 94, 4, .2, Math.PI - .2); stroke(2.2); }); x.beginPath(); x.arc(84, 104, 5, .3, Math.PI - .3); stroke(2.2);
}
function acacia(px, py, s) {
  x.save(); x.translate(px, py); x.scale(s, s); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-4, -40, 4, -74); stroke(13, '#5b4636'); x.beginPath(); x.moveTo(2, -55); x.quadraticCurveTo(-20, -70, -44, -84); x.moveTo(3, -62); x.quadraticCurveTo(25, -72, 46, -86); stroke(6, '#5b4636');
  ell(0, -94, 80, 16, '#3f6e5d'); ell(-12, -102, 58, 13, '#4d8370'); ell(26, -99, 42, 11, '#4d8370'); ell(-8, -108, 60, 8, '#fff'); ell(26, -105, 36, 6, '#fff'); x.restore();
}
function land(t) {
  x.fillStyle = '#c3d2ee'; x.beginPath(); x.moveTo(0, 342); for (let i = 0; i <= W; i += 10) x.lineTo(i, 328 + Math.sin(i * .011 + 1) * 9); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  acacia(420, 350, .42); acacia(610, 346, .36);
  x.fillStyle = '#dde8f8'; x.beginPath(); x.moveTo(0, 384); for (let i = 0; i <= W; i += 10) x.lineTo(i, 374 + Math.sin(i * .008 + .5) * 8); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  acacia(96, 400, 1.15); acacia(872, 402, 1.15); ell(W / 2, G + 14, 640, 42, '#eef4fd');
  for (let i = 0; i < 16; i++) { x.beginPath(); x.arc(hash(i + 2) * W, 480 + hash(i + 33) * 50, 12 + hash(i) * 14, Math.PI * 1.15, Math.PI * 1.85); stroke(2.5, 'rgba(160,185,220,.45)'); }
}
const flakes = t => { for (let i = 0; i < 26; i++) { const fx = hash(i + 30) * W + Math.sin(t * .6 + i) * 14, fy = ((hash(i + 8) * 600 + t * (12 + hash(i + 2) * 10)) % 600) - 30; circ(fx, fy, 1.4 + hash(i + 4) * 1.6, 'rgba(255,255,255,.9)'); } };

// ---------- the six things (centre 0,0, about 60 px big) ----------
const IT = {
  hat(t) { const sw = Math.sin(t * 2.2) * 2; x.beginPath(); x.moveTo(-27, 14); x.quadraticCurveTo(-14, -34, 14, -30 + sw); x.quadraticCurveTo(32, -26, 36, -6 + sw); x.quadraticCurveTo(24, -14, 22, 0); x.lineTo(27, 14); x.closePath(); x.fillStyle = RED; x.fill(); stroke(3); circ(36, -3 + sw, 8, '#fff', INK, 2.5); x.fillStyle = '#fff'; rr(-32, 9, 64, 15, 7.5); x.fill(); stroke(3); },
  bell(t) { x.save(); x.translate(0, -26); x.rotate(Math.sin(t * 2.4) * .12); x.translate(0, 26); circ(0, -27, 5, null, INK, 4); circ(0, 21, 6, '#c77d0a', INK, 2.5); x.beginPath(); x.moveTo(-27, 16); x.quadraticCurveTo(-18, 8, -18, -8); x.quadraticCurveTo(-16, -24, 0, -24); x.quadraticCurveTo(16, -24, 18, -8); x.quadraticCurveTo(18, 8, 27, 16); x.closePath(); x.fillStyle = '#ffd43b'; x.fill(); stroke(3); x.beginPath(); x.moveTo(-10, -12); x.quadraticCurveTo(-12, 0, -13, 5); stroke(4, 'rgba(255,255,255,.85)'); x.restore(); },
  boot() { x.beginPath(); x.moveTo(-18, -22); x.lineTo(8, -22); x.lineTo(9, 4); x.quadraticCurveTo(32, 4, 32, 20); x.lineTo(32, 26); x.lineTo(-18, 26); x.closePath(); x.fillStyle = '#343a4d'; x.fill(); stroke(3); x.fillStyle = '#1f2433'; rr(-20, 22, 54, 8, 4); x.fill(); stroke(2.5); x.fillStyle = '#fff'; rr(-23, -30, 36, 13, 6.5); x.fill(); stroke(3); x.fillStyle = '#ffd43b'; rr(-8, -4, 13, 11, 2); x.fill(); stroke(2.5); },
  lantern(t) { const gl = .8 + .2 * Math.sin(t * 3); circ(0, 4, 42, `rgba(255,214,102,${(.28 * gl).toFixed(3)})`); x.beginPath(); x.arc(0, -20, 12, Math.PI, 0); stroke(4); x.fillStyle = '#2f9e44'; rr(-16, -22, 32, 9, 4); x.fill(); stroke(3); x.fillStyle = '#fff3bf'; rr(-18, -13, 36, 34, 7); x.fill(); stroke(3); x.beginPath(); x.moveTo(0, -9); x.quadraticCurveTo(9, 4, 0, 13); x.quadraticCurveTo(-9, 4, 0, -9); x.fillStyle = '#ff922b'; x.fill(); x.fillStyle = '#2f9e44'; rr(-21, 20, 42, 9, 4); x.fill(); stroke(3); },
  mitten() { x.save(); x.rotate(.12); ell(-20, 4, 9, 13, '#37b24d', INK, 3); x.fillStyle = '#37b24d'; rr(-17, -26, 34, 44, 17); x.fill(); stroke(3); x.fillStyle = '#fff'; rr(-19, 14, 38, 13, 6); x.fill(); stroke(3); x.beginPath(); x.moveTo(0, 5); x.bezierCurveTo(-16, -6, -8, -17, 0, -10); x.bezierCurveTo(8, -17, 16, -6, 0, 5); x.fillStyle = '#fff'; x.fill(); x.restore(); },
  sack() { x.beginPath(); x.moveTo(-10, -20); x.quadraticCurveTo(-40, 0, -30, 24); x.quadraticCurveTo(0, 34, 30, 24); x.quadraticCurveTo(40, 0, 10, -20); x.closePath(); x.fillStyle = '#b5835a'; x.fill(); stroke(3); x.beginPath(); x.moveTo(-12, -22); x.lineTo(-18, -36); x.quadraticCurveTo(0, -28, 18, -36); x.lineTo(12, -22); x.closePath(); x.fillStyle = '#c9976b'; x.fill(); stroke(3); x.beginPath(); x.moveTo(-13, -21); x.lineTo(13, -21); stroke(5, '#ffd43b'); x.fillStyle = '#e8b98d'; rr(-13, -2, 26, 20, 4); x.fill(); x.save(); x.setLineDash([4, 5]); rr(-13, -2, 26, 20, 4); stroke(2, '#7a4f2e'); x.restore(); },
};
function item(n, px, py, s, t, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(px, py); x.scale(s, s); IT[n](t); x.restore(); }
// where each thing is hidden, how big it is there, and the word
const ROUNDS = [
  { n: 'hat', word: 'HAT', ask: 'Brrr! Where is my hat?', got: 'My warm hat!', at: [277, 389], s: .72, who: 'rhino', say: "It's on my horn!" },
  { n: 'bell', word: 'BELL', ask: 'Where is my bell?', got: 'Ding, ding! My bell!', at: [150, 324], s: .74, who: 'lion', say: 'Up in the tree!' },
  { n: 'boot', word: 'BOOT', ask: 'Where is my boot?', got: 'My foot is warm now!', at: [345, 432], s: .82, who: 'rhino', say: 'In the snow!' },
  { n: 'lantern', word: 'LANTERN', ask: 'Where is my lantern?', got: 'What a nice light!', at: [818, 326], s: .74, who: 'buffalo', say: 'I see a light!' },
  { n: 'mitten', word: 'MITTEN', ask: 'Where is my mitten?', got: 'Thank you, snowman!', at: [580, 396], s: .66, who: 'elephant', say: 'Look! The snowman!' },
  { n: 'sack', word: 'SACK', ask: 'And where is my sack?', got: 'Now I have it all!', at: [806, 464], s: .95, who: 'elephant', say: 'Behind the rock!' },
];
const idx = n => ROUNDS.findIndex(r => r.n === n);
// where the thing goes on Santa
const ON = { hat: [SX, 282], bell: [SX, 388], boot: [SX + 24, 466], lantern: [SX + 72, 400], mitten: [SX - 56, 396], sack: [SX - 62, 442] };

// ---------- Santa standing (feet on the ground line); has(n) = already found ----------
function santa(t, has, o = {}) {
  const px = SX, gy = G + 22, talk = o.talk || 0, wave = o.wave || 0;
  x.save(); x.translate(px, gy - (o.lift || 0));
  ell(0, 2 + (o.lift || 0), 62, 8, 'rgba(70,90,140,.28)');
  if (has('sack')) { x.save(); x.translate(-62, -42); x.scale(1.15, 1.25); IT.sack(); x.restore(); }
  // legs: left foot always in a boot, right foot in a striped sock until the boot is found
  [-22, 22].forEach((lx, i) => { x.fillStyle = RED; rr(lx - 13, -40, 26, 30, 8); x.fill(); stroke(3); if (i === 0 || has('boot')) { x.fillStyle = '#343a4d'; x.beginPath(); x.moveTo(lx - 12, -22); x.lineTo(lx + 12, -22); x.lineTo(lx + (i ? 24 : 12), 0); x.lineTo(lx - (i ? 12 : 24), 0); x.closePath(); x.fill(); stroke(3); x.fillStyle = '#fff'; rr(lx - 16, -28, 32, 10, 5); x.fill(); stroke(2.5); }
    else { x.save(); rr(lx - 11, -18, 32, 17, 8); x.clip(); for (let k = 0; k < 6; k++) { x.fillStyle = k % 2 ? '#fff' : '#37b24d'; x.fillRect(lx - 11 + k * 6, -20, 6, 22); } x.restore(); rr(lx - 11, -18, 32, 17, 8); stroke(3); } });
  // body
  ell(0, -74, 52, 48, RED, INK, 3.5); x.fillStyle = '#fff'; x.save(); x.beginPath(); x.ellipse(0, -74, 50, 46, 0, 0, 7); x.clip(); x.fillRect(-8, -125, 16, 100); x.fillStyle = '#343a4d'; x.fillRect(-60, -66, 120, 12); x.restore(); x.beginPath(); x.ellipse(0, -74, 52, 48, 0, 0, 7); stroke(3.5);
  if (has('bell')) { x.save(); x.translate(0, -58); x.scale(.5, .5); IT.bell(t); x.restore(); } else { x.fillStyle = '#ffd43b'; rr(-10, -68, 20, 16, 3); x.fill(); stroke(2.5); }
  // arms: left (screen) waves when asked, right holds the lantern
  const arm = (d, ang, mit, lan) => { x.save(); x.translate(d * 44, -92); x.rotate(ang); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 36); stroke(23); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 36); stroke(17, RED); x.fillStyle = '#fff'; rr(-12, 32, 24, 10, 5); x.fill(); stroke(2.5); circ(0, 50, 10.5, mit ? '#37b24d' : '#ffd9b8', INK, 3); if (mit) ell(d * -9, 46, 4.5, 6.5, '#37b24d', INK, 2.2);
    if (lan) { x.translate(0, 56); x.rotate(-ang); x.translate(0, 22); x.scale(.72, .72); IT.lantern(t); } x.restore(); };
  arm(-1, wave ? lerp(.35, 2.5 + Math.sin(t * 6) * .18, wave) : .35 + Math.sin(t * 1.5) * .04, has('mitten'), false); arm(1, -.45 + Math.sin(t * 1.5 + 1) * .03, true, has('lantern'));
  // head (same face as lib/santa.js, bigger)
  x.translate(0, -138); x.scale(1.55, 1.55);
  const B = [[-13, 6, 11], [0, 13, 14], [13, 6, 11], [-7, 19, 10], [8, 19, 10]];
  x.beginPath(); B.forEach(([a, b, r]) => { x.moveTo(a + r, b); x.arc(a, b, r, 0, 7); }); stroke(4.4); x.fillStyle = '#fff'; x.fill();
  if (!has('hat')) { [[-12, -13, 6], [-5, -18, 6.5], [4, -19, 6.5], [12, -14, 6]].forEach(([a, b, r]) => circ(a, b, r, '#f1f3f5', INK, 2)); }
  circ(0, -4, 16, '#ffd9b8', INK, 2.2); x.fillStyle = '#fff'; x.beginPath(); x.ellipse(6, 5, 7.5, 4.3, 0, 0, 7); x.ellipse(-6, 5, 7.5, 4.3, 0, 0, 7); x.fill();
  if (talk > 0) ell(0, 12, 4.2, 1.6 + talk * 3.6, '#8a2b3a'); else { x.beginPath(); x.arc(0, 9, 4, .3, Math.PI - .3); stroke(1.7); }
  circ(0, 1, 3.5, '#f29a8a'); [-10.5, 10.5].forEach(e => circ(e, 1, 3.3, 'rgba(255,120,130,.5)'));
  const bl = (t + .4) % 3.6 > 3.45; [-5.6, 5.6].forEach(e => { if (bl) { x.beginPath(); x.moveTo(e - 2.5, -5); x.lineTo(e + 2.5, -5); stroke(1.8); } else { circ(e, -5, 2.6, INK); circ(e + .8, -6, .9, '#fff'); } });
  if (has('hat')) { x.save(); x.translate(0, -24); x.scale(.62, .62); IT.hat(t); x.restore(); }
  x.restore();
}

// ---------- scenery with hiding places ----------
function drift(px, py, w, h) { x.beginPath(); x.moveTo(px - w, py); x.quadraticCurveTo(px - w * .6, py - h * 1.15, px, py - h); x.quadraticCurveTo(px + w * .7, py - h * .9, px + w, py); x.closePath(); x.fillStyle = '#fff'; x.fill(); stroke(3, '#a9c0e2'); }
function snowman(px, py, s, t) { x.save(); x.translate(px, py); x.scale(s, s); ell(0, 2, 36, 7, 'rgba(70,90,140,.22)'); x.beginPath(); x.moveTo(20, -48); x.lineTo(44, -62); stroke(5, '#7a5a44'); x.beginPath(); x.moveTo(-20, -48); x.lineTo(-40, -70); stroke(5, '#7a5a44'); circ(0, -28, 30, '#fff', INK, 3); circ(0, -74, 22, '#fff', INK, 3); [-8, 8].forEach(e => circ(e, -78, 3, INK)); x.beginPath(); x.moveTo(0, -73); x.lineTo(16, -69); x.lineTo(0, -66); x.closePath(); x.fillStyle = '#ff922b'; x.fill(); stroke(2); x.beginPath(); x.arc(-2, -68, 7, .5, Math.PI - .5); stroke(2.2); x.fillStyle = '#7950f2'; rr(-19, -58, 38, 9, 4); x.fill(); stroke(2.2); x.fillStyle = '#4dabf7'; x.beginPath(); x.arc(0, -90, 17, Math.PI, 0); x.closePath(); x.fill(); stroke(3); circ(0, -109, 5, '#fff', INK, 2); x.restore(); }
function rock(px, py, s) { x.save(); x.translate(px, py); x.scale(s, s); x.beginPath(); x.moveTo(-50, 0); x.quadraticCurveTo(-54, -34, -22, -40); x.quadraticCurveTo(14, -50, 38, -32); x.quadraticCurveTo(54, -20, 50, 0); x.closePath(); x.fillStyle = '#8f9bb3'; x.fill(); stroke(3); x.beginPath(); x.moveTo(-42, -26); x.quadraticCurveTo(-20, -48, 10, -44); x.quadraticCurveTo(34, -38, 42, -26); x.quadraticCurveTo(20, -34, 4, -28); x.quadraticCurveTo(-16, -34, -42, -26); x.closePath(); x.fillStyle = '#fff'; x.fill(); x.restore(); }
function ball(px, py) { circ(px, py, 15, '#ff6b6b', INK, 3); x.beginPath(); x.arc(px - 6, py, 15, -.95, .95); stroke(3, '#fff'); x.beginPath(); x.arc(px, py, 15, 0, 7); stroke(3); }
function cone(px, py) { ell(px, py, 10, 14, '#a9744f', INK, 2.5); [-6, 0, 6].forEach(d => { x.beginPath(); x.arc(px, py + d - 4, 7, .4, Math.PI - .4); stroke(2, '#6b4423'); }); }

const sayL = (c, who) => { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * .45) : 0; };
const hopH = (t, sp = 5, h = 7) => Math.abs(Math.sin(t * sp)) * h;
// o: found (number of rounds done), skip (index of the thing that is being shown separately), santa {..} or null, lift, pos
function scene(c, o = {}) {
  const t = c.t, f = o.found || 0, hid = i => i >= f && i !== o.skip, has = n => idx(n) < f;
  S.setT(t); sky(t); if (o.skyFx) o.skyFx(); x.save(); x.translate(0, o.pan || 0); land(t);
  const hide = n => { const r = ROUNDS[idx(n)]; if (hid(idx(n))) item(n, r.at[0], r.at[1], r.s, t); };
  if (hid(1)) { x.beginPath(); x.moveTo(150, 290); x.lineTo(150, 304); stroke(2.5, '#5b4636'); } hide('bell');
  if (hid(3)) { x.beginPath(); x.moveTo(818, 290); x.lineTo(818, 308); stroke(2.5, '#5b4636'); } hide('lantern');
  snowman(614, 452, .86, t); hide('mitten'); 
  ['lion', 'rhino', 'elephant', 'buffalo'].forEach((w, i) => { const px = o.pos ? o.pos[w] : STAND[w][0]; ell(px, G + 3, 90 * SC[w], 7, 'rgba(70,90,140,.25)');
    S.actor(ANI[w], px, !!o.moving, Math.max(sayL(c, w), o.act || 0), SC[w], { flip: STAND[w][1], blinkOff: BLINK[w], phase: BLINK[w], lift: o.hop ? hopH(t + i) : 0, noShadow: true }); });
  if (!o.moving) hide('hat');
  hide('boot'); drift(352, 478, 52, 34); hide('sack'); rock(838, 504, .9); ball(128, 500); cone(668, 500);
  if (o.santa !== null) santa(t, has, Object.assign({ talk: c.talk('santa') }, o.santa || {}));
  x.restore();
}
function dots(u, a, b) {
  if (TB) return; const kp = clamp((u - a) / .3) * clamp((b - u) / .2); if (kp <= 0) return;
  x.save(); x.globalAlpha = kp; x.fillStyle = 'rgba(255,255,255,.95)'; rr(W / 2 - 62, 106, 124, 38, 19); x.fill(); stroke(3); x.restore();
  for (let k = 0; k < 3; k++) { const q = clamp((u - a - .1 - k * .9) / .25); if (q > 0) circ(W / 2 - 34 + k * 34, 125, 9 * (.6 + .4 * ease(q)), INK); }
}
const RD = 15, QT = 3.4, AT = 8.2, FLY = 11.0, PUT = 12.1, BY = 212;
const ABUB = { hat: [277, 266], bell: [150, 200], boot: [260, 304], lantern: [818, 200], mitten: [700, 272], sack: [790, 336] };
const BUB = { lion: [120, 272], rhino: [215, 300], elephant: [740, 262], buffalo: [850, 284] };
function round(i) {
  const r = ROUNDS[i], [ax, ay] = r.at, pan = (ax - 480) / 600;
  return { d: RD, draw: (u, c) => {
      const k = win(u, AT, FLY + .3, .5), out = u > FLY ? i : -1, done = u >= PUT;
      scene(c, { found: done ? i + 1 : i, skip: out, hop: false });
      if (k > 0) { // soft dark night with one round light on the found thing
        const R = lerp(420, 64, ease(clamp((u - AT) / .8))); x.save(); x.beginPath(); x.rect(0, 0, W, H); x.arc(ax, ay, R, 0, Math.PI * 2, true); x.fillStyle = `rgba(16,22,64,${(.62 * k).toFixed(3)})`; x.fill('evenodd'); x.beginPath(); x.arc(ax, ay, R, 0, 7); x.globalAlpha = k; stroke(5, '#ffe27a'); x.restore();
        if (u < FLY) { item(r.n, ax, ay, r.s * (1 + .16 * Math.abs(Math.sin((u - AT) * 3.2)) * k), c.t, 1); C.sparkles(ax, ay, c.t, 8, 72, '#ffe27a'); } }
      if (u > FLY && !done) { const q = ease((u - FLY) / (PUT - FLY)), [bx, by] = ON[r.n]; item(r.n, lerp(ax, bx, q), lerp(ay, by, q) - Math.sin(q * Math.PI) * 90, lerp(r.s, .95, q), c.t); }
      if (u > PUT && u < PUT + 1.4) C.sparkles(ON[r.n][0], ON[r.n][1], c.t, 8, 56, '#fff3bf');
      flakes(c.t); },
    after: (u, c) => { if (TB) return; dots(u, QT + 1.4, AT - .1);
      const k = win(u, QT, AT - .05, .3); if (k > 0) { x.save(); x.globalAlpha = k; x.fillStyle = '#fffaf0'; rr(W - 152, 24, 112, 104, 22); x.fill(); stroke(4); item(r.n, W - 98, 76, 1.0, c.t); x.restore(); } },
    big: NOTB([[`Can you find the ${r.word}?`, QT, AT - .1, 440, 62, 46, '#ffd43b'], [`${r.word}!`, AT, 12.4, 480, 84, 76, '#ffd43b']]),
    says: NOTB([['santa', r.ask, .4, 3.2, SX, BY, 28], [r.who, r.say, AT + .5, FLY - .1, ...ABUB[r.n], 26], ['santa', r.got, PUT + .2, 14.7, SX, BY, 28]]),
    sfx: [[QT, 'twinkle:D6', .22], ...[0, 1, 2].map(k => [QT + 1.5 + k * .9, 'tick', .3]), [AT, 'spot', .6, pan], [FLY, 'whoosh', .16, pan], [PUT, 'puton', .6], [PUT + .1, 'chime:G5', .3], ...(r.n === 'bell' ? [[AT + .6, 'jinglebell', .8, pan], [PUT + .3, 'jinglebell', .8]] : [])] };
}

St.episode({
  title: ["Santa's Lost Things", 66], sub: 'Can you find them?', accent: '#c1121f', cardBg: '#fff6f0',
  end: ['Merry Christmas!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'santalost', shift: 0 },
  shots: [
    { d: 15, draw: (u, c) => { scene(c, { hop: false, santa: { lift: 0 } }); flakes(c.t); },
      says: NOTB([['santa', 'Ho, ho... oh no!', 5.0, 7.6, SX, BY, 30], ['santa', 'I lost my things in the snow!', 7.9, 11.2, SX, BY, 28], ['elephant', "Let's help Santa!", 11.5, 14.4, ...BUB.elephant, 28]]),
      sfx: [[1.0, 'sleigh', .2], [5.0, 'jinglebell', .25], [11.5, 'trumpet', .1, .4]] },
    ...ROUNDS.map((_, i) => round(i)),
    // recap: the six things on six cards
    { d: 13, draw: (u, c) => { scene(c, { found: 6 }); flakes(c.t);
        const k = clamp((u - .4) / .5) * clamp((12.6 - u) / .5); if (k <= 0 || TB) return; x.save(); x.globalAlpha = k; x.fillStyle = 'rgba(28,38,92,.94)'; x.fillRect(0, 0, W, H);
        ROUNDS.forEach((r, i) => { const t0 = 1.6 + i * 1.4, q = clamp((u - t0) / .35); if (q <= 0) return; const on = u >= t0 && u < t0 + 1.4, cx = 210 + (i % 3) * 270, cy = 212 + Math.floor(i / 3) * 186, s = (.6 + .4 * ease(q)) * (on ? 1.05 : 1);
          x.save(); x.globalAlpha = k * q; x.translate(cx, cy); x.scale(s, s); x.fillStyle = on ? '#fff3bf' : '#fffaf0'; rr(-112, -80, 224, 160, 24); x.fill(); stroke(4); item(r.n, 0, -18, 1.45, c.t); x.font = C.FONT(34); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#c1121f'; x.fillText(r.word.toLowerCase(), 0, 54); x.restore(); });
        x.restore(); },
      big: NOTB([['We found them all!', .7, 12.3, W / 2, 72, 56, '#ffd43b']]),
      sfx: ROUNDS.map((_, i) => [1.6 + i * 1.4, `chime:${['G5', 'A5', 'B5', 'D6', 'E6', 'G6'][i]}`, .42]).concat([[10.2, 'cheer', .25]]) },
    // thank you, Santa waves, vanishes in sparkles and flies over in his sleigh; the friends walk home
    { d: 25, draw: (u, c) => { const go = clamp((u - 8.6) / .6), ex = ease(clamp((u - 13.9) / 3.7)), mv = u > 13.9 && ex < 1;
        const k = clamp((u - 9.6) / 6.6);
        scene(c, { found: 6, pan: 240 * ease(clamp((u - 17.4) / 2.2)), hop: u > 3 && u < 6, santa: go < 1 ? { wave: ease(clamp((u - .6) / .5)), lift: go * 30 } : null, moving: mv,
          pos: { lion: lerp(84, -260, ex), rhino: lerp(232, -140, ex), elephant: lerp(752, 1110, ex), buffalo: lerp(894, 1240, ex) },
          skyFx: () => { if (k > 0 && k < 1) SN.sleigh(lerp(-230, 1250, k), 205 - Math.sin(k * Math.PI) * 90, c.t, { s: .95, rot: -.1 * Math.cos(k * Math.PI), trail: true, wave: 1, talk: c.talk('santa2') }); } });
        if (u > 8.2 && u < 10) C.sparkles(SX, 380, c.t, 16, lerp(60, 130, clamp((u - 8.2) / 1.6)), '#fff3bf'); flakes(c.t); },
      says: NOTB([['santa', 'Thank you, my friends!', .5, 3.2, SX, BY, 30], ['lion', "You're welcome!", 3.4, 5.6, ...BUB.lion, 27], ['santa', 'Merry Christmas! Bye-bye!', 5.8, 8.4, SX, BY, 29], ['elephant', 'Bye-bye, Santa!', 11.2, 13.8, 720, 262, 28]]),
      sfx: [[.5, 'jinglebell', .5], [5.8, 'sleigh', .25], [8.4, 'spot', .6], [9.8, 'sleigh', .35, -.6], [11.2, 'sleigh', .32, -.1], [12.6, 'sleigh', .3, .3], [14.0, 'sleigh', .2, .7], [11.3, 'trumpet', .1, .4], [14.6, 'crunch', .2, -.5], [15.3, 'crunch', .2, .5], [16, 'crunch', .2, -.5], [16.7, 'crunch', .16, .5]] },
  ],
});
