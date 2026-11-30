"""Calm sleepy sunset music for "Savanna Sunset": a slow, warm 4/4 lullaby in E-flat major (~58 bpm).
Warm wooden marimba playing soft rolling broken chords, a gentle kalimba melody on top (original, pentatonic), a low soft hand-drum
'heartbeat' (two muffled thumps per bar), a deep bowed double-bass pad that breathes in and out; ambient: evening crickets and, now
and then, a distant soft bird call. Different from the other calm videos (no ocarina, dulcimer, viola, celesta, felt piano, harp or choir).
Usage: python3 ep/savanna_music.py out.wav SECONDS"""
import sys; sys.path.insert(0, 'lib')
import numpy as np, wave
from scipy.signal import fftconvolve, lfilter, butter
from audiolib import SR, tt
from audiolib import freq as _freq
def freq(n, shift=0):
    if len(n) > 2 and n[1] == 'b': return _freq(n[0] + n[2:], shift - 1)
    return _freq(n, shift)
TOTAL = float(sys.argv[2]) if len(sys.argv) > 2 else 60.0
rng = np.random.default_rng(3011)

MCACHE = {}
def marimba(f):
    """Wooden bar: fundamental + 4th partial (ratio ~3.93) + faint 10th, soft mallet click, short warm decay."""
    k = round(f, 1)
    if k not in MCACHE:
        n = int(1.8 * SR); t = tt(n)
        s = np.sin(2 * np.pi * f * t) * np.exp(-t / .55) + .28 * np.sin(2 * np.pi * 3.93 * f * t) * np.exp(-t / .12) \
            + .05 * np.sin(2 * np.pi * 9.9 * f * t) * np.exp(-t / .03)
        s *= np.minimum(t / .004, 1)
        MCACHE[k] = s
    return MCACHE[k]

def kalimba(f, vel=1.0):
    n = int(2.2 * SR); t = tt(n)
    s = (np.sin(2 * np.pi * f * t) + .22 * np.sin(2 * np.pi * 5.95 * f * t) * np.exp(-t / .035) + .08 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t / .3))
    return s * np.exp(-t / .9) * np.minimum(t / .003, 1) * vel * .5

def heartbeat():
    """Soft muffled hand-drum thump: low sine with a small pitch drop + a touch of skin noise."""
    n = int(.6 * SR); t = tt(n)
    f = 70 + 35 * np.exp(-t / .03)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .16)
    b, a = butter(2, 600 / (SR / 2)); s += lfilter(b, a, rng.standard_normal(n)) * np.exp(-t / .02) * .15
    return s * np.minimum(t / .004, 1)

def bass_pad(f, length):
    """Bowed double bass: sawtooth-ish harmonics, slow bow swell, gentle vibrato, low-passed."""
    n = int(length * SR); t = tt(n); s = np.zeros(n)
    ph = 2 * np.pi * f * t + .0025 * f * np.sin(2 * np.pi * 4.6 * t)
    for h in range(1, 8): s += np.sin(h * ph) / h * (.9 ** h)
    env = np.sin(np.pi * np.clip(t / length, 0, 1)) ** 1.5
    b, a = butter(2, 700 / (SR / 2)); return lfilter(b, a, s * env) * .3

def birdcall():
    n = int(.9 * SR); t = tt(n); s = np.zeros(n)
    for j, st in enumerate((0, .28)):
        m = (t >= st) & (t < st + .22); u = t[m] - st
        f = 2600 + 700 * np.sin(np.pi * u / .22) - j * 300
        s[m] += np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * u / .22)
    return s

BEAT = 60 / 58; BAR = 4 * BEAT
# E-flat major: Eb – Cm – Ab – Bb / Eb – Gm – Ab – Bbsus4
PROG = [(['Eb3', 'G3', 'Bb3'], 'Eb2'), (['C3', 'Eb3', 'G3'], 'C2'), (['Ab2', 'C3', 'Eb3'], 'Ab1'), (['Bb2', 'D3', 'F3'], 'Bb1'),
        (['Eb3', 'G3', 'Bb3'], 'Eb2'), (['G2', 'Bb2', 'D3'], 'G1'), (['Ab2', 'C3', 'Eb3'], 'Ab1'), (['Bb2', 'Eb3', 'F3'], 'Bb1')]
MEL = ['Bb4', 'C5', 'Eb5', 'F5', 'G5', 'Bb5', 'C6']   # E-flat major pentatonic
KEYS = [0, 0, -2, 0, 2, 0, -3, 0]; CYCLE = BAR * len(PROG)

def section(k):
    shift = KEYS[k % len(KEYS)]; n = int((CYCLE + 8) * SR)
    L = np.zeros(n, np.float32); R = np.zeros(n, np.float32)
    def add(sig, st, pan=0., g=1.):
        i = int(st * SR)
        if i >= n or i < 0: return
        sig = sig[:n - i] * g; L[i:i + len(sig)] += (sig * (1 - pan) * .707).astype(np.float32); R[i:i + len(sig)] += (sig * (1 + pan) * .707).astype(np.float32)
    for ci, (tones, root) in enumerate(PROG):
        t0 = ci * BAR; fr = [freq(x, shift) for x in tones]
        if k % 4 != 2: add(bass_pad(freq(root, shift), BAR + 1.0), t0 - .2, 0, .32)
        # hand-drum heartbeat on beats 1 and 2.5 (lub-dub), softer every other bar
        g = .22 if ci % 2 == 0 else .16
        add(heartbeat(), t0, -.1, g); add(heartbeat(), t0 + BEAT * .5, -.1, g * .6)
        # marimba: broken chord in eighths, pattern 1-3-5-8-5-3-5-3
        arp = [fr[0], fr[2], fr[1] * 2, fr[0] * 2, fr[1] * 2, fr[2], fr[1] * 2, fr[2]]
        for j, f in enumerate(arp): add(marimba(f * 2), t0 + j * BEAT / 2, -.35 + (j % 4) * .2, .13 if j % 4 else .17)
    if k % 4 != 3:
        t1 = BAR + rng.uniform(0, .2); last = 3
        while t1 < CYCLE - 3:
            if rng.random() < .25: t1 += BEAT * 2; continue
            phrase = int(rng.integers(3, 6))
            for q in range(phrase):
                if t1 >= CYCLE - 3: break
                last = int(np.clip(last + rng.choice([-2, -1, -1, 0, 1, 1, 2]), 0, len(MEL) - 1))
                ln = float(rng.choice([BEAT, BEAT, BEAT * 1.5, BEAT * 2, BEAT * .5]))
                if q == phrase - 1: ln = BEAT * 3
                add(kalimba(freq(MEL[last], shift - 12), rng.uniform(.8, 1)), t1, rng.uniform(-.25, .25), .24)
                if ln >= BEAT * 2: add(kalimba(freq(MEL[last], shift - 12), .5), t1 + BEAT, rng.uniform(-.25, .25), .12)   # soft repeat on long notes
                t1 += ln
            t1 += BEAT * float(rng.choice([1, 2, 3]))
    return np.stack([L, R], 1)

irn = int(2.6 * SR); ti = tt(irn)
IR = [rng.standard_normal(irn) * np.exp(-ti / .7) for _ in range(2)]
for ir in IR: ir[0] = 0; ir /= np.sqrt(np.sum(ir ** 2))
bc, ac = butter(2, [4000 / (SR / 2), 7000 / (SR / 2)], 'band')
zi = [np.zeros(4), np.zeros(4)]
BIRD = birdcall()

out = wave.open(sys.argv[1], 'wb'); out.setnchannels(2); out.setsampwidth(2); out.setframerate(SR)
NT = int(TOTAL * SR); written = 0; carry = np.zeros((0, 2), np.float32); k = 0; GAIN = None
while written < NT:
    p = section(k)
    wet = np.stack([fftconvolve(p[:, c], IR[c])[:len(p)] for c in range(2)], 1).astype(np.float32)
    p = p * .75 + wet * .38
    if GAIN is None: GAIN = .5 / (np.max(np.abs(p)) + 1e-9)
    p *= GAIN; p[:len(carry)] += carry
    step = int(CYCLE * SR); chunk, carry = p[:step].copy(), p[step:]
    ts = (written + np.arange(len(chunk))) / SR
    for c in range(2):   # evening crickets: band-passed noise chirping in soft pulses
        chirp = (np.sin(2 * np.pi * 14 * ts + c) > .3) * (.6 + .4 * np.sin(2 * np.pi * ts / (2.3 + c * .7))) * (np.sin(2 * np.pi * ts / 1.1 + c * 2) > -.2)
        nz, zi[c] = lfilter(bc, ac, rng.standard_normal(len(chunk)), zi=zi[c]); chunk[:, c] += (nz * chirp * .006).astype(np.float32)
    if rng.random() < .7:   # a distant soft bird call
        i = int(rng.integers(0, len(chunk) - len(BIRD))); pan = rng.uniform(-.7, .7); g = rng.uniform(.006, .012)
        chunk[i:i + len(BIRD), 0] += (BIRD * g * (1 - pan)).astype(np.float32); chunk[i:i + len(BIRD), 1] += (BIRD * g * (1 + pan)).astype(np.float32)
    if written == 0:
        fi = int(3 * SR); chunk[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]
    chunk = chunk[:NT - written]
    if written + len(chunk) >= NT:
        fo = min(int(6 * SR), len(chunk)); chunk[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
    out.writeframes((np.clip(chunk, -1, 1) * 32767).astype('<i2').tobytes())
    written += len(chunk); k += 1
    print(f'part {k}: {written / SR / 60:.1f} min', flush=True)
out.close()
