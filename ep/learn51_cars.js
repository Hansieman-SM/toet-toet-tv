// Learning series #51 (THEMES #49) – Counting (winter): 10 Little Electric Cars, with Little Truck Toet.
// A bright winter morning at a little charging car park at the edge of the village (snowy fields, windmills, cleared parking bays
// with ten round charging posts). One by one ten little electric cars (own original design: round bubble body, big windscreen eyes
// that blink, a smile, each its own colour and its own winter touch – a roof box, skis on a roof rack, a woolly bobble hat, a little
// flag on the antenna, a ribbon bow) drive in along the road, roll back into their own bay, the charging post stretches out its cable
// and plugs in, and a little battery above the car fills up green with a rising note.
// Tray of 10 at the top, big numeral + number word. At TEN all cars are full: they blink their lights and beep a little tune together;
// recap 1–10; the cars wave their wipers, Toet says bye-bye and rolls away before the subscribe pill.
// Learning: counting 1–10, one car = one charger (one-to-one matching), full battery.
// New music cars_long (lib/audio_cars.py): bright 4/4 in D – carillon-like bell lead (new), clavinet-like plucked keys (new combo),
// bass-clarinet-like reedy bass (new), soft woodblock + shaker; new sfx 'plugin', 'charge:NOTE'.
const C = require('../lib/common'), T = require('../lib/toet');
const St = require('../lib/story');
const { x, W, H, clamp, ease, lerp, win, rr, circ, hash, INK } = C;
const TB = !!process.env.THUMBBG;
const NUM = ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN'];
const NOTES = ['D5', 'E5', 'F#5', 'G5', 'A5', 'B5', 'C#6', 'D6', 'E6', 'F#6'];   // D major, matches the music
const BEEPS = [587, 659, 740, 784, 880, 988, 1109, 1175, 1319, 1480];
const BX = 98, SKY = .2;
const BODY = ['#ff6b6b', '#4dabf7', '#ffd43b', '#69db7c', '#b197fc', '#ffa94d', '#63e6be', '#f783ac', '#74c0fc', '#e599f7'];
const NCOL = ['#e03131', '#1c7ed6', '#e0a800', '#2f9e44', '#7048e8', '#e8590c', '#0ca678', '#d6336c', '#1098ad', '#ae3ec9'];
const EXTRA = ['box', 'skis', 'hat', 'flag', 'bow', 'skis', 'box', 'bow', 'hat', 'flag'];
// parking slots: back row 1–5, front row 6–10 (x = car centre, y = ground under the wheels, s = scale)
const SLOTS = [...[410, 515, 620, 725, 830].map(a => [a, 370, .9]), ...[460, 565, 670, 775, 880].map(a => [a, 438, 1.0])];
const POST = i => { const [a, b, s] = SLOTS[i]; return [a + 50 * s, b - 2]; };
const SEG = 7, IN0 = .2, ARR = 3.0, PLUG = 3.4;
const ROADY = T.ROAD + 30;

// ---------- a little electric car (origin = ground under the middle, faces LEFT, ~96 long) ----------
function car(px, py, i, t, o = {}) {
  const s = o.s ?? 1, a = o.alpha ?? 1; if (a <= 0) return;
  x.save(); x.globalAlpha *= a; x.translate(px, py - (o.bob || 0)); x.scale(s, s); x.lineJoin = 'round'; x.lineCap = 'round';
  if (!o.noShadow) { x.fillStyle = 'rgba(40,50,80,.16)'; x.beginPath(); x.ellipse(0, 1, 50, 5, 0, 0, 7); x.fill(); }
  const col = BODY[i], ex = EXTRA[i];
  // roof extras behind the body
  if (ex === 'flag') { x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(22, -50); x.lineTo(26, -78); x.stroke();
    const fw = Math.sin(t * 5 + i) * 3; x.fillStyle = NCOL[(i + 3) % 10]; x.beginPath(); x.moveTo(26, -78); x.lineTo(44, -74 + fw); x.lineTo(26, -68); x.closePath(); x.fill(); x.lineWidth = 1.6; x.stroke(); }
  // body
  x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = 3;
  x.beginPath(); x.moveTo(-48, -10); x.quadraticCurveTo(-50, -28, -30, -30); x.quadraticCurveTo(-18, -54, 6, -54); x.quadraticCurveTo(32, -54, 40, -30);
  x.quadraticCurveTo(50, -28, 48, -10); x.quadraticCurveTo(48, -2, 40, -2); x.lineTo(-40, -2); x.quadraticCurveTo(-48, -2, -48, -10); x.closePath(); x.fill(); x.stroke();
  // shine + door line
  x.fillStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.ellipse(14, -45, 12, 3, -.1, 0, 7); x.fill();
  x.strokeStyle = 'rgba(29,53,87,.35)'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(8, -30); x.lineTo(8, -8); x.stroke();
  // windscreen with eyes (front = left)
  x.fillStyle = '#e7f5ff'; x.strokeStyle = INK; x.lineWidth = 2.5; x.beginPath(); x.moveTo(-26, -31); x.quadraticCurveTo(-14, -50, 2, -50); x.lineTo(2, -31); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = '#e7f5ff'; x.beginPath(); x.moveTo(8, -50); x.quadraticCurveTo(26, -50, 33, -31); x.lineTo(8, -31); x.closePath(); x.fill(); x.stroke();
  const bl = (t + i * .77) % 4.4 > 4.25;
  [-15, -4].forEach(e => { if (bl) { x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(e - 3, -39); x.lineTo(e + 3, -39); x.stroke(); }
    else { circ(e - (o.look || 1), -39, 3.4, INK); circ(e - (o.look || 1) + 1, -40.2, 1.2, '#fff'); } });
  // wiper wave (o.wave 0..1)
  if (o.wave > 0) { x.save(); x.translate(-12, -31); x.rotate(-.3 - Math.abs(Math.sin(t * 6 + i)) * 1.2 * o.wave); x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -15); x.stroke(); x.restore(); }
  // smile on the bumper
  x.strokeStyle = INK; x.lineWidth = 2.2; x.beginPath(); x.arc(-36, -20, 6, .3, Math.PI - .4); x.stroke();
  x.fillStyle = 'rgba(255,110,130,.45)'; x.beginPath(); x.arc(-26, -18, 3, 0, 7); x.fill();
  // headlight + back light
  const hl = o.lights || 0;
  if (hl > 0) circ(-47, -14, 12, `rgba(255,236,153,${(.6 * hl).toFixed(3)})`);
  circ(-46, -14, 3.6, hl > 0 ? '#fff3bf' : '#ffffff', INK, 1.6);
  x.fillStyle = '#ff8787'; rr(44, -18, 5, 7, 2); x.fill();
  // little lightning badge on the door
  circ(24, -19, 7, '#2fb36a', INK, 1.8); T.bolt(24, -19, .3, '#ffd23f');
  // roof extras on top
  if (ex === 'box') { x.fillStyle = C.mix(col, '#1d3557', .35); rr(-12, -64, 34, 10, 5); x.fill(); x.strokeStyle = INK; x.lineWidth = 2; x.stroke(); }
  if (ex === 'skis') { x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(-6, -54); x.lineTo(-6, -58); x.moveTo(18, -54); x.lineTo(18, -58); x.stroke();
    [['#ff6b6b', -60], ['#4dabf7', -64]].forEach(([c2, yy]) => { x.fillStyle = c2; rr(-20, yy, 50, 4, 2); x.fill(); x.stroke(); x.beginPath(); x.moveTo(30, yy + 2); x.quadraticCurveTo(36, yy + 1, 36, yy - 4); x.stroke(); }); }
  if (ex === 'hat') { x.fillStyle = NCOL[(i + 5) % 10]; x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(-10, -52); x.quadraticCurveTo(4, -78, 18, -52); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = '#ffffff'; rr(-12, -56, 32, 6, 3); x.fill(); x.stroke(); circ(4 + Math.sin(t * 3 + i) * 1.5, -74, 5, '#ffffff', INK, 1.8); }
  if (ex === 'bow') { x.fillStyle = NCOL[(i + 2) % 10]; x.strokeStyle = INK; x.lineWidth = 1.8;
    x.beginPath(); x.moveTo(4, -56); x.lineTo(-8, -64); x.lineTo(-8, -50); x.closePath(); x.fill(); x.stroke(); x.beginPath(); x.moveTo(4, -56); x.lineTo(16, -64); x.lineTo(16, -50); x.closePath(); x.fill(); x.stroke(); circ(4, -56, 3, NCOL[(i + 2) % 10], INK, 1.6); }
  // wheels
  [-28, 28].forEach(wx => { circ(wx, -2, 11, INK); circ(wx, -2, 5, '#dfe7ef'); x.save(); x.translate(wx, -2); x.rotate(o.roll || 0); x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 4.5); x.stroke(); x.restore(); });
  x.restore();
}
// charging post with a curly cable (plug 0..1 = how far the cable has reached the car) and a battery above the car (lvl 0..1)
function post(i, t, plug = 0) {
  const [a, b] = POST(i), s = SLOTS[i][2];
  x.save(); x.translate(a, b); x.scale(s, s); x.lineJoin = 'round'; x.lineCap = 'round';
  x.fillStyle = '#ffffff'; x.strokeStyle = INK; x.lineWidth = 2.5; rr(-8, -62, 20, 60, 8); x.fill(); x.stroke();
  x.fillStyle = plug >= 1 ? '#40c057' : '#adb5bd'; rr(-4, -54, 12, 9, 3); x.fill();
  T.bolt(2, -32, .32, plug >= 1 ? '#40c057' : '#74c0fc');
  x.fillStyle = 'rgba(255,255,255,.95)'; x.beginPath(); x.ellipse(2, -63, 12, 3.5, 0, 0, 7); x.fill();
  if (plug > 0) { const ex = lerp(6, -4, plug), ey = lerp(-22, -18, plug);
    x.beginPath(); x.moveTo(8, -24); x.bezierCurveTo(20, -6, 4, 6, ex, ey); x.strokeStyle = INK; x.lineWidth = 4.5; x.stroke(); x.strokeStyle = '#40c057'; x.lineWidth = 2.4; x.stroke(); }
  x.restore();
}
function battery(i, lvl, glow = 0) {
  const cx = 800, cy = TB ? 205 : 165;
  if (glow > 0) circ(cx, cy, 44, `rgba(64,192,87,${(.35 * glow).toFixed(3)})`);
  x.save(); x.translate(cx, cy); x.scale(2.2, 2.2);
  x.fillStyle = '#ffffff'; x.strokeStyle = INK; x.lineWidth = 2.5; rr(-16, -8, 30, 16, 4); x.fill(); x.stroke();
  x.fillStyle = INK; rr(14, -4, 4, 8, 1.5); x.fill();
  x.fillStyle = lvl >= 1 ? '#40c057' : '#8ce99a'; if (lvl > 0) rr(-13, -5, 24 * clamp(lvl), 10, 2.5), x.fill();
  x.restore();
}
// ---------- the scene ----------
function carpark(t) {
  // little houses far back
  [[90, '#ffd8a8'], [880, '#d0ebff']].forEach(([hx, col]) => { x.fillStyle = col; x.strokeStyle = INK; x.lineWidth = 2.5; rr(hx - 30, 300, 60, 44, 3); x.fill(); x.stroke();
    x.fillStyle = '#f8f9fa'; x.beginPath(); x.moveTo(hx - 38, 302); x.lineTo(hx, 272); x.lineTo(hx + 38, 302); x.closePath(); x.fill(); x.stroke(); x.fillStyle = '#ffd43b'; rr(hx - 8, 312, 16, 14, 2); x.fill(); x.stroke(); });
  // the cleared car park (two rows of bays)
  x.fillStyle = '#e9ecf4'; x.strokeStyle = '#c5cde0'; x.lineWidth = 2;
  x.beginPath(); x.moveTo(350, 440); x.lineTo(372, 320); x.lineTo(950, 320); x.lineTo(960, 440); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = '#ffffff'; x.lineWidth = 3;
  [358, 462, 567, 672, 777, 882].forEach(a => { x.beginPath(); x.moveTo(a + 2, 326); x.lineTo(a, 372); x.stroke(); });
  [408, 512, 617, 722, 827, 932].forEach(a => { x.beginPath(); x.moveTo(a, 386); x.lineTo(a - 3, 438); x.stroke(); });
  // snow heaps at the side + a blue parking sign with a bolt
  x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(356, 438, 30, 12, 0, Math.PI, 0); x.fill();
  x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(352, 432); x.lineTo(352, 368); x.stroke();
  x.fillStyle = '#1c7ed6'; rr(338, 340, 28, 30, 5); x.fill(); x.lineWidth = 2.5; x.stroke(); T.bolt(352, 355, .35, '#ffd23f');
}
function snowfall(t, n = 16, a = .45) {
  for (let i = 0; i < n; i++) { const sp = 12 + hash(i + 3) * 16, r = 1.2 + hash(i + 9) * 1.8;
    const py = ((hash(i + 7) * (H + 30) + t * sp) % (H + 30)) - 15, px = (hash(i + 1) * (W + 40) + Math.sin(t * .8 + i) * 14) % (W + 40) - 20;
    x.fillStyle = `rgba(255,255,255,${a * (.55 + hash(i + 5) * .45)})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
}
function moon(k) {
  if (k <= 0) return;
  x.save(); x.globalAlpha = k; circ(820, 90, 40, 'rgba(255,244,214,.35)');
  x.fillStyle = '#fff4d6'; x.beginPath(); x.arc(820, 90, 28, .6, Math.PI * 2 - .6 + .001); x.arc(833, 84, 23, Math.PI * 2 - .9, .9, true); x.closePath(); x.fill(); x.restore();
}
function scene(t, o = {}) { return T.world({ t, dist: o.dist || 0, skyP: o.skyP ?? SKY, near: 'trees', snow: 1, afterSky: () => moon(o.moon || 0), behindRoad: () => carpark(t) }); }
function tray(n, glow = 0, t = 0) {
  const w = 640, x0 = W / 2 - w / 2;
  x.save(); x.fillStyle = 'rgba(255,255,255,.92)'; x.strokeStyle = INK; x.lineWidth = 4; rr(x0, 22, w, 64, 30); x.fill(); x.stroke();
  for (let i = 0; i < 10; i++) { const cx = x0 + 44 + i * 61, cy = 56;
    if (i < n) { if (i === n - 1 && glow > 0) circ(cx, cy, 27, `rgba(255,210,63,${.6 * glow})`); car(cx, cy + 16, i, t, { s: .5, noShadow: true }); }
    else { x.setLineDash([5, 5]); circ(cx, cy, 18, null, 'rgba(29,53,87,.35)', 3); x.setLineDash([]); } }
  x.restore();
}
function truck(t, o = {}) { return T.truck(Object.assign({ t, dist: o.dist || 0, moving: false, bx: BX, happy: true }, o)); }
// car i at time w inside its segment: drives in along the road from the right, then rolls back up into its bay
function carState(i, w) {
  const [a, b, s] = SLOTS[i];
  const k1 = ease(clamp((w - IN0) / 1.8)), k2 = ease(clamp((w - IN0 - 1.8) / (ARR - IN0 - 1.8)));
  if (k2 <= 0) return { px: lerp(1030, a, k1), py: ROADY, s: 1, moving: k1 > 0 && k1 < 1, roll: -k1 * 20 };
  return { px: a, py: lerp(ROADY, b, k2), s: lerp(1, s, k2), moving: k2 < 1, roll: k2 * 4 };
}
// the cars that are already parked (+ posts and batteries); drawn back row first, then the front row
function park(n, t, o = {}) {
  [[0, 5], [5, 10]].forEach(([r0, r1]) => {
    for (let i = r0; i < r1; i++) post(i, t, i < n ? 1 : (o.plugI === i ? o.plug : 0));
    for (let i = r0; i < Math.min(n, r1); i++) { const [a, b, s] = SLOTS[i], hp = o.hop ? Math.abs(Math.sin(t * 4 + (o.sync ? 0 : i * .7))) * o.hop * 6 : 0;
      car(a, b, i, t, { s, bob: hp, lights: o.lights ? o.lights(i) : 0, wave: o.wave || 0 }); } });
  if (o.glowI >= 0 && o.glowI < n) battery(o.glowI, o.lvl[o.glowI], o.glow);
}
const COUNT_D = 10 * SEG + 1;
const countSfx = [];
for (let i = 0; i < 10; i++) {
  const s = i * SEG, pan = (SLOTS[i][0] - 480) / 600;
  countSfx.push([s + IN0, 'whirr', .14, .8], [s + IN0 + 1.6, 'beep:' + BEEPS[i], .14, pan], [s + PLUG - .3, 'plugin', .4, pan], [s + PLUG, `chime:${NOTES[i]}`, .55, pan], [s + PLUG + .6, 'charge:' + NOTES[i], .3, pan]);
}
const COUNT_SAYS = [['toet', 'Here comes the first car!', .3, 3.0], ['toet', 'Plug in and charge up!', SEG + 3.6, SEG + 6.4],
  ['toet', 'I love your woolly hat!', 2 * SEG + 3.6, 2 * SEG + 6.4], ['toet', 'Beep beep! Hello!', 4 * SEG + 3.6, 4 * SEG + 6.4],
  ['toet', 'One car, one charger!', 6 * SEG + 3.6, 6 * SEG + 6.4], ['toet', 'The last little car!', 9 * SEG + .3, 9 * SEG + 2.8]].map(a => a.concat([292, 228, 26]));
const TUNE = [[0, 0], [2, 1], [4, 2], [7, 3], [4, 4], [7, 5], [9, 6], [7, 8], [5, 9], [4, 10], [2, 11], [0, 12]];
const TB0 = 2.2, TBE = .42;
St.episode({
  title: ['10 Little Electric Cars', 58], sub: 'Count with Little Truck Toet', accent: '#1c7ed6', cardBg: '#eef6ff',
  end: ['See you next time!', 70], endSub: 'Toet Toet and Friends TV',
  music: { kind: 'cars', shift: 0 },
  shots: [
    // 1 – Toet drives up to the little charging car park
    { d: 14, draw: (u, c) => {
        const k = ease(clamp((u - 1.0) / 5)), bx = lerp(-330, BX, k), mv = u > 1.0 && u < 6.0;
        scene(c.t, { dist: k * 560 });
        park(0, c.t);
        truck(c.t, { bx, moving: mv, dist: k * 560, mouth: c.talk('toet') });
        snowfall(c.t);
        if (u > 11.0) tray(0, 0, c.t);
      },
      says: [['toet', 'Ten chargers… all empty!', 6.6, 9.8, 292, 228, 26], ["toet", "Let's count the cars!", 10.1, 13.6, 292, 228, 26]],
      sfx: [[6.4, 'honk', .25], [11.2, 'beep:880', .15, .6]] },
    // 2 – counting: a car drives in, rolls into its bay, plugs in and charges
    { d: COUNT_D, draw: (u, c) => {
        const cur = Math.floor(u / SEG), v = u - cur * SEG, i = Math.min(cur, 9), w = cur > 9 ? SEG : v;
        const parked = cur > 9 ? 10 : i + (w >= ARR ? 1 : 0), counted = cur > 9 ? 10 : i + (w >= PLUG ? 1 : 0);
        scene(c.t);
        const lvl = []; for (let j = 0; j < 10; j++) lvl[j] = 1;
        if (cur <= 9) lvl[i] = w < PLUG ? 0 : clamp((w - PLUG) / 2.4);
        // draw the back row cars before an arriving front-row car, and the parked ones in order
        park(parked, c.t, { plugI: cur <= 9 ? i : -1, plug: cur <= 9 ? clamp((w - PLUG + .5) / .5) : 0, lvl, glowI: cur <= 9 && w >= PLUG ? i : -1, glow: cur <= 9 ? clamp(1 - (w - PLUG - 2.4) / 1.2) : 0 });
        if (cur <= 9 && w < ARR) { const st = carState(i, w); car(st.px, st.py, i, c.t, { s: st.s, roll: st.roll, bob: st.moving ? Math.abs(Math.sin(c.t * 12)) * 1.2 : 0 }); }
        if (cur <= 9 && w >= PLUG && w < PLUG + .9) { const [a, b] = SLOTS[i]; C.sparkles(a, b - 60, c.t, 8, 40, '#8ce99a'); }
        const wow = w >= PLUG && w < PLUG + 1.0 ? .5 : 0;
        truck(c.t, { mouth: Math.max(c.talk('toet'), wow) });
        snowfall(c.t, 14, .4);
        if (!TB) tray(counted, cur <= 9 && w >= PLUG ? clamp(1 - (w - PLUG) / 4) : 0, c.t);
        if (cur <= 9) { const kk = win(w, PLUG, SEG - .5, .3), nx = 640, ny = TB ? 200 : 160;
          C.bigText(String(i + 1), nx, ny, kk, 100, NCOL[i]); C.bigText(NUM[i], nx, ny + 70, kk, 40, '#ffffff'); }
      },
      says: TB ? [] : COUNT_SAYS, sfx: countSfx },
    // 3 – TEN little cars, all full! They blink their lights and beep a little tune
    { d: 10, draw: (u, c) => {
        scene(c.t);
        const lightsOf = j => { let r = 0; for (const [n, b] of TUNE) if (n === j) { const d = u - (TB0 + b * TBE); if (d >= 0 && d < .5) r = Math.max(r, 1 - d / .5); } return r; };
        park(10, c.t, { lights: TB ? (j => j % 3 ? 0 : 1) : lightsOf, hop: TB ? 0 : clamp((u - 7.6) / .4) * clamp((9.6 - u) / .4), sync: true });
        truck(c.t, { mouth: c.talk('toet'), hop: u < 1 ? Math.abs(Math.sin(u * 6)) * 5 : 0 });
        snowfall(c.t, 14, .4);
        if (!TB) { tray(10, clamp(1 - u / 3), c.t); C.bigText('10', 560, 160, win(u, .2, 9.6, .3), 100, NCOL[0]); C.bigText('TEN', 560, 230, win(u, .2, 9.6, .3), 40, '#ffffff'); }
      },
      says: TB ? [] : [['toet', 'All ten are full!', .4, 2.4, 292, 228, 28], ['toet', 'Beep, beep!', 7.4, 9.6, 292, 228, 28]],
      sfx: [[.3, 'tada', .4]].concat(TUNE.map(([n, b]) => [TB0 + b * TBE, 'beep:' + BEEPS[n], .22, (SLOTS[n][0] - 480) / 600])).concat([[7.6, 'honk', .25], [8.0, 'honk', .22]]) },
    // 4 – recap: count 1..10 again
    { d: 17, draw: (u, c) => {
        scene(c.t); park(10, c.t); truck(c.t);
        x.fillStyle = 'rgba(238,246,255,.95)'; x.fillRect(0, 0, W, H);
        C.bigText("Let's count again!", W / 2, 84, win(u, .4, 16.6, .4), 54, '#1c7ed6');
        for (let i = 0; i < 10; i++) { const t0 = 2 + i * 1.25, k = clamp((u - t0) / .35), on = u >= t0 && u < t0 + 1.25;
          const cx = 120 + (i % 5) * 180, cy = 190 + Math.floor(i / 5) * 180;
          if (k <= 0) continue;
          if (on) circ(cx, cy, 56, 'rgba(255,210,63,.45)');
          car(cx, cy + 30, i, c.t, { s: 1.15 * (.5 + .5 * ease(k)) * (on ? 1.08 : 1), alpha: k, lights: on ? 1 : 0, noShadow: true });
          C.bigText(String(i + 1), cx, cy + 80, k, 48, NCOL[i]); }
        C.bigText('Well done!', W / 2, 504, win(u, 14.6, 16.8, .3), 40, '#2f9e44');
      },
      sfx: Array.from({ length: 10 }, (_, i) => [2 + i * 1.25, `chime:${NOTES[i]}`, .55]).concat([[14.6, 'cheer', .35]]) },
    // 5 – evening: the cars wave their wipers bye-bye, Toet rolls away
    { d: 16, draw: (u, c) => {
        const p = lerp(SKY, .52, ease(clamp((u - .3) / 6)));
        const n = scene(c.t, { skyP: p, moon: ease(clamp((u - 2) / 4)) });
        const wave = clamp((u - 4.6) / .6) * clamp((9.0 - u) / .6);
        park(10, c.t, { wave, lights: () => clamp((u - 1.5) / 2) * .8 });
        const dk = ease(clamp((u - 8.6) / 2.4));
        truck(c.t, { bx: BX + dk * 1100, moving: u > 8.6 && dk < 1, dist: dk * 1100, mouth: c.talk('toet'), night: n });
        snowfall(c.t, 16, .5);
      },
      says: [['toet', 'Full and ready to go!', 1.2, 4.2, 292, 228, 28], ['toet', 'Bye-bye, little cars!', 4.8, 8.2, 292, 228, 28]],
      sfx: [[1.6, 'beep:880', .12, .3], [2.0, 'beep:1109', .12, .5], [5.0, 'swish', .15, .3], [8.6, 'honk', .25]] },
  ],
});
