// The Big Four – Warm or Cold? (English story episode). A grey, snowy winter morning on the savanna: the friends meet Bibi
// (new own-design character: a tiny white snow bunny with pink ears) who sits by a snowdrift, shivering – "Brrr! I'm so cold!"
// Leo: "Let's help Bibi get warm!" Ella pops up two wooden crates, WARM (sun badge) and COLD (snowflake badge). One by one a friend
// finds something in the snow and we ask slowly, with a 3-dot pause: Boris – a snowball ("Cold!"), Ella – her woolly scarf
// ("Warm!"), Nico – icicles ("Cold!"), Leo – a mug of cocoa with steam ("Warm!"). Each thing goes into its crate.
// Then Ella wraps her scarf round Bibi (being kind), Leo gives her the cocoa (sip, sip), the cloud drifts away and the sun comes
// out – "I'm warm now!" "Being kind keeps us warm!" Recap card WARM (scarf, cocoa, sun) / COLD (snowball, icicle, snowflake),
// bye-bye, the friends walk off before the subscribe pill. Learning moments: WARM / COLD (opposites), sorting, being kind.
// New music warmcold_long (lib/audio_warmcold.py): cosy 3/4 waltz in E-flat – euphonium lead (new), clavichord waltz chords (new),
// pizzicato bass, soft brushes, icy glass-bell sparkles (new); new sfx shiver, sip, sunglow, wrap.
const C = require('../lib/common'), S = require('../lib/safari');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, hash, rr } = C;
const ANI = { lion: S.lion, elephant: S.elephant, rhino: S.rhino, buffalo: S.buffalo };
const INK = '#1d3557', G = S.GROUND;
const TB = !!process.env.THUMBBG;
const NOTB = a => TB ? [] : a;

const SC = { elephant: .6, lion: .56, rhino: .56, buffalo: .56 };
const HOFF = { elephant: 82, lion: 58, rhino: 78, buffalo: 74 };
const BLINK = { elephant: .8, lion: .2, rhino: 1.6, buffalo: 2.4 };
const STAND = { lion: [82, true], rhino: [192, true], elephant: [776, false], buffalo: [880, false] };
const HBY = { lion: 300, rhino: 300, elephant: 268, buffalo: 296 };   // bubble heights per friend
const QY = 70, BX = 480, BBY = 290;                                     // Bibi x, Bibi bubble y
const WARMX = 335, COLDX = 625, CRY = 404;                              // crates
const SPX = 480, SPY = 238;                                             // spotlight
const WC = '#e8590c', CC = '#1c7ed6';
const say = (c, who, k = .45) => { const v = c.talk(who); return v > 0 ? (who === 'elephant' ? .12 + v * .04 : v * k) : 0; };
const hopH = (t, sp = 6, h = 8) => Math.abs(Math.sin(t * sp)) * h;
const ell = (cx, cy, rx, ry, f, s, lw = 3) => C.ell(cx, cy, rx, ry, f, s, lw);
const arcP = (a, b, h, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k) - Math.sin(k * Math.PI) * h];
const standHead = who => STAND[who][0] + (STAND[who][1] ? 1 : -1) * HOFF[who] * SC[who];

// ---------- winter savanna; sunK 0 = grey with the sun behind a cloud, 1 = sunny ----------
function sky(t, sunK) {
  const g = x.createLinearGradient(0, 0, 0, 340);
  g.addColorStop(0, C.mix('#b6c8da', '#9fd0f5', sunK)); g.addColorStop(1, C.mix('#e9eef4', '#f4f9fd', sunK));
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // sun (with a warm glow when it comes out)
  if (sunK > 0) ell(150, 96, 70 + 20 * sunK, 70 + 20 * sunK, `rgba(255,236,170,${.55 * sunK})`);
  sun(150, 96, 1, t, sunK > .5);
  // big soft cloud in front of the sun, drifts away to the left
  const cx = lerp(150, -260, ease(sunK)), cy = 104;
  x.fillStyle = 'rgba(244,247,251,.98)'; x.strokeStyle = 'rgba(150,170,195,.7)'; x.lineWidth = 3; x.beginPath();
  [[-70, 12, 40], [-26, -14, 52], [30, -6, 48], [76, 14, 36], [0, 22, 44]].forEach(([a, b, r]) => { x.moveTo(cx + a + r, cy + b); x.arc(cx + a, cy + b, r, 0, 7); });
  x.fill();
  for (let i = 0; i < 4; i++) { const px = ((hash(i + 3) * 1200 - t * (5 + i * 2)) % 1200 + 1200) % 1200 - 120, py = 46 + hash(i + 11) * 80;
    if (px > 40 && px < 320) continue;
    x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); [[0, 0, 20], [24, -10, 26], [50, 0, 20]].forEach(([a, b, r]) => { x.moveTo(px + a + r, py + b); x.arc(px + a, py + b, r, 0, 7); }); x.fill(); }
}
function snowyAcacia(px, py, s) {
  S.acacia(px, py, s);
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(px - 6 * s, py - 104 * s, 62 * s, 8 * s, 0, 0, 7); x.ellipse(px + 22 * s, py - 101 * s, 36 * s, 6 * s, 0, 0, 7); x.fill();
}
function land(t) {
  S.mountain();
  x.fillStyle = '#e2edf8'; x.beginPath(); x.moveTo(0, 342);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 330 + Math.sin(i * .012 + 1) * 7); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  snowyAcacia(700, 350, .5); snowyAcacia(250, 352, .42);
  x.fillStyle = '#f4f9fd'; x.beginPath(); x.moveTo(0, 384);
  for (let i = 0; i <= W; i += 10) x.lineTo(i, 376 + Math.sin(i * .008 + .5) * 8); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  snowyAcacia(36, 398, .95); snowyAcacia(934, 402, .8);
  ell(W / 2, G + 12, 640, 40, '#e8f1f9');
  x.strokeStyle = '#c9a25a'; x.lineWidth = 2.2; x.lineCap = 'round';
  for (let i = 0; i < 36; i++) { const gx = hash(i + 17) * W, gh = 6 + hash(i * 5) * 9, sw = Math.sin(t * 1.5 + gx * .02) * 2;
    x.beginPath(); x.moveTo(gx, 382); x.quadraticCurveTo(gx + sw * .5, 382 - gh * .6, gx + sw, 382 - gh); x.stroke(); }
  // Bibi's snowdrift
  x.fillStyle = '#ffffff'; x.strokeStyle = '#c3d6ea'; x.lineWidth = 3; x.beginPath(); x.moveTo(BX - 70, G + 4);
  x.quadraticCurveTo(BX - 50, G - 58, BX + 6, G - 50); x.quadraticCurveTo(BX + 60, G - 44, BX + 74, G + 4); x.closePath(); x.fill(); x.stroke();
}
function flakes(t, n = 22, k = 1) {
  if (k <= 0) return;
  for (let i = 0; i < n; i++) { const sp = 14 + hash(i + 2) * 12, r = 1.4 + hash(i + 4) * 1.8;
    const fx = (hash(i + 30) * (W + 40) + Math.sin(t * .7 + i) * 14) - 20, fy = ((hash(i + 8) * 600 + t * sp) % 600) - 30;
    ell(fx, fy, r, r, `rgba(255,255,255,${.95 * k})`, `rgba(110,140,180,${.4 * k})`, 1); }
}
function scene(t, sunK = 0) { S.setT(t); sky(t, sunK); land(t); }

// ---------- things to sort ----------
function sun(cx, cy, s, t, smile = true) {
  x.save(); x.translate(cx, cy); x.scale(s, s);
  for (let i = 0; i < 8; i++) { const a = t * .25 + i * Math.PI / 4; x.strokeStyle = 'rgba(247,180,40,.9)'; x.lineWidth = 5; x.lineCap = 'round';
    x.beginPath(); x.moveTo(Math.cos(a) * 52, Math.sin(a) * 52); x.lineTo(Math.cos(a) * 66, Math.sin(a) * 66); x.stroke(); }
  ell(0, 0, 42, 42, '#ffd43b', '#f59f00', 3.5);
  const bl = (t % 3.6) > 3.45;
  [-1, 1].forEach(d => { if (bl || !smile) { x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.arc(d * 14, -4, 6, Math.PI + .3, -.3); x.stroke(); } else ell(d * 14, -6, 4.5, 6, INK); });
  x.strokeStyle = INK; x.lineWidth = 3.5; x.beginPath(); x.arc(0, 6, 15, .35, Math.PI - .35); x.stroke();
  x.fillStyle = 'rgba(255,120,90,.5)'; [-1, 1].forEach(d => { x.beginPath(); x.arc(d * 27, 8, 7, 0, 7); x.fill(); });
  x.restore();
}
function snowball(cx, cy, s, t) {
  x.save(); x.translate(cx, cy); x.scale(s, s);
  ell(0, 0, 34, 34, '#ffffff', '#6f93bd', 3.5); ell(8, 12, 20, 12, 'rgba(165,200,235,.45)');
  ell(-12, -12, 9, 6, 'rgba(255,255,255,.95)');
  [[-14, 6], [10, -10], [16, 8], [-2, 18]].forEach(([a, b]) => ell(a, b, 2.2, 2.2, 'rgba(120,160,205,.6)'));
  C.sparkles(0, 0, t, 4, 44, '#a5d8ff');
  x.restore();
}
function icicles(cx, cy, s, t) {
  x.save(); x.translate(cx, cy); x.scale(s, s);
  x.fillStyle = '#ffffff'; x.strokeStyle = '#6f93bd'; x.lineWidth = 3; rr(-42, -36, 84, 18, 9); x.fill(); x.stroke();
  [[-26, 44], [-6, 66], [16, 52], [32, 34]].forEach(([a, len], i) => {
    x.fillStyle = '#d0ebff'; x.strokeStyle = '#4a7fb5'; x.lineWidth = 3; x.beginPath();
    x.moveTo(a - 9, -20); x.lineTo(a + 9, -20); x.lineTo(a + 1, -20 + len); x.closePath(); x.fill(); x.stroke();
    x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 2; x.beginPath(); x.moveTo(a - 3, -16); x.lineTo(a - 1, -20 + len * .6); x.stroke();
    const dk = ((t * .7 + i * .37) % 1); ell(a + 1, -16 + len + dk * 14, 2.6, 3.4, `rgba(116,192,252,${1 - dk})`);
  });
  x.restore();
}
function scarf(cx, cy, s, t) {
  x.save(); x.translate(cx, cy); x.scale(s, s); x.rotate(-.28 + Math.sin(t * 1.4) * .04);
  const band = (bx, by, w, h, rot) => {
    x.save(); x.translate(bx, by); x.rotate(rot);
    rr(-w / 2, -h / 2, w, h, 8); x.save(); x.clip();
    for (let i = -w / 2; i < w / 2; i += 16) { x.fillStyle = Math.round((i + w / 2) / 16) % 2 ? '#ffe8cc' : '#e03131'; x.fillRect(i, -h / 2, 16, h); }
    x.restore(); x.strokeStyle = INK; x.lineWidth = 3; rr(-w / 2, -h / 2, w, h, 8); x.stroke();
    x.strokeStyle = '#e03131'; x.lineWidth = 2.5; for (let k = -h / 2 + 4; k <= h / 2 - 4; k += 6) { x.beginPath(); x.moveTo(w / 2, k); x.lineTo(w / 2 + 10, k + 1); x.stroke(); x.beginPath(); x.moveTo(-w / 2, k); x.lineTo(-w / 2 - 10, k + 1); x.stroke(); }
    x.restore();
  };
  band(-6, 8, 112, 26, .5); band(4, -6, 112, 26, -.15);
  x.restore();
}
function cocoa(cx, cy, s, t, steam = true) {
  x.save(); x.translate(cx, cy); x.scale(s, s);
  if (steam) { x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 4; x.lineCap = 'round';
    [-12, 2, 16].forEach((a, i) => { const ph = t * 2 + i; x.globalAlpha = .55 + .35 * Math.sin(ph);
      x.beginPath(); x.moveTo(a, -34); x.bezierCurveTo(a + 9 * Math.sin(ph), -46, a - 9 * Math.sin(ph), -58, a + 3, -72); x.stroke();
      x.strokeStyle = 'rgba(160,170,190,.6)'; x.lineWidth = 1.5; x.stroke(); x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 4; });
    x.globalAlpha = 1; }
  x.fillStyle = '#f08c00'; x.strokeStyle = INK; x.lineWidth = 3.5;
  x.beginPath(); x.arc(30, 0, 13, -Math.PI / 2, Math.PI / 2); x.lineWidth = 7; x.strokeStyle = INK; x.stroke(); x.lineWidth = 3.5; x.strokeStyle = '#f08c00'; x.stroke();
  x.strokeStyle = INK; x.lineWidth = 3.5; rr(-30, -28, 60, 58, 12); x.fill(); x.stroke();
  ell(0, -28, 30, 7, '#7b4a2a', INK, 3); rr(-8, -36, 16, 10, 3); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 2; x.stroke();
  x.fillStyle = '#ffe8cc'; for (let i = 0; i < 3; i++) ell(-15 + i * 15, 6, 4, 4, '#ffd8a8');
  ell(-14, 18, 3, 3, '#ffd8a8');
  x.restore();
}
function snowflake(cx, cy, s, t) {
  x.save(); x.translate(cx, cy); x.scale(s, s); x.rotate(t * .3);
  x.strokeStyle = INK; x.lineCap = 'round';
  [[7, INK], [4, '#74c0fc']].forEach(([lw, col]) => { x.strokeStyle = col; x.lineWidth = lw;
    for (let i = 0; i < 6; i++) { x.save(); x.rotate(i * Math.PI / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -36);
      x.moveTo(0, -18); x.lineTo(-10, -28); x.moveTo(0, -18); x.lineTo(10, -28); x.stroke(); x.restore(); } });
  ell(0, 0, 6, 6, '#74c0fc', INK, 2.5);
  x.restore();
}
const ITEM = { snowball, icicles, scarf, cocoa, sun, snowflake };
const drawItem = (n, cx, cy, s, t) => ITEM[n](cx, cy, s, t);

// ---------- crates ----------
function crate(cx, label, col, k, t) {
  if (k <= 0) return;
  const pop = ease(k), y0 = lerp(G + 10, CRY, pop);
  x.save(); x.globalAlpha = clamp(k * 2);
  x.fillStyle = '#b07a45'; x.strokeStyle = INK; x.lineWidth = 3; rr(cx - 66, y0, 132, 56, 7); x.fill(); x.stroke();
  x.strokeStyle = '#8a5a2e'; x.lineWidth = 2; [y0 + 14, y0 + 42].forEach(yy => { x.beginPath(); x.moveTo(cx - 62, yy); x.lineTo(cx + 62, yy); x.stroke(); });
  x.fillStyle = '#fff8ec'; x.strokeStyle = col; x.lineWidth = 3; rr(cx - 50, y0 + 10, 100, 36, 10); x.fill(); x.stroke();
  x.font = C.FONT(26); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = col; x.fillText(label, cx + 10, y0 + 30);
  if (label === 'WARM') { x.save(); x.translate(cx - 36, y0 + 28); x.scale(.17, .17); sun(0, 0, 1, t); x.restore(); }
  else snowflake(cx - 36, y0 + 28, .3, t);
  ell(cx, y0 + 1, 62, 5, 'rgba(255,255,255,.9)');
  x.restore();
}
const slot = (cx, i) => [cx - 30 + i * 60, CRY - 22];

// ---------- Bibi the snow bunny ----------
// o: shiver 0..1, scarf 0..1, mug 0..1, sip 0..1, happy, act (talk), lift
function bibi(px, c, o = {}) {
  const t = c.t, sh = o.shiver || 0;
  const jx = Math.sin(t * 70) * 1.8 * sh, lift = o.lift || 0;
  ell(px, G + 3, 34, 6, 'rgba(90,120,160,.25)');
  x.save(); x.translate(px + jx, G - lift); x.scale(1.1, 1.1);
  const bl = (t + 1.3) % 3.7 > 3.55;
  // ears (droop a little when cold, perk up when happy)
  const ea = (o.happy ? .08 : .32 * sh) + Math.sin(t * 2) * .03;
  [-1, 1].forEach(d => { x.save(); x.translate(d * 9, -78); x.rotate(d * (.12 + ea));
    ell(0, -22, 8.5, 24, '#fdfcff', INK, 3); ell(0, -20, 4.5, 17, '#ffc9d6'); x.restore(); });
  ell(-26, -16, 9, 9, '#ffffff', INK, 2.5);                  // tail
  ell(0, -27, 29, 26, '#fdfcff', INK, 3);                    // body
  ell(0, -20, 16, 13, '#f1f3f5');
  [-1, 1].forEach(d => ell(d * 14, -3, 12, 6, '#fdfcff', INK, 2.5));
  ell(0, -62, 24, 21, '#fdfcff', INK, 3);                    // head
  // eyes
  [-1, 1].forEach(d => { if (bl) { x.strokeStyle = INK; x.lineWidth = 2.5; x.beginPath(); x.moveTo(d * 9 - 4, -64); x.lineTo(d * 9 + 4, -64); x.stroke(); }
    else { ell(d * 9, -64, 4.5, 5, INK); ell(d * 9 - 1.4, -65.8, 1.6, 1.6, '#fff'); } });
  ell(0, -56, 3.2, 2.4, '#e7728a');
  ell(-15, -55, 5, 3.4, `rgba(255,130,160,${o.happy ? .6 : .35})`); ell(15, -55, 5, 3.4, `rgba(255,130,160,${o.happy ? .6 : .35})`);
  const act = o.act || 0;
  if (act > .05) ell(0, -49, 4, 2 + act * 4, '#c2255c', INK, 1.5);
  else if (o.happy) { x.strokeStyle = INK; x.lineWidth = 2.2; x.beginPath(); x.arc(0, -52, 5, .3, Math.PI - .3); x.stroke(); }
  else { x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(-4, -49); x.quadraticCurveTo(-2, -51, 0, -49); x.quadraticCurveTo(2, -47, 4, -49); x.stroke(); }
  // scarf
  const sk = o.scarf || 0;
  if (sk > 0) { x.save(); x.globalAlpha = clamp(sk * 2);
    x.save(); rr(-25, -47, 50, 12, 6); x.clip(); for (let i = -25; i < 25; i += 9) { x.fillStyle = Math.round((i + 25) / 9) % 2 ? '#ffe8cc' : '#e03131'; x.fillRect(i, -47, 9, 12); } x.restore();
    x.strokeStyle = INK; x.lineWidth = 2.5; rr(-25, -47, 50, 12, 6); x.stroke();
    x.save(); x.translate(12, -38); x.rotate(.15 + Math.sin(t * 2) * .05); x.save(); rr(-6, 0, 12, 28, 4); x.clip();
    for (let i = 0; i < 28; i += 7) { x.fillStyle = Math.round(i / 7) % 2 ? '#ffe8cc' : '#e03131'; x.fillRect(-6, i, 12, 7); } x.restore();
    rr(-6, 0, 12, 28, 4); x.stroke(); x.restore();
    x.restore(); }
  // paws / mug
  const mk = o.mug || 0;
  if (mk > 0) { x.save(); x.globalAlpha = clamp(mk * 2); const sp = o.sip || 0;
    x.save(); x.translate(0, lerp(-24, -44, sp)); x.rotate(-sp * .35); cocoa(0, 0, .42, t, sp < .5); x.restore(); x.restore(); }
  [-1, 1].forEach(d => ell(d * 11, mk > 0 ? -26 - (o.sip || 0) * 18 : -24, 7, 6, '#fdfcff', INK, 2.5));
  x.restore();
  // little 'brrr' lines when cold
  if (sh > .3) { x.strokeStyle = `rgba(28,126,214,${(sh - .3) * 1.2})`; x.lineWidth = 2.5; x.lineCap = 'round';
    [-1, 1].forEach(d => [0, 1, 2].forEach(k => { const yy = G - 78 + k * 14, xx = px + d * (44 + Math.sin(t * 30 + k) * 2);
      x.beginPath(); x.moveTo(xx, yy); x.lineTo(xx + d * 9, yy - 2); x.stroke(); })); }
}

// ---------- the Big Four ----------
function walker(who, px, flip, c, o = {}) {
  ell(px, G + 3, 90 * SC[who], 7, 'rgba(90,120,160,.22)');
  S.actor(ANI[who], px, !!o.moving, o.act ?? say(c, who), SC[who], { flip, blinkOff: BLINK[who], phase: BLINK[who], lift: o.lift || 0, noShadow: true });
}
const friendsAt = (c, o = {}) => ['lion', 'rhino', 'elephant', 'buffalo'].forEach((w, i) => {
  if (o.skip && o.skip.includes(w)) return;
  walker(w, STAND[w][0], STAND[w][1], c, { lift: o.hop ? hopH(c.t + i, 5, 6) : 0 });
});

// 3-dot pause pill under a question
function dots(u, c, qT, ansT) {
  if (TB) return;
  const kp = clamp((u - qT - 1.5) / .3) * clamp((ansT - .1 - u) / .2);
  if (kp > 0) { x.save(); x.globalAlpha = kp; x.fillStyle = 'rgba(255,255,255,.92)'; x.strokeStyle = INK; x.lineWidth = 3; rr(W / 2 - 62, 108, 124, 40, 20); x.fill(); x.stroke(); x.restore(); }
  for (let k = 0; k < 3; k++) { const a = qT + 1.6 + k * .8; if (u < a || u > ansT - .1) continue;
    const kk = clamp((u - a) / .25), r = 9 * (.6 + .4 * ease(kk)) * (1 + .1 * Math.sin(c.t * 6 + k));
    C.ell(W / 2 - 34 + k * 34, 128, r, r, INK); }
}
const dotSfx = qT => [0, 1, 2].map(k => [qT + 1.6 + k * .8, 'tick', .3]);
const big = (txt, a, b, col, size = 56) => [txt, a, b, W / 2, QY, size, col];

// sorting state: what is in each crate at the start of a shot
const ROUNDS = [
  { who: 'buffalo', item: 'snowball', name: 'snowball', find: 'I found a snowball!', ans: 'COLD', react: 'Brrr!' },
  { who: 'elephant', item: 'scarf', name: 'scarf', find: 'Look! My woolly scarf!', ans: 'WARM', react: 'Ooh, warm!' },
  { who: 'rhino', item: 'icicles', name: 'icicle', find: 'Look! Icicles!', ans: 'COLD', react: 'Brrr!' },
  { who: 'lion', item: 'cocoa', name: 'cocoa', find: 'I have hot cocoa!', ans: 'WARM', react: 'Ooh, warm!' },
];
function crates(c, done, o = {}) {
  crate(WARMX, 'WARM', WC, o.kw ?? 1, c.t); crate(COLDX, 'COLD', CC, o.kc ?? 1, c.t);
  const n = { WARM: 0, COLD: 0 };
  for (let i = 0; i < done; i++) { const r = ROUNDS[i]; const k = n[r.ans]++;
    if (o.hide && o.hide.includes(r.item)) continue;
    const [sx, sy] = slot(r.ans === 'WARM' ? WARMX : COLDX, k); drawItem(r.item, sx, sy, .5, c.t); }
}
function spotlight(k, col, t) {
  if (k <= 0) return;
  x.save(); x.globalAlpha = clamp(k * 1.5);
  ell(SPX, SPY, 70, 70, 'rgba(255,255,255,.88)', col || '#adb5bd', 4);
  x.restore();
}

// one sorting round (15 s): find → spotlight → question + dots → answer → into the crate → Bibi reacts
const RD = 15, QT = 4.4, AT = 9.2;
function roundShot(i) {
  const r = ROUNDS[i], col = r.ans === 'WARM' ? WC : CC, crX = r.ans === 'WARM' ? WARMX : COLDX;
  const kIn = ROUNDS.slice(0, i).filter(q => q.ans === r.ans).length;
  const FROMX = { elephant: 748, rhino: 236 };   // keep the found thing clear of the crate labels
  const from = [FROMX[r.who] ?? standHead(r.who) + (STAND[r.who][1] ? 26 : -26), G - 26], [tx, ty] = slot(crX, kIn);
  const warmBefore = ROUNDS.slice(0, i).filter(q => q.ans === 'WARM').length;
  const pos = u => {
    if (u < 3.2) return [from[0], from[1], .75];
    if (u < 4.2) { const k = ease((u - 3.2) / 1.0), p = arcP(from, [SPX, SPY], 60, k); return [p[0], p[1], lerp(.75, 1.25, k)]; }
    if (u < 10.6) return [SPX, SPY + Math.sin(u * 2.4) * 3, 1.25];
    const k = ease(clamp((u - 10.6) / 1.2)), p = arcP([SPX, SPY], [tx, ty], 50, k); return [p[0], p[1], lerp(1.25, .5, k)];
  };
  return {
    d: RD, draw: (u, c) => {
      scene(c.t, 0);
      crates(c, i);
      const isWarm = r.ans === 'WARM';
      const shv = isWarm && u > 12 ? .6 : (u > 12 && u < 14.6 ? 1 : .8);
      bibi(BX, c, { shiver: shv, act: c.talk('bibi') * .9, happy: isWarm && u > 12 });
      friendsAt(c, { hop: false });
      if (u > .6) {
        const pk = clamp((u - .6) / .4), [px, py, s] = pos(u);
        if (u < 1.4) C.sparkles(from[0], from[1], c.t, 6, 40, '#ffffff');
        if (u > 4.0 && u < 10.8) spotlight(Math.min(clamp((u - 4.0) / .4), clamp((10.8 - u) / .3)), u > AT ? col : null, c.t);
        x.save(); x.globalAlpha = pk; drawItem(r.item, px, py, s * (.6 + .4 * ease(pk)), c.t); x.restore();
        if (u > AT && u < AT + 1.4) C.sparkles(SPX, SPY, c.t, 10, 90, isWarm ? '#ffa94d' : '#a5d8ff');
        if (u > 11.7 && u < 12.8) C.sparkles(tx, ty, c.t, 6, 36, isWarm ? '#ffa94d' : '#a5d8ff');
      }
      flakes(c.t);
    },
    after: (u, c) => dots(u, c, QT, AT),
    big: NOTB([big(`Is the ${r.name} warm or cold?`, QT, AT - .15, '#7048e8', 46), big(r.ans === 'WARM' ? 'Warm!' : 'Cold!', AT, 12.6, col, 70)]),
    says: NOTB([[r.who, r.find, .5, 3.1, standHead(r.who) + (STAND[r.who][1] ? 40 : -40), HBY[r.who], 28], ['bibi', r.react, 12.3, 14.6, BX, BBY, 28]]),
    sfx: [[.6, 'poof', .3, (from[0] - 480) / 600], [.7, 'twinkle:G6', .2], [3.2, 'whoosh', .2], [QT, 'twinkle:E6', .25], ...dotSfx(QT),
          [AT, r.ans === 'WARM' ? 'chime:D#6' : 'icebell:A#6', .45], [AT + .1, r.ans === 'WARM' ? 'sunglow' : 'shiver', r.ans === 'WARM' ? .35 : .4],
          [10.6, 'whoosh', .18], [11.8, 'pop', .3, (crX - 480) / 600],
          ...(r.ans === 'COLD' ? [[12.3, 'shiver', .4]] : [[12.3, 'squeak', .2]]), ...(i === 0 ? [] : [])],
  };
}

// ---------- shot lengths ----------
const D = [16, 13, RD, RD, RD, RD, 24, 22];

St.episode({
  title: ['Warm or Cold?', 76], sub: 'The Big Four', accent: WC, cardBg: '#fff8f0',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'warmcold', shift: 0 },
  thumb: ['Warm or Cold?', 'The Big Four'],
  shots: [
    // 0 – a grey snowy morning: the friends meet Bibi, who is shivering by a snowdrift
    { d: D[0], draw: (u, c) => {
        scene(c.t, 0);
        const wk = ease(clamp(u / 4.0)), mv = u < 4.0;
        bibi(BX, c, { shiver: 1, act: c.talk('bibi') * .9 });
        walker('lion', lerp(-120, STAND.lion[0], wk), true, c, { moving: mv });
        walker('rhino', lerp(-60, STAND.rhino[0], wk), true, c, { moving: mv });
        walker('elephant', lerp(1100, STAND.elephant[0], wk), false, c, { moving: mv });
        walker('buffalo', lerp(1180, STAND.buffalo[0], wk), false, c, { moving: mv });
        flakes(c.t);
      },
      says: NOTB([['elephant', 'Hello, little bunny!', 4.8, 7.2, standHead('elephant') - 40, HBY.elephant, 28], ['bibi', "Hi! I'm Bibi. Brrr!", 7.4, 10.0, BX, BBY, 28],
                  ['lion', "Let's help Bibi get warm!", 10.4, 13.4, standHead('lion') + 110, HBY.lion, 27], ['bibi', 'I\'m so cold!', 13.6, 15.6, BX, BBY, 28]]),
      sfx: [[.3, 'crunch', .25, -.6], [.9, 'crunch', .25, .6], [1.5, 'crunch', .25, -.5], [2.1, 'crunch', .25, .5], [2.7, 'crunch', .2, -.4], [3.3, 'crunch', .2, .4],
            [4.8, 'trumpet', .1, .5], [7.4, 'shiver', .4], [10.4, 'roar', .06, -.6], [13.6, 'shiver', .45]] },

    // 1 – Ella: "Let's find WARM things!" – two crates pop up out of the snow: WARM and COLD
    { d: D[1], draw: (u, c) => {
        scene(c.t, 0);
        crates(c, 0, { kw: clamp((u - 4.2) / .6), kc: clamp((u - 5.4) / .6) });
        if (u > 4.2 && u < 5.2) C.sparkles(WARMX, CRY + 10, c.t, 8, 70, '#ffa94d');
        if (u > 5.4 && u < 6.4) C.sparkles(COLDX, CRY + 10, c.t, 8, 70, '#a5d8ff');
        bibi(BX, c, { shiver: .8, act: c.talk('bibi') * .9 });
        friendsAt(c, { hop: u > 9.6 && u < 12 });
        flakes(c.t);
      },
      big: NOTB([big('Warm or cold?', 3.8, 8.8, '#7048e8', 64)]),
      says: NOTB([['elephant', "Let's find WARM things!", .6, 3.6, standHead('elephant') - 70, HBY.elephant, 28], ['rhino', "Let's look!", 9.4, 12.0, standHead('rhino') + 40, HBY.rhino, 28]]),
      sfx: [[.6, 'trumpet', .1, .5], [3.8, 'twinkle:E6', .25], [4.2, 'pop', .35, -.3], [4.3, 'chime:D#6', .35], [5.4, 'pop', .35, .3], [5.5, 'icebell:A#6', .45],
            [9.4, 'snort', .1, -.4], [9.8, 'crunch', .2, -.5], [10.4, 'crunch', .2, .5]] },

    roundShot(0), roundShot(1), roundShot(2), roundShot(3),

    // 6 – being kind: Ella gives Bibi her scarf, Leo the cocoa, the sun comes out – "I'm warm now!"
    { d: D[6], draw: (u, c) => {
        const sunK = ease(clamp((u - 13.2) / 2.2));
        scene(c.t, sunK);
        const hop = (k) => u > 18.6 && u < 22 ? hopH(c.t + k, 5, 6) : 0;
        crates(c, 4, { hide: [...(u > 3.8 ? ['scarf'] : []), ...(u > 8.4 ? ['cocoa'] : [])] });
        // scarf flies from the WARM crate to Bibi's neck, cocoa to her paws
        const sk = clamp((u - 3.8) / 1.1), ck = clamp((u - 8.4) / 1.0);
        if (u > 3.8 && sk < 1) { const p = arcP(slot(WARMX, 0), [BX, G - 48], 70, ease(sk)); drawItem('scarf', p[0], p[1], lerp(.5, .45, sk), c.t); }
        if (u > 8.4 && ck < 1) { const p = arcP(slot(WARMX, 1), [BX, G - 30], 60, ease(ck)); drawItem('cocoa', p[0], p[1], lerp(.5, .42, ck), c.t); }
        const sip = Math.max(win(u, 11.0, 12.2, .3), win(u, 12.6, 13.6, .3));
        const shv = u < 5 ? .8 : u < 11 ? .45 : lerp(.45, 0, clamp((u - 11) / 2));
        const happy = u > 5.2;
        bibi(BX, c, { shiver: shv, scarf: ease(clamp((u - 4.8) / .3)), mug: u > 9.4 ? 1 : 0, sip, happy, act: c.talk('bibi') * .9,
                      lift: u > 15.6 && u < 18.6 ? hopH(c.t, 6, 10) : 0 });
        if (u > 4.8 && u < 6.0) C.sparkles(BX, G - 50, c.t, 8, 50, '#ffa94d');
        if (u > 9.3 && u < 10.3) C.sparkles(BX, G - 30, c.t, 6, 40, '#ffa94d');
        // later all friends hop
        // Ella stays at her spot next to the COLD crate (walking over to Bibi would hide the COLD label) – the scarf flies to Bibi
        walker('elephant', STAND.elephant[0], false, c, { lift: hop(2) });
        walker('lion', STAND.lion[0], true, c, { lift: hop(0) });
        walker('rhino', STAND.rhino[0], true, c, { lift: hop(1) });
        walker('buffalo', STAND.buffalo[0], false, c, { lift: hop(3) });
        if (u > 13.4 && u < 15.6) C.sparkles(150, 96, c.t, 10, 90, '#ffd43b');
        flakes(c.t, 22, 1 - sunK);
      },
      big: NOTB([['Being kind keeps us warm!', 18.8, 23.2, W / 2, 215, 48, WC]]),
      says: NOTB([['elephant', 'Here, Bibi. Take my scarf!', .9, 3.7, 700, HBY.elephant, 27], ['bibi', 'Thank you, Ella!', 5.4, 8.0, BX, BBY, 28],
                  ['lion', 'Warm cocoa for you!', 8.2, 10.8, standHead('lion') + 90, HBY.lion, 28], ['bibi', "I'm warm now!", 15.6, 18.4, BX, BBY - 10, 30]]),
      sfx: [[.9, 'trumpet', .08, .4],
            [3.8, 'wrap', .4], [4.8, 'chime:G6', .3], [5.4, 'squeak', .2], [8.2, 'roar', .05, -.6], [8.4, 'whoosh', .18], [9.4, 'chime:D#6', .3],
            [11.1, 'sip', .5], [12.7, 'sip', .5], [13.4, 'sunglow', .5], [15.6, 'boing', .2], [16.2, 'boing', .2], [16.8, 'boing', .2], [17.0, 'tada', .3],
            [18.8, 'cheer', .3], [19.2, 'laugh', .2]] },

    // 7 – recap WARM / COLD, bye-bye, the friends walk off (gone before the subscribe pill)
    { d: D[7], draw: (u, c) => {
        scene(c.t, 1);
        const kcr = clamp((15.6 - u) / .8);   // crates sink back into the snow before the subscribe pill
        crate(WARMX, 'WARM', WC, kcr, c.t); crate(COLDX, 'COLD', CC, kcr, c.t);
        if (kcr > 0) [0, 1].forEach(k => { const [sx, sy] = slot(COLDX, k); x.save(); x.globalAlpha = kcr; drawItem(k ? 'icicles' : 'snowball', sx, sy + (1 - ease(kcr)) * 60, .5, c.t); x.restore(); });
        if (u > 14.8 && u < 15.8) { C.sparkles(WARMX, CRY + 20, c.t, 6, 50, '#ffffff'); C.sparkles(COLDX, CRY + 20, c.t, 6, 50, '#ffffff'); }
        const ex = ease(clamp((u - 15.0) / 3.6)), exm = u > 15.0 && ex < 1;
        const hop = k => u > 12.0 && u < 14.8 ? hopH(c.t + k, 5, 7) : 0;
        bibi(lerp(BX, 1040, ex), c, { scarf: 1, happy: true, act: c.talk('bibi') * .9, lift: exm ? hopH(c.t, 7, 9) : hop(4) });
        walker('lion', lerp(STAND.lion[0], -260, ex), true, c, { moving: exm, lift: hop(0) });
        walker('rhino', lerp(STAND.rhino[0], -160, ex), true, c, { moving: exm, lift: hop(1) });
        walker('elephant', lerp(STAND.elephant[0], 1220, ex), false, c, { moving: exm, lift: hop(2) });
        walker('buffalo', lerp(STAND.buffalo[0], 1300, ex), false, c, { moving: exm, lift: hop(3) });
      },
      after: (u, c) => {
        if (TB) return;
        const k = win(u, .6, 11.4, .5); if (k <= 0) return;
        x.save(); x.globalAlpha = k; x.fillStyle = 'rgba(255,250,242,.97)'; x.strokeStyle = INK; x.lineWidth = 4; rr(110, 116, 740, 304, 32); x.fill(); x.stroke();
        x.strokeStyle = 'rgba(29,53,87,.25)'; x.lineWidth = 3; x.setLineDash([8, 10]); x.beginPath(); x.moveTo(480, 140); x.lineTo(480, 396); x.stroke(); x.setLineDash([]); x.restore();
        C.bigText('Warm and cold!', W / 2, 66, k, 52, '#7048e8');
        const col = (label, cx, colr, items, t0) => {
          const kh = clamp((u - t0) / .4) * k; if (kh > 0) C.bigText(label, cx, 168, kh, 48, colr);
          items.forEach(([it, name, s], j) => { const kk = clamp((u - t0 - .8 - j * .9) / .4) * k; if (kk <= 0) return;
            x.save(); x.globalAlpha = kk; drawItem(it, cx - 100 + j * 100, 262, s * (.7 + .3 * ease(kk)), c.t); x.restore();
            x.save(); x.globalAlpha = kk; x.font = C.FONT(24); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = INK; x.fillText(name, cx - 100 + j * 100, 362); x.restore(); });
        };
        col('WARM', 300, WC, [['scarf', 'scarf', .55], ['cocoa', 'cocoa', .6], ['sun', 'sun', .55]], 1.0);
        col('COLD', 660, CC, [['snowball', 'snowball', .8], ['icicles', 'icicle', .62], ['snowflake', 'snowflake', .9]], 5.4);
      },
      says: NOTB([['elephant', 'Bye-bye, friends!', 12.0, 14.6, standHead('elephant') - 30, HBY.elephant, 28], ['bibi', 'Bye-bye!', 12.3, 14.6, BX, BBY, 28]]),
      sfx: [[1.0, 'chime:D#5', .35], [1.8, 'sunglow', .25], [2.7, 'chime:G5', .3], [3.6, 'chime:A#5', .3], [5.4, 'icebell:D#6', .4], [6.2, 'icebell:G6', .35], [7.1, 'icebell:A#6', .35], [8.0, 'icebell:D#7', .3],
            [12.0, 'trumpet', .1, .5], [12.3, 'squeak', .25], [14.8, 'poof', .25, -.3], [15.0, 'poof', .25, .3], [12.8, 'cheer', .25], [15.2, 'crunch', .25, -.5], [15.8, 'crunch', .25, .5], [16.4, 'crunch', .25, -.5], [17.0, 'crunch', .25, .5], [17.6, 'crunch', .2, 0]] },
  ],
});
