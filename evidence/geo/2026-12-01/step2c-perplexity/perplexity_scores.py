#!/usr/bin/env python3
"""GEO Step 2 part C, fifth pass: score table for the 51 signed-in Perplexity answers.

Usage: python3 -I perplexity_scores.py .
Reads perplexity-review.tsv (the reviewer's scores), perplexity-signed-in.jsonl (cited URLs), the prompt set,
and the Step 3 part C tables ../step3c/doc-check.csv and ../step3c/post-context.csv. Writes:
  perplexity-scores.csv   one row per answer: scores, citation columns as in the fourth pass, and whether the
                          answer cites an RTA-only official document or RTA-only post (Step 3 part C definitions)
  perplexity-summary.csv  counts for the first run (40 answers), the second run (11), and all 51
Column meanings match ../step2c-scoring/README.md. These scores are kept apart from the 157 signed-out answers.
Uses only the Python standard library.
"""
import csv, json, re, sys
from collections import Counter
from datetime import datetime
from urllib.parse import urlparse

out = sys.argv[1]
host = lambda u: urlparse(u).netloc.lower().removeprefix('www.')
is_official = lambda h: h == 'nita.illinois.gov' or h.endswith('.nita.illinois.gov') or h == 'mytransitbenefit.com' or h.endswith('.mytransitbenefit.com')
is_rta = lambda h: h.endswith('rtachicago.org') or h.endswith('rtachicago.com') or h.endswith('rtams.org')
norm = lambda u: re.sub(r'^https?://(?:www\.)?rtachicago\.org/', 'https://nita.illinois.gov/', u.split('#')[0])

prompts = {r['prompt_id']: r for r in csv.DictReader(open(f'{out}/../../2026-11-26/prompt-set.csv', encoding='utf-8'))}
recs = {(r['run'], r['prompt_id']): r for r in map(json.loads, open(f'{out}/perplexity-signed-in.jsonl', encoding='utf-8'))}
docs = {r['url']: r for r in csv.DictReader(open(f'{out}/../step3c/doc-check.csv', encoding='utf-8'))}
posts = {r['url']: r for r in csv.DictReader(open(f'{out}/../step3c/post-context.csv', encoding='utf-8'))}
rta_doc = lambda u: u in docs and docs[u]['status'] == '200' and int(docs[u]['rta_mentions'] or 0) > 0 and int(docs[u]['nita_mentions'] or 0) == 0
rta_post = lambda u: u in posts and datetime.strptime(posts[u]['date_shown'], '%B %d, %Y') < datetime(2026, 9, 1) and posts[u]['body_nita_mentions'] == '0'

rows = []
for m in csv.DictReader(open(f'{out}/perplexity-review.tsv', encoding='utf-8'), delimiter='\t'):
    r = recs[(int(m['run']), m['pid'])]
    urls = r['cited_urls']; hs = [host(u) for u in urls]; nu = [norm(u) for u in urls]
    p = prompts[m['pid']]
    rows.append({'platform': 'Perplexity (signed in)', 'run': m['run'], 'prompt_id': m['pid'], 'website': p['website'], 'language': p['language'],
                 'fact_ids': p['fact_ids'], 'accuracy': m['accuracy'],
                 'official_site_cited': 'yes' if any(is_official(h) for h in hs) else 'no',
                 'former_rta_url_cited': 'yes' if any(is_rta(h) for h in hs) else 'no',
                 'rta_presented_as_current': m['rta_as_current'], 'outdated_name_or_address_in_text': m['outdated_reference'],
                 'other_organization': m['other_org'],
                 'cites_rta_only_official_document': 'yes' if any(rta_doc(u) for u in nu) else 'no',
                 'cites_rta_only_post': 'yes' if any(rta_post(u) for u in nu) else 'no',
                 'cited_urls': len(urls), 'note': m['note']})
with open(f'{out}/perplexity-scores.csv', 'w', newline='', encoding='utf-8') as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0])); w.writeheader(); w.writerows(rows)

def summ(sel):
    a = Counter(r['accuracy'] for r in sel)
    y = lambda k: sum(r[k] == 'yes' for r in sel)
    return [len(sel), a['correct'], a['partly correct'], a['conflicting source'], a['incorrect'], a['off-topic'], a['unverified'],
            y('official_site_cited'), y('former_rta_url_cited'), y('rta_presented_as_current'), y('outdated_name_or_address_in_text'),
            sum(r['other_organization'] != 'no' for r in sel), y('cites_rta_only_official_document')]
hdr = ['set', 'answers', 'correct', 'partly_correct', 'conflicting_source', 'incorrect', 'off_topic', 'unverified', 'official_site_cited',
       'former_rta_url_cited', 'rta_presented_as_current', 'outdated_name_or_address_in_text', 'other_organization', 'cites_rta_only_official_document']
with open(f'{out}/perplexity-summary.csv', 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f); w.writerow(hdr)
    for name, sel in [('run 1, NITA (29)', [r for r in rows if r['run'] == '1' and r['website'] == 'nita.illinois.gov']),
                      ('run 1, My Transit Benefit (11)', [r for r in rows if r['run'] == '1' and r['website'] != 'nita.illinois.gov']),
                      ('run 1, all (40)', [r for r in rows if r['run'] == '1']),
                      ('run 2 (11)', [r for r in rows if r['run'] == '2']),
                      ('all (51)', rows)]:
        w.writerow([name, *summ(sel)]); print(name, summ(sel))
