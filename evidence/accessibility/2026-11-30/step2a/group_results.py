"""Group the axe-core results of Step 2 part A (2026-11-30).

Reads every <slug>--<mode>.json.gz (full axe result, gzipped) in sample-nita/, sample-mtb/, sweep-nita/, and sweep-retry/ and writes:
- nodes.csv: one row per affected element (set, url, mode, result type, rule, impact, WCAG
  tags, CSS target, HTML snippet, axe failure summary);
- rule-summary.csv: one row per set x result type x rule, with pages and elements affected
  at each width, the number of distinct targets, and the most frequent targets (a target that
  repeats on many pages usually belongs to a shared component).
"""
import csv, gzip, json, re
from collections import Counter, defaultdict
from pathlib import Path

HERE = Path(__file__).resolve().parent
SETS = ['sample-nita', 'sample-mtb', 'sweep-nita', 'sweep-retry']  # sweep-retry: 3 pages that timed out on network idle

nodes = []
for s in SETS:
    for f in sorted((HERE / s).glob('*--*.json.gz')):
        mode = f.name[:-len('.json.gz')].rsplit('--', 1)[1]
        res = json.loads(gzip.open(f, 'rt').read())
        for rtype, key in (('violation', 'violations'), ('incomplete', 'incomplete')):
            for rule in res[key]:
                wcag = ' '.join(t for t in rule['tags'] if re.fullmatch(r'wcag\d{3,}', t))
                for n in rule['nodes']:
                    nodes.append({
                        'set': s, 'url': res['url'], 'mode': mode, 'result_type': rtype,
                        'rule_id': rule['id'], 'impact': n.get('impact') or rule.get('impact') or '',
                        'wcag_tags': wcag, 'target': ' '.join(map(str, n['target'])),
                        'html': n['html'][:300].replace('\n', ' '),
                        'failure_summary': (n.get('failureSummary') or '').replace('\n', ' | ')[:400],
                        'help': rule['help'],
                    })

with open(HERE / 'nodes.csv', 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=list(nodes[0].keys()))
    w.writeheader(); w.writerows(nodes)

groups = defaultdict(list)
for n in nodes:
    groups[(n['set'], n['result_type'], n['rule_id'])].append(n)

rows = []
for (s, rtype, rule), ns in groups.items():
    pages = {m: len({n['url'] for n in ns if n['mode'] == m}) for m in ('desktop', 'mobile')}
    elems = {m: sum(1 for n in ns if n['mode'] == m) for m in ('desktop', 'mobile')}
    targets = Counter(n['target'] for n in ns)
    rows.append({
        'set': s, 'result_type': rtype, 'rule_id': rule, 'impact': ns[0]['impact'],
        'wcag_tags': ns[0]['wcag_tags'], 'help': ns[0]['help'],
        'pages_desktop': pages['desktop'], 'pages_mobile': pages['mobile'],
        'elements_desktop': elems['desktop'], 'elements_mobile': elems['mobile'],
        'distinct_targets': len(targets),
        'top_targets': ' || '.join(f'{t} ({c})' for t, c in targets.most_common(4)),
    })
rows.sort(key=lambda r: (r['set'], r['result_type'] != 'violation', -(r['pages_desktop'] + r['pages_mobile'])))
with open(HERE / 'rule-summary.csv', 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=list(rows[0].keys()))
    w.writeheader(); w.writerows(rows)
print(f'{len(nodes)} element results, {len(rows)} rule groups')
