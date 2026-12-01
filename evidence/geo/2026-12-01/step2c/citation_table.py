#!/usr/bin/env python3
"""GEO Step 2 part C, second pass: normalize the Gemini and Google AI Mode answers
and build their citation table.

Usage: python3 -I citation_table.py gemini-raw-export.json aimode-raw-export.json aimode-goto-resolved.tsv .
Gemini citations come from the URLs encoded in each citation chip. AI Mode links point to
google.com/goto redirects, resolved with curl in aimode-goto-resolved.tsv. Text fragments
(#:~:text=) are removed from URLs. Writes gemini-2026-12-01.jsonl, aimode-2026-12-01.jsonl,
citations.csv, and citation-summary.csv; the source classes match the first pass
(evidence/geo/2026-11-30/step2c/citation_table.py).
"""
import csv, json, sys
from urllib.parse import urlparse

def site_class(host):
    h = host.lower().removeprefix('www.')
    if h == 'nita.illinois.gov': return 'NITA website'
    if h.endswith('.nita.illinois.gov'): return 'NITA service on another host'
    if h == 'mytransitbenefit.com' or h.endswith('.mytransitbenefit.com'): return 'My Transit Benefit'
    if h.endswith('rtachicago.org') or h.endswith('rtachicago.com') or h.endswith('rtams.org'): return 'Former RTA domain'
    if h in ('transitchicago.com', 'metra.com', 'metrarail.com', 'pacebus.com', 'ventrachicago.com') or h.endswith('.metra.com') or h.endswith('.transitchicago.com'): return 'Service board or Ventra'
    if h.endswith('illinois.gov') or h.endswith('ilga.gov') or (h.endswith('prezly.com') and 'pritzker' in h): return 'State of Illinois'
    if h.endswith('chicago.gov') or h.endswith('cookcountyil.gov') or h.endswith('.il.us') or (h.endswith('.gov') and 'illinois' not in h): return 'Other government'
    if 'wikipedia.org' in h: return 'Wikipedia'
    return 'Other'

strip = lambda u: u.split('#:~:')[0]
gem = json.load(open(sys.argv[1], encoding='utf-8'))
aim = json.load(open(sys.argv[2], encoding='utf-8'))
res = {r['goto_url']: r['resolved_url'] for r in csv.DictReader(open(sys.argv[3], encoding='utf-8'), delimiter='\t')}
out = sys.argv[4]

with open(f'{out}/gemini-2026-12-01.jsonl', 'w', encoding='utf-8') as f:
    for r in gem:
        urls = list(dict.fromkeys(strip(u) for c in r['citations'] for u in c['urls']))
        rec = {'prompt_id': r['prompt_id'], 'platform': 'Gemini', 'mode': r['mode'], 'captured_utc': r['captured_utc'][:19] + 'Z',
               'session_url': r['session_url'], 'prompt': r['prompt'], 'answer': r['answer'],
               'citation_chips': [{'label': c['label'], 'urls': [strip(u) for u in c['urls']]} for c in r['citations']],
               'cited_urls': urls, 'links_in_answer': r['links_in_answer']}
        f.write(json.dumps(rec, ensure_ascii=False, separators=(',', ':')) + '\n')
with open(f'{out}/aimode-2026-12-01.jsonl', 'w', encoding='utf-8') as f:
    for r in aim:
        inl = [{'label': l['label'], 'url': strip(res.get(l['goto'], ''))} for l in r['inline_links']]
        pan = [{'label': l['label'], 'url': strip(res.get(l['goto'], ''))} for l in r['source_links']]
        urls = list(dict.fromkeys([x['url'] for x in inl + pan if x['url']]))
        rec = {'prompt_id': r['prompt_id'], 'platform': 'Google AI Mode', 'mode': r['mode'], 'captured_utc': r['captured_utc'][:19] + 'Z',
               'page_url': r['page_url'], 'prompt': r['prompt'], 'answer': r['answer'], 'inline_links': inl, 'source_panel_links': pan,
               'cited_urls': urls, 'inline_urls': list(dict.fromkeys(x['url'] for x in inl if x['url'])), 'ads_on_page': r['ads']}
        f.write(json.dumps(rec, ensure_ascii=False, separators=(',', ':')) + '\n')

rows = []
for p, fn, inl_key in [('Gemini', 'gemini-2026-12-01.jsonl', None), ('Google AI Mode', 'aimode-2026-12-01.jsonl', 'inline_urls')]:
    for r in [json.loads(l) for l in open(f'{out}/{fn}', encoding='utf-8')]:
        inl = set(r[inl_key]) if inl_key else set(r['cited_urls'])
        for u in r['cited_urls']:
            h = urlparse(u).netloc
            rows.append([p, r['prompt_id'], u, h, site_class(h), 'yes' if u in inl else 'no'])
w = csv.writer(open(f'{out}/citations.csv', 'w', newline='', encoding='utf-8'))
w.writerow(['platform', 'prompt_id', 'url', 'host', 'source_class', 'cited_in_answer_text'])
w.writerows(rows)
from collections import defaultdict
g = defaultdict(list)
for row in rows: g[(row[0], row[1])].append(row)
w = csv.writer(open(f'{out}/citation-summary.csv', 'w', newline='', encoding='utf-8'))
w.writerow(['platform', 'prompt_id', 'sources', 'nita_website', 'nita_other_host', 'my_transit_benefit', 'former_rta_domain', 'service_board_or_ventra', 'state_of_illinois', 'wikipedia', 'other'])
for p, fn in [('Gemini', 'gemini-2026-12-01.jsonl'), ('Google AI Mode', 'aimode-2026-12-01.jsonl')]:
    for r in [json.loads(l) for l in open(f'{out}/{fn}', encoding='utf-8')]:
        rs = g.get((p, r['prompt_id']), [])
        c = lambda k: sum(1 for x in rs if x[4] == k)
        w.writerow([p, r['prompt_id'], len(rs), c('NITA website'), c('NITA service on another host'), c('My Transit Benefit'), c('Former RTA domain'),
                    c('Service board or Ventra'), c('State of Illinois'), c('Wikipedia'), c('Other') + c('Other government')])
print(len(rows), 'citation rows')
