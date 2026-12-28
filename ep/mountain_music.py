"""Calm mountain-morning tune for "Snowy Mountain Morning": an unhurried 4/4 in D major (~66 bpm).
A soft FLUGELHORN melody (new in the calm series: round, dark brass tone – a few warm harmonics that open up slowly with the
breath, gentle lip-slur into each note and a late, slow vibrato), a picked MANDOLIN pattern (new: Karplus-Strong double courses,
two strings slightly detuned for the shimmer), a soft BASSOON bass line on beats 1 and 3, and a few distant tuned ALPINE
COWBELLS now and then (soft, far away); ambient: a light mountain breeze.
Different from the other calm videos (no celesta, glass harmonica, marimba, ukulele, kalimba, ocarina, music box, concertina,
angklung, zither, recorder or harp-guitar as lead).
Usage: python3 ep/mountain_music.py out.wav SECONDS"""
import sys; sys.path.insert(0, 'lib')
import numpy as np, wave
from scipy.signal import fftconvolve, lfilter, butter
from audiolib import SR, freq, tt
TOTAL = float(sys.argv[2]) if len(sys.argv) > 2 else 60.0
rng = np.random.default_rng(1228)

def noise_band(seconds, lo, hi):
    n = int(seconds * SR); return lfilter(*butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'), rng.standard_normal(n))

def flugel(f, length, vel=1.0):
    """Flugelhorn: warm brass, harmonics open slowly, small lip-slur up into the note, late vibrato."""
    n = int(length * SR); t = tt(n)
    slur = 1 - .012 * np.exp(-t / .07)
    vib = 1 + .0035 * np.sin(2 * np.pi * 5.0 * t) * np.clip((t - .45) / .5, 0, 1)
    ph = 2 * np.pi * f * np.cumsum(slur * vib) / SR
    br = np.clip(t / .25, 0, 1) * .8 + .2
    s = np.sin(ph) + .35 * br * np.sin(2 * ph) + .16 * br * np.sin(3 * ph) + .06 * br * np.sin(4 * ph)
    s = lfilter(*butter(2, 2200 / (SR / 2), 'low'), s)
    att = np.clip(t / .09, 0, 1); rel = np.clip((length - t) / .3, 0, 1)
    return s * att * rel * vel * .26

def ks(f, length, decay=.996):
    """Karplus-Strong plucked string."""
    n = int(length * SR); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p) * np.hanning(p) ** .3
    out = np.zeros(n); idx = 0
    for i in range(n):
        v = buf[idx]; nxt = buf[(idx + 1) % p]; buf[idx] = decay * .5 * (v + nxt)
        out[i] = v; idx = (idx + 1) % p
    out = lfilter(*butter(2, min(.95, 3500 / (SR / 2)), 'low'), out)
    return out * np.minimum(tt(n) / .003, 1) * np.clip((length - tt(n)) / .2, 0, 1)

_cache = {}
def mando(f, length=1.6):
    key = (round(f, 2), length)
    if key not in _cache: _cache[key] = .6 * ks(f, length, .993) + .5 * ks(f * 1.003, length, .993)
    return _cache[key]

def bassoon(f, length):
    """Soft bassoon: reedy odd-ish harmonics through a low filter, gentle swell."""
    n = int(length * SR); t = tt(n)
    ph = 2 * np.pi * f * t
    s = np.sin(ph) + .5 * np.sin(2 * ph) + .45 * np.sin(3 * ph) + .2 * np.sin(4 * ph) + .12 * np.sin(5 * ph)
    s = lfilter(*butter(2, 900 / (SR / 2), 'low'), s)
    return s * np.clip(t / .08, 0, 1) * np.clip((length - t) / .25, 0, 1) * (.85 + .15 * np.sin(np.pi * np.clip(t / length, 0, 1)))

def cowbell(f, g=1.0):
    """Distant tuned alpine cowbell: inharmonic metal partials, soft and far."""
    L = 2.2; n = int(L * SR); t = tt(n)
    s = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / d) for r, a, d in ((1, 1, .9), (1.48, .5, .5), (2.31, .3, .3), (3.1, .15, .2)))
    s = lfilter(*butter(2, 2500 / (SR / 2), 'low'), s)
    return s * np.minimum(t / .004, 1) * g

def breeze(seconds):
    n = int(seconds * SR); t = tt(n)
    return noise_band(seconds, 150, 900) * (.55 + .45 * np.sin(2 * np.pi * t / 11) ** 2)

BEAT = 60 / 66; BAR = 4 * BEAT
# D major: D - Bm - G - A / D - F#m - G - A(sus) 
PROG = [(['D3', 'F#3', 'A3', 'D4'], 'D2'), (['B2', 'D3', 'F#3', 'B3'], 'B1'), (['G2', 'B2', 'D3', 'G3'], 'G1'), (['A2', 'C#3', 'E3', 'A3'], 'A1'),
        (['D3', 'F#3', 'A3', 'D4'], 'D2'), (['F#2', 'A2', 'C#3', 'F#3'], 'F#1'), (['G2', 'B2', 'D3', 'G3'], 'G1'), (['A2', 'D3', 'E3', 'A3'], 'A1')]
MEL = ['A4', 'B4', 'D5', 'E5', 'F#5', 'A5', 'B5']   # D major pentatonic
KEYS = [0, 0, -2, 3, 0, -5, 0, 2]; CYCLE = BAR * len(PROG)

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
        add(bassoon(freq(root, shift) * 2, BEAT * 1.8), t0, -.1, .16)
        add(bassoon(freq(root, shift) * 3, BEAT * 1.6), t0 + 2 * BEAT, -.1, .11)
        # mandolin: soft picked eighths
        order = [0, 2, 1, 3, 2, 1, 3, 2]
        for j, o in enumerate(order):
            add(mando(fr[o] * 2, 1.4), t0 + j * BEAT / 2, .28 - .12 * (j % 2), .09 * (1.15 if j in (0, 4) else 1))
        if rng.random() < .3: add(cowbell(freq(MEL[int(rng.integers(0, 4))], shift) * .5, .5), t0 + rng.uniform(0, BAR), rng.uniform(-.7, .7), .05)
    if not quiet:
        t1 = BEAT; last = 2
        while t1 < CYCLE - 2:
            if rng.random() < .2: t1 += BAR; continue
            last = int(np.clip(last + rng.choice([-2, -1, -1, 0, 1, 1, 2]), 0, len(MEL) - 1))
            ln = rng.choice([BEAT, 2 * BEAT, 2 * BEAT, 3 * BEAT, 4 * BEAT], p=[.2, .3, .2, .15, .15])
            add(flugel(freq(MEL[last], shift), ln + .25, rng.uniform(.8, 1.0)), t1, -.05, .30)
            t1 += ln
    else:
        for j in range(4):
            add(flugel(freq(MEL[int(rng.integers(1, len(MEL)))], shift), 3.2, .7), j * CYCLE / 4 + BEAT, rng.uniform(-.3, .3), .24)
    return np.stack([L, R], 1)

irn = int(2.6 * SR); ti = tt(irn)
IR = [rng.standard_normal(irn) * np.exp(-ti / .55) for _ in range(2)]
for ir in IR: ir[0] = 0; ir /= np.sqrt(np.sum(ir ** 2))

out = wave.open(sys.argv[1], 'wb'); out.setnchannels(2); out.setsampwidth(2); out.setframerate(SR)
NT = int(TOTAL * SR); written = 0; carry = np.zeros((0, 2), np.float32); k = 0; GAIN = None
while written < NT:
    p = section(k)
    wet = np.stack([fftconvolve(p[:, c], IR[c])[:len(p)] for c in range(2)], 1).astype(np.float32)
    p = p * .74 + wet * .40
    if GAIN is None: GAIN = .43 / (np.max(np.abs(p)) + 1e-9)
    p *= GAIN; p[:len(carry)] += carry
    step = int(CYCLE * SR); chunk, carry = p[:step].copy(), p[step:]
    sec = len(chunk) / SR
    br_ = breeze(sec); chunk[:, 0] += (br_ * .010).astype(np.float32); chunk[:, 1] += (np.roll(br_, SR // 2) * .010).astype(np.float32)
    if written == 0:
        fi = int(3 * SR); chunk[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]
    chunk = chunk[:NT - written]
    if written + len(chunk) >= NT:
        fo = min(int(6 * SR), len(chunk)); chunk[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
    out.writeframes((np.clip(chunk, -1, 1) * 32767).astype('<i2').tobytes())
    written += len(chunk); k += 1
    print(f'part {k}: {written / SR / 60:.1f} min', flush=True)
out.close()
