"""Calm Christmas-evening lullaby for "Twinkly Christmas Tree": a slow, rocking 6/8 in G major (~50 dotted-quarter bpm).
A wind-up music-box melody (bright little steel tines, original tune in short sing-song phrases), a warm bowed cello playing long,
singing bass/counter notes (new in the calm series), a very soft string pad that breathes in and out, and a soft sleigh-bell shimmer
every few bars; ambient: a gently crackling fireplace and, now and then, a soft snowy gust of wind outside.
Different from the other calm videos (no celesta, marimba, ukulele, kalimba, hand drum, harp, guitar, flute or choir pad as lead).
Usage: python3 ep/xmastree_music.py out.wav SECONDS"""
import sys; sys.path.insert(0, 'lib')
import numpy as np, wave
from scipy.signal import fftconvolve, lfilter, butter
from audiolib import SR, freq, tt
TOTAL = float(sys.argv[2]) if len(sys.argv) > 2 else 60.0
rng = np.random.default_rng(1207)

def musicbox(f, length=1.6, vel=1.0):
    """Music-box tine: pure tone, a faint octave and a short inharmonic 'ping' at the start, quick-ish decay."""
    n = int(length * SR); t = tt(n)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t / .75) + .18 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t / .3) \
        + .22 * np.sin(2 * np.pi * f * 4.18 * t) * np.exp(-t / .03) + .06 * np.sin(2 * np.pi * f * 6.3 * t) * np.exp(-t / .015)
    return s * np.minimum(t / .0015, 1) * np.clip((length - t) / .15, 0, 1) * vel

def cello(f, length=2.4, vel=1.0):
    """Bowed cello: band-limited sawtooth-ish tone, slow bow attack, gentle delayed vibrato, soft release."""
    n = int(length * SR); t = tt(n)
    vib = 1 + .0045 * np.sin(2 * np.pi * 5.0 * t) * np.clip((t - .35) / .4, 0, 1)
    ph = 2 * np.pi * np.cumsum(f * vib) / SR
    s = sum(np.sin(k * ph) / k ** 1.25 for k in range(1, 9))
    s += lfilter(*butter(2, [f * 2 / (SR / 2), min(.99, f * 8 / (SR / 2))], 'band'), rng.standard_normal(n)) * .05   # bow hair
    s = lfilter(*butter(2, 1600 / (SR / 2)), s)
    env = np.minimum(t / .28, 1) * np.clip((length - t) / .45, 0, 1)
    return s * env * vel

def pad(freqs, length):
    n = int(length * SR); t = tt(n)
    s = sum(np.sin(2 * np.pi * f * d * t + d * 3) for f in freqs for d in (1, 1.003, .997)) / (3 * len(freqs))
    return s * np.sin(np.pi * np.clip(t / length, 0, 1)) ** 1.3

def bass(f, length=2.0):
    n = int(length * SR); t = tt(n)
    return (np.sin(2 * np.pi * f * t) + .25 * np.sin(4 * np.pi * f * t) * np.exp(-t / .3)) * np.minimum(t / .02, 1) * np.exp(-t / 1.2) * np.clip((length - t) / .2, 0, 1)

def sleigh(length=1.4):
    """Soft sleigh-bell shimmer: many tiny high bells with a slow swell and fade."""
    n = int(length * SR); t = tt(n); s = np.zeros(n)
    for _ in range(26):
        i = int(rng.uniform(0, .8) * SR); f0 = rng.uniform(5200, 8200); L = n - i; tl = tt(L)
        s[i:] += np.sin(2 * np.pi * f0 * tl) * np.exp(-tl / .07)
    return s * np.sin(np.pi * t / length) * .5

def crackle(seconds):
    """Fireplace: soft low rumble + scattered tiny wood pops."""
    n = int(seconds * SR)
    rum = lfilter(*butter(2, [60 / (SR / 2), 400 / (SR / 2)], 'band'), rng.standard_normal(n)) * .25
    pops = np.zeros(n)
    for _ in range(int(seconds * 3.5)):
        i = int(rng.integers(0, n - 2000)); L = int(rng.uniform(.002, .012) * SR)
        pops[i:i + L] += rng.standard_normal(L) * np.exp(-np.arange(L) / (L / 4)) * rng.uniform(.3, 1.0)
    pops = lfilter(*butter(2, [900 / (SR / 2), 6000 / (SR / 2)], 'band'), pops)
    return rum + pops * .9

def gust():
    L = rng.uniform(4.0, 6.0); n = int(L * SR); t = tt(n)
    s = lfilter(*butter(2, [250 / (SR / 2), 1400 / (SR / 2)], 'band'), rng.standard_normal(n))
    return s * np.sin(np.pi * t / L) ** 2

DQ = 60 / 50; E = DQ / 3; BAR = 2 * DQ          # 6/8: two dotted quarters per bar
# G major: G - Em - C - D / G - Bm - C(add) - D
PROG = [(['G3', 'B3', 'D4'], 'G2', 'B2'), (['E3', 'G3', 'B3'], 'E2', 'G2'), (['C3', 'E3', 'G3'], 'C2', 'E2'), (['D3', 'F#3', 'A3'], 'D2', 'F#2'),
        (['G3', 'B3', 'D4'], 'G2', 'D3'), (['B2', 'D3', 'F#3'], 'B1', 'D2'), (['C3', 'E3', 'G3'], 'C2', 'G2'), (['D3', 'F#3', 'A3'], 'D2', 'C3')]
MEL = ['D5', 'E5', 'G5', 'A5', 'B5', 'D6', 'E6', 'G6']   # G major pentatonic
KEYS = [0, 0, -2, 3, 0, 2, -3, 0]; CYCLE = BAR * len(PROG) * 2   # 16 bars per section

def section(k):
    shift = KEYS[k % len(KEYS)]; n = int((CYCLE + 8) * SR)
    L = np.zeros(n, np.float32); R = np.zeros(n, np.float32)
    def add(sig, st, pan=0., g=1.):
        i = int(st * SR)
        if i >= n or i < 0: return
        sig = sig[:n - i] * g; L[i:i + len(sig)] += (sig * (1 - pan) * .707).astype(np.float32); R[i:i + len(sig)] += (sig * (1 + pan) * .707).astype(np.float32)
    quiet = k % 4 == 3
    for bi in range(len(PROG) * 2):
        tones, root, cnote = PROG[bi % len(PROG)]; t0 = bi * BAR; fr = [freq(v, shift) for v in tones]
        add(bass(freq(root, shift), BAR * .95), t0, -.05, .22)
        add(pad(fr, BAR * 1.05), t0, 0, .07)
        # cello: one long singing note per bar (chord third or the counter note), resting every 4th bar
        if bi % 4 != 3: add(cello(freq(cnote, shift + 12), BAR * 1.1, .9 if not quiet else .6), t0 + E * .5, -.25, .085)
        # music-box broken chord on the off-eighths (rocking 6/8)
        for e in (1, 2, 4, 5):
            f = fr[[1, 2, 1, 2][[1, 2, 4, 5].index(e)]] * 2
            add(musicbox(f, 1.2, .55), t0 + e * E, .3 if e < 3 else -.1, .08)
        if bi % 4 == 0 and not quiet: add(sleigh(1.6), t0 + DQ, .45, .03)
    # music-box melody in short sing-song phrases with rests
    if not quiet:
        t1 = BAR; last = 3
        while t1 < CYCLE - 2:
            if rng.random() < .25: t1 += DQ; continue
            last = int(np.clip(last + rng.choice([-2, -1, -1, 0, 1, 1, 2]), 0, len(MEL) - 1))
            ln = rng.choice([E, E * 2, DQ, DQ, DQ * 2])
            add(musicbox(freq(MEL[last], shift), max(1.4, ln + 1.0), rng.uniform(.8, 1.0)), t1, .1, .24)
            t1 += ln
    else:
        for j in range(8):
            add(musicbox(freq(MEL[int(rng.integers(2, len(MEL)))], shift), 2.2, .7), j * CYCLE / 8 + rng.uniform(.2, 1.0), rng.uniform(-.3, .3), .2)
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
    cr = crackle(len(chunk) / SR)
    chunk[:, 0] += (cr * .010).astype(np.float32); chunk[:, 1] += (cr * .016).astype(np.float32)
    if rng.random() < .5:
        b = gust(); i = int(rng.integers(0, max(1, len(chunk) - len(b))))
        if i + len(b) <= len(chunk): chunk[i:i + len(b), 0] += (b * .012).astype(np.float32); chunk[i:i + len(b), 1] += (b * .008).astype(np.float32)
    if written == 0:
        fi = int(3 * SR); chunk[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]
    chunk = chunk[:NT - written]
    if written + len(chunk) >= NT:
        fo = min(int(6 * SR), len(chunk)); chunk[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
    out.writeframes((np.clip(chunk, -1, 1) * 32767).astype('<i2').tobytes())
    written += len(chunk); k += 1
    print(f'part {k}: {written / SR / 60:.1f} min', flush=True)
out.close()
