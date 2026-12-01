#!/usr/bin/env python3
"""GEO Step 3 part C: how cited NITA blog posts and press releases show their date, author, and
historical status.

Usage: python3 -I post_context_check.py OUT_CSV HTML_DIR
Reads the citation tables of Step 2 part C (all three passes) and selects every cited URL on
nita.illinois.gov under /blog/ or /about-rta/press-releases/. For each page it fetches the HTML
with curl (saved in HTML_DIR) and records:
  - the H1 and the date shown under it;
  - whether the page carries the blog index note on posts written by the RTA;
  - datePublished, dateModified, and the author @id in the JSON-LD;
  - RTA and NITA mentions in the article body;
  - whether a Press Contact section names the RTA;
  - body links to former RTA addresses and to current NITA or My Transit Benefit addresses;
  - how many scored answers cite the page, and on which platforms.
Uses only the Python standard library and curl.
"""
import csv, html, os, re, subprocess, sys
from collections import defaultdict

out, hdir = sys.argv[1:3]
os.makedirs(hdir, exist_ok=True)
base = os.path.dirname(os.path.abspath(__file__))
tables = ['../../2026-11-30/step2c/citations.csv', '../step2c/citations.csv', '../step2c-repeat/citations.csv']

cites = defaultdict(set)
for t in tables:
    for r in csv.DictReader(open(os.path.join(base, t), encoding='utf-8')):
        u = r['url'].split('#')[0]
        if re.match(r'https://nita\.illinois\.gov/(blog/\d{4}/|about-rta/press-releases/)', u):
            run = r.get('run', '')
            run = '2' if run == '2' else '1'
            cites[u].add((r['platform'], r['prompt_id'], run))

NOTE = re.compile(r'written by the RTA|maintained here for historical purposes', re.I)
OLD = re.compile(r'https?://(?:[a-z]+\.)?rtachicago\.(?:org|com)[^"\s]*', re.I)
CUR = re.compile(r'https?://(?:(?:www\.)?nita\.illinois\.gov/(?:riders|rider-resources)[^"\s]*|fares\.nita\.illinois\.gov[^"\s]*|(?:www\.)?mytransitbenefit\.com[^"\s]*|(?:www\.)?getaccess\.org[^"\s]*)', re.I)
text = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()

rows = []
for i, u in enumerate(sorted(cites)):
    fn = os.path.join(hdir, f'page-{i:02d}.html')
    code = subprocess.run(['curl', '-sL', '-o', fn, '-w', '%{http_code}', u], capture_output=True, text=True).stdout
    s = open(fn, encoding='utf-8', errors='replace').read()
    h1 = re.search(r'(?s)<h1[^>]*>(.*?)</h1>', s)
    h1_html = h1.group(1) if h1 else ''
    shown = re.search(r'(January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4}', text(h1_html))
    start = s.find('flex-initial lg:w-3/4')
    ends = [e for e in (s.find('flex-none lg:w-1/4', start), s.find('<h2>Press Contact</h2>', start), s.find('<footer', start)) if e > start]
    end = min(ends) if ends else -1
    body = s[start:end] if start > 0 and end > start else ''
    pc = s.find('<h2>Press Contact</h2>', start)
    contact = text(s[pc:s.find('</div>', pc)]) if pc > 0 else ''
    bt = text(body)
    hrefs = re.findall(r'href="([^"]+)"', body)
    pub = re.search(r'"datePublished":"([^"]+)"', s)
    mod = re.search(r'"dateModified":"([^"]+)"', s)
    auth = re.search(r'"author":\{"@id":"([^"]+)"', s)
    c = sorted(cites[u])
    rows.append({
        'url': u, 'status': code, 'h1': text(re.sub(r'(?s)<p.*?</p>', '', h1_html)), 'date_shown': shown.group(0) if shown else '',
        'historical_note_on_page': 'yes' if NOTE.search(text(s)) else 'no',
        'ld_date_published': pub.group(1) if pub else '', 'ld_date_modified': mod.group(1) if mod else '',
        'ld_author_id': auth.group(1) if auth else '',
        'body_found': 'yes' if body else 'no',
        'body_rta_mentions': len(re.findall(r'\bRTA\b|Regional Transportation Authority', bt)),
        'body_nita_mentions': len(re.findall(r'\bNITA\b|Northern Illinois Transit Authority', bt)),
        'press_contact_names_rta': ('yes' if re.search(r'\bRTA\b', contact) else 'no') if contact else '',
        'body_links_former_rta': ' '.join(sorted(set(h for h in hrefs if OLD.match(h)))),
        'body_links_current': ' '.join(sorted(set(h for h in hrefs if CUR.match(h)))),
        'answers_citing': len(c),
        'citing': '; '.join(f'{p} {pid} run {r}' for p, pid, r in c),
    })

with open(out, 'w', newline='', encoding='utf-8') as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0])); w.writeheader(); w.writerows(rows)
print(len(rows), 'pages')
