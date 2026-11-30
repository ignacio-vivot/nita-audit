#!/usr/bin/env python3
"""GEO Step 2 part B: how each third-party source names NITA, the RTA, and the
transit benefit program, and which official websites it links to.

Usage: python3 -I source_names.py sources.tsv html-dir browser-captures.json out.csv contexts.txt
Reads <html-dir>/<source_id>.html (fetched with curl) and counts name variants in
the visible text. Sources listed in browser-captures.json (read in the built-in
browser because curl was refused or the content is built by JavaScript) are taken
from that file instead. Context lines show up to 6 mentions of each name group.
"""
import csv, html, json, re, sys, os
PATTERNS = {
    'nita_full': r'Northern Illinois Transit Authority',
    'nita_wrong_name': r'Northern Illinois Transportation Authority',
    'nita_acronym': r'\bNITA\b',
    'rta_full': r'Regional Transportation Authority',
    'rta_acronym': r'\bRTA\b',
    'mtb_name': r'(?:RTA|NITA)[ /]*(?:NITA )?Transit Benefit(?: Program)?|My Transit Benefit|mytransitbenefit',
}
LINKS = r'https?://(?:www\.)?(rtachicago\.org|rtachicago\.com|nita\.illinois\.gov|fares\.nita\.illinois\.gov|fares\.rtachicago\.org|getaccess\.org|mytransitbenefit\.com|rtatransitbenefit\.com)[^"\'\s<>]*'

def visible(t):
    t = re.sub(r'(?is)<(script|style|noscript|svg)\b.*?</\1>', ' ', t)
    t = re.sub(r'<[^>]+>', ' ', t)
    return re.sub(r'\s+', ' ', html.unescape(t)).strip()

src = list(csv.DictReader(open(sys.argv[1], encoding='utf-8'), delimiter='\t'))
w = csv.writer(open(sys.argv[4], 'w', newline='', encoding='utf-8'))
w.writerow(['source_id', 'owner', 'url', 'text_from', 'title', 'visible_chars'] + list(PATTERNS) + ['official_links'])
ctx = open(sys.argv[5], 'w', encoding='utf-8')
caps = json.load(open(sys.argv[3], encoding='utf-8'))
for s in src:
    sid = s['source_id']
    if sid in caps:
        c = caps[sid]
        w.writerow([sid, s['owner'], s['url'], 'browser', c['title'], c['visible_chars']] +
                   [c['counts'][k] for k in PATTERNS] + [' '.join(c['official_links'])])
        ctx.write(f'===== {sid} {s["owner"]} | {s["url"]} (built-in browser)\n')
        for line in c.get('contexts', []):
            ctx.write(f'[context] ...{line}...\n')
        if c.get('excerpt'):
            ctx.write(f'[excerpt] {c["excerpt"]}\n')
        ctx.write('\n')
        continue
    raw = open(os.path.join(sys.argv[2], sid + '.html'), encoding='utf-8', errors='replace').read()
    text = visible(raw)
    title = re.sub(r'\s+', ' ', html.unescape((re.search(r'(?is)<title[^>]*>(.*?)</title>', raw) or [None, ''])[1])).strip()
    links = sorted(set(html.unescape(m.group(0)) for m in re.finditer(LINKS, raw)))
    counts = [len(re.findall(p, text)) for p in PATTERNS.values()]
    w.writerow([sid, s['owner'], s['url'], 'curl', title, len(text)] + counts + [' '.join(links)])
    ctx.write(f'===== {sid} {s["owner"]} | {s["url"]} (curl)\n')
    for name, p in [('NITA', PATTERNS['nita_full'] + '|' + PATTERNS['nita_wrong_name'] + '|' + PATTERNS['nita_acronym']),
                    ('RTA', PATTERNS['rta_full'] + '|' + PATTERNS['rta_acronym'])]:
        for i, m in enumerate(re.finditer(p, text)):
            if i >= 6: break
            ctx.write(f'[{name}] ...{text[max(0, m.start() - 140):m.end() + 140]}...\n')
    ctx.write('\n')
