"""Weekly performance report (Hans approved 2026-12-26, IDEAS.md): reads the YouTube Analytics API and writes
reports/analytics/<date>.md + .json (and reports/analytics/latest.md), so the daily batch can learn what works.
Runs weekly in GitHub Actions (.github/workflows/analytics.yml). Read-only: it never changes anything on YouTube.
Needs secrets YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN with BOTH scopes youtube + yt-analytics.readonly
(re-run tools/yt_auth.py once to get such a token). Without the analytics scope it FAILS on purpose with a clear message.
Local test without network: MOCK=<file.json> python3 tools/yt_analytics.py  (file = a previous .json report's 'raw')."""
import json, os, re, sys, datetime as dt, urllib.request, urllib.parse, urllib.error

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
OUT = os.environ.get('OUT') or os.path.join(ROOT, 'reports', 'analytics')
TODAY = dt.date.today()
END = TODAY - dt.timedelta(days=3)            # analytics data lags ~2–3 days
START28 = END - dt.timedelta(days=27); START7 = END - dt.timedelta(days=6)
RET_N = int(os.environ.get('RET_N', '6'))     # retention curves for the best + worst N videos and Shorts

def iso_dur(s):
    m = re.match(r'P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?', s or '')
    d, h, mi, se = (int(x or 0) for x in m.groups()) if m else (0, 0, 0, 0)
    return d * 86400 + h * 3600 + mi * 60 + se

# ---------------- data collection ----------------
def collect():
    CID, SEC, RT = (os.environ.get(k, '').strip() for k in ('YT_CLIENT_ID', 'YT_CLIENT_SECRET', 'YT_REFRESH_TOKEN'))
    if not (CID and SEC and RT):
        print('ERROR: YouTube secrets YT_CLIENT_ID / YT_CLIENT_SECRET / YT_REFRESH_TOKEN are not set (see tools/yt_auth.py).'); sys.exit(1)
    data = urllib.parse.urlencode({'client_id': CID, 'client_secret': SEC, 'refresh_token': RT, 'grant_type': 'refresh_token'}).encode()
    try: tok = json.load(urllib.request.urlopen('https://oauth2.googleapis.com/token', data))
    except urllib.error.HTTPError as e:
        print('ERROR getting a Google access token:', e.code, e.read().decode()[:300]); sys.exit(1)
    if 'yt-analytics' not in tok.get('scope', 'yt-analytics'):
        print('ERROR: the YouTube token has no analytics permission (scope yt-analytics.readonly). '
              'Hans: run tools/yt_auth.py once more and replace the GitHub secret YT_REFRESH_TOKEN.'); sys.exit(1)
    T = tok['access_token']

    def get(base, path, params):
        req = urllib.request.Request(base + path + '?' + urllib.parse.urlencode(params), headers={'Authorization': 'Bearer ' + T})
        try: return json.load(urllib.request.urlopen(req))
        except urllib.error.HTTPError as e:
            body = e.read().decode()[:400]
            if e.code == 403 and ('insufficient' in body.lower() or 'scope' in body.lower()):
                print('ERROR: no analytics permission – Hans: run tools/yt_auth.py once more and replace YT_REFRESH_TOKEN.'); sys.exit(1)
            print('API error', e.code, path, body); raise
    YT = 'https://www.googleapis.com/youtube/v3/'; YA = 'https://youtubeanalytics.googleapis.com/v2/'

    uploads = get(YT, 'channels', {'part': 'contentDetails,statistics', 'mine': 'true'})['items'][0]
    chan = uploads.get('statistics', {})
    pl = uploads['contentDetails']['relatedPlaylists']['uploads']
    ids, tokp = [], None
    while True:
        r = get(YT, 'playlistItems', dict({'part': 'contentDetails', 'playlistId': pl, 'maxResults': 50}, **({'pageToken': tokp} if tokp else {})))
        ids += [i['contentDetails']['videoId'] for i in r.get('items', [])]; tokp = r.get('nextPageToken')
        if not tokp: break
    videos = {}
    for k in range(0, len(ids), 50):
        for v in get(YT, 'videos', {'part': 'snippet,contentDetails', 'id': ','.join(ids[k:k + 50])}).get('items', []):
            videos[v['id']] = {'title': v['snippet']['title'], 'published': v['snippet']['publishedAt'][:10],
                               'seconds': iso_dur(v['contentDetails']['duration'])}

    MET = 'views,estimatedMinutesWatched,averageViewDuration,averageViewPercentage,subscribersGained,likes'
    def per_video(start):
        r = get(YA, 'reports', {'ids': 'channel==MINE', 'startDate': start.isoformat(), 'endDate': END.isoformat(),
                                'metrics': MET, 'dimensions': 'video', 'sort': '-views', 'maxResults': 200})
        cols = [c['name'] for c in r.get('columnHeaders', [])]
        return {row[0]: dict(zip(cols[1:], row[1:])) for row in r.get('rows', [])}
    s28, s7 = per_video(START28), per_video(START7)
    daily = get(YA, 'reports', {'ids': 'channel==MINE', 'startDate': START28.isoformat(), 'endDate': END.isoformat(),
                                'metrics': 'views,estimatedMinutesWatched,subscribersGained', 'dimensions': 'day', 'sort': 'day'}).get('rows', [])
    # traffic sources (where viewers come from: suggested, search, Shorts feed, playlists, browse…)
    traffic = get(YA, 'reports', {'ids': 'channel==MINE', 'startDate': START28.isoformat(), 'endDate': END.isoformat(),
                                  'metrics': 'views,estimatedMinutesWatched', 'dimensions': 'insightTrafficSourceType', 'sort': '-views'}).get('rows', [])

    def retention(vid):
        try:
            r = get(YA, 'reports', {'ids': 'channel==MINE', 'startDate': START28.isoformat(), 'endDate': END.isoformat(),
                                    'metrics': 'audienceWatchRatio,relativeRetentionPerformance', 'dimensions': 'elapsedVideoTimeRatio',
                                    'filters': 'video==' + vid})
            return r.get('rows', [])
        except urllib.error.HTTPError: return []
    raw = {'videos': videos, 's28': s28, 's7': s7, 'daily': daily, 'traffic': traffic, 'channel': chan, 'retention': {}}
    for vid in pick_for_retention(raw): raw['retention'][vid] = retention(vid)
    return raw

# ---------------- analysis ----------------
RULES = json.load(open(os.path.join(HERE, 'playlists.json')))['playlists']
def category(title):
    t = title.lower()
    if '#shorts' in t: return 'Shorts'
    for r in RULES:
        if all(w in t for w in r.get('all', [])) and (not r.get('any') or any(w in t for w in r['any'])) and not any(w in t for w in r.get('not', [])):
            return r['title']
    return 'Other'

def eligible(raw, vid, min_views=20):
    s = raw['s28'].get(vid); v = raw['videos'].get(vid)
    return bool(s and v and s.get('views', 0) >= min_views)

def pick_for_retention(raw):
    out = []
    for shorts in (False, True):
        vids = [k for k in raw['s28'] if eligible(raw, k) and (category(raw['videos'][k]['title']) == 'Shorts') == shorts]
        vids.sort(key=lambda k: raw['s28'][k].get('averageViewPercentage', 0), reverse=True)
        out += vids[:RET_N] + [k for k in vids[-RET_N:] if k not in vids[:RET_N]]
    return out

def cell(t, n): return t[:n].replace('|', '/')

def mmss(s): s = int(round(s)); return f'{s // 3600}:{s // 60 % 60:02d}:{s % 60:02d}' if s >= 3600 else f'{s // 60}:{s % 60:02d}'

def drop_summary(rows, seconds):
    """rows: [ratio, audienceWatchRatio, relativePerf]. Returns where viewers leave."""
    if len(rows) < 5 or not seconds: return None
    pts = [(r[0] * seconds, r[1], r[2] if len(r) > 2 else None) for r in rows]
    start = pts[0][1] or 1
    half = next((t for t, w, _ in pts if w < start * 0.5), None)
    drops = sorted(((pts[i][1] - pts[i + 1][1], pts[i][0], pts[i + 1][0]) for i in range(len(pts) - 1)), reverse=True)[:2]
    rel = [p for _, _, p in pts if p is not None]
    return {'start': round(start, 2), 'at_25': round(pts[len(pts) // 4][1], 2), 'end': round(pts[-1][1], 2),
            'half_gone_at': mmss(half) if half is not None else None,
            'steepest_drops': [f'{mmss(a)}–{mmss(b)} (−{d * 100:.0f} pts)' for d, a, b in drops if d > 0.02],
            'vs_similar_videos': round(sum(rel) / len(rel), 2) if rel else None}

def report(raw):
    V, s28, s7 = raw['videos'], raw['s28'], raw['s7']
    cats = {}
    for vid, s in s28.items():
        if vid not in V: continue
        c = cats.setdefault(category(V[vid]['title']), {'videos': 0, 'views': 0, 'minutes': 0, 'pct': [], 'subs': 0, 'views7': 0})
        c['videos'] += 1; c['views'] += s.get('views', 0); c['minutes'] += s.get('estimatedMinutesWatched', 0)
        c['subs'] += s.get('subscribersGained', 0); c['views7'] += s7.get(vid, {}).get('views', 0)
        if s.get('views', 0) >= 20: c['pct'].append((s.get('averageViewPercentage', 0), s['views']))
    def wavg(p): return sum(a * w for a, w in p) / sum(w for _, w in p) if p else 0
    tot_v = sum(s.get('views', 0) for s in s28.values()); tot_m = sum(s.get('estimatedMinutesWatched', 0) for s in s28.values())
    tot_s = sum(s.get('subscribersGained', 0) for s in s28.values())
    L = [f'# YouTube performance report – {TODAY.isoformat()}',
         f'Period: last 28 days ({START28} – {END}); "7d" = {START7} – {END}. Data lags ~3 days. Generated by tools/yt_analytics.py.', '',
         f'**Channel:** {raw["channel"].get("subscriberCount", "?")} subscribers, {raw["channel"].get("videoCount", "?")} videos. '
         f'Last 28 days: {tot_v:,} views, {tot_m / 60:,.0f} watch hours, {tot_s:+} subscribers.', '',
         '## Per category (28 days)', '| Category | videos with views | views | views 7d | watch hours | avg % watched | subs |', '|---|---|---|---|---|---|---|']
    for name, c in sorted(cats.items(), key=lambda x: -x[1]['views']):
        L.append(f'| {name} | {c["videos"]} | {c["views"]:,} | {c["views7"]:,} | {c["minutes"] / 60:,.1f} | {wavg(c["pct"]):.0f}% | {c["subs"]:+} |')
    if raw.get('traffic'):
        L += ['', '## Where views come from (28 days)', '| Source | views | watch hours |', '|---|---|---|']
        L += [f'| {r[0]} | {r[1]:,} | {r[2] / 60:,.1f} |' for r in raw['traffic'][:8]]
    if raw.get('daily'):
        w = [sum(r[1] for r in raw['daily'][i:i + 7]) for i in range(0, len(raw['daily']), 7)]
        L += ['', '**Views per week (oldest → newest):** ' + ' → '.join(f'{x:,}' for x in w)]
    def table(title, vids):
        rows = ['', f'## {title}', '| Video | published | length | views | avg watched | % watched | subs |', '|---|---|---|---|---|---|---|']
        for k in vids:
            v, s = V[k], s28[k]
            rows.append(f'| {cell(v['title'], 70)} | {v["published"]} | {mmss(v["seconds"])} | {s.get("views", 0):,} | {mmss(s.get("averageViewDuration", 0))} '
                        f'| {s.get("averageViewPercentage", 0):.0f}% | {s.get("subscribersGained", 0):+} |')
        return rows
    for shorts in (False, True):
        lab = 'Shorts' if shorts else 'long videos'
        vids = [k for k in s28 if k in V and (category(V[k]['title']) == 'Shorts') == shorts]
        top = sorted(vids, key=lambda k: -s28[k].get('views', 0))[:10]
        L += table(f'Top 10 {lab} by views', top)
        good = sorted([k for k in vids if eligible(raw, k)], key=lambda k: -s28[k].get('averageViewPercentage', 0))
        if len(good) > 10:
            L += table(f'Best-kept {lab} (highest % watched, ≥ 20 views)', good[:5])
            L += table(f'Weakest {lab} (lowest % watched, ≥ 20 views)', good[-5:])
    if raw.get('retention'):
        L += ['', '## Where viewers leave (audience retention)',
              'start = share still watching at the first moment (Shorts can exceed 1.0 because of loops); half gone = when half of the starting audience has left; '
              'vs similar = YouTube\'s relative retention (0.5 = like similar videos of the same length, higher is better).',
              '| Video | length | start | at 25% | end | half gone at | steepest drops | vs similar |', '|---|---|---|---|---|---|---|---|']
        for k, rows in raw['retention'].items():
            d = drop_summary(rows, V.get(k, {}).get('seconds', 0))
            if d: L.append(f'| {cell(V[k]['title'], 60)} | {mmss(V[k]["seconds"])} | {d["start"]} | {d["at_25"]} | {d["end"]} | {d["half_gone_at"] or "–"} '
                           f'| {", ".join(d["steepest_drops"]) or "–"} | {d["vs_similar_videos"] if d["vs_similar_videos"] is not None else "–"} |')
    L += ['', '## For Claude', 'Compare with the previous report in this folder, write the 3–5 clearest lessons into LEARNINGS.md (dated, concrete, '
          'e.g. "Shorts with the question in the first 3 s keep 20% more viewers") and send Hans a short Dutch summary. Lessons change HOW we make '
          'videos inside the approved formats; new formats still need Hans\'s approval (IDEAS.md).']
    return '\n'.join(L) + '\n'

if __name__ == '__main__':
    raw = json.load(open(os.environ['MOCK']))['raw'] if os.environ.get('MOCK') else collect()
    md = report(raw)
    os.makedirs(OUT, exist_ok=True)
    open(os.path.join(OUT, f'{TODAY.isoformat()}.md'), 'w').write(md)
    open(os.path.join(OUT, 'latest.md'), 'w').write(md)
    json.dump({'date': TODAY.isoformat(), 'raw': raw}, open(os.path.join(OUT, f'{TODAY.isoformat()}.json'), 'w'))
    print(md)
