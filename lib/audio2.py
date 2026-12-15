"""Lange themamuziek en extra geluidseffecten voor Toet op avontuur."""
import numpy as np, subprocess, wave, os, tempfile
from audiolib import *

TOET_A = [[('E5',1),('E5',1),('G5',2),('E5',1),('C5',1),('D5',2)], [('D5',1),('D5',1),('B4',1),('D5',1),('G5',3),('-',1)],
          [('C5',1),('E5',1),('A5',2),('G5',1),('E5',1),('C5',2)], [('F5',1),('E5',1),('D5',1),('C5',1),('D5',3),('-',1)],
          [('E5',1),('E5',1),('G5',2),('C6',2),('B5',1),('A5',1)], [('G5',2),('D5',1),('E5',1),('F5',2),('E5',1),('D5',1)],
          [('C5',1),('D5',1),('E5',1),('F5',1),('A5',2),('G5',2)], [('C5',4),('-',2),('G4',1),('B4',1)]]
TOET_ACH = ['C','G','Am','F','C','G','F','C']
TOET_B = [[('A5',2),('G5',1),('F5',1),('A5',2),('C6',2)], [('B5',2),('A5',1),('G5',1),('D5',4)],
          [('G5',1),('E5',1),('G5',1),('E5',1),('B5',2),('G5',2)], [('A5',1),('C6',1),('B5',1),('A5',1),('E5',4)],
          [('F5',1),('G5',1),('A5',1),('F5',1),('C6',3),('-',1)], [('B5',1),('A5',1),('G5',1),('F5',1),('D5',2),('G4',2)],
          [('C5',1),('E5',1),('G5',1),('C6',1),('G5',1),('E5',1),('C5',2)], [('C5',2),('-',6)]]
TOET_BCH = ['F','G','Em','Am','F','G','C','C']
# rustige tussenstukken (alleen begeleiding + glock) zodat het niet eentonig wordt
TOET_C = [None] * 8
TOET_CCH = ['Am','F','C','G','Am','F','G','G']

def toet_long(dur, shift=0, soft=False):
    E, BAR = .25, 2.0
    tr = Track(dur)
    CH = {'C': (['C3','G3'], ['C4','E4','G4']), 'G': (['G2','D3'], ['B3','D4','G4']), 'Am': (['A2','E3'], ['C4','E4','A4']),
          'F': (['F2','C3'], ['C4','F4','A4']), 'Em': (['E3','B3'], ['B3','E4','G4'])}
    nb = int(dur // BAR)
    body = []
    cyc = [(TOET_A, TOET_ACH), (TOET_B, TOET_BCH), (TOET_A, TOET_ACH), (TOET_C, TOET_CCH)]
    i = 0
    while len(body) < nb - 6:
        m, c = cyc[i % 4]; body += list(zip(m, c)); i += 1
    body = body[:nb - 6]
    outro = list(zip([TOET_A[4], TOET_A[5], TOET_A[6], [('C5',1),('E5',1),('G5',1),('C6',5)]], ['C','G','F','C']))
    song = [(None,'C'),(None,'G')] + body + outro
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi * BAR; roots, tri = CH[ch]; fin = bi == last
        for beat in range(4 if not fin else 1):
            tr.add(tri_bass(freq(roots[beat % 2], shift), 2*E*.95 if not fin else BAR), t0 + beat*2*E, 0, .55)
        fr = [freq(n, shift) for n in tri]
        for k in range(4 if not fin else 1):
            tr.add(pluck(fr, .45 if not fin else 1.8), t0 + ((2*k+1)*E if not fin else 0), -.35, .42)
        if not fin and not soft:
            for beat in range(4):
                if beat in (0, 2): tr.add(kick(), t0 + beat*2*E, 0, .75)
                if beat in (1, 3) and bi >= 2: tr.add(clap(), t0 + beat*2*E, .1, .32)
            for k in range(8): tr.add(hat(), t0 + k*E + (.02 if k % 2 else 0), .4, .5 if k % 2 else .3)
        if mel is None and not fin and bi >= 2:
            for k, n in enumerate(tri + [tri[1]]): tr.add(glock(freq(n, shift + 12), .8), t0 + k * .5, .3, .18)
        if mel:
            pos = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); length = ln*E + (1.5 if fin and ln > 2 else .25)
                    tr.add(mallet(f, length, .35 if ln < 3 else .6), t0 + pos*E, .05, .6)
                    tr.add(glock(f, length), t0 + pos*E, .25, .12)
                pos += ln
    return tr.buf

def safari_long(dur, shift=0):
    E, BAR = .25, 2.0
    tr = Track(dur)
    CH = {'C': ('C3', ['C4','E4','G4']), 'F': ('F2', ['C4','F4','A4']), 'G': ('G2', ['B3','D4','G4']), 'Am': ('A2', ['A3','C4','E4'])}
    A = [([('G5',1),('A5',1),('G5',1),('E5',1),('D5',2),('C5',2)], 'C'), ([('C5',1),('D5',1),('E5',2),('G5',1),('A5',1),('G5',2)], 'F'),
         ([('A5',1),('G5',1),('E5',1),('D5',1),('E5',2),('D5',2)], 'G'), ([('C5',3),('-',1),('E5',1),('D5',1),('C5',2)], 'C'),
         ([('E5',1),('G5',1),('A5',2),('C6',2),('A5',2)], 'Am'), ([('G5',1),('A5',1),('G5',1),('E5',1),('C5',2),('D5',2)], 'F'),
         ([('E5',1),('D5',1),('E5',1),('G5',1),('D5',4)], 'G'), ([('C5',2),('-',6)], 'C')]
    Cc = [(None, c) for c in ['Am', 'F', 'C', 'G', 'Am', 'F', 'G', 'G']]
    nb = int(dur // BAR); body = []; i = 0
    while len(body) < nb - 6: body += (A if i % 3 != 2 else Cc); i += 1
    song = [(None, 'C'), (None, 'G')] + body[:nb - 6] + [A[4], A[5], A[6], ([('C5',1),('E5',1),('G5',1),('C6',5)], 'C')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi * BAR; root, tri = CH[ch]; fin = bi == last
        for beat in range(4 if not fin else 1):
            tr.add(sine_bass(freq(root, shift) * (1.5 if beat == 2 else 1), .45 if not fin else 2), t0 + beat*.5, 0, .7)
        for k in range(8 if not fin else 1):
            if k in (1, 3, 4, 6) or fin: tr.add(kalimba([freq(n, shift) for n in tri], .6 if not fin else 2), t0 + k*E, -.4, .35)
        if not fin:
            for k, kind in enumerate(['L', '', 'S', 'S', 'L', 'L', 'S', '']):
                if kind == 'L': tr.add(djembe_low(), t0 + k*E, -.1, .8)
                if kind == 'S' and bi >= 2: tr.add(djembe_slap(), t0 + k*E, .2, .4)
            for k in range(16): tr.add(shaker(), t0 + k*E/2, .5, .5 if k % 2 else .3)
        else:
            tr.add(djembe_low(), t0, 0, .8)
        if mel:
            pos = 0
            for note, ln in mel:
                if note != '-': tr.add(marimba(freq(note, shift), ln*E + (1.6 if fin and ln > 2 else .3)), t0 + pos*E, .1, .6)
                pos += ln
    return tr.buf

# 3/4 "shape hunt" waltz in G: ukulele strums, bouncy bass, whistle-like lead (episode en01)
SH_A = [[('D5',2),('G5',2),('B5',2)], [('A5',3),('G5',1),('E5',2)], [('D5',2),('E5',2),('G5',2)], [('A5',6)],
        [('B5',2),('A5',2),('G5',2)], [('E5',2),('G5',2),('A5',2)], [('F#5',2),('E5',2),('D5',2)], [('G5',4),('-',2)]]
SH_ACH = ['G','C','G','D','Em','C','D','G']
SH_B = [[('E5',1),('F#5',1),('G5',2),('E5',2)], [('C5',2),('E5',2),('G5',2)], [('B4',1),('C5',1),('D5',2),('G5',2)], [('B5',4),('A5',2)],
        [('C6',2),('B5',2),('A5',2)], [('G5',2),('E5',2),('C5',2)], [('D5',2),('A5',2),('F#5',2)], [('G5',6)]]
SH_BCH = ['Em','C','G','G','Am','C','D','G']

def whistle(f, length):
    n = int(length*SR); t = tt(n); a = np.minimum(t/.03, 1); r = np.ones(n); cut = max(1, int(n*.75)); r[cut:] = np.linspace(1, 0, n-cut)
    vib = np.sin(2*np.pi*5.2*t) * .004 * np.minimum(t/.25, 1)
    ph = 2*np.pi*f*np.cumsum(1 + vib)/SR
    return (np.sin(ph) + .08*np.sin(2*ph)) * a * r * .8

def shapes_long(dur, shift=0):
    BEAT = .6; BAR = 3*BEAT; E = BEAT/2
    tr = Track(dur)
    CH = {'G': ('G2', ['G3','B3','D4','G4']), 'C': ('C3', ['C4','E4','G4','C5']), 'D': ('D3', ['A3','D4','F#4','A4']),
          'Em': ('E3', ['B3','E4','G4','B4']), 'Am': ('A2', ['A3','C4','E4','A4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(SH_A, SH_ACH), (SH_B, SH_BCH), (SH_A, SH_ACH), (None, ['C','G','Am','D','C','G','D','G'])]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'G'),(None,'D')] + body[:nb - 4] + [(SH_A[6], 'D'), ([('G5',6)], 'G')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ch4 = CH[ch]; fin = bi == last; fr = [freq(n, shift) for n in ch4]
        tr.add(tri_bass(freq(root, shift), BEAT*.9 if not fin else BAR), t0, 0, .6)
        if not fin:
            tr.add(tri_bass(freq(root, shift)*1.5, BEAT*.8), t0 + 2*BEAT, 0, .4)
            for b in (1, 2):
                tr.add(pluck(fr, .35), t0 + b*BEAT, -.3, .38); tr.add(pluck(fr[1:], .25), t0 + b*BEAT + E, -.3, .22)
                tr.add(shaker(), t0 + b*BEAT, .45, .45); tr.add(shaker(), t0 + b*BEAT + E, .45, .25)
            if bi >= 2: tr.add(djembe_low(), t0, -.1, .45)
        else: tr.add(pluck(fr, 2.0), t0, -.3, .45)
        if mel is None and not fin and bi >= 2:
            for k, n in enumerate([ch4[1], ch4[2], ch4[3]]): tr.add(kalimba([freq(n, shift + 12)], .9), t0 + k*BEAT, .3, .22)
        if mel:
            pos = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E + (1.4 if fin else .1)
                    tr.add(whistle(f, L), t0 + pos*E, .1, .32); tr.add(marimba(f, L), t0 + pos*E, .15, .3)
                pos += ln
    return tr.buf

def lullaby(dur):
    tmp = os.path.join(tempfile.gettempdir(), f'lull_{int(dur)}.wav')
    subprocess.run(['python3', os.path.join(os.path.dirname(__file__), '..', 'ep', 'bw_long_music.py'), tmp, str(dur)], check=True, capture_output=True, cwd=os.path.join(os.path.dirname(__file__), '..'))
    with wave.open(tmp) as w: a = np.frombuffer(w.readframes(w.getnframes()), '<i2').reshape(-1, 2).astype(np.float64) / 32767
    return a

# ---------- extra effecten ----------
def slide_down(length=1.0):
    n = int(length*SR); t = tt(n); f = fcurve([(0, 900), (length, 260)], n)
    return (osc(f, 'sine') * (.8 + .2*np.sin(2*np.pi*10*t)) + .3*osc(f*1.5, 'sine')) * np.minimum(t/.05, 1) * np.clip((length - t)/.2, 0, 1) * .55
def quack():
    out = np.zeros(int(.7*SR))
    for d in (0, .3):
        n = int(.2*SR); t = tt(n); s = band(osc(fcurve([(0, 520), (.2, 380)], n), 'saw'), 600, 2500) * np.minimum(t/.01, 1) * np.exp(-t/.09)
        i = int(d*SR); out[i:i+n] += s
    return out * .8
def peep():
    out = np.zeros(int(.6*SR))
    for d in (0, .25):
        n = int(.14*SR); t = tt(n); s = osc(fcurve([(0, 2600), (.14, 3200)], n), 'sine') * np.minimum(t/.01, 1) * np.exp(-t/.06)
        i = int(d*SR); out[i:i+n] += s
    return out * .6
def baa():
    n = int(.9*SR); t = tt(n); f = fcurve([(0, 330), (.9, 300)], n) * (1 + .03*np.sin(2*np.pi*7*t))
    s = band(osc(f, 'saw'), 300, 2500) * (.6 + .4*np.abs(np.sin(2*np.pi*7*t)))
    return s * np.minimum(t/.05, 1) * np.clip((.9 - t)/.3, 0, 1)
def swish(length=.45):
    n = int(length*SR); t = tt(n); nz = rng.standard_normal(n)
    s = band(nz, 1500, 7000) * np.sin(np.pi * t / length)
    return s * .5
def rain(length):
    n = int(length*SR); t = tt(n)
    s = band(rng.standard_normal(n), 2000, 9000) * .25 + band(rng.standard_normal(n), 300, 1200) * .15
    drops = np.zeros(n)
    for k in range(int(length * 25)):
        i = int(rng.random() * (n - 2000)); drops[i:i+400] += np.sin(2*np.pi*(1800 + rng.random()*1500)*tt(400)) * np.exp(-tt(400)/.004) * .3
    return (s + drops) * np.minimum(t/1.5, 1) * np.clip((length - t)/1.5, 0, 1)
def psss(length=1.4):
    n = int(length*SR); t = tt(n)
    return band(rng.standard_normal(n), 3000, 10000) * np.exp(-t/.6) * np.minimum(t/.02, 1) * .8
def clank():
    n = int(.5*SR); t = tt(n)
    return sum(np.sin(2*np.pi*f*t) * np.exp(-t/d) for f, d in ((820, .2), (1370, .12), (2290, .07))) * .5
def yawn():
    n = int(1.6*SR); t = tt(n); f = fcurve([(0, 330), (.5, 420), (1.6, 200)], n)
    s = band(osc(f, 'saw'), 200, 1500)
    return s * np.minimum(t/.2, 1) * np.clip((1.6 - t)/.6, 0, 1) * .5
def puf():
    out = np.zeros(int(1.2*SR))
    for d in (0, .3, .6):
        n = int(.18*SR); t = tt(n); s = band(rng.standard_normal(n), 80, 600) * np.exp(-t/.05) + np.sin(2*np.pi*60*t) * np.exp(-t/.06)
        i = int(d*SR); out[i:i+n] += s
    return out
def brushes(length):
    n = int(length*SR); t = tt(n)
    return band(rng.standard_normal(n), 400, 3000) * (.6 + .4*np.sin(2*np.pi*3*t)) * np.minimum(t/.5, 1) * np.clip((length - t)/.5, 0, 1) * .5
def spray(length):
    n = int(length*SR); t = tt(n)
    return band(rng.standard_normal(n), 2500, 12000) * np.minimum(t/.3, 1) * np.clip((length - t)/.3, 0, 1) * .5
def cheer():
    out = np.zeros(int(2.0*SR))
    for k in range(4):
        s = laugh(); j = int(k * .18 * SR); out[j:j+len(s)] += s * (.6 + .1*k)
    n = len(out); t = tt(n)
    out += band(rng.standard_normal(n), 500, 4000) * np.exp(-t/.7) * .3
    return out
def twinkle(note='E6'):
    return chime(note) * .6
def bump():
    n = int(.3*SR); t = tt(n)
    return np.sin(2*np.pi*np.cumsum(90 + 40*np.exp(-t/.03))/SR) * np.exp(-t/.08) + band(rng.standard_normal(n), 200, 1500) * np.exp(-t/.03) * .4

NAMED = {
    'honk': honk, 'moo': moo, 'pop': pop, 'splash': splash, 'whoosh': whoosh_up, 'arp': arpeggio, 'sad': sad, 'tada': tada,
    'tick': tick, 'boing': boing, 'rustle': rustle, 'squeak': squeak, 'roar': roar, 'trumpet': trumpet, 'snort': snort,
    'bellow': bellow, 'laugh': laugh, 'chime': chime, 'slide': slide_down, 'quack': quack, 'peep': peep, 'baa': baa,
    'swish': swish, 'rain': rain, 'psss': psss, 'clank': clank, 'yawn': yawn, 'puf': puf, 'brushes': brushes,
    'spray': spray, 'cheer': cheer, 'twinkle': twinkle, 'bump': bump,
}
def make(name):
    parts = name.split(':'); fn = NAMED[parts[0]]
    args = []
    for a in parts[1:]:
        try: args.append(float(a))
        except ValueError: args.append(a)
    return fn(*args)

# ---------- "kind friends" (episode en02): gentle swing in F, pan flute lead, vibes, walking bass, brushes ----------
KF_A = [[('C5',2),('F5',2),('A5',3),('G5',1)], [('F5',2),('D5',2),('A4',4)], [('D5',2),('F5',2),('A#5',3),('A5',1)], [('G5',6),('-',2)],
        [('A5',2),('C6',2),('A5',2),('F5',2)], [('G5',3),('A#5',1),('A5',2),('G5',2)], [('E5',2),('G5',2),('C6',2),('A#5',2)], [('A5',6),('-',2)]]
KF_ACH = ['F','Dm','A#','C','F','Gm','C','F']
KF_B = [[('D6',3),('C6',1),('A#5',2),('A5',2)], [('C6',4),('A5',2),('F5',2)], [('A#5',3),('A5',1),('G5',2),('D5',2)], [('F5',4),('A5',4)],
        [('F5',2),('G5',2),('A5',2),('A#5',2)], [('C6',3),('A5',1),('E5',4)], [('G5',2),('A5',2),('A#5',2),('E5',2)], [('F5',6),('-',2)]]
KF_BCH = ['A#','F','Gm','Dm','A#','Am','C','F']

def panflute(f, length):
    n = int(length*SR); t = tt(n); a = np.minimum(t/.06, 1); r = np.ones(n); cut = max(1, int(n*.7)); r[cut:] = np.linspace(1, 0, n-cut)
    vib = np.sin(2*np.pi*4.8*t) * .005 * np.minimum(t/.3, 1)
    ph = 2*np.pi*f*np.cumsum(1 + vib)/SR
    breath = band(rng.standard_normal(n), f*.8, f*3.5) * .12 * np.exp(-t/.12)
    return (np.sin(ph) + .12*np.sin(2*ph) + .05*np.sin(3*ph) + breath) * a * r * .8

def vibes(freqs, length):
    n = int(length*SR); t = tt(n); e = envexp(n, .004, .9) * (1 + .25*np.sin(2*np.pi*5*t))
    return sum(np.sin(2*np.pi*f*t) + .2*np.sin(2*np.pi*4*f*t)*np.exp(-t/.06) for f in freqs) * e / len(freqs)

def brush_hit():
    n = int(.25*SR); t = tt(n)
    return band(rng.standard_normal(n), 900, 6000) * np.minimum(t/.008, 1) * np.exp(-t/.07) * .5

def kind_long(dur, shift=0):
    BEAT = .625; BAR = 4*BEAT; SW = BEAT*.62
    tr = Track(dur)
    CH = {'F': ('F2', ['A3','C4','F4']), 'Dm': ('D3', ['A3','D4','F4']), 'A#': ('A#2', ['A#3','D4','F4']), 'C': ('C3', ['G3','C4','E4']),
          'Gm': ('G2', ['G3','A#3','D4']), 'Am': ('A2', ['A3','C4','E4'])}
    pos_t = lambda p: (p // 2) * BEAT + (p % 2) * SW
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(KF_A, KF_ACH), (KF_B, KF_BCH), (KF_A, KF_ACH), (None, ['Dm','A#','F','C','Dm','Gm','C','C'])]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'F'),(None,'C')] + body[:nb - 4] + [(KF_A[6], 'C'), ([('F5',8)], 'F')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(n, shift) for n in tri]; rf = freq(root, shift)
        if not fin:
            for b, m in enumerate([1, 1.5, 2, 1.5]): tr.add(sine_bass(rf*m, BEAT*.85), t0 + b*BEAT, 0, .6)
            tr.add(vibes(fr, BAR*.95), t0, -.35, .38)
            for b in (1, 3): tr.add(pluck(fr, .22), t0 + b*BEAT + SW, -.2, .2)
            if bi >= 2:
                for b in (1, 3): tr.add(brush_hit(), t0 + b*BEAT, .3, .5)
                for b in range(4): tr.add(shaker(), t0 + b*BEAT, .45, .3); tr.add(shaker(), t0 + b*BEAT + SW, .45, .2)
                tr.add(djembe_low(), t0, -.1, .35)
        else:
            tr.add(sine_bass(rf, BAR), t0, 0, .6); tr.add(vibes(fr, BAR*1.2), t0, -.35, .45)
        if mel is None and not fin and bi >= 2:
            for k, n in enumerate(tri + [tri[1]]): tr.add(glock(freq(n, shift + 12), .9), t0 + k*BEAT, .3, .14)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*BEAT/2 + (1.4 if fin else .12)
                    tr.add(panflute(f, L), t0 + pos_t(p), .1, .42); tr.add(mallet(f*2, min(L, .6), .3), t0 + pos_t(p), .25, .07)
                p += ln
    return tr.buf

# ---------- "opposites" (episode en03): bouncy oom-pah march in D, clarinet-like lead, reed-organ chords, tuba bass, xylophone, woodblock ----------
OP_A = [[('A4',1),('D5',1),('F#5',1),('A5',1),('F#5',2),('D5',2)], [('E5',1),('F#5',1),('G5',2),('E5',4)], [('C#5',1),('E5',1),('A5',2),('G5',1),('F#5',1),('E5',2)], [('F#5',2),('E5',2),('D5',4)],
        [('B4',1),('D5',1),('G5',2),('B5',2),('G5',2)], [('A5',2),('F#5',1),('D5',1),('A5',4)], [('G5',1),('F#5',1),('E5',1),('D5',1),('C#5',2),('E5',2)], [('D5',6),('-',2)]]
OP_ACH = ['D','A','A','D','G','D','A','D']
OP_B = [[('F#5',2),('-',2),('D5',2),('-',2)], [('G5',2),('-',2),('E5',2),('-',2)], [('A5',1),('B5',1),('A5',1),('G5',1),('F#5',4)], [('E5',2),('F#5',2),('A4',4)],
        [('D6',2),('B5',2),('G5',2),('B5',2)], [('A5',2),('F#5',2),('D5',4)], [('E5',2),('G5',2),('C#5',2),('E5',2)], [('D5',4),('A4',2),('D5',2)]]
OP_BCH = ['D','Em','A','A','G','D','A','D']

def clarinet(f, length):
    n = int(length*SR); t = tt(n); a = np.minimum(t/.03, 1); r = np.ones(n); cut = max(1, int(n*.8)); r[cut:] = np.linspace(1, 0, n-cut)
    vib = np.sin(2*np.pi*5.5*t) * .004 * np.minimum(t/.3, 1)
    ph = 2*np.pi*f*np.cumsum(1 + vib)/SR
    return (np.sin(ph) + .45*np.sin(3*ph) + .2*np.sin(5*ph) + .08*np.sin(7*ph)) * a * r * .5

def reed(freqs, length):
    n = int(length*SR); t = tt(n); a = np.minimum(t/.02, 1) * np.exp(-t/.5)
    return sum(np.sin(2*np.pi*f*t) + .35*np.sin(4*np.pi*f*t) + .15*np.sin(6*np.pi*f*t) for f in freqs) * a / len(freqs) * .7

def tuba(f, length):
    n = int(length*SR); t = tt(n); a = np.minimum(t/.015, 1) * np.exp(-t/.35)
    return (np.sin(2*np.pi*f*t) + .3*np.sin(4*np.pi*f*t)) * a

def woodblock(pitch=1.0):
    n = int(.12*SR); t = tt(n)
    return (np.sin(2*np.pi*900*pitch*t) + .5*np.sin(2*np.pi*1650*pitch*t)) * np.exp(-t/.025) * .6

def xylo(f, length):
    n = int(min(length, .5)*SR); t = tt(n)
    return (np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*3.9*f*t)*np.exp(-t/.03)) * np.exp(-t/.12)

def opp_long(dur, shift=0):
    BEAT = .5; BAR = 4*BEAT; E = BEAT/2
    tr = Track(dur)
    CH = {'D': ('D2', 'A2', ['F#3','A3','D4']), 'A': ('A2', 'E2', ['E3','A3','C#4']), 'G': ('G2', 'D2', ['G3','B3','D4']),
          'Em': ('E2', 'B2', ['E3','G3','B3'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(OP_A, OP_ACH), (OP_B, OP_BCH), (OP_A, OP_ACH), (None, ['G','D','Em','A','G','D','A','A'])]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'D'),(None,'A')] + body[:nb - 4] + [(OP_A[6], 'A'), ([('D5',8)], 'D')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; r1, r2, tri = CH[ch]; fin = bi == last; fr = [freq(n, shift) for n in tri]
        if not fin:
            for b in range(4):
                tr.add(tuba(freq(r1 if b % 2 == 0 else r2, shift), BEAT*.8), t0 + b*BEAT, 0, .55)   # oom
                tr.add(reed(fr, BEAT*.45), t0 + b*BEAT + E, -.3, .3)                                 # pah
            if bi >= 2:
                for b in range(4): tr.add(woodblock(1.0 if b % 2 else 1.25), t0 + b*BEAT + (E if b == 3 else 0), .4, .35)
                tr.add(kick(), t0, 0, .5); tr.add(kick(), t0 + 2*BEAT, 0, .4)
        else:
            tr.add(tuba(freq(r1, shift), BAR), t0, 0, .6); tr.add(reed(fr, BAR), t0, -.3, .4)
        if mel is None and not fin and bi >= 2:
            for k, n in enumerate([tri[0], tri[1], tri[2], tri[1]]): tr.add(xylo(freq(n, shift + 12), .5), t0 + k*BEAT, .3, .3)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E + (1.4 if fin else .05)
                    tr.add(clarinet(f, L), t0 + p*E, .1, .38); tr.add(xylo(f*2, L), t0 + p*E, .2, .12)
                p += ln
    return tr.buf

# ---------- "weather" (episode en04): sunny calypso in G, steel-pan lead, marimba off-beats, ukulele strum, bass, congas + shaker ----------
WE_A = [[('B4',1),('D5',1),('G5',2),('B5',1),('A5',1),('G5',2)], [('E5',1),('G5',1),('C6',2),('B5',1),('A5',3)], [('A4',1),('D5',1),('F#5',2),('A5',1),('G5',1),('F#5',2)], [('G5',3),('D5',1),('B4',4)],
        [('B4',1),('D5',1),('G5',2),('B5',2),('D6',2)], [('C6',1),('B5',1),('A5',1),('G5',1),('E5',4)], [('D5',1),('E5',1),('F#5',1),('A5',1),('G5',1),('F#5',1),('E5',1),('F#5',1)], [('G5',6),('-',2)]]
WE_ACH = ['G','C','D','G','G','Em','D','G']
WE_B = [[('E5',2),('G5',1),('E5',1),('C6',2),('B5',2)], [('A5',2),('G5',1),('E5',1),('D5',4)], [('C5',1),('E5',1),('G5',1),('A5',1),('B5',2),('A5',2)], [('G5',2),('E5',2),('D5',4)],
        [('E5',1),('E5',1),('G5',2),('C6',1),('C6',1),('B5',2)], [('A5',1),('B5',1),('A5',1),('G5',1),('D5',4)], [('C5',1),('D5',1),('E5',1),('F#5',1),('A5',2),('F#5',2)], [('G5',4),('D5',2),('G5',2)]]
WE_BCH = ['C','G','Am','D','C','G','D','G']

def steelpan(f, length):
    n = int(min(length, 1.6)*SR); t = tt(n)
    e = np.minimum(t/.004, 1) * np.exp(-t/.45)
    return (np.sin(2*np.pi*f*t) + .5*np.sin(2*np.pi*2*f*t)*np.exp(-t/.25) + .25*np.sin(2*np.pi*3.01*f*t)*np.exp(-t/.12)
            + .15*np.sin(2*np.pi*1.5*f*t)*np.exp(-t/.08)) * e * .55

def uke(freqs, length=.3, down=True):
    n = int(length*SR); out = np.zeros(n); fs = freqs if down else freqs[::-1]
    for i, f in enumerate(fs):
        o = int(i*.012*SR); m = n - o; t = tt(m)
        out[o:] += (np.sin(2*np.pi*f*t) + .4*np.sin(4*np.pi*f*t) + .2*np.sin(6*np.pi*f*t)) * np.exp(-t/.14)
    return out / len(freqs) * .6

def conga(high=False):
    n = int(.25*SR); t = tt(n); f0 = 330 if high else 220
    return np.sin(2*np.pi*np.cumsum(f0 + 60*np.exp(-t/.02))/SR) * np.exp(-t/(.09 if high else .13)) * .8

def weather_long(dur, shift=0):
    BEAT = .5; BAR = 4*BEAT; E = BEAT/2
    tr = Track(dur)
    CH = {'G': ('G2', ['G3','B3','D4']), 'C': ('C3', ['G3','C4','E4']), 'D': ('D3', ['F#3','A3','D4']),
          'Em': ('E2', ['G3','B3','E4']), 'Am': ('A2', ['A3','C4','E4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(WE_A, WE_ACH), (WE_B, WE_BCH), (WE_A, WE_ACH), (None, ['C','D','G','Em','C','D','G','G'])]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'G'),(None,'D')] + body[:nb - 4] + [(WE_A[6], 'D'), ([('G5',8)], 'G')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(n, shift) for n in tri]; rf = freq(root, shift)
        if not fin:
            # calypso bass: 1, (and of 2), 3
            for p, m in [(0, 1), (3, 1), (4, 1.5), (6, 2)]: tr.add(sine_bass(rf*m, E*1.6), t0 + p*E, 0, .55)
            for p, dn in [(0, 1), (2, 1), (3, 0), (5, 0), (6, 1)]: tr.add(uke(fr, .3, bool(dn)), t0 + p*E, -.3, .28)
            for p in (1, 3, 5, 7): tr.add(marimba(fr[2]*2 if p % 4 == 1 else fr[1]*2, .25), t0 + p*E, .35, .12)
            if bi >= 2:
                for p, hi in [(0, 0), (3, 1), (4, 1), (6, 0), (7, 1)]: tr.add(conga(bool(hi)), t0 + p*E, .2 if hi else -.15, .4)
                for p in range(8): tr.add(shaker(), t0 + p*E, .45, .22 if p % 2 else .32)
        else:
            tr.add(sine_bass(rf, BAR), t0, 0, .6); tr.add(uke(fr, BAR), t0, -.3, .4)
        if mel is None and not fin and bi >= 2:
            for k, n in enumerate([tri[2], tri[1], tri[2], tri[0]]): tr.add(steelpan(freq(n, shift + 12), .6), t0 + k*BEAT + (E if k % 2 else 0), .2, .22)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E + (1.4 if fin else .1)
                    tr.add(steelpan(f, L), t0 + p*E, .1, .45)
                    if ln >= 2 and not fin: tr.add(steelpan(f, .3), t0 + p*E + E, .1, .18)   # pan "roll" echo
                p += ln
    return tr.buf

# ---------- "homes" (episode en05): bouncy country/bluegrass in D, fiddle lead, banjo rolls, boom-chick bass + guitar, brush snare ----------
HM_A = [[('F#5',2),('A5',2),('B5',1),('A5',1),('F#5',2)], [('G5',2),('B5',2),('D6',2),('B5',2)], [('A5',1),('B5',1),('A5',1),('F#5',1),('E5',2),('F#5',2)], [('D5',6),('-',2)],
        [('F#5',2),('A5',2),('D6',2),('C#6',1),('B5',1)], [('B5',2),('G5',2),('E5',2),('G5',2)], [('F#5',1),('G5',1),('A5',2),('E5',2),('C#5',2)], [('D5',6),('-',2)]]
HM_ACH = ['D','G','A','D','D','G','A','D']
HM_B = [[('G5',3),('A5',1),('B5',2),('G5',2)], [('F#5',3),('G5',1),('A5',2),('F#5',2)], [('E5',2),('F#5',2),('G5',2),('B5',2)], [('A5',6),('-',2)],
        [('G5',2),('B5',2),('D6',2),('B5',2)], [('A5',2),('F#5',2),('D5',2),('F#5',2)], [('E5',2),('A5',2),('G5',1),('F#5',1),('E5',2)], [('D5',6),('-',2)]]
HM_BCH = ['G','D','Em','A','G','D','A','D']

def fiddle(f, length):
    n = int(length*SR); t = tt(n); a = np.minimum(t/.05, 1); r = np.ones(n); cut = max(1, int(n*.75)); r[cut:] = np.linspace(1, 0, n-cut)
    vib = np.sin(2*np.pi*5.6*t) * .006 * np.minimum(t/.25, 1)
    ph = 2*np.pi*f*np.cumsum(1 + vib)/SR
    s = sum(np.sin(k*ph) * (1/k) * (1 if k < 4 else .6) for k in range(1, 9))
    bow = band(rng.standard_normal(n), 2000, 7000) * .05 * (1 + np.exp(-t/.05))
    return (s * .32 + bow) * a * r

def banjo(f, length=.3):
    n = int(length*SR); t = tt(n)
    return sum(np.sin(2*np.pi*k*f*t) * np.exp(-t*(7 + k*5)) / k for k in range(1, 7)) * np.minimum(t/.001, 1) * .7

def buzz(length=2.0):
    n = int(length*SR); t = tt(n); f = 210 + 25*np.sin(2*np.pi*3*t) + 15*np.sin(2*np.pi*7.3*t)
    s = band(osc(f, 'saw'), 150, 2500) * (.7 + .3*np.sin(2*np.pi*31*t))
    return s * np.minimum(t/.15, 1) * np.clip((length - t)/.3, 0, 1) * .5
def tweet():
    out = np.zeros(int(.9*SR))
    for d, f0, f1 in ((0, 2400, 3400), (.18, 2600, 3600), (.42, 3200, 2200)):
        n = int(.13*SR); t = tt(n); s = osc(fcurve([(0, f0), (.13, f1)], n), 'sine') * np.sin(np.pi*t/.13) * (1 + .3*np.sin(2*np.pi*60*t))
        i = int(d*SR); out[i:i+n] += s
    return out * .55
def blub():
    out = np.zeros(int(.8*SR))
    for d, f0 in ((0, 300), (.16, 420), (.34, 360)):
        n = int(.12*SR); t = tt(n); s = osc(fcurve([(0, f0), (.12, f0*2.2)], n), 'sine') * np.exp(-t/.04)
        i = int(d*SR); out[i:i+n] += s
    return out * .7
NAMED.update({'buzz': buzz, 'tweet': tweet, 'blub': blub})

def homes_long(dur, shift=0):
    BEAT = .45; BAR = 4*BEAT; E = BEAT/2
    tr = Track(dur)
    CH = {'D': ('D3', ['F#3','A3','D4']), 'G': ('G2', ['G3','B3','D4']), 'A': ('A2', ['E3','A3','C#4']), 'Em': ('E3', ['E3','G3','B3'])}
    FIFTH = {'D': 'A2', 'G': 'D3', 'A': 'E3', 'Em': 'B2'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(HM_A, HM_ACH), (HM_B, HM_BCH), (HM_A, HM_ACH), (None, ['G','D','A','D','G','D','A','A'])]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'D'),(None,'A')] + body[:nb - 4] + [(HM_A[6], 'A'), ([('D5',8)], 'D')]
    last = len(song) - 1
    ROLL = [2, 1, 0, 2, 1, 0, 2, 1]     # forward roll over the chord tones (banjo, one octave up)
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(n, shift) for n in tri]; rf = freq(root, shift); ff = freq(FIFTH[ch], shift)
        if not fin:
            for b, f in enumerate([rf, None, ff, None]):
                if f: tr.add(sine_bass(f, BEAT*.9), t0 + b*BEAT, 0, .6)
            for b in (1, 3): tr.add(pluck(fr, .16), t0 + b*BEAT, -.3, .26)
            for p in range(8): tr.add(banjo(fr[ROLL[p]]*2, .3), t0 + p*E, .35, .16 if p % 2 else .22)
            if bi >= 2:
                for b in (1, 3): tr.add(brush_hit(), t0 + b*BEAT, .15, .55)
                for p in range(8): tr.add(shaker(), t0 + p*E, -.4, .14 if p % 2 else .2)
        else:
            tr.add(sine_bass(rf, BAR), t0, 0, .6); tr.add(pluck(fr, BAR), t0, -.3, .35); tr.add(banjo(fr[2]*2, BAR), t0, .35, .25)
        if mel is None and not fin and bi >= 2:
            for k, n in enumerate([tri[0], tri[1], tri[2], tri[1]]): tr.add(fiddle(freq(n, shift + 12), BEAT*.95), t0 + k*BEAT, .1, .22)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E + (1.4 if fin else .04)
                    tr.add(fiddle(f, L), t0 + p*E, .1, .5)
                p += ln
    return tr.buf

# ---------- "music" (episode en06): laid-back one-drop reggae in A, melodica lead, organ skank, round bass, rimshot ----------
MU_A = [[('C#5',2),('E5',2),('A5',3),('G#5',1)], [('F#5',2),('A5',2),('F#5',2),('D5',2)], [('E5',1),('F#5',1),('G#5',2),('B5',2),('G#5',2)], [('A5',6),('-',2)],
        [('C#6',2),('B5',1),('A5',1),('F#5',2),('A5',2)], [('A5',2),('F#5',1),('E5',1),('D5',4)], [('E5',2),('G#5',2),('B5',1),('A5',1),('G#5',2)], [('A5',6),('-',2)]]
MU_ACH = ['A','D','E','A','F#m','D','E','A']
MU_B = [[('F#5',3),('E5',1),('D5',2),('F#5',2)], [('E5',3),('C#5',1),('A4',4)], [('D5',2),('F#5',2),('B5',2),('A5',2)], [('G#5',6),('-',2)],
        [('A5',2),('F#5',2),('D6',3),('C#6',1)], [('C#6',2),('A5',2),('E5',4)], [('B4',1),('C#5',1),('E5',2),('G#5',2),('B5',2)], [('A5',6),('-',2)]]
MU_BCH = ['D','A','Bm','E','D','A','E','A']

def melodica(f, length):
    n = int(length*SR); t = tt(n); a = np.minimum(t/.04, 1); r = np.ones(n); cut = max(1, int(n*.8)); r[cut:] = np.linspace(1, 0, n-cut)
    vib = np.sin(2*np.pi*5.2*t) * .003 * np.minimum(t/.4, 1)
    ph = 2*np.pi*f*np.cumsum(1 + vib)/SR
    s = sum(np.sin(k*ph) * (1/k) for k in (1, 3, 5, 7)) + .35*np.sin(2*ph)
    return (s * .42 + band(rng.standard_normal(n), f, f*4) * .03) * a * r

def organ(freqs, length=.22):
    n = int(length*SR); t = tt(n); e = np.minimum(t/.004, 1) * np.exp(-t/.09)
    return sum(np.sin(2*np.pi*f*t) + .5*np.sin(4*np.pi*f*t) + .25*np.sin(6*np.pi*f*t) for f in freqs) * e / len(freqs) * .7

def rimshot():
    n = int(.12*SR); t = tt(n)
    return (np.sin(2*np.pi*1700*t) * .5 + band(rng.standard_normal(n), 2000, 8000)) * np.exp(-t/.02) * .55

def drum_boom(pitch=1.0):
    n = int(.6*SR); t = tt(n); f = (95 + 70*np.exp(-t/.03)) * pitch
    return (np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-t/.22) + band(rng.standard_normal(n), 300, 3000) * np.exp(-t/.02) * .35) * .95
def maraca():
    out = np.zeros(int(.4*SR))
    for d, g in ((0, 1), (.11, .7), (.2, .9)):
        n = int(.09*SR); tt_ = tt(n); s = band(rng.standard_normal(n), 3500, 12000) * np.minimum(tt_/.01, 1) * np.exp(-tt_/.035)
        i = int(d*SR); out[i:i+n] += s * g
    return out * .8
def xylo_note(note='C5'):
    return xylo(freq(note), .5) * .8
def toot(length=1.0):
    n = int(length*SR); t = tt(n); f = 330 * (1 + .02*np.sin(2*np.pi*6*t))
    ph = 2*np.pi*np.cumsum(f)/SR
    s = sum(np.sin(k*ph) * (1/k**.8) for k in range(1, 9))
    return s * np.minimum(t/.03, 1) * np.clip((length - t)/.15, 0, 1) * .32
NAMED.update({'drum': drum_boom, 'maraca': maraca, 'xylo': xylo_note, 'toot': toot})

def music_long(dur, shift=0):
    BEAT = .6; BAR = 4*BEAT; E = BEAT/2
    tr = Track(dur)
    CH = {'A': ('A2', ['A3','C#4','E4']), 'D': ('D3', ['A3','D4','F#4']), 'E': ('E2', ['G#3','B3','E4']),
          'F#m': ('F#2', ['A3','C#4','F#4']), 'Bm': ('B2', ['B3','D4','F#4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(MU_A, MU_ACH), (MU_B, MU_BCH), (MU_A, MU_ACH), (None, ['D','E','A','F#m','D','E','A','A'])]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'A'),(None,'E')] + body[:nb - 4] + [(MU_A[6], 'E'), ([('A5',8)], 'A')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(n, shift) for n in tri]; rf = freq(root, shift)
        if not fin:
            for p, m, L in [(0, 1, 2.6), (3, 1, .9), (4, 1.5, 1.6), (6, 2, .9), (7, 1.5, .9)]: tr.add(sine_bass(rf*m, E*L), t0 + p*E, 0, .6)
            for b in range(4): tr.add(organ(fr), t0 + b*BEAT + E, -.3, .3)           # skank on the off-beats
            if bi >= 2:
                tr.add(kick(), t0 + 2*BEAT, 0, .6); tr.add(rimshot(), t0 + 2*BEAT, .15, .4)   # one-drop
                for p in range(8): tr.add(hat(), t0 + p*E + (.03 if p % 2 else 0), .4, .28 if p % 2 else .18)
        else:
            tr.add(sine_bass(rf, BAR), t0, 0, .6); tr.add(organ(fr, BAR), t0, -.3, .35)
        if mel is None and not fin and bi >= 2:
            for k, n in enumerate([tri[0], tri[2], tri[1], tri[2]]): tr.add(marimba(freq(n, shift + 12), .4), t0 + k*BEAT + E, .3, .18)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E + (1.4 if fin else .05)
                    tr.add(melodica(f, L), t0 + p*E, .1, .42)
                p += ln
    return tr.buf

# ---------- "hide" (episode en07): light bossa nova in F, ocarina lead, nylon-guitar comping, root-fifth bass, clave + shaker ----------
HS_A = [[('A5',3),('G5',1),('F5',2),('C5',2)], [('D5',2),('F5',2),('A5',3),('G5',1)], [('G5',2),('E5',1),('F5',1),('G5',2),('C6',2)], [('A5',6),('-',2)],
        [('C6',3),('A#5',1),('A5',2),('F5',2)], [('G5',2),('A#5',2),('D6',3),('C6',1)], [('A#5',2),('G5',2),('E5',2),('G5',2)], [('F5',6),('-',2)]]
HS_ACH = ['F','Dm','C7','F','F','Gm','C7','F']
HS_B = [[('D6',2),('C6',1),('A#5',1),('A5',4)], [('A#5',2),('A5',1),('G5',1),('F5',4)], [('E5',2),('G5',2),('A#5',2),('D6',2)], [('C6',6),('-',2)],
        [('A5',2),('C6',2),('F6',3),('E6',1)], [('D6',2),('A#5',2),('G5',4)], [('A5',1),('G5',1),('F5',2),('E5',2),('G5',2)], [('F5',6),('-',2)]]
HS_BCH = ['Gm','F','C7','F','Dm','Gm','C7','F']

def ocarina(f, length):
    n = int(length*SR); t = tt(n); a = np.minimum(t/.06, 1); r = np.ones(n); cut = max(1, int(n*.7)); r[cut:] = np.linspace(1, 0, n-cut)
    vib = np.sin(2*np.pi*4.8*t) * .005 * np.clip((t - .2)/.3, 0, 1)
    ph = 2*np.pi*f*np.cumsum(1 + vib)/SR
    s = np.sin(ph) + .12*np.sin(3*ph) + .05*np.sin(2*ph)
    breath = band(rng.standard_normal(n), f*.8, f*3) * .06 * (1 + 2*np.exp(-t/.05))
    return (s * .55 + breath) * a * r

def nylon(freqs, length=.5):
    n = int(length*SR); out = np.zeros(n)
    for i, f in enumerate(freqs):        # soft strum: each string 12 ms later
        d = int(i*.012*SR); m = n - d
        if m <= 0: continue
        t = tt(m)
        out[d:] += sum(np.sin(2*np.pi*k*f*t) * np.exp(-t*(3 + k*3)) / k**1.3 for k in range(1, 6)) * np.minimum(t/.004, 1)
    t = tt(n)
    return out / len(freqs) * np.clip((length - t)/.06, 0, 1) * .8

def clave():
    n = int(.15*SR); t = tt(n)
    return (np.sin(2*np.pi*2500*t) * .8 + np.sin(2*np.pi*3900*t) * .25) * np.exp(-t/.018) * .5

def meow(pitch=1.0):
    n = int(.75*SR); t = tt(n); f = fcurve([(0, 520), (.18, 820), (.5, 700), (.75, 430)], n) * pitch
    s = band(osc(f, 'saw'), 500, 3500) * (.75 + .25*np.sin(2*np.pi*6*t))
    wah = .5 + .5*np.sin(np.pi*np.clip(t/.75, 0, 1))
    return s * wah * np.minimum(t/.05, 1) * np.clip((.75 - t)/.2, 0, 1) * .55

def purr(length=1.6):
    n = int(length*SR); t = tt(n)
    s = band(rng.standard_normal(n), 60, 500) * (.5 + .5*np.sin(2*np.pi*24*t)) * (.6 + .4*np.sin(2*np.pi*1.2*t))
    return s * np.minimum(t/.2, 1) * np.clip((length - t)/.3, 0, 1) * .9

def tiptoe():
    out = np.zeros(int(.9*SR))
    for d, note in ((0, 'E6'), (.22, 'G6'), (.44, 'E6'), (.66, 'C6')):
        s = pluck([freq(note)], .2) * .5; i = int(d*SR); out[i:i+len(s)] += s
    return out
NAMED.update({'meow': meow, 'purr': purr, 'tiptoe': tiptoe, 'clave': clave})

def hide_long(dur, shift=0):
    BEAT = .5; BAR = 4*BEAT; E = BEAT/2
    tr = Track(dur)
    CH = {'F': ('F2', ['A3','C4','F4','A4']), 'Dm': ('D3', ['A3','D4','F4','A4']), 'Gm': ('G2', ['A#3','D4','G4','A#4']),
          'C7': ('C3', ['A#3','E4','G4','C5'])}
    FIFTH = {'F': 'C3', 'Dm': 'A2', 'Gm': 'D3', 'C7': 'G2'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(HS_A, HS_ACH), (HS_B, HS_BCH), (HS_A, HS_ACH), (None, ['Dm','Gm','C7','F','Dm','Gm','C7','C7'])]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'F'),(None,'C7')] + body[:nb - 4] + [(HS_A[6], 'C7'), ([('F5',8)], 'F')]
    last = len(song) - 1
    COMP = [0, 3, 6, 10, 13]          # bossa guitar stabs on a 16-step (8th-note, 2 bars feel squeezed into one) grid
    CLAVE = [0, 3, 6, 10, 12]
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ch4 = CH[ch]; fin = bi == last; fr = [freq(n, shift) for n in ch4]; rf = freq(root, shift); ff = freq(FIFTH[ch], shift)
        S16 = BAR/16
        if not fin:
            for b, f in ((0, rf), (6, ff), (8, rf), (14, ff)): tr.add(sine_bass(f, S16*5), t0 + b*S16, 0, .55)
            for p in COMP: tr.add(nylon(fr, S16*2.6), t0 + p*S16, -.3, .3)
            if bi >= 2:
                for p in CLAVE: tr.add(clave(), t0 + p*S16, .35, .22)
                for p in range(16): tr.add(shaker(), t0 + p*S16, -.45, .13 if p % 2 else .19)
                tr.add(kick(), t0, 0, .25); tr.add(kick(), t0 + 8*S16, 0, .2)
        else:
            tr.add(sine_bass(rf, BAR), t0, 0, .6); tr.add(nylon(fr, BAR), t0, -.3, .4)
        if mel is None and not fin and bi >= 2:
            for k, n in enumerate([ch4[3], ch4[2], ch4[1], ch4[2]]): tr.add(glock(freq(n, shift), .5), t0 + k*BEAT + E, .3, .1)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E + (1.4 if fin else .05)
                    tr.add(ocarina(f, L), t0 + p*E, .1, .48)
                p += ln
    return tr.buf

# ---------- "fruit picnic" (episode en08): gentle Celtic-style jig in D, 6/8 – tin whistle lead, musette accordion, bodhran, plucked bouzouki ----------
JG_A = [[('D5',2),('F#5',1),('A5',2),('F#5',1)], [('G5',2),('B5',1),('A5',2),('F#5',1)], [('E5',1),('F#5',1),('G5',1),('A5',2),('E5',1)], [('F#5',3),('D5',3)],
        [('D5',2),('F#5',1),('A5',2),('D6',1)], [('B5',2),('G5',1),('A5',2),('F#5',1)], [('E5',1),('G5',1),('F#5',1),('E5',2),('C#5',1)], [('D5',6)]]
JG_ACH = ['D','G','A','D','D','G','A','D']
JG_B = [[('A5',2),('B5',1),('A5',1),('G5',1),('F#5',1)], [('G5',2),('E5',1),('B4',3)], [('A5',2),('B5',1),('C#6',2),('A5',1)], [('D6',3),('A5',3)],
        [('B5',2),('A5',1),('G5',2),('B5',1)], [('A5',2),('F#5',1),('D5',3)], [('E5',1),('F#5',1),('G5',1),('A5',1),('B5',1),('C#6',1)], [('D6',3),('-',3)]]
JG_BCH = ['D','Em','A','D','G','D','A','D']

def whistle_tin(f, length):
    n = int(length*SR); t = tt(n); a = np.minimum(t/.025, 1); r = np.ones(n); cut = max(1, int(n*.75)); r[cut:] = np.linspace(1, 0, n-cut)
    bend = 1 - .02*np.exp(-t/.03)                       # tiny 'cut' into the note
    vib = np.sin(2*np.pi*5.6*t) * .004 * np.clip((t - .25)/.3, 0, 1)
    ph = 2*np.pi*f*np.cumsum(bend + vib)/SR
    s = np.sin(ph) + .18*np.sin(2*ph) + .06*np.sin(3*ph)
    breath = band(rng.standard_normal(n), f*1.2, f*4) * .05 * (1 + 3*np.exp(-t/.03))
    return (s * .5 + breath) * a * r

def musette(freqs, length):
    n = int(length*SR); t = tt(n); e = np.minimum(t/.03, 1) * np.clip((length - t)/.08, 0, 1)
    out = np.zeros(n)
    for f in freqs:
        for det in (1.0, 1.006):                          # two reeds slightly apart = wobbly accordion sound
            ph = 2*np.pi*f*det*t
            out += np.sin(ph) + .45*np.sin(2*ph) + .25*np.sin(3*ph) + .1*np.sin(5*ph)
    return out * e / (2*len(freqs)) * .5

def bodhran(accent=False):
    n = int(.25*SR); t = tt(n); f = (80 if accent else 120) + 50*np.exp(-t/.02)
    return (np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-t/(.12 if accent else .06)) + band(rng.standard_normal(n), 200, 1800) * np.exp(-t/.015) * .3) * (.9 if accent else .45)

def munch():
    out = np.zeros(int(1.1*SR))
    for k in range(4):
        m = int(.09*SR); t = tt(m); s = band(rng.standard_normal(m), 900, 5000) * np.exp(-t/.025)
        s += np.sin(2*np.pi*160*t) * np.exp(-t/.03) * .4
        i = int(k*.25*SR); out[i:i+m] += s * (.9 - k*.1)
    return out * .6

def crack():
    n = int(.6*SR); t = tt(n)
    s = band(rng.standard_normal(n), 400, 6000) * np.exp(-t/.05) + np.sin(2*np.pi*np.cumsum(140 + 80*np.exp(-t/.02))/SR) * np.exp(-t/.15) * .7
    return s * .8
NAMED.update({'munch': munch, 'crack': crack})

def picnic_long(dur, shift=0):
    E = .175; BAR = 6*E
    tr = Track(dur)
    CH = {'D': ('D3', ['D4','F#4','A4']), 'G': ('G2', ['G3','B3','D4']), 'A': ('A2', ['A3','C#4','E4']), 'Em': ('E3', ['E3','G3','B3'])}
    FIFTH = {'D': 'A2', 'G': 'D3', 'A': 'E3', 'Em': 'B2'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(JG_A, JG_ACH), (JG_B, JG_BCH), (JG_A, JG_ACH), (None, ['G','D','A','D','G','D','Em','A'])]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'D'),(None,'A')] + body[:nb - 4] + [(JG_A[6], 'A'), ([('D5',6)], 'D')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ch3 = CH[ch]; fin = bi == last; fr = [freq(n, shift) for n in ch3]; rf = freq(root, shift); ff = freq(FIFTH[ch], shift)
        if not fin:
            tr.add(tri_bass(rf, 2*E), t0, 0, .5); tr.add(tri_bass(ff, 2*E), t0 + 3*E, 0, .45)
            for p in (1, 2, 4, 5): tr.add(musette(fr, E*.85), t0 + p*E, -.25, .22 if p in (1, 4) else .16)
            if bi >= 2:
                for p in range(6): tr.add(bodhran(p in (0, 3)), t0 + p*E, .2, .35 if p in (0, 3) else .2)
        else:
            tr.add(tri_bass(rf, BAR), t0, 0, .55); tr.add(musette(fr, BAR*1.4), t0, -.25, .3)
        if mel is None and not fin and bi >= 2:      # quieter bars: bouzouki arpeggio instead of the whistle
            for k, n in enumerate([ch3[0], ch3[1], ch3[2], ch3[1], ch3[2], ch3[1]]):
                tr.add(pluck([freq(n, shift)*2], .4), t0 + k*E, .35, .16)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E + (1.2 if fin else .03)
                    tr.add(whistle_tin(f, L), t0 + p*E, .1, .42)
                p += ln
    return tr.buf

# ---------- "10 falling leaves" (learning series, counting 1): light autumn walk in A, 4/4 ~100 bpm – soft recorder lead, harpsichord-like pluck, pizzicato bass, tambourine ----------
LV_A = [[('E5',2),('C#5',1),('E5',1),('A5',3),('-',1)], [('F#5',2),('E5',1),('D5',1),('C#5',2),('B4',2)], [('C#5',1),('D5',1),('E5',2),('F#5',1),('E5',1),('C#5',2)], [('B4',6),('-',2)],
        [('E5',2),('C#5',1),('E5',1),('A5',2),('B5',2)], [('C#6',2),('B5',1),('A5',1),('F#5',4)], [('E5',1),('F#5',1),('E5',1),('D5',1),('C#5',2),('B4',2)], [('A4',6),('-',2)]]
LV_ACH = ['A','D','A','E','A','F#m','E','A']
LV_B = [[('D5',2),('F#5',2),('A5',3),('-',1)], [('G#5',2),('E5',2),('B4',4)], [('C#5',2),('E5',2),('A5',2),('G#5',1),('F#5',1)], [('E5',6),('-',2)],
        [('D5',1),('E5',1),('F#5',2),('A5',2),('F#5',2)], [('E5',1),('C#5',1),('A4',2),('C#5',4)], [('B4',1),('C#5',1),('D5',1),('E5',1),('F#5',2),('G#5',2)], [('A5',6),('-',2)]]
LV_BCH = ['D','E','A','E','D','A','E','A']

def recorder(f, length):
    n = int(length*SR); t = tt(n); a = np.minimum(t/.04, 1); r = np.ones(n); cut = max(1, int(n*.8)); r[cut:] = np.linspace(1, 0, n-cut)
    vib = np.sin(2*np.pi*5.0*t) * .003 * np.clip((t - .3)/.3, 0, 1)
    ph = 2*np.pi*f*np.cumsum(1 + vib)/SR
    s = np.sin(ph) + .08*np.sin(2*ph) + .12*np.sin(3*ph)      # soft, slightly hollow (odd harmonic) recorder tone
    breath = band(rng.standard_normal(n), f, f*3) * .04 * (1 + 2*np.exp(-t/.04))
    return (s * .5 + breath) * a * r

def harpsi(freqs, length=.5):
    n = int(length*SR); t = tt(n); out = np.zeros(n)
    for f in freqs:
        out += sum(np.sin(2*np.pi*k*f*t) * np.exp(-t*(2 + k*1.4)) / k**.8 for k in range(1, 9))
    return out * np.minimum(t/.002, 1) / (3*len(freqs)) * .6

def pizz(f, length=.4):
    n = int(length*SR); t = tt(n)
    return (np.sin(2*np.pi*f*t) + .3*np.sin(4*np.pi*f*t)*np.exp(-t/.05)) * np.exp(-t/.18) * np.minimum(t/.003, 1)

def tambourine():
    n = int(.22*SR); t = tt(n)
    return band(rng.standard_normal(n), 5000, 11000) * np.exp(-t/.06) * .5 + band(rng.standard_normal(n), 2500, 6000) * np.exp(-t/.02) * .2

def leaves_long(dur, shift=0):
    BEAT = .6; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'A': ('A2', ['A3','C#4','E4']), 'D': ('D3', ['D4','F#4','A4']), 'E': ('E2', ['E3','G#3','B3']), 'F#m': ('F#2', ['F#3','A3','C#4'])}
    FIFTH = {'A': 'E3', 'D': 'A2', 'E': 'B2', 'F#m': 'C#3'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(LV_A, LV_ACH), (LV_B, LV_BCH), (LV_A, LV_ACH), (None, ['D','A','E','A','D','A','E','E'])]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'A'),(None,'E')] + body[:nb - 4] + [(LV_A[6], 'E'), ([('A5',8)], 'A')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ch3 = CH[ch]; fin = bi == last; fr = [freq(n, shift) for n in ch3]; rf = freq(root, shift); ff = freq(FIFTH[ch], shift)
        if not fin:
            for b, f in ((0, rf), (1, ff), (2, rf), (3, ff)): tr.add(pizz(f), t0 + b*BEAT, 0, .5)
            for b in (0, 1, 2, 3): tr.add(harpsi(fr, .45), t0 + b*BEAT + E, -.3, .2)
            if bi >= 2:
                for b in (1, 3): tr.add(tambourine(), t0 + b*BEAT, .35, .3)
                tr.add(tambourine(), t0 + 3*BEAT + E, .35, .15)
        else:
            tr.add(pizz(rf, 1.2), t0, 0, .55); tr.add(harpsi(fr, 1.6), t0, -.3, .3)
        if mel is None and not fin and bi >= 2:
            for k, n in enumerate([ch3[0], ch3[2], ch3[1], ch3[2]]): tr.add(glock(freq(n, shift)*2, .5), t0 + k*BEAT, .3, .1)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E + (1.2 if fin else .04)
                    tr.add(recorder(f, L), t0 + p*E, .1, .42)
                p += ln
    return tr.buf

# ---------- "Toet's ABC Drive" (learning series, ABC 1): sunny country drive in G, 4/4 ~96 bpm – toy piano lead, mandolin tremolo chords, low marimba bass, finger snaps + shaker ----------
AB_A = [[('D5',1),('G5',1),('B5',2),('A5',1),('G5',1),('E5',2)], [('D5',2),('E5',1),('G5',1),('A5',3),('-',1)], [('B5',1),('A5',1),('G5',2),('E5',2),('C6',2)], [('B5',6),('-',2)],
        [('D5',1),('G5',1),('B5',2),('D6',2),('B5',2)], [('C6',1),('B5',1),('A5',2),('E5',4)], [('F#5',1),('G5',1),('A5',1),('B5',1),('A5',2),('F#5',2)], [('G5',6),('-',2)]]
AB_ACH = ['G','C','Em','D','G','Am','D','G']
AB_B = [[('E5',2),('G5',2),('C6',3),('-',1)], [('B5',2),('G5',2),('D5',4)], [('C5',1),('E5',1),('A5',2),('G5',2),('E5',2)], [('F#5',6),('-',2)],
        [('E5',1),('F#5',1),('G5',2),('B5',2),('G5',2)], [('A5',2),('C6',2),('B5',4)], [('A5',1),('B5',1),('A5',1),('G5',1),('F#5',2),('A5',2)], [('G5',6),('-',2)]]
AB_BCH = ['C','G','Am','D','Em','C','D','G']

def toypiano(f, length):
    n = int(length*SR); t = tt(n)
    det = 1.0035                                          # slightly out-of-tune metal tines = toy piano
    s = (np.sin(2*np.pi*f*t) + .8*np.sin(2*np.pi*f*det*t)) * np.exp(-t/.55) + .35*np.sin(2*np.pi*f*5.4*t)*np.exp(-t/.05) + .25*np.sin(2*np.pi*f*2*t)*np.exp(-t/.25)
    return s * np.minimum(t/.002, 1) * .45

def mandolin(freqs, length=.6, rate=11.0):
    n = int(length*SR); t = tt(n); out = np.zeros(n)
    step = int(SR/rate)
    for k, st0 in enumerate(range(0, n, step)):           # soft tremolo: repeated light picks
        m = n - st0; tk = tt(m); g = .75 if k % 2 else 1.0
        for f in freqs:
            for f2 in (f, f*1.002):                       # paired strings
                out[st0:] += sum(np.sin(2*np.pi*h*f2*tk) * np.exp(-tk*(9 + h*5)) / h for h in range(1, 6)) * g
    env = np.ones(n); cut = int(n*.85); env[cut:] = np.linspace(1, 0, n-cut)
    return out * env / (4*len(freqs)) * .5

def snap():
    n = int(.08*SR); t = tt(n)
    return band(rng.standard_normal(n), 1800, 6000) * np.exp(-t/.012) * .9

def abc_long(dur, shift=0):
    BEAT = .625; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'G': ('G2', ['G3','B3','D4']), 'C': ('C3', ['C4','E4','G4']), 'D': ('D3', ['D4','F#4','A4']), 'Em': ('E2', ['E3','G3','B3']), 'Am': ('A2', ['A3','C4','E4'])}
    FIFTH = {'G': 'D3', 'C': 'G2', 'D': 'A2', 'Em': 'B2', 'Am': 'E3'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(AB_A, AB_ACH), (AB_B, AB_BCH), (None, ['G','Em','C','D','G','Em','Am','D']), (AB_A, AB_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'G'),(None,'D')] + body[:nb - 4] + [(AB_A[6], 'D'), ([('G5',8)], 'G')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ch3 = CH[ch]; fin = bi == last; fr = [freq(n, shift) for n in ch3]; rf = freq(root, shift); ff = freq(FIFTH[ch], shift)
        if not fin:
            for b, f in ((0, rf), (2, ff)): tr.add(marimba(f, .9), t0 + b*BEAT, 0, .55)
            tr.add(marimba(rf, .4), t0 + 3*BEAT + E, 0, .3)
            tr.add(mandolin(fr, 2*BEAT), t0, -.35, .2); tr.add(mandolin(fr, 2*BEAT), t0 + 2*BEAT, -.35, .17)
            if bi >= 2:
                for b in (1, 3): tr.add(snap(), t0 + b*BEAT, .3, .35)
                for k in range(8): tr.add(shaker(), t0 + k*E, .45, .07 if k % 2 else .11)
        else:
            tr.add(marimba(rf, 2.0), t0, 0, .6); tr.add(mandolin(fr, 2.4), t0, -.35, .25)
        if mel is None and not fin and bi >= 2:
            for k, n in enumerate([ch3[0], ch3[1], ch3[2], ch3[1]]): tr.add(toypiano(freq(n, shift)*2, .8), t0 + k*BEAT + E, .25, .14)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = max(.6, ln*E) + (1.2 if fin else 0)
                    tr.add(toypiano(f, L), t0 + p*E, .1, .5)
                p += ln
    return tr.buf

# ---------- "10 Little Snowflakes" (learning series, counting 2): gentle winter waltz in E-flat, 3/4 ~108 bpm –
# celesta lead, harp waltz chords (oom-pah-pah), soft string pad, sleigh-bell shaker ----------
SN_A = [[('A#5',3),('G5',1),('D#5',2)], [('C6',2),('A#5',2),('G#5',2)], [('F5',2),('G5',1),('G#5',1),('A#5',2)], [('G5',4),('-',2)],
        [('G5',2),('C6',2),('D#6',2)], [('D6',3),('C6',1),('G#5',2)], [('A#5',2),('F5',2),('D5',2)], [('D#5',4),('-',2)]]
SN_ACH = ['Eb','Ab','Bb','Eb','Cm','Ab','Bb','Eb']
SN_B = [[('C6',2),('D#6',2),('C6',2)], [('A#5',4),('G5',2)], [('G#5',2),('C6',2),('G#5',2)], [('F5',4),('-',2)],
        [('D#5',1),('F5',1),('G5',2),('G#5',2)], [('A#5',2),('D#6',2),('A#5',2)], [('C6',2),('A#5',1),('G#5',1),('F5',2)], [('D#5',4),('-',2)]]
SN_BCH = ['Ab','Eb','Fm','Bb','Ab','Eb','Bb','Eb']

def celesta(f, length):
    n = int(length*SR); t = tt(n)
    s = np.sin(2*np.pi*f*t) * np.exp(-t/1.1) + .3*np.sin(2*np.pi*2*f*t)*np.exp(-t/.35) + .12*np.sin(2*np.pi*3.98*f*t)*np.exp(-t/.07) \
        + .08*np.sin(2*np.pi*f*.5*t)*np.exp(-t/.6)                    # soft felt hammer + warm sub-partial
    return s * np.minimum(t/.003, 1) * .5

def harp(freqs, length=.9):
    n = int(length*SR); t = tt(n); out = np.zeros(n)
    for j, f in enumerate(freqs):
        d = int(j*.012*SR)                                             # tiny roll from low to high string
        if d >= n: break
        tk = tt(n - d)
        out[d:] += sum(np.sin(2*np.pi*h*f*tk) * np.exp(-tk*(2.2 + h*2.5)) / (h*h) for h in range(1, 5))
    return out * np.minimum(t/.004, 1) / len(freqs) * .7

def string_pad(freqs, length):
    n = int(length*SR); t = tt(n); out = np.zeros(n)
    vib = 1 + .003*np.sin(2*np.pi*5.2*t)
    for f in freqs:
        for dt in (.996, 1.0, 1.004):                                  # three slightly detuned players
            ph = 2*np.pi*f*dt*np.cumsum(vib)/SR
            out += np.sin(ph) + .45*np.sin(2*ph) + .2*np.sin(3*ph) + .08*np.sin(4*ph)
    env = np.minimum(t/.45, 1) * np.minimum((length - t)/.5, 1)
    return out * np.clip(env, 0, 1) / (3*len(freqs)) * .35

def soft_bass(f, length):
    n = int(length*SR); t = tt(n)
    return (np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*2*f*t)*np.exp(-t/.3)) * np.minimum(t/.01, 1) * np.exp(-t/.9) * .8

_SLEIGH = []
def sleigh(v=0):
    if not _SLEIGH:                                                    # three pre-made jingle variants (little bells + rattle)
        r = np.random.default_rng(77)
        for _ in range(3):
            n = int(.22*SR); out = np.zeros(n)
            for d in (0, .011, .024, .04):
                i = int(d*SR); tk = tt(n - i)
                for fb in r.uniform(3800, 7600, 3): out[i:] += np.sin(2*np.pi*fb*tk) * np.exp(-tk/.05) * .3
            out += band(r.standard_normal(n), 6000, 13000) * np.exp(-tt(n)/.03) * .5
            _SLEIGH.append(out * .5)
    return _SLEIGH[v % 3]

def snow_long(dur, shift=0):
    BEAT = .56; E = BEAT/2; BAR = 3*BEAT
    tr = Track(dur)
    CH = {'Eb': ('D#2', ['D#4','G4','A#4']), 'Ab': ('G#2', ['G#3','C4','D#4']), 'Bb': ('A#2', ['A#3','D4','F4']),
          'Cm': ('C3', ['C4','D#4','G4']), 'Fm': ('F2', ['F3','G#3','C4'])}
    FIFTH = {'Eb': 'A#2', 'Ab': 'D#3', 'Bb': 'F2', 'Cm': 'G2', 'Fm': 'C3'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(SN_A, SN_ACH), (SN_B, SN_BCH), (None, ['Eb','Cm','Ab','Bb','Eb','Cm','Fm','Bb']), (SN_A, SN_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'Eb'),(None,'Bb')] + body[:nb - 4] + [(SN_A[6], 'Bb'), ([('D#5',6)], 'Eb')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ch3 = CH[ch]; fin = bi == last; fr = [freq(n, shift) for n in ch3]
        rf = freq(root if bi % 2 == 0 else FIFTH[ch], shift)
        if not fin:
            tr.add(soft_bass(rf, BAR), t0, 0, .38)
            for b in (1, 2): tr.add(harp(fr, .8), t0 + b*BEAT, -.3, .26 if b == 1 else .2)
            tr.add(string_pad([f*2 for f in fr], BAR + .3), t0, .2, .16)
            if bi >= 2:
                for b in (1, 2): tr.add(sleigh(bi + b), t0 + b*BEAT, .4, .3)
                tr.add(sleigh(bi), t0 + 2*BEAT + E, .4, .15)
        else:
            tr.add(soft_bass(freq(root, shift), 3.0), t0, 0, .6); tr.add(harp(fr, 2.5), t0, -.3, .3)
            tr.add(string_pad([f*2 for f in fr], 3.0), t0, .2, .18); tr.add(sleigh(1), t0, .4, .15)
        if mel is None and not fin and bi >= 2:
            for k, n in enumerate([ch3[0], ch3[1], ch3[2], ch3[1], ch3[2], ch3[0]]):
                tr.add(celesta(freq(n, shift)*2, .9), t0 + k*E, .3, .16)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = max(.7, ln*E + .5) + (1.6 if fin else 0)
                    tr.add(celesta(f, L), t0 + p*E, .05, .55)
                p += ln
    return tr.buf

# ---------- "Rosie the Recycling Truck" (episode en09, Toet's Helper Friends): cheerful 'busy work' groove in F, 4/4 ~110 bpm –
# soft pulse-wave lead with vibrato, electric-piano offbeat chords, round triangle bass, woodblock + soft kick + light claps ----------
RC_A = [[('C5',1),('F5',1),('A5',1),('C6',1),('A5',2),('F5',2)], [('G5',1),('A5',1),('G5',1),('E5',1),('C5',4)], [('D5',1),('F5',1),('A#5',2),('A5',1),('G5',1),('F5',2)], [('E5',2),('G5',2),('C6',3),('-',1)],
        [('C5',1),('F5',1),('A5',1),('C6',1),('D6',2),('C6',2)], [('A#5',1),('A5',1),('G5',2),('D5',4)], [('E5',1),('F5',1),('G5',1),('A#5',1),('A5',2),('G5',2)], [('F5',6),('-',2)]]
RC_ACH = ['F','C','A#','C','F','Gm','C','F']
RC_B = [[('A5',2),('A#5',1),('A5',1),('G5',2),('F5',2)], [('E5',2),('F5',1),('G5',1),('C5',4)], [('F5',2),('G5',1),('A5',1),('A#5',2),('D6',2)], [('C6',6),('-',2)],
        [('D6',2),('C6',1),('A#5',1),('A5',2),('F5',2)], [('G5',2),('A5',1),('A#5',1),('A5',4)], [('G5',1),('F5',1),('E5',1),('F5',1),('G5',2),('E5',2)], [('F5',6),('-',2)]]
RC_BCH = ['Dm','C','A#','F','Dm','F','C','F']

def pulse_lead(f, length):
    n = int(length*SR); t = tt(n)
    vib = 1 + .006*np.sin(2*np.pi*5.2*t)*np.minimum(t/.25, 1)
    ph = np.cumsum(f*vib)/SR
    s = sum(np.sin(2*np.pi*h*ph)*(1.0/h)*(1 if h % 2 else .35) for h in range(1, 7))     # soft square-ish (odd harmonics strong)
    env = np.minimum(t/.015, 1) * np.exp(-t/1.6); cut = int(n*.8); env[cut:] *= np.linspace(1, 0, n-cut)
    return s * env * .32

def epiano(freqs, length=.35):
    n = int(length*SR); t = tt(n); out = np.zeros(n)
    for f in freqs:
        mod = np.sin(2*np.pi*f*14*t) * 1.2 * np.exp(-t/.08)            # FM 'tine' attack
        out += np.sin(2*np.pi*f*t + mod) * np.exp(-t/.5)
    env = np.minimum(t/.004, 1); cut = int(n*.7); env[cut:] *= np.linspace(1, 0, n-cut)
    return out * env / len(freqs) * .5

def recycle_long(dur, shift=0):
    BEAT = .545; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'F': ('F2', ['F3','A3','C4']), 'C': ('C3', ['E3','G3','C4']), 'A#': ('A#2', ['D3','F3','A#3']), 'Gm': ('G2', ['G3','A#3','D4']), 'Dm': ('D3', ['D3','F3','A3'])}
    FIFTH = {'F': 'C3', 'C': 'G2', 'A#': 'F2', 'Gm': 'D3', 'Dm': 'A2'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(RC_A, RC_ACH), (RC_B, RC_BCH), (None, ['F','Dm','A#','C','F','Dm','Gm','C']), (RC_A, RC_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'F'),(None,'C')] + body[:nb - 4] + [(RC_A[6], 'C'), ([('F5',8)], 'F')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ch3 = CH[ch]; fin = bi == last; fr = [freq(n, shift) for n in ch3]; rf = freq(root, shift); ff = freq(FIFTH[ch], shift)
        if not fin:
            for b, f in ((0, rf), (1.5, ff), (2, rf), (3, ff)): tr.add(tri_bass(f, .4), t0 + b*BEAT, 0, .42)
            for b in (0, 1, 2, 3): tr.add(epiano(fr, .3), t0 + b*BEAT + E, -.3, .3)
            if bi >= 2:
                for b in (0, 2): tr.add(kick(), t0 + b*BEAT, 0, .28)
                for b in (1, 3): tr.add(clap(), t0 + b*BEAT, .15, .16)
                for b in (0, 1.5, 2.5, 3.5): tr.add(woodblock(1.3 if b % 1 else 1.0), t0 + b*BEAT, .4, .14)
        else:
            tr.add(tri_bass(rf, 1.6), t0, 0, .5); tr.add(epiano(fr, 1.8), t0, -.3, .4)
        if mel is None and not fin and bi >= 2:
            for k, n in enumerate([ch3[0], ch3[2], ch3[1], ch3[2]]): tr.add(glock(freq(n, shift)*2, .5), t0 + k*BEAT + E, .3, .1)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*.92 + (1.2 if fin else 0)
                    tr.add(pulse_lead(f, L), t0 + p*E, .1, .4)
                p += ln
    return tr.buf

# ---------- "Animal ABC with The Big Four" (learning series, ABC 2): jaunty savanna tune in D major, 4/4 ~115 bpm –
# balafon lead (wooden bars with a soft buzz), plucked bass, offbeat kalimba chords, djembe pattern + shaker ----------
AA_A = [[('A4',1),('D5',1),('F#5',2),('E5',1),('D5',1),('B4',2)], [('A4',2),('B4',1),('D5',1),('E5',3),('-',1)],
        [('F#5',1),('G5',1),('A5',2),('B5',1),('A5',1),('F#5',2)], [('E5',4),('-',2),('C#5',1),('E5',1)],
        [('D5',1),('F#5',1),('A5',2),('D6',2),('B5',1),('A5',1)], [('G5',2),('B5',1),('A5',1),('G5',2),('E5',2)],
        [('F#5',1),('E5',1),('D5',1),('E5',1),('F#5',2),('E5',2)], [('D5',4),('-',4)]]
AA_ACH = ['D','A','G','A','D','G','A','D']
AA_B = [[('B5',2),('A5',1),('F#5',1),('B5',2),('D6',2)], [('A5',3),('F#5',1),('E5',4)],
        [('G5',1),('A5',1),('B5',2),('G5',1),('E5',1),('B4',2)], [('A4',1),('C#5',1),('E5',1),('A5',1),('G5',2),('E5',2)],
        [('F#5',2),('D5',1),('F#5',1),('A5',2),('F#5',2)], [('G5',1),('F#5',1),('E5',1),('D5',1),('B4',2),('D5',2)],
        [('E5',2),('A5',2),('G5',1),('F#5',1),('E5',2)], [('D5',2),('-',6)]]
AA_BCH = ['Bm','A','G','A','D','Em','A','D']

def balafon(f, length):
    n = int(length*SR); t = tt(n)
    body = np.sin(2*np.pi*f*t) * np.exp(-t/.32) + .45*np.sin(2*np.pi*f*3.9*t)*np.exp(-t/.05) + .2*np.sin(2*np.pi*f*9.2*t)*np.exp(-t/.012)
    buzz = band(rng.standard_normal(n), f*1.5, min(f*6, 12000)) * np.exp(-t/.09) * (1 + np.sin(2*np.pi*f*t)) * .12   # gourd-resonator buzz
    env = np.minimum(t/.002, 1); cut = int(n*.85); env[cut:] *= np.linspace(1, 0, n-cut)
    return (body + buzz) * env * .5

def animal_abc_long(dur, shift=0):
    BEAT = .52; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'D': ('D2', ['D4','F#4','A4']), 'A': ('A1', ['C#4','E4','A4']), 'G': ('G1', ['B3','D4','G4']), 'Bm': ('B1', ['B3','D4','F#4']), 'Em': ('E2', ['B3','E4','G4'])}
    FIFTH = {'D': 'A2', 'A': 'E2', 'G': 'D2', 'Bm': 'F#2', 'Em': 'B2'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(AA_A, AA_ACH), (AA_B, AA_BCH), (None, ['D','Bm','G','A','D','Bm','Em','A']), (AA_A, AA_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'D'),(None,'A')] + body[:nb - 4] + [(AA_A[6], 'A'), ([('D5',8)], 'D')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ch3 = CH[ch]; fin = bi == last; fr = [freq(n, shift) for n in ch3]; rf = freq(root, shift)*2; ff = freq(FIFTH[ch], shift)
        if not fin:
            for b, f, L in ((0, rf, .5), (1.5, rf, .25), (2, ff, .5), (3.5, ff*2 if ff < 90 else ff, .25)): tr.add(pluck([f], L*2), t0 + b*BEAT, 0, .55)
            for b in (0, 1, 2, 3): tr.add(kalimba(fr, .3), t0 + b*BEAT + E, -.3, .2)
            if bi >= 2:
                for b in (0, 2.5): tr.add(djembe_low(), t0 + b*BEAT, -.1, .45)
                for b in (1, 3, 3.5): tr.add(djembe_slap(), t0 + b*BEAT, .2, .2 if b != 3.5 else .12)
                for k in range(8): tr.add(shaker(), t0 + k*E, .45, .06 if k % 2 else .1)
        else:
            tr.add(pluck([rf], 1.6), t0, 0, .6); tr.add(kalimba(fr, 1.6), t0, -.3, .3); tr.add(djembe_low(), t0, -.1, .45)
        if mel is None and not fin and bi >= 2:
            for k, n in enumerate([ch3[0], ch3[1], ch3[2], ch3[1]]): tr.add(marimba(freq(n, shift)*2, .5), t0 + k*BEAT + E, .3, .12)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = max(.5, ln*E) + (1.2 if fin else 0)
                    tr.add(balafon(f, L), t0 + p*E, .1, .55)
                    if ln >= 2 and not fin: tr.add(balafon(f, .25), t0 + p*E + E, .1, .2)   # bar 'roll' on long notes
                p += ln
    return tr.buf

# ---------- "Tall Tower!" (episode en10, The Big Four): bouncy ragtime-style piano in C, 2-feel ~100 bpm –
# honky-tonk piano melody (syncopated), stride left hand (bass on 1/3, chords on 2/4), muted banjo-ish chops, soft brushes + woodblock ----------
TW_A = [[('E5',1),('G5',1),('C6',2),('A5',1),('C6',1),('G5',2)], [('F5',1),('A5',1),('G5',1),('E5',1),('D5',4)],
        [('D5',1),('F5',1),('B5',2),('A5',1),('B5',1),('G5',2)], [('E5',1),('G5',1),('C6',1),('E6',1),('D6',3),('-',1)],
        [('E5',1),('G5',1),('C6',2),('E6',1),('D6',1),('C6',2)], [('A5',1),('C6',1),('A5',1),('F5',1),('E5',2),('G5',2)],
        [('F5',1),('E5',1),('D5',1),('E5',1),('G5',2),('B4',2)], [('C5',4),('E5',1),('G5',1),('C6',2)]]
TW_ACH = ['C','F','G','C','C','F','G','C']
TW_B = [[('A5',2),('A5',1),('B5',1),('C6',2),('A5',2)], [('G5',2),('E5',1),('G5',1),('C6',4)],
        [('F5',2),('F5',1),('G5',1),('A5',2),('F5',2)], [('E5',3),('D5',1),('E5',4)],
        [('A5',1),('B5',1),('C6',1),('D6',1),('E6',2),('C6',2)], [('D6',1),('C6',1),('B5',1),('A5',1),('G5',4)],
        [('A5',1),('G5',1),('F5',1),('E5',1),('D5',2),('G5',2)], [('C6',4),('-',4)]]
TW_BCH = ['Am','C','F','C','Am','G','D7','G']

def honky(f, length):
    n = int(length*SR); t = tt(n); out = np.zeros(n)
    for d in (1.0, 1.004):                                    # two slightly detuned strings = honky-tonk
        out += sum(np.sin(2*np.pi*h*f*d*t) * np.exp(-t*(2.2 + h*1.6)) / h**1.3 for h in range(1, 8))
    out += band(rng.standard_normal(n), 2000, 6000) * np.exp(-t/.004) * .15  # hammer
    env = np.minimum(t/.003, 1); cut = int(n*.85); env[cut:] *= np.linspace(1, 0, n-cut)
    return out * env * .22

def chop(freqs, length=.18):
    n = int(length*SR); t = tt(n); out = np.zeros(n)
    for f in freqs: out += sum(np.sin(2*np.pi*h*f*t) * np.exp(-t*(30 + h*8)) / h for h in range(1, 6))
    return out / len(freqs) * .5

def tower_long(dur, shift=0):
    BEAT = .6; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'C': ('C3', ['E3','G3','C4']), 'F': ('F2', ['F3','A3','C4']), 'G': ('G2', ['F3','B3','D4']), 'Am': ('A2', ['E3','A3','C4']), 'D7': ('D3', ['F#3','A3','C4'])}
    FIFTH = {'C': 'G2', 'F': 'C3', 'G': 'D3', 'Am': 'E2', 'D7': 'A2'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(TW_A, TW_ACH), (TW_B, TW_BCH), (None, ['C','Am','F','G','C','Am','D7','G']), (TW_A, TW_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'C'),(None,'G')] + body[:nb - 4] + [(TW_A[6], 'G'), ([('C5',8)], 'C')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ch3 = CH[ch]; fin = bi == last; fr = [freq(n, shift) for n in ch3]; rf = freq(root, shift); ff = freq(FIFTH[ch], shift)
        if not fin:
            for b, f in ((0, rf), (2, ff)): tr.add(honky(f, .55), t0 + b*BEAT, -.15, .5)          # stride: bass on 1 and 3
            for b in (1, 3):
                for f in fr: tr.add(honky(f, .3), t0 + b*BEAT, -.15, .16)                      # chords on 2 and 4
            if bi >= 2:
                for b in (1, 3): tr.add(chop(fr), t0 + b*BEAT + .01, .35, .2)
                for k in range(8): tr.add(brush_hit(), t0 + k*E, .2, .05 if k % 2 else .08)
                tr.add(woodblock(1.2), t0 + 3*BEAT + E, .45, .12)
        else:
            tr.add(honky(rf, 2.2), t0, -.15, .6)
            for f in fr: tr.add(honky(f, 2.2), t0, -.15, .22)
        if mel is None and not fin and bi >= 2:
            for k, n in enumerate([ch3[2], ch3[1], ch3[2], ch3[0]]): tr.add(glock(freq(n, shift)*2, .5), t0 + k*BEAT + E, .3, .1)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = max(.4, ln*E*1.2) + (1.4 if fin else 0)
                    tr.add(honky(f, L), t0 + p*E, .15, .55); tr.add(honky(f*2, L*.6), t0 + p*E, .15, .1)
                p += ln
    return tr.buf

# ---------- "Can You Find It? Colours" (learning #5, Little Truck Toet): calm, curious folk shuffle in F, ~92 bpm –
# soft harmonica lead (reedy, gentle vibrato), fingerpicked arpeggios (pluck), walking upright bass, brushes + a soft triangle on 4.
# The middle 'thinking' sections drop the lead so the 3-dot pauses stay quiet. ----------
FI_A = [[('C5',2),('F5',2),('A5',2),('G5',2)], [('F5',3),('D5',1),('C5',4)], [('A#4',2),('D5',2),('F5',2),('E5',2)], [('G5',6),('-',2)],
        [('A5',2),('C6',2),('A5',2),('F5',2)], [('G5',3),('F5',1),('D5',4)], [('E5',2),('G5',2),('A#5',2),('E5',2)], [('F5',6),('-',2)]]
FI_ACH = ['F','Dm','A#','C','F','Gm','C','F']
FI_B = [[('D5',2),('F5',2),('A5',4)], [('C5',2),('E5',2),('G5',4)], [('A#4',2),('D5',2),('F5',3),('E5',1)], [('D5',2),('C5',2),('A4',4)],
        [('D5',2),('F5',2),('A5',3),('A#5',1)], [('C6',4),('A5',2),('F5',2)], [('G5',2),('A5',2),('A#5',2),('E5',2)], [('F5',6),('-',2)]]
FI_BCH = ['Dm','C','A#','F','Dm','F','C','F']

def harmonica(f, length):
    """Reedy free-reed tone: odd-heavy partials, breathy attack, slow vibrato fading in, soft release."""
    n = int(length*SR); t = tt(n)
    vib = 1 + .006*np.sin(2*np.pi*5.2*t) * np.minimum(t/.4, 1)
    ph = 2*np.pi*np.cumsum(f*vib)/SR
    s = np.sin(ph) + .5*np.sin(2*ph) + .45*np.sin(3*ph) + .18*np.sin(4*ph) + .15*np.sin(5*ph)
    s += band(rng.standard_normal(n), f, min(f*6, 9000)) * .06                     # breath
    env = np.minimum(t/.05, 1) * np.clip((length - t)/.12, 0, 1) * (1 - .15*np.exp(-t/.08))
    from scipy.signal import lfilter, butter
    return lfilter(*butter(2, min(5500, f*7)/(SR/2)), s) * env * .28

def triangle_ping():
    n = int(.9*SR); t = tt(n)
    return (np.sin(2*np.pi*3300*t) + .5*np.sin(2*np.pi*5100*t)) * np.exp(-t/.35) * .25

def findit_long(dur, shift=0):
    BEAT = .65; E = BEAT/2; BAR = 4*BEAT; SW = E*.16
    tr = Track(dur)
    CH = {'F': ('F2', ['F3','A3','C4']), 'Dm': ('D2', ['D3','F3','A3']), 'A#': ('A#1', ['D3','F3','A#3']), 'C': ('C2', ['E3','G3','C4']), 'Gm': ('G1', ['D3','G3','A#3'])}
    WALK = {'F': ['F2','A2','C3','A2'], 'Dm': ['D2','F2','A2','F2'], 'A#': ['A#1','D2','F2','D2'], 'C': ['C2','E2','G2','E2'], 'Gm': ['G1','A#1','D2','A#1']}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(FI_A, FI_ACH), (None, ['F','Dm','A#','C','F','Dm','Gm','C']), (FI_B, FI_BCH), (None, ['A#','F','Gm','C','Dm','A#','C','F'])]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'F'),(None,'C')] + body[:nb - 4] + [(FI_A[6], 'C'), ([('F5',8)], 'F')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ch3 = CH[ch]; fin = bi == last; fr = [freq(n, shift) for n in ch3]
        if not fin:
            for b, nm in enumerate(WALK[ch]): tr.add(pluck([freq(nm, shift)], .55), t0 + b*BEAT, -.05, .5)
            pat = [0, 2, 1, 2, 0, 2, 1, 2]
            for k, j in enumerate(pat): tr.add(pluck([fr[j]*2], .5), t0 + k*E + (SW if k % 2 else 0), .3, .15)
            if bi >= 2:
                for k in range(8): tr.add(brush_hit(), t0 + k*E + (SW if k % 2 else 0), .15, .045 if k % 2 else .07)
                tr.add(triangle_ping(), t0 + 3*BEAT, .5, .05)
        else:
            tr.add(pluck([freq(root, shift)], 2.0), t0, 0, .55)
            for f in fr: tr.add(pluck([f*2], 2.0), t0, .3, .2)
        if mel is None and not fin and bi >= 2 and bi % 2 == 0:
            tr.add(glock(fr[2]*4, .9), t0 + 2*BEAT, .35, .05)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = max(.4, ln*E*.95) + (1.4 if fin else 0)
                    tr.add(harmonica(f, L), t0 + p*E + (SW if p % 2 else 0), .1, .5)
                p += ln
    return tr.buf

# ---------- "Freddie the Fire Truck" (episode en11): cheerful little brass-band march in B♭ (2/4 feel) ----------
def siren(length=2.4):
    """Soft, friendly two-tone 'nee-naw' (gentle sine tones with a little vibrato, never shrill)."""
    n = int(length*SR); t = tt(n)
    f = np.where((t // .45) % 2 == 0, 740.0, 587.0) * (1 + .006*np.sin(2*np.pi*6*t))
    from scipy.signal import lfilter, butter
    f = lfilter(*butter(1, 30/(SR/2)), f)
    ph = 2*np.pi*np.cumsum(f)/SR
    s = np.sin(ph) + .25*np.sin(2*ph)
    return s * np.minimum(t/.2, 1) * np.clip((length - t)/.4, 0, 1) * .3
NAMED.update({'siren': siren})

def brass(f, length):
    """Mellow little brass section: saw-ish partials through a filter that opens on the attack (a soft 'bwah')."""
    n = int(length*SR); t = tt(n)
    ph = 2*np.pi*f*t*(1 + .003*np.sin(2*np.pi*5.5*t)*np.minimum(t/.3, 1))
    s = sum(np.sin(k*ph)/k for k in range(1, 9))
    s2 = sum(np.sin(k*ph*1.004)/k for k in range(1, 9))
    from scipy.signal import lfilter, butter
    bright = lfilter(*butter(2, min(6000, f*7)/(SR/2)), s + s2)
    dark = lfilter(*butter(2, min(2500, f*2.2)/(SR/2)), s + s2)
    a = np.exp(-t/.12)
    env = np.minimum(t/.03, 1) * np.clip((length - t)/.08, 0, 1)
    return (bright*a + dark*(1 - a)) * env * .12

def snare(accent=False):
    n = int(.25*SR); t = tt(n)
    nz = band(rng.standard_normal(n), 1800, 8000) * np.exp(-t/(.07 if accent else .045))
    body = np.sin(2*np.pi*190*t) * np.exp(-t/.03) * .6
    return (nz + body) * (.5 if accent else .3)

def bass_drum():
    n = int(.4*SR); t = tt(n)
    return np.sin(2*np.pi*np.cumsum(fcurve([(0, 110), (.08, 60), (.4, 50)], n))/SR) * np.exp(-t/.16) * .7

FT_A = [[('F4',1),('A#4',1),('D5',1),('F5',1)], [('D5',2),('A#4',2)], [('C5',1),('D5',1),('D#5',1),('C5',1)], [('A4',2),('F4',2)],
        [('G4',1),('A4',1),('A#4',1),('C5',1)], [('D5',2),('D#5',1),('D5',1)], [('C5',1),('A#4',1),('A4',1),('C5',1)], [('A#4',3),('-',1)]]
FT_ACH = ['A#','A#','F','F','D#','A#','F','A#']
FT_B = [[('D5',1),('D5',1),('D#5',1),('F5',1)], [('G5',2),('D#5',2)], [('F5',1),('D#5',1),('D5',1),('C5',1)], [('D5',2),('A#4',2)],
        [('C5',1),('C5',1),('D5',1),('D#5',1)], [('F5',2),('D5',2)], [('D#5',1),('D5',1),('C5',1),('A4',1)], [('A#4',3),('-',1)]]
FT_BCH = ['D#','D#','A#','A#','F','A#','F','A#']

def firetruck_long(dur, shift=0):
    BEAT = .5; BAR = 2*BEAT*2; E = BEAT     # 2 beats of 0.5 s = one 'half'; a phrase bar holds 4 eighth-ish steps of 0.5 s
    tr = Track(dur)
    CH = {'A#': ('A#1', ['D3','F3','A#3']), 'F': ('F1', ['C3','F3','A3']), 'D#': ('D#2', ['D#3','G3','A#3']), 'Gm': ('G1', ['D3','G3','A#3']), 'Cm': ('C2', ['C3','D#3','G3'])}
    FIFTH = {'A#': 'F2', 'F': 'C2', 'D#': 'A#1', 'Gm': 'D2', 'Cm': 'G1'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(FT_A, FT_ACH), (FT_B, FT_BCH), (None, ['A#','Gm','Cm','F','A#','Gm','F','A#']), (FT_A, FT_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'A#'),(None,'F')] + body[:nb - 4] + [(FT_A[6], 'F'), ([('A#4',4)], 'A#')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ch3 = CH[ch]; fin = bi == last; fr = [freq(n, shift) for n in ch3]
        if not fin:
            # oom-pah: tuba root / fifth on the beats, brass chord stabs on the off-beats
            for k in range(4):
                if k % 2 == 0: tr.add(tuba(freq(root if k == 0 else FIFTH[ch], shift), .4), t0 + k*E, -.05, .55)
                else:
                    for f in fr: tr.add(brass(f, .22), t0 + k*E, .25, .11)
            if bi >= 2:
                tr.add(bass_drum(), t0, 0, .35); tr.add(bass_drum(), t0 + 2*E, 0, .2)
                for k in range(4): tr.add(snare(k % 2 == 1), t0 + k*E, -.15, .11)
                if bi % 4 == 3: [tr.add(snare(), t0 + 3*E + j*E/4, -.15, .06 + .02*j) for j in range(4)]   # little roll into the next phrase
        else:
            tr.add(tuba(freq(root, shift), 2.0), t0, 0, .55)
            for f in fr: tr.add(brass(f, 1.8), t0, .25, .14)
            tr.add(bass_drum(), t0, 0, .4)
        if mel is None and not fin and bi >= 2:
            tr.add(glock(fr[2]*4, .8), t0 + E, .35, .06); tr.add(glock(fr[1]*4, .8), t0 + 3*E, .35, .05)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = max(.3, ln*E*.9) + (1.2 if fin else 0)
                    tr.add(brass(f, L), t0 + p*E, .05, .7)
                    if ln == 1 and not fin: tr.add(glock(f*2, .5), t0 + p*E, .4, .035)
                p += ln
    return tr.buf

# ---------- "10 Acorns for Squirrel" (learning counting #3): gentle 6/8 woodland jig in G – bassoon lead, marimba, pizzicato bass, woodblock ----------
def bassoon(f, length):
    """Warm, slightly nasal double-reed: strong 2nd/3rd partials, soft breathy onset, gentle vibrato."""
    n = int(length*SR); t = tt(n)
    vib = 1 + .004*np.sin(2*np.pi*5*t) * np.minimum(t/.3, 1)
    ph = 2*np.pi*np.cumsum(f*vib)/SR
    s = .6*np.sin(ph) + .9*np.sin(2*ph) + .55*np.sin(3*ph) + .3*np.sin(4*ph) + .15*np.sin(5*ph) + .08*np.sin(6*ph)
    from scipy.signal import lfilter, butter
    s = lfilter(*butter(2, min(4000, f*6)/(SR/2)), s) + band(rng.standard_normal(n), f*2, f*8) * .03
    env = np.minimum(t/.05, 1) * np.clip((length - t)/.1, 0, 1)
    return s * env * .2

AC_A = [[('D4',2),('G4',1),('B4',2),('A4',1)], [('G4',3),('D4',3)], [('E4',2),('G4',1),('C5',2),('B4',1)], [('A4',6)],
        [('B4',2),('C5',1),('D5',2),('B4',1)], [('C5',2),('A4',1),('E4',3)], [('D4',2),('F#4',1),('A4',2),('C5',1)], [('B4',3),('G4',3)]]
AC_ACH = ['G','G','C','D','G','Am','D','G']
AC_B = [[('B4',2),('A4',1),('G4',2),('B4',1)], [('A4',3),('E4',3)], [('C5',2),('B4',1),('A4',2),('C5',1)], [('B4',6)],
        [('E5',2),('D5',1),('C5',2),('E5',1)], [('D5',2),('B4',1),('G4',3)], [('A4',2),('B4',1),('C5',2),('A4',1)], [('G4',6)]]
AC_BCH = ['Em','Am','C','G','C','G','D','G']

def acorns_long(dur, shift=0):
    E = .25; BAR = 6*E
    tr = Track(dur)
    CH = {'G': ('G2', ['G3','B3','D4']), 'C': ('C3', ['G3','C4','E4']), 'D': ('D3', ['F#3','A3','D4']), 'Am': ('A2', ['A3','C4','E4']), 'Em': ('E2', ['G3','B3','E4'])}
    FIFTH = {'G': 'D3', 'C': 'G2', 'D': 'A2', 'Am': 'E3', 'Em': 'B2'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(AC_A, AC_ACH), (AC_B, AC_BCH), (None, ['C','G','Am','D','Em','C','D','G']), (AC_A, AC_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'G'),(None,'D')] + body[:nb - 4] + [(AC_A[6], 'D'), ([('G4',6)], 'G')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ch3 = CH[ch]; fin = bi == last; fr = [freq(n, shift) for n in ch3]
        if not fin:
            tr.add(pizz(freq(root, shift), .5), t0, -.1, .55); tr.add(pizz(freq(FIFTH[ch], shift), .45), t0 + 3*E, -.1, .45)
            for k in (1, 2, 4, 5):                                   # marimba chord pulses on the off-steps of each half bar
                for f in fr: tr.add(marimba(f*2, .4), t0 + k*E, .3 if k < 3 else -.3, .07)
            if bi >= 2:
                tr.add(woodblock(1.0), t0, .45, .12); tr.add(woodblock(1.35), t0 + 3*E, -.45, .09)
                if bi % 2: tr.add(shaker(), t0 + 5*E, .2, .12)
        else:
            tr.add(pizz(freq(root, shift), 1.5), t0, 0, .6)
            for f in fr: tr.add(marimba(f*2, 2.0), t0, .2, .12)
        if mel is None and not fin and bi >= 2:
            tr.add(marimba(fr[2]*4, .6), t0, .5, .08); tr.add(marimba(fr[1]*4, .6), t0 + 3*E, -.5, .07)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = max(.25, ln*E*.92) + (1.2 if fin else 0)
                    tr.add(bassoon(f, L), t0 + p*E, .05, .7)
                p += ln
    return tr.buf

# ---------- "Bubble Fun!" (episode en12, The Big Four): bouncy little toy-box polka in D, 2-feel at ~120 bpm –
# soft 'glass' lead (round sine with a tiny upward bloop on each note), toy piano on the off-beats, pizzicato bass on the beats,
# small water-drop 'bloop' percussion + shaker. The middle sections drop the lead for a lighter glockenspiel answer. ----------
BU_A = [[('A4',1),('D5',1),('F#5',2),('E5',1),('D5',1),('E5',2)], [('F#5',1),('A5',1),('G5',1),('F#5',1),('E5',4)],
        [('G4',1),('B4',1),('E5',2),('D5',1),('C#5',1),('D5',2)], [('E5',1),('F#5',1),('E5',1),('C#5',1),('A4',4)],
        [('A4',1),('D5',1),('F#5',2),('A5',2),('B5',2)], [('A5',1),('G5',1),('F#5',1),('G5',1),('B5',4)],
        [('A5',1),('F#5',1),('D5',1),('F#5',1),('E5',2),('C#5',2)], [('D5',4),('-',2),('A4',2)]]
BU_ACH = ['D','A','G','A','D','G','A','D']
BU_B = [[('B4',1),('C#5',1),('D5',2),('F#5',2),('D5',2)], [('E5',1),('F#5',1),('G5',2),('E5',4)],
        [('C#5',1),('D5',1),('E5',2),('A5',2),('G5',2)], [('F#5',2),('E5',2),('D5',4)],
        [('B4',1),('D5',1),('G5',2),('F#5',1),('E5',1),('D5',2)], [('C#5',1),('E5',1),('A5',2),('G5',2),('E5',2)],
        [('F#5',1),('G5',1),('A5',2),('E5',2),('C#5',2)], [('D5',6),('-',2)]]
BU_BCH = ['Bm','Em','A','D','G','A','A','D']

def glass_lead(f, length):
    """Round, bubbly lead: sine + soft 2nd partial, each note starts a few cents low and 'bloops' up; light fast vibrato."""
    n = int(length*SR); t = tt(n)
    bend = 1 - .03*np.exp(-t/.035)
    vib = 1 + .006*np.sin(2*np.pi*6.5*t) * np.clip((t - .15)/.2, 0, 1)
    ph = 2*np.pi*np.cumsum(f*bend*vib)/SR
    s = np.sin(ph) + .22*np.sin(2*ph) + .06*np.sin(3*ph)
    env = np.minimum(t/.015, 1) * np.exp(-t/max(.4, length*1.2)) * np.clip((length - t)/.06, 0, 1)
    return s * env * .5

def bloop(pitch=1.0):
    n = int(.14*SR); t = tt(n)
    return np.sin(2*np.pi*np.cumsum(500*pitch + 900*pitch*(t/.14))/SR) * np.exp(-t/.035) * .6

def bubbles_long(dur, shift=0):
    E = .25; BAR = 8*E
    tr = Track(dur)
    CH = {'D': ('D3', ['F#3','A3','D4']), 'A': ('A2', ['E3','A3','C#4']), 'G': ('G2', ['G3','B3','D4']), 'Bm': ('B2', ['F#3','B3','D4']), 'Em': ('E3', ['G3','B3','E4'])}
    FIFTH = {'D': 'A2', 'A': 'E3', 'G': 'D3', 'Bm': 'F#3', 'Em': 'B2'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(BU_A, BU_ACH), (BU_B, BU_BCH), (None, ['G','D','A','D','G','D','Em','A']), (BU_A, BU_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'D'),(None,'A')] + body[:nb - 4] + [(BU_A[6], 'A'), ([('D5',8)], 'D')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ch3 = CH[ch]; fin = bi == last; fr = [freq(n, shift) for n in ch3]
        if not fin:
            for b, nn in ((0, root), (4, FIFTH[ch])): tr.add(pizz(freq(nn, shift), .4), t0 + b*E, -.15, .55)
            for b in (2, 6):
                for f in fr: tr.add(toypiano(f*2, .3), t0 + b*E, .3, .09)
            if bi >= 2:
                tr.add(bloop(1.0), t0 + 3*E, .4, .1); tr.add(bloop(1.3), t0 + 7*E, -.4, .08)
                for k in (1, 3, 5, 7): tr.add(shaker(), t0 + k*E, .15, .07)
        else:
            tr.add(pizz(freq(root, shift), 1.5), t0, 0, .6)
            for f in fr: tr.add(toypiano(f*2, 2.0), t0, .2, .14)
        if mel is None and not fin and bi >= 2:
            for k, nn in enumerate([ch3[2], ch3[1], ch3[2], ch3[0]]): tr.add(glock(freq(nn, shift)*4, .5), t0 + k*2*E + E, .35, .08)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = max(.22, ln*E*.95) + (1.4 if fin else 0)
                    tr.add(glass_lead(f, L), t0 + p*E, .05, .6)
                p += ln
    return tr.buf

# ---------- "Food ABC Picnic" (learning #7, The Big Four): easy, sunny swing in B-flat, ~100 bpm –
# soft muted-trumpet lead (cup-mute: nasal, buzzy, gentle), electric-piano comp on 2 and 4, walking upright bass (pizz),
# brushes + a soft cowbell tap. The middle sections leave out the lead so the letter lines stay clear. ----------
FA_A = [[('D5',2),('F5',1),('G5',1),('A#5',2),('A5',2)], [('G5',3),('F5',1),('D5',4)], [('C5',2),('D#5',1),('F5',1),('G5',2),('F5',2)], [('D5',6),('-',2)],
        [('D5',2),('F5',1),('A#5',1),('D6',2),('C6',2)], [('A#5',2),('G5',2),('D#5',4)], [('F5',2),('G5',1),('F5',1),('D5',2),('C5',2)], [('A#4',6),('-',2)]]
FA_ACH = ['A#','Gm','Cm','F','A#','D#','F','A#']
FA_B = [[('F5',2),('G5',2),('A5',2),('A#5',2)], [('C6',3),('A#5',1),('G5',4)], [('D#5',2),('F5',2),('G5',2),('A#5',2)], [('A5',6),('-',2)],
        [('A#5',2),('A5',2),('G5',2),('F5',2)], [('D#5',3),('D5',1),('C5',4)], [('D5',2),('F5',2),('A5',2),('C6',2)], [('A#5',6),('-',2)]]
FA_BCH = ['D#','Cm','D#','F','Gm','Cm','F','A#']

def muted_trumpet(f, length):
    n = int(length*SR); t = tt(n)
    vib = 1 + .005*np.sin(2*np.pi*5.2*t) * np.clip((t - .18)/.25, 0, 1)
    ph = 2*np.pi*np.cumsum(f*vib)/SR
    s = sum(np.sin(k*ph) / k**.7 for k in range(1, 9))
    from scipy.signal import lfilter, butter
    s = lfilter(*butter(2, [min(f*1.5, 6000)/(SR/2), min(f*7, 15000)/(SR/2)], btype='band'), s)
    env = np.minimum(t/.03, 1) * (1 - .25*np.minimum(t/.4, 1)) * np.clip((length - t)/.08, 0, 1)
    return s * env * .5

def cowbell_soft():
    n = int(.25*SR); t = tt(n)
    return (np.sin(2*np.pi*560*t) + .6*np.sin(2*np.pi*835*t)) * np.exp(-t/.06) * .4

def foodabc_long(dur, shift=0):
    BEAT = .6; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'A#': ('A#2', ['D3','F3','A3']), 'Gm': ('G2', ['D3','F3','A#3']), 'Cm': ('C3', ['D#3','G3','A#3']), 'F': ('F2', ['D#3','A3','C4']), 'D#': ('D#2', ['D3','G3','A#3'])}
    WALK = {'A#': ['A#2','D3','F3','A2'], 'Gm': ['G2','A#2','D3','F#2'], 'Cm': ['C3','D#3','G2','E2'], 'F': ['F2','A2','C3','E2'], 'D#': ['D#2','G2','A#2','A2']}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(FA_A, FA_ACH), (None, ['A#','Gm','Cm','F','D#','F','A#','F']), (FA_B, FA_BCH), (None, ['A#','Gm','Cm','F','A#','D#','F','A#'])]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'A#'),(None,'F')] + body[:nb - 4] + [(FA_A[6], 'F'), ([('A#4',8)], 'A#')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ch3 = CH[ch]; fin = bi == last; fr = [freq(n, shift) for n in ch3]
        if not fin:
            for b, nn in enumerate(WALK[ch]): tr.add(pizz(freq(nn, shift), .5), t0 + b*BEAT, -.1, .5)
            for b in (1, 3): tr.add(epiano(fr, .35), t0 + b*BEAT + (.06 if b == 3 else 0), .3, .35)
            if bi >= 2:
                for k in range(8): tr.add(brush_hit(), t0 + k*E + (.05 if k % 2 else 0), .2, .05 if k % 2 else .08)
                if bi % 2 == 0: tr.add(cowbell_soft(), t0 + 3*BEAT + E + .05, .45, .06)
        else:
            tr.add(pizz(freq(root, shift), 1.6), t0, 0, .6); tr.add(epiano(fr, 2.0), t0, .3, .4)
        if mel is None and not fin and bi >= 2:
            tr.add(vibes([fr[2]*2], .8), t0 + E, .35, .12); tr.add(vibes([fr[1]*2], .8), t0 + 2*BEAT + E, -.35, .1)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = max(.3, ln*E*.95) + (1.2 if fin else 0)
                    tr.add(muted_trumpet(f, L), t0 + p*E + (.04 if p % 2 else 0), .05, .55)
                p += ln
    return tr.buf

# ---------- "10 Twinkling Stars" (learning counting #4, The Big Four, bedtime): slow French-horn lullaby in F, 6/8 (~67 bpm dotted) –
# warm horn lead, nylon-guitar arpeggios on every eighth, soft bass on 1 and 4, a quiet string pad under the B-section,
# a triangle ping every second bar. No drums: calm and sleepy. The middle sections leave out the horn (guitar + celesta answers). ----------
ST_A = [[('C5',2),('A4',1),('F4',2),('A4',1)], [('G4',3),('C4',3)], [('D4',2),('F4',1),('A#4',2),('A4',1)], [('G4',6)],
        [('C5',2),('D5',1),('C5',2),('A4',1)], [('A#4',2),('G4',1),('E4',3)], [('F4',2),('G4',1),('A4',2),('G4',1)], [('F4',6)]]
ST_ACH = ['F','C','A#','C','F','C','A#','F']
ST_B = [[('A4',2),('C5',1),('F5',2),('E5',1)], [('D5',3),('A4',3)], [('A#4',2),('D5',1),('G5',2),('F5',1)], [('E5',6)],
        [('F5',2),('E5',1),('D5',2),('C5',1)], [('A#4',2),('A4',1),('G4',3)], [('A4',2),('A#4',1),('G4',2),('E4',1)], [('F4',6)]]
ST_BCH = ['F','Dm','Gm','C','Dm','Gm','C','F']

def french_horn(f, length):
    """Round, mellow horn: soft swell, strong fundamental, few upper partials (low-passed), slow gentle vibrato."""
    n = int(length*SR); t = tt(n)
    vib = 1 + .003*np.sin(2*np.pi*4.6*t) * np.clip((t - .25)/.3, 0, 1)
    ph = 2*np.pi*np.cumsum(f*vib)/SR
    s = np.sin(ph) + .55*np.sin(2*ph) + .3*np.sin(3*ph) + .14*np.sin(4*ph) + .06*np.sin(5*ph)
    from scipy.signal import lfilter, butter
    s = lfilter(*butter(2, min(f*4.5, 3500)/(SR/2)), s)
    env = np.minimum(t/.09, 1)**1.5 * (1 - .15*np.minimum(t/.8, 1)) * np.clip((length - t)/.15, 0, 1)
    return s * env * .45

def stars_long(dur, shift=0):
    E = .3; BAR = 6*E
    tr = Track(dur)
    CH = {'F': ('F2', ['F3','A3','C4']), 'C': ('C2', ['G3','C4','E4']), 'A#': ('A#1', ['F3','A#3','D4']), 'Dm': ('D2', ['F3','A3','D4']), 'Gm': ('G2', ['G3','A#3','D4'])}
    FIFTH = {'F': 'C3', 'C': 'G2', 'A#': 'F2', 'Dm': 'A2', 'Gm': 'D3'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(ST_A, ST_ACH), (None, ['F','Dm','A#','C','F','Gm','C','F']), (ST_B, ST_BCH), (ST_A, ST_ACH), (None, ['A#','F','Gm','C','Dm','A#','C','F'])]
    while len(body) < nb - 4:
        m, c = cyc[i % 5]; body += [(mm, cc, m is ST_B) for mm, cc in zip(m if m else [None]*8, c)]; i += 1
    song = [(None,'F',False),(None,'C',False)] + body[:nb - 4] + [(ST_A[6], 'A#', False), ([('F4',6)], 'F', False)]
    last = len(song) - 1
    for bi, (mel, ch, pad) in enumerate(song):
        t0 = bi*BAR; root, ch3 = CH[ch]; fin = bi == last; fr = [freq(n, shift) for n in ch3]
        if not fin:
            tr.add(soft_bass(freq(root, shift), 1.0), t0, -.05, .45); tr.add(soft_bass(freq(FIFTH[ch], shift), .8), t0 + 3*E, -.05, .3)
            for k, idx in enumerate([0, 1, 2, 1, 2, 1]): tr.add(nylon([fr[idx]], .7), t0 + k*E, -.3 if k % 2 else .3, .32 if k == 0 else .24)
            if pad: tr.add(string_pad(fr, BAR + .3), t0, 0, .5)
            if bi % 2 == 0 and bi >= 2: tr.add(triangle_ping(), t0, .5, .05)
        else:
            tr.add(soft_bass(freq(root, shift), 2.5), t0, 0, .5); tr.add(nylon(fr, 3.0), t0, 0, .45); tr.add(string_pad(fr, 3.0), t0, 0, .5)
            tr.add(triangle_ping(), t0 + .05, .4, .06)
        if mel is None and not fin and bi >= 2:
            tr.add(celesta(fr[2]*2, 1.2), t0 + 2*E, .4, .1); tr.add(celesta(fr[1]*2, 1.2), t0 + 5*E, -.4, .08)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = max(.3, ln*E*.97) + (1.5 if fin else .05)
                    tr.add(french_horn(f, L), t0 + p*E, .05, .62)
                p += ln
    return tr.buf

# ---------- "Can You Find It? Shapes" (learning #9, The Big Four, savanna): gentle highlife lilt in E major, 4/4 ~104 bpm –
# soft oboe lead (double-reed: nasal, warm, light vibrato), hammered-dulcimer arpeggios (struck strings, bright shimmer, light chorus),
# plucked upright bass on 1 and the 'and' of 2 (highlife bass figure), udu clay-pot 'bloop' on 2 and 4 + a soft shaker on the eighths.
# The middle 'thinking' sections drop the oboe so the 3-dot pauses stay quiet (dulcimer + a few soft udu taps only). ----------
SH_A = [[('B4',2),('E5',2),('G#5',3),('F#5',1)], [('E5',2),('C#5',2),('B4',4)], [('A4',2),('C#5',2),('E5',2),('F#5',2)], [('G#5',3),('F#5',1),('E5',2),('-',2)],
        [('B4',2),('E5',2),('G#5',2),('B5',2)], [('A5',3),('G#5',1),('F#5',4)], [('E5',2),('F#5',2),('G#5',2),('D#5',2)], [('E5',6),('-',2)]]
SH_ACH = ['E','C#m','A','E','E','F#m','B','E']
SH_B = [[('C#5',2),('E5',2),('A5',4)], [('G#5',2),('E5',2),('B4',4)], [('A4',2),('B4',2),('C#5',2),('E5',2)], [('F#5',6),('-',2)],
        [('G#5',2),('F#5',2),('E5',2),('G#5',2)], [('A5',3),('F#5',1),('C#5',4)], [('B4',2),('D#5',2),('F#5',2),('A5',2)], [('G#5',6),('-',2)]]
SH_BCH = ['A','E','A','B','E','F#m','B','E']

def oboe(f, length):
    """Soft double-reed tone: strong 2nd-4th partials (nasal), gentle formant, slow vibrato fading in, breathy onset."""
    n = int(length*SR); t = tt(n)
    vib = 1 + .005*np.sin(2*np.pi*5.4*t) * np.clip((t - .15)/.35, 0, 1)
    ph = 2*np.pi*np.cumsum(f*vib)/SR
    s = .7*np.sin(ph) + .9*np.sin(2*ph) + .65*np.sin(3*ph) + .45*np.sin(4*ph) + .2*np.sin(5*ph) + .1*np.sin(6*ph)
    s += band(rng.standard_normal(n), f*2, min(f*8, 9000)) * .04 * np.exp(-t/.08)
    from scipy.signal import lfilter, butter
    s = lfilter(*butter(2, min(f*5, 4200)/(SR/2)), s)
    env = np.minimum(t/.06, 1) * np.clip((length - t)/.1, 0, 1) * (1 - .12*np.minimum(t/.6, 1))
    return s * env * .22

def dulcimer(f, length=.9):
    """Hammered dulcimer: a pair of slightly detuned struck strings, bright inharmonic-ish partials decaying fast, soft hammer thump."""
    n = int(length*SR); t = tt(n); out = np.zeros(n)
    for det in (1.0, 1.0035):
        for k in range(1, 7):
            out += np.sin(2*np.pi*f*det*k*(1 + .0006*k*k)*t) * np.exp(-t*(2.2 + k*1.6)) / k**1.1
    out += band(rng.standard_normal(n), 800, 3000) * np.exp(-t/.006) * .3
    return out * np.minimum(t/.0015, 1) * .2

def udu(pitch=1.0):
    """Clay-pot drum: a soft low 'bloop' with a quick downward pitch bend."""
    n = int(.35*SR); t = tt(n)
    f = 180*pitch*(1 + .5*np.exp(-t/.03))
    return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-t/.11) * np.minimum(t/.004, 1) * .5

def shapehunt_long(dur, shift=0):
    BEAT = .577; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'E': ('E2', ['E4','G#4','B4']), 'A': ('A1', ['E4','A4','C#5']), 'B': ('B1', ['D#4','F#4','B4']), 'C#m': ('C#2', ['E4','G#4','C#5']),
          'F#m': ('F#1', ['F#4','A4','C#5'])}
    FIFTH = {'E': 'B1', 'A': 'E2', 'B': 'F#2', 'C#m': 'G#1', 'F#m': 'C#2'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(SH_A, SH_ACH), (None, ['E','C#m','A','B','E','A','F#m','B']), (SH_B, SH_BCH), (None, ['A','E','F#m','B','C#m','A','B','E'])]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'E'),(None,'B')] + body[:nb - 4] + [(SH_A[6], 'B'), ([('E5',8)], 'E')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ch3 = CH[ch]; fin = bi == last; fr = [freq(n, shift) for n in ch3]
        quiet = mel is None
        if not fin:
            # highlife bass figure: 1, and-of-2, 3 (fifth), 4
            for pos, nm, g in [(0, root, .55), (3, root, .4), (4, FIFTH[ch], .45), (6, root, .35)]:
                tr.add(pizz(freq(nm, shift), .5), t0 + pos*E, -.05, g)
            # dulcimer: rolling arpeggio on the eighths (lighter in the quiet sections)
            pat = [0, 1, 2, 1, 0, 2, 1, 2]
            for k, j in enumerate(pat):
                tr.add(dulcimer(fr[j], .9), t0 + k*E, .35 if k % 2 else -.25, (.2 if k % 2 else .26) * (.8 if quiet else 1))
            if bi >= 2:
                for b in (1, 3): tr.add(udu(1.0 if b == 1 else 1.25), t0 + b*BEAT, -.3, .16 if quiet else .22)
                if not quiet:
                    for k in range(8): tr.add(shaker(), t0 + k*E, .45, .05 if k % 2 else .08)
        else:
            tr.add(pizz(freq(root, shift), 1.5), t0, 0, .55)
            for f in fr: tr.add(dulcimer(f, 2.5), t0, 0, .3)
            tr.add(udu(1.0), t0, -.3, .2)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = max(.35, ln*E*.95) + (1.4 if fin else 0)
                    tr.add(oboe(f, L), t0 + p*E, .08, .55)
                p += ln
    return tr.buf

# ---------- "Vehicle ABC" (learning ABC #4, Little Truck Toet in town): happy little town-drive in D major, 4/4 ~100 bpm –
# melodica lead (free reed: two slightly detuned reeds, bright but low-passed), ukulele down-up strums (Karplus-Strong plucks),
# boom-chick upright bass (root on 1, fifth on 3), woodblock 'clip-clop' on the off-beats + soft brushes from bar 3.
# Every other 8-bar section leaves out the melodica (ukulele + a few glockenspiel answers) so Toet's letters stay clear. ----------
VA_A = [[('F#5',2),('A5',2),('D6',3),('B5',1)], [('A5',2),('F#5',2),('E5',4)], [('G5',2),('B5',2),('E5',2),('G5',2)], [('F#5',6),('-',2)],
        [('D5',2),('F#5',2),('A5',2),('D6',2)], [('C#6',3),('B5',1),('A5',4)], [('G5',2),('E5',2),('C#5',2),('E5',2)], [('D5',6),('-',2)]]
VA_ACH = ['D','D','G','D','D','A','A','D']
VA_B = [[('B5',2),('A5',2),('G5',2),('B5',2)], [('A5',3),('F#5',1),('D5',4)], [('E5',2),('G5',2),('B5',2),('G5',2)], [('A5',6),('-',2)],
        [('D6',2),('C#6',2),('B5',2),('A5',2)], [('G5',3),('B5',1),('F#5',4)], [('E5',2),('F#5',2),('G5',2),('C#5',2)], [('D5',6),('-',2)]]
VA_BCH = ['G','D','Em','A','D','G','A','D']

def melodica(f, length):
    n = int(length*SR); t = tt(n); s = np.zeros(n)
    for det in (1.0, 1.003):
        ph = 2*np.pi*f*det*t
        s += sum(np.sin(k*ph) * (1/k if k % 2 else .55/k) for k in range(1, 10))
    s += band(rng.standard_normal(n), f, min(f*6, 9000)) * .05 * np.exp(-t/.06)
    from scipy.signal import lfilter, butter
    s = lfilter(*butter(2, min(f*4, 5000)/(SR/2)), s)
    env = np.minimum(t/.025, 1) * (1 - .18*np.minimum(t/.5, 1)) * np.clip((length - t)/.06, 0, 1)
    return s * env * .16

def uke(freqs, length=.5, up=False):
    """Ukulele strum: Karplus-Strong plucked nylon strings, a few ms apart (down or up stroke)."""
    n = int(length*SR); out = np.zeros(n)
    order = list(freqs)[::-1] if up else list(freqs)
    for i, f in enumerate(order):
        p = max(2, int(SR/f)); buf = rng.uniform(-1, 1, p); y = np.zeros(n)
        for k in range(n):
            y[k] = buf[k % p]; buf[k % p] = .5*(buf[k % p] + buf[(k+1) % p]) * .994
        j = int(i*.012*SR); seg = y[:n-j]; out[j:] += seg * (.8 if up else 1)
    return out * np.clip((length - tt(n))/.05, 0, 1) * .22

def vehicleabc_long(dur, shift=0):
    BEAT = .6; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'D': ('D2', ['D4','F#4','A4','D5']), 'G': ('G2', ['D4','G4','B4','D5']), 'A': ('A2', ['C#4','E4','A4','C#5']), 'Em': ('E2', ['E4','G4','B4','E5'])}
    FIFTH = {'D': 'A2', 'G': 'D3', 'A': 'E2', 'Em': 'B2'}
    cache = {}
    def strum(ch, up, L):
        key = (ch, up, L)
        if key not in cache: cache[key] = uke([freq(nn, shift) for nn in CH[ch][1]], L, up)
        return cache[key]
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(VA_A, VA_ACH), (None, ['D','G','A','D','G','D','A','D']), (VA_B, VA_BCH), (None, ['G','D','Em','A','D','G','A','D'])]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'D'),(None,'A')] + body[:nb - 4] + [(VA_A[6], 'A'), ([('D5',8)], 'D')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ch4 = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in ch4]
        if not fin:
            tr.add(pizz(freq(root, shift), .5), t0, -.1, .55); tr.add(pizz(freq(FIFTH[ch], shift), .5), t0 + 2*BEAT, -.1, .45)
            # strum pattern: D . D U . U D U
            for pos, up in [(0, False), (2, False), (3, True), (5, True), (6, False), (7, True)]:
                tr.add(strum(ch, up, .55), t0 + pos*E, .3 if up else -.25, .3 if pos in (0, 2) else .22)
            if bi >= 2:
                for b in (1, 3): tr.add(woodblock(1.0 if b == 1 else 1.18), t0 + b*BEAT + E, .45, .08)
                for k in range(8): tr.add(brush_hit(), t0 + k*E, -.2, .04 if k % 2 else .06)
        else:
            tr.add(pizz(freq(root, shift), 1.6), t0, 0, .6); tr.add(uke(fr, 2.5), t0, 0, .45)
        if mel is None and not fin and bi >= 2:
            tr.add(vibes([fr[2]*2], .8), t0 + E, .35, .1); tr.add(vibes([fr[1]*2], .8), t0 + 2*BEAT + E, -.35, .08)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = max(.3, ln*E*.92) + (1.2 if fin else 0)
                    tr.add(melodica(f, L), t0 + p*E + (.03 if p % 2 else 0), .1, .5)
                p += ln
    return tr.buf

# ---------- "Dottie the Digger" (episode en13): folk stomp in A, 4/4 ~120 bpm – mandolin lead (tremolo on long notes), upright bass,
# ---------- felt-piano off-beat chords, cajón (low thump + slap), foot stomps on 1/3, soft claps on 4 ----------
DG_A = [[('E5',1),('A5',1),('C#6',2),('B5',1),('A5',1),('F#5',2)], [('E5',2),('C#5',1),('E5',1),('A5',4)],
        [('D5',1),('F#5',1),('A5',2),('B5',1),('A5',1),('F#5',2)], [('E5',2),('G#5',1),('A5',1),('B5',4)],
        [('C#6',1),('B5',1),('A5',1),('C#6',1),('E6',2),('C#6',2)], [('D6',2),('B5',1),('A5',1),('F#5',4)],
        [('E5',1),('F#5',1),('A5',1),('B5',1),('C#6',2),('B5',2)], [('A5',6),('-',2)]]
DG_ACH = ['A','A','D','E','A','D','E','A']
DG_B = [[('F#5',2),('A5',2),('C#6',2),('A5',2)], [('B5',3),('A5',1),('F#5',4)], [('D5',2),('F#5',2),('A5',2),('D6',2)], [('C#6',3),('B5',1),('A5',4)],
        [('F#5',1),('G#5',1),('A5',2),('C#6',2),('E6',2)], [('D6',2),('C#6',2),('B5',4)], [('A5',1),('B5',1),('C#6',1),('B5',1),('A5',2),('G#5',2)], [('A5',4),('E5',2),('A5',2)]]
DG_BCH = ['F#m','F#m','D','A','F#m','D','E','A']

def mandolin(f, length):
    """Bright double-course pluck; long notes get a tremolo (repeated picks)."""
    n = int(length*SR); out = np.zeros(n)
    step = .075 if length > .55 else length
    k = 0
    while k*step < length - .02:
        m = int(min(.6, length - k*step)*SR); t = tt(m); g = 1.0 if k == 0 else .55
        s = sum((np.sin(2*np.pi*f*h*t) + np.sin(2*np.pi*f*1.0025*h*t)) * np.exp(-t*(5 + h*2.5)) / h for h in range(1, 7))
        s *= np.minimum(t/.002, 1); i = int(k*step*SR); out[i:i+m] += s[:n-i] * g; k += 1
    return out * np.clip((length - tt(n))/.04, 0, 1) * .16

def felt_chord(freqs, length=.3):
    n = int(length*SR); t = tt(n)
    return sum(np.sin(2*np.pi*f*t) + .25*np.sin(4*np.pi*f*t)*np.exp(-t/.08) for f in freqs) * np.exp(-t/.25) * np.minimum(t/.004, 1) * np.clip((length - t)/.03, 0, 1) / len(freqs)

def cajon(slap=False):
    n = int(.3*SR); t = tt(n)
    if slap: return band(rng.standard_normal(n), 900, 5000) * np.exp(-t/.04) * .5 + np.sin(2*np.pi*190*t) * np.exp(-t/.05) * .3
    return np.sin(2*np.pi*np.cumsum(70 + 50*np.exp(-t/.02))/SR) * np.exp(-t/.12) + band(rng.standard_normal(n), 100, 600) * np.exp(-t/.02) * .3

def stomp():
    n = int(.35*SR); t = tt(n)
    return np.sin(2*np.pi*np.cumsum(55 + 30*np.exp(-t/.03))/SR) * np.exp(-t/.1) * .8 + band(rng.standard_normal(n), 200, 1800) * np.exp(-t/.025) * .35

def digger_long(dur, shift=0):
    BEAT = .5; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'A': ('A2', ['C#4','E4','A4']), 'D': ('D3', ['D4','F#4','A4']), 'E': ('E2', ['B3','E4','G#4']), 'F#m': ('F#2', ['C#4','F#4','A4'])}
    FIFTH = {'A': 'E3', 'D': 'A2', 'E': 'B2', 'F#m': 'C#3'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(DG_A, DG_ACH), (DG_B, DG_BCH), (DG_A, DG_ACH), (None, ['D','A','E','A','F#m','D','E','E'])]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'A'),(None,'E')] + body[:nb - 4] + [(DG_A[6], 'E'), ([('A5',8)], 'A')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]
        if not fin:
            for b, nn in enumerate([root, FIFTH[ch], root, FIFTH[ch]]): tr.add(pizz(freq(nn, shift), .45), t0 + b*BEAT, -.05, .6)
            for b in range(4): tr.add(felt_chord(fr, .28), t0 + b*BEAT + E, -.3, .32)
            if bi >= 2:
                for b in (0, 2): tr.add(stomp(), t0 + b*BEAT, 0, .28)
                for p in (0, 3, 4): tr.add(cajon(), t0 + p*E, .1, .24)
                for p in (2, 6): tr.add(cajon(True), t0 + p*E, .2, .3)
                tr.add(clap(), t0 + 3*BEAT, .15, .18)
                for k in range(8): tr.add(shaker(), t0 + k*E, .5, .18 if k % 2 else .1)
        else:
            tr.add(pizz(freq(root, shift), 1.6), t0, 0, .65); tr.add(felt_chord(fr, 2.0), t0, -.3, .45); tr.add(stomp(), t0, 0, .45)
        if mel is None and not fin and bi >= 2:
            for k, nn in enumerate([tri[0], tri[1], tri[2], tri[1]]): tr.add(mandolin(freq(nn, shift + 12), .3), t0 + k*BEAT + E, .35, .3)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*.95 + (1.4 if fin else 0)
                    tr.add(mandolin(f, L), t0 + p*E, .1, .75)
                p += ln
    return tr.buf

# ---------- "Toet's Color Mixing" (learning): gentle bouncy 4/4 in E-flat ~96 bpm – xylophone lead doubled softly by a celesta-like bell,
# ---------- harp arpeggios, round pizzicato bass, soft 'splash' brushes on 2/4, tiny finger cymbal every 2 bars ----------
CM_A = [[('G5',2),('A#5',2),('D#6',3),('D6',1)], [('C6',2),('A#5',2),('G5',4)], [('G#5',2),('C6',2),('D#6',2),('F6',2)], [('D6',6),('-',2)],
        [('D#6',1),('D6',1),('C6',1),('A#5',1),('G5',2),('A#5',2)], [('C6',2),('G#5',2),('F5',4)], [('F5',1),('G5',1),('G#5',1),('A#5',1),('D6',2),('C6',2)], [('A#5',6),('-',2)]]
CM_ACH = ['D#','Cm','G#','A#','D#','Fm','A#','D#']
CM_B = [[('C6',3),('A#5',1),('G5',2),('C6',2)], [('A#5',3),('G#5',1),('G5',4)], [('F5',2),('G#5',2),('C6',2),('G#5',2)], [('A#5',6),('-',2)],
        [('G5',2),('A#5',2),('D#6',2),('G6',2)], [('F6',2),('D#6',2),('C6',4)], [('G#5',2),('C6',2),('A#5',2),('D6',2)], [('D#6',6),('-',2)]]
CM_BCH = ['Cm','D#','Fm','A#','D#','G#','A#','D#']

def xylo_lead(f, length):
    n = int(length*SR); t = tt(n)
    s = np.sin(2*np.pi*f*t) * np.exp(-t/.28) + .5*np.sin(2*np.pi*3.93*f*t) * np.exp(-t/.05) + .2*np.sin(2*np.pi*9.4*f*t) * np.exp(-t/.015)
    return s * np.minimum(t/.001, 1) * np.clip((length - t)/.03, 0, 1) * .5

def bell_soft(f, length):
    n = int(length*SR); t = tt(n)
    return (np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*2.76*f*t)*np.exp(-t/.2)) * np.exp(-t/1.1) * np.minimum(t/.003, 1) * np.clip((length - t)/.05, 0, 1) * .4

def harp_note(f, length=.9):
    n = int(length*SR); t = tt(n)
    return (np.sin(2*np.pi*f*t) + .3*np.sin(4*np.pi*f*t)*np.exp(-t/.3)) * np.exp(-t/.9) * np.minimum(t/.004, 1) * np.clip((length - t)/.05, 0, 1) * .5

def finger_cymbal():
    n = int(1.5*SR); t = tt(n)
    return sum(np.sin(2*np.pi*f*t) for f in (2960, 4410, 6230)) * np.exp(-t/.5) * np.minimum(t/.001, 1) * .12

def colormix_long(dur, shift=0):
    BEAT = .625; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'D#': ('D#2', ['D#4','G4','A#4']), 'Cm': ('C3', ['C4','D#4','G4']), 'G#': ('G#2', ['C4','D#4','G#4']), 'A#': ('A#2', ['D4','F4','A#4']),
          'Fm': ('F2', ['C4','F4','G#4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(CM_A, CM_ACH), (None, ['D#','G#','A#','D#','Cm','Fm','A#','A#']), (CM_B, CM_BCH), (None, ['G#','D#','Fm','A#','D#','Cm','A#','D#'])]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'D#'),(None,'A#')] + body[:nb - 4] + [(CM_A[6], 'A#'), ([('D#6',8)], 'D#')]
    last = len(song) - 1
    ARP = [0, 1, 2, 1, 2, 1, 0, 1]
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if not fin:
            for b, m in enumerate([1, 1.5, 1, 1.5]): tr.add(pizz(rf*m, .5), t0 + b*BEAT, -.05, .55)
            for p in range(8): tr.add(harp_note(fr[ARP[p]]*(2 if p in (2, 4) else 1), .8), t0 + p*E, -.35, .2)
            if bi >= 2:
                for b in (1, 3): tr.add(brush_hit(), t0 + b*BEAT, .3, .35)
                for p in range(8): tr.add(shaker(), t0 + p*E, .5, .12 if p % 2 else .07)
                if bi % 2 == 0: tr.add(finger_cymbal(), t0, .4, .5)
        else:
            tr.add(pizz(rf, 1.6), t0, 0, .6)
            for k, f in enumerate(fr + [fr[0]*2]): tr.add(harp_note(f, 2.4), t0 + k*.08, -.3, .35)
        if mel is None and not fin and bi >= 2:
            for k, nn in enumerate([tri[2], tri[1], tri[0], tri[1]]): tr.add(bell_soft(freq(nn, shift + 12), 1.0), t0 + k*BEAT + E, .3, .22)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E + (1.6 if fin else .25)
                    tr.add(xylo_lead(f, L), t0 + p*E, .1, .75); tr.add(bell_soft(f, L + .4), t0 + p*E, -.1, .18)
                p += ln
    return tr.buf

# ---------- "Leaf Pile!" (episode en14, The Big Four, autumn): swaying autumn waltz in F, 3/4 ~138 bpm – warm flugelhorn lead,
# ---------- guitar oom-pah-pah (bass on 1, two soft chord plucks on 2+3), glockenspiel sparkles at phrase ends, dry 'leaf rustle' shaker ----------
LP_A = [[('C5',2),('F5',2),('A5',2)], [('G5',3),('F5',1),('E5',2)], [('G5',2),('A#5',2),('G5',2)], [('A5',4),('-',2)],
        [('D5',2),('F5',2),('A#5',2)], [('A5',3),('G5',1),('F5',2)], [('E5',2),('G5',2),('A#5',2)], [('F5',4),('-',2)]]
LP_ACH = ['F','C','C7','F','Bb','F','C7','F']
LP_B = [[('D6',3),('C6',1),('A5',2)], [('A#5',3),('A5',1),('F5',2)], [('A5',2),('C6',2),('A5',2)], [('G5',4),('-',2)],
        [('F5',2),('A5',2),('D6',2)], [('D6',2),('C6',2),('A#5',2)], [('A5',2),('G5',2),('E5',2)], [('F5',4),('-',2)]]
LP_BCH = ['Dm','Bb','F','C','Dm','Bb','C7','F']

def flugelhorn(f, length):
    """Warm, round brass: soft attack, few odd/even harmonics, gentle vibrato that grows on long notes."""
    n = int(length*SR); t = tt(n)
    vib = 1 + .004*np.sin(2*np.pi*5.2*t)*np.minimum(t/.4, 1)
    ph = 2*np.pi*f*np.cumsum(vib)/SR
    s = np.sin(ph) + .45*np.sin(2*ph) + .18*np.sin(3*ph) + .06*np.sin(4*ph)
    env = np.minimum(t/.05, 1) * (.85 + .15*np.exp(-t/.15)) * np.clip((length - t)/.08, 0, 1)
    return band(s * env, 150, 4200) * .3

def leaf_rustle():
    n = int(.18*SR); t = tt(n)
    return band(rng.standard_normal(n), 1800, 9000) * np.minimum(t/.02, 1) * np.exp(-t/.05) * .45

def leafpile_long(dur, shift=0):
    BEAT = .435; E = BEAT/2; BAR = 3*BEAT
    tr = Track(dur)
    CH = {'F': ('F2', ['A3','C4','F4']), 'C': ('C3', ['G3','C4','E4']), 'C7': ('C3', ['G3','A#3','E4']), 'Bb': ('A#2', ['A#3','D4','F4']),
          'Dm': ('D3', ['A3','D4','F4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(LP_A, LP_ACH), (LP_B, LP_BCH), (LP_A, LP_ACH), (None, ['F','Dm','Bb','C','F','Dm','C7','C7'])]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'F'),(None,'C7')] + body[:nb - 4] + [(LP_A[6], 'C7'), ([('F5',6)], 'F')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if not fin:
            tr.add(pizz(rf, .6), t0, -.05, .65)
            for b in (1, 2): tr.add(pluck(fr, .32), t0 + b*BEAT, -.3, .38)
            if bi >= 2:
                tr.add(leaf_rustle(), t0, .45, .3)
                for b in (1, 2): tr.add(leaf_rustle(), t0 + b*BEAT, .45, .14)
            if bi % 4 == 3: tr.add(glock(fr[2]*2, 1.0), t0 + 2*BEAT, .35, .18)
        else:
            tr.add(pizz(rf, 1.8), t0, 0, .7); tr.add(pluck(fr + [fr[0]*2], 2.2), t0, -.3, .45); tr.add(glock(fr[0]*2, 2.0), t0 + .1, .35, .25)
        if mel is None and not fin and bi >= 2:
            for k, nn in enumerate([tri[2], tri[1], tri[2]]): tr.add(glock(freq(nn, shift), .6), t0 + k*BEAT + E, .35, .12)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*.94 + (1.6 if fin else 0)
                    tr.add(flugelhorn(f, L), t0 + p*E, .1, .8)
                p += ln
    return tr.buf

# ---------- "10 Little Ducklings" (learning counting #5, Little Truck Toet at the pond): light paddling tune in C, 4/4 ~96 bpm –
# ---------- soft piccolo lead, plucked double bass, marimba off-beats, two-pitch temple blocks like little duck steps, tiny water-drop blips ----------
DK_A = [[('E5',1),('G5',1),('C6',2),('G5',2),('E5',2)], [('D5',1),('G5',1),('B5',2),('A5',2),('G5',2)], [('A5',2),('C6',2),('E6',2),('C6',2)], [('A5',3),('G5',1),('F5',4)],
        [('E5',1),('F5',1),('G5',2),('C6',2),('E6',2)], [('F6',2),('E6',2),('D6',2),('C6',2)], [('B5',2),('D6',2),('G5',2),('B5',2)], [('C6',6),('-',2)]]
DK_ACH = ['C','G','Am','F','C','F','G','C']
DK_B = [[('A5',2),('-',1),('A5',1),('C6',2),('A5',2)], [('G5',2),('-',1),('G5',1),('E5',4)], [('F5',2),('A5',2),('D6',2),('A5',2)], [('B5',4),('G5',4)],
        [('C6',2),('A5',2),('F5',2),('A5',2)], [('G5',2),('E5',2),('C5',2),('E5',2)], [('D5',1),('E5',1),('F5',1),('G5',1),('A5',2),('B5',2)], [('C6',6),('-',2)]]
DK_BCH = ['F','C','Dm','G','F','C','G','C']

def piccolo(f, length):
    n = int(length*SR); t = tt(n)
    vib = 1 + .003*np.sin(2*np.pi*5.8*t)*np.minimum(t/.3, 1)
    ph = 2*np.pi*f*np.cumsum(vib)/SR
    s = np.sin(ph) + .08*np.sin(2*ph) + band(rng.standard_normal(n), 3000, 9000)*.025*np.exp(-t/.06)
    return s * np.minimum(t/.03, 1) * np.clip((length - t)/.06, 0, 1) * .22

def temple_block(high=False):
    n = int(.15*SR); t = tt(n); f = 1250 if high else 880
    return (np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*f*2.7*t)) * np.exp(-t/.03) * np.minimum(t/.001, 1) * .4

def water_blip(f=1400):
    n = int(.12*SR); t = tt(n)
    return np.sin(2*np.pi*np.cumsum(f*(1 + 1.2*t/.12))/SR) * np.exp(-t/.035) * .25

def ducks_long(dur, shift=0):
    BEAT = .625; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'C': ('C3', ['E4','G4','C5']), 'G': ('G2', ['D4','G4','B4']), 'Am': ('A2', ['E4','A4','C5']), 'F': ('F2', ['F4','A4','C5']), 'Dm': ('D3', ['D4','F4','A4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(DK_A, DK_ACH), (None, ['C','Am','F','G','C','Am','Dm','G']), (DK_B, DK_BCH), (DK_A, DK_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'C'),(None,'G')] + body[:nb - 4] + [(DK_A[6], 'G'), ([('C6',8)], 'C')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if not fin:
            for b, m in enumerate([1, 1.5, 1, 1.5]): tr.add(pizz(rf*m, .45), t0 + b*BEAT, -.05, .6)
            for b in range(4): tr.add(marimba(fr[b % 3], .35), t0 + b*BEAT + E, -.35, .22)
            if bi >= 2:
                for k in range(4): tr.add(temple_block(k % 2 == 1), t0 + k*BEAT, .3, .2 if k % 2 == 0 else .14)
                if bi % 2 == 1: tr.add(water_blip(1200 + 200*(bi % 3)), t0 + 3*BEAT + E, .5, .5)
        else:
            tr.add(pizz(rf, 1.6), t0, 0, .65)
            for k, f in enumerate(fr): tr.add(marimba(f, 1.8), t0 + k*.07, -.3, .3)
        if mel is None and not fin and bi >= 2:
            for k, nn in enumerate([tri[0], tri[1], tri[2], tri[1]]): tr.add(marimba(freq(nn, shift + 12), .4), t0 + k*BEAT, .35, .2)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*.9 + (1.4 if fin else 0)
                    tr.add(piccolo(f, L), t0 + p*E, .1, .8)
                p += ln
    return tr.buf

# ---------- "Can You Find It? Forest Animals" (learning #16, Little Truck Toet in the autumn woods): gentle tiptoe swing in D, 4/4 ~92 bpm –
# ---------- soft accordion lead (two slightly detuned reeds + bellows swell), harpsichord broken chords, round triangle-wave bass,
# ---------- brush taps + dry wood clicks like little footsteps in the leaves ----------
FF_A = [[('F#5',1),('A5',1),('D6',2),('A5',1),('F#5',1),('E5',2)], [('D5',1),('E5',1),('F#5',2),('E5',2),('-',2)], [('G5',1),('B5',1),('D6',2),('B5',1),('G5',1),('F#5',2)], [('E5',2),('A5',2),('C#6',2),('A5',2)],
        [('F#5',1),('A5',1),('D6',2),('E6',2),('D6',2)], [('B5',2),('G5',2),('B5',1),('A5',1),('G5',2)], [('F#5',2),('E5',2),('A5',2),('C#6',2)], [('D6',6),('-',2)]]
FF_ACH = ['D','D','G','A','D','G','A7','D']
FF_B = [[('B5',2),('-',1),('B5',1),('A5',2),('F#5',2)], [('G5',2),('-',1),('G5',1),('E5',4)], [('A5',1),('B5',1),('A5',1),('F#5',1),('D5',2),('F#5',2)], [('E5',6),('-',2)],
        [('B5',2),('D6',2),('B5',2),('G5',2)], [('A5',2),('F#5',2),('D5',2),('F#5',2)], [('E5',1),('F#5',1),('G5',1),('A5',1),('B5',2),('C#6',2)], [('D6',6),('-',2)]]
FF_BCH = ['G','Em','D','A','G','D','A7','D']

def accordion(f, length):
    n = int(length*SR); t = tt(n)
    swell = np.minimum(t/.07, 1) * np.clip((length - t)/.08, 0, 1) * (1 + .06*np.sin(2*np.pi*4.5*t))
    s = 0
    for det in (1.0, 1.0035):
        ph = 2*np.pi*f*det*t
        s = s + sum(np.sin(k*ph) * (.9**k) / k**.7 for k in range(1, 8))
    return s * swell * .09

def wood_click(high=False):
    n = int(.08*SR); t = tt(n); f = 2200 if high else 1600
    return (np.sin(2*np.pi*f*t) * .6 + band(rng.standard_normal(n), 1500, 5000) * .5) * np.exp(-t/.012) * .35

def forestfind_long(dur, shift=0):
    BEAT = .65; E = BEAT/2; BAR = 4*BEAT; SW = BEAT*.6
    tr = Track(dur)
    CH = {'D': ('D3', ['F#4','A4','D5']), 'G': ('G2', ['G4','B4','D5']), 'A': ('A2', ['E4','A4','C#5']), 'A7': ('A2', ['E4','G4','C#5']),
          'Em': ('E3', ['E4','G4','B4']), 'Bm': ('B2', ['D4','F#4','B4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(FF_A, FF_ACH), (None, ['D','Bm','G','A','D','Bm','Em','A7']), (FF_B, FF_BCH), (FF_A, FF_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'D'),(None,'A7')] + body[:nb - 4] + [(FF_A[6], 'A7'), ([('D6',8)], 'D')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if not fin:
            for b, m in enumerate([1, 1.5, 1, 1.5]): tr.add(tri_bass(rf*m, .5), t0 + b*BEAT, -.05, .5)
            for b in range(4):
                tr.add(harpsi([fr[0], fr[2]] if b % 2 == 0 else [fr[1]], .45), t0 + b*BEAT + SW, -.35, .5)
            if bi >= 2:
                for b in range(4): tr.add(brush_hit(), t0 + b*BEAT, .25, .16 if b % 2 else .1)
                for b in range(4): tr.add(wood_click(b % 2 == 1), t0 + b*BEAT + SW, .45, .14)
        else:
            tr.add(tri_bass(rf, 1.8), t0, 0, .55); tr.add(harpsi(fr, 2.0), t0, -.3, .7)
        if mel is None and not fin and bi >= 2:
            for k, nn in enumerate([tri[0], tri[2], tri[1], tri[2]]): tr.add(harpsi([freq(nn, shift + 12)], .5), t0 + k*BEAT + (SW if k % 2 else 0), .35, .35)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*.88 + (1.4 if fin else 0)
                    st = p*E; st = (st // BEAT)*BEAT + (SW if (p % 2) else 0)
                    tr.add(accordion(f, L), t0 + st, .1, .8)
                p += ln
    return tr.buf

# ---------- "Winter ABC" (learning ABC #5, Little Truck Toet in the snowy park): gentle snow-day waltz in G, 3/4 ~96 bpm –
# ---------- glockenspiel lead, hammered-dulcimer broken chords, soft reedy bassoon bass, very light shaker/jingle on beat 3 ----------
WA_A = [[('D5',2),('G5',1),('B5',3)], [('A5',2),('G5',1),('E5',3)], [('D5',2),('E5',1),('G5',2),('A5',1)], [('B5',4),('-',2)],
        [('D6',2),('B5',1),('G5',3)], [('C6',2),('A5',1),('F#5',3)], [('E5',1),('F#5',1),('G5',1),('A5',2),('F#5',1)], [('G5',4),('-',2)]]
WA_ACH = ['G','C','G','D','G','Am','D7','G']
WA_B = [[('E5',2),('G5',1),('C6',3)], [('B5',2),('G5',1),('D5',3)], [('C6',2),('A5',1),('E5',2),('F#5',1)], [('G5',4),('-',2)],
        [('E5',1),('F#5',1),('G5',2),('B5',2)], [('A5',2),('F#5',1),('D5',3)], [('E5',2),('C6',1),('B5',2),('A5',1)], [('G5',4),('-',2)]]
WA_BCH = ['C','G','Am','Em','C','D','Am','G']

def bassoon(f, length):
    """Soft reedy bassoon-ish bass: odd-heavy harmonics, breathy slow attack, gentle low-pass."""
    n = int(length*SR); t = tt(n)
    ph = 2*np.pi*f*t*(1 + .002*np.sin(2*np.pi*4.8*t))
    s = np.sin(ph) + .55*np.sin(2*ph) + .4*np.sin(3*ph) + .18*np.sin(4*ph) + .12*np.sin(5*ph)
    env = np.minimum(t/.05, 1) * np.clip((length - t)/.08, 0, 1) * np.exp(-t/1.6)
    return s * env * .22

def dulcimer(freqs, length=.7):
    """Hammered dulcimer: bright metal strings struck by light hammers, doubled courses slightly detuned."""
    n = int(length*SR); t = tt(n); out = np.zeros(n)
    for f in freqs:
        for d in (.998, 1.002):
            out += sum(np.sin(2*np.pi*h*f*d*t) * np.exp(-t*(1.8 + h*1.6)) / h for h in range(1, 5))
    return out * np.minimum(t/.002, 1) / (2*len(freqs)) * .5

def winterabc_long(dur, shift=0):
    BEAT = .625; E = BEAT/2; BAR = 3*BEAT
    tr = Track(dur)
    CH = {'G': ('G2', ['G4','B4','D5']), 'C': ('C3', ['G4','C5','E5']), 'D': ('D3', ['F#4','A4','D5']), 'D7': ('D3', ['F#4','C5','D5']),
          'Am': ('A2', ['A4','C5','E5']), 'Em': ('E3', ['G4','B4','E5'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(WA_A, WA_ACH), (None, ['G','Em','C','D','G','Em','Am','D7']), (WA_B, WA_BCH), (WA_A, WA_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'G'),(None,'D7')] + body[:nb - 4] + [(WA_A[6], 'D7'), ([('G5',6)], 'G')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if not fin:
            tr.add(bassoon(rf, BEAT*1.8), t0, -.05, .55)
            tr.add(bassoon(rf*1.5, BEAT*.9), t0 + 2*BEAT, -.05, .3)
            for b in (1, 2): tr.add(dulcimer([fr[1], fr[2]] if b == 1 else [fr[0], fr[2]], .7), t0 + b*BEAT, -.3, .45)
            if bi >= 2:
                tr.add(sleigh(bi), t0 + 2*BEAT, .4, .12)
                if bi % 4 == 3: tr.add(sleigh(bi + 1), t0 + 2*BEAT + E, .4, .07)
        else:
            tr.add(bassoon(rf, 2.4), t0, 0, .6); tr.add(dulcimer(fr, 2.2), t0, -.3, .6)
        if mel is None and not fin and bi >= 2:
            for k, nn in enumerate([tri[0], tri[1], tri[2], tri[1], tri[2], tri[1]]): tr.add(dulcimer([freq(nn, shift + 12)], .5), t0 + k*E, .35, .22)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift)/2; L = max(.6, ln*E + .4) + (1.4 if fin else 0)
                    tr.add(glock(f, L), t0 + p*E, .1, .42)
                p += ln
    return tr.buf

# ---------- "Tessa the Tractor" (Helper Friends episode): easy-going country two-step in A, ~108 bpm – gliding lap-steel lead,
# ---------- boom-chick steel-string guitar strums, breathy jug bass, washboard scrapes on the off-beats, soft spoon clicks ----------
TT_A = [[('E5',2),('A5',2),('C#6',3),('B5',1)], [('A5',2),('F#5',2),('E5',4)], [('D5',2),('F#5',2),('A5',3),('G#5',1)], [('B5',6),('-',2)],
        [('C#6',2),('B5',1),('A5',1),('E5',2),('C#5',2)], [('D5',2),('F#5',2),('B5',4)], [('A5',1),('B5',1),('C#6',2),('B5',2),('G#5',2)], [('A5',6),('-',2)]]
TT_ACH = ['A','D','D','E','A','D','E','A']
TT_B = [[('F#5',2),('A5',2),('D6',4)], [('C#6',2),('A5',2),('E5',4)], [('F#5',2),('G#5',2),('A5',2),('B5',2)], [('C#6',6),('-',2)],
        [('D6',2),('C#6',2),('B5',2),('A5',2)], [('E5',3),('F#5',1),('A5',4)], [('B5',2),('A5',1),('G#5',1),('F#5',2),('E5',2)], [('E5',6),('-',2)]]
TT_BCH = ['D','A','F#m','A','D','A','Bm','E']

def lap_steel(f, length, slide=True):
    """Lap-steel guitar: soft attack, slides up a whole step into the note, slow wide vibrato, long ring."""
    n = int(length*SR); t = tt(n)
    glide = (2**(-2/12) + (1 - 2**(-2/12)) * np.minimum(t/.09, 1)) if slide else 1.0
    vib = 1 + .006*np.sin(2*np.pi*5.0*t)*np.minimum(t/.35, 1)
    ph = 2*np.pi*f*np.cumsum(glide*vib)/SR
    s = np.sin(ph) + .45*np.sin(2*ph) + .22*np.sin(3*ph) + .1*np.sin(4*ph)
    env = np.minimum(t/.03, 1) * np.exp(-t/1.8) * np.clip((length - t)/.08, 0, 1)
    return s * env * .3

def steel_strum(freqs, length=.35, down=True):
    n = int(length*SR); out = np.zeros(n)
    for i, f in enumerate(freqs if down else freqs[::-1]):
        d = int(i*.009*SR); m = n - d
        if m <= 0: continue
        t = tt(m)
        out[d:] += sum(np.sin(2*np.pi*k*f*t) * np.exp(-t*(4 + k*2.2)) / k for k in range(1, 7)) * np.minimum(t/.002, 1)
    t = tt(n)
    return out / len(freqs) * np.clip((length - t)/.04, 0, 1) * .55

def jug(f, length):
    """Jug bass: a low hum with a breathy 'whoo' formant that swells and fades."""
    n = int(length*SR); t = tt(n)
    s = np.sin(2*np.pi*f*t) + .3*np.sin(4*np.pi*f*t) + .12*np.sin(6*np.pi*f*t)
    breath = band(rng.standard_normal(n), 250, 900) * .25
    env = np.minimum(t/.04, 1) * np.exp(-t/.35) * np.clip((length - t)/.05, 0, 1)
    return (s + breath) * env * .5

def washboard():
    n = int(.12*SR); t = tt(n)
    rasp = band(rng.standard_normal(n), 2500, 8000) * (.6 + .4*np.sign(np.sin(2*np.pi*90*t)))
    return rasp * np.minimum(t/.01, 1) * np.exp(-t/.05) * .35

def spoon():
    n = int(.06*SR); t = tt(n)
    return (np.sin(2*np.pi*2800*t) * .5 + band(rng.standard_normal(n), 3000, 9000) * .4) * np.exp(-t/.01) * .3

def tractor_long(dur, shift=0):
    BEAT = .555; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'A': ('A2', ['A3','C#4','E4','A4']), 'D': ('D3', ['A3','D4','F#4','A4']), 'E': ('E2', ['B3','E4','G#4','B4']),
          'F#m': ('F#2', ['A3','C#4','F#4','A4']), 'Bm': ('B2', ['B3','D4','F#4','B4'])}
    FIFTH = {'A': 'E2', 'D': 'A2', 'E': 'B2', 'F#m': 'C#3', 'Bm': 'F#2'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(TT_A, TT_ACH), (None, ['A','F#m','D','E','A','F#m','Bm','E']), (TT_B, TT_BCH), (TT_A, TT_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'A'),(None,'E')] + body[:nb - 4] + [(TT_A[6], 'E'), ([('A5',8)], 'A')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]
        if not fin:
            for b, nn in enumerate([root, FIFTH[ch], root, FIFTH[ch]]): tr.add(jug(freq(nn, shift), .5), t0 + b*BEAT, -.05, .55)
            for b in range(4): tr.add(steel_strum(fr[1:], .3, b % 2 == 0), t0 + b*BEAT + E, -.3, .3)
            if bi >= 2:
                for b in range(4): tr.add(washboard(), t0 + b*BEAT + E, .4, .3)
                for b in (1, 3): tr.add(spoon(), t0 + b*BEAT, .25, .3)
                if bi % 2: tr.add(spoon(), t0 + 3*BEAT + E*1.5, .25, .18)
        else:
            tr.add(jug(freq(root, shift), 1.6), t0, 0, .6); tr.add(steel_strum(fr, 2.0), t0, -.3, .5)
        if mel is None and not fin and bi >= 2:
            for k, nn in enumerate([tri[1], tri[3], tri[2], tri[3]]): tr.add(lap_steel(freq(nn, shift + 12), .7, k == 0), t0 + k*BEAT, .35, .28)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*1.1 + (1.6 if fin else 0)
                    tr.add(lap_steel(f, L, ln >= 2), t0 + p*E, .1, .8)
                p += ln
    return tr.buf

# ---------- "10 Colorful Kites" (learning counting #6, The Big Four on a windy autumn day): breezy soft bossa in D, ~100 bpm –
# ---------- warm soft alto-sax lead, airy 'breeze' organ pad, pizzicato bass, rim clicks + shaker, wind chimes every 4 bars ----------
KT_A = [[('F#5',3),('A5',1),('B5',2),('A5',2)], [('F#5',2),('E5',2),('D5',4)], [('E5',3),('F#5',1),('G5',2),('B5',2)], [('A5',6),('-',2)],
        [('D6',3),('C#6',1),('B5',2),('A5',2)], [('G5',2),('B5',2),('E5',4)], [('F#5',2),('G5',1),('A5',1),('C#6',2),('E5',2)], [('D5',6),('-',2)]]
KT_ACH = ['D','Bm','Em','A','D','G','A7','D']
KT_B = [[('B5',3),('A5',1),('G5',2),('E5',2)], [('A5',3),('G5',1),('F#5',4)], [('G5',2),('A5',2),('B5',2),('D6',2)], [('C#6',6),('-',2)],
        [('B5',2),('D6',2),('A5',2),('F#5',2)], [('G5',3),('F#5',1),('E5',4)], [('E5',2),('F#5',1),('G5',1),('A5',2),('C#6',2)], [('D6',6),('-',2)]]
KT_BCH = ['G','D','Em','A','Bm','Em','A7','D']

def soft_sax(f, length):
    """Soft alto-sax-like reed: breathy onset, warm odd/even harmonics, gentle late vibrato."""
    n = int(length*SR); t = tt(n)
    vib = 1 + .005*np.sin(2*np.pi*5.2*t)*np.clip((t - .25)/.3, 0, 1)
    ph = 2*np.pi*f*np.cumsum(vib)/SR
    s = np.sin(ph) + .5*np.sin(2*ph) + .32*np.sin(3*ph) + .15*np.sin(4*ph) + .07*np.sin(5*ph)
    breath = band(rng.standard_normal(n), f*1.5, f*6) * .1 * (np.exp(-t/.08) + .3)
    env = np.minimum(t/.06, 1) * np.clip((length - t)/.12, 0, 1) * (1 - .25*np.minimum(t/1.5, 1))
    return (s * .2 + breath) * env

def breeze_pad(freqs, length):
    n = int(length*SR); t = tt(n)
    s = sum(np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*2.002*f*t) + .12*np.sin(2*np.pi*3.004*f*t) for f in freqs) / len(freqs)
    return s * np.minimum(t/.4, 1) * np.clip((length - t)/.5, 0, 1) * (1 + .1*np.sin(2*np.pi*.7*t)) * .35

def wind_chimes(seed=0):
    r = np.random.default_rng(int(seed) + 7); n = int(3.0*SR); out = np.zeros(n)
    for k in range(6):
        f = r.choice([1760, 1975.5, 2349.3, 2637, 2960, 3520]); st = int(r.uniform(0, 1.4)*SR); m = n - st; t = tt(m)
        out[st:] += (np.sin(2*np.pi*f*t) + .4*np.sin(2*np.pi*2.76*f*t)*np.exp(-t/.3)) * np.exp(-t/1.1) * r.uniform(.4, 1)
    return out * .12

def kites_long(dur, shift=0):
    BEAT = .6; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'D': ('D3', ['F#4','A4','C#5']), 'Bm': ('B2', ['F#4','A4','D5']), 'Em': ('E3', ['G4','B4','D5']), 'A': ('A2', ['E4','A4','C#5']),
          'A7': ('A2', ['E4','G4','C#5']), 'G': ('G2', ['F#4','B4','D5'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(KT_A, KT_ACH), (KT_B, KT_BCH), (None, ['D','Bm','Em','A7','G','D','Em','A7']), (KT_A, KT_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'D'),(None,'A7')] + body[:nb - 4] + [(KT_A[6], 'A7'), ([('D5',8)], 'D')]
    last = len(song) - 1
    BOSSA = [0, 3, 6, 10, 13]      # sixteenth positions of the bossa clave over 2 bars (we use 8ths: 0,3,6 / 2,4)
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if not fin:
            tr.add(pizz(rf, .5), t0, -.05, .7); tr.add(pizz(rf*1.5, .4), t0 + 1.5*BEAT, -.05, .45)
            tr.add(pizz(rf, .5), t0 + 2*BEAT, -.05, .6); tr.add(pizz(rf*1.5, .4), t0 + 3.5*BEAT, -.05, .45)
            tr.add(breeze_pad(fr, BAR*1.02), t0, -.3, .5)
            if bi >= 2:
                for p in ((0, 3, 6) if bi % 2 == 0 else (2, 4)): tr.add(rimshot(), t0 + p*E, .3, .12)
                for k in range(8): tr.add(shaker(), t0 + k*E, .5, .14 if k % 2 else .08)
                if bi % 4 == 2: tr.add(wind_chimes(bi), t0, .55, .5)
        else:
            tr.add(pizz(rf, 1.6), t0, 0, .7); tr.add(breeze_pad(fr, 3.0), t0, -.3, .6); tr.add(wind_chimes(99), t0, .55, .5)
        if mel is None and not fin and bi >= 2:
            for k, nn in enumerate([tri[0], tri[2], tri[1], tri[2]]): tr.add(glock(freq(nn, shift)/1, .8), t0 + k*BEAT + E, .35, .16)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*.95 + (1.5 if fin else 0)
                    tr.add(soft_sax(f, L), t0 + p*E, .1, .85)
                p += ln
    return tr.buf

# ---------- "Toy ABC with The Big Four" (learning ABC #6, toy corner on the savanna): playful wind-up-toy shuffle in A-flat, 4/4 ~104 bpm –
# ---------- plucky kalimba lead (thumb-piano tines with a soft buzz), clockwork tick-tock clicks on every 8th, little toy tom on 2 + 4,
# ---------- warm string pad, round soft bass on 1 + 3, a tiny spring 'boing' + bell-tree glissando at phrase ends (written in G, shifted +1) ----------
TY_A = [[('B4',2),('D5',2),('G5',3),('-',1)], [('F#5',1),('E5',1),('D5',2),('B4',4)], [('C5',2),('E5',2),('A5',2),('G5',2)], [('F#5',6),('-',2)],
        [('G5',1),('A5',1),('B5',2),('D6',2),('B5',2)], [('C6',2),('A5',2),('E5',4)], [('D5',1),('E5',1),('F#5',2),('A5',2),('F#5',2)], [('G5',6),('-',2)]]
TY_ACH = ['G','G','C','D','G','Am','D7','G']
TY_B = [[('E5',2),('G5',2),('B5',3),('-',1)], [('A5',1),('G5',1),('E5',2),('C5',4)], [('D5',2),('F#5',2),('A5',2),('C6',2)], [('B5',6),('-',2)],
        [('C6',2),('B5',2),('A5',2),('G5',2)], [('A5',1),('B5',1),('A5',2),('E5',4)], [('F#5',2),('G5',1),('A5',1),('B5',2),('A5',2)], [('G5',6),('-',2)]]
TY_BCH = ['Em','C','D','G','C','Am','D7','G']

def kalimba_lead(f, length):
    """Kalimba / thumb piano: bright tine pluck, quick inharmonic overtone, tiny rattle buzz, warm decay."""
    n = int(length*SR); t = tt(n)
    s = np.sin(2*np.pi*f*t) * np.exp(-t/1.0) + .35*np.sin(2*np.pi*5.4*f*t)*np.exp(-t/.05) + .15*np.sin(2*np.pi*2*f*t)*np.exp(-t/.25)
    buzz = band(rng.standard_normal(n), f*3, f*8) * .05 * np.exp(-t/.12)
    return (s + buzz) * np.minimum(t/.003, 1) * np.clip((length - t)/.06, 0, 1) * .45

def clock_tick(hi=True):
    n = int(.05*SR); t = tt(n); f = 3200 if hi else 2300
    return (np.sin(2*np.pi*f*t) * .5 + band(rng.standard_normal(n), 2000, 7000) * .35) * np.exp(-t/.006) * .32

def toy_tom():
    n = int(.25*SR); t = tt(n); fr = 180 * (1 + .6*np.exp(-t/.02))
    s = np.sin(2*np.pi*np.cumsum(fr)/SR) * np.exp(-t/.09) + band(rng.standard_normal(n), 400, 2500) * .2 * np.exp(-t/.02)
    return s * .4

def spring_boing():
    n = int(.6*SR); t = tt(n); fr = 300 + 120*np.sin(2*np.pi*9*t)*np.exp(-t/.25)
    return np.sin(2*np.pi*np.cumsum(fr)/SR) * np.exp(-t/.22) * np.minimum(t/.005, 1) * .25

def bell_tree(seed=0):
    n = int(1.4*SR); out = np.zeros(n)
    for k in range(9):
        f = 1900 + k*190; st = int(k*.045*SR); m = n - st; tq = tt(m)
        out[st:] += np.sin(2*np.pi*f*tq) * np.exp(-tq/.5) * (1 - k/14)
    return out * .07

def toyabc_long(dur, shift=0):
    shift = shift + 1                                   # written in G, sounds in A-flat
    BEAT = .577; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'G': ('G2', ['G4','B4','D5']), 'C': ('C3', ['G4','C5','E5']), 'D': ('D3', ['F#4','A4','D5']), 'D7': ('D3', ['F#4','C5','D5']),
          'Am': ('A2', ['A4','C5','E5']), 'Em': ('E3', ['G4','B4','E5'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(TY_A, TY_ACH), (None, ['G','Em','C','D','G','Em','Am','D7']), (TY_B, TY_BCH), (TY_A, TY_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'G'),(None,'D7')] + body[:nb - 4] + [(TY_A[6], 'D7'), ([('G5',8)], 'G')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if not fin:
            tr.add(soft_bass(rf, BEAT*1.8), t0, -.05, .55); tr.add(soft_bass(rf*1.5, BEAT*1.8), t0 + 2*BEAT, -.05, .45)
            tr.add(string_pad([f/2 for f in fr], BAR*1.02), t0, -.3, .3)
            for k in range(8): tr.add(clock_tick(k % 2 == 0), t0 + k*E, .45 if k % 2 == 0 else .55, .16 if k % 2 == 0 else .1)
            if bi >= 2:
                for b in (1, 3): tr.add(toy_tom(), t0 + b*BEAT, .2, .35)
            if bi % 8 == 7: tr.add(bell_tree(bi), t0 + 3*BEAT, .5, .6)
            if bi % 8 == 3 and bi >= 2: tr.add(spring_boing(), t0 + 3*BEAT + E, -.4, .35)
        else:
            tr.add(soft_bass(rf, 2.0), t0, 0, .6); tr.add(string_pad([f/2 for f in fr], 2.6), t0, -.3, .4); tr.add(bell_tree(99), t0 + .3, .5, .6)
        if mel is None and not fin and bi >= 2:
            for k, nn in enumerate([tri[0], tri[1], tri[2], tri[1], tri[0], tri[1], tri[2], tri[1]]): tr.add(kalimba_lead(freq(nn, shift), .5), t0 + k*E, .35, .22)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = max(.5, ln*E + .3) + (1.4 if fin else 0)
                    tr.add(kalimba_lead(f, L), t0 + p*E, .1, .8)
                    if ln >= 3: tr.add(kalimba_lead(f, L), t0 + p*E + E, .15, .3)   # little tine echo on long notes
                p += ln
    return tr.buf

# ---------- "Whose Footprints?" (episode, The Big Four after the rain): bouncy 6/8 'puddle jig' in E-flat (written in D, shift +1),
# ---------- dotted-quarter ~100 bpm – oboe lead, soft tuba on 1 + 4, pizzicato oom-pah-pah offbeats, woodblock 'footsteps', glockenspiel
# ---------- doubling in the B part, a little mud 'plop' at the end of each phrase ----------
FP_A = [[('A4',2),('F#4',1),('A4',2),('D5',1)], [('B4',2),('G4',1),('B4',2),('D5',1)], [('C#5',2),('E5',1),('A5',2),('G5',1)], [('F#5',4),('-',2)],
        [('F#5',2),('D5',1),('B4',2),('D5',1)], [('E5',2),('G5',1),('B5',2),('G5',1)], [('F#5',2),('E5',1),('C#5',2),('E5',1)], [('D5',4),('-',2)]]
FP_ACH = ['D','G','A','D','Bm','Em','A','D']
FP_B = [[('D5',1),('E5',1),('F#5',1),('G5',3)], [('F#5',1),('E5',1),('D5',1),('F#5',3)], [('E5',1),('F#5',1),('G5',1),('B5',3)], [('A5',4),('-',2)],
        [('B5',2),('A5',1),('G5',2),('F#5',1)], [('F#5',2),('E5',1),('D5',2),('F#5',1)], [('E5',2),('C#5',1),('A4',2),('C#5',1)], [('D5',4),('-',2)]]
FP_BCH = ['G','D','Em','A','G','D','A','D']

def mud_plop(pitch=1.0):
    """Soft, round 'plop' – a low sine with a falling pitch and a tiny wet click."""
    n = int(.22*SR); t = tt(n)
    f = (320*pitch) * np.exp(-t/.06) + 90*pitch
    s = np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-t/.07)
    s += band(rng.standard_normal(n), 1500, 4000) * .08 * np.exp(-t/.01)
    return s * .7

def footprints_long(dur, shift=0):
    E = .2; BAR = 6*E
    tr = Track(dur)
    CH = {'D': ('D3', 'A2', ['F#4','A4','D5']), 'G': ('G2', 'D3', ['G4','B4','D5']), 'A': ('A2', 'E3', ['E4','G4','C#5']),
          'Bm': ('B2', 'F#2', ['F#4','B4','D5']), 'Em': ('E3', 'B2', ['E4','G4','B4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(FP_A, FP_ACH), (FP_B, FP_BCH), (None, ['D','Bm','G','A','D','Em','A','D']), (FP_A, FP_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += [(mm, cc, m is FP_B) for mm, cc in zip(m if m else [None]*8, c)]; i += 1
    song = [(None,'D',False),(None,'A',False)] + body[:nb - 4] + [(FP_A[6], 'A', False), ([('D5',6)], 'D', False)]
    last = len(song) - 1
    for bi, (mel, ch, isB) in enumerate(song):
        t0 = bi*BAR; root, fifth, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]
        if not fin:
            tr.add(tuba(freq(root, shift), .5), t0, -.05, .55); tr.add(tuba(freq(fifth, shift), .45), t0 + 3*E, -.05, .45)
            for p in (1, 2, 4, 5):
                for k, f in enumerate(fr): tr.add(pizz(f, .3), t0 + p*E + k*.006, -.3 + k*.15, .13)
            if bi >= 2:
                tr.add(woodblock(1.0), t0, .4, .16); tr.add(woodblock(.8), t0 + 3*E, .4, .14)
                if bi % 8 == 7: tr.add(mud_plop(1.0), t0 + 4*E, .2, .35)
        else:
            tr.add(tuba(freq(root, shift), 1.4), t0, 0, .6)
            for k, f in enumerate(fr): tr.add(pizz(f, .6), t0 + k*.03, -.3 + k*.15, .25)
            tr.add(mud_plop(.9), t0 + 2*E, .2, .35)
        if mel is None and not fin and bi >= 2:
            for k, nn in enumerate([tri[0], tri[1], tri[2], tri[1]]): tr.add(glock(freq(nn, shift + 12), .5), t0 + k*1.5*E, .35, .12)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*.92 + (1.4 if fin else 0)
                    tr.add(oboe(f, L), t0 + p*E, .1, .5)
                    if isB: tr.add(glock(f*2, .6), t0 + p*E, .3, .1)
                p += ln
    return tr.buf

# ---------- "10 Sleepy Hedgehogs" (learning counting #7, Little Truck Toet by the leaf pile at the forest edge): slow cosy cradle waltz in
# ---------- B-flat (written in C, shift -2), 3/4 ~88 bpm – warm bowed-cello lead (one octave below the written line), music-box tines
# ---------- on beats 2 + 3 (comb-tine timbre, slight detune shimmer), soft round bass on 1, a hushed 'leaf brush' on each downbeat.
# ---------- No drums; the middle sections leave out the cello (music box plays rocking arpeggios). Also adds a soft 'snore' sfx. ----------
HH_A = [[('E5',4),('G5',2)], [('F5',2),('E5',2),('D5',2)], [('C5',4),('E5',2)], [('D5',6)],
        [('E5',4),('A5',2)], [('G5',2),('F5',2),('E5',2)], [('D5',2),('E5',2),('F5',2)], [('C5',6)]]
HH_ACH = ['C','G','Am','G','F','C','G','C']
HH_B = [[('A5',4),('G5',2)], [('F5',2),('E5',2),('C5',2)], [('D5',4),('F5',2)], [('E5',6)],
        [('F5',4),('E5',2)], [('D5',2),('C5',2),('A4',2)], [('B4',2),('C5',2),('D5',2)], [('C5',6)]]
HH_BCH = ['F','C','Dm','Am','F','Am','G','C']

def hh_cello(f, length):
    """Warm bowed cello: rich 1/h harmonic series, low-passed body, slow bow attack, delayed gentle vibrato, a little bow hiss."""
    from scipy.signal import lfilter, butter
    n = int(length*SR); t = tt(n)
    vib = 1 + .006*np.sin(2*np.pi*5.0*t) * np.clip((t - .3)/.4, 0, 1)
    ph = 2*np.pi*np.cumsum(f*vib)/SR
    s = sum(np.sin(h*ph) / h**1.1 for h in range(1, 9))
    s = lfilter(*butter(2, min(f*6, 2400)/(SR/2)), s)
    bow = band(rng.standard_normal(n), 800, 4000) * .03 * (np.exp(-t/.15) + .25)
    env = np.minimum(t/.14, 1)**1.3 * (1 - .12*np.minimum(t/1.2, 1)) * np.clip((length - t)/.22, 0, 1)
    return (s*.32 + bow) * env

def hh_musicbox(f, length=1.4):
    """Music-box comb tine: bright fundamental with a detuned twin (shimmer), quick metallic 'tink' partial, long soft decay."""
    n = int(length*SR); t = tt(n)
    s = np.sin(2*np.pi*f*t) + .6*np.sin(2*np.pi*f*1.003*t) + .25*np.sin(2*np.pi*f*2*t)*np.exp(-t/.25) + .35*np.sin(2*np.pi*f*5.95*t)*np.exp(-t/.02)
    return s * np.minimum(t/.0015, 1) * np.exp(-t/.7) * np.clip((length - t)/.1, 0, 1) * .25

def hh_leafbrush():
    n = int(.5*SR); t = tt(n)
    return band(rng.standard_normal(n), 500, 3500) * np.minimum(t/.04, 1) * np.exp(-t/.12) * .35

def snore(pitch=1.0):
    """Tiny, cute hedgehog snore: a soft fluttery in-breath, then a little whistling out-breath."""
    n1 = int(1.0*SR); t1 = tt(n1)
    inb = band(rng.standard_normal(n1), 180*pitch, 900*pitch) * (.6 + .4*np.sin(2*np.pi*28*t1)) * np.sin(np.pi*t1/1.0)**2
    n2 = int(.8*SR); t2 = tt(n2)
    f = 900*pitch * (1 - .25*t2/.8)
    outb = (np.sin(2*np.pi*np.cumsum(f)/SR)*.25 + band(rng.standard_normal(n2), 1500, 5000)*.4) * np.sin(np.pi*t2/.8)**2 * .5
    return np.concatenate([inb*.8, np.zeros(int(.12*SR)), outb]) * .6
NAMED.update({'snore': snore})

def hedgehogs_long(dur, shift=-2):
    BEAT = .68; BAR = 3*BEAT; E = BEAT/2
    tr = Track(dur)
    CH = {'C': ('C3', ['C4','E4','G4']), 'G': ('G2', ['B3','D4','G4']), 'Am': ('A2', ['A3','C4','E4']), 'F': ('F2', ['A3','C4','F4']), 'Dm': ('D3', ['D4','F4','A4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(HH_A, HH_ACH), (None, ['C','Am','F','G','C','Am','Dm','G']), (HH_B, HH_BCH), (HH_A, HH_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'C'),(None,'G')] + body[:nb - 4] + [(HH_A[6], 'G'), ([('C5',6)], 'C')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if not fin:
            tr.add(soft_bass(rf, 1.6), t0, -.05, .55)
            tr.add(hh_musicbox(fr[1]*4, 1.3), t0 + BEAT, .3, .22); tr.add(hh_musicbox(fr[2]*4, 1.3), t0 + 2*BEAT, -.3, .2)
            if bi >= 2: tr.add(hh_leafbrush(), t0, .45, .18)
            if mel is None and bi >= 2:
                for k, idx in enumerate([0, 1, 2, 1, 2, 0]):
                    tr.add(hh_musicbox(fr[idx]*(4 if k < 3 else 2)*(2 if k == 4 else 1), 1.2), t0 + k*E + E*.5, .35 if k % 2 else -.35, .16)
        else:
            tr.add(soft_bass(rf, 3.0), t0, 0, .6)
            for k, f in enumerate(fr): tr.add(hh_musicbox(f*4, 2.6), t0 + k*.12, -.3 + k*.3, .22)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift) / 2; L = ln*E*.98 + (1.8 if fin else .08)
                    tr.add(hh_cello(f, L), t0 + p*E, .05, .7)
                p += ln
    return tr.buf

# ---------- "Sami the Snowplow" (episode en17, Toet's Helper Friends): bright snowy polka in G, ~116 bpm (2/4 felt in 4) –
# ---------- warm cornet lead (new), oom-pah tuba + offbeat reed chords, sleigh bells on the eighths, glockenspiel sparkles every 4 bars ----------
SP_A = [[('D5',2),('G5',2),('B5',3),('A5',1)], [('G5',2),('D5',2),('B4',4)], [('C5',2),('E5',2),('A5',3),('G5',1)], [('F#5',6),('-',2)],
        [('D5',2),('G5',2),('B5',2),('D6',2)], [('C6',3),('B5',1),('A5',2),('E5',2)], [('D5',2),('F#5',2),('A5',2),('C6',2)], [('B5',6),('-',2)]]
SP_ACH = ['G','G','C','D','G','C','D','G']
SP_B = [[('E5',2),('G5',2),('C6',3),('B5',1)], [('A5',2),('G5',2),('E5',4)], [('D5',2),('F#5',2),('A5',3),('G5',1)], [('F#5',2),('E5',2),('D5',4)],
        [('B4',2),('D5',2),('G5',2),('B5',2)], [('A5',3),('G5',1),('E5',2),('C6',2)], [('B5',2),('A5',2),('F#5',2),('A5',2)], [('G5',6),('-',2)]]
SP_BCH = ['C','Am','D','D','G','C','D','G']

def cornet(f, length):
    """Warm cornet: soft brassy onset (harmonics bloom), round tone, light vibrato in long notes."""
    n = int(length*SR); t = tt(n)
    vib = 1 + .0045*np.sin(2*np.pi*5.4*t)*np.clip((t - .22)/.3, 0, 1)
    ph = 2*np.pi*f*np.cumsum(vib)/SR
    bloom = np.clip(t/.07, 0, 1)
    s = np.sin(ph) + .55*bloom*np.sin(2*ph) + .35*bloom*np.sin(3*ph) + .18*bloom**2*np.sin(4*ph) + .08*bloom**2*np.sin(5*ph)
    env = np.minimum(t/.025, 1) * np.clip((length - t)/.08, 0, 1) * (1 - .2*np.minimum(t/1.2, 1))
    return s * env * .22

def whirr(length=2.6):
    """Wheels spinning in the snow: wobbling motor whine + snowy hiss."""
    n = int(length*SR); t = tt(n)
    f = 180 + 60*np.sin(2*np.pi*3*t) + 40*np.minimum(t/.4, 1)
    s = np.sin(2*np.pi*np.cumsum(f)/SR) * .35 + band(rng.standard_normal(n), 2500, 9000) * .25 * (.6 + .4*np.sin(2*np.pi*7*t))
    return s * np.minimum(t/.1, 1) * np.clip((length - t)/.4, 0, 1) * .6

def scrape(length=1.3):
    """Plough blade pushing snow: soft crunchy hiss that swells."""
    n = int(length*SR); t = tt(n)
    s = band(rng.standard_normal(n), 400, 3500) * (np.sin(np.pi*t/length)**1.5)
    crunch = (rng.random(n) < .0016) * rng.uniform(.5, 1, n); crunch = np.convolve(crunch, np.exp(-np.arange(200)/40), 'same')
    return (s * .35 + crunch * .2) * .7

def beep(f=1250):
    n = int(.32*SR); t = tt(n)
    return np.sign(np.sin(2*np.pi*f*t)) * .18 * np.minimum(t/.005, 1) * np.clip((.32 - t)/.02, 0, 1)
NAMED.update({'whirr': whirr, 'scrape': scrape, 'beep': beep})

def snowplow_long(dur, shift=0):
    BEAT = .52; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'G': ('G2', ['B3','D4','G4']), 'C': ('C3', ['C4','E4','G4']), 'D': ('D3', ['C4','D4','F#4']), 'Am': ('A2', ['A3','C4','E4'])}
    FIFTH = {'G': 'D2', 'C': 'G2', 'D': 'A2', 'Am': 'E2'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(SP_A, SP_ACH), (SP_B, SP_BCH), (None, ['G','Am','C','D','G','C','D','D']), (SP_A, SP_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'G'),(None,'D')] + body[:nb - 4] + [(SP_A[6], 'D'), ([('G5',8)], 'G')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]
        if not fin:
            for b, nn in enumerate([root, FIFTH[ch], root, FIFTH[ch]]): tr.add(tuba(freq(nn, shift), .4), t0 + b*BEAT, -.05, .5)
            for b in range(4): tr.add(reed(fr, .22), t0 + b*BEAT + E, -.25, .22)
            if bi >= 2:
                for k in range(8): tr.add(sleigh(k), t0 + k*E, .4 if k % 2 else .3, .22 if k % 2 else .12)
            if bi % 4 == 3:
                for k, f in enumerate(fr[::-1] + [fr[0]*2]): tr.add(glock(f*4, .8), t0 + 2*BEAT + k*E*.5, .35, .12)
        else:
            tr.add(tuba(freq(root, shift), 1.4), t0, 0, .55); tr.add(reed(fr, 1.6), t0, -.25, .35)
            for k, f in enumerate(fr): tr.add(glock(f*4, 1.4), t0 + k*.1, .35, .14)
        if mel is None and not fin and bi >= 2:
            for k, idx in enumerate([0, 2, 1, 2]): tr.add(xylo(fr[idx]*2, .4), t0 + k*BEAT, .3, .25)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*.92 + (1.4 if fin else 0)
                    tr.add(cornet(f, L), t0 + p*E, .08, .75)
                p += ln
    return tr.buf

# ---------- "Can You Find It? Which One Is Different?" (learning #20, The Big Four, golden afternoon): lilting 6/8 in A major, ~ 64 dotted bpm –
# ---------- bansuri-style bamboo flute lead (new: breathy, little scoop into each note), harp broken chords, soft round bass, shaker on the 8ths ----------
DF_A = [[('E5',3),('C#5',1),('E5',2)], [('A5',4),('F#5',2)], [('E5',2),('D5',1),('C#5',2),('B4',1)], [('C#5',6)],
        [('F#5',3),('E5',1),('D5',2)], [('B4',2),('C#5',1),('D5',3)], [('E5',2),('F#5',1),('G#5',2),('B5',1)], [('A5',6)]]
DF_ACH = ['A','D','A','A','D','Bm','E','A']
DF_B = [[('C#6',3),('B5',1),('A5',2)], [('F#5',4),('A5',2)], [('B5',2),('A5',1),('F#5',2),('E5',1)], [('E5',6)],
        [('D5',2),('F#5',1),('A5',2),('F#5',1)], [('E5',2),('C#5',1),('A4',3)], [('B4',2),('C#5',1),('D5',2),('G#5',1)], [('A5',6)]]
DF_BCH = ['F#m','D','Bm','E','D','A','E','A']

def bansuri(f, length):
    n = int(length*SR); t = tt(n)
    scoop = 1 - .03*np.exp(-t/.05)                       # little scoop up into the note
    vib = 1 + .006*np.sin(2*np.pi*5.0*t)*np.clip((t - .3)/.4, 0, 1)
    ph = 2*np.pi*f*np.cumsum(scoop*vib)/SR
    s = np.sin(ph) + .18*np.sin(2*ph) + .06*np.sin(3*ph)
    breath = band(rng.standard_normal(n), f*.9, f*4) * (.16*np.exp(-t/.09) + .05)
    env = np.minimum(t/.07, 1) * np.clip((length - t)/.15, 0, 1)
    return (s * .5 + breath) * env * .7

def different_long(dur, shift=0):
    E = .31; BAR = 6*E
    tr = Track(dur)
    CH = {'A': ('A2', ['A3','C#4','E4']), 'D': ('D3', ['A3','D4','F#4']), 'Bm': ('B2', ['B3','D4','F#4']), 'E': ('E2', ['B3','E4','G#4']), 'F#m': ('F#2', ['A3','C#4','F#4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(DF_A, DF_ACH), (None, ['A','F#m','D','E','A','F#m','Bm','E']), (DF_B, DF_BCH), (DF_A, DF_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'A'),(None,'E')] + body[:nb - 4] + [(DF_A[6], 'E'), ([('A5',6)], 'A')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if not fin:
            tr.add(soft_bass(rf, 1.0), t0, -.05, .55); tr.add(soft_bass(rf*1.5, .8), t0 + 3*E, -.05, .35)
            for k, idx in enumerate([0, 1, 2, 1, 2, 1]): tr.add(harp([fr[idx]*(2 if k in (2, 4) else 1)], .9), t0 + k*E, -.3 if k % 2 else -.15, .2)
            if bi >= 2:
                for k in range(6): tr.add(shaker(), t0 + k*E, .4, .14 if k % 3 else .22)
        else:
            tr.add(soft_bass(rf, 2.6), t0, 0, .6); tr.add(harp(fr + [fr[0]*2], 2.4), t0, -.2, .35)
        if mel is None and not fin and bi >= 2:
            for k, f in enumerate([fr[2]*2, fr[1]*2]): tr.add(glock(f*2, .7), t0 + (k*3 + 1)*E, .35, .1)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*.95 + (1.6 if fin else .05)
                    tr.add(bansuri(f, L), t0 + p*E, .1, .8)
                p += ln
    return tr.buf

# ---------- "10 Christmas Baubles" (learning #21, Little Truck Toet, snowy village green): gentle Christmas-card waltz in G, 3/4 ~ 92 bpm –
# ---------- handbell lead (new: inharmonic bell partials, soft strike, long ring), warm string pad, pizzicato bass, soft triangle on bar 1 ----------
BB_A = [[('D5',2),('G5',2),('B5',2)], [('A5',4),('G5',2)], [('E5',2),('G5',2),('C6',2)], [('B5',6)],
        [('A5',2),('B5',2),('C6',2)], [('D6',3),('C6',1),('B5',2)], [('A5',2),('F#5',2),('D5',2)], [('G5',6)]]
BB_ACH = ['G','D','C','G','Am','G','D','G']
BB_B = [[('B5',3),('A5',1),('G5',2)], [('E5',4),('G5',2)], [('C6',3),('B5',1),('A5',2)], [('F#5',6)],
        [('G5',2),('A5',2),('B5',2)], [('C6',2),('E6',2),('D6',2)], [('B5',2),('A5',2),('F#5',2)], [('G5',6)]]
BB_BCH = ['Em','C','Am','D','G','C','D','G']

def handbell(f, length):
    """Handbell: soft leather-clapper strike, partials at 1, 2.0, 3.0 and a slightly sharp 4.2, the upper ones fading first; long gentle ring."""
    n = int(length*SR); t = tt(n)
    s = (np.sin(2*np.pi*f*t) + .5*np.sin(2*np.pi*f*2.0*t)*np.exp(-t/.9) + .28*np.sin(2*np.pi*f*3.01*t)*np.exp(-t/.45)
         + .14*np.sin(2*np.pi*f*4.2*t)*np.exp(-t/.2) + .05*np.sin(2*np.pi*f*5.4*t)*np.exp(-t/.06))
    trem = 1 + .05*np.sin(2*np.pi*3.2*t)                  # the bell gently swinging
    env = np.minimum(t/.004, 1) * np.exp(-t/1.6) * np.clip((length - t)/.25, 0, 1)
    return s * trem * env * .26

def baubles_long(dur, shift=0):
    BEAT = .65; BAR = 3*BEAT; E = BEAT/2
    tr = Track(dur)
    CH = {'G': ('G2', ['B3','D4','G4']), 'D': ('D3', ['A3','D4','F#4']), 'C': ('C3', ['C4','E4','G4']), 'Am': ('A2', ['A3','C4','E4']), 'Em': ('E2', ['B3','E4','G4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(BB_A, BB_ACH), (None, ['G','Em','C','D','G','Em','Am','D']), (BB_B, BB_BCH), (BB_A, BB_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'G'),(None,'D')] + body[:nb - 4] + [(BB_A[6], 'D'), ([('G5',6)], 'G')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if not fin:
            tr.add(pizz(rf, .6), t0, -.1, .7)
            for b in (1, 2): tr.add(pizz(fr[0], .35), t0 + b*BEAT, -.2, .3); tr.add(pizz(fr[2], .35), t0 + b*BEAT, .1, .22)
            if bi % 2 == 0: tr.add(string_pad(fr, 2*BAR), t0, 0, .09)
            if bi % 4 == 0 and bi >= 2: tr.add(triangle_ping(), t0, .45, .18)
            if mel is None and bi >= 2:
                for k, idx in enumerate([0, 1, 2, 1, 2, 1]): tr.add(handbell(fr[idx]*2, 1.2), t0 + k*E, .3 if k % 2 else -.25, .3)
        else:
            tr.add(pizz(rf, 1.2), t0, 0, .7); tr.add(string_pad(fr, 3.0), t0, 0, .12)
            for k, f in enumerate(fr): tr.add(handbell(f*2, 3.0), t0 + k*.14, -.3 + k*.3, .4)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E + (2.4 if fin else 1.0)
                    tr.add(handbell(f, L), t0 + p*E, .08, .85)
                p += ln
    return tr.buf

# ---------- "Stepping Stones" (episode en18, The Big Four): bouncy 'hop-hop' march in F, 2/4 felt in 4, ~ 112 bpm –
# ---------- marimba lead (new: wooden bar with tube resonance, two-mallet roll on long notes), pizzicato strings, soft tuba, woodblock hops ----------
ST_A = [[('C5',2),('F5',2),('A5',2),('F5',2)], [('G5',3),('A5',1),('G5',4)], [('E5',2),('G5',2),('C6',2),('A5',2)], [('F5',6),('-',2)],
        [('A5',2),('A5',2),('A#5',2),('C6',2)], [('D6',3),('C6',1),('A#5',4)], [('A5',2),('G5',2),('E5',2),('G5',2)], [('F5',6),('-',2)]]
ST_ACH = ['F','C','C','F','F','A#','C','F']
ST_B = [[('D5',2),('F5',2),('A5',4)], [('A#5',2),('A5',2),('G5',4)], [('C5',2),('E5',2),('G5',4)], [('A5',2),('G5',2),('F5',4)],
        [('F5',2),('G5',2),('A5',2),('A#5',2)], [('C6',4),('A5',4)], [('G5',2),('A5',2),('A#5',2),('E5',2)], [('F5',6),('-',2)]]
ST_BCH = ['Dm','A#','C','F','F','F','C','F']

def marimba(f, length):
    """Marimba bar: warm fundamental + tuned 4th partial (struck), tube resonance swell, soft rubber-mallet thud; long notes get a gentle roll."""
    n = int(length*SR); t = tt(n)
    def strike(tt0):
        e = np.exp(-tt0/.38) * np.minimum(tt0/.002, 1)
        return (np.sin(2*np.pi*f*tt0) + .22*np.sin(2*np.pi*f*4*tt0)*np.exp(-tt0/.05) + .1*np.sin(2*np.pi*f*10*tt0)*np.exp(-tt0/.01)) * e
    s = strike(t)
    if length > .5:                                       # roll: soft repeated strikes
        for k in range(1, int(length/.11)):
            st = int(k*.11*SR); tt0 = tt(n - st)
            s[st:] += strike(tt0) * .45 * (1 - .4*(k*.11/length))
    return s * np.clip((length - t)/.06, 0, 1) * .3

def stones_long(dur, shift=0):
    BEAT = .54; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'F': ('F2', ['A3','C4','F4']), 'C': ('C3', ['G3','C4','E4']), 'A#': ('A#2', ['A#3','D4','F4']), 'Dm': ('D3', ['A3','D4','F4'])}
    FIFTH = {'F': 'C3', 'C': 'G2', 'A#': 'F2', 'Dm': 'A2'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(ST_A, ST_ACH), (None, ['F','Dm','A#','C','F','Dm','A#','C']), (ST_B, ST_BCH), (ST_A, ST_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'F'),(None,'C')] + body[:nb - 4] + [(ST_A[6], 'C'), ([('F5',8)], 'F')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]
        if not fin:
            for b, nn in enumerate([root, FIFTH[ch], root, FIFTH[ch]]): tr.add(tuba(freq(nn, shift), .36), t0 + b*BEAT, -.05, .42)
            for b in range(4):
                tr.add(pizz(fr[1]*2, .3), t0 + b*BEAT + E, -.3, .22); tr.add(pizz(fr[2]*2, .3), t0 + b*BEAT + E, .2, .18)
            if bi >= 2:
                tr.add(woodblock(), t0 + BEAT, .4, .2); tr.add(woodblock(), t0 + 3*BEAT, .4, .2)
                if bi % 2: tr.add(woodblock(), t0 + 3*BEAT + E, .45, .14)
        else:
            tr.add(tuba(freq(root, shift), 1.4), t0, 0, .5)
            for k, f in enumerate(fr): tr.add(pizz(f*2, 1.0), t0 + k*.08, -.2 + k*.2, .3)
        if mel is None and not fin and bi >= 2:
            for k, idx in enumerate([0, 1, 2, 1, 0, 1, 2, 1]): tr.add(marimba(fr[idx]*2, .3), t0 + k*E, .3 if k % 2 else -.1, .32)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*.95 + (1.2 if fin else 0)
                    tr.add(marimba(f, L), t0 + p*E, .08, .9)
                p += ln
    return tr.buf
def jingle(v=0):
    return sleigh(int(v)) * 1.0
NAMED.update({'sleigh': jingle})

# ---------- "10 Presents from Santa" (learning #22, The Big Four, savanna at blue dusk): cosy 'reindeer trot' shuffle in F, 4/4 swung ~ 100 bpm –
# ---------- steel tongue drum lead (new: soft thumb strike, strong fundamental + octave + a woody 2.76 partial, slight pitch settle),
# ---------- upright walking bass, felt-piano off-beat chords, brushed snare, soft sleigh-bell shimmer on beats 2 and 4 ----------
PR_A = [[('C5',2),('F5',2),('A5',3),('G5',1)], [('F5',2),('D5',2),('C5',4)], [('A#4',2),('D5',2),('F5',3),('E5',1)], [('G5',6),('-',2)],
        [('A5',2),('C6',2),('A5',2),('F5',2)], [('A#5',3),('A5',1),('G5',4)], [('E5',2),('G5',2),('A#5',2),('E5',2)], [('F5',6),('-',2)]]
PR_ACH = ['F','Dm','A#','C','F','A#','C','F']
PR_B = [[('D5',2),('F5',2),('A5',4)], [('G5',2),('F5',2),('D5',4)], [('C5',2),('E5',2),('G5',4)], [('A5',3),('G5',1),('F5',4)],
        [('A#4',2),('D5',2),('F5',2),('A#5',2)], [('A5',4),('F5',4)], [('G5',2),('A5',2),('G5',2),('E5',2)], [('F5',6),('-',2)]]
PR_BCH = ['Dm','Gm','C','F','A#','F','C','F']

def tongue_drum(f, length):
    """Steel tongue drum: soft thumb strike, fundamental with a tiny pitch settle, octave and a woody 2.76 partial that fade first, long hum."""
    n = int(length*SR); t = tt(n)
    fr = f * (1 + .012*np.exp(-t/.03))
    ph = 2*np.pi*np.cumsum(fr)/SR
    s = (np.sin(ph) + .35*np.sin(2*ph)*np.exp(-t/.5) + .16*np.sin(2.76*ph)*np.exp(-t/.12)
         + .06*np.sin(5.2*ph)*np.exp(-t/.03))
    thump = band(rng.standard_normal(n), 80, 600) * np.exp(-t/.012) * .25
    env = np.minimum(t/.003, 1) * np.exp(-t/1.25) * np.clip((length - t)/.2, 0, 1)
    return (s * env + thump * np.clip((length - t)/.05, 0, 1)) * .3

def upright(f, length):
    """Soft upright bass pluck: round fundamental, a little 2nd harmonic, quick woody attack."""
    n = int(length*SR); t = tt(n)
    s = np.sin(2*np.pi*f*t) + .3*np.sin(4*np.pi*f*t)*np.exp(-t/.12) + .1*np.sin(6*np.pi*f*t)*np.exp(-t/.05)
    return s * np.minimum(t/.006, 1) * np.exp(-t/.5) * np.clip((length - t)/.05, 0, 1) * .5

def bell_shimmer():
    n = int(.25*SR); t = tt(n)
    return band(rng.standard_normal(n), 6000, 13000) * np.minimum(t/.01, 1) * np.exp(-t/.07) * .32

def presents_long(dur, shift=0):
    BEAT = .6; BAR = 4*BEAT; SW = .2                     # swung eighths: long-short
    def e8(k): return (k//2)*BEAT + (BEAT*(.5 + SW/2) if k % 2 else 0)
    tr = Track(dur)
    CH = {'F': ('F2', ['A3','C4','F4']), 'Dm': ('D3', ['A3','D4','F4']), 'A#': ('A#2', ['A#3','D4','F4']), 'C': ('C3', ['G3','C4','E4']),
          'Gm': ('G2', ['A#3','D4','G4'])}
    WALK = {'F': ['F2','A2','C3','A2'], 'Dm': ['D3','F2','A2','C3'], 'A#': ['A#2','D3','F2','A2'], 'C': ['C3','E2','G2','A#2'], 'Gm': ['G2','A#2','D3','A2']}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(PR_A, PR_ACH), (None, ['F','Dm','Gm','C','F','Dm','Gm','C']), (PR_B, PR_BCH), (PR_A, PR_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'F'),(None,'C')] + body[:nb - 4] + [(PR_A[6], 'C'), ([('F5',8)], 'F')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]
        if not fin:
            for b, nn in enumerate(WALK[ch]): tr.add(upright(freq(nn, shift), .55), t0 + b*BEAT, -.05, .62)
            for b in (1, 3): tr.add(felt_chord(fr, .3), t0 + e8(2*b - 1), -.25, .22); tr.add(felt_chord(fr, .3), t0 + e8(2*b + 1) if b == 1 else t0 + e8(7), -.25, .14)
            if bi >= 2:
                tr.add(brushes(BAR*.98), t0, .3, .07)
                for b in (1, 3): tr.add(bell_shimmer(), t0 + b*BEAT, .45, .5)
            if mel is None and bi >= 2:
                for k, idx in enumerate([2, 1, 2, 0]): tr.add(tongue_drum(fr[idx]*2, 1.0), t0 + e8(2*k + 1), .3 if k % 2 else -.2, .32)
        else:
            tr.add(upright(freq(root, shift), 2.0), t0, 0, .65); tr.add(felt_chord(fr, 2.0), t0, -.2, .3)
            for k, f in enumerate(fr): tr.add(tongue_drum(f*2, 3.0), t0 + k*.16, -.3 + k*.3, .4)
            tr.add(bell_shimmer(), t0 + .5, .4, .6)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*BEAT/2 + (2.4 if fin else .9)
                    tr.add(tongue_drum(f, L), t0 + e8(p), .08, .9)
                p += ln
    return tr.buf

# ---------- "Christmas ABC" (learning #23, Little Truck Toet, snowy Christmas market at dusk): gentle 6/8 lilt in D, ~ 67 dotted-bpm –
# ---------- glockenspiel lead (new: bright steel bar, inharmonic 2.76/5.4 partials, soft brass-mallet click), soft alto-flute
# ---------- countermelody on the B part (new: breathy sine + 2nd harmonic, slow vibrato), pizzicato broken chords, upright bass on 1 and 4,
# ---------- warm string pad, soft sleigh-bell shimmer every other bar ----------
XA_A = [[('A4',2),('D5',1),('F#5',2),('A5',1)], [('G5',3),('F#5',2),('E5',1)], [('E5',2),('F#5',1),('G5',2),('B5',1)], [('A5',6)],
        [('B5',2),('A5',1),('F#5',2),('D5',1)], [('G5',2),('F#5',1),('E5',2),('D5',1)], [('E5',2),('G5',1),('F#5',2),('E5',1)], [('D5',6)]]
XA_ACH = ['D','G','Em','A','Bm','G','A','D']
XA_B = [[('F#5',3),('A5',3)], [('B5',2),('A5',1),('G5',3)], [('E5',3),('G5',3)], [('A5',2),('G5',1),('F#5',3)],
        [('D5',2),('E5',1),('F#5',2),('G5',1)], [('A5',2),('B5',1),('A5',3)], [('G5',2),('F#5',1),('E5',2),('C#5',1)], [('D5',6)]]
XA_BCH = ['D','G','Em','D','G','D','A','D']

def glock(f, length):
    """Glockenspiel: bright steel bar – fundamental with long ring, inharmonic 2.76 and 5.4 partials fading fast, tiny brass-mallet click."""
    n = int(length*SR); t = tt(n)
    s = (np.sin(2*np.pi*f*t)*np.exp(-t/1.4) + .32*np.sin(2*np.pi*2.76*f*t)*np.exp(-t/.22) + .12*np.sin(2*np.pi*5.4*f*t)*np.exp(-t/.06))
    click = band(rng.standard_normal(n), 3000, 9000) * np.exp(-t/.004) * .08
    return (s * np.minimum(t/.001, 1) + click) * np.clip((length - t)/.08, 0, 1) * .28

def alto_flute(f, length):
    """Soft alto flute: sine + a little 2nd harmonic, breath noise on the attack, slow vibrato that fades in."""
    n = int(length*SR); t = tt(n)
    vib = 1 + .004*np.sin(2*np.pi*4.8*t)*np.clip(t/.6, 0, 1)
    ph = 2*np.pi*np.cumsum(f*vib)/SR
    s = np.sin(ph) + .18*np.sin(2*ph) + .05*np.sin(3*ph)
    br = band(rng.standard_normal(n), 1500, 6000) * np.exp(-t/.08) * .06
    env = np.minimum(t/.09, 1) * np.clip((length - t)/.25, 0, 1)
    return (s + br) * env * .22

def christmas_abc_long(dur, shift=0):
    E = .3; BAR = 6*E
    tr = Track(dur)
    CH = {'D': ('D2', ['A3','D4','F#4']), 'G': ('G2', ['B3','D4','G4']), 'Em': ('E2', ['B3','E4','G4']), 'A': ('A2', ['A3','C#4','E4']),
          'Bm': ('B2', ['B3','D4','F#4'])}
    FIFTH = {'D': 'A2', 'G': 'D3', 'Em': 'B2', 'A': 'E2', 'Bm': 'F#2'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(XA_A, XA_ACH, False), (None, ['D','Bm','G','A','D','Bm','Em','A'], False), (XA_B, XA_BCH, True), (XA_A, XA_ACH, False)]
    while len(body) < nb - 4:
        m, c, fl = cyc[i % 4]; body += [(mm, cc, fl) for mm, cc in zip(m if m else [None]*8, c)]; i += 1
    song = [(None,'D',False),(None,'A',False)] + body[:nb - 4] + [(XA_A[6], 'A', False), ([('D5',6)], 'D', False)]
    last = len(song) - 1
    for bi, (mel, ch, fl) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]
        if not fin:
            tr.add(upright(freq(root, shift), .8), t0, -.05, .6); tr.add(upright(freq(FIFTH[ch], shift), .7), t0 + 3*E, -.05, .45)
            for k, idx in ((1, 1), (2, 2), (4, 1), (5, 2)): tr.add(pizz(fr[idx], .3), t0 + k*E, -.25 if k < 3 else .2, .2)
            if bi % 2 == 0: tr.add(string_pad(fr, 2*BAR), t0, 0, .08)
            if bi % 2 == 1 and bi >= 2: tr.add(bell_shimmer(), t0, .45, .35); tr.add(bell_shimmer(), t0 + 3*E, .45, .25)
            if mel is None and bi >= 2:
                for k, idx in enumerate([0, 1, 2, 1, 2, 1]): tr.add(glock(fr[idx]*2, .9), t0 + k*E, .3 if k % 2 else -.2, .3)
            if fl and mel:   # alto-flute long tones under the B melody (chord third/root, an octave up)
                tr.add(alto_flute(fr[1]*2 if bi % 2 else fr[2], BAR*.98), t0, -.3, .5)
        else:
            tr.add(upright(freq(root, shift), 2.0), t0, 0, .6); tr.add(string_pad(fr, 3.0), t0, 0, .12)
            for k, f in enumerate(fr): tr.add(glock(f*2, 3.0), t0 + k*.15, -.3 + k*.3, .4)
            tr.add(bell_shimmer(), t0 + .4, .4, .5)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E + (2.6 if fin else 1.1)
                    tr.add(glock(f, L), t0 + p*E, .08, .95)
                p += ln
    return tr.buf

# ---------- "10 Little Penguins" (learning #24, Little Truck Toet, snowy hill with an ice slide): bouncy 'waddle' march in C, 2/4 feel,
# ---------- ~ 112 bpm – bassoon lead (new: reedy odd+even harmonics with a soft nasal formant and a little 'tongue' attack), toy-piano
# ---------- answers in the gaps (new: tine-like bright partials, slightly detuned pair), pizzicato bass on the beat, woodblock 'steps'
# ---------- on the off-beats, soft string pad every 2 bars, a sleigh-bell shimmer on the turnarounds ----------
PG_A = [[('G4',1),('-',1),('C5',1),('-',1),('E5',1),('D5',1),('C5',2)], [('D5',1),('-',1),('G4',1),('-',1),('B4',2),('-',2)],
        [('A4',1),('-',1),('F5',1),('-',1),('E5',1),('D5',1),('C5',2)], [('B4',1),('C5',1),('D5',1),('E5',1),('D5',2),('-',2)],
        [('G4',1),('-',1),('C5',1),('-',1),('E5',1),('F5',1),('G5',2)], [('A5',1),('G5',1),('F5',1),('E5',1),('D5',2),('-',2)],
        [('F5',1),('E5',1),('D5',1),('B4',1),('G4',2),('B4',2)], [('C5',4),('-',4)]]
PG_ACH = ['C','G','F','G','C','F','G','C']
PG_B = [[('E5',2),('E5',1),('F5',1),('G5',4)], [('F5',2),('F5',1),('E5',1),('D5',4)], [('C5',2),('D5',1),('E5',1),('A5',4)], [('G5',6),('-',2)],
        [('A5',2),('G5',1),('F5',1),('E5',2),('C5',2)], [('D5',2),('E5',1),('F5',1),('A5',4)], [('G5',2),('F5',1),('D5',1),('B4',2),('D5',2)], [('C5',6),('-',2)]]
PG_BCH = ['C','G','Am','C','F','Dm','G','C']

def bassoon(f, length):
    """Soft bassoon: reedy mix of harmonics with a nasal bump around 500 Hz, little tongued attack, light vibrato on long notes."""
    n = int(length*SR); t = tt(n)
    vib = 1 + .003*np.sin(2*np.pi*5.2*t)*np.clip((t - .25)/.4, 0, 1)
    ph = 2*np.pi*np.cumsum(f*vib)/SR
    s = sum((1/k) * (1.0 + 1.4*np.exp(-((k*f - 520)/260)**2)) * np.sin(k*ph) for k in range(1, 7))
    tongue = band(rng.standard_normal(n), 300, 1500) * np.exp(-t/.015) * .15
    env = np.minimum(t/.025, 1) * np.clip((length - t)/.06, 0, 1) * (1 - .25*np.clip(t/1.5, 0, 1))
    return (s * .32 + tongue) * env * .5

def toy_piano(f, length=.6):
    """Toy piano: struck metal tine – bright fundamental, strong 3rd-ish partial that dies fast, a slightly detuned twin."""
    n = int(length*SR); t = tt(n)
    s = (np.sin(2*np.pi*f*t) + .6*np.sin(2*np.pi*f*1.003*t)) * np.exp(-t/.5) + .5*np.sin(2*np.pi*3.01*f*t)*np.exp(-t/.06) + .2*np.sin(2*np.pi*5.4*f*t)*np.exp(-t/.02)
    return s * np.minimum(t/.002, 1) * np.clip((length - t)/.05, 0, 1) * .22

def penguins_long(dur, shift=0):
    BEAT = .535; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'C': ('C3', ['E4','G4','C5']), 'G': ('G2', ['D4','G4','B4']), 'F': ('F2', ['C4','F4','A4']), 'Am': ('A2', ['C4','E4','A4']),
          'Dm': ('D3', ['D4','F4','A4'])}
    FIFTH = {'C': 'G2', 'G': 'D3', 'F': 'C3', 'Am': 'E3', 'Dm': 'A2'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(PG_A, PG_ACH), (None, ['C','Am','F','G','C','Am','Dm','G']), (PG_B, PG_BCH), (PG_A, PG_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'C'),(None,'G')] + body[:nb - 4] + [(PG_A[6], 'G'), ([('C5',8)], 'C')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]
        if not fin:
            for b in range(4): tr.add(pizz(freq(root if b % 2 == 0 else FIFTH[ch], shift), .35), t0 + b*BEAT, -.05, .62)
            if bi >= 1:
                for b in range(4): tr.add(woodblock(1.0 if b % 2 else 1.25), t0 + b*BEAT + E, .35 if b % 2 else -.35, .1)
            if bi % 2 == 0: tr.add(string_pad(fr, 2*BAR), t0, 0, .06)
            if bi % 8 == 7: tr.add(bell_shimmer(), t0 + 2*BEAT, .45, .4)
            if mel is None and bi >= 2:      # toy piano tune alone on the C part
                for k, idx in enumerate([0, 1, 2, 1, 0, 2, 1, 2]): tr.add(toy_piano(fr[idx]*2, .5), t0 + k*E, .3 if k % 2 else -.2, .5)
            elif mel:                         # toy piano answers on beat 4
                tr.add(toy_piano(fr[2]*2, .4), t0 + 3*BEAT + E, .35, .35)
        else:
            tr.add(pizz(freq(root, shift), 1.0), t0, 0, .7); tr.add(string_pad(fr, 3.0), t0, 0, .1)
            for k, f in enumerate(fr): tr.add(toy_piano(f*2, 1.6), t0 + k*.14, -.3 + k*.3, .55)
            tr.add(bell_shimmer(), t0 + .45, .4, .5)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift) / 2; L = ln*E*.9 + (2.0 if fin else .05)
                    tr.add(bassoon(f, L), t0 + p*E, .05, .95)
                p += ln
    return tr.buf

# ---------- "Polly the Post Van" (episode en19, Toet's Helper Friends, snowy delivery streets): cosy 'delivery round' shuffle in B-flat,
# ---------- 4/4 swung ~ 96 bpm – muted trumpet lead (new: cup-mute colour = odd-heavy harmonics through a narrow 1.4 kHz formant, soft
# ---------- breathy attack, slight fall-off), celesta answers on the B part (new: bright struck plate, 4th partial, quick decay),
# ---------- walking upright bass, felt-piano comping, brushes, sleigh-bell shimmer on 2 and 4 ----------
PV_A = [[('F4',2),('A#4',2),('D5',3),('C5',1)], [('A#4',2),('G4',2),('F4',4)], [('D#4',2),('G4',2),('C5',3),('A#4',1)], [('A4',6),('-',2)],
        [('F4',2),('A#4',2),('D5',2),('F5',2)], [('D#5',3),('D5',1),('C5',4)], [('A4',2),('C5',2),('D#5',2),('A4',2)], [('A#4',6),('-',2)]]
PV_ACH = ['A#','Gm','Cm','F','A#','Cm','F','A#']
PV_B = [[('D5',3),('C5',1),('A#4',4)], [('C5',3),('A#4',1),('G4',4)], [('A4',2),('C5',2),('F5',4)], [('D#5',3),('D5',1),('C5',4)],
        [('D5',2),('F5',2),('A#5',3),('A5',1)], [('G5',2),('F5',2),('D#5',4)], [('D5',2),('C5',2),('A4',2),('C5',2)], [('A#4',6),('-',2)]]
PV_BCH = ['A#','Cm','F','F','A#','D#','F','A#']

def muted_trumpet(f, length):
    """Cup-muted trumpet: odd-heavy harmonics shaped by a narrow formant near 1.4 kHz, breathy attack, slight pitch fall at the end."""
    n = int(length*SR); t = tt(n)
    fall = 1 - .015*np.clip((t - (length - .12))/.12, 0, 1)
    ph = 2*np.pi*np.cumsum(f*fall*(1 + .0025*np.sin(2*np.pi*5.5*t)*np.clip((t - .2)/.3, 0, 1)))/SR
    s = sum((1/k**.6) * np.exp(-((k*f - 1400)/600)**2) * (1.0 if k % 2 else .55) * np.sin(k*ph) for k in range(1, 10))
    br = band(rng.standard_normal(n), 1200, 4000) * np.exp(-t/.04) * .25
    env = np.minimum(t/.03, 1) * np.clip((length - t)/.07, 0, 1)
    return (s + br) * env * .28

def plate_celesta(f, length=.8):
    n = int(length*SR); t = tt(n)
    s = np.sin(2*np.pi*f*t)*np.exp(-t/.7) + .45*np.sin(2*np.pi*4*f*t)*np.exp(-t/.09) + .15*np.sin(2*np.pi*6.8*f*t)*np.exp(-t/.03)
    return s * np.minimum(t/.002, 1) * np.clip((length - t)/.05, 0, 1) * .25

def postvan_long(dur, shift=0):
    BEAT = .625; BAR = 4*BEAT; SW = .22
    def e8(k): return (k//2)*BEAT + (BEAT*(.5 + SW/2) if k % 2 else 0)
    tr = Track(dur)
    CH = {'A#': ('A#2', ['A#3','D4','F4']), 'Gm': ('G2', ['A#3','D4','G4']), 'Cm': ('C3', ['C4','D#4','G4']), 'F': ('F2', ['A3','C4','F4']),
          'D#': ('D#3', ['A#3','D#4','G4'])}
    WALK = {'A#': ['A#2','D3','F3','D3'], 'Gm': ['G2','A#2','D3','A#2'], 'Cm': ['C3','D#3','G3','D#3'], 'F': ['F2','A2','C3','E3'], 'D#': ['D#3','G3','A#2','G2']}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(PV_A, PV_ACH, False), (None, ['A#','Gm','Cm','F','A#','Gm','Cm','F'], False), (PV_B, PV_BCH, True), (PV_A, PV_ACH, False)]
    while len(body) < nb - 4:
        m, c, ce = cyc[i % 4]; body += [(mm, cc, ce) for mm, cc in zip(m if m else [None]*8, c)]; i += 1
    song = [(None,'A#',False),(None,'F',False)] + body[:nb - 4] + [(PV_A[6], 'F', False), ([('A#4',8)], 'A#', False)]
    last = len(song) - 1
    for bi, (mel, ch, ce) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]
        if not fin:
            for b, nn in enumerate(WALK[ch]): tr.add(upright(freq(nn, shift), .55), t0 + b*BEAT, -.05, .6)
            for b in (1, 3): tr.add(felt_chord(fr, .3), t0 + e8(2*b - 1), -.25, .2)
            if bi >= 2:
                tr.add(brushes(BAR*.98), t0, .3, .07)
                for b in (1, 3): tr.add(bell_shimmer(), t0 + b*BEAT, .45, .35)
            if mel is None and bi >= 2:
                for k, idx in enumerate([0, 1, 2, 1]): tr.add(plate_celesta(fr[idx]*2, .7), t0 + e8(2*k), .3 if k % 2 else -.2, .45)
            if ce and mel: tr.add(plate_celesta(fr[2]*4, .6), t0 + e8(7), .35, .35)
        else:
            tr.add(upright(freq(root, shift), 2.0), t0, 0, .65); tr.add(felt_chord(fr, 2.0), t0, -.2, .3)
            for k, f in enumerate(fr): tr.add(plate_celesta(f*2, 2.4), t0 + k*.16, -.3 + k*.3, .5)
            tr.add(bell_shimmer(), t0 + .5, .4, .5)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*BEAT/2*.92 + (2.0 if fin else .05)
                    tr.add(muted_trumpet(f, L), t0 + e8(p), .08, .9)
                p += ln
    return tr.buf

# ---------- "I Spy in the Toy Shop" (learning #25, Can You Find It?, Little Truck Toet at a toy-shop window on a snowy evening):
# ---------- gentle, curious 4/4 in G, ~ 88 bpm – wind-up music-box lead (new: comb tine with a tiny pitch dip at the pluck and a
# ---------- soft wooden case thump), glockenspiel 'echo canon' answering the lead one eighth later and an octave up, muted
# ---------- (con sordino) string chords that swell gently, pizzicato bass, a toy-shop clock 'tick-tock' on the beats ----------
IS_A = [[('B4',2),('D5',2),('G5',3),('F#5',1)], [('E5',2),('G5',2),('D5',4)], [('C5',2),('E5',2),('A5',3),('G5',1)], [('F#5',2),('A5',2),('D5',4)],
        [('B4',2),('D5',2),('G5',2),('B5',2)], [('C6',3),('B5',1),('A5',2),('E5',2)], [('D5',2),('F#5',2),('A5',2),('C6',2)], [('B5',6),('-',2)]]
IS_ACH = ['G','Em','Am','D','G','C','D','G']
IS_B = [[('E5',3),('F#5',1),('G5',2),('E5',2)], [('C5',3),('D5',1),('E5',4)], [('A4',2),('C5',2),('F#5',2),('A5',2)], [('G5',6),('-',2)],
        [('E5',2),('G5',2),('B5',3),('A5',1)], [('G5',2),('E5',2),('C5',4)], [('D5',2),('E5',2),('F#5',2),('A5',2)], [('G5',6),('-',2)]]
IS_BCH = ['Em','C','D','G','Em','C','D','G']

def windup_box(f, length=1.3):
    """Wind-up music box: steel comb tine with a tiny pitch dip right at the pluck, beating 2nd partial, quick 'pling', soft case thump."""
    n = int(length*SR); t = tt(n)
    fd = f * (1 - .006*np.exp(-t/.012))
    ph = 2*np.pi*np.cumsum(fd)/SR
    s = np.sin(ph)*np.exp(-t/1.0) + .22*(np.sin(2*ph) + np.sin(2*ph*1.0025))*np.exp(-t/.3) + .18*np.sin(4.2*ph)*np.exp(-t/.035)
    thump = np.sin(2*np.pi*190*t) * np.exp(-t/.02) * .12
    return (s + thump) * np.minimum(t/.0015, 1) * np.clip((length - t)/.06, 0, 1) * .3

def sord_strings(freqs, length):
    """Muted strings (con sordino): soft saw-like tone with the highs damped, two detuned desks, slow attack, gentle swell."""
    n = int(length*SR); t = tt(n); out = np.zeros(n)
    vib = 1 + .0025*np.sin(2*np.pi*5.0*t)
    for f in freqs:
        for d in (.9985, 1.0015):
            ph = 2*np.pi*f*d*np.cumsum(vib)/SR
            out += sum(np.exp(-k/1.8)/k * np.sin(k*ph) for k in range(1, 7))
    swell = 1 + .25*np.sin(np.pi*np.clip(t/length, 0, 1))
    env = np.clip(np.minimum(t/.6, 1) * np.minimum((length - t)/.6, 1), 0, 1) * swell
    return out * env / (2*len(freqs)) * .4

def clock_tick(hi=True):
    """Toy-shop clock: tiny wooden 'tick' (hi) or 'tock' (lo)."""
    n = int(.09*SR); t = tt(n); f = 2300 if hi else 1700
    return (np.sin(2*np.pi*f*t) * np.exp(-t/.008) + band(rng.standard_normal(n), 2000, 7000) * np.exp(-t/.003) * .3) * .5

def ispy_long(dur, shift=0):
    BEAT = .68; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'G': ('G2', ['B3','D4','G4']), 'Em': ('E2', ['B3','E4','G4']), 'Am': ('A2', ['A3','C4','E4']), 'D': ('D3', ['A3','D4','F#4']),
          'C': ('C3', ['C4','E4','G4'])}
    FIFTH = {'G': 'D3', 'Em': 'B2', 'Am': 'E3', 'D': 'A2', 'C': 'G2'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(IS_A, IS_ACH), (None, ['G','Em','C','D','G','Em','Am','D']), (IS_B, IS_BCH), (IS_A, IS_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'G'),(None,'D')] + body[:nb - 4] + [(IS_A[6], 'D'), ([('G5',8)], 'G')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]
        if not fin:
            tr.add(pizz(freq(root, shift), .5), t0, -.05, .4); tr.add(pizz(freq(FIFTH[ch], shift), .45), t0 + 2*BEAT, -.05, .3)
            tr.add(sord_strings(fr, BAR*1.02), t0, -.1, 1.4)
            if bi >= 1:
                for b in range(4): tr.add(clock_tick(b % 2 == 0), t0 + b*BEAT, .4 if b % 2 else -.4, .09)
            if mel is None and bi >= 2:      # music box alone, slow broken chords
                for k, idx in enumerate([0, 2, 1, 2, 0, 2, 1, 2]): tr.add(windup_box(fr[idx]*2, 1.0), t0 + k*E, .25 if k % 2 else -.25, .45)
        else:
            tr.add(pizz(freq(root, shift), 1.0), t0, 0, .7); tr.add(sord_strings(fr, 3.2), t0, 0, .6)
            for k, f in enumerate(fr): tr.add(glock(f*2, 2.6), t0 + k*.18, -.3 + k*.3, .3)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E + (2.4 if fin else .9)
                    tr.add(windup_box(f, L), t0 + p*E, .05, .72)
                    if not fin and ln >= 2: tr.add(glock(f*2, .8), t0 + (p + 1)*E, .35, .12)   # echo canon
                p += ln
    # gentle look-ahead leveller: the plucked music box is very peaky, tame the peaks so the soft bed is audible
    from scipy.ndimage import maximum_filter1d, uniform_filter1d
    lev = uniform_filter1d(maximum_filter1d(np.abs(tr.buf).max(1), int(.03*SR)), int(.04*SR))
    thr = np.percentile(lev, 70) + 1e-9
    return tr.buf * np.minimum(1, (thr/np.maximum(lev, 1e-9))**.5)[:, None]

# ---------- "What Comes Next?" (episode en20, The Big Four, decorating the acacia tree with pattern garlands): lilting 6/8 in A major,
# ---------- ~ 67 dotted-quarter bpm – handpan ostinato (new: steel tone field, fundamental + octave + compound-fifth partials, soft thumb
# ---------- thump), kora-style harp-lute arpeggios (new: bright plucked strings with a quick buzzy bridge attack), warm clarinet lead,
# ---------- soft bass on 1 and 4, shaker on the eighths. The tunes themselves are built from repeating little patterns (AABA). ----------
PT_A = [[('E5',2),('C#5',1),('E5',2),('A5',1)], [('F#5',3),('E5',2),('D5',1)], [('B4',2),('C#5',1),('D5',2),('E5',1)], [('C#5',5),('-',1)],
        [('E5',2),('C#5',1),('E5',2),('A5',1)], [('A5',3),('F#5',2),('E5',1)], [('D5',2),('B4',1),('E5',2),('G#4',1)], [('A4',5),('-',1)]]
PT_ACH = ['A','D','E','A','A','F#m','E','A']
PT_B = [[('F#5',2),('A5',1),('F#5',2),('D5',1)], [('E5',2),('C#5',1),('A4',3)], [('D5',2),('F#5',1),('B5',2),('A5',1)], [('G#5',3),('E5',3)],
        [('F#5',2),('A5',1),('F#5',2),('D5',1)], [('E5',2),('A5',1),('C#5',3)], [('B4',2),('D5',1),('G#5',2),('B5',1)], [('A5',5),('-',1)]]
PT_BCH = ['D','A','Bm','E','D','A','E','A']

def handpan(f, length=2.2):
    """Handpan / steel tone field: fundamental, octave and compound fifth (3f) ringing with different decays, soft thumb thump."""
    n = int(length*SR); t = tt(n)
    s = np.sin(2*np.pi*f*t)*np.exp(-t/1.3) + .45*np.sin(2*np.pi*2.003*f*t)*np.exp(-t/.8) + .22*np.sin(2*np.pi*2.996*f*t)*np.exp(-t/.45)
    s *= 1 + .04*np.sin(2*np.pi*4.2*t)                                   # slow shimmer of the steel
    thump = band(rng.standard_normal(n), 80, 600) * np.exp(-t/.012) * .25
    return (s + thump) * np.minimum(t/.004, 1) * np.clip((length - t)/.1, 0, 1) * .3

def kora(f, length=1.3):
    """Kora-style harp-lute pluck: bright harmonic string with faster-decaying upper partials and a short buzzy bridge attack."""
    n = int(length*SR); t = tt(n)
    s = sum(np.sin(2*np.pi*h*f*t) * np.exp(-t*(1.6 + h*1.9)) / h**1.15 for h in range(1, 7))
    buzz = band(rng.standard_normal(n), f*2, min(f*9, 12000)) * np.exp(-t/.015) * .18
    return (s + buzz) * np.minimum(t/.002, 1) * np.clip((length - t)/.06, 0, 1) * .32

def patterns_long(dur, shift=0):
    E = .3; BAR = 6*E
    tr = Track(dur)
    CH = {'A': ('A2', ['A3','C#4','E4']), 'D': ('D3', ['A3','D4','F#4']), 'E': ('E2', ['G#3','B3','E4']), 'F#m': ('F#2', ['A3','C#4','F#4']),
          'Bm': ('B2', ['B3','D4','F#4'])}
    FIFTH = {'A': 'E3', 'D': 'A2', 'E': 'B2', 'F#m': 'C#3', 'Bm': 'F#2'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(PT_A, PT_ACH), (None, ['A','D','A','E','F#m','D','E','A']), (PT_B, PT_BCH), (PT_A, PT_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'A'),(None,'E')] + body[:nb - 4] + [(PT_A[6], 'E'), ([('A4',6)], 'A')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]
        if not fin:
            tr.add(soft_bass(freq(root, shift), 2*E*1.4), t0, -.05, .55); tr.add(soft_bass(freq(FIFTH[ch], shift), 2*E*1.2), t0 + 3*E, -.05, .4)
            tr.add(handpan(fr[0], 2.0), t0, -.3, .5); tr.add(handpan(fr[2], 1.6), t0 + 3*E, .3, .38)
            for k, idx in enumerate([0, 1, 2, 1, 2, 1]):                 # kora arpeggio on the eighths (a little pattern too)
                tr.add(kora(fr[idx]*2, .9), t0 + k*E, .25 if k % 2 else -.15, .32 if mel else .42)
            if bi >= 2:
                for k in range(6): tr.add(shaker(), t0 + k*E, .45, .28 if k in (0, 3) else .14)
                tr.add(djembe_low(), t0, -.1, .22)
            if mel is None and bi >= 2:                                    # handpan answers on the melody-free part
                for k, idx in enumerate([2, 1, 0]): tr.add(handpan(fr[idx]*2, 1.2), t0 + (2*k + 1)*E, .35 if k % 2 else -.35, .3)
            if bi % 8 == 7: tr.add(triangle_ping(), t0 + 3*E, .5, .35)
        else:
            tr.add(soft_bass(freq(root, shift), 2.4), t0, 0, .6)
            for k, f in enumerate(fr): tr.add(kora(f*2, 2.2), t0 + k*.12, -.3 + k*.3, .5); tr.add(handpan(f, 2.6), t0 + k*.12, -.2 + k*.2, .35)
            tr.add(triangle_ping(), t0 + .5, .4, .4)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*.95 + (1.6 if fin else .06)
                    tr.add(clarinet(f, L), t0 + p*E, .08, .5)
                p += ln
    return tr.buf

# ---------- "Ocean ABC" (learning #26, The Big Four at the seaside): breezy 4/4 'beach stroll' in B-flat (written in C, shift -2),
# ---------- ~ 88 bpm – new soft tine/vibraphone-FM lead with slow tremolo, warm detuned pad, round bass on 1 + 3 (+ walk-up),
# ---------- light bongo pattern (high/low), soft rain-stick shimmer every 4 bars, rolling wave washes as ambience under everything,
# ---------- a far-away seagull now and then. Original AABA tune. ----------
OC_A = [[('E5',2),('G5',2),('C6',3),('A5',1)], [('G5',2),('E5',2),('D5',4)], [('C5',2),('D5',1),('E5',1),('A5',2),('G5',2)], [('E5',6),('-',2)],
        [('E5',2),('G5',2),('C6',3),('D6',1)], [('C6',2),('A5',2),('G5',4)], [('F5',2),('E5',1),('D5',1),('G5',2),('B4',2)], [('C5',6),('-',2)]]
OC_ACH = ['C','Em','F','C','C','Am','Dm','C']
OC_B = [[('A5',3),('G5',1),('F5',2),('A5',2)], [('G5',3),('F5',1),('E5',4)], [('F5',2),('E5',1),('D5',1),('E5',2),('G5',2)], [('A5',6),('-',2)],
        [('A5',3),('B5',1),('C6',2),('A5',2)], [('G5',3),('E5',1),('C5',4)], [('D5',2),('E5',1),('F5',1),('E5',2),('D5',2)], [('G5',6),('-',2)]]
OC_BCH = ['F','C','Dm','Am','F','C','Dm','G']

def tine_lead(f, length):
    """Soft FM tine (electric-piano / vibraphone hybrid): sine carrier, decaying 1:1 modulator, slow tremolo, warm tail."""
    n = int(length*SR); t = tt(n)
    idx = 1.6*np.exp(-t/.18) + .25
    s = np.sin(2*np.pi*f*t + idx*np.sin(2*np.pi*f*t)) * np.exp(-t/1.4)
    s += .18*np.sin(2*np.pi*4.0*f*t) * np.exp(-t/.06)                     # tiny bell 'tink' on the attack
    s *= 1 + .18*np.sin(2*np.pi*4.6*t)                                     # slow tremolo
    return s * np.minimum(t/.004, 1) * np.clip((length - t)/.12, 0, 1) * .42

def warm_pad(freqs, length):
    n = int(length*SR); t = tt(n); out = np.zeros(n)
    for f in freqs:
        for d in (-.004, .004):
            out += np.sin(2*np.pi*f*(1 + d)*t) + .25*np.sin(2*np.pi*2*f*(1 + d)*t)
    env = np.minimum(t/.7, 1) * np.clip((length - t)/.6, 0, 1)
    return out * env / (len(freqs)*4) * .5

def bongo(high=False):
    n = int(.18*SR); t = tt(n); f0 = 520 if high else 360
    s = np.sin(2*np.pi*np.cumsum(f0*(1 + .25*np.exp(-t/.012)))/SR) * np.exp(-t/(.05 if high else .075))
    s += band(rng.standard_normal(n), 1500, 6000) * np.exp(-t/.006) * .15
    return s * .5

def rainstick(length=1.6):
    n = int(length*SR); t = tt(n); out = np.zeros(n)
    for k in range(60):
        st = int(rng.uniform(0, length*.85)*SR); m = min(n - st, int(.03*SR)); tq = tt(m)
        out[st:st+m] += np.sin(2*np.pi*rng.uniform(2500, 5200)*tq) * np.exp(-tq/.006) * rng.uniform(.3, 1)
    return out * np.sin(np.pi*t/length) * .12

def wave_wash(length=5.0):
    """A soft wave rolling in and drawing back: low-passed noise with a slow swell and a fizzy tail."""
    n = int(length*SR); t = tt(n)
    sw = np.sin(np.pi*np.clip(t/length, 0, 1))**2
    low = band(rng.standard_normal(n), 120, 900) * sw
    fizz = band(rng.standard_normal(n), 2500, 8000) * np.clip((t/length - .35)/.3, 0, 1) * np.clip((1 - t/length)/.35, 0, 1) * .35
    return (low + fizz) * .25

def gull(pitch=1.0):
    """Far-away seagull: two short falling 'kee-ow' cries."""
    out = np.zeros(int(1.0*SR))
    for j, st in enumerate((0, .38)):
        n = int(.28*SR); t = tt(n); f = (1500 - 700*t/(n/SR)) * pitch * (1 - .05*j)
        s = (np.sin(2*np.pi*np.cumsum(f)/SR) + .4*np.sin(2*np.pi*np.cumsum(2*f)/SR)) * np.sin(np.pi*t/(n/SR))**1.5
        s += band(rng.standard_normal(n), 1500, 4000) * .08 * np.sin(np.pi*t/(n/SR))
        i = int(st*SR); out[i:i+n] += s
    return out * .3

NAMED.update({'gull': gull, 'wave': wave_wash})

def oceanabc_long(dur, shift=0):
    shift = shift - 2                                    # written in C, sounds in B-flat
    BEAT = .68; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'C': ('C3', ['E4','G4','C5']), 'Em': ('E3', ['E4','G4','B4']), 'F': ('F2', ['F4','A4','C5']), 'Am': ('A2', ['E4','A4','C5']),
          'Dm': ('D3', ['D4','F4','A4']), 'G': ('G2', ['D4','G4','B4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(OC_A, OC_ACH), (None, ['F','C','Dm','G','Am','F','Dm','G']), (OC_B, OC_BCH), (OC_A, OC_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'C'),(None,'G')] + body[:nb - 4] + [(OC_A[6], 'G'), ([('C6',8)], 'C')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if bi % 2 == 0: tr.add(wave_wash(2*BAR + 1.0), t0, -.5 if bi % 4 == 0 else .5, .55)
        if not fin:
            tr.add(soft_bass(rf, BEAT*1.6), t0, -.05, .6); tr.add(soft_bass(rf*1.5, BEAT*1.4), t0 + 2*BEAT, -.05, .45)
            if bi % 2 == 1: tr.add(soft_bass(rf*1.68, E*1.4), t0 + 3*BEAT + E, -.05, .3)          # little walk-up
            tr.add(warm_pad(fr, BAR*1.02), t0, .25, .55)
            if bi >= 2:
                for k, (hi, g) in enumerate([(False, .4), (True, .18), (True, .3), (False, .2), (False, .32), (True, .18), (True, .3), (True, .2)]):
                    tr.add(bongo(hi), t0 + k*E, .35 if hi else .2, g)
            if bi % 4 == 3 and bi >= 2: tr.add(rainstick(1.8), t0 + 2*BEAT, -.4, .7)
            if bi % 16 == 9: tr.add(gull(1.0 + .05*(bi % 3)), t0 + BEAT, .7, .12)
            if mel is None and bi >= 2:      # tine answers: slow broken chords when the tune rests
                for k, idx in enumerate([0, 1, 2, 1]): tr.add(tine_lead(fr[idx]*2, 1.2), t0 + k*BEAT + (E if k % 2 else 0), .3 if k % 2 else -.2, .4)
        else:
            tr.add(soft_bass(rf, 2.4), t0, 0, .6); tr.add(warm_pad(fr, 3.0), t0, .2, .6); tr.add(rainstick(2.0), t0 + .2, -.3, .7)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E + (2.2 if fin else .5)
                    tr.add(tine_lead(f, L), t0 + p*E, .05, .85)
                    if ln >= 3 and not fin: tr.add(tine_lead(f*2, .9), t0 + p*E + 2*E, .4, .14)   # soft echo an octave up
                p += ln
    return tr.buf

# ---------- "Cleo the Crane" (episode en21, Toet's Helper Friends, snowy December day by the big Christmas tree):
# ---------- bouncy 'building site' 6/8 in E-flat, ~ 66 dotted-quarter bpm – steel-pan lead (new: inharmonic pan partials with a
# ---------- soft stick attack and a gentle shimmer), pizzicato cello bass, woodblock on 1 and 4 + soft shaker on the eighths,
# ---------- warm string pad, little rising celesta runs when the tune rests (like the hook going up) ----------
CR_A = [[('G5',2),('F5',1),('D#5',2),('G5',1)], [('A#5',3),('G5',3)], [('G#5',2),('G5',1),('F5',2),('D5',1)], [('D#5',3),('-',3)],
        [('C5',2),('D#5',1),('G5',2),('C6',1)], [('A#5',3),('G#5',2),('G5',1)], [('F5',2),('G5',1),('G#5',2),('D5',1)], [('D#5',6)]]
CR_ACH = ['D#','D#','G#','D#','Cm','Gm','A#','D#']
CR_B = [[('A#4',1),('C5',1),('D5',1),('D#5',1),('F5',1),('G5',1)], [('G#5',3),('G5',3)], [('F5',2),('D#5',1),('D5',2),('A#4',1)], [('C5',3),('-',3)],
        [('G4',1),('A#4',1),('D#5',1),('G5',1),('A#5',1),('C6',1)], [('A#5',3),('G#5',3)], [('G5',2),('F5',1),('D#5',2),('D5',1)], [('D#5',3),('-',3)]]
CR_BCH = ['A#','G#','A#','Cm','D#','G#','A#','D#']

def steelpan(f, length):
    """Steel pan: fundamental + octave + a slightly sharp twelfth, quick stick 'tok', soft shimmer as it rings out."""
    n = int(length*SR); t = tt(n)
    s = np.sin(2*np.pi*f*t)*np.exp(-t/.9) + .55*np.sin(2*np.pi*2.0*f*t)*np.exp(-t/.45) + .28*np.sin(2*np.pi*3.02*f*t)*np.exp(-t/.25)
    s += .12*np.sin(2*np.pi*4.97*f*t)*np.exp(-t/.08)
    s *= 1 + .08*np.sin(2*np.pi*6.2*t)
    s += band(rng.standard_normal(n), 800, 3000) * np.exp(-t/.008) * .2
    return s * np.minimum(t/.003, 1) * np.clip((length - t)/.1, 0, 1) * .3

def pizz_bass(f, length=.6):
    n = int(length*SR); t = tt(n)
    s = sum((1/k**1.3) * np.sin(2*np.pi*k*f*t) * np.exp(-t*(3 + 2.5*k)) for k in range(1, 6))
    return s * np.minimum(t/.004, 1) * np.clip((length - t)/.05, 0, 1) * .55

def woodblock(high=False):
    n = int(.12*SR); t = tt(n); f0 = 1250 if high else 880
    return (np.sin(2*np.pi*f0*t) + .4*np.sin(2*np.pi*f0*2.7*t)) * np.exp(-t/.025) * .35

def str_pad(freqs, length):
    n = int(length*SR); t = tt(n); out = np.zeros(n)
    for f in freqs:
        for d in (-.003, 0, .003):
            ph = 2*np.pi*f*(1 + d)*t + .002*np.sin(2*np.pi*5*t)
            out += np.sin(ph) + .3*np.sin(2*ph) + .12*np.sin(3*ph)
    env = np.minimum(t/.5, 1) * np.clip((length - t)/.5, 0, 1)
    return band(out, 150, 3500) * env / (len(freqs)*3) * .45

def crane_long(dur, shift=0):
    E = .3; BAR = 6*E
    tr = Track(dur)
    CH = {'D#': ('D#2', ['D#4','G4','A#4']), 'G#': ('G#2', ['D#4','G#4','C5']), 'Cm': ('C3', ['D#4','G4','C5']), 'Gm': ('G2', ['D4','G4','A#4']),
          'A#': ('A#2', ['D4','F4','A#4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(CR_A, CR_ACH), (None, ['D#','G#','Cm','A#','D#','G#','A#','D#']), (CR_B, CR_BCH), (CR_A, CR_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'D#'),(None,'A#')] + body[:nb - 4] + [(CR_A[6], 'A#'), ([('D#6',6)], 'D#')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if not fin:
            tr.add(pizz_bass(rf, .55), t0, -.05, .7); tr.add(pizz_bass(rf*1.5, .5), t0 + 3*E, -.05, .55)
            if bi % 2 == 1: tr.add(pizz_bass(rf*2, .35), t0 + 5*E, -.05, .35)
            tr.add(str_pad(fr, BAR*1.02), t0, .25, .5)
            if bi >= 2:
                tr.add(woodblock(False), t0, -.35, .35); tr.add(woodblock(True), t0 + 3*E, .35, .25)
                for k in range(6): tr.add(shaker(), t0 + k*E, .3, .1 if k % 3 else .16)
            if mel is None and bi >= 2:      # rising celesta run (the hook goes up)
                for k, idx in enumerate([0, 1, 2, 0, 1, 2]): tr.add(plate_celesta(fr[idx]*(2 if k < 3 else 4), .6), t0 + k*E, -.2 + k*.1, .4)
        else:
            tr.add(pizz_bass(rf, 1.6), t0, 0, .7); tr.add(str_pad(fr, 3.0), t0, .2, .6)
            for k, f in enumerate(fr): tr.add(plate_celesta(f*2, 2.4), t0 + k*.14, -.3 + k*.3, .5)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E + (2.2 if fin else .45)
                    tr.add(steelpan(f, L), t0 + p*E, .05, .9)
                    if ln >= 3 and not fin: tr.add(steelpan(f, .5), t0 + p*E + 1.5*E, -.3, .12)
                p += ln
    return tr.buf

# ---------- "10 Cozy Mittens" (learning #27, counting with The Big Four, mittens drying on a line on a snowy afternoon):
# ---------- cosy 3/4 'woolly waltz' in A, ~ 100 bpm – ocarina lead (new: rounded vessel-flute tone, breath puff and gentle
# ---------- delayed vibrato), felt piano on beats 2 and 3, soft tuba bass on 1 (new: round brass-ish low tone), brushes,
# ---------- sleigh-bell shimmer every other bar ----------
MT_A = [[('E5',2),('A5',1)], [('C#6',2),('B5',1)], [('A5',1),('F#5',1),('A5',1)], [('E5',3)],
        [('D5',2),('F#5',1)], [('B5',2),('A5',1)], [('G#5',1),('E5',1),('F#5',1)], [('E5',3)],
        [('E5',2),('A5',1)], [('C#6',2),('E6',1)], [('D6',1),('C#6',1),('B5',1)], [('A5',2),('F#5',1)],
        [('D5',1),('F#5',1),('A5',1)], [('G#5',2),('B5',1)], [('A5',3)], [('-',3)]]
MT_ACH = ['A','A','D','A','D','Bm','E','E','A','A','E','F#m','D','E','A','A']
MT_B = [[('C#6',2),('B5',1)], [('A5',2),('C#6',1)], [('B5',2),('A5',1)], [('F#5',3)],
        [('D6',2),('C#6',1)], [('B5',2),('D6',1)], [('C#6',3)], [('-',3)],
        [('A5',1),('B5',1),('C#6',1)], [('D6',2),('B5',1)], [('G#5',1),('A5',1),('B5',1)], [('C#6',2),('A5',1)],
        [('F#5',1),('G#5',1),('A5',1)], [('B5',2),('E5',1)], [('A5',3)], [('-',3)]]
MT_BCH = ['F#m','F#m','D','D','Bm','Bm','A','A','A','D','E','A','D','E','A','A']

def ocarina(f, length):
    n = int(length*SR); t = tt(n)
    vib = 1 + .006*np.sin(2*np.pi*5.2*t)*np.clip((t - .25)/.3, 0, 1)
    ph = 2*np.pi*np.cumsum(f*vib)/SR
    s = np.sin(ph) + .08*np.sin(2*ph) + .03*np.sin(3*ph)
    s += band(rng.standard_normal(n), 900, 3500) * (np.exp(-t/.05)*.25 + .025)
    env = np.minimum(t/.05, 1) * np.clip((length - t)/.09, 0, 1)
    return s * env * .3

def soft_tuba(f, length=.7):
    n = int(length*SR); t = tt(n)
    s = sum((1/k**1.6) * np.sin(2*np.pi*k*f*t) for k in range(1, 6))
    env = np.minimum(t/.04, 1) * np.exp(-t/.6) * np.clip((length - t)/.08, 0, 1)
    return band(s, 40, 1200) * env * .5

def mittens_long(dur, shift=0):
    BEAT = .6; BAR = 3*BEAT
    tr = Track(dur)
    CH = {'A': ('A2', ['C#4','E4','A4']), 'D': ('D3', ['D4','F#4','A4']), 'Bm': ('B2', ['D4','F#4','B4']), 'E': ('E2', ['D4','G#4','B4']),
          'F#m': ('F#2', ['C#4','F#4','A4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(MT_A, MT_ACH), (MT_B, MT_BCH), (None, ['A','D','A','E']*4), (MT_A, MT_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*16, c)); i += 1
    song = [(None,'A'),(None,'E')] + body[:nb - 4] + [(MT_A[13], 'E'), ([('A5',3)], 'A')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if not fin:
            tr.add(soft_tuba(rf, .7), t0, -.05, .7)
            for b in (1, 2): tr.add(felt_chord(fr, .45), t0 + b*BEAT, -.2, .32)
            if bi >= 2:
                tr.add(brushes(BAR*.98), t0, .3, .06)
                if bi % 2 == 0: tr.add(bell_shimmer(), t0 + BEAT, .45, .3)
            if mel is None and bi >= 2:
                for k, idx in enumerate([0, 1, 2]): tr.add(plate_celesta(fr[idx]*2, .8), t0 + k*BEAT, -.3 + k*.3, .4)
        else:
            tr.add(soft_tuba(rf, 2.0), t0, 0, .7); tr.add(felt_chord(fr, 2.2), t0, -.2, .35)
            for k, f in enumerate(fr): tr.add(plate_celesta(f*2, 2.4), t0 + k*.16, -.3 + k*.3, .5)
            tr.add(bell_shimmer(), t0 + .4, .4, .45)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*BEAT*.92 + (2.0 if fin else .05)
                    tr.add(ocarina(f, L), t0 + p*BEAT, .05, .9)
                p += ln
    return tr.buf

# ---------- "Who Says Tweet?" (episode en22, The Big Four help Pip the chick find his mama, animal sounds):
# ---------- bright, bouncy 2/4-feel 'garden stroll' in G, ~ 112 bpm (4/4 bars of eighth notes) – whistle lead (new: soft human
# ---------- whistle with a little upward scoop on every note and breathy air), banjo-style plucked arpeggios on a ukulele-like
# ---------- nylon pluck (new: bright short pluck), bouncy upright bass on 1 + 3, soft rim clicks on 2 + 4, a little bird-trill
# ---------- ornament (new: two-note flute trill) at the end of every 4th bar ----------
TW_A = [[('D5',2),('G5',2),('B5',2),('A5',2)], [('G5',2),('E5',2),('D5',4)], [('C5',2),('E5',2),('G5',2),('F#5',2)], [('A5',6),('-',2)],
        [('B5',2),('A5',1),('G5',1),('A5',2),('D6',2)], [('C6',2),('B5',2),('A5',4)], [('G5',2),('B5',2),('A5',2),('F#5',2)], [('G5',6),('-',2)]]
TW_ACH = ['G','C','Am','D','G','Am','D','G']
TW_B = [[('E5',2),('G5',2),('C6',3),('B5',1)], [('A5',2),('G5',2),('E5',4)], [('D5',2),('F#5',2),('A5',3),('G5',1)], [('F#5',2),('E5',2),('D5',4)],
        [('E5',1),('F#5',1),('G5',2),('B5',2),('E6',2)], [('D6',2),('B5',2),('G5',4)], [('A5',2),('C6',2),('B5',2),('A5',2)], [('G5',6),('-',2)]]
TW_BCH = ['C','Am','D','D','Em','G','D','G']

def whistle_lead(f, length):
    n = int(length*SR); t = tt(n)
    scoop = 1 - .04*np.exp(-t/.035)
    vib = 1 + .007*np.sin(2*np.pi*6.0*t)*np.clip((t - .2)/.25, 0, 1)
    ph = 2*np.pi*np.cumsum(f*scoop*vib)/SR
    s = np.sin(ph) + .04*np.sin(2*ph)
    s += band(rng.standard_normal(n), f*.9, f*1.6) * .08
    env = np.minimum(t/.03, 1) * np.clip((length - t)/.07, 0, 1) * (1 - .15*np.minimum(t/1.5, 1))
    return s * env * .28

def bright_pluck(f, length=.35):
    n = int(length*SR); t = tt(n)
    s = sum((1/k) * np.sin(2*np.pi*k*f*t) * np.exp(-t*(6 + 5*k)) for k in range(1, 7))
    return s * np.minimum(t/.002, 1) * np.clip((length - t)/.04, 0, 1) * .35

def trill(f, length=.5):
    out = np.zeros(int(length*SR)); seg = int(.06*SR)
    for k in range(int(length/.06)):
        g = f * (2**(2/12) if k % 2 else 1); n = seg; t = tt(n)
        out[k*seg:k*seg+n] += np.sin(2*np.pi*g*t) * np.sin(np.pi*t/.06) * (1 - k*.06/length)
    return out * .16

def rim_click():
    n = int(.05*SR); t = tt(n)
    return band(rng.standard_normal(n), 1800, 6000) * np.exp(-t/.008) * .5

def ribbit():
    out = np.zeros(int(.9*SR))
    for d in (0, .36):
        n = int(.24*SR); t = tt(n)
        f0 = fcurve([(0, 190), (.24, 150)], n)
        s = osc(f0, 'saw') * (.6 + .4*np.sign(np.sin(2*np.pi*28*t)))
        s = band(s, 250, 2200) * np.minimum(t/.01, 1) * np.clip((.24 - t)/.05, 0, 1)
        i = int(d*SR); out[i:i+n] += s
    return out * .7
NAMED.update({'ribbit': ribbit})

def tweet_long(dur, shift=0):
    BEAT = .535; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'G': ('G2', ['G3','B3','D4']), 'C': ('C3', ['G3','C4','E4']), 'Am': ('A2', ['A3','C4','E4']), 'D': ('D3', ['F#3','A3','D4']),
          'Em': ('E3', ['G3','B3','E4'])}
    FIFTH = {'G': 'D3', 'C': 'G2', 'Am': 'E3', 'D': 'A2', 'Em': 'B2'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(TW_A, TW_ACH), (TW_B, TW_BCH), (None, ['G','Em','C','D','G','Em','Am','D']), (TW_A, TW_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'G'),(None,'D')] + body[:nb - 4] + [(TW_A[6], 'D'), ([('G5',8)], 'G')]
    last = len(song) - 1
    ROLL = [0, 1, 2, 1, 0, 2, 1, 2]
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]
        if not fin:
            tr.add(upright(freq(root, shift), .45), t0, -.05, .55); tr.add(upright(freq(FIFTH[ch], shift), .45), t0 + 2*BEAT, -.05, .5)
            for k, idx in enumerate(ROLL): tr.add(bright_pluck(fr[idx]*2, .32), t0 + k*E, -.35 + (k % 3)*.2, .2 if mel else .3)
            if bi >= 2:
                tr.add(rim_click(), t0 + BEAT, .35, .25); tr.add(rim_click(), t0 + 3*BEAT, .35, .25)
                for k in range(8): tr.add(shaker(), t0 + k*E, .3, .06 if k % 2 else .1)
            if bi >= 2 and bi % 4 == 3: tr.add(trill(fr[2]*4, .5), t0 + 3*BEAT + E*.5, .5, .5)
        else:
            tr.add(upright(freq(root, shift), 1.6), t0, 0, .6)
            for k, f in enumerate(fr): tr.add(bright_pluck(f*2, 1.4), t0 + k*.07, -.2 + k*.2, .35)
            tr.add(trill(fr[2]*4, .8), t0 + .5, .5, .5)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*.9 + (1.6 if fin else 0)
                    tr.add(whistle_lead(f, L), t0 + p*E, .05, .9)
                p += ln
    return tr.buf

# ---------- "Find the Match! Winter Pairs" (learning #28, Can You Find It? with The Big Four at a pink winter dusk):
# ---------- gentle 4/4 'snow-globe stroll' in F, ~ 92 bpm – harmonium lead (new: reed-organ tone with a soft bellows swell and a
# ---------- slow tremolo), harp arpeggios in eighths, soft bass on 1 + 3, brushes, sleigh-bell shimmer every 4th bar ----------
PR_A = [[('C5',2),('F5',2),('A5',3),('G5',1)], [('F5',2),('E5',2),('C5',4)], [('D5',2),('F5',2),('A#5',3),('A5',1)], [('G5',6),('-',2)],
        [('A5',2),('C6',2),('A5',2),('F5',2)], [('A#5',3),('A5',1),('G5',4)], [('E5',2),('G5',2),('A#5',2),('E5',2)], [('F5',6),('-',2)]]
PR_ACH = ['F','C','A#','C','F','A#','C','F']
PR_B = [[('A5',3),('A#5',1),('C6',4)], [('A#5',2),('A5',2),('G5',4)], [('G5',3),('A5',1),('A#5',4)], [('A5',2),('G5',2),('F5',4)],
        [('D5',2),('F5',2),('A5',2),('D6',2)], [('C6',3),('A#5',1),('A5',4)], [('G5',2),('A5',2),('A#5',2),('E5',2)], [('F5',6),('-',2)]]
PR_BCH = ['F','Gm','C','F','Dm','F','C','F']

def harmonium(f, length):
    n = int(length*SR); t = tt(n)
    trem = 1 + .06*np.sin(2*np.pi*5.5*t)
    s = sum(((1/k) if k % 2 else (.6/k)) * np.sin(2*np.pi*k*f*t) for k in range(1, 9))
    s = band(s, 120, 4200)
    env = np.minimum(t/.12, 1) * np.clip((length - t)/.12, 0, 1) * (1 + .12*np.minimum(t/.6, 1))
    return s * env * trem * .16

def pairs_long(dur, shift=0):
    BEAT = .65; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'F': ('F2', ['F3','A3','C4']), 'C': ('C3', ['E3','G3','C4']), 'A#': ('A#2', ['F3','A#3','D4']), 'Gm': ('G2', ['G3','A#3','D4']),
          'Dm': ('D3', ['F3','A3','D4'])}
    FIFTH = {'F': 'C3', 'C': 'G2', 'A#': 'F2', 'Gm': 'D3', 'Dm': 'A2'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(PR_A, PR_ACH), (PR_B, PR_BCH), (None, ['F','Dm','A#','C','F','Dm','Gm','C']), (PR_A, PR_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'F'),(None,'C')] + body[:nb - 4] + [(PR_A[6], 'C'), ([('F5',8)], 'F')]
    last = len(song) - 1
    ARP = [0, 1, 2, 1, 0, 1, 2, 1]
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]
        if not fin:
            tr.add(soft_bass(freq(root, shift), BEAT*1.8), t0, -.05, .6); tr.add(soft_bass(freq(FIFTH[ch], shift), BEAT*1.8), t0 + 2*BEAT, -.05, .55)
            for k, idx in enumerate(ARP): tr.add(harp_note(fr[idx]*2, .9), t0 + k*E, -.3 + (k % 2)*.5, .22 if mel else .32)
            if bi >= 2: tr.add(brushes(BAR*.98), t0, .3, .06)
            if bi >= 2 and bi % 4 == 0: tr.add(jingle(), t0 + BEAT, .45, .25)
        else:
            tr.add(soft_bass(freq(root, shift), 2.0), t0, 0, .6)
            for k, f in enumerate(fr): tr.add(harp_note(f*2, 2.2), t0 + k*.1, -.3 + k*.3, .4)
            tr.add(jingle(), t0 + .3, .45, .3)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*.95 + (1.8 if fin else .04)
                    tr.add(harmonium(f, L), t0 + p*E, .05, .9)
                p += ln
    return tr.buf

# ---------- "Farm ABC" (learning #29, Little Truck Toet on a snowy winter farm): calm 6/8 'barn dance' in D, dotted quarter = .6 s –
# ---------- hammered-dulcimer lead (new: doubled, slightly detuned metallic strings with a soft hammer tick), boom-chick pizzicato bass
# ---------- + soft nylon chord plucks, a quiet shaker on the eighths, and a tiny far-away cowbell tinkle (new) every 4th bar ----------
FA_A = [[('A4',2),('D5',1),('F#5',2),('E5',1)], [('D5',2),('B4',1),('A4',3)], [('G4',2),('B4',1),('D5',2),('C#5',1)], [('E5',3),('-',3)],
        [('F#5',2),('A5',1),('B5',2),('A5',1)], [('G5',2),('E5',1),('C#5',3)], [('D5',2),('F#5',1),('E5',2),('C#5',1)], [('D5',3),('-',3)]]
FA_ACH = ['D','G','G','A','Bm','A','A','D']
FA_B = [[('B4',2),('D5',1),('G5',2),('F#5',1)], [('E5',2),('D5',1),('B4',3)], [('A4',2),('C#5',1),('E5',2),('D5',1)], [('C#5',3),('A4',3)],
        [('D5',2),('F#5',1),('A5',2),('B5',1)], [('A5',2),('F#5',1),('D5',3)], [('E5',2),('G5',1),('F#5',2),('E5',1)], [('D5',3),('-',3)]]
FA_BCH = ['G','Em','A','A','D','Bm','A','D']

def dulcimer(f, length=1.2):
    n = int(length*SR); t = tt(n); s = np.zeros(n)
    for det in (1.0, 1.0012):
        s += sum((1/k**1.1) * np.sin(2*np.pi*k*f*det*(1 + .0006*k*k)*t) * np.exp(-t*(2.2 + 1.8*k)) for k in range(1, 7))
    s += band(rng.standard_normal(n), 2500, 7000) * np.exp(-t/.004) * .25
    return s * np.minimum(t/.0015, 1) * np.clip((length - t)/.06, 0, 1) * .2

def cowbell_soft():
    n = int(.9*SR); t = tt(n)
    s = np.sin(2*np.pi*562*t) + .7*np.sin(2*np.pi*843*t) + .2*np.sin(2*np.pi*1310*t)*np.exp(-t/.05)
    return band(s, 300, 3000) * np.minimum(t/.003, 1) * np.exp(-t/.28) * .22
NAMED.update({'cowbell': cowbell_soft})

def farmabc_long(dur, shift=0):
    BEAT = .6; E = BEAT/3; BAR = 2*BEAT
    tr = Track(dur)
    CH = {'D': ('D3', ['D4','F#4','A4']), 'G': ('G2', ['D4','G4','B4']), 'A': ('A2', ['C#4','E4','A4']), 'Bm': ('B2', ['D4','F#4','B4']),
          'Em': ('E3', ['E4','G4','B4'])}
    FIFTH = {'D': 'A2', 'G': 'D3', 'A': 'E3', 'Bm': 'F#3', 'Em': 'B2'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(FA_A, FA_ACH), (FA_B, FA_BCH), (None, ['D','G','A','D','Bm','G','A','D']), (FA_A, FA_ACH)]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'D'),(None,'A')] + body[:nb - 4] + [(FA_A[6], 'A'), ([('D5',6)], 'D')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]
        if not fin:
            tr.add(pizz_bass(freq(root, shift), .55), t0, -.05, .75); tr.add(pizz_bass(freq(FIFTH[ch], shift), .5), t0 + BEAT, -.05, .65)
            for e in (1, 2, 4, 5): tr.add(pluck(fr, .4), t0 + e*E, .25, .16 if e in (2, 5) else .1)
            if bi >= 2:
                for e in range(6): tr.add(shaker(), t0 + e*E, .4, .1 if e % 3 == 0 else .05)
                if bi % 4 == 3: tr.add(cowbell_soft(), t0 + 4*E, -.5, .35)
            if mel is None and bi >= 2:
                for k, idx in enumerate([0, 1, 2, 1, 2, 1]): tr.add(dulcimer(fr[idx]*2, .7), t0 + k*E, -.3 + (k % 3)*.3, .32)
        else:
            tr.add(pizz_bass(freq(root, shift), 1.6), t0, 0, .75); tr.add(pluck(fr, 2.0), t0, .2, .3)
            for k, f in enumerate(fr): tr.add(dulcimer(f*2, 2.4), t0 + k*.12, -.3 + k*.3, .26)
            tr.add(cowbell_soft(), t0 + .5, -.5, .35)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = max(.9, ln*E*1.6) + (1.8 if fin else 0)
                    tr.add(dulcimer(f, L), t0 + p*E, .05, .5 if fin else .75)
                    if ln >= 2: tr.add(dulcimer(f, .5), t0 + (p + ln - 1)*E, .1, .25)   # soft re-strike, dulcimer style
                p += ln
    return tr.buf

# ---------- "10 Gingerbread Cookies" (learning #30, counting with The Big Four, cookies hop out of a little oven at pink dusk):
# ---------- cosy 4/4 'bakery stroll' in B-flat, ~ 96 bpm – FM bell lead (new: two-operator FM bell/e-piano tone with a soft
# ---------- metallic shimmer), felt piano on the off-beats, round upright bass on 1 + 3 with a walking passing note, brushes,
# ---------- wooden-spoon taps on a mixing bowl (new) on 2 + 4 every other bar, oven-timer ding (new) at the very end ----------
GB_A = [[('F5',2),('A#5',2),('D6',3),('C6',1)], [('A#5',2),('G5',2),('F5',4)], [('D#5',2),('G5',2),('C6',3),('A#5',1)], [('A5',6),('-',2)],
        [('F5',2),('A#5',2),('D6',2),('F6',2)], [('D#6',2),('D6',2),('C6',4)], [('A#5',2),('C6',2),('A5',2),('C6',2)], [('A#5',6),('-',2)]]
GB_ACH = ['A#','Gm','D#','F','A#','Cm','F','A#']
GB_B = [[('D6',3),('C6',1),('A#5',2),('G5',2)], [('A5',4),('F5',4)], [('G5',2),('A#5',2),('D#6',3),('D6',1)], [('C6',6),('-',2)],
        [('A#5',2),('A5',2),('G5',2),('A#5',2)], [('A5',3),('G5',1),('F5',4)], [('G5',2),('A5',2),('A#5',2),('C6',2)], [('D6',6),('-',2)]]
GB_BCH = ['Gm','Dm','D#','F','Gm','Dm','Cm','F']

def fm_bell(f, length):
    n = int(length*SR); t = tt(n)
    idx = 2.2*np.exp(-t/.35) + .3
    s = np.sin(2*np.pi*f*t + idx*np.sin(2*np.pi*f*2.0*t)) + .25*np.sin(2*np.pi*f*3.5*t)*np.exp(-t/.12)
    env = np.minimum(t/.003, 1) * np.exp(-t/(.55 + .25*min(length, 2))) * np.clip((length - t)/.06, 0, 1)
    return s * env * .26

def spoon_tap(high=False):
    n = int(.25*SR); t = tt(n); f = 1180 if high else 920
    s = np.sin(2*np.pi*f*t) + .5*np.sin(2*np.pi*f*2.71*t)*np.exp(-t/.03) + band(rng.standard_normal(n), 1500, 6000)*np.exp(-t/.006)*.4
    return s * np.minimum(t/.001, 1) * np.exp(-t/.07) * .22

def oven_ding():
    n = int(2.2*SR); t = tt(n)
    s = np.sin(2*np.pi*1568*t) + .4*np.sin(2*np.pi*1568*2.76*t)*np.exp(-t/.2) + .2*np.sin(2*np.pi*1568*5.4*t)*np.exp(-t/.06)
    return s * np.minimum(t/.002, 1) * np.exp(-t/.7) * .2
NAMED.update({'spoontap': spoon_tap, 'ovending': oven_ding})

def gingerbread_long(dur, shift=0):
    BEAT = .625; BAR = 4*BEAT; E = BEAT/2
    tr = Track(dur)
    CH = {'A#': ('A#2', ['D4','F4','A#4']), 'Gm': ('G2', ['D4','G4','A#4']), 'D#': ('D#3', ['D#4','G4','A#4']), 'F': ('F2', ['C4','F4','A4']),
          'Cm': ('C3', ['C4','D#4','G4']), 'Dm': ('D3', ['D4','F4','A4'])}
    PASS = {'A#': 'C3', 'Gm': 'A2', 'D#': 'F3', 'F': 'G2', 'Cm': 'D3', 'Dm': 'E3'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(GB_A, GB_ACH), (GB_B, GB_BCH), (None, ['A#','Gm','Cm','F','A#','D#','F','A#']), (GB_A, GB_ACH)]
    while len(body) < nb - 3:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'A#'),(None,'F')] + body[:nb - 3] + [([('A#5',8)], 'A#')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if not fin:
            tr.add(upright(rf, 1.1), t0, -.05, .8); tr.add(upright(rf*1.5, .5), t0 + 2*BEAT, -.05, .65)
            tr.add(upright(freq(PASS[ch], shift), .5), t0 + 3*BEAT + E, -.05, .45)
            for b in range(4): tr.add(felt_chord(fr, .4), t0 + b*BEAT + E, -.25, .26)
            if bi >= 2:
                tr.add(brushes(BAR*.98), t0, .3, .07)
                if bi % 2 == 1:
                    for b in (1, 3): tr.add(spoon_tap(b == 3), t0 + b*BEAT, .45, .5)
            if mel is None and bi >= 2:
                for k, idx in enumerate([0, 1, 2, 1, 2, 1, 0, 2]): tr.add(fm_bell(fr[idx]*2, .9), t0 + k*E, -.3 + (k % 3)*.3, .3)
        else:
            tr.add(upright(rf, 2.4), t0, 0, .8); tr.add(felt_chord(fr, 2.4), t0, -.25, .32)
            for k, f in enumerate(fr): tr.add(fm_bell(f*2, 2.6), t0 + k*.14, -.3 + k*.3, .32)
            tr.add(oven_ding(), t0 + 1.2, .3, .5)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*1.1 + (2.2 if fin else .4)
                    tr.add(fm_bell(f, L), t0 + p*E, .05, .9)
                p += ln
    return tr.buf

# ---------- "Iggy the Ice Machine" (episode en23, Toet's Helper Friends on a frozen pond): gliding 3/4 'skating waltz' in D,
# ---------- dotted-half = 1.5 s – koto-style plucked lead (new: bright plucked string with a little pitch 'press' at the onset),
# ---------- tuba-like bass on beat 1, nylon chord strums + soft hand-claps (new) on beats 2 + 3, an ice-bell glint every 4th bar ----------
IG_A = [[('A4',2),('D5',2),('F#5',2)], [('A5',4),('F#5',2)], [('G5',2),('F#5',2),('E5',2)], [('E5',6)],
        [('E5',2),('G5',2),('B5',2)], [('A5',4),('G5',2)], [('F#5',2),('E5',2),('C#5',2)], [('D5',6)]]
IG_ACH = ['D','D','A','A','Em','A','A','D']
IG_B = [[('B4',2),('D5',2),('G5',2)], [('B5',4),('A5',2)], [('A5',2),('F#5',2),('D5',2)], [('F#5',4),('-',2)],
        [('E5',2),('G5',2),('B5',2)], [('A5',3),('G5',1),('F#5',2)], [('E5',2),('C#5',2),('A4',2)], [('D5',6)]]
IG_BCH = ['G','G','D','D','Em','D','A','D']

def koto_lead(f, length):
    n = int(length*SR); t = tt(n)
    bend = 1 + .012*np.exp(-t/.04)
    ph = 2*np.pi*f*np.cumsum(bend)/SR
    s = sum((1/k) * np.sin(k*ph) * np.exp(-t*(1.4 + 1.3*k)) for k in range(1, 8))
    s += band(rng.standard_normal(n), 1800, 6000) * np.exp(-t/.005) * .3
    return s * np.minimum(t/.002, 1) * np.clip((length - t)/.08, 0, 1) * .24

def soft_clap():
    n = int(.22*SR); t = tt(n); nz = band(rng.standard_normal(n), 900, 3500); env = np.zeros(n)
    for d in (0, .009, .018):
        m = t >= d; env[m] += np.exp(-(t[m] - d)/(.006 if d < .018 else .05))
    return nz * env * .12
NAMED.update({'clap': soft_clap})

def iggy_long(dur, shift=0):
    BEAT = .5; E = BEAT/2; BAR = 3*BEAT
    tr = Track(dur)
    CH = {'D': ('D3', ['D4','F#4','A4']), 'A': ('A2', ['C#4','E4','A4']), 'Em': ('E3', ['E4','G4','B4']), 'G': ('G2', ['D4','G4','B4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(IG_A, IG_ACH), (IG_B, IG_BCH), (None, ['D','G','A','D','Em','G','A','D']), (IG_A, IG_ACH)]
    while len(body) < nb - 3:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'D'),(None,'A')] + body[:nb - 3] + [([('D5',6)], 'D')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if not fin:
            tr.add(tuba(rf, 1.0), t0, -.05, .45)
            for b in (1, 2): tr.add(nylon(fr, .45), t0 + b*BEAT, .25, .3)
            if bi >= 2:
                for b in (1, 2): tr.add(soft_clap(), t0 + b*BEAT, .35, .5)
                if bi % 4 == 3: tr.add(celesta(fr[2]*4, 1.4), t0 + 2*BEAT + E, .5, .18)
            if mel is None and bi >= 2:
                for k, idx in enumerate([0, 1, 2, 1, 2, 1]): tr.add(koto_lead(fr[idx]*2, .6), t0 + k*E, -.3 + (k % 3)*.3, .28)
        else:
            tr.add(tuba(rf, 2.0), t0, 0, .45); tr.add(nylon(fr, 2.2), t0, .2, .35)
            tr.add(celesta(fr[2]*4, 2.0), t0 + .4, .5, .22)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*1.4 + (2.0 if fin else .3)
                    tr.add(koto_lead(f, L), t0 + p*E, .05, .85)
                p += ln
    return tr.buf

# ---------- "Find the Missing Piece!" (learn31, Can You Find It? winter puzzles with Little Truck Toet): gentle 6/8 'thinking' tune
# ---------- in A, dotted quarter = .75 s – tine-glock lead (new: kalimba tine doubled with a glockenspiel shimmer an octave up),
# ---------- pizzicato string section on the off-eighths (new: detuned 3-voice pizz with a wooden body), pizzicato bass, warm pad,
# ---------- a soft low woodblock tock now and then; sfx: 'pztock' (pause), 'pzslide' (piece slides), 'pzclick' (piece clicks in) ----------
PZ_A = [[('E5',2),('A5',1),('C#6',3)], [('B5',2),('A5',1),('E5',3)], [('F#5',2),('A5',1),('D6',3)], [('C#6',3),('B5',3)],
        [('A5',2),('C#6',1),('E6',3)], [('D6',2),('C#6',1),('B5',3)], [('A5',2),('B5',1),('G#5',2),('B5',1)], [('A5',6)]]
PZ_ACH = ['A','E','D','E','A','D','E','A']
PZ_B = [[('F#5',3),('E5',2),('C#5',1)], [('D5',2),('F#5',1),('A5',3)], [('E5',3),('G#5',2),('B5',1)], [('A5',3),('-',3)],
        [('F#5',2),('A5',1),('D6',2),('C#6',1)], [('B5',3),('A5',2),('F#5',1)], [('E5',2),('G#5',1),('B5',2),('D6',1)], [('C#6',3),('A5',3)]]
PZ_BCH = ['F#m','D','E','A','D','Bm','E','A']

def tine_glock(f, length):
    n = int(length*SR); t = tt(n)
    tine = np.sin(2*np.pi*f*t)*np.exp(-t/.9) + .3*np.sin(2*np.pi*5.4*f*t)*np.exp(-t/.04)
    shim = .22*np.sin(2*np.pi*2*f*t)*np.exp(-t/.6) + .08*np.sin(2*np.pi*2*2.76*f*t)*np.exp(-t/.12)
    click = band(rng.standard_normal(n), 2500, 8000) * np.exp(-t/.004) * .06
    return (tine + shim + click) * np.minimum(t/.002, 1) * np.clip((length - t)/.08, 0, 1) * .32

def pizz_section(freqs, length=.4):
    n = int(length*SR); out = np.zeros(n)
    for j, f in enumerate(freqs):
        for v, d in enumerate((-.004, 0, .005)):
            off = int((.004*v + .003*j)*SR); m = n - off
            if m <= 0: continue
            t = tt(m); ff = f*(1 + d)
            s = sum((1/k**1.5) * np.sin(2*np.pi*k*ff*t) * np.exp(-t*(6 + 4*k)) for k in range(1, 5))
            out[off:] += s * np.minimum(t/.003, 1)
    t = tt(n)
    out += band(rng.standard_normal(n), 300, 1200) * np.exp(-t/.01) * .15
    return out * np.clip((length - t)/.04, 0, 1) / (len(freqs)*3) * .7

def pz_tock():
    n = int(.15*SR); t = tt(n); f0 = 620
    return (np.sin(2*np.pi*f0*t) + .35*np.sin(2*np.pi*f0*1.9*t)*np.exp(-t/.012)) * np.minimum(t/.0008, 1) * np.exp(-t/.035) * .32

def pz_slide():
    n = int(1.0*SR); t = tt(n)
    env = np.sin(np.pi*np.clip(t/1.0, 0, 1))**2
    return band(rng.standard_normal(n), 700, 2600) * env * .07

def pz_click():
    n = int(.9*SR); t = tt(n); out = np.zeros(n)
    for d, g in ((0, 1.0), (.035, .7)):
        m = t >= d; td = t[m] - d
        out[m] += (band(rng.standard_normal(m.sum()), 1500, 6000)*np.exp(-td/.004)*.5 + np.sin(2*np.pi*1400*td)*np.exp(-td/.012)*.5) * g
    out += np.sin(2*np.pi*np.cumsum(160 + 60*np.exp(-t/.02))/SR) * np.exp(-t/.05) * .45
    m = t >= .08; td = t[m] - .08
    out[m] += (np.sin(2*np.pi*2637*td) + .3*np.sin(2*np.pi*2637*2.76*td)*np.exp(-td/.08)) * np.exp(-td/.35) * .12
    return out * .35
NAMED.update({'pztock': pz_tock, 'pzslide': pz_slide, 'pzclick': pz_click})

def puzzle_long(dur, shift=0):
    E = .25; BEAT = 3*E; BAR = 6*E
    tr = Track(dur)
    CH = {'A': ('A2', ['C#4','E4','A4']), 'E': ('E2', ['B3','E4','G#4']), 'D': ('D3', ['D4','F#4','A4']),
          'F#m': ('F#2', ['C#4','F#4','A4']), 'Bm': ('B2', ['B3','D4','F#4'])}
    FIFTH = {'A': 'E3', 'E': 'B2', 'D': 'A2', 'F#m': 'C#3', 'Bm': 'F#2'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(PZ_A, PZ_ACH), (None, ['A','F#m','D','E','A','F#m','D','E']), (PZ_B, PZ_BCH), (PZ_A, PZ_ACH)]
    while len(body) < nb - 3:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'A'),(None,'E')] + body[:nb - 3] + [([('A5',6)], 'A')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if not fin:
            tr.add(pizz_bass(rf, .7), t0, -.05, .75); tr.add(pizz_bass(freq(FIFTH[ch], shift), .6), t0 + BEAT, -.05, .55)
            for e in (1, 2, 4, 5): tr.add(pizz_section(fr, .35), t0 + e*E, .25, .5 if e in (1, 4) else .38)
            if bi % 2 == 0: tr.add(warm_pad(fr, 2*BAR + .4), t0, -.2, .22)
            if bi >= 2 and bi % 2 == 1: tr.add(pz_tock(), t0 + 5*E, .4, .3)
            if mel is None and bi >= 2:
                for k, idx in enumerate([0, 2, 1, 2, 0, 1]): tr.add(tine_glock(fr[idx]*2, .7), t0 + k*E, -.35 + (k % 3)*.35, .26)
        else:
            tr.add(pizz_bass(rf, 2.0), t0, 0, .75); tr.add(warm_pad(fr, 3.0), t0, -.2, .3)
            for k, f in enumerate(fr): tr.add(tine_glock(f*2, 2.6), t0 + k*.16, -.3 + k*.3, .3)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*1.3 + (2.4 if fin else .35)
                    tr.add(tine_glock(f, L), t0 + p*E, .05, .9)
                p += ln
    return tr.buf

# ---------- "Sorry, Nico!" (episode en24, The Big Four, snowman + saying sorry): warm gentle 4/4 in F, beat = .62 s –
# ---------- chalumeau clarinet lead (new: low woody clarinet, odd harmonics, breath + slow delayed vibrato), fingerpicked
# ---------- steel-string guitar (new: bright pick, inharmonic partials that darken as they ring), bowed cello bass (new),
# ---------- soft brush swishes on 2 + 4; a tender D-minor passage for the sad part (sparser, quarter-note picking, long cello)
# ---------- and a brighter return; sfx: 'crunch' (snow steps), 'poof' (snow puff), 'roll' (snowball rolling) ----------
SR_A = [[('C5',2),('F5',2),('A5',3),('G5',1)], [('F5',2),('E5',2),('D5',2),('C5',2)], [('D5',2),('E5',2),('F5',2),('G5',2)], [('A5',6),('-',2)],
        [('A5',2),('C6',2),('A5',2),('F5',2)], [('G5',3),('F5',1),('E5',2),('G5',2)], [('F5',2),('A5',2),('G5',2),('E5',2)], [('F5',6),('-',2)]]
SR_ACH = ['F','Dm','Bb','F','F','C','C','F']
SR_B = [[('A5',3),('A#5',1),('C6',4)], [('D6',2),('C6',2),('A#5',2),('A5',2)], [('G5',3),('A5',1),('A#5',4)], [('A5',6),('-',2)],
        [('F5',2),('G5',2),('A5',2),('C6',2)], [('A#5',3),('A5',1),('G5',4)], [('E5',2),('G5',2),('A#5',2),('E5',2)], [('F5',6),('-',2)]]
SR_BCH = ['F','Bb','Gm','F','F','Gm','C','F']
SR_SAD = [[('A4',4),('D5',4)], [('F5',4),('E5',2),('D5',2)], [('E5',4),('C5',4)], [('D5',6),('-',2)],
          [('F5',3),('E5',1),('D5',4)], [('C5',3),('D5',1),('E5',4)], [('F5',2),('E5',2),('D5',2),('C#5',2)], [('D5',6),('-',2)]]
SR_SADCH = ['Dm','Bb','C','Dm','Bb','C','A','Dm']

def sr_clarinet(f, length):
    n = int(length*SR); t = tt(n)
    vib = 1 + .005*np.sin(2*np.pi*4.8*t)*np.clip((t - .3)/.4, 0, 1)
    ph = 2*np.pi*np.cumsum(f*vib)/SR
    s = np.sin(ph) + .42*np.sin(3*ph) + .2*np.sin(5*ph) + .08*np.sin(7*ph) + .05*np.sin(2*ph)
    s += band(rng.standard_normal(n), 1200, 4000) * (np.exp(-t/.06)*.18 + .02)
    env = np.minimum(t/.06, 1) * np.clip((length - t)/.12, 0, 1) * (1 - .15*np.minimum(t/1.5, 1))
    return band(s, 120, 5000) * env * .22

def steel_pick(f, length=.9):
    n = int(length*SR); t = tt(n)
    s = sum((1/k**1.1) * np.sin(2*np.pi*k*f*(1 + .0007*k*k)*t) * np.exp(-t*(1.6 + 1.1*k)) for k in range(1, 9))
    s += band(rng.standard_normal(n), 2500, 7000) * np.exp(-t/.003) * .25
    return s * np.minimum(t/.0015, 1) * np.clip((length - t)/.06, 0, 1) * .3

def sr_cello(f, length):
    n = int(length*SR); t = tt(n)
    vib = 1 + .004*np.sin(2*np.pi*5.0*t)*np.clip((t - .2)/.4, 0, 1)
    ph = 2*np.pi*np.cumsum(f*vib)/SR
    s = sum((1/k) * np.sin(k*ph) for k in range(1, 9))
    s += band(rng.standard_normal(n), 300, 2000) * .03
    env = np.minimum(t/.14, 1) * np.clip((length - t)/.2, 0, 1)
    return band(s, 40, 1800) * env * .3

def sr_brush():
    n = int(.32*SR); t = tt(n)
    return band(rng.standard_normal(n), 1500, 7000) * np.minimum(t/.03, 1) * np.exp(-t/.09) * .1

def snow_crunch():
    n = int(.22*SR); t = tt(n); out = np.zeros(n)
    for d in (0, .025, .05, .08):
        m = t >= d; td = t[m] - d
        out[m] += band(rng.standard_normal(m.sum()), 600, 5000) * np.exp(-td/.018) * (1 - d*6)
    out += band(rng.standard_normal(n), 150, 600) * np.exp(-t/.03) * .4
    return out * .4

def snow_poof():
    n = int(1.4*SR); t = tt(n)
    whump = np.sin(2*np.pi*np.cumsum(70 + 50*np.exp(-t/.05))/SR) * np.exp(-t/.12)
    hiss = band(rng.standard_normal(n), 300, 3000) * np.minimum(t/.02, 1) * np.exp(-t/.35)
    sparkle = sum(np.sin(2*np.pi*f*np.clip(t - d, 0, None)) * np.exp(-np.clip(t - d, 0, None)/.25) * (t >= d)
                  for f, d in ((2093, .25), (2637, .38), (3136, .5))) * .08
    return (whump * .7 + hiss * .5 + sparkle) * .6

def snow_roll(length=3.2):
    n = int(length*SR); t = tt(n)
    rumble = band(rng.standard_normal(n), 80, 500) * (.7 + .3*np.sin(2*np.pi*2.2*t))
    crisp = band(rng.standard_normal(n), 1500, 5000) * (rng.random(n) < .004)
    crisp = np.convolve(crisp, np.exp(-np.arange(300)/60), 'same')
    env = np.minimum(t/.3, 1) * np.clip((length - t)/.5, 0, 1)
    return (rumble * .5 + crisp * .5) * env * .5
NAMED.update({'crunch': snow_crunch, 'poof': snow_poof, 'roll': snow_roll})

def sorry_long(dur, shift=0, sad=None):
    BEAT = .62; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'F': ('F2', ['F3','A3','C4','F4']), 'Dm': ('D2', ['D3','A3','D4','F4']), 'Bb': ('A#1', ['A#2','F3','A#3','D4']),
          'C': ('C2', ['C3','G3','C4','E4']), 'Gm': ('G1', ['G2','D3','G3','A#3']), 'A': ('A1', ['A2','E3','A3','C#4'])}
    s0, s1 = sad if sad else (-1, -1)
    nb = int(dur // BAR)
    hcyc = [(SR_A, SR_ACH), (SR_B, SR_BCH), (None, ['F','Dm','Bb','C','F','Dm','Bb','C']), (SR_A, SR_ACH)]
    happy = []
    for i in range(nb // 8 + 3):
        m, c = hcyc[i % 4]; happy += list(zip(m if m else [None]*8, c))
    back = list(zip(SR_B, SR_BCH)) + list(zip(SR_A, SR_ACH)) + list(zip([None]*8, ['F','Dm','Bb','C']*2)) + list(zip(SR_A, SR_ACH))
    hi = 0; si = 0; bi2 = 0; returned = False
    for bi in range(nb):
        t0 = bi*BAR; fin = bi == nb - 1
        in_sad = s0 <= t0 < s1
        if bi < 2: mel, ch = None, 'F'
        elif fin: mel, ch = [('F5',8)], 'F'
        elif in_sad: mel, ch = list(zip(SR_SAD, SR_SADCH))[si % 8]; si += 1
        elif t0 >= s1 > 0: mel, ch = back[bi2 % len(back)]; bi2 += 1
        else: mel, ch = happy[hi]; hi += 1
        root, voic = CH[ch]; rf = freq(root, shift); fr = [freq(nn, shift) for nn in voic]
        if fin:
            tr.add(sr_cello(rf, 3.2), t0, -.1, .6)
            for k, f in enumerate(fr): tr.add(steel_pick(f, 2.8), t0 + k*.09, -.3 + k*.2, .6)
        elif in_sad:
            tr.add(sr_cello(rf, BAR + .1), t0, -.1, .5)
            for b, idx in enumerate([0, 2, 3, 2]): tr.add(steel_pick(fr[idx], 1.2), t0 + b*BEAT, -.25 + .15*b, .45)
        else:
            tr.add(sr_cello(rf, 2*BEAT - .05), t0, -.1, .55); tr.add(sr_cello(rf*1.5, 2*BEAT - .05), t0 + 2*BEAT, -.1, .38)
            for e, idx in enumerate([0, 2, 3, 2, 1, 2, 3, 2]): tr.add(steel_pick(fr[idx], .8), t0 + e*E, -.3 + .08*e, .42 if e % 2 == 0 else .3)
            if bi >= 2:
                for b in (1, 3): tr.add(sr_brush(), t0 + b*BEAT, .35, .8)
            if mel is None and bi >= 2:
                for k, idx in enumerate([3, 2, 3, 1]): tr.add(sr_clarinet(fr[idx]*2, 2*E), t0 + (k*2 + 1)*E, .1, .35)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*1.05 + (2.5 if fin else .08)
                    tr.add(sr_clarinet(f, L), t0 + p*E, .05, .7 if in_sad else .85)
                p += ln
    return tr.buf

# ---------- "Music ABC" (learning ABC #11, The Big Four, bandstand): bouncy-but-calm 4/4 'little parade' in G, beat = .6 s –
# ---------- soft muted trombone lead (new: brassy odd+even partials through a cup-mute band-pass, slow lip slide into each note),
# ---------- clavinet-style off-beat comping (new: bright plucked string with a quick damp), round pizz bass on 1 + 3,
# ---------- brushes on 2 + 4, a warm pad every two bars. Kept quiet: every letter plays its own instrument sound on top.
# ---------- new sfx (one per instrument): 'reed', 'reedchord', 'mflute', 'pluck', 'strum', 'bow', 'cymbal', 'tri', 'bell',
# ---------- 'kazoo', 'pianoup', 'rattle', 'shaker', 'lyre' ----------
MA_A = [[('D5',2),('G5',2),('B5',2),('A5',2)], [('G5',2),('E5',2),('D5',4)], [('E5',2),('G5',2),('A5',2),('B5',2)], [('A5',6),('-',2)],
        [('B5',2),('D6',2),('B5',2),('G5',2)], [('A5',3),('G5',1),('E5',2),('G5',2)], [('D5',2),('E5',2),('G5',2),('A5',2)], [('G5',6),('-',2)]]
MA_ACH = ['G','C','Em','D','G','C','D','G']
MA_B = [[('E5',2),('G5',2),('C6',4)], [('B5',2),('A5',2),('G5',4)], [('A5',2),('B5',2),('D6',4)], [('B5',6),('-',2)],
        [('C6',2),('B5',2),('A5',2),('G5',2)], [('E5',3),('G5',1),('A5',4)], [('B5',2),('A5',2),('E5',2),('F#5',2)], [('G5',6),('-',2)]]
MA_BCH = ['C','G','D','G','Am','C','D','G']

def ma_trombone(f, length):
    n = int(length*SR); t = tt(n)
    glide = 1 - .03*np.exp(-t/.05)                       # lip slide up into the note
    vib = 1 + .004*np.sin(2*np.pi*5.2*t)*np.clip((t - .35)/.4, 0, 1)
    ph = 2*np.pi*np.cumsum(f*glide*vib)/SR
    bright = .55 + .45*np.minimum(t/.12, 1)
    s = sum((1/k**1.05) * np.sin(k*ph) * (bright if k > 3 else 1) for k in range(1, 11))
    s += band(rng.standard_normal(n), 400, 2500) * np.exp(-t/.04) * .06
    env = np.minimum(t/.07, 1) * np.clip((length - t)/.14, 0, 1) * (1 - .18*np.minimum(t/2, 1))
    return band(s, 160, 2600) * env * .16

def ma_clav(f, length=.3):
    n = int(length*SR); t = tt(n)
    s = sum((1/k**.9) * np.sin(2*np.pi*k*f*t) * np.exp(-t*(6 + 3*k)) for k in range(1, 8))
    return s * np.minimum(t/.001, 1) * np.clip((length - t)/.04, 0, 1) * .3

def musicabc_long(dur, shift=0):
    BEAT = .6; BAR = 4*BEAT; E = BEAT/2
    tr = Track(dur)
    CH = {'G': ('G2', ['B3','D4','G4']), 'C': ('C3', ['C4','E4','G4']), 'Em': ('E2', ['B3','E4','G4']), 'D': ('D3', ['D4','F#4','A4']),
          'Am': ('A2', ['A3','C4','E4'])}
    FIFTH = {'G': 'D3', 'C': 'G2', 'Em': 'B2', 'D': 'A2', 'Am': 'E3'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(MA_A, MA_ACH), (None, MA_ACH), (MA_B, MA_BCH), (None, MA_BCH)]
    while len(body) < nb - 3:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'G'),(None,'D')] + body[:nb - 3] + [([('G5',8)], 'G')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]
        if not fin:
            tr.add(pizz_bass(freq(root, shift), .8), t0, -.05, .7); tr.add(pizz_bass(freq(FIFTH[ch], shift), .7), t0 + 2*BEAT, -.05, .55)
            for b in (1, 3): tr.add(brush_hit(), t0 + b*BEAT, .2, .18)
            for e in (1, 3, 5, 7):
                for k, f in enumerate(fr): tr.add(ma_clav(f, .26), t0 + e*E + k*.006, .3, .12)
            if bi % 2 == 0: tr.add(warm_pad(fr, 2*BAR + .4), t0, -.2, .16)
        else:
            tr.add(pizz_bass(freq(root, shift), 2.0), t0, 0, .7); tr.add(warm_pad(fr, 3.0), t0, -.2, .25)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    tr.add(ma_trombone(freq(note, shift - 12), ln*E*1.05 + (1.8 if fin else .08)), t0 + p*E, -.1, .85)
                p += ln
    return tr.buf

def ma_reed(note='C4', length=1.0):
    f = freq(note) if isinstance(note, str) else note
    n = int(length*SR); t = tt(n); trem = 1 + .25*np.sin(2*np.pi*5.5*t)
    ph = 2*np.pi*f*t
    s = sum((1/k) * np.sin(k*ph) for k in range(1, 12, 2)) + .5*sum((1/k) * np.sin(k*ph*1.003) for k in range(2, 10, 2))
    return band(s, 150, 4000) * trem * np.minimum(t/.05, 1) * np.clip((length - t)/.15, 0, 1) * .22
def ma_reedchord(note='C4', length=1.2):
    f = freq(note); return sum(ma_reed(f*r, length) for r in (1, 1.26, 1.5)) * .6
def ma_flute(note='G5', length=1.0):
    f = freq(note); n = int(length*SR); t = tt(n)
    vib = 1 + .006*np.sin(2*np.pi*5*t)*np.clip((t - .2)/.3, 0, 1); ph = 2*np.pi*np.cumsum(f*vib)/SR
    s = np.sin(ph) + .12*np.sin(2*ph) + band(rng.standard_normal(n), f*.8, f*3) * .12
    return s * np.minimum(t/.08, 1) * np.clip((length - t)/.2, 0, 1) * .4
def ma_pluck(note='G3', length=1.4, bright=1.0):
    f = freq(note) if isinstance(note, str) else note; n = int(length*SR); t = tt(n)
    s = sum((1/k**1.2) * np.sin(2*np.pi*k*f*t) * np.exp(-t*(1.5 + 1.4*k/bright)) for k in range(1, 10))
    s += band(rng.standard_normal(n), 2000, 6000) * np.exp(-t/.003) * .2
    return s * np.minimum(t/.001, 1) * np.clip((length - t)/.08, 0, 1) * .45
def ma_strum(note='G3', length=1.8):
    f = freq(note); out = np.zeros(int((length + .2)*SR))
    for k, r in enumerate((1, 1.26, 1.5, 2)):
        s = ma_pluck(f*r, length); i = int(k*.035*SR); out[i:i+len(s)] += s
    return out * .6
def ma_lyre(note='C5'):
    f = freq(note); out = np.zeros(int(2.2*SR))
    for k, r in enumerate((1, 1.26, 1.5, 2, 2.52)):
        s = ma_pluck(f*r, 1.8, .6); i = int(k*.09*SR); out[i:i+len(s)] += s
    return out * .5
def ma_bow(note='A4', length=1.3):
    f = freq(note); n = int(length*SR); t = tt(n)
    vib = 1 + .006*np.sin(2*np.pi*5.5*t)*np.clip((t - .25)/.3, 0, 1); ph = 2*np.pi*np.cumsum(f*vib)/SR
    s = sum((1/k) * np.sin(k*ph) for k in range(1, 10)) + band(rng.standard_normal(n), 1500, 5000) * .03
    return band(s, 200, 4500) * np.minimum(t/.18, 1) * np.clip((length - t)/.3, 0, 1) * .25
def ma_cymbal(length=1.6):
    n = int(length*SR); t = tt(n)
    return band(rng.standard_normal(n), 4000, 12000) * np.minimum(t/.004, 1) * np.exp(-t/.5) * .35
def ma_tri(length=2.0):
    n = int(length*SR); t = tt(n)
    return sum(np.sin(2*np.pi*f*t) * np.exp(-t/d) * g for f, d, g in ((1900, .9, 1), (5130, .6, .5), (7400, .35, .3))) * np.minimum(t/.001, 1) * .25
def ma_bell(note='A5', length=2.2):
    f = freq(note); n = int(length*SR); t = tt(n)
    return sum(np.sin(2*np.pi*f*r*t) * np.exp(-t/d) * g for r, d, g in ((1, .9, 1), (2.0, .5, .4), (2.76, .3, .3), (5.4, .12, .2))) * np.minimum(t/.001, 1) * .3
def ma_kazoo(note='D5', length=.9):
    f = freq(note); n = int(length*SR); t = tt(n)
    ph = 2*np.pi*np.cumsum(f*(1 + .01*np.sin(2*np.pi*6*t)))/SR
    s = np.sign(np.sin(ph)) * .5 + np.sin(ph) + band(rng.standard_normal(n), 1500, 4000) * .15
    return band(s, 300, 3500) * np.minimum(t/.04, 1) * np.clip((length - t)/.1, 0, 1) * .14
def ma_pianoup(note='C5'):
    f = freq(note); out = np.zeros(int(2.0*SR))
    for k, r in enumerate((1, 1.26, 1.5, 2)):
        n = int(1.4*SR); t = tt(n); s = sum((1/h**1.5) * np.sin(2*np.pi*h*f*r*t) * np.exp(-t*(1.2 + h)) for h in range(1, 7)) * np.minimum(t/.002, 1)
        i = int(k*.2*SR); out[i:i+n] += s
    return out * .3
def ma_rattle():
    out = np.zeros(int(.6*SR))
    for k in range(6):
        n = int(.03*SR); tl = tt(n); s = band(rng.standard_normal(n), 1500, 6000) * np.exp(-tl/.008)
        i = int(k*.08*SR + rng.uniform(0, .01)*SR); out[i:i+n] += s * (1 - k*.1)
    return out * .5
def ma_shaker():
    n = int(.5*SR); t = tt(n)
    return band(rng.standard_normal(n), 3000, 10000) * (np.sin(np.pi*np.clip(t/.18, 0, 1)) + np.sin(np.pi*np.clip((t - .25)/.18, 0, 1)) * (t > .25)) * .3
NAMED.update({'reed': ma_reed, 'reedchord': ma_reedchord, 'mflute': ma_flute, 'pluck': ma_pluck, 'strum': ma_strum, 'bow': ma_bow,
              'cymbal': ma_cymbal, 'tri': ma_tri, 'bell': ma_bell, 'kazoo': ma_kazoo, 'pianoup': ma_pianoup, 'rattle': ma_rattle,
              'shaker': ma_shaker, 'lyre': ma_lyre})

# ---------- "10 Little Reindeer" (learn33, Counting with Little Truck Toet, snowy hill at dusk): gentle trotting 6/8 in G,
# ---------- dotted quarter = .78 s – bowed-psaltery lead (new: soft swelling bowed metal string with a sympathetic shimmer),
# ---------- coconut-shell hoof clops on the eighths (new: two hollow wooden shells, 'clip-clop'), plucked bass, warm pad,
# ---------- a soft high bell shimmer every 4th bar; sfx: 'clops' (a reindeer trots down the hill) ----------
RD_A = [[('D5',2),('G5',1),('B5',3)], [('A5',2),('G5',1),('E5',3)], [('C6',2),('B5',1),('A5',3)], [('B5',3),('D5',3)],
        [('E5',2),('G5',1),('C6',3)], [('B5',2),('A5',1),('G5',3)], [('A5',2),('B5',1),('F#5',2),('A5',1)], [('G5',6)]]
RD_ACH = ['G','Em','C','G','C','G','D','G']
RD_B = [[('B5',3),('A5',2),('G5',1)], [('E5',2),('G5',1),('B5',3)], [('A5',3),('F#5',2),('D5',1)], [('G5',3),('-',3)],
        [('C6',2),('B5',1),('A5',2),('G5',1)], [('B5',3),('G5',2),('E5',1)], [('A5',2),('C6',1),('B5',2),('A5',1)], [('G5',3),('D5',3)]]
RD_BCH = ['G','Em','D','G','Am','Em','D','G']

def psaltery(f, length):
    n = int(length*SR); t = tt(n)
    att = np.minimum(t/.12, 1)**1.5                        # bowed swell
    vib = 1 + .004*np.sin(2*np.pi*5.2*t)*np.minimum(t/.4, 1)
    ph = 2*np.pi*f*np.cumsum(vib)/SR
    s = sum((1/k**1.2) * np.sin(k*ph) * np.exp(-t*(.25*k)) for k in range(1, 7))
    s += .12*np.sin(2*ph*1.003) + .08*np.sin(3*ph*.998)    # sympathetic shimmer
    bow = band(rng.standard_normal(n), 2000, 6000) * .025 * att
    return (s + bow) * att * np.clip((length - t)/.15, 0, 1) * .2

def hoof_clop(hi=True):
    n = int(.12*SR); t = tt(n); f0 = 900 if hi else 640
    s = np.sin(2*np.pi*f0*t) * np.exp(-t/.018) + .5*np.sin(2*np.pi*f0*2.3*t) * np.exp(-t/.008)
    s += band(rng.standard_normal(n), 600, 3000) * np.exp(-t/.006) * .4
    return s * np.minimum(t/.0006, 1) * .22

def clops():
    n = int(2.2*SR); out = np.zeros(n)
    for k in range(12):
        d = int((k*.18 + (.05 if k % 2 else 0))*SR); c = hoof_clop(k % 2 == 0) * (1 - k/14)
        out[d:d + len(c)] += c[:max(0, n - d)]
    return out * 1.4
NAMED.update({'clops': clops})

def reindeer_long(dur, shift=0):
    E = .26; BEAT = 3*E; BAR = 6*E
    tr = Track(dur)
    CH = {'G': ('G2', ['B3','D4','G4']), 'Em': ('E2', ['B3','E4','G4']), 'C': ('C3', ['C4','E4','G4']),
          'D': ('D3', ['A3','D4','F#4']), 'Am': ('A2', ['A3','C4','E4'])}
    FIFTH = {'G': 'D3', 'Em': 'B2', 'C': 'G2', 'D': 'A2', 'Am': 'E3'}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(RD_A, RD_ACH), (None, ['G','Em','C','D','G','Em','C','D']), (RD_B, RD_BCH), (RD_A, RD_ACH)]
    while len(body) < nb - 3:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'G'),(None,'D')] + body[:nb - 3] + [([('G5',6)], 'G')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if not fin:
            tr.add(pizz_bass(rf, .7), t0, -.05, .7); tr.add(pizz_bass(freq(FIFTH[ch], shift), .6), t0 + BEAT, -.05, .5)
            if bi % 2 == 0: tr.add(warm_pad(fr, 2*BAR + .4), t0, -.2, .26)
            for e in range(6): tr.add(hoof_clop(e % 3 == 0), t0 + e*E + (.02 if e % 3 == 2 else 0), .35 if e % 2 else -.15, .5 if e % 3 == 0 else .3)
            if bi >= 2 and bi % 4 == 3: tr.add(bell_shimmer(), t0 + BEAT, .5, .12)
            if mel is None and bi >= 2:
                for k, idx in enumerate([0, 1, 2, 1]): tr.add(psaltery(fr[idx]*2, .9), t0 + k*BEAT/2*1.5 if k < 2 else t0 + BEAT + (k - 2)*E*1.5, -.3 + k*.2, .3)
        else:
            tr.add(pizz_bass(rf, 2.0), t0, 0, .7); tr.add(warm_pad(fr, 3.2), t0, -.2, .32); tr.add(bell_shimmer(), t0 + .3, .5, .15)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*1.3 + (2.4 if fin else .3)
                    tr.add(psaltery(f, L), t0 + p*E, .05, .9)
                p += ln
    return tr.buf

# ---------- "Max the Tow Truck" (episode en25, Toet's Helper Friends, push or pull?): easy-going swung 'road shuffle' in C,
# ---------- beat = .5 s – clean twangy electric-guitar lead (new: bright pick, slow tremolo + a soft slap-back echo), palm-muted
# ---------- rhythm-guitar chugs on the off-beats (new), walking upright bass, brushes on 2 + 4, a little honky 'turnaround' fill;
# ---------- sfx: 'winch' (ratchet clicks + motor), 'hookclink' (metal hook clink), 'spin' (wheels spinning in snow) ----------
TT_A = [[('E5',2),('G5',2),('A5',2),('G5',2)], [('E5',3),('D5',1),('C5',4)], [('D5',2),('E5',2),('G5',2),('A5',2)], [('G5',6),('-',2)],
        [('C6',2),('A5',2),('G5',2),('E5',2)], [('F5',3),('E5',1),('D5',4)], [('E5',2),('D5',2),('C5',2),('D5',2)], [('C5',6),('-',2)]]
TT_ACH = ['C','Am','F','G','C','F','G','C']
TT_B = [[('A5',2),('C6',2),('A5',2),('F5',2)], [('G5',4),('E5',4)], [('F5',2),('A5',2),('G5',2),('F5',2)], [('E5',6),('-',2)],
        [('D5',2),('F5',2),('A5',2),('C6',2)], [('B5',3),('A5',1),('G5',4)], [('A5',2),('G5',2),('F5',2),('D5',2)], [('C5',6),('-',2)]]
TT_BCH = ['F','C','F','C','Dm','G','G','C']

def twang(f, length):
    n = int(length*SR); t = tt(n)
    s = sum((1/k**1.2) * np.sin(2*np.pi*k*f*t) * np.exp(-t*(1.2 + .9*k)) for k in range(1, 8))
    s += band(rng.standard_normal(n), 2000, 7000) * np.exp(-t/.003) * .2
    s *= 1 + .18*np.sin(2*np.pi*5.5*t)
    env = np.minimum(t/.002, 1) * np.clip((length - t)/.08, 0, 1)
    s = s * env
    d = int(.11*SR); echo = np.zeros(n)
    if n > d: echo[d:] = s[:n - d] * .3
    return (s + echo) * .22

def chug(freqs, length=.18):
    n = int(length*SR); t = tt(n)
    s = sum(sum((1/k**1.5) * np.sin(2*np.pi*k*f*t) for k in range(1, 6)) for f in freqs) / len(freqs)
    s = band(s, 80, 1600) * np.exp(-t/.05) * np.minimum(t/.002, 1)
    return s * .3

def winch(length=1.6):
    n = int(length*SR); t = tt(n); out = np.zeros(n)
    k = 0.0
    while k < length - .05:
        m = t >= k; td = t[m] - k
        out[m] += (band(rng.standard_normal(m.sum()), 1500, 6000) * np.exp(-td/.004) * .5 + np.sin(2*np.pi*1800*td) * np.exp(-td/.01) * .25)
        k += .09
    motor = np.sin(2*np.pi*np.cumsum(140 + 20*np.sin(2*np.pi*2*t))/SR) * .25 + band(rng.standard_normal(n), 100, 600) * .1
    env = np.minimum(t/.15, 1) * np.clip((length - t)/.2, 0, 1)
    return (out * .5 + motor * env) * .4

def hook_clink():
    n = int(.8*SR); t = tt(n)
    return sum(np.sin(2*np.pi*f*t) * np.exp(-t/d) for f, d in ((1320, .25), (2210, .14), (3460, .08), (4870, .05))) * .18

def wheel_spin(length=2.2):
    n = int(length*SR); t = tt(n)
    f = 210 + 70*np.sin(2*np.pi*4*t)
    mot = np.sin(2*np.pi*np.cumsum(f)/SR) * .3 + np.sin(2*np.pi*np.cumsum(2*f)/SR) * .1
    hiss = band(rng.standard_normal(n), 800, 5000) * (.5 + .5*np.sin(2*np.pi*8*t)**2) * .35
    env = np.minimum(t/.2, 1) * np.clip((length - t)/.3, 0, 1)
    return (mot + hiss) * env * .35
NAMED.update({'winch': winch, 'hookclink': hook_clink, 'spin': wheel_spin})

def towtruck_long(dur, shift=0):
    BEAT = .5; BAR = 4*BEAT; SW = .62   # swung eighths: off-beat at 62% of the beat
    tr = Track(dur)
    CH = {'C': ('C2', ['C4','E4','G4']), 'Am': ('A1', ['C4','E4','A4']), 'F': ('F2', ['C4','F4','A4']),
          'G': ('G2', ['B3','D4','G4']), 'Dm': ('D2', ['D4','F4','A4'])}
    WALK = {'C': ['C2','E2','G2','A2'], 'Am': ['A1','C2','E2','G2'], 'F': ['F2','A2','C3','D3'], 'G': ['G2','B2','D3','F3'], 'Dm': ['D2','F2','A2','C3']}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(TT_A, TT_ACH), (TT_B, TT_BCH), (None, ['C','Am','F','G','C','Am','Dm','G']), (TT_A, TT_ACH)]
    while len(body) < nb - 3:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'C'),(None,'G')] + body[:nb - 3] + [([('C5',8)], 'C')]
    last = len(song) - 1
    on = lambda e: (e // 2)*BEAT + (SW*BEAT if e % 2 else 0)   # eighth index -> swung offset
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]
        if not fin:
            for b, nn in enumerate(WALK[ch]): tr.add(upright(freq(nn, shift), .48), t0 + b*BEAT, -.05, .7)
            for b in range(4): tr.add(chug(fr, .16), t0 + b*BEAT + SW*BEAT, .3, .55)
            if bi >= 2:
                for b in (1, 3): tr.add(sr_brush(), t0 + b*BEAT, -.35, .6)
            if mel is None and bi >= 2:
                for k, idx in enumerate([0, 1, 2, 1, 0, 1, 2, 2]): tr.add(twang(fr[idx]*2, .45), t0 + on(k), -.25 + (k % 3)*.25, .3)
        else:
            tr.add(upright(freq(root, shift), 1.8), t0, 0, .7); tr.add(chug(fr, 1.2), t0, .3, .5)
            for k, f in enumerate(fr): tr.add(twang(f*2, 2.2), t0 + k*.12, -.3 + k*.3, .3)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*BEAT/2*1.3 + (2.2 if fin else .3)
                    tr.add(twang(f, L), t0 + on(p), .05, .9)
                p += ln
    return tr.buf

# ---------- "Whose Hat Is It?" (learn34, Can You Find It? with The Big Four, washing line of winter hats): gentle 3/4 waltz in E,
# ---------- beat = .6 s – lute lead (new: warm nasal plucked gut string with a soft body resonance), boomwhacker tube pops on
# ---------- beats 2 + 3 (new: hollow tuned plastic tubes, 'bonk'), pizzicato bass on 1, warm pad every 2 bars;
# ---------- sfx: 'peg' (wooden clothes-peg clack + tiny spring), 'hatland' (soft woolly whump when a hat lands) ----------
HA_A = [[('B4',2),('E5',2),('G#5',2)], [('F#5',4),('E5',2)], [('C#5',2),('E5',2),('A5',2)], [('G#5',6)],
        [('A5',2),('G#5',2),('F#5',2)], [('E5',3),('F#5',1),('G#5',2)], [('F#5',2),('D#5',2),('B4',2)], [('E5',6)]]
HA_ACH = ['E','B','A','E','A','E','B','E']
HA_B = [[('G#5',2),('B5',2),('G#5',2)], [('F#5',4),('D#5',2)], [('E5',2),('G#5',2),('C#6',2)], [('B5',6)],
        [('C#6',2),('B5',2),('A5',2)], [('G#5',3),('A5',1),('B5',2)], [('A5',2),('F#5',2),('D#5',2)], [('E5',4),('-',2)]]
HA_BCH = ['E','B','C#m','E','A','E','B','E']

def lute(f, length):
    n = int(length*SR); t = tt(n)
    s = sum((1/k**.95) * np.sin(2*np.pi*k*f*t + k*.3) * np.exp(-t*(1.4 + .75*k)) for k in range(1, 11))
    s += .35*np.sin(2*np.pi*f*t) * np.exp(-t/.6)                       # soft body resonance keeps the note round
    s = band(s, 150, 3200) + .25*band(s, 900, 1800)                    # nasal gut-string formant
    s += band(rng.standard_normal(n), 1500, 5000) * np.exp(-t/.004) * .12
    return s * np.minimum(t/.003, 1) * np.clip((length - t)/.1, 0, 1) * .26

def boomwhacker(f, length=.35):
    n = int(length*SR); t = tt(n)
    pf = f * (1 + .12*np.exp(-t/.012))
    ph = 2*np.pi*np.cumsum(pf)/SR
    s = (np.sin(ph) + .3*np.sin(2*ph) + .12*np.sin(3*ph)) * np.exp(-t/.09)
    s += band(rng.standard_normal(n), 300, 1500) * np.exp(-t/.008) * .5
    return s * np.minimum(t/.001, 1) * np.clip((length - t)/.05, 0, 1) * .3

def peg_clack():
    n = int(.5*SR); t = tt(n)
    s = np.sin(2*np.pi*1150*t) * np.exp(-t/.012) + .6*np.sin(2*np.pi*2600*t) * np.exp(-t/.006)
    s += band(rng.standard_normal(n), 800, 4000) * np.exp(-t/.005) * .6
    spring = np.sin(2*np.pi*np.cumsum(1900 - 500*t)/SR) * np.exp(-np.clip(t - .03, 0, None)/.08) * (t >= .03) * .25
    return (s + spring) * .3

def hat_land():
    n = int(.9*SR); t = tt(n)
    whump = np.sin(2*np.pi*np.cumsum(110 + 60*np.exp(-t/.04))/SR) * np.exp(-t/.09)
    fluff = band(rng.standard_normal(n), 400, 2500) * np.minimum(t/.02, 1) * np.exp(-t/.14)
    return (whump * .6 + fluff * .35) * .5
NAMED.update({'peg': peg_clack, 'hatland': hat_land})

def hats_long(dur, shift=0):
    E = .3; BEAT = 2*E; BAR = 3*BEAT
    tr = Track(dur)
    CH = {'E': ('E2', ['E4','G#4','B4']), 'B': ('B1', ['D#4','F#4','B4']), 'A': ('A1', ['E4','A4','C#5']), 'C#m': ('C#2', ['E4','G#4','C#5'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(HA_A, HA_ACH), (None, ['E','C#m','A','B','E','C#m','A','B']), (HA_B, HA_BCH), (HA_A, HA_ACH)]
    while len(body) < nb - 3:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'E'),(None,'B')] + body[:nb - 3] + [([('E5',6)], 'E')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if not fin:
            tr.add(pizz_bass(rf, .8), t0, -.05, .7)
            for b in (1, 2): tr.add(boomwhacker(fr[b] / 2, .35), t0 + b*BEAT, -.25 + .5*(b - 1), .45)
            if bi % 2 == 0: tr.add(warm_pad(fr, 2*BAR + .4), t0, .15, .22)
            if mel is None and bi >= 2:
                for k, idx in enumerate([0, 1, 2, 1, 2, 1]): tr.add(lute(fr[idx]*2, .7), t0 + k*E, -.3 + (k % 3)*.25, .28)
        else:
            tr.add(pizz_bass(rf, 2.0), t0, 0, .7); tr.add(warm_pad(fr, 3.4), t0, .15, .3)
            for k, f in enumerate(fr): tr.add(lute(f*2, 2.6), t0 + k*.1, -.3 + k*.3, .35)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*1.2 + (2.4 if fin else .5)
                    tr.add(lute(f, L), t0 + p*E, .05, .9)
                p += ln
    return tr.buf

# ---------- "Heavy or Light?" (The Big Four, seesaw on the snowy savanna): bouncy-but-calm 4/4 'see-saw' tune in B-flat, beat = .56 s –
# ---------- melodica lead (new: free reed, odd-heavy partials, two slightly detuned reeds, breathy attack), 'bounce bass' (new: round
# ---------- plucked low note with a small downward pitch drop) that rocks low-high like a seesaw, soft brushes, a celesta answer every
# ---------- other phrase. New sfx: 'creak' (wooden plank), 'thud' (heavy soft bump), 'seeup' / 'seedown' (slide-whistle glides) ----------
SS_A = [[('F5',2),('D5',2),('F5',2),('A#5',2)], [('A5',2),('G5',2),('F5',4)], [('G5',2),('A5',2),('A#5',2),('G5',2)], [('F5',6),('-',2)],
        [('D5',2),('F5',2),('A#5',2),('D6',2)], [('C6',3),('A#5',1),('A5',4)], [('G5',2),('F5',2),('D#5',2),('C5',2)], [('A#4',6),('-',2)]]
SS_ACH = ['Bb','Eb','Cm','F','Bb','F','Cm','Bb']
SS_B = [[('D6',2),('C6',2),('A#5',4)], [('C6',2),('A#5',2),('A5',4)], [('A#5',2),('A5',2),('G5',2),('F5',2)], [('G5',6),('-',2)],
        [('F5',2),('G5',2),('A5',2),('A#5',2)], [('C6',2),('D6',2),('C6',4)], [('A#5',2),('G5',2),('A5',2),('C6',2)], [('A#5',6),('-',2)]]
SS_BCH = ['Gm','F','Eb','Cm','Bb','F','Cm','Bb']

def melodica(f, length):
    n = int(length*SR); t = tt(n)
    vib = 1 + .003*np.sin(2*np.pi*5.6*t)*np.clip((t - .25)/.3, 0, 1)
    out = np.zeros(n)
    for det in (1.0, 1.0045):
        ph = 2*np.pi*np.cumsum(f*det*vib)/SR
        out += sum(((1/k) if k % 2 else (.35/k)) * np.sin(k*ph) for k in range(1, 10))
    out += band(rng.standard_normal(n), 1500, 6000) * (np.exp(-t/.05)*.25 + .015)
    env = np.minimum(t/.035, 1) * np.clip((length - t)/.09, 0, 1) * (1 - .12*np.minimum(t/1.2, 1))
    return band(out, 180, 5500) * env * .1

def bounce_bass(f, length=.5):
    n = int(length*SR); t = tt(n)
    fc = f * (1 + .06*np.exp(-t/.025))
    ph = 2*np.pi*np.cumsum(fc)/SR
    s = np.sin(ph) + .3*np.sin(2*ph) + .1*np.sin(3*ph)
    return s * np.minimum(t/.004, 1) * np.exp(-t/.28) * np.clip((length - t)/.05, 0, 1) * .4

def plank_creak(length=.9):
    n = int(length*SR); t = tt(n); out = np.zeros(n)
    k = 0.0; i = 0
    while k < length - .04:
        m = t >= k; td = t[m] - k; f0 = 380 + 60*np.sin(i*1.7)
        out[m] += np.sin(2*np.pi*f0*td) * np.exp(-td/.012) * .5 + band(rng.standard_normal(m.sum()), 600, 2500) * np.exp(-td/.006) * .4
        k += .022 + .01*np.sin(i); i += 1
    env = np.sin(np.pi*np.clip(t/length, 0, 1))
    return band(out, 200, 3000) * env * .3

def heavy_thud():
    n = int(.7*SR); t = tt(n)
    body = np.sin(2*np.pi*np.cumsum(55 + 35*np.exp(-t/.04))/SR) * np.exp(-t/.16)
    knock = band(rng.standard_normal(n), 150, 900) * np.exp(-t/.025) * .5
    return (body + knock) * .55

def slide_whistle(up=True, length=.7):
    n = int(length*SR); t = tt(n); k = t/length
    f = (700 + 900*k**.8) if up else (1600 - 900*k**.8)
    ph = 2*np.pi*np.cumsum(f*(1 + .01*np.sin(2*np.pi*6*t)))/SR
    s = np.sin(ph) + .08*np.sin(2*ph) + band(rng.standard_normal(n), 1000, 5000) * .04
    return s * np.minimum(t/.04, 1) * np.clip((length - t)/.1, 0, 1) * .14
NAMED.update({'creak': plank_creak, 'thud': heavy_thud, 'seeup': lambda: slide_whistle(True), 'seedown': lambda: slide_whistle(False)})

def seesaw_long(dur, shift=0):
    BEAT = .56; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'Bb': ('A#1', ['A#3','D4','F4']), 'Eb': ('D#2', ['G3','A#3','D#4']), 'Cm': ('C2', ['G3','C4','D#4']),
          'F': ('F1', ['A3','C4','F4']), 'Gm': ('G1', ['G3','A#3','D4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(SS_A, SS_ACH), (SS_B, SS_BCH), (None, ['Bb','Gm','Eb','F','Bb','Gm','Cm','F']), (SS_A, SS_ACH)]
    while len(body) < nb - 3:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'Bb'),(None,'F')] + body[:nb - 3] + [([('A#5',8)], 'Bb')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; rf = freq(root, shift); fr = [freq(nn, shift) for nn in tri]; fin = bi == last
        if not fin:
            # seesaw bass: low root on 1 + 3, octave up on 2 + 4
            for b in range(4): tr.add(bounce_bass(rf*(2 if b % 2 else 1), .5), t0 + b*BEAT, -.05, .75 if b % 2 == 0 else .5)
            for b in range(4):
                for k, f in enumerate(fr): tr.add(celesta(f, .3), t0 + b*BEAT + E, .25 + k*.05, .12)
            if bi >= 2:
                for b in (1, 3): tr.add(sr_brush(), t0 + b*BEAT, -.35, .55)
            if mel is None and bi >= 2:
                for k, idx in enumerate([0, 1, 2, 1, 2, 1, 0, 1]): tr.add(celesta(fr[idx]*2, .5), t0 + k*E, -.2 + (k % 3)*.2, .3)
        else:
            tr.add(bounce_bass(rf, 2.0), t0, 0, .8)
            for k, f in enumerate(fr): tr.add(celesta(f*2, 2.4), t0 + k*.1, -.3 + k*.3, .35)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*1.02 + (2.4 if fin else .05)
                    tr.add(melodica(f, L), t0 + p*E, .05, .9)
                p += ln
    return tr.buf

# ---------- "Bedtime ABC" (learning #35, ABC with Little Truck Toet at dusk): hushed 3/4 lullaby in F, eighth = .34 s –
# ---------- cor anglais lead (new: dark double reed, nasal formant around 1 kHz, slow vibrato that blooms in), rolling harp
# ---------- arpeggios on the eighths, round soft bass on 1, warm pad every two bars, a music-box sparkle at phrase ends.
# ---------- New sfx: 'kiss' (soft little smack), 'lampclick' (tiny bedside switch), 'hoot' (gentle owl hoo-hoo) ----------
BA_A = [[('C5',2),('F5',2),('A5',2)], [('G5',4),('F5',2)], [('E5',2),('G5',2),('C6',2)], [('A5',6)],
        [('A5',2),('G5',2),('F5',2)], [('D5',4),('F5',2)], [('E5',2),('G5',2),('E5',2)], [('F5',6)]]
BA_ACH = ['F','C','C','F','Dm','A#','C','F']
BA_B = [[('A5',3),('A#5',1),('C6',2)], [('D6',4),('C6',2)], [('A#5',2),('A5',2),('G5',2)], [('A5',6)],
        [('F5',2),('A5',2),('C6',2)], [('A#5',4),('G5',2)], [('A5',2),('G5',2),('E5',2)], [('F5',6)]]
BA_BCH = ['F','A#','Gm','F','F','Gm','C','F']

def cor_anglais(f, length):
    n = int(length*SR); t = tt(n)
    vib = 1 + .0045*np.sin(2*np.pi*4.6*t)*np.clip((t - .35)/.5, 0, 1)
    ph = 2*np.pi*np.cumsum(f*vib)/SR
    s = sum((1/k**1.1) * np.sin(k*ph) for k in range(1, 12))
    s = band(s, 160, 2600) + .6*band(s, 850, 1300)                       # dark body + nasal double-reed formant
    s += band(rng.standard_normal(n), 900, 3500) * (np.exp(-t/.04)*.2 + .01)
    env = np.minimum(t/.07, 1) * np.clip((length - t)/.12, 0, 1) * (1 - .1*np.minimum(t/1.5, 1))
    return s * env * .14

def kiss():
    n = int(.25*SR); t = tt(n)
    s = band(rng.standard_normal(n), 900, 4000) * np.exp(-t/.012) + .6*np.sin(2*np.pi*np.cumsum(700 + 500*np.exp(-t/.02))/SR) * np.exp(-t/.03)
    return s * np.minimum(t/.001, 1) * .25

def lamp_click():
    n = int(.15*SR); t = tt(n)
    s = band(rng.standard_normal(n), 2000, 7000) * np.exp(-t/.004) + .4*np.sin(2*np.pi*2400*t)*np.exp(-t/.01)
    d = int(.05*SR); s[d:] += (band(rng.standard_normal(n - d), 1500, 6000) * np.exp(-t[:n - d]/.003)) * .6
    return s * .22

def hoot():
    out = np.zeros(int(1.3*SR))
    for d, ln, f0 in ((0, .45, 392), (.55, .6, 370)):
        n = int(ln*SR); t = tt(n); f = f0 * (1 + .04*np.sin(np.pi*t/ln))
        s = np.sin(2*np.pi*np.cumsum(f)/SR) + .15*np.sin(4*np.pi*np.cumsum(f)/SR) + band(rng.standard_normal(n), 300, 1200)*.08
        s *= np.sin(np.pi*t/ln)**1.5; i = int(d*SR); out[i:i+n] += s
    return out * .3
NAMED.update({'kiss': kiss, 'lampclick': lamp_click, 'hoot': hoot})

def bedtimeabc_long(dur, shift=0):
    E = .34; BEAT = 2*E; BAR = 3*BEAT
    tr = Track(dur)
    CH = {'F': ('F2', ['F4','A4','C5']), 'C': ('C2', ['E4','G4','C5']), 'Dm': ('D2', ['D4','F4','A4']), 'A#': ('A#1', ['D4','F4','A#4']),
          'Gm': ('G1', ['D4','G4','A#4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(BA_A, BA_ACH), (None, ['F','Dm','A#','C','F','Dm','Gm','C']), (BA_B, BA_BCH), (BA_A, BA_ACH)]
    while len(body) < nb - 3:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'F'),(None,'C')] + body[:nb - 3] + [([('F5',6)], 'F')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if not fin:
            tr.add(soft_bass(rf, 1.8), t0, -.05, .6)
            for k, idx in enumerate([0, 1, 2, 1, 2, 1]): tr.add(harp_note(fr[idx], .9), t0 + k*E, -.35 + (k % 3)*.3, .2 if k else .26)
            if bi % 2 == 0: tr.add(warm_pad(fr, 2*BAR + .4), t0, .1, .18)
            if bi % 8 == 7: tr.add(celesta(fr[2]*2, 1.4), t0 + 4*E, .4, .18)
        else:
            tr.add(soft_bass(rf, 3.0), t0, 0, .6); tr.add(warm_pad(fr, 3.6), t0, .1, .26)
            for k, f in enumerate(fr): tr.add(harp_note(f*2, 2.6), t0 + k*.14, -.3 + k*.3, .3)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*1.15 + (2.4 if fin else .35)
                    tr.add(cor_anglais(f, L), t0 + p*E, .05, .9)
                p += ln
    return tr.buf

# ---------- "Molly the Mixer" (episode en27, Toet's Helper Friends: an electric cement mixer makes stepping stones – SOFT and HARD):
# ---------- rolling 6/8 'round and round' tune in G, eighth = .3 s – bass-clarinet lead (new: warm woody odd-harmonic reed in its
# ---------- upper register with late vibrato), agogo bells on the dotted beats (new: two-tone metal bells), cabasa 'rolling drum'
# ---------- shaker on every eighth with a turning accent (new), upright bass on 1 + 4, warm pad every bar;
# ---------- sfx: 'pour' (thick concrete glug), 'knock' (two knocks on hard stone), 'squish' (paw in soft concrete) ----------
MX_A = [[('D5',2),('G5',1),('B5',2),('A5',1)], [('G5',3),('D5',3)], [('E5',2),('G5',1),('C6',2),('B5',1)], [('A5',6)],
        [('B5',2),('A5',1),('G5',2),('E5',1)], [('F#5',2),('A5',1),('D6',3)], [('C6',2),('B5',1),('A5',2),('F#5',1)], [('G5',6)]]
MX_ACH = ['G','G','C','D','Em','D','D','G']
MX_B = [[('E5',1),('G5',2),('B5',1),('E6',2)], [('D6',3),('B5',3)], [('C6',1),('A5',2),('E5',1),('A5',2)], [('B5',6)],
        [('G5',2),('B5',1),('D6',2),('C6',1)], [('B5',2),('A5',1),('G5',2),('E5',1)], [('F#5',2),('G5',1),('A5',2),('C6',1)], [('B5',3),('G5',3)]]
MX_BCH = ['Em','G','Am','Em','G','Em','D','G']

def bass_clar(f, length):
    n = int(length*SR); t = tt(n)
    vib = 1 + .006*np.sin(2*np.pi*5.2*t) * np.clip((t - .25)/.3, 0, 1)
    ph = 2*np.pi*f*np.cumsum(vib)/SR
    s = np.sin(ph) + .42*np.sin(3*ph) + .22*np.sin(5*ph) + .1*np.sin(7*ph) + .08*np.sin(2*ph)
    s = band(s, 70, 2600) + band(rng.standard_normal(n), 800, 3000) * .015
    return s * np.minimum(t/.035, 1) * np.clip((length - t)/.08, 0, 1) * .2

def agogo(f, length=.4):
    n = int(length*SR); t = tt(n)
    s = np.sin(2*np.pi*f*t)*np.exp(-t/.16) + .45*np.sin(2*np.pi*2.71*f*t)*np.exp(-t/.07) + .2*np.sin(2*np.pi*4.1*f*t)*np.exp(-t/.03)
    s += band(rng.standard_normal(n), 2500, 8000) * np.exp(-t/.003) * .3
    return s * np.minimum(t/.001, 1) * .22

def cabasa(length=.22, acc=1.0):
    n = int(length*SR); t = tt(n)
    s = band(rng.standard_normal(n), 3500, 11000) * np.minimum(t/.012, 1) * np.exp(-t/(.03 + .03*acc))
    return s * .3 * acc

def pour(length=2.4):
    n = int(length*SR); t = tt(n); out = band(rng.standard_normal(n), 60, 500) * .35 * (.6 + .4*np.sin(2*np.pi*3*t))
    for k in range(int(length*5)):
        st = int((k/5 + rng.random()*.08)*SR); m = int(.12*SR)
        if st + m > n: break
        tb = tt(m); out[st:st+m] += np.sin(2*np.pi*np.cumsum(140 + 160*tb/.12)/SR) * np.exp(-tb/.05) * .5
    return out * np.minimum(t/.15, 1) * np.clip((length - t)/.4, 0, 1)

def knock():
    out = np.zeros(int(.8*SR))
    for d in (0, .32):
        n = int(.18*SR); t = tt(n)
        s = (np.sin(2*np.pi*420*t)*np.exp(-t/.025) + .5*np.sin(2*np.pi*1130*t)*np.exp(-t/.012)) + band(rng.standard_normal(n), 800, 4000)*np.exp(-t/.006)*.6
        i = int(d*SR); out[i:i+n] += s
    return out * .7

def squish():
    n = int(.6*SR); t = tt(n)
    f = 260 + 500*np.clip(t/.35, 0, 1)
    s = band(rng.standard_normal(n), 200, 1400) * (.5 + .5*np.sin(2*np.pi*np.cumsum(f)/SR/40))
    s += np.sin(2*np.pi*np.cumsum(90 + 60*np.sin(2*np.pi*7*t))/SR) * .4
    return s * np.minimum(t/.03, 1) * np.exp(-t/.2) * .6
NAMED.update({'pour': pour, 'knock': knock, 'squish': squish})

def mixer_long(dur, shift=0):
    E = .3; BAR = 6*E
    tr = Track(dur)
    CH = {'G': ('G1', ['B3','D4','G4']), 'C': ('C2', ['C4','E4','G4']), 'D': ('D2', ['A3','D4','F#4']),
          'Em': ('E2', ['B3','E4','G4']), 'Am': ('A1', ['A3','C4','E4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(MX_A, MX_ACH), (MX_B, MX_BCH), (None, ['G','C','D','G','Em','Am','D','G']), (MX_A, MX_ACH)]
    while len(body) < nb - 3:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'G'),(None,'D')] + body[:nb - 3] + [([('G5',6)], 'G')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if not fin:
            tr.add(upright(rf*2, .8), t0, -.05, .75); tr.add(upright(rf*3, .7), t0 + 3*E, -.05, .6)
            tr.add(warm_pad(fr, BAR), t0, 0, .1)
            for k in range(6): tr.add(cabasa(.22, 1.0 if k in (0, 3) else .55), t0 + k*E, .35 - k*.12, .5)
            if bi >= 2:
                tr.add(agogo(freq('D6', shift)), t0 + 2*E, -.4, .3); tr.add(agogo(freq('A5', shift)), t0 + 5*E, -.3, .3)
            if mel is None and bi >= 2:
                for k, idx in enumerate([0, 1, 2, 1, 2, 1]): tr.add(bass_clar(fr[idx], .28), t0 + k*E, -.2 + (k % 3)*.2, .45)
        else:
            tr.add(upright(rf*2, 2.4), t0, 0, .75); tr.add(warm_pad(fr, 2.6), t0, 0, .15)
            tr.add(agogo(freq('G5', shift), .8), t0 + .5, -.3, .3)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift) / 2; L = ln*E*1.05 + (2.2 if fin else .05)
                    tr.add(bass_clar(f, L), t0 + p*E, .05, 1.0)
                p += ln
    return tr.buf

# ---------- "10 Little Snowmen" (learning #36, The Big Four build snowmen): gentle 4/4 'snow stroll' in E-flat, beat .62 s –
# ---------- guitar-harmonics lead (new: pure bell-like natural harmonics with a soft pluck), vibraphone off-beat chords with motor
# ---------- tremolo, upright bass, soft felt 'snowball' kick on 1 + 3 (new), a sleigh-bell shimmer every 4 bars ----------
SM_A = [[('G5',2),('A#5',2),('D#6',3),('D6',1)], [('C6',4),('G5',4)], [('G#5',2),('C6',2),('D#6',2),('C6',2)], [('A#5',6),('-',2)],
        [('G5',2),('G#5',2),('A#5',2),('G5',2)], [('D6',3),('C6',1),('A#5',4)], [('A#5',2),('F5',2),('D5',2),('F5',2)], [('D#5',6),('-',2)]]
SM_ACH = ['Eb','Cm','Ab','Bb','Eb','Gm','Bb','Eb']
SM_B = [[('C6',2),('D#6',2),('C6',2),('G#5',2)], [('A#5',4),('G5',4)], [('G#5',2),('C6',2),('F6',3),('D#6',1)], [('D6',6),('-',2)],
        [('D#6',2),('D6',2),('C6',2),('G5',2)], [('G#5',2),('C6',2),('G#5',2),('D#5',2)], [('F5',2),('G5',2),('G#5',2),('D6',2)], [('D#6',6),('-',2)]]
SM_BCH = ['Ab','Eb','Fm','Bb','Cm','Ab','Bb','Eb']

def harm_gtr(f, length):
    n = int(length*SR); t = tt(n)
    s = np.sin(2*np.pi*f*t) + .18*np.sin(2*np.pi*2*f*t)*np.exp(-t/.25) + .06*np.sin(2*np.pi*3*f*t)*np.exp(-t/.12)
    s += band(rng.standard_normal(n), 1500, 6000) * np.exp(-t/.004) * .15
    env = np.minimum(t/.004, 1) * np.exp(-t/1.1) * np.clip((length - t)/.1, 0, 1)
    return s * env * .22

def felt_kick():
    n = int(.35*SR); t = tt(n)
    s = np.sin(2*np.pi*np.cumsum(55 + 45*np.exp(-t/.03))/SR) * np.exp(-t/.11)
    s += band(rng.standard_normal(n), 200, 1200) * np.exp(-t/.012) * .25
    return s * .35
NAMED.update({'feltkick': felt_kick})

def snowmen_long(dur, shift=0):
    BEAT = .62; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'Eb': ('D#2', ['D#4','G4','A#4']), 'Cm': ('C2', ['C4','D#4','G4']), 'Ab': ('G#1', ['C4','D#4','G#4']), 'Bb': ('A#1', ['D4','F4','A#4']),
          'Gm': ('G1', ['D4','G4','A#4']), 'Fm': ('F1', ['C4','F4','G#4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(SM_A, SM_ACH), (SM_B, SM_BCH), (None, ['Eb','Cm','Ab','Bb','Eb','Gm','Ab','Bb']), (SM_A, SM_ACH)]
    while len(body) < nb - 3:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'Eb'),(None,'Bb')] + body[:nb - 3] + [([('D#6',8)], 'Eb')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if not fin:
            tr.add(upright(rf*2, 1.1), t0, -.05, .75); tr.add(upright(rf*3, .6), t0 + 2*BEAT, -.05, .55)
            for b in (1, 3): tr.add(vibes(fr, .55), t0 + b*BEAT, -.25, .22)
            tr.add(vibes([fr[1]*2, fr[2]*2], .3), t0 + 3*BEAT + E, .3, .1)
            if bi >= 2:
                for b in (0, 2): tr.add(felt_kick(), t0 + b*BEAT, 0, .5)
                if bi % 4 == 3: tr.add(jingle(), t0 + 3*BEAT, .4, .12)
            if mel is None and bi >= 2:
                for k, idx in enumerate([0, 2, 1, 2, 0, 2, 1, 2]): tr.add(harm_gtr(fr[idx]*2, .8), t0 + k*E, -.3 + (k % 3)*.3, .5)
        else:
            tr.add(upright(rf*2, 2.6), t0, 0, .75); tr.add(vibes(fr, 2.6), t0, -.25, .3)
            for k, f in enumerate(fr): tr.add(harm_gtr(f*2, 2.6), t0 + k*.14, -.3 + k*.3, .5)
            tr.add(jingle(), t0 + .6, .3, .15)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*1.1 + (2.4 if fin else .5)
                    tr.add(harm_gtr(f, L), t0 + p*E, .05, 1.0)
                p += ln
    return tr.buf

# ---------- "Number Birdhouses" (learning #37, Can You Find It? with Little Truck Toet, ten numbered birdhouses in a snowy garden):
# ---------- gentle 4/4 'bird-hop' tune in D, beat .58 s – autoharp lead (new: picked metal zither string with a sympathetic
# ---------- shimmer of the other strings), soft autoharp strums on 1 + 3 (new), guiro scrape on 4 (new), pizzicato bass;
# ---------- sfx: 'flutter' (soft little wing beats), 'birdpeep' (two tiny high peeps) ----------
BH_A = [[('F#5',2),('A5',2),('D6',2),('A5',2)], [('B5',3),('A5',1),('F#5',4)], [('G5',2),('B5',2),('E6',2),('D6',2)], [('C#6',6),('-',2)],
        [('D6',2),('C#6',2),('B5',2),('A5',2)], [('G5',2),('B5',2),('A5',2),('F#5',2)], [('E5',2),('G5',2),('F#5',2),('E5',2)], [('D5',6),('-',2)]]
BH_ACH = ['D','G','Em','A','Bm','G','A','D']
BH_B = [[('A5',3),('B5',1),('A5',2),('F#5',2)], [('G5',2),('E5',2),('B4',4)], [('C#5',2),('E5',2),('A5',2),('G5',2)], [('F#5',6),('-',2)],
        [('B5',2),('A5',2),('G5',2),('B5',2)], [('A5',2),('F#5',2),('D5',2),('F#5',2)], [('E5',3),('F#5',1),('G5',2),('C#5',2)], [('D5',6),('-',2)]]
BH_BCH = ['D','Em','A','D','G','D','A','D']

def autoharp(f, length):
    n = int(length*SR); t = tt(n)
    s = sum((1/k**1.1) * np.sin(2*np.pi*k*f*(1 + .0007*k)*t) * np.exp(-t*(1.1 + .6*k)) for k in range(1, 9))
    sh = sum(np.sin(2*np.pi*f*r*t + r) for r in (1.5, 2.0, 2.5, 3.0)) * np.exp(-t/1.4) * np.minimum(t/.08, 1) * .05   # sympathetic strings
    s = s + sh + band(rng.standard_normal(n), 2500, 8000) * np.exp(-t/.003) * .2
    return s * np.minimum(t/.002, 1) * np.clip((length - t)/.12, 0, 1) * .3

def autoharp_strum(freqs, length=1.2, up=False):
    n = int(length*SR); out = np.zeros(n); fs = sorted(freqs + [f*2 for f in freqs])
    if up: fs = fs[::-1]
    for k, f in enumerate(fs):
        i = int(k*.016*SR); s = autoharp(f, length - k*.016)
        out[i:i+len(s)] += s[:n-i] * .5
    return out

def guiro(length=.32):
    n = int(length*SR); t = tt(n)
    teeth = (np.sin(2*np.pi*np.cumsum(28 + 20*t/length)/SR) > .6).astype(float)
    s = band(rng.standard_normal(n), 1800, 5500) * (.35 + .65*teeth) * np.sin(np.pi*t/length)
    return s * .22

def flutter(length=.7):
    n = int(length*SR); t = tt(n)
    beats = np.abs(np.sin(2*np.pi*11*t)) ** 3
    return band(rng.standard_normal(n), 500, 3000) * beats * np.sin(np.pi*t/length) * .35

def bird_peep():
    out = np.zeros(int(.45*SR))
    for d, f0, f1 in ((0, 3300, 3900), (.16, 3500, 4200)):
        m = int(.09*SR); t = tt(m); s = osc(fcurve([(0, f0), (.09, f1)], m), 'sine') * np.sin(np.pi*t/.09)
        i = int(d*SR); out[i:i+m] += s
    return out * .35
NAMED.update({'flutter': flutter, 'birdpeep': bird_peep, 'guiro': guiro})

def birdhouse_long(dur, shift=0):
    BEAT = .58; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'D': ('D2', ['D4','F#4','A4']), 'G': ('G1', ['D4','G4','B4']), 'Em': ('E2', ['E4','G4','B4']), 'A': ('A1', ['C#4','E4','A4']),
          'Bm': ('B1', ['D4','F#4','B4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(BH_A, BH_ACH), (BH_B, BH_BCH), (None, ['D','Bm','G','A','D','Em','A','D']), (BH_A, BH_ACH)]
    while len(body) < nb - 3:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'D'),(None,'A')] + body[:nb - 3] + [([('D6',8)], 'D')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last; fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        if not fin:
            tr.add(pizz_bass(rf*2, .6), t0, -.05, .8); tr.add(pizz_bass(rf*3, .5), t0 + 2*BEAT, -.05, .6)
            tr.add(autoharp_strum(fr, 1.1), t0, -.3, .3); tr.add(autoharp_strum(fr, .9, up=True), t0 + 2*BEAT, .3, .2)
            if bi >= 2: tr.add(guiro(), t0 + 3*BEAT, .35, .5)
            if mel is None and bi >= 2:
                for k, idx in enumerate([0, 1, 2, 1, 2, 1, 0, 1]): tr.add(autoharp(fr[idx]*2, .9), t0 + k*E, -.3 + (k % 3)*.3, .45)
        else:
            tr.add(pizz_bass(rf*2, 2.0), t0, 0, .8); tr.add(autoharp_strum(fr, 3.0), t0, -.2, .35)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*1.2 + (2.6 if fin else .5)
                    tr.add(autoharp(f, L), t0 + p*E, .05, 1.0)
                p += ln
    return tr.buf
