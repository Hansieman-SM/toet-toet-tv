"""Cosy kitchen-waltz music for "Dancing Fruit Friends": a soft, gently bouncing 3/4 waltz in B-flat major (~96 bpm).
Pizzicato string chords on beats 2 and 3, a round plucked upright bass on beat 1, a twinkling celesta melody with a soft glockenspiel echo
now and then, very soft brushed-snare swirls; ambient: a quiet kitchen – a soft clock tick, a teacup clink and a far-away kettle sigh now and
then. Different from the other calm videos (no marimba, ukulele, kalimba, hand drum, harp, guitar or choir pad).
Usage: python3 ep/fruitbowl_music.py out.wav SECONDS"""
import sys; sys.path.insert(0, 'lib')
import numpy as np, wave
from scipy.signal import fftconvolve, lfilter, butter
from audiolib import SR, freq, tt
TOTAL = float(sys.argv[2]) if len(sys.argv) > 2 else 60.0
rng = np.random.default_rng(1203)

def pizz(f, length=.5, vel=1.0):
    """Pizzicato string: bright pluck that dies fast, a little body resonance."""
    n = int(length * SR); t = tt(n)
    s = sum(np.sin(2 * np.pi * h * f * t + h * .7) * np.exp(-t * (7 + h * 4)) / h ** 1.2 for h in range(1, 7))
    s += .25 * np.sin(2 * np.pi * 280 * t) * np.exp(-t * 30)
    s[:int(.003 * SR)] *= np.linspace(0, 1, int(.003 * SR))
    return lfilter(*butter(2, 3800 / (SR / 2)), s) * vel

def bass(f, length=1.2):
    """Plucked upright bass: warm thump, round fundamental, slow decay."""
    n = int(length * SR); t = tt(n)
    s = np.sin(2 * np.pi * f * t) + .45 * np.sin(4 * np.pi * f * t) * np.exp(-t / .25) + .15 * np.sin(6 * np.pi * f * t) * np.exp(-t / .1)
    return s * np.minimum(t / .006, 1) * np.exp(-t / .55) * np.clip((length - t) / .1, 0, 1)

def celesta(f, length=1.6, vel=1.0):
    """Celesta: bell-like sine with a soft inharmonic shimmer and a felt-hammer attack."""
    n = int(length * SR); t = tt(n)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t / .9) + .35 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t / .35) + .12 * np.sin(2 * np.pi * f * 5.43 * t) * np.exp(-t / .08)
    return s * np.minimum(t / .004, 1) * np.clip((length - t) / .2, 0, 1) * vel

def glock(f, length=1.2):
    n = int(length * SR); t = tt(n)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t / .6) + .4 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / .15)
    return s * np.minimum(t / .002, 1) * np.clip((length - t) / .2, 0, 1)

def brush(length=.35):
    """Soft brush swirl on a snare: band-passed noise with a slow swell + fade."""
    n = int(length * SR); t = tt(n)
    s = lfilter(*butter(2, [1500 / (SR / 2), 7000 / (SR / 2)], 'band'), rng.standard_normal(n))
    return s * np.sin(np.pi * t / length) ** 1.5

def tick():
    n = int(.02 * SR); t = tt(n)
    return lfilter(*butter(2, [2500 / (SR / 2), 6000 / (SR / 2)], 'band'), rng.standard_normal(n)) * np.exp(-t / .004)

def clink():
    """Teaspoon against a cup: two high glassy partials."""
    n = int(.9 * SR); t = tt(n); f0 = rng.uniform(2300, 2700)
    return (np.sin(2 * np.pi * f0 * t) + .6 * np.sin(2 * np.pi * f0 * 2.32 * t)) * np.exp(-t / .18) * np.minimum(t / .001, 1)

def kettle():
    """Far-away soft kettle sigh: airy noise with a faint whistle that rises and fades (never shrill)."""
    L = rng.uniform(3.0, 4.0); n = int(L * SR); t = tt(n)
    env = np.sin(np.pi * t / L) ** 2
    air = lfilter(*butter(2, [600 / (SR / 2), 3000 / (SR / 2)], 'band'), rng.standard_normal(n)) * .6
    f = 1100 + 180 * t / L
    wh = np.sin(2 * np.pi * np.cumsum(f) / SR) * .25
    return (air + wh) * env

BEAT = 60 / 96; BAR = 3 * BEAT; CH = 2 * BAR
# B-flat major waltz: Bb - Gm - Eb - F / Bb - Eb - Cm - F
PROG = [(['A#3', 'D4', 'F4'], 'A#1'), (['G3', 'A#3', 'D4'], 'G1'), (['D#3', 'G3', 'A#3'], 'D#2'), (['F3', 'A3', 'C4'], 'F1'),
        (['A#3', 'D4', 'F4'], 'A#1'), (['D#3', 'G3', 'A#3'], 'D#2'), (['C3', 'D#3', 'G3'], 'C2'), (['F3', 'A3', 'C4'], 'F1')]
MEL = ['F4', 'G4', 'A#4', 'C5', 'D5', 'F5', 'G5', 'A#5']   # B-flat major pentatonic
KEYS = [0, 0, 2, -3, 0, 5, -2, 0]; CYCLE = CH * len(PROG)

def section(k):
    shift = KEYS[k % len(KEYS)]; n = int((CYCLE + 8) * SR)
    L = np.zeros(n, np.float32); R = np.zeros(n, np.float32)
    def add(sig, st, pan=0., g=1.):
        i = int(st * SR)
        if i >= n or i < 0: return
        sig = sig[:n - i] * g; L[i:i + len(sig)] += (sig * (1 - pan) * .707).astype(np.float32); R[i:i + len(sig)] += (sig * (1 + pan) * .707).astype(np.float32)
    quiet = k % 4 == 3
    for ci, (tones, root) in enumerate(PROG):
        t0 = ci * CH; fr = [freq(x, shift) for x in tones]
        for b in range(2):
            tb = t0 + b * BAR
            rf = freq(root, shift + 12) * (1 if b == 0 else 1.5)
            add(bass(rf, 1.3), tb, -.05, .34)
            for beat in (1, 2):
                for j, f in enumerate(fr): add(pizz(f, .45, .9 if beat == 1 else .75), tb + beat * BEAT + j * .006, -.3 + j * .3, .09)
            if not quiet:
                add(brush(.32), tb + BEAT - .12, .35, .035); add(brush(.32), tb + 2 * BEAT - .12, .35, .028)
    # celesta melody in short sing-song phrases with rests; glockenspiel echoes the long notes
    if not quiet:
        t1 = BAR; last = 3
        while t1 < CYCLE - 2:
            if rng.random() < .22: t1 += BEAT; continue
            last = int(np.clip(last + rng.choice([-2, -1, -1, 0, 1, 1, 2]), 0, len(MEL) - 1))
            ln = rng.choice([BEAT, BEAT, BEAT * 2, BEAT * 3, BEAT / 2])
            f = freq(MEL[last], shift)
            add(celesta(f, max(1.0, ln + .8), rng.uniform(.8, 1.0)), t1, .15, .26)
            if ln >= 2 * BEAT and rng.random() < .5: add(glock(f * 2, 1.2), t1 + BEAT, -.25, .07)
            t1 += ln
    else:
        for j in range(8):
            add(celesta(freq(MEL[int(rng.integers(2, len(MEL)))], shift), 2.0, .7), j * CH / 2 + rng.uniform(.2, 1.0), rng.uniform(-.3, .3), .22)
    return np.stack([L, R], 1)

irn = int(2.0 * SR); ti = tt(irn)
IR = [rng.standard_normal(irn) * np.exp(-ti / .45) for _ in range(2)]
for ir in IR: ir[0] = 0; ir /= np.sqrt(np.sum(ir ** 2))

out = wave.open(sys.argv[1], 'wb'); out.setnchannels(2); out.setsampwidth(2); out.setframerate(SR)
NT = int(TOTAL * SR); written = 0; carry = np.zeros((0, 2), np.float32); k = 0; GAIN = None
while written < NT:
    p = section(k)
    wet = np.stack([fftconvolve(p[:, c], IR[c])[:len(p)] for c in range(2)], 1).astype(np.float32)
    p = p * .8 + wet * .32
    if GAIN is None: GAIN = .5 / (np.max(np.abs(p)) + 1e-9)
    p *= GAIN; p[:len(carry)] += carry
    step = int(CYCLE * SR); chunk, carry = p[:step].copy(), p[step:]
    # quiet kitchen clock tick (every second, very soft, left)
    for s in range(int(len(chunk) / SR)):
        i = s * SR; tk = tick()
        if i + len(tk) < len(chunk): chunk[i:i + len(tk), 0] += (tk * .006).astype(np.float32); chunk[i:i + len(tk), 1] += (tk * .003).astype(np.float32)
    for _ in range(max(1, int(len(chunk) / SR / 20))):
        b = clink(); i = int(rng.integers(0, len(chunk) - len(b))); pan = rng.uniform(.2, .7)
        chunk[i:i + len(b), 0] += (b * .010 * (1 - pan)).astype(np.float32); chunk[i:i + len(b), 1] += (b * .010 * (1 + pan)).astype(np.float32)
    if rng.random() < .6:
        b = kettle(); i = int(rng.integers(0, max(1, len(chunk) - len(b))))
        if i + len(b) <= len(chunk): chunk[i:i + len(b), 0] += (b * .004).astype(np.float32); chunk[i:i + len(b), 1] += (b * .006).astype(np.float32)
    if written == 0:
        fi = int(3 * SR); chunk[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]
    chunk = chunk[:NT - written]
    if written + len(chunk) >= NT:
        fo = min(int(6 * SR), len(chunk)); chunk[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
    out.writeframes((np.clip(chunk, -1, 1) * 32767).astype('<i2').tobytes())
    written += len(chunk); k += 1
    print(f'part {k}: {written / SR / 60:.1f} min', flush=True)
out.close()
