"""Music + sfx for learning video #46 "Can You Find It? How Many?" (ep/learn46_howmany.js) – Christmas morning with The Big Four.
A calm, warm 4/4 'Christmas morning' tune in C (beat .55 s): a DUDUK-like double-reed lead (new: soft, breathy, round apricot-wood
tone with a slow vibrato), QANUN-like plucked zither arpeggios (new: bright metal-string plucks with a short shimmer), BONANG-like
kettle-gong chimes on the 4 (new: little bronze pot gongs, a soft 'counting' colour), round soft bass on 1 and 3.
New sfx: 'countpop:N' – a soft bubbly pop with a little bronze ping, one step higher for every number counted."""
import numpy as np
from audio2 import *

def duduk(f, length):
    n = int(length*SR); t = tt(n)
    vib = 1 + .005*np.sin(2*np.pi*4.6*t)*np.clip((t - .2)/.4, 0, 1)
    ph = 2*np.pi*f*np.cumsum(vib)/SR
    s = np.sin(ph) + .5*np.sin(2*ph) + .22*np.sin(3*ph) + .1*np.sin(4*ph) + .04*np.sin(5*ph)
    breath = band(rng.standard_normal(n), f*.8, f*3) * .08
    env = np.minimum(t/.09, 1) * np.clip((length - t)/.14, 0, 1)
    return band(s + breath, 150, 3200) * env * .2

def qanun(f, length=1.2):
    n = int(length*SR); t = tt(n)
    s = sum(a*np.sin(2*np.pi*f*k*(1 + .0007*k)*t)*np.exp(-t*(2.2 + k*1.6)) for k, a in ((1, 1), (2, .5), (3, .3), (4, .14), (6, .06)))
    s += .05*band(rng.standard_normal(n), 3000, 8000)*np.exp(-t/.006)
    return s * np.minimum(t/.002, 1) * np.clip((length - t)/.08, 0, 1) * .17

def bonang(f, length=1.6):
    n = int(length*SR); t = tt(n)
    s = np.sin(2*np.pi*f*t)*np.exp(-t/.7) + .4*np.sin(2*np.pi*f*2.76*t)*np.exp(-t/.22) + .2*np.sin(2*np.pi*f*5.4*t)*np.exp(-t/.08)
    s *= 1 + .08*np.sin(2*np.pi*3.2*t)
    return s * np.minimum(t/.004, 1) * np.clip((length - t)/.1, 0, 1) * .16

def countpop(k=1):
    k = int(k); f = 523.25 * 2**([0, 2, 4, 5, 7, 9, 11, 12][min(max(k - 1, 0), 7)]/12)
    n = int(.7*SR); t = tt(n)
    pop_ = np.sin(2*np.pi*np.cumsum(300 + 500*np.exp(-t/.02))/SR) * np.exp(-t/.05) * .5
    ping = (np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*f*2.76*t)*np.exp(-t/.1)) * np.exp(-t/.3)
    return (pop_ + ping) * np.minimum(t/.002, 1) * .45

NAMED.update({'countpop': countpop})

# melody bars in 8th notes (8 per bar); None = rest
MEL_A = [[('E5',2),('G5',2),('C6',3),('B5',1)], [('A5',2),('G5',2),('E5',4)], [('F5',2),('A5',2),('G5',2),('E5',2)], [('D5',6),(None,2)],
         [('E5',2),('G5',2),('C6',3),('D6',1)], [('E6',2),('D6',2),('C6',4)], [('A5',2),('G5',2),('F5',2),('D5',2)], [('C5',6),(None,2)]]
MEL_B = [[('A5',3),('G5',1),('E5',4)], [('F5',3),('E5',1),('D5',4)], [('G5',2),('A5',2),('B5',2),('C6',2)], [('D6',6),(None,2)],
         [('C6',3),('B5',1),('A5',4)], [('G5',3),('F5',1),('E5',4)], [('D5',2),('E5',2),('F5',2),('B4',2)], [('C5',6),(None,2)]]
CH_A = ['C', 'Am', 'F', 'G', 'C', 'Em', 'F', 'C']; CH_B = ['Am', 'Dm', 'G', 'G', 'F', 'C', 'G', 'C']
CH = {'C': ('C2', ['C4', 'E4', 'G4']), 'Am': ('A1', ['A3', 'C4', 'E4']), 'F': ('F1', ['F3', 'A3', 'C4']), 'G': ('G1', ['G3', 'B3', 'D4']),
      'Em': ('E2', ['E3', 'G3', 'B3']), 'Dm': ('D2', ['D4', 'F4', 'A4'])}

def howmany_long(dur, shift=0):
    BEAT = .55; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur); nb = int(dur // BAR)
    body = []; i = 0
    while len(body) < nb - 3:
        if i % 4 == 0: body += list(zip(MEL_A, CH_A))
        elif i % 4 == 1: body += list(zip([None]*8, CH_A))     # quiet bars: only zither + gongs (lots of room for the counting)
        elif i % 4 == 2: body += list(zip(MEL_B, CH_B))
        else: body += list(zip([None]*4 + MEL_A[4:], CH_A))
        i += 1
    song = [(None, 'C'), (None, 'G')] + body[:nb - 3] + [([('C5', 8)], 'C')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; rf = freq(root, shift); fr = [freq(v, shift) for v in tri]; fin = bi == last
        tr.add(soft_bass(rf*2, 1.0), t0, -.05, .9)
        if not fin:
            tr.add(soft_bass(rf*3, .8), t0 + 2*BEAT, -.05, .6)
            seq = [fr[0], fr[1], fr[2], fr[1]*2, fr[2], fr[1], fr[0]*2, fr[2]]
            for k, f in enumerate(seq): tr.add(qanun(f*2, 1.0), t0 + k*E, -.35 + .1*(k % 4), .55 if mel else .75)
            tr.add(bonang(fr[0]*4, 1.5), t0 + 3*BEAT, .4, .35 if mel else .5)
        else:
            for k, f in enumerate(fr): tr.add(qanun(f*2, 3.0), t0 + k*.12, -.3 + .3*k, .9)
            tr.add(bonang(fr[0]*4, 3.0), t0 + .5, .3, .5)
        if mel:
            p = 0
            for note, ln in mel:
                if note: tr.add(duduk(freq(note, shift), ln*E + (1.4 if fin else .06)), t0 + p*E, .05, 1.0)
                p += ln
    return tr.buf
