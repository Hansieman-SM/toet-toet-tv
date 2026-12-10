"""Calm rainforest-dusk music for "Rainforest at Dusk": a slow, swaying 4/4 in A-flat major (~60 bpm).
An angklung melody (new in the calm series: shaken bamboo tubes – each note a soft rapid tremolo of a woody, hollow tone with its
octave), a soft wooden slit-drum 'heartbeat' (two low tocks every bar), a warm humming string pad, a round low bass; ambient: a
gentle waterfall, soft rain on leaves that comes and goes, little tree-frog chirps and now and then a far-away tropical bird call.
Different from the other calm videos (no celesta, marimba, ukulele, kalimba, harp, guitar, flute, ocarina, music box or choir as lead).
Usage: python3 ep/rainforest_music.py out.wav SECONDS"""
import sys; sys.path.insert(0, 'lib')
import numpy as np, wave
from scipy.signal import fftconvolve, lfilter, butter
from audiolib import SR, freq, tt
TOTAL = float(sys.argv[2]) if len(sys.argv) > 2 else 60.0
rng = np.random.default_rng(1210)

def tube(f, n):
    t = tt(n)
    return (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * f * 2.02 * t) * np.exp(-t / .2) + .12 * np.sin(2 * np.pi * f * 3.9 * t) * np.exp(-t / .05))

def angklung(f, length=1.2, vel=1.0):
    """Shaken bamboo: the tone is re-struck ~13 times a second (soft tremolo) and the octave tube rings along."""
    n = int(length * SR); t = tt(n)
    base = tube(f, n) + .45 * tube(f * 2, n)
    trem = .55 + .45 * np.maximum(0, np.sin(2 * np.pi * 13 * t)) ** 3
    hits = lfilter(*butter(2, [1500 / (SR / 2), 5000 / (SR / 2)], 'band'), rng.standard_normal(n)) * trem * .03
    env = np.minimum(t / .03, 1) * np.clip((length - t) / .35, 0, 1) * np.exp(-t / (length * 1.2))
    return (base * trem + hits) * env * vel * .6

def slit(f=110, vel=1.0):
    n = int(.7 * SR); t = tt(n)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t / .18) + .4 * np.sin(2 * np.pi * f * 2.7 * t) * np.exp(-t / .05)
    s += lfilter(*butter(2, [300 / (SR / 2), 2000 / (SR / 2)], 'band'), rng.standard_normal(n)) * np.exp(-t / .01) * .3
    return s * np.minimum(t / .002, 1) * vel

def pad(freqs, length):
    n = int(length * SR); t = tt(n)
    s = sum(np.sin(2 * np.pi * f * d * t + d * 3) for f in freqs for d in (1, 1.004, .996)) / (3 * len(freqs))
    return s * np.sin(np.pi * np.clip(t / length, 0, 1)) ** 1.3

def bass(f, length=2.0):
    n = int(length * SR); t = tt(n)
    return (np.sin(2 * np.pi * f * t) + .2 * np.sin(4 * np.pi * f * t) * np.exp(-t / .3)) * np.minimum(t / .03, 1) * np.exp(-t / 1.6) * np.clip((length - t) / .2, 0, 1)

def noise_band(seconds, lo, hi):
    n = int(seconds * SR); return lfilter(*butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'), rng.standard_normal(n))

def rain(seconds):
    n = int(seconds * SR); s = noise_band(seconds, 1500, 9000) * .5
    drops = np.zeros(n)
    for _ in range(int(seconds * 18)):
        i = int(rng.integers(0, n - 800)); L = int(rng.uniform(.002, .006) * SR); drops[i:i + L] += rng.standard_normal(L) * np.exp(-np.arange(L) / (L / 4)) * rng.uniform(.2, .8)
    return s + lfilter(*butter(2, [2000 / (SR / 2), 8000 / (SR / 2)], 'band'), drops)

def frog():
    out = np.zeros(int(.5 * SR)); f0 = rng.uniform(1800, 2600)
    for k in range(int(rng.integers(2, 4))):
        n = int(.04 * SR); t = tt(n); s = np.sin(2 * np.pi * f0 * t * (1 + .1 * t / .04)) * np.sin(np.pi * t / .04)
        i = int(k * .09 * SR); out[i:i + n] += s
    return out

def bird():
    L = 1.0; n = int(L * SR); t = tt(n); out = np.zeros(n)
    f0 = rng.uniform(1100, 1600)
    for k in range(2):
        m = int(.28 * SR); tl = tt(m); f = f0 * (1 + .35 * np.sin(np.pi * tl / .28)) * (1.12 if k else 1)
        s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tl / .28) ** 2; i = int(k * .4 * SR); out[i:i + m] += s
    return out

BEAT = 1.0; BAR = 4 * BEAT
# A-flat major: Ab - Fm - Db - Eb / Ab - Cm - Db - Eb
PROG = [(['G#3', 'C4', 'D#4'], 'G#1'), (['F3', 'G#3', 'C4'], 'F1'), (['C#3', 'F3', 'G#3'], 'C#2'), (['D#3', 'G3', 'A#3'], 'D#2'),
        (['G#3', 'C4', 'D#4'], 'G#1'), (['C3', 'D#3', 'G3'], 'C2'), (['C#3', 'F3', 'G#3'], 'C#2'), (['D#3', 'G3', 'A#3'], 'D#2')]
MEL = ['D#5', 'F5', 'G#5', 'A#5', 'C6', 'D#6', 'F6']   # A-flat major pentatonic
KEYS = [0, 0, 2, -3, 0, -2, 3, 0]; CYCLE = BAR * len(PROG) * 2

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
        add(bass(freq(root, shift), BAR * .95), t0, -.05, .26)
        add(pad(fr, BAR * 1.05), t0, 0, .09)
        add(slit(freq(root, shift + 24), .8), t0, -.3, .07); add(slit(freq(root, shift + 31), .5), t0 + 1.5 * BEAT, .3, .05)
        if not quiet:
            for j, b in enumerate((1, 2.5, 3)): add(angklung(fr[j] * 2, .9, .5), t0 + b * BEAT, (-.4, .1, .4)[j], .07)
    if not quiet:
        t1 = BAR; last = 3
        while t1 < CYCLE - 2:
            if rng.random() < .28: t1 += BEAT; continue
            last = int(np.clip(last + rng.choice([-2, -1, -1, 0, 1, 1, 2]), 0, len(MEL) - 1))
            ln = rng.choice([BEAT / 2, BEAT, BEAT, BEAT * 2])
            add(angklung(freq(MEL[last], shift), max(1.0, ln + .6), rng.uniform(.8, 1.0)), t1, .1, .22)
            t1 += ln
    else:
        for j in range(6):
            add(angklung(freq(MEL[int(rng.integers(1, len(MEL)))], shift), 1.6, .7), j * CYCLE / 6 + rng.uniform(.2, 1.0), rng.uniform(-.3, .3), .18)
    return np.stack([L, R], 1)

irn = int(2.4 * SR); ti = tt(irn)
IR = [rng.standard_normal(irn) * np.exp(-ti / .55) for _ in range(2)]
for ir in IR: ir[0] = 0; ir /= np.sqrt(np.sum(ir ** 2))

out = wave.open(sys.argv[1], 'wb'); out.setnchannels(2); out.setsampwidth(2); out.setframerate(SR)
NT = int(TOTAL * SR); written = 0; carry = np.zeros((0, 2), np.float32); k = 0; GAIN = None
while written < NT:
    p = section(k)
    wet = np.stack([fftconvolve(p[:, c], IR[c])[:len(p)] for c in range(2)], 1).astype(np.float32)
    p = p * .78 + wet * .36
    if GAIN is None: GAIN = .5 / (np.max(np.abs(p)) + 1e-9)
    p *= GAIN; p[:len(carry)] += carry
    step = int(CYCLE * SR); chunk, carry = p[:step].copy(), p[step:]
    sec = len(chunk) / SR; wf = noise_band(sec, 200, 2500)
    chunk[:, 0] += (wf * .010).astype(np.float32); chunk[:, 1] += (wf * .007).astype(np.float32)
    rn = rain(sec); env = (np.sin(np.linspace(0, np.pi, len(chunk))) ** 2 * (.6 + .4 * rng.random())).astype(np.float32)
    if k % 2 == 1: chunk[:, 0] += (rn * env * .012).astype(np.float32); chunk[:, 1] += (rn * env * .014).astype(np.float32)
    for _ in range(int(sec / 6)):
        f = frog(); i = int(rng.integers(0, len(chunk) - len(f))); p = rng.uniform(-.6, .6)
        chunk[i:i + len(f), 0] += (f * .012 * (1 - p)).astype(np.float32); chunk[i:i + len(f), 1] += (f * .012 * (1 + p)).astype(np.float32)
    if rng.random() < .7:
        b = bird(); i = int(rng.integers(0, len(chunk) - len(b))); p = rng.uniform(-.7, .7)
        chunk[i:i + len(b), 0] += (b * .008 * (1 - p)).astype(np.float32); chunk[i:i + len(b), 1] += (b * .008 * (1 + p)).astype(np.float32)
    if written == 0:
        fi = int(3 * SR); chunk[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]
    chunk = chunk[:NT - written]
    if written + len(chunk) >= NT:
        fo = min(int(6 * SR), len(chunk)); chunk[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
    out.writeframes((np.clip(chunk, -1, 1) * 32767).astype('<i2').tobytes())
    written += len(chunk); k += 1
    print(f'part {k}: {written / SR / 60:.1f} min', flush=True)
out.close()
