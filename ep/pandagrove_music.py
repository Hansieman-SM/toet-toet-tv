"""Calm bamboo-grove music for "Snowy Panda Grove": a slow, floating 4/4 in G major pentatonic (~54 bpm).
A plucked-zither melody (new in the calm series: Karplus-Strong strings with a soft finger pluck and a gentle upward pitch bend
on some notes, plus a quiet tremolo on long notes), soft rolled zither arpeggios underneath, a warm bowed-cello drone pad, a round
low bass on beat 1, and now and then a few hollow wooden bamboo wind-chime clonks; ambient: a softly trickling stream and a light
winter breeze in the bamboo. Different from the other calm videos (no celesta, marimba, ukulele, kalimba, harp, guitar, flute,
ocarina, music box, angklung, concertina or choir as lead).
Usage: python3 ep/pandagrove_music.py out.wav SECONDS"""
import sys; sys.path.insert(0, 'lib')
import numpy as np, wave
from scipy.signal import fftconvolve, lfilter, butter
from audiolib import SR, freq, tt
TOTAL = float(sys.argv[2]) if len(sys.argv) > 2 else 60.0
rng = np.random.default_rng(1217)

def ks(f, length, bright=.5, decay=.996):
    """Karplus-Strong plucked string."""
    n = int(length * SR); N = max(2, int(SR / f))
    buf = lfilter(*butter(1, min(.99, 2000 + 6000 * bright) / (SR / 2), 'low'), rng.uniform(-1, 1, N))
    out = np.zeros(n); b = buf.copy(); i = 0
    # vectorised in blocks of N samples
    while i < n:
        m = min(N, n - i); out[i:i + m] = b[:m]
        nb = decay * .5 * (b + np.roll(b, -1)); b = nb; i += N
    return out

def zither(f, length=2.0, vel=1.0, bend=False, trem=False):
    n = int(length * SR); t = tt(n)
    s = ks(f, length, .45, .9975) * .7 + .3 * np.sin(2 * np.pi * f * t) * np.exp(-t / 1.4)
    if bend:   # soft upward bend after the pluck: resample with a rising pitch curve
        r = 1 + .03 * np.clip((t - .25) / .35, 0, 1)
        idx = np.cumsum(r); idx = idx[idx < n - 1]; s = np.interp(idx, np.arange(n), s); s = np.pad(s, (0, n - len(s)))
    if trem:   # gentle tremolo for long notes
        s *= 1 - .25 * (np.sin(2 * np.pi * 7.5 * t) * .5 + .5) * np.clip((t - .5) / .4, 0, 1)
    env = np.minimum(t / .004, 1) * np.clip((length - t) / .3, 0, 1)
    return s * env * vel * .5

def cello_pad(freqs, length):
    n = int(length * SR); t = tt(n); out = np.zeros(n)
    for f in freqs:
        ph = 2 * np.pi * f * t * (1 + .003 * np.sin(2 * np.pi * 4.8 * t))
        out += sum(np.sin(k * ph + k) / k ** 1.4 for k in range(1, 7))
    out = lfilter(*butter(2, 1500 / (SR / 2), 'low'), out)
    return out / len(freqs) * np.sin(np.pi * np.clip(t / length, 0, 1)) ** 1.2

def bass(f, length=2.2):
    n = int(length * SR); t = tt(n)
    return (np.sin(2 * np.pi * f * t) + .2 * np.sin(4 * np.pi * f * t) * np.exp(-t / .3)) * np.minimum(t / .03, 1) * np.exp(-t / 1.4)

def bamboo_chime(f):
    """Hollow wooden clonk: short inharmonic partials + a little noise tick."""
    L = .9; n = int(L * SR); t = tt(n)
    s = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / d) for r, a, d in ((1, 1, .22), (2.76, .45, .09), (5.4, .2, .04)))
    s += lfilter(*butter(2, [1500 / (SR / 2), 5000 / (SR / 2)], 'band'), rng.standard_normal(n)) * np.exp(-t / .01) * .4
    return s * np.minimum(t / .002, 1)

def noise_band(seconds, lo, hi):
    n = int(seconds * SR); return lfilter(*butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'), rng.standard_normal(n))

def stream(seconds):
    n = int(seconds * SR); t = tt(n)
    base = noise_band(seconds, 900, 4200) * (.7 + .3 * np.sin(2 * np.pi * t / 3.1) * np.sin(2 * np.pi * t / 7.3))
    drops = np.zeros(n)
    for _ in range(int(seconds * 2.5)):
        i = int(rng.integers(0, max(1, n - SR // 4))); L = int(.05 * SR); tl = tt(L); f = rng.uniform(900, 2200)
        drops[i:i + L] += np.sin(2 * np.pi * f * (1 + 2.5 * tl) * tl) * np.exp(-tl / .012) * rng.uniform(.2, .6)
    return base * .6 + drops * .25

def breeze(seconds):
    n = int(seconds * SR); t = tt(n)
    return noise_band(seconds, 200, 900) * (.4 + .6 * np.sin(np.pi * t / seconds) ** 2) * (.6 + .4 * np.sin(2 * np.pi * t / 11))

BEAT = 60 / 54; BAR = 4 * BEAT
# G major: G - Em - C - D / G - Bm - Am - D (pentatonic melody on top)
PROG = [(['G2', 'D3', 'B3'], 'G1'), (['E2', 'B2', 'G3'], 'E1'), (['C3', 'G3', 'E4'], 'C2'), (['D3', 'A3', 'F#4'], 'D2'),
        (['G2', 'D3', 'B3'], 'G1'), (['B2', 'F#3', 'D4'], 'B1'), (['A2', 'E3', 'C4'], 'A1'), (['D3', 'A3', 'F#4'], 'D2')]
MEL = ['D5', 'E5', 'G5', 'A5', 'B5', 'D6', 'E6']   # G major pentatonic
KEYS = [0, 0, -2, 3, 0, -5, 2, 0]; CYCLE = BAR * len(PROG)

def section(k):
    shift = KEYS[k % len(KEYS)]; n = int((CYCLE + 8) * SR)
    L = np.zeros(n, np.float32); R = np.zeros(n, np.float32)
    def add(sig, st, pan=0., g=1.):
        i = int(st * SR)
        if i >= n or i < 0: return
        sig = sig[:n - i] * g; L[i:i + len(sig)] += (sig * (1 - pan) * .707).astype(np.float32); R[i:i + len(sig)] += (sig * (1 + pan) * .707).astype(np.float32)
    quiet = k % 4 == 3
    for bi, (tones, root) in enumerate(PROG):
        t0 = bi * BAR; fr = [freq(v, shift) for v in tones]
        add(bass(freq(root, shift), 2.4), t0, -.05, .30)
        add(cello_pad(fr[:2], BAR * 1.08), t0, -.1, .12)
        # slow rolled arpeggio: up on beat 1, a single high note on beat 3
        for j, f in enumerate(fr): add(zither(f * 2, 2.6, .55), t0 + j * .14, -.35 + j * .3, .10)
        add(zither(fr[2] * 2, 2.2, .45), t0 + 2 * BEAT, .3, .08)
    if not quiet:
        t1 = BAR * .5; last = 2
        while t1 < CYCLE - 2:
            if rng.random() < .2: t1 += 2 * BEAT; continue
            last = int(np.clip(last + rng.choice([-2, -1, -1, 0, 1, 1, 2]), 0, len(MEL) - 1))
            ln = rng.choice([BEAT / 2, BEAT, BEAT, 2 * BEAT, 3 * BEAT], p=[.2, .3, .2, .2, .1])
            add(zither(freq(MEL[last], shift), ln + 1.6, rng.uniform(.8, 1.0), bend=rng.random() < .18, trem=ln >= 2 * BEAT), t1, .12, .30)
            t1 += ln
    else:
        for j in range(4):
            add(zither(freq(MEL[int(rng.integers(1, len(MEL)))], shift), 3.2, .65, trem=True), j * CYCLE / 4 + rng.uniform(.3, 1.2), rng.uniform(-.3, .3), .25)
    # a few bamboo wind-chime clonks
    for _ in range(int(rng.integers(1, 4))):
        st = rng.uniform(0, CYCLE - 2)
        for q in range(int(rng.integers(2, 5))):
            add(bamboo_chime(freq(['G4', 'A4', 'B4', 'D5', 'E5'][int(rng.integers(0, 5))], shift)), st + q * rng.uniform(.15, .4), rng.uniform(-.6, .6), .05)
    return np.stack([L, R], 1)

irn = int(2.6 * SR); ti = tt(irn)
IR = [rng.standard_normal(irn) * np.exp(-ti / .55) for _ in range(2)]
for ir in IR: ir[0] = 0; ir /= np.sqrt(np.sum(ir ** 2))

out = wave.open(sys.argv[1], 'wb'); out.setnchannels(2); out.setsampwidth(2); out.setframerate(SR)
NT = int(TOTAL * SR); written = 0; carry = np.zeros((0, 2), np.float32); k = 0; GAIN = None
while written < NT:
    p = section(k)
    wet = np.stack([fftconvolve(p[:, c], IR[c])[:len(p)] for c in range(2)], 1).astype(np.float32)
    p = p * .76 + wet * .38
    if GAIN is None: GAIN = .43 / (np.max(np.abs(p)) + 1e-9)
    p *= GAIN; p[:len(carry)] += carry
    step = int(CYCLE * SR); chunk, carry = p[:step].copy(), p[step:]
    sec = len(chunk) / SR
    st = stream(sec); chunk[:, 0] += (st * .010).astype(np.float32); chunk[:, 1] += (np.roll(st, SR // 5) * .012).astype(np.float32)
    bz = breeze(sec); chunk[:, 0] += (bz * .010).astype(np.float32); chunk[:, 1] += (np.roll(bz, SR // 2) * .010).astype(np.float32)
    if written == 0:
        fi = int(3 * SR); chunk[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]
    chunk = chunk[:NT - written]
    if written + len(chunk) >= NT:
        fo = min(int(6 * SR), len(chunk)); chunk[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
    out.writeframes((np.clip(chunk, -1, 1) * 32767).astype('<i2').tobytes())
    written += len(chunk); k += 1
    print(f'part {k}: {written / SR / 60:.1f} min', flush=True)
out.close()
