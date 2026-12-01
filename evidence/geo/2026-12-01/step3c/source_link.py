#!/usr/bin/env python3
"""GEO Step 3 part C: link the scored answers to the RTA-branded documents and RTA-era posts they cite.

Usage:
  python3 -I source_link.py list                 print every cited PDF on the official or former RTA
                                                 domains, and whether doc-check.csv covers it
  python3 -I source_link.py table OUT_CSV        write one row per scored answer (157), then print
                                                 the cross-tabulations used in README.md
Reads, relative to this folder: the answer records of Step 2 part C (as scoring_table.py does),
../step2c-scoring/manual-review.tsv, doc-check.csv, and post-context.csv.

Classes of cited official sources:
  rta_branded_doc   a PDF on nita.illinois.gov or mytransitbenefit.com (or its former rtachicago.org
                    address) whose text names the RTA and never names NITA (doc-check.csv)
  rta_era_post      a blog post or press release on nita.illinois.gov dated before 2026-09-01 whose
                    body never names NITA (post-context.csv); posts about the transition are excluded
Uses only the Python standard library.
"""
import csv, json, os, re, sys
from datetime import datetime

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

def norm(u):
    u = u.split('#')[0]
    return re.sub(r'^https?://(?:www\.)?rtachicago\.org/', 'https://nita.illinois.gov/', u)

PDF = re.compile(r'^https?://(?:www\.)?(?:nita\.illinois\.gov|mytransitbenefit\.com|rtachicago\.org)/.*\.pdf$', re.I)

if sys.argv[1] == 'list':
    have = {r['url'] for r in csv.DictReader(open(os.path.join(here, 'doc-urls.tsv'), encoding='utf-8'), delimiter='\t')}
    seen = sorted({norm(u) for urls in cited.values() for u in urls if PDF.match(u.split('#')[0])})
    for u in seen:
        print('checked' if u in have else 'MISSING', u)
    sys.exit()

docs = {r['url']: r for r in csv.DictReader(open(os.path.join(here, 'doc-check.csv'), encoding='utf-8'))}
posts = {r['url']: r for r in csv.DictReader(open(os.path.join(here, 'post-context.csv'), encoding='utf-8'))}
rta_doc = lambda u: u in docs and docs[u]['status'] == '200' and int(docs[u]['rta_mentions'] or 0) > 0 and int(docs[u]['nita_mentions'] or 0) == 0
cut = datetime(2026, 9, 1)
rta_post = lambda u: u in posts and datetime.strptime(posts[u]['date_shown'], '%B %d, %Y') < cut and posts[u]['body_nita_mentions'] == '0'

rows = []
for m in csv.DictReader(open(os.path.join(here, '..', 'step2c-scoring', 'manual-review.tsv'), encoding='utf-8'), delimiter='\t'):
    pl, run = PL[m['code'][:2]], int(m['code'][2])
    urls = list(dict.fromkeys(norm(u) for u in cited[(pl, run, m['pid'])]))
    d = [u for u in urls if rta_doc(u)]
    p = [u for u in urls if rta_post(u)]
    rows.append({'platform': pl, 'run': run, 'prompt_id': m['pid'], 'accuracy': m['accuracy'],
                 'rta_presented_as_current': m['rta_as_current'], 'outdated_name_or_address_in_text': m['outdated_reference'],
                 'cites_rta_branded_doc': 'yes' if d else 'no', 'cites_rta_era_post': 'yes' if p else 'no',
                 'rta_branded_docs': ' '.join(d), 'rta_era_posts': ' '.join(p)})

with open(sys.argv[2], 'w', newline='', encoding='utf-8') as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0])); w.writeheader(); w.writerows(rows)

def count(flag, cond):
    sel = [r for r in rows if r[flag] == 'yes']
    return len(sel), sum(1 for r in sel if cond(r))
either = lambda r: r['cites_rta_branded_doc'] == 'yes' or r['cites_rta_era_post'] == 'yes'
print(len(rows), 'answers')
print('cite an RTA-branded document:', sum(r['cites_rta_branded_doc'] == 'yes' for r in rows))
print('cite an RTA-era post:', sum(r['cites_rta_era_post'] == 'yes' for r in rows))
print('cite either:', sum(either(r) for r in rows))
for flag in ('rta_presented_as_current', 'outdated_name_or_address_in_text'):
    n, k = count(flag, either)
    print(f'{flag}: {n} answers, {k} cite an RTA-branded document or RTA-era post')
    for pl in PL.values():
        sel = [r for r in rows if r[flag] == 'yes' and r['platform'] == pl]
        print(f'   {pl}: {len(sel)}, of which {sum(either(r) for r in sel)}')
cit = [r for r in rows if either(r)]
print('answers citing either, by flag:', len(cit), 'rta_as_current', sum(r['rta_presented_as_current'] == 'yes' for r in cit),
      'outdated', sum(r['outdated_name_or_address_in_text'] == 'yes' for r in cit))
from collections import Counter
c = Counter(u for r in rows for u in (r['rta_branded_docs'] + ' ' + r['rta_era_posts']).split())
for u, n in c.most_common():
    print(n, u)
