#!/usr/bin/env python3
"""GEO Step 2 part C, fourth pass: accuracy and citation scores for every captured answer.

Usage: python3 -I scoring_table.py .
Reads manual-review.tsv (the reviewer's scores, one row per answer) and the answer records of the
three earlier passes, and writes:
  answer-scores.csv    one row per answer: prompt, platform, run, the manual scores, and the
                       citation columns computed from the cited URLs
  scoring-summary.csv  counts per platform and website
Codes in manual-review.tsv: CG = ChatGPT, PX = Perplexity, GE = Gemini, AM = Google AI Mode;
the digit is the run (0 = the Perplexity run read by hand before the capture script existed).
"""
import csv, json, sys
from collections import Counter, defaultdict
from urllib.parse import urlparse

out = sys.argv[1]
root = f'{out}/../..'
ld = lambda fn: [json.loads(l) for l in open(fn, encoding='utf-8')]
PL = {'CG': 'ChatGPT', 'PX': 'Perplexity', 'GE': 'Gemini', 'AM': 'Google AI Mode'}

cited = {}
for r in ld(f'{root}/2026-11-30/step2c/chatgpt-2026-11-30.jsonl'):
    cited[('ChatGPT', 1, r['prompt_id'])] = [s['clean_url'] for s in r['sources']] or r['inline_cited_urls']
for r in ld(f'{root}/2026-11-30/step2c/perplexity-2026-11-30.jsonl'):
    cited[('Perplexity', 1 if r['run'].startswith('capture') else 0, r['prompt_id'])] = r['source_urls']
for r in ld(f'{root}/2026-12-01/step2c/gemini-2026-12-01.jsonl'): cited[('Gemini', 1, r['prompt_id'])] = r['cited_urls']
for r in ld(f'{root}/2026-12-01/step2c/aimode-2026-12-01.jsonl'): cited[('Google AI Mode', 1, r['prompt_id'])] = r['cited_urls']
for fn, p in [('chatgpt', 'ChatGPT'), ('gemini', 'Gemini'), ('aimode', 'Google AI Mode')]:
    for r in ld(f'{root}/2026-12-01/step2c-repeat/{fn}-run2.jsonl'): cited[(p, 2, r['prompt_id'])] = r['cited_urls']

prompts = {r['prompt_id']: r for r in csv.DictReader(open(f'{root}/2026-11-26/prompt-set.csv', encoding='utf-8'))}
host = lambda u: urlparse(u).netloc.lower().removeprefix('www.')
is_official = lambda h: h == 'nita.illinois.gov' or h.endswith('.nita.illinois.gov') or h == 'mytransitbenefit.com' or h.endswith('.mytransitbenefit.com')
is_rta = lambda h: h.endswith('rtachicago.org') or h.endswith('rtachicago.com') or h.endswith('rtams.org')

rows = []
for m in csv.DictReader(open(f'{out}/manual-review.tsv', encoding='utf-8'), delimiter='\t'):
    pl, run = PL[m['code'][:2]], int(m['code'][2])
    urls = cited[(pl, run, m['pid'])]
    hs = [host(u) for u in urls]
    p = prompts[m['pid']]
    rows.append({'platform': pl, 'run': run, 'prompt_id': m['pid'], 'website': p['website'], 'language': p['language'],
                 'fact_ids': p['fact_ids'], 'accuracy': m['accuracy'],
                 'official_site_cited': 'yes' if any(is_official(h) for h in hs) else 'no',
                 'former_rta_url_cited': 'yes' if any(is_rta(h) for h in hs) else 'no',
                 'rta_presented_as_current': m['rta_as_current'], 'outdated_name_or_address_in_text': m['outdated_reference'],
                 'other_organization': m['other_org'], 'cited_urls': len(urls), 'note': m['note']})
order = {'ChatGPT': 0, 'Perplexity': 1, 'Gemini': 2, 'Google AI Mode': 3}
pid_key = lambda s: (s.split('-')[1] != 'NITA', int(s.split('-')[2]))
rows.sort(key=lambda r: (order[r['platform']], r['run'], pid_key(r['prompt_id'])))
with open(f'{out}/answer-scores.csv', 'w', newline='', encoding='utf-8') as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0])); w.writeheader(); w.writerows(rows)

ACC = ['correct', 'partly correct', 'conflicting source', 'incorrect', 'off-topic', 'unverified']
g = defaultdict(list)
for r in rows:
    g[(r['platform'], r['website'])].append(r)
    g[(r['platform'], 'both')].append(r)
    g[('All platforms', r['website'])].append(r)
    g[('All platforms', 'both')].append(r)
with open(f'{out}/scoring-summary.csv', 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f)
    w.writerow(['platform', 'website', 'answers'] + ACC + ['official_site_cited', 'former_rta_url_cited', 'rta_presented_as_current',
                'outdated_name_or_address_in_text', 'other_organization_described_or_mentioned'])
    for k in sorted(g, key=lambda k: (k[0] == 'All platforms', order.get(k[0], 9), k[1] == 'both', k[1])):
        rs = g[k]; c = Counter(r['accuracy'] for r in rs)
        y = lambda col: sum(1 for r in rs if r[col] == 'yes')
        w.writerow([*k, len(rs)] + [c[a] for a in ACC] + [y('official_site_cited'), y('former_rta_url_cited'), y('rta_presented_as_current'),
                   y('outdated_name_or_address_in_text'), sum(1 for r in rs if r['other_organization'] != 'no')])
print(len(rows), 'answers scored')
