"""Calm greenhouse tune for "Cozy Winter Greenhouse" (90 min): an unhurried 3/4 lullaby-waltz in F major (~58 bpm).
SAMPLED instruments (lib/sfsynth.py, GeneralUser GS soundfont): a soft VIBRAPHONE melody (lead), NYLON-guitar fingerpicked
arpeggios, a very quiet WARM PAD holding the chords, low HARP notes as the bass on beat 1, and now and then a little KALIMBA
answer; ambient: gentle water drops from the greenhouse fountain and a soft warm room hush.
New combination in the calm series (earlier calm videos: flugelhorn/mandolin/bassoon, celesta, glass harmonica, ocarina …).
No master() on 90-min audio (memory): own gentle level, streamed section by section.
Usage: python3 ep/greenhouse_music.py out.wav SECONDS"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib'))
import numpy as np, wave
from scipy.signal import fftconvolve, lfilter, butter
from audiolib import SR, freq, tt
from sfsynth import inst, chord
TOTAL = float(sys.argv[2]) if len(sys.argv) > 2 else 60.0
rng = np.random.default_rng(10127)

BEAT = 60 / 58; BAR = 3 * BEAT
# F major: F - Dm - Bb - C / F - Am - Bb - C(sus)  … second half: Dm - Bb - F - C
PROG = [(['F3', 'A3', 'C4'], 'F2'), (['D3', 'F3', 'A3'], 'D2'), (['A#2', 'D3', 'F3'], 'A#1'), (['C3', 'E3', 'G3'], 'C2'),
        (['F3', 'A3', 'C4'], 'F2'), (['A2', 'C3', 'E3'], 'A1'), (['A#2', 'D3', 'F3'], 'A#1'), (['C3', 'F3', 'G3'], 'C2'),
        (['D3', 'F3', 'A3'], 'D2'), (['A#2', 'D3', 'F3'], 'A#1'), (['F3', 'A3', 'C4'], 'F2'), (['C3', 'E3', 'G3'], 'C2')]
MEL = ['C5', 'D5', 'F5', 'G5', 'A5', 'C6', 'D6']   # F major pentatonic
KEYS = [0, 0, -2, 2, 0, -3, 0, 1]; CYCLE = BAR * len(PROG)
LENS = [BEAT, 2 * BEAT, 3 * BEAT, 3 * BEAT, 6 * BEAT]

def drip(g=1.0):
    n = int(.25 * SR); t = tt(n); f0 = rng.uniform(900, 1400)
    s = np.sin(2 * np.pi * np.cumsum(f0 * (1 + 1.2 * np.exp(-t / .015))) / SR) * np.exp(-t / .05)
    return s * g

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
        add(inst('harp', freq(root, shift), BAR * .95, 70), t0, -.05, .55)
        add(chord('warmpad', fr, BAR, 40), t0, 0, .16)
        # nylon fingerpicking: root-5th-3rd pattern in eighths over the 3/4 bar
        order = [0, 1, 2, 1, 2, 1]
        for j, o in enumerate(order):
            add(inst('nylon', fr[o] * 2, 1.2, 58 if j % 2 else 66), t0 + j * BEAT / 2, .3 - .1 * (j % 2), .34)
        if bi % 4 == 3 and rng.random() < .55:
            for j, m in enumerate(rng.choice(len(MEL), 3, replace=False)):
                add(inst('kalimba', freq(MEL[m], shift), .8, 56), t0 + BEAT + j * BEAT / 2, -.35, .32)
    if not quiet:
        t1 = BEAT; last = 2
        while t1 < CYCLE - 2:
            if rng.random() < .18: t1 += BAR; continue
            last = int(np.clip(last + rng.choice([-2, -1, -1, 0, 1, 1, 2]), 0, len(MEL) - 1))
            ln = LENS[int(rng.choice(len(LENS), p=[.25, .3, .2, .15, .1]))]
            add(inst('vibraphone', freq(MEL[last], shift), ln * .9, int(rng.integers(60, 74))), t1, -.08, .7)
            t1 += ln
    else:
        for j in range(4):
            add(inst('vibraphone', freq(MEL[int(rng.integers(1, len(MEL)))], shift), 3.0, 56), j * CYCLE / 4 + BEAT, rng.uniform(-.3, .3), .55)
    return np.stack([L, R], 1)

irn = int(2.4 * SR); ti = tt(irn)
IR = [rng.standard_normal(irn) * np.exp(-ti / .5) for _ in range(2)]
for ir in IR: ir[0] = 0; ir /= np.sqrt(np.sum(ir ** 2))
HUSH = lfilter(*butter(2, [120 / (SR / 2), 600 / (SR / 2)], 'band'), rng.standard_normal(int(CYCLE * SR) + SR))

out = wave.open(sys.argv[1], 'wb'); out.setnchannels(2); out.setsampwidth(2); out.setframerate(SR)
NT = int(TOTAL * SR); written = 0; carry = np.zeros((0, 2), np.float32); k = 0; GAIN = None
while written < NT:
    p = section(k)
    wet = np.stack([fftconvolve(p[:, c], IR[c])[:len(p)] for c in range(2)], 1).astype(np.float32)
    p = p * .78 + wet * .34
    if GAIN is None: GAIN = .84 / (np.max(np.abs(p)) + 1e-9)
    p *= GAIN; p[:len(carry)] += carry
    step = int(CYCLE * SR); chunk, carry = p[:step].copy(), p[step:]
    m = len(chunk); chunk[:, 0] += (HUSH[:m] * .004).astype(np.float32); chunk[:, 1] += (np.roll(HUSH, SR // 3)[:m] * .004).astype(np.float32)
    for _ in range(int(rng.integers(3, 7))):   # soft fountain drops
        d = drip(.03); i = int(rng.uniform(0, max(1, m - len(d)))); pan = rng.uniform(-.8, -.2)
        chunk[i:i + len(d), 0] += (d * (1 - pan) * .7).astype(np.float32)[:m - i]; chunk[i:i + len(d), 1] += (d * (1 + pan) * .7).astype(np.float32)[:m - i]
    if written == 0:
        fi = int(3 * SR); chunk[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]
    chunk = chunk[:NT - written]
    if written + len(chunk) >= NT:
        fo = min(int(6 * SR), len(chunk)); chunk[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
    out.writeframes((np.clip(chunk, -1, 1) * 32767).astype('<i2').tobytes())
    written += len(chunk); k += 1
    print(f'part {k}: {written / SR / 60:.1f} min', flush=True)
out.close()
