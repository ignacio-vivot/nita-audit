#!/usr/bin/env python3
"""GEO Step 2 part A: evaluate the saved robots.txt files for AI crawler tokens.

Usage: python3 -I robots_eval.py robots-dir urls.txt out.csv
Reads <robots-dir>/nita-robots.txt and mytransitbenefit-robots.txt and checks,
with urllib.robotparser, whether each robots.txt token may fetch each URL.
"""
import csv, sys, urllib.robotparser
from urllib.parse import urlparse
TOKENS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Perplexity-User',
          'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'Googlebot', 'Google-Extended',
          'bingbot', 'CCBot', 'Applebot', 'Applebot-Extended']
FILES = {'nita.illinois.gov': 'nita-robots.txt', 'www.mytransitbenefit.com': 'mytransitbenefit-robots.txt'}
d, urls, out = sys.argv[1], sys.argv[2], sys.argv[3]
parsers = {}
for host, f in FILES.items():
    rp = urllib.robotparser.RobotFileParser()
    lines = open(f'{d}/{f}', encoding='utf-8').read().splitlines()
    rp.parse(lines)
    groups = [l.split(':', 1)[1].strip() for l in lines if l.lower().startswith('user-agent:')]
    parsers[host] = (rp, groups)
w = csv.writer(open(out, 'w', newline='', encoding='utf-8'))
w.writerow(['url', 'user_agent_groups_in_file'] + TOKENS)
for u in [x.strip() for x in open(urls) if x.strip()]:
    host = urlparse(u).netloc
    if host not in parsers:
        continue
    rp, groups = parsers[host]
    w.writerow([u, ' '.join(groups)] + ['allowed' if rp.can_fetch(t, u) else 'disallowed' for t in TOKENS])
# also confirm the disallowed paths behave as expected
for host in parsers:
    rp, _ = parsers[host]
    for p in ['/cpresources/x', '/vendor/x', '/.env', '/cache/x']:
        w.writerow([f'https://{host}{p} (control)', ''] + ['allowed' if rp.can_fetch(t, f'https://{host}{p}') else 'disallowed' for t in TOKENS])
