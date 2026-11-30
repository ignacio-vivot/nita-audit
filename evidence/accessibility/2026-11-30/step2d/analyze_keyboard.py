"""Step 2 part D (2026-11-30): analyze results/*.json from keyboard_traverse.cjs.

A focus stop has a visible focus indicator if, compared with its unfocused style, it gains a
non-transparent outline (any style other than none, width > 0, alpha > 0; Chrome's "auto" ring counts),
a box-shadow containing a non-transparent color, or a change of border, background, text color, or
text decoration. An outline that only changes to a transparent color (Tailwind's focus:outline-none
pattern) does not count. Writes focus-stops.csv (every stop), focus-indicator-missing.csv (stops without
a visible change, grouped), pointer-only.csv, and keyboard-summary.csv (per page).
Focus order is not scored automatically: stop positions are recorded relative to the viewport after
the browser scrolls to each stop, so they cannot be compared across scrolls; order was reviewed by reading
the stop sequence (for example the blog listing: image, category, title per card, left to right).
"""
import csv, glob, json, re
from collections import defaultdict
from pathlib import Path
HERE = Path(__file__).resolve().parent

def alpha(c):
    m = re.findall(r'rgba?\(([^)]*)\)', c or '')
    return any((len(x.split(',')) < 4 or float(x.split(',')[3]) > 0) for x in m) if m else False

def outline_visible(o):
    parts = o.split(' ', 2)
    return parts[0] != 'none' and parts[1] != '0px' and (parts[0] == 'auto' or alpha(parts[2]))

def visible_change(f, u):
    if u is None: return None
    if outline_visible(f['outline']) and f['outline'] != u['outline']: return 'outline'
    if f['shadow'] != u['shadow'] and f['shadow'] != 'none' and alpha(f['shadow']): return 'box-shadow'
    for k in ('border', 'bg', 'color', 'deco'):
        if f[k] != u[k]: return k
    return ''

stops, summary, missing, pointer = [], [], defaultdict(list), []
for fpath in sorted(glob.glob(str(HERE / 'results' / '*.json'))):
    d = json.loads(Path(fpath).read_text()); u = d['url']
    first_content = next((s['n'] for s in d['stops'] if s['region'] in ('main', 'content')), None)
    back = 0; prev = None
    for s in d['stops']:
        vc = visible_change(s['style'], s.get('blurred'))
        hidden = bool(s.get('hiddenBy') or s['zeroSize'])
        if prev and s['region'] in ('main', 'content') and prev['region'] in ('main', 'content') and s['rect']['y'] < prev['rect']['y'] - 400 and abs(s['rect']['x'] - prev['rect']['x']) < 2000:
            back += 1
        stops.append({'url': u, 'n': s['n'], 'tag': s['tag'], 'type': s['type'], 'name': s['name'], 'href': s.get('href') or '', 'region': s['region'],
                      'hidden_or_zero_size': hidden, 'indicator': 'not sampled' if vc is None else (vc or 'none visible'), 'focused_outline': s['style']['outline'], 'presses_inside': s.get('pressesInside') or ''})
        if vc == '' and not hidden:
            key = (s['region'], s['tag'], s['type'], s['style']['outline'])
            missing[key].append((u, s['name']))
        prev = s
    for x in d.get('pointerOnly', []): pointer.append({'url': u, **x})
    summary.append({'url': u, 'stops': len(d['stops']), 'hidden_or_zero_size_stops': sum(1 for s in d['stops'] if s.get('hiddenBy') or s['zeroSize']),
                    'stops_without_visible_indicator': sum(1 for r in stops if r['url'] == u and r['indicator'] == 'none visible' and not r['hidden_or_zero_size']),
                    'pointer_only_elements': len(d.get('pointerOnly', [])), 'end': d['end']})

def write(name, rows):
    with open(HERE / name, 'w', newline='') as fh:
        w = csv.DictWriter(fh, fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)
write('focus-stops.csv', stops); write('keyboard-summary.csv', summary); write('pointer-only.csv', pointer)
write('focus-indicator-missing.csv', [{'region': k[0], 'tag': k[1], 'type': k[2], 'focused_outline': k[3], 'stops': len(v), 'pages': len({x[0] for x in v}), 'examples': ' | '.join(sorted({x[1] for x in v})[:8])} for k, v in sorted(missing.items(), key=lambda kv: -len(kv[1]))])
print(f'{len(stops)} stops on {len(summary)} pages; groups without visible indicator: {len(missing)}')
