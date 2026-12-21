"""Calm night-train lullaby for "Sleepy Night Train": a slow, rocking 4/4 in D major (~58 bpm).
A GLASS HARMONICA melody (new in the calm series: softly bowed glass bowls – pure sine core with a slow breathy attack, a faint
shimmering second glass a few cents apart and a gentle swell), a soft reed HARMONIUM chord pad (new as pad), a round low bass on
beat 1 and a very soft brushed 'clickety-clack' rail rhythm in tempo (two light brush taps on the off-beats of beats 2 and 4);
ambient: a quiet low rail rumble, now and then a far-away, gentle two-note train whistle hum (soft, slow attack, never loud) and a
light winter wind. Different from the other calm videos (no celesta, marimba, ukulele, kalimba, harp, guitar, flute, ocarina,
music box, angklung, concertina, choir or zither as lead).
Usage: python3 ep/nighttrain_music.py out.wav SECONDS"""
import sys; sys.path.insert(0, 'lib')
import numpy as np, wave
from scipy.signal import fftconvolve, lfilter, butter
from audiolib import SR, freq, tt
TOTAL = float(sys.argv[2]) if len(sys.argv) > 2 else 60.0
rng = np.random.default_rng(1221)

def glass(f, length, vel=1.0):
    """Glass harmonica: breathy slow attack, sine core + faint partials, a second glass detuned for a soft shimmer."""
    n = int(length * SR); t = tt(n)
    s = np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 1.0025 * t + 1) + .12 * np.sin(2 * np.pi * 2 * f * t) + .05 * np.sin(2 * np.pi * 3 * f * t)
    att = np.clip(t / .18, 0, 1) ** 1.5
    swell = 1 + .15 * np.sin(np.pi * np.clip(t / length, 0, 1))
    rel = np.clip((length - t) / .5, 0, 1)
    return s * att * swell * rel * vel * .32

def harmonium(freqs, length):
    """Soft reed pad: buzzy-but-filtered sawish reeds with a slow bellows breath."""
    n = int(length * SR); t = tt(n); out = np.zeros(n)
    for f in freqs:
        ph = 2 * np.pi * f * t * (1 + .0015 * np.sin(2 * np.pi * 3.2 * t))
        out += sum(np.sin(k * ph + k * .7) / k for k in range(1, 9))
    out = lfilter(*butter(2, 1100 / (SR / 2), 'low'), out)
    breath = .8 + .2 * np.sin(2 * np.pi * t / length)
    return out / len(freqs) * np.sin(np.pi * np.clip(t / length, 0, 1)) ** .9 * breath

def bass(f, length=2.4):
    n = int(length * SR); t = tt(n)
    return (np.sin(2 * np.pi * f * t) + .15 * np.sin(4 * np.pi * f * t) * np.exp(-t / .3)) * np.minimum(t / .04, 1) * np.exp(-t / 1.5)

def noise_band(seconds, lo, hi):
    n = int(seconds * SR); return lfilter(*butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'), rng.standard_normal(n))

def brush(g=1.0):
    """Very soft brushed rail tap ('clickety')."""
    L = .16; n = int(L * SR); t = tt(n)
    return noise_band(L, 1800, 7000) * np.exp(-t / .03) * np.minimum(t / .004, 1) * g + .25 * np.sin(2 * np.pi * 180 * t) * np.exp(-t / .02) * g

def whistle(length=3.2):
    """Far-away, gentle two-note train whistle hum (a soft minor-third chord), filtered and quiet."""
    n = int(length * SR); t = tt(n); out = np.zeros(n)
    for f in (freq('A4'), freq('C#5')):
        out += np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t) + .1 * np.sin(6 * np.pi * f * t)
    out = out * (1 + .2 * noise_band(length, 300, 2000) * .1)
    env = np.clip(t / .8, 0, 1) * np.clip((length - t) / 1.4, 0, 1)
    return lfilter(*butter(2, 1600 / (SR / 2), 'low'), out) * env

def rumble(seconds):
    n = int(seconds * SR); t = tt(n)
    return noise_band(seconds, 40, 220) * (.75 + .25 * np.sin(2 * np.pi * t * 58 / 60))

def wind(seconds):
    n = int(seconds * SR); t = tt(n)
    return noise_band(seconds, 250, 1000) * (.4 + .6 * np.sin(np.pi * t / seconds) ** 2) * (.6 + .4 * np.sin(2 * np.pi * t / 13))

BEAT = 60 / 58; BAR = 4 * BEAT
# D major: D - Bm - G - A / D - F#m - G - A
PROG = [(['D3', 'A3', 'F#4'], 'D2'), (['B2', 'F#3', 'D4'], 'B1'), (['G2', 'D3', 'B3'], 'G1'), (['A2', 'E3', 'C#4'], 'A1'),
        (['D3', 'A3', 'F#4'], 'D2'), (['F#2', 'C#3', 'A3'], 'F#1'), (['G2', 'D3', 'B3'], 'G1'), (['A2', 'E3', 'C#4'], 'A1')]
MEL = ['A4', 'B4', 'D5', 'E5', 'F#5', 'A5', 'B5']   # D major pentatonic
KEYS = [0, 0, -2, 3, 0, -4, 2, 0]; CYCLE = BAR * len(PROG)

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
        add(bass(freq(root, shift), 2.6), t0, -.05, .30)
        add(harmonium(fr, BAR * 1.1), t0, .1, .10)
        # clickety-clack: two soft taps after beats 2 and 4
        for b in (1, 3):
            add(brush(.9), t0 + (b + .5) * BEAT, -.4, .05); add(brush(.7), t0 + (b + .75) * BEAT, .4, .045)
    if not quiet:
        t1 = BAR * .5; last = 3
        while t1 < CYCLE - 2:
            if rng.random() < .22: t1 += 2 * BEAT; continue
            last = int(np.clip(last + rng.choice([-2, -1, -1, 0, 1, 1, 2]), 0, len(MEL) - 1))
            ln = rng.choice([BEAT, BEAT, 2 * BEAT, 2 * BEAT, 3 * BEAT], p=[.25, .2, .25, .2, .1])
            add(glass(freq(MEL[last], shift), ln + .9, rng.uniform(.8, 1.0)), t1, .1, .30)
            t1 += ln
    else:
        for j in range(4):
            add(glass(freq(MEL[int(rng.integers(1, len(MEL)))], shift), 3.6, .7), j * CYCLE / 4 + rng.uniform(.3, 1.2), rng.uniform(-.3, .3), .26)
    return np.stack([L, R], 1)

irn = int(2.8 * SR); ti = tt(irn)
IR = [rng.standard_normal(irn) * np.exp(-ti / .6) for _ in range(2)]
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
    rb = rumble(sec); chunk[:, 0] += (rb * .030).astype(np.float32); chunk[:, 1] += (np.roll(rb, SR // 7) * .030).astype(np.float32)
    wd = wind(sec); chunk[:, 0] += (wd * .009).astype(np.float32); chunk[:, 1] += (np.roll(wd, SR // 2) * .009).astype(np.float32)
    if k % 2 == 1:   # a far, soft whistle hum about once a minute
        wh = whistle(); i = int(rng.uniform(4, max(5, sec - 6)) * SR); m = min(len(wh), len(chunk) - i)
        if m > 0: chunk[i:i + m, 0] += (wh[:m] * .018).astype(np.float32); chunk[i:i + m, 1] += (wh[:m] * .014).astype(np.float32)
    if written == 0:
        fi = int(3 * SR); chunk[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]
    chunk = chunk[:NT - written]
    if written + len(chunk) >= NT:
        fo = min(int(6 * SR), len(chunk)); chunk[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
    out.writeframes((np.clip(chunk, -1, 1) * 32767).astype('<i2').tobytes())
    written += len(chunk); k += 1
    print(f'part {k}: {written / SR / 60:.1f} min', flush=True)
out.close()
