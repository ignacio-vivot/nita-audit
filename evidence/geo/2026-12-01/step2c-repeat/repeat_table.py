#!/usr/bin/env python3
"""GEO Step 2 part C, third pass: normalize the second run of the 11 marked prompts and compare
it with the first run.

Usage: python3 -I repeat_table.py .
Reads, in the folder given:
  chatgpt-raw-export.json, gemini-raw-export.json, aimode-raw-export.json, aimode-goto-resolved.tsv
and the first-run records:
  ../../2026-11-30/step2c/chatgpt-2026-11-30.jsonl
  ../step2c/gemini-2026-12-01.jsonl, ../step2c/aimode-2026-12-01.jsonl
Writes:
  chatgpt-run2.jsonl, gemini-run2.jsonl, aimode-run2.jsonl  normalized second-run records
  citations.csv          one row per second-run answer and cited URL
  run-comparison.csv     one row per platform and prompt: sources, official URLs and former RTA
                         URLs in each run, and the URLs and hosts the two runs share
Source classes match the first and second passes (citation_table.py in those folders).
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
ld = lambda fn: [json.loads(l) for l in open(fn, encoding='utf-8')]
dump = lambda fn, recs: open(fn, 'w', encoding='utf-8').write(''.join(json.dumps(r, ensure_ascii=False, separators=(',', ':')) + '\n' for r in recs))

# Second run: normalize.
chat = json.load(open(f'{out}/chatgpt-raw-export.json', encoding='utf-8'))
gem = json.load(open(f'{out}/gemini-raw-export.json', encoding='utf-8'))
aim = json.load(open(f'{out}/aimode-raw-export.json', encoding='utf-8'))
res = {r['goto_url']: r['resolved_url'] for r in csv.DictReader(open(f'{out}/aimode-goto-resolved.tsv', encoding='utf-8'), delimiter='\t')}

c2 = []
for r in chat:
    srcs = list(dict.fromkeys(clean(s['url']) for s in r.get('sources') or []))
    inl = [clean(u) for u in r['inline_cited_urls']]
    c2.append({'prompt_id': r['prompt_id'], 'platform': 'ChatGPT', 'run': 2, 'mode': r['mode'], 'captured_utc': r['captured_utc'][:19] + 'Z',
               'session_url': r['session_url'], 'prompt': r['prompt'], 'answer': r['answer'], 'inline_cited_urls': inl,
               'sources_panel': 'opened' if r.get('sources_panel_opened') else r.get('sources_panel', 'not opened'),
               'sources': [{'clean_url': clean(s['url']), 'text': s['text']} for s in r.get('sources') or []],
               'cited_urls': srcs or list(dict.fromkeys(inl))})
g2 = []
for r in gem:
    g2.append({'prompt_id': r['prompt_id'], 'platform': 'Gemini', 'run': 2, 'mode': r['mode'], 'captured_utc': r['captured_utc'][:19] + 'Z',
               'session_url': r['session_url'], 'prompt': r['prompt'], 'answer': r['answer'],
               'citation_chips': [{'label': c['label'], 'urls': [clean(u) for u in c['urls']]} for c in r['citations']],
               'cited_urls': list(dict.fromkeys(clean(u) for c in r['citations'] for u in c['urls'])), 'links_in_answer': r['links_in_answer']})
a2 = []
for r in aim:
    inl = [{'label': l['label'], 'url': clean(res.get(l['goto'], ''))} for l in r['inline_links']]
    pan = [{'label': l['label'], 'url': clean(res.get(l['goto'], ''))} for l in r['source_links']]
    a2.append({'prompt_id': r['prompt_id'], 'platform': 'Google AI Mode', 'run': 2, 'mode': r['mode'], 'captured_utc': r['captured_utc'][:19] + 'Z',
               'page_url': r['page_url'], 'prompt': r['prompt'], 'answer': r['answer'], 'inline_links': inl, 'source_panel_links': pan,
               'cited_urls': list(dict.fromkeys(x['url'] for x in inl + pan if x['url'])), 'ads_on_page': r['ads']})
dump(f'{out}/chatgpt-run2.jsonl', c2); dump(f'{out}/gemini-run2.jsonl', g2); dump(f'{out}/aimode-run2.jsonl', a2)

rows = []
for recs in (c2, g2, a2):
    for r in recs:
        for u in r['cited_urls']:
            h = urlparse(u).netloc
            rows.append([r['platform'], r['prompt_id'], 2, u, h, site_class(h)])
w = csv.writer(open(f'{out}/citations.csv', 'w', newline='', encoding='utf-8'))
w.writerow(['platform', 'prompt_id', 'run', 'url', 'host', 'source_class'])
w.writerows(rows)

# First run: the same cited-URL rule as each earlier citation table.
def first_chatgpt(r):
    srcs = [s['clean_url'] for s in r['sources']]
    return srcs or list(dict.fromkeys(r['inline_cited_urls']))
first = {}
for r in ld(f'{out}/../../2026-11-30/step2c/chatgpt-2026-11-30.jsonl'): first[('ChatGPT', r['prompt_id'])] = first_chatgpt(r)
for r in ld(f'{out}/../step2c/gemini-2026-12-01.jsonl'): first[('Gemini', r['prompt_id'])] = r['cited_urls']
for r in ld(f'{out}/../step2c/aimode-2026-12-01.jsonl'): first[('Google AI Mode', r['prompt_id'])] = r['cited_urls']

def stats(urls):
    cl = [site_class(urlparse(u).netloc) for u in urls]
    return len(urls), cl.count('NITA website'), cl.count('My Transit Benefit'), cl.count('Former RTA domain')
host = lambda u: urlparse(u).netloc.lower().removeprefix('www.')
w = csv.writer(open(f'{out}/run-comparison.csv', 'w', newline='', encoding='utf-8'))
w.writerow(['platform', 'prompt_id', 'run1_sources', 'run2_sources', 'run1_nita_website', 'run2_nita_website',
            'run1_my_transit_benefit', 'run2_my_transit_benefit', 'run1_former_rta', 'run2_former_rta',
            'official_cited_run1', 'official_cited_run2', 'shared_urls', 'shared_hosts', 'run1_answer_chars', 'run2_answer_chars'])
ans1 = {}
for r in ld(f'{out}/../../2026-11-30/step2c/chatgpt-2026-11-30.jsonl'): ans1[('ChatGPT', r['prompt_id'])] = len(r['answer'])
for r in ld(f'{out}/../step2c/gemini-2026-12-01.jsonl'): ans1[('Gemini', r['prompt_id'])] = len(r['answer'])
for r in ld(f'{out}/../step2c/aimode-2026-12-01.jsonl'): ans1[('Google AI Mode', r['prompt_id'])] = len(r['answer'])
for recs in (c2, g2, a2):
    for r in recs:
        k = (r['platform'], r['prompt_id'])
        u1, u2 = first[k], r['cited_urls']
        s1, s2 = stats(u1), stats(u2)
        w.writerow([*k, s1[0], s2[0], s1[1], s2[1], s1[2], s2[2], s1[3], s2[3],
                    'yes' if s1[1] + s1[2] else 'no', 'yes' if s2[1] + s2[2] else 'no',
                    len(set(u1) & set(u2)), len({host(u) for u in u1} & {host(u) for u in u2}), ans1[k], len(r['answer'])])
print(len(rows), 'citation rows; 33 comparisons')
