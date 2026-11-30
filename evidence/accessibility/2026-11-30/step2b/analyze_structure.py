"""Analyze the Step 2 part B structure extraction (2026-11-30).

Reads structure/<slug>.json.gz (written by structure_extract.cjs, gzipped afterwards) and writes:
- landmarks.csv: lang, title, first focusable element, landmark counts, whether <main> sits inside
  <header>, H1 count, and visible focusable elements before the first <main>;
- headings.csv: computed heading outline per page with flags (empty, skipped level, long text);
- tables.csv: every table with size, <th> count, caption, and computed role (tables inside closed
  accordions are missing from the accessibility tree; see accordion-tables.txt);
- fields.csv: visible form fields with computed name, name source, and autocomplete;
- links-generic.csv: generic link texts and same-text links to different destinations in page content;
- nav-consistency.txt: global navigation and footer link sets compared across pages (3.2.3).
"""
import csv, glob, gzip, json, re
from collections import Counter, defaultdict
from pathlib import Path

HERE = Path(__file__).resolve().parent
pages = [json.loads(gzip.open(f, 'rt').read()) for f in sorted(glob.glob(str(HERE / 'structure' / '*.json.gz')))]
GEN = re.compile(r'^(click here|here|read more|learn more|more|more info|link|download|view|details|this page|continue|watch|agenda|minutes|slides)\.?$', re.I)

def write(name, rows):
    with open(HERE / name, 'w', newline='') as fh:
        w = csv.DictWriter(fh, fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)

lm, hd, tb, fd, lk = [], [], [], [], []
nav, foot = {}, {}
for d in pages:
    u = d['url']; els = d['elements']; el = {e['idx']: e for e in els}
    ax = [a for a in d['ax'] if not a['ignored']]; axr = {a['idx']: a for a in d['ax']}
    roles = Counter(a['role'] for a in ax)
    mains = [e for e in els if e['tag'] == 'main' or e['role'] == 'main']
    first_main = min([e['idx'] for e in mains] or [10 ** 6])
    hs = sorted((a['idx'], a['level'], (a['name'] or '').strip()) for a in ax if a['role'] == 'heading')
    lm.append({
        'url': u, 'lang': d['lang'], 'dir': d['dir'], 'title': d['title'],
        'first_focusable': (d['firstFocusable'] or {}).get('text', ''),
        'banner': roles['banner'], 'navigation': roles['navigation'], 'main_elements': len(mains),
        'main_landmarks_exposed': roles['main'], 'contentinfo': roles['contentinfo'], 'search': roles['search'],
        'main_inside_header': any(e.get('inHeader') for e in mains),
        'h1_count': sum(1 for h in hs if h[1] == 1),
        'visible_focusables_before_first_main': sum(1 for e in els if e['tag'] in ('a', 'button', 'input', 'select', 'textarea') and e['visible'] and e['idx'] < first_main and e['type'] != 'hidden'),
    })
    prev = 0
    for n, (i, l, t) in enumerate(hs):
        flags = (['empty'] if not t else []) + ([f'skip h{prev}->h{l}'] if prev and l > prev + 1 else []) + (['long'] if len(t) > 100 else [])
        hd.append({'url': u, 'order': n + 1, 'level': l, 'text': t, 'region': el[i]['region'], 'flags': ';'.join(flags)})
        prev = l
    for e in els:
        if e['tag'] == 'table':
            tb.append({'url': u, 'rows': e['rows'], 'cols': e['cols'], 'th': e['th'], 'th_scope': e['thScope'], 'caption': e['caption'],
                       'computed_role': (axr.get(e['idx']) or {}).get('role') or 'not in tree (closed accordion)', 'first_row': e['firstRow']})
        if e['tag'] in ('input', 'select', 'textarea') and e['type'] not in ('hidden', 'submit', 'button') and e['visible']:
            a = axr.get(e['idx']) or {}
            fd.append({'url': u, 'region': e['region'], 'tag': e['tag'], 'type': e['type'] or '', 'id': e['id'],
                       'computed_name': a.get('name'), 'name_source': a.get('nameSource'), 'aria_label': e['ariaLabel'], 'autocomplete': e['autocomplete'], 'required': e['required']})
    by_name = defaultdict(set); gen = Counter()
    for a in ax:
        if a['role'] != 'link': continue
        e = el[a['idx']]; name = (a['name'] or '').strip()
        if e['region'] in ('header', 'nav', 'footer'): continue
        by_name[name.lower()].add(e['href'])
        if GEN.match(name): gen[name] += 1
    for name, c in gen.items():
        lk.append({'url': u, 'kind': 'generic', 'link_text': name, 'count': c, 'destinations': len(by_name[name.lower()])})
    for name, hrefs in by_name.items():
        if len(hrefs) > 1 and name and not GEN.match(name):
            lk.append({'url': u, 'kind': 'same text, different destinations', 'link_text': name, 'count': '', 'destinations': len(hrefs)})
    site = u.split('/')[2]
    nav.setdefault(site, {})[u] = tuple(e['href'] for e in els if e['tag'] == 'a' and e['region'] == 'nav' and e['idx'] < first_main) if 'nita' in site else tuple(e['href'] for e in els if e['tag'] == 'a' and e['region'] == 'nav')
    foot.setdefault(site, {})[u] = tuple(e['href'] for e in els if e['tag'] == 'a' and e['region'] == 'footer')

write('landmarks.csv', lm); write('headings.csv', hd); write('tables.csv', tb); write('fields.csv', fd); write('links-generic.csv', lk)

out = []
for site in nav:
    for label, data in (('global navigation', nav[site]), ('footer', foot[site])):
        c = Counter(data.values()); base = c.most_common(1)[0][0]
        out.append(f'{site} {label}: {len(data)} pages, {len(c)} variant(s); most common has {len(base)} links on {c.most_common(1)[0][1]} pages')
        for u, s in data.items():
            if s != base:
                out.append(f'  differs: {u} (+{sorted(set(s) - set(base))} -{sorted(set(base) - set(s))})')
(HERE / 'nav-consistency.txt').write_text('\n'.join(out) + '\n')
print('\n'.join(out))
print(f'{len(lm)} pages, {len(hd)} headings, {len(tb)} tables, {len(fd)} fields, {len(lk)} link rows')
