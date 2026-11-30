#!/usr/bin/env python3
"""GEO Step 2 part C: normalize the captured answers and build the citation table.

Usage: python3 -I citation_table.py chatgpt-raw.json perplexity.jsonl out-dir
Writes <out-dir>/chatgpt-2026-11-30.jsonl (one record per prompt, sources de-duplicated,
utm_source parameters removed in clean_url), <out-dir>/citations.csv (one row per answer and
cited URL), and <out-dir>/citation-summary.csv (one row per platform and prompt).
"""
import csv, json, re, sys
from urllib.parse import urlparse, parse_qsl, urlencode, urlunparse

def clean(u):
    p = urlparse(u)
    q = [(k, v) for k, v in parse_qsl(p.query, keep_blank_values=True) if k != 'utm_source']
    return urlunparse(p._replace(query=urlencode(q)))

def site_class(host):
    h = host.lower().removeprefix('www.')
    if h == 'nita.illinois.gov': return 'NITA website'
    if h.endswith('.nita.illinois.gov'): return 'NITA service on another host'
    if h in ('mytransitbenefit.com', 'employer.mytransitbenefit.com') or h.endswith('.mytransitbenefit.com'): return 'My Transit Benefit'
    if h.endswith('rtachicago.org') or h.endswith('rtachicago.com') or h.endswith('rtams.org'): return 'Former RTA domain'
    if h in ('transitchicago.com', 'metra.com', 'metrarail.com', 'pacebus.com', 'ventrachicago.com') or h.endswith('.metra.com'): return 'Service board or Ventra'
    if h.endswith('illinois.gov') or h.endswith('ilga.gov') or h.endswith('prezly.com') and 'pritzker' in h: return 'State of Illinois'
    if h.endswith('chicago.gov') or h.endswith('cookcountyil.gov') or h.endswith('.il.us') or h.endswith('.gov') and 'illinois' not in h: return 'Other government'
    if 'wikipedia.org' in h: return 'Wikipedia'
    return 'Other'

chat = json.load(open(sys.argv[1], encoding='utf-8'))
perp = [json.loads(l) for l in open(sys.argv[2], encoding='utf-8')]
out = sys.argv[3]

with open(f'{out}/chatgpt-2026-11-30.jsonl', 'w', encoding='utf-8') as f:
    for r in chat:
        seen, srcs = set(), []
        for s in r['sources']:
            cu = clean(s['url'])
            if cu in seen: continue
            seen.add(cu); srcs.append({'url': s['url'], 'clean_url': cu, 'text': s['text']})
        rec = {'prompt_id': r['prompt_id'], 'platform': r['platform'], 'mode': r['mode'],
               'captured_utc': r['captured_utc'][:19] + 'Z', 'session_url': r['session_url'], 'prompt': r['prompt'],
               'answer': r['answer'], 'inline_cited_urls': [clean(u) for u in r['inline_cited_urls']],
               'citation_chips': r.get('chips', []),
               'sources_panel': {'P-NITA-01': 'opened (by hand before the capture ran)', 'P-NITA-02': 'opened (by hand after the capture ran)'}.get(
                   r['prompt_id'], 'opened' if r.get('sources_panel_opened') else r.get('sources_panel', 'not opened')),
               'sources': srcs}
        f.write(json.dumps(rec, ensure_ascii=False, separators=(',', ':')) + '\n')

rows, summ = [], []
for r in [json.loads(l) for l in open(f'{out}/chatgpt-2026-11-30.jsonl', encoding='utf-8')]:
    inline = set(r['inline_cited_urls'])
    urls = [s['clean_url'] for s in r['sources']] or list(inline)
    for u in urls:
        rows.append(['ChatGPT', r['prompt_id'], 'capture', u, urlparse(u).netloc, site_class(urlparse(u).netloc), 'yes' if u in inline else 'no'])
for r in perp:
    inline = set(r['inline_cited_urls'])
    for u in r['source_urls']:
        rows.append(['Perplexity', r['prompt_id'], r['run'].split(' ')[0], u, urlparse(u).netloc, site_class(urlparse(u).netloc), 'yes' if u in inline else 'not exposed'])
w = csv.writer(open(f'{out}/citations.csv', 'w', newline='', encoding='utf-8'))
w.writerow(['platform', 'prompt_id', 'run', 'url', 'host', 'source_class', 'linked_in_answer_text'])
w.writerows(rows)

from collections import defaultdict
g = defaultdict(list)
for row in rows: g[(row[0], row[1], row[2])].append(row)
w = csv.writer(open(f'{out}/citation-summary.csv', 'w', newline='', encoding='utf-8'))
w.writerow(['platform', 'prompt_id', 'run', 'sources', 'nita_website', 'nita_other_host', 'my_transit_benefit', 'former_rta_domain', 'service_board_or_ventra', 'state_of_illinois', 'wikipedia', 'other'])
for (pl, pid, run), rs in g.items():
    c = lambda k: sum(1 for x in rs if x[5] == k)
    w.writerow([pl, pid, run, len(rs), c('NITA website'), c('NITA service on another host'), c('My Transit Benefit'), c('Former RTA domain'),
                c('Service board or Ventra'), c('State of Illinois'), c('Wikipedia'), c('Other') + c('Other government')])
print(len(rows), 'citation rows;', len(g), 'answers with sources')
