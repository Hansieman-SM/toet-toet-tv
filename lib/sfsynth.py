"""Sampled instruments ("next level" music, Hans 2026-12-29): real instrument samples from the GeneralUser GS soundfont
(assets/sf/GeneralUser-GS.sf2, licence: free for own music, also commercial – see assets/sf/LICENSE.txt).

Drop-in for the old synthesized voices: every function returns a mono numpy signal at SR that you add with Track.add(sig, t, pan, gain),
exactly like mallet()/pluck()/zheng() etc. Notes are rendered one by one and cached, so it stays fast.

    from sfsynth import inst, chord, drum, GM
    tr.add(inst('marimba', freq('C5'), .5), t0, -.2, .8)          # name or GM program number, frequency in Hz, length in s
    tr.add(chord('nylon', [freq(n) for n in ('F4','A4','C5')], .9, strum=.02), t0, .3, .6)
    tr.add(drum('shaker'), t0, .25, .5)

Velocity (vel 1..127) changes the timbre as well as the volume – use it for accents. Each new music track must pick its OWN
combination of instruments (see GM below; vary lead, accompaniment, bass and percussion between episodes)."""
import os, numpy as np
SR = 44100
_HERE = os.path.dirname(os.path.abspath(__file__))
SF_PATH = os.environ.get('TOET_SF2', os.path.join(_HERE, '..', 'assets', 'sf', 'GeneralUser-GS.sf2'))

# friendly names -> General MIDI program numbers (bank 0)
GM = {'piano': 0, 'brightpiano': 1, 'epiano': 4, 'harpsichord': 6, 'clavinet': 7, 'celesta': 8, 'glockenspiel': 9, 'musicbox': 10,
      'vibraphone': 11, 'marimba': 12, 'xylophone': 13, 'tubularbells': 14, 'dulcimer': 15, 'organ': 16, 'percorgan': 17,
      'reedorgan': 20, 'accordion': 21, 'harmonica': 22, 'bandoneon': 23, 'nylon': 24, 'steelguitar': 25, 'jazzguitar': 26,
      'cleanguitar': 27, 'acousticbass': 32, 'fingerbass': 33, 'fretless': 35, 'slapbass': 36, 'violin': 40, 'viola': 41,
      'cello': 42, 'contrabass': 43, 'tremolo': 44, 'pizzicato': 45, 'harp': 46, 'timpani': 47, 'strings': 48, 'slowstrings': 49,
      'choir': 52, 'oohs': 53, 'trumpet': 56, 'trombone': 57, 'tuba': 58, 'mutedtrumpet': 59, 'horn': 60, 'brass': 61,
      'sopranosax': 64, 'altosax': 65, 'tenorsax': 66, 'oboe': 68, 'englishhorn': 69, 'bassoon': 70, 'clarinet': 71,
      'piccolo': 72, 'flute': 73, 'recorder': 74, 'panflute': 75, 'bottle': 76, 'shakuhachi': 77, 'whistle': 78, 'ocarina': 79,
      'squarelead': 80, 'sawlead': 81, 'calliope': 82, 'warmpad': 89, 'polysynth': 90, 'choirpad': 91, 'sitar': 104, 'banjo': 105,
      'shamisen': 106, 'koto': 107, 'kalimba': 108, 'bagpipe': 109, 'fiddle': 110, 'shanai': 111, 'tinklebell': 112, 'agogo': 113,
      'steeldrums': 114, 'woodblock': 115, 'taiko': 116, 'melodictom': 117, 'synthdrum': 118, 'birdtweet': 123, 'seashore': 122}
# General MIDI percussion keys (drum kit, channel 10)
DRUM = {'kick': 36, 'sidestick': 37, 'snare': 38, 'clap': 39, 'esnare': 40, 'lowtom': 41, 'hat': 42, 'midtom': 45, 'pedalhat': 44,
        'openhat': 46, 'hitom': 50, 'ride': 51, 'crash': 49, 'tambourine': 54, 'splash': 55, 'cowbell': 56, 'bongohi': 60,
        'bongolo': 61, 'congahi': 63, 'congalo': 64, 'timbalehi': 65, 'agogohi': 67, 'cabasa': 69, 'maracas': 70, 'whistleshort': 71,
        'guiro': 73, 'claves': 75, 'woodhi': 76, 'woodlo': 77, 'cuica': 79, 'triangle': 81, 'opentriangle': 81, 'shaker': 82,
        'jingle': 83, 'belltree': 84, 'castanets': 85}
# drum-kit presets in bank 128: 0 standard, 8 room, 16 power, 25 TR-808ish, 32 jazz, 40 brush, 48 orchestra
KIT = {'standard': 0, 'room': 8, 'jazz': 32, 'brush': 40, 'orchestra': 48}

_syn = None; _sf = None; _cache = {}; _prog = {}

def _synth():
    global _syn, _sf
    if _syn is None:
        import tinysoundfont as tsf
        if not os.path.exists(SF_PATH): raise FileNotFoundError(f'soundfont missing: {SF_PATH}')
        _syn = tsf.Synth(samplerate=SR, gain=0); _sf = _syn.sfload(SF_PATH)
    return _syn

def _render(prog, bank, key, vel, length, release, cents):
    s = _synth()
    ch = 0 if bank != 128 else 9
    if _prog.get(ch) != (bank, prog):
        s.program_select(ch, _sf, bank, prog, bank == 128); _prog[ch] = (bank, prog)
    s.pitchbend_range(ch, 2); s.pitchbend(ch, int(8192 + 8192 * cents / 200))
    s.noteon(ch, key, vel)
    a = np.frombuffer(s.generate(max(1, int(length * SR))), dtype=np.float32).reshape(-1, 2)
    s.noteoff(ch, key)
    b = np.frombuffer(s.generate(int(release * SR)), dtype=np.float32).reshape(-1, 2)
    s.sounds_off(ch); s.pitchbend(ch, 8192)
    sig = np.concatenate([a, b]).mean(axis=1).astype(np.float64)
    fo = min(len(sig), int(.03 * SR)); sig[-fo:] *= np.linspace(1, 0, fo)
    return sig

def _key(f):
    m = 69 + 12 * np.log2(f / 440.0); k = int(round(m)); return k, int(round((m - k) * 100))

def inst(name, f, length, vel=96, release=.6):
    """One note of a sampled instrument. name: GM name or program number; f: frequency in Hz; length: held time in s."""
    prog = GM[name] if isinstance(name, str) else int(name)
    key, cents = _key(f); length = round(length, 2)
    ck = ('i', prog, key, cents, vel, length, release)
    if ck not in _cache: _cache[ck] = _render(prog, 0, key, vel, length, release, cents)
    return _cache[ck]

def chord(name, freqs, length, vel=80, strum=0.0, release=.6):
    """Several notes together (strum = delay in s between the notes, low to high)."""
    parts = [inst(name, f, length, vel, release) for f in freqs]
    off = [int(i * strum * SR) for i in range(len(parts))]
    n = max(len(p) + o for p, o in zip(parts, off)); out = np.zeros(n)
    for p, o in zip(parts, off): out[o:o + len(p)] += p
    return out / max(1.0, len(parts) ** .5)

def drum(name, vel=90, kit='standard'):
    key = DRUM[name] if isinstance(name, str) else int(name)
    ck = ('d', KIT.get(kit, kit), key, vel)
    if ck not in _cache: _cache[ck] = _render(KIT.get(kit, kit), 128, key, vel, .05, 1.2, 0)
    return _cache[ck]
