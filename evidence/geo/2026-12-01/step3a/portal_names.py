#!/usr/bin/env python3
"""GEO Step 3 part A: how the 157 scored answers name the NITA Fare Programs portal.

Usage: python3 -I portal_names.py ../.. portal-names.csv
Reads the answer records of Step 2 part C and writes one row per answer that names the online portal,
with the former RTA names or addresses and the NITA names it uses.
"""
import csv, json, re, sys
root, out = sys.argv[1], sys.argv[2]
ld = lambda fn: [json.loads(l) for l in open(f'{root}/{fn}', encoding='utf-8')]
recs = [('ChatGPT', 1, r) for r in ld('2026-11-30/step2c/chatgpt-2026-11-30.jsonl')]
recs += [('Perplexity', 1 if r['run'].startswith('capture') else 0, r) for r in ld('2026-11-30/step2c/perplexity-2026-11-30.jsonl')]
recs += [('Gemini', 1, r) for r in ld('2026-12-01/step2c/gemini-2026-12-01.jsonl')]
recs += [('Google AI Mode', 1, r) for r in ld('2026-12-01/step2c/aimode-2026-12-01.jsonl')]
for fn, p in [('chatgpt', 'ChatGPT'), ('gemini', 'Gemini'), ('aimode', 'Google AI Mode')]:
    recs += [(p, 2, r) for r in ld(f'2026-12-01/step2c-repeat/{fn}-run2.jsonl')]
OLD = re.compile(r'fares\.rtachicago\.org|RTA (?:Fare Programs?|Reduced Fare|renewal) (?:Online )?(?:Portal|portal|website)|portal (?:oficial )?de la RTA|portal RTA|RTA Fare Programs Online', re.I)
NEW = re.compile(r'fares\.nita\.illinois\.gov|NITA Fare Programs? (?:Portal|portal|Online)|NITA/RTA Fare Program', re.I)
w = csv.writer(open(out, 'w', newline='', encoding='utf-8'))
w.writerow(['platform', 'run', 'prompt_id', 'former_rta_names', 'nita_names'])
n = {'old': 0, 'new': 0, 'both': 0}
for p, run, r in recs:
    o = sorted({m.group(0) for m in OLD.finditer(r['answer'])}); nn = sorted({m.group(0) for m in NEW.finditer(r['answer'])})
    if o or nn:
        w.writerow([p, run, r['prompt_id'], '; '.join(o), '; '.join(nn)])
        n['both' if o and nn else 'old' if o else 'new'] += 1
print(f"{sum(n.values())} answers name the portal: {n['old']} only by a former RTA name or address, {n['new']} only by a NITA name, {n['both']} by both")
