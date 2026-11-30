"""Step 2 part C (2026-11-30): one row per page and condition from results/*.json (visual_check.cjs):
configured width, rendered page width, horizontal overflow, the elements that stick out (excluding the
site-wide footer social-link row, reported separately), clipped text containers with the hidden
amount, and the screenshot kept. Writes visual-summary.csv."""
import csv, glob, json
from pathlib import Path
HERE = Path(__file__).resolve().parent
W = {'base': 1280, 'zoom200': 640, 'reflow320': 320, 'spacing': 1280, 'landscape': 812}
rows = []
for f in sorted(glob.glob(str(HERE / 'results' / '*.json'))):
    d = json.loads(Path(f).read_text())
    for cond, m in d['conditions'].items():
        footer = any('space-x-6 > a.text-white' in o['el'] for o in m.get('overflow', []))
        other = [o for o in m.get('overflow', []) if 'space-x-6 > a.text-white' not in o['el'] and 'weglot' not in o['el']]
        rows.append({'url': d['url'], 'condition': cond, 'viewport_width': W[cond], 'page_width': m.get('scrollWidth'),
                     'horizontal_overflow': m.get('horizontalOverflow'), 'footer_social_row_overflows': footer,
                     'other_overflowing_elements': ' | '.join(f"{o['el'][-60:]} (right {o['right']}{', clipped by container' if o['clippedBy'] else ''})" for o in other[:5]),
                     'clipped_text': ' | '.join(f"{c['el'][-50:]} hides x{c['hiddenPx']['x']} y{c['hiddenPx']['y']}: {c['text'][:40]}" for c in m.get('clipped', [])),
                     'orientation_rules': len(m.get('orientationRules', [])), 'rotate_message': m.get('rotateMessage'), 'screenshot': m.get('screenshot') or ''})
with open(HERE / 'visual-summary.csv', 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)
print(len(rows), 'rows;', sum(r['orientation_rules'] > 0 or bool(r['rotate_message']) for r in rows), 'with orientation rules or rotate messages')
