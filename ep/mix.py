"""Maakt de geluidsspoor van een aflevering: python3 ep/mix.py <js-bestand> <uit.wav>"""
import sys, json, subprocess, os
sys.path.insert(0, 'lib')
from audio2 import *
from audio_warmcold import warmcold_long
from audio_spaceabc import spaceabc_long
from audio_polarbears import polarbears_long
from audio_leftright import leftright_long
from audio_santalost import santalost_long
from audio_whofirst import whofirst_long
from audio_clothesabc import clothesabc_long
from audio_elves import elves_long
from audio_kiki import kiki_long
from audio_bakingabc import bakingabc_long
from audio_lexi import lexi_long
from audio_bunnies import bunnies_long
from audio_shapetree import shapetree_long
from audio_howmany import howmany_long
from audio_gritter import gritter_long
from audio_homeabc import homeabc_long
from audio_scarves import scarves_long
from audio_owls import owls_long
from audio_coats import coats_long
from audio_bathabc import bathabc_long
from audio_linepaint import linepaint_long
from audio_cars import cars_long
from audio_newyear import newyear_long
from audio_missing import missing_long
from audio_playabc import playabc_long
from audio_sweeper import sweeper_long
from audio_icicles import icicles_long
from audio_letters import letters_long
from audio_openclosed import openclosed_long
from audio_sf_template import sf_template_long

info = json.loads(subprocess.run(['node', sys.argv[1]], capture_output=True, text=True, check=True, env=dict(os.environ, EVENTS='1')).stdout)
dur = info['dur']; m = info['music'] or {}
kind = m.get('kind', 'toet')
if kind == 'toet': music = toet_long(dur, m.get('shift', 0), m.get('soft', False))
elif kind == 'shapes': music = shapes_long(dur, m.get('shift', 0))
elif kind == 'safari': music = safari_long(dur, m.get('shift', 0))
elif kind == 'kind': music = kind_long(dur, m.get('shift', 0))
elif kind == 'opposites': music = opp_long(dur, m.get('shift', 0))
elif kind == 'weather': music = weather_long(dur, m.get('shift', 0))
elif kind == 'homes': music = homes_long(dur, m.get('shift', 0))
elif kind == 'music': music = music_long(dur, m.get('shift', 0))
elif kind == 'hide': music = hide_long(dur, m.get('shift', 0))
elif kind == 'picnic': music = picnic_long(dur, m.get('shift', 0))
elif kind == 'leaves': music = leaves_long(dur, m.get('shift', 0))
elif kind == 'abc': music = abc_long(dur, m.get('shift', 0))
elif kind == 'snow': music = snow_long(dur, m.get('shift', 0))
elif kind == 'recycle': music = recycle_long(dur, m.get('shift', 0))
elif kind == 'tower': music = tower_long(dur, m.get('shift', 0))
elif kind == 'animalabc': music = animal_abc_long(dur, m.get('shift', 0))
elif kind == 'findit': music = findit_long(dur, m.get('shift', 0))
elif kind == 'firetruck': music = firetruck_long(dur, m.get('shift', 0))
elif kind == 'acorns': music = acorns_long(dur, m.get('shift', 0))
elif kind == 'bubbles': music = bubbles_long(dur, m.get('shift', 0))
elif kind == 'foodabc': music = foodabc_long(dur, m.get('shift', 0))
elif kind == 'stars': music = stars_long(dur, m.get('shift', 0))
elif kind == 'shapehunt': music = shapehunt_long(dur, m.get('shift', 0))
elif kind == 'vehicleabc': music = vehicleabc_long(dur, m.get('shift', 0))
elif kind == 'digger': music = digger_long(dur, m.get('shift', 0))
elif kind == 'colormix': music = colormix_long(dur, m.get('shift', 0))
elif kind == 'leafpile': music = leafpile_long(dur, m.get('shift', 0))
elif kind == 'ducks': music = ducks_long(dur, m.get('shift', 0))
elif kind == 'forestfind': music = forestfind_long(dur, m.get('shift', 0))
elif kind == 'winterabc': music = winterabc_long(dur, m.get('shift', 0))
elif kind == 'tractor': music = tractor_long(dur, m.get('shift', 0))
elif kind == 'kites': music = kites_long(dur, m.get('shift', 0))
elif kind == 'toyabc': music = toyabc_long(dur, m.get('shift', 0))
elif kind == 'footprints': music = footprints_long(dur, m.get('shift', 0))
elif kind == 'hedgehogs': music = hedgehogs_long(dur, m.get('shift', -2))
elif kind == 'snowplow': music = snowplow_long(dur, m.get('shift', 0))
elif kind == 'different': music = different_long(dur, m.get('shift', 0))
elif kind == 'baubles': music = baubles_long(dur, m.get('shift', 0))
elif kind == 'stones': music = stones_long(dur, m.get('shift', 0))
elif kind == 'presents': music = presents_long(dur, m.get('shift', 0))
elif kind == 'christmasabc': music = christmas_abc_long(dur, m.get('shift', 0))
elif kind == 'penguins': music = penguins_long(dur, m.get('shift', 0))
elif kind == 'postvan': music = postvan_long(dur, m.get('shift', 0))
elif kind == 'ispy': music = ispy_long(dur, m.get('shift', 0))
elif kind == 'patterns': music = patterns_long(dur, m.get('shift', 0))
elif kind == 'oceanabc': music = oceanabc_long(dur, m.get('shift', 0))
elif kind == 'crane': music = crane_long(dur, m.get('shift', 0))
elif kind == 'mittens': music = mittens_long(dur, m.get('shift', 0))
elif kind == 'tweet': music = tweet_long(dur, m.get('shift', 0))
elif kind == 'pairs': music = pairs_long(dur, m.get('shift', 0))
elif kind == 'farmabc': music = farmabc_long(dur, m.get('shift', 0))
elif kind == 'gingerbread': music = gingerbread_long(dur, m.get('shift', 0))
elif kind == 'iggy': music = iggy_long(dur, m.get('shift', 0))
elif kind == 'puzzle': music = puzzle_long(dur, m.get('shift', 0))
elif kind == 'sorry': music = sorry_long(dur, m.get('shift', 0), m.get('sad'))
elif kind == 'musicabc': music = musicabc_long(dur, m.get('shift', 0))
elif kind == 'towtruck': music = towtruck_long(dur, m.get('shift', 0))
elif kind == 'mixer': music = mixer_long(dur, m.get('shift', 0))
elif kind == 'reindeer': music = reindeer_long(dur, m.get('shift', 0))
elif kind == 'hats': music = hats_long(dur, m.get('shift', 0))
elif kind == 'seesaw': music = seesaw_long(dur, m.get('shift', 0))
elif kind == 'bedtimeabc': music = bedtimeabc_long(dur, m.get('shift', 0))
elif kind == 'snowmen': music = snowmen_long(dur, m.get('shift', 0))
elif kind == 'birdhouse': music = birdhouse_long(dur, m.get('shift', 0))
elif kind == 'warmcold': music = warmcold_long(dur, m.get('shift', 0))
elif kind == 'spaceabc': music = spaceabc_long(dur, m.get('shift', 0))
elif kind == 'polarbears': music = polarbears_long(dur, m.get('shift', 0))
elif kind == 'leftright': music = leftright_long(dur, m.get('shift', 0))
elif kind == 'santalost': music = santalost_long(dur, m.get('shift', 0))
elif kind == 'whofirst': music = whofirst_long(dur, m.get('shift', 0))
elif kind == 'clothesabc': music = clothesabc_long(dur, m.get('shift', 0))
elif kind == 'elves': music = elves_long(dur, m.get('shift', 0))
elif kind == 'kiki': music = kiki_long(dur, m.get('shift', 0))
elif kind == 'bakingabc': music = bakingabc_long(dur, m.get('shift', 0))
elif kind == 'lexi': music = lexi_long(dur, m.get('shift', 0))
elif kind == 'bunnies': music = bunnies_long(dur, m.get('shift', 0))
elif kind == 'shapetree': music = shapetree_long(dur, m.get('shift', 0))
elif kind == 'howmany': music = howmany_long(dur, m.get('shift', 0))
elif kind == 'gritter': music = gritter_long(dur, m.get('shift', 0))
elif kind == 'homeabc': music = homeabc_long(dur, m.get('shift', 0))
elif kind == 'scarves': music = scarves_long(dur, m.get('shift', 0))
elif kind == 'owls': music = owls_long(dur, m.get('shift', 0))
elif kind == 'coats': music = coats_long(dur, m.get('shift', 0))
elif kind == 'bathabc': music = bathabc_long(dur, m.get('shift', 0))
elif kind == 'linepaint': music = linepaint_long(dur, m.get('shift', 0))
elif kind == 'cars': music = cars_long(dur, m.get('shift', 0))
elif kind == 'newyear': music = newyear_long(dur, m.get('shift', 0))
elif kind == 'missing': music = missing_long(dur, m.get('shift', 0))
elif kind == 'playabc': music = playabc_long(dur, m.get('shift', 0))
elif kind == 'icicles': music = icicles_long(dur, m.get('shift', 0))
elif kind == 'sweeper': music = sweeper_long(dur, m.get('shift', 0))
elif kind == 'letters': music = letters_long(dur, m.get('shift', 0))
elif kind == 'openclosed': music = openclosed_long(dur, m.get('shift', 0))
elif kind == 'sf_template': music = sf_template_long(dur, m.get('shift', 0))
else: music = lullaby(dur)
events = [(t, make(name), g, pan) for t, name, g, pan in info['events']]
duck = [tuple(d) for d in info['duck']]
render(dur, music, events, sys.argv[2], duck)
print('ok', dur)
