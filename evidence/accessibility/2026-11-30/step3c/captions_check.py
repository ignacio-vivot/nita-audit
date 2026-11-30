"""Step 3 part C (2026-11-30): caption availability for the videos linked or embedded on the sample pages.

YouTube: fetches the public watch page and reads captionTracks from the player data; a track with
kind "asr" is auto-generated, any other is uploaded by the channel. Also reads the title, length, and
whether the video was a live stream. Vimeo: reads text_tracks from the public player config.
Anonymous GET requests only, with a generic User-Agent. Output: captions.csv.
Run: python3 -I captions_check.py
"""
import csv, json, re, urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh) audit-check', 'Accept-Language': 'en-US,en;q=0.8'}
media = list(csv.DictReader(open(HERE / 'media.csv')))

def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read().decode('utf8', 'replace')

def yt_id(src):
    m = re.search(r'(?:v=|/embed/|/live/|/watch/|youtu\.be/)([\w-]{11})', src)
    return m.group(1) if m else None

rows, seen = [], set()
for m in media:
    src = m['src']
    if 'youtube' in src or re.fullmatch(r'https?://[\w-]{11}', src):
        vid = yt_id(src)
        key = ('yt', vid or src)
        if key in seen: continue
        seen.add(key)
        if not vid:
            rows.append({'page': m['page'], 'platform': 'YouTube', 'link': src, 'id': '', 'title': '', 'length_s': '', 'live_stream': '', 'uploaded_captions': '', 'auto_captions': '', 'note': 'malformed link: no video ID'}); continue
        try:
            html = get(f'https://www.youtube.com/watch?v={vid}')
            pr = re.search(r'ytInitialPlayerResponse\s*=\s*(\{.+?\});(?:var|</script>)', html, re.S)
            d = json.loads(pr.group(1)) if pr else {}
            vd = d.get('videoDetails', {})
            tracks = d.get('captions', {}).get('playerCaptionsTracklistRenderer', {}).get('captionTracks', [])
            up = [t.get('languageCode') for t in tracks if t.get('kind') != 'asr']; auto = [t.get('languageCode') for t in tracks if t.get('kind') == 'asr']
            status = d.get('playabilityStatus', {}).get('status', '')
            rows.append({'page': m['page'], 'platform': 'YouTube', 'link': src, 'id': vid, 'title': vd.get('title', ''), 'length_s': vd.get('lengthSeconds', ''), 'live_stream': vd.get('isLiveContent', ''),
                         'uploaded_captions': ' '.join(up) or 'none', 'auto_captions': ' '.join(auto) or 'none', 'note': '' if status == 'OK' else f'playability {status}'})
        except Exception as e:
            rows.append({'page': m['page'], 'platform': 'YouTube', 'link': src, 'id': vid, 'title': '', 'length_s': '', 'live_stream': '', 'uploaded_captions': '', 'auto_captions': '', 'note': f'error {e}'})
    elif 'vimeo' in src:
        vid = re.search(r'video/(\d+)', src).group(1)
        if ('vm', vid) in seen: continue
        seen.add(('vm', vid))
        try:
            c = json.loads(get(f'https://player.vimeo.com/video/{vid}/config'))
            tt = c.get('request', {}).get('text_tracks', []) or []
            rows.append({'page': m['page'], 'platform': 'Vimeo', 'link': src.split('?')[0], 'id': vid, 'title': c.get('video', {}).get('title', ''), 'length_s': c.get('video', {}).get('duration', ''), 'live_stream': '',
                         'uploaded_captions': ' '.join(f"{t.get('lang')}({t.get('kind')})" for t in tt) or 'none', 'auto_captions': '', 'note': ''})
        except Exception as e:
            rows.append({'page': m['page'], 'platform': 'Vimeo', 'link': src, 'id': vid, 'title': '', 'length_s': '', 'live_stream': '', 'uploaded_captions': '', 'auto_captions': '', 'note': f'error {e}'})
with open(HERE / 'captions.csv', 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=list(rows[0]), lineterminator='\n'); w.writeheader(); w.writerows(rows)
for r in rows: print(r['platform'], r['id'], r['length_s'], r['live_stream'], 'UP:', r['uploaded_captions'], 'AUTO:', r['auto_captions'], r['note'], '|', r['title'][:60])
