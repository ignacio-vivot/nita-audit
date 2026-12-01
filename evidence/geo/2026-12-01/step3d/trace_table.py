#!/usr/bin/env python3
"""GEO Step 3 part D: where the scored answers take their information from, by prompt and by answer.

Usage: python3 -I trace_table.py
Reads, relative to this folder: the answer records of Step 2 part C (as scoring_table.py does), the
prompt set, ../step2c-scoring/manual-review.tsv, ../step3c/answer-sources.csv, and cause-review.tsv
(the reviewer's cause for each answer traced in this part). Writes:
  prompt-citations.csv  one row per prompt: answers, answers citing an official website, and the
                        non-official hosts cited most often
  answer-trace.csv      one row per scored answer (157): scores, cited source classes and hosts,
                        and the traced cause where one was assigned
Source classes match the earlier citation tables (citation_table.py, repeat_table.py).
Uses only the Python standard library.
"""
import csv, json, os
from collections import Counter, defaultdict
from urllib.parse import urlparse

here = os.path.dirname(os.path.abspath(__file__))
root = os.path.join(here, '..', '..')
ld = lambda fn: [json.loads(l) for l in open(os.path.join(root, fn), encoding='utf-8')]
PL = {'CG': 'ChatGPT', 'PX': 'Perplexity', 'GE': 'Gemini', 'AM': 'Google AI Mode'}

cited = {}
for r in ld('2026-11-30/step2c/chatgpt-2026-11-30.jsonl'):
    cited[('ChatGPT', 1, r['prompt_id'])] = [s['clean_url'] for s in r['sources']] or r['inline_cited_urls']
for r in ld('2026-11-30/step2c/perplexity-2026-11-30.jsonl'):
    cited[('Perplexity', 1 if r['run'].startswith('capture') else 0, r['prompt_id'])] = r['source_urls']
for r in ld('2026-12-01/step2c/gemini-2026-12-01.jsonl'): cited[('Gemini', 1, r['prompt_id'])] = r['cited_urls']
for r in ld('2026-12-01/step2c/aimode-2026-12-01.jsonl'): cited[('Google AI Mode', 1, r['prompt_id'])] = r['cited_urls']
for fn, p in [('chatgpt', 'ChatGPT'), ('gemini', 'Gemini'), ('aimode', 'Google AI Mode')]:
    for r in ld(f'2026-12-01/step2c-repeat/{fn}-run2.jsonl'): cited[(p, 2, r['prompt_id'])] = r['cited_urls']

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
OFFICIAL = {'NITA website', 'NITA service on another host', 'My Transit Benefit'}
host = lambda u: urlparse(u).netloc.lower().removeprefix('www.')

prompts = {r['prompt_id']: r for r in csv.DictReader(open(os.path.join(root, '2026-11-26/prompt-set.csv'), encoding='utf-8'))}
src = {(r['platform'], r['run'], r['prompt_id']): r for r in csv.DictReader(open(os.path.join(here, '../step3c/answer-sources.csv'), encoding='utf-8'))}
causes = {}
cp = os.path.join(here, 'cause-review.tsv')
if os.path.exists(cp):
    for r in csv.DictReader(open(cp, encoding='utf-8'), delimiter='\t'):
        causes[(r['code'], r['pid'])] = r

rows = []
for m in csv.DictReader(open(os.path.join(here, '../step2c-scoring/manual-review.tsv'), encoding='utf-8'), delimiter='\t'):
    pl, run = PL[m['code'][:2]], int(m['code'][2])
    urls = list(dict.fromkeys(u.split('#')[0] for u in cited[(pl, run, m['pid'])]))
    cl = Counter(site_class(host(u)) for u in urls)
    s = src[(pl, str(run), m['pid'])]
    c = causes.get((m['code'], m['pid']), {})
    rows.append({
        'code': m['code'], 'platform': pl, 'run': run, 'prompt_id': m['pid'], 'website': prompts[m['pid']]['website'],
        'prompt': prompts[m['pid']]['prompt'], 'accuracy': m['accuracy'],
        'rta_presented_as_current': m['rta_as_current'], 'outdated_name_or_address_in_text': m['outdated_reference'],
        'other_organization': m['other_org'], 'sources': len(urls),
        'official_sources': sum(cl[k] for k in OFFICIAL), 'official_cited': 'yes' if any(cl[k] for k in OFFICIAL) else 'no',
        'source_classes': '; '.join(f'{k} {v}' for k, v in cl.most_common()),
        'non_official_hosts': ' '.join(dict.fromkeys(host(u) for u in urls if site_class(host(u)) not in OFFICIAL)),
        'cites_rta_only_official_source': 'yes' if 'yes' in (s['cites_rta_branded_doc'], s['cites_rta_era_post']) else 'no',
        'cause': c.get('cause', ''), 'cause_source': c.get('source', ''), 'cause_note': c.get('note', ''),
    })

with open(os.path.join(here, 'answer-trace.csv'), 'w', newline='', encoding='utf-8') as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0])); w.writeheader(); w.writerows(rows)

by = defaultdict(list)
for r in rows: by[r['prompt_id']].append(r)
with open(os.path.join(here, 'prompt-citations.csv'), 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f)
    w.writerow(['prompt_id', 'website', 'prompt', 'answers', 'answers_citing_official', 'answers_correct', 'top_non_official_hosts'])
    for pid in sorted(by, key=lambda p: (prompts[p]['website'] != 'nita.illinois.gov', p)):
        rs = by[pid]
        hc = Counter(h for r in rs for h in r['non_official_hosts'].split())
        w.writerow([pid, prompts[pid]['website'], prompts[pid]['prompt'], len(rs), sum(r['official_cited'] == 'yes' for r in rs),
                    sum(r['accuracy'] == 'correct' for r in rs), ' '.join(f'{h} ({n})' for h, n in hc.most_common(5))])
print(len(rows), 'answers;', len(by), 'prompts;', sum(1 for r in rows if r['cause']), 'causes assigned')
