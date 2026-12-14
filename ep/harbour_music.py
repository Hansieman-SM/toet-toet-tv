"""Calm harbour music for "Sleepy Harbour": a slow rocking barcarolle in 6/8, D major (~50 dotted-quarter beats per minute).
A soft concertina melody (new in the calm series: two free reeds a hair apart, gentle bellows swell, warm and rounded), soft hand-bell
chords at the start of each bar, a rocking low bass on beats 1 and 4, a warm string pad; ambient: small waves lapping against the pier,
a far-away seagull now and then and, once in a while, a soft low buoy bell.
Different from the other calm videos (no celesta, marimba, ukulele, kalimba, harp, guitar, flute, ocarina, music box, angklung or choir as lead).
Usage: python3 ep/harbour_music.py out.wav SECONDS"""
import sys; sys.path.insert(0, 'lib')
import numpy as np, wave
from scipy.signal import fftconvolve, lfilter, butter
from audiolib import SR, freq, tt
TOTAL = float(sys.argv[2]) if len(sys.argv) > 2 else 60.0
rng = np.random.default_rng(1214)
LP = butter(2, 2600 / (SR / 2), 'low')

def reed(f, t):
    # free-reed tone: odd + even harmonics with falling strength
    s = np.zeros_like(t)
    for h, a in ((1, 1.0), (2, .5), (3, .32), (4, .16), (5, .1), (6, .05)):
        s += a * np.sin(2 * np.pi * f * h * t + h)
    return s

def concertina(f, length=1.2, vel=1.0):
    """Two reeds ~2 cents apart (slow beating), soft bellows swell in and out, light vibrato-free breathiness, low-passed."""
    n = int(length * SR); t = tt(n)
    s = reed(f, t) + .8 * reed(f * 1.0012, t)
    s += lfilter(*butter(2, [f * 2 / (SR / 2), min(f * 6, 9000) / (SR / 2)], 'band'), rng.standard_normal(n)) * .05
    s = lfilter(*LP, s)
    env = np.minimum(t / .12, 1) ** 1.5 * np.clip((length - t) / .25, 0, 1) * (1 - .15 * t / max(length, .1))
    env *= 1 + .08 * np.sin(np.pi * np.clip(t / length, 0, 1))
    return s * env * vel * .32

def handbell(f, vel=1.0, length=2.6):
    n = int(length * SR); t = tt(n)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t / 1.3) + .3 * np.sin(2 * np.pi * f * 2.01 * t) * np.exp(-t / .6) + .12 * np.sin(2 * np.pi * f * 3.0 * t) * np.exp(-t / .25)
    return s * np.minimum(t / .004, 1) * vel

def pad(freqs, length):
    n = int(length * SR); t = tt(n)
    s = sum(np.sin(2 * np.pi * f * d * t + d * 3) for f in freqs for d in (1, 1.004, .996)) / (3 * len(freqs))
    return s * np.sin(np.pi * np.clip(t / length, 0, 1)) ** 1.3

def bass(f, length=1.2):
    n = int(length * SR); t = tt(n)
    return (np.sin(2 * np.pi * f * t) + .25 * np.sin(4 * np.pi * f * t) * np.exp(-t / .25)) * np.minimum(t / .04, 1) * np.exp(-t / 1.1) * np.clip((length - t) / .2, 0, 1)

def noise_band(seconds, lo, hi):
    n = int(seconds * SR); return lfilter(*butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'), rng.standard_normal(n))

def waves(seconds):
    n = int(seconds * SR); t = tt(n)
    base = noise_band(seconds, 150, 1400) * (.55 + .45 * np.sin(2 * np.pi * t / 6.0) ** 2)
    laps = np.zeros(n)
    for _ in range(int(seconds / 2.2)):
        i = int(rng.integers(0, max(1, n - SR))); L = int(rng.uniform(.25, .5) * SR); tl = tt(L)
        laps[i:i + L] += rng.standard_normal(L) * np.exp(-tl / .12) * np.minimum(tl / .02, 1) * rng.uniform(.4, 1)
    return base + lfilter(*butter(2, [300 / (SR / 2), 2500 / (SR / 2)], 'band'), laps) * .8

def gull():
    out = np.zeros(int(1.4 * SR))
    for k in range(int(rng.integers(2, 4))):
        L = int(.32 * SR); tl = tt(L); f = rng.uniform(1300, 1600) * (1 + .3 * np.sin(np.pi * tl / .32)) * (1 - .35 * tl / .32)
        s = (np.sin(2 * np.pi * np.cumsum(f) / SR) + .4 * np.sin(4 * np.pi * np.cumsum(f) / SR)) * np.sin(np.pi * tl / .32) ** 2
        i = int(k * .38 * SR); out[i:i + L] += s
    return out

def buoy_bell():
    L = 4.0; n = int(L * SR); t = tt(n); f = 311.0
    s = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / d) for r, a, d in ((1, 1, 1.8), (2.32, .5, 1.0), (3.1, .3, .6), (.5, .4, 2.4)))
    return s * np.minimum(t / .003, 1)

E8 = .4; BAR = 6 * E8   # 6/8: eighth .4 s, bar 2.4 s
# D major: D - Bm - G - A / D - F#m - G - A7 ... and a turn to Em
PROG = [(['D3', 'F#3', 'A3'], 'D2'), (['B2', 'D3', 'F#3'], 'B1'), (['G2', 'B2', 'D3'], 'G1'), (['A2', 'C#3', 'E3'], 'A1'),
        (['D3', 'F#3', 'A3'], 'D2'), (['F#2', 'A2', 'C#3'], 'F#1'), (['E2', 'G2', 'B2'], 'E2'), (['A2', 'C#3', 'G3'], 'A1')]
MEL = ['A4', 'B4', 'C#5', 'D5', 'E5', 'F#5', 'A5', 'B5']   # D major (no G)
KEYS = [0, 0, -2, 3, 0, -3, 2, 0]; CYCLE = BAR * len(PROG) * 2

def section(k):
    shift = KEYS[k % len(KEYS)]; n = int((CYCLE + 8) * SR)
    L = np.zeros(n, np.float32); R = np.zeros(n, np.float32)
    def add(sig, st, pan=0., g=1.):
        i = int(st * SR)
        if i >= n or i < 0: return
        sig = sig[:n - i] * g; L[i:i + len(sig)] += (sig * (1 - pan) * .707).astype(np.float32); R[i:i + len(sig)] += (sig * (1 + pan) * .707).astype(np.float32)
    quiet = k % 4 == 3
    for bi in range(len(PROG) * 2):
        tones, root = PROG[bi % len(PROG)]; t0 = bi * BAR; fr = [freq(v, shift) for v in tones]
        add(bass(freq(root, shift), 1.2), t0, -.05, .28); add(bass(freq(root, shift + 7), 1.0), t0 + 3 * E8, -.05, .16)
        add(pad(fr, BAR * 1.05), t0, 0, .10)
        add(handbell(fr[0] * 4, .8), t0, -.35, .045); add(handbell(fr[2] * 4, .6), t0 + .02, .35, .035)
        if not quiet:
            for j, b in enumerate((1, 2, 4, 5)): add(handbell(fr[(j + 1) % 3] * 2, .5, 1.6), t0 + b * E8, (-.3, .2, -.2, .3)[j], .025)
    if not quiet:
        t1 = BAR; last = 3
        while t1 < CYCLE - 2:
            if rng.random() < .22: t1 += 3 * E8; continue
            last = int(np.clip(last + rng.choice([-2, -1, -1, 0, 1, 1, 2]), 0, len(MEL) - 1))
            ln = rng.choice([E8, 2 * E8, 3 * E8, 3 * E8, 6 * E8], p=[.15, .3, .3, .1, .15])
            add(concertina(freq(MEL[last], shift), ln + .25, rng.uniform(.8, 1.0)), t1, .1, .30)
            t1 += ln
    else:
        for j in range(5):
            add(concertina(freq(MEL[int(rng.integers(1, len(MEL)))], shift), 2.4, .6), j * CYCLE / 5 + rng.uniform(.2, 1.0), rng.uniform(-.3, .3), .22)
    return np.stack([L, R], 1)

irn = int(2.4 * SR); ti = tt(irn)
IR = [rng.standard_normal(irn) * np.exp(-ti / .5) for _ in range(2)]
for ir in IR: ir[0] = 0; ir /= np.sqrt(np.sum(ir ** 2))

out = wave.open(sys.argv[1], 'wb'); out.setnchannels(2); out.setsampwidth(2); out.setframerate(SR)
NT = int(TOTAL * SR); written = 0; carry = np.zeros((0, 2), np.float32); k = 0; GAIN = None
while written < NT:
    p = section(k)
    wet = np.stack([fftconvolve(p[:, c], IR[c])[:len(p)] for c in range(2)], 1).astype(np.float32)
    p = p * .78 + wet * .36
    if GAIN is None: GAIN = .43 / (np.max(np.abs(p)) + 1e-9)
    p *= GAIN; p[:len(carry)] += carry
    step = int(CYCLE * SR); chunk, carry = p[:step].copy(), p[step:]
    sec = len(chunk) / SR
    wv = waves(sec); chunk[:, 0] += (wv * .016).astype(np.float32); chunk[:, 1] += (np.roll(wv, SR // 3) * .014).astype(np.float32)
    for _ in range(int(rng.integers(0, 3))):
        g = gull(); i = int(rng.integers(0, len(chunk) - len(g))); pn = rng.uniform(-.7, .7)
        chunk[i:i + len(g), 0] += (g * .007 * (1 - pn)).astype(np.float32); chunk[i:i + len(g), 1] += (g * .007 * (1 + pn)).astype(np.float32)
    if k % 2 == 0:
        b = buoy_bell(); i = int(rng.integers(0, len(chunk) - len(b))); pn = rng.uniform(-.5, .5)
        chunk[i:i + len(b), 0] += (b * .012 * (1 - pn)).astype(np.float32); chunk[i:i + len(b), 1] += (b * .012 * (1 + pn)).astype(np.float32)
    if written == 0:
        fi = int(3 * SR); chunk[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]
    chunk = chunk[:NT - written]
    if written + len(chunk) >= NT:
        fo = min(int(6 * SR), len(chunk)); chunk[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
    out.writeframes((np.clip(chunk, -1, 1) * 32767).astype('<i2').tobytes())
    written += len(chunk); k += 1
    print(f'part {k}: {written / SR / 60:.1f} min', flush=True)
out.close()
