"""Calm Christmas-evening waltz for "Gingerbread Village": a gentle 3/4 in F major (~64 bpm).
A soft ALTO RECORDER melody (new in the calm series: breathy wooden flute tone – sine core with soft odd partials, a little
'chiff' of breath noise at each note start and a slow, light vibrato), plucked HARP-GUITAR arpeggios (new: Karplus-Strong
strings with extra deep sympathetic bass strings ringing on beat 1), a soft BOWED double bass holding the root (slow swell),
and a tiny sleigh-bell shimmer every other bar; ambient: a quiet fireplace crackle (soft pops over a warm low hush).
Different from the other calm videos (no celesta, glass harmonica, marimba, ukulele, kalimba, ocarina, music box, concertina,
angklung or zither as lead).
Usage: python3 ep/gingerbread_music.py out.wav SECONDS"""
import sys; sys.path.insert(0, 'lib')
import numpy as np, wave
from scipy.signal import fftconvolve, lfilter, butter
from audiolib import SR, freq, tt
TOTAL = float(sys.argv[2]) if len(sys.argv) > 2 else 60.0
rng = np.random.default_rng(1224)

def noise_band(seconds, lo, hi):
    n = int(seconds * SR); return lfilter(*butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'), rng.standard_normal(n))

def recorder(f, length, vel=1.0):
    """Alto recorder: sine core + soft odd partials, breath chiff at the start, light delayed vibrato."""
    n = int(length * SR); t = tt(n)
    vib = 1 + .004 * np.sin(2 * np.pi * 4.8 * t) * np.clip((t - .35) / .5, 0, 1)
    ph = 2 * np.pi * f * np.cumsum(vib) / SR
    s = np.sin(ph) + .12 * np.sin(3 * ph + .3) + .04 * np.sin(5 * ph) + .05 * np.sin(2 * ph)
    breath = noise_band(length, 1500, 6000) * .05 * (.4 + .6 * np.exp(-t / .06))
    att = np.clip(t / .07, 0, 1); rel = np.clip((length - t) / .35, 0, 1)
    return (s + breath) * att * rel * vel * .30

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
def harp(f, length=2.4):
    key = (round(f, 2), length)
    if key not in _cache: _cache[key] = ks(f, length)
    return _cache[key]

def bowed_bass(f, length):
    """Soft bowed double bass: filtered saw-ish tone, slow bow swell, faint rosin noise."""
    n = int(length * SR); t = tt(n)
    ph = 2 * np.pi * f * t * (1 + .002 * np.sin(2 * np.pi * 5 * t))
    s = sum(np.sin(k * ph) / k ** 1.3 for k in range(1, 8))
    s = lfilter(*butter(2, 600 / (SR / 2), 'low'), s) + .02 * noise_band(length, 800, 3000)
    return s * np.sin(np.pi * np.clip(t / length, 0, 1)) ** 1.2

def bells(g=1.0):
    """Tiny sleigh-bell shimmer: a few soft high metallic jingles."""
    L = 1.2; n = int(L * SR); out = np.zeros(n)
    for j in range(5):
        st = int(j * .07 * SR + rng.uniform(0, .02) * SR); m = n - st; t = tt(m)
        f0 = rng.uniform(4200, 6200)
        out[st:] += (np.sin(2 * np.pi * f0 * t) + .6 * np.sin(2 * np.pi * f0 * 1.51 * t)) * np.exp(-t / .12) * .5
    return out * g

def fire(seconds):
    """Quiet fireplace: warm low hush + occasional soft pops."""
    n = int(seconds * SR); t = tt(n)
    hush = noise_band(seconds, 80, 500) * (.7 + .3 * np.sin(2 * np.pi * t / 7))
    pops = np.zeros(n)
    for _ in range(int(seconds * 1.6)):
        i = int(rng.uniform(0, seconds - .05) * SR); L = int(.012 * SR)
        pops[i:i + L] += rng.standard_normal(L) * np.exp(-np.arange(L) / (L / 4)) * rng.uniform(.2, 1)
    pops = lfilter(*butter(2, [600 / (SR / 2), 5000 / (SR / 2)], 'band'), pops)
    return hush * .6 + pops * 1.4

BEAT = 60 / 64; BAR = 3 * BEAT
# F major waltz: F - Dm - Bb - C / F - Am - Bb - C(sus)
PROG = [(['F3', 'A3', 'C4', 'F4'], 'F1'), (['D3', 'F3', 'A3', 'D4'], 'D2'), (['Bb2', 'D3', 'F3', 'Bb3'], 'Bb1'), (['C3', 'E3', 'G3', 'C4'], 'C2'),
        (['F3', 'A3', 'C4', 'F4'], 'F1'), (['A2', 'C3', 'E3', 'A3'], 'A1'), (['Bb2', 'D3', 'F3', 'Bb3'], 'Bb1'), (['C3', 'F3', 'G3', 'C4'], 'C2')]
MEL = ['C5', 'D5', 'F5', 'G5', 'A5', 'C6', 'D6']   # F major pentatonic
KEYS = [0, 0, -2, 2, 0, -5, 0, 3]; CYCLE = BAR * len(PROG)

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
        add(bowed_bass(freq(root, shift) * 2, BAR * 1.05), t0, -.05, .22)
        add(harp(freq(root, shift) * 2, 3.0), t0, -.2, .20)                 # deep sympathetic string on beat 1
        # arpeggio: up on beats 2 and 3 (eighths)
        order = [1, 2, 3, 2, 1, 2]
        for j, o in enumerate(order):
            add(harp(fr[o], 2.2), t0 + BEAT + j * BEAT / 3, .25 - .1 * (j % 2), .13 * (1 if j else 1.1))
        if bi % 2 == 0: add(bells(.5), t0 + rng.uniform(0, .05), rng.uniform(-.5, .5), .012)
    if not quiet:
        t1 = BAR * .0 + BEAT; last = 2
        while t1 < CYCLE - 2:
            if rng.random() < .2: t1 += BAR; continue
            last = int(np.clip(last + rng.choice([-2, -1, -1, 0, 1, 1, 2]), 0, len(MEL) - 1))
            ln = rng.choice([BEAT, 2 * BEAT, 3 * BEAT, 3 * BEAT, 6 * BEAT], p=[.25, .25, .25, .15, .1])
            add(recorder(freq(MEL[last], shift - 12), ln + .25, rng.uniform(.8, 1.0)), t1, .1, .30)
            t1 += ln
    else:
        for j in range(4):
            add(recorder(freq(MEL[int(rng.integers(1, len(MEL)))], shift - 12), 2.6, .7), j * CYCLE / 4 + BEAT, rng.uniform(-.3, .3), .24)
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
    fr_ = fire(sec); chunk[:, 0] += (fr_ * .012).astype(np.float32); chunk[:, 1] += (np.roll(fr_, SR // 3) * .010).astype(np.float32)
    if written == 0:
        fi = int(3 * SR); chunk[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]
    chunk = chunk[:NT - written]
    if written + len(chunk) >= NT:
        fo = min(int(6 * SR), len(chunk)); chunk[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
    out.writeframes((np.clip(chunk, -1, 1) * 32767).astype('<i2').tobytes())
    written += len(chunk); k += 1
    print(f'part {k}: {written / SR / 60:.1f} min', flush=True)
out.close()
