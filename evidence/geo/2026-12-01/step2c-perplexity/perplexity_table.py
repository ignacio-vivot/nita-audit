#!/usr/bin/env python3
"""GEO Step 2 part C, fifth pass: normalize the signed-in Perplexity records and classify their cited URLs.

Usage: python3 -I perplexity_table.py .
Reads perplexity-raw-export.json (51 records in capture order: the 40 prompts, then the second run of the 11
prompts marked repeat_for_variability = yes) and writes:
  perplexity-signed-in.jsonl  normalized records with run number and cited_urls (the Links tab, in order)
  citations.csv               one row per answer and cited URL, with the same source classes as the earlier passes
  run-comparison.csv          for the 11 marked prompts: sources, official and former RTA URLs in each run, shared URLs
Uses only the Python standard library.
"""
import csv, json, sys
from urllib.parse import urlparse, parse_qsl, urlencode, urlunparse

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

def clean(u):
    u = u.split('#:~:')[0]
    p = urlparse(u)
    q = [(k, v) for k, v in parse_qsl(p.query, keep_blank_values=True) if k != 'utm_source']
    return urlunparse(p._replace(query=urlencode(q)))

out = sys.argv[1]
raw = json.load(open(f'{out}/perplexity-raw-export.json', encoding='utf-8'))
assert len(raw) == 51
recs = []
for i, r in enumerate(raw):
    urls = list(dict.fromkeys(clean(s['url']) for s in r['sources']))
    recs.append({'prompt_id': r['prompt_id'], 'platform': 'Perplexity', 'run': 1 if i < 40 else 2, 'mode': r['mode'],
                 'captured_utc': r['captured_utc'][:19] + 'Z', 'session_url': r['session_url'], 'prompt': r['prompt'],
                 'status': r['status'], 'sources_label': r['sources_label'], 'pro_preview_notice': r['pro_preview_notice'],
                 'answer': r['answer'], 'inline_cited_urls': [clean(u) for u in r['inline_cited_urls']],
                 'sources': [{'clean_url': clean(s['url']), 'text': s['text']} for s in r['sources']], 'cited_urls': urls})
open(f'{out}/perplexity-signed-in.jsonl', 'w', encoding='utf-8').write(''.join(json.dumps(r, ensure_ascii=False, separators=(',', ':')) + '\n' for r in recs))

w = csv.writer(open(f'{out}/citations.csv', 'w', newline='', encoding='utf-8'))
w.writerow(['platform', 'prompt_id', 'run', 'url', 'host', 'source_class'])
n = 0
for r in recs:
    for u in r['cited_urls']:
        h = urlparse(u).netloc
        w.writerow(['Perplexity', r['prompt_id'], r['run'], u, h, site_class(h)]); n += 1

first = {r['prompt_id']: r for r in recs if r['run'] == 1}
def stats(urls):
    cl = [site_class(urlparse(u).netloc) for u in urls]
    return len(urls), cl.count('NITA website'), cl.count('My Transit Benefit'), cl.count('Former RTA domain')
w = csv.writer(open(f'{out}/run-comparison.csv', 'w', newline='', encoding='utf-8'))
w.writerow(['platform', 'prompt_id', 'run1_sources', 'run2_sources', 'run1_nita_website', 'run2_nita_website', 'run1_my_transit_benefit',
            'run2_my_transit_benefit', 'run1_former_rta', 'run2_former_rta', 'official_cited_run1', 'official_cited_run2', 'shared_urls', 'run1_answer_chars', 'run2_answer_chars'])
for r in recs:
    if r['run'] != 2: continue
    a = first[r['prompt_id']]
    s1, s2 = stats(a['cited_urls']), stats(r['cited_urls'])
    w.writerow(['Perplexity', r['prompt_id'], s1[0], s2[0], s1[1], s2[1], s1[2], s2[2], s1[3], s2[3],
                'yes' if s1[1] + s1[2] else 'no', 'yes' if s2[1] + s2[2] else 'no', len(set(a['cited_urls']) & set(r['cited_urls'])), len(a['answer']), len(r['answer'])])
print(len(recs), 'records;', n, 'citation rows')
