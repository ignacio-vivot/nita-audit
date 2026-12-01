#!/usr/bin/env python3
"""GEO Step 3 part A: recheck of the hosts that refused crawler user agents in Step 2 part A, plus the
two My Transit Benefit account portals that platform answers cite.

Usage: python3 -I recheck.py ../../2026-11-30/step2a/user-agents.tsv recheck-results.csv
Sends one GET per URL and user agent with curl (no redirects followed), 1 second apart, and records the
status, server, Cloudflare mitigation header, body size, and the page title or first text.
"""
import csv, re, subprocess, sys, time, datetime
URLS = [
    'https://fares.nita.illinois.gov/',
    'https://datahub.nita.illinois.gov/',
    'https://datahub.nita.illinois.gov/robots.txt',
    'https://employer.mytransitbenefit.com/',
    'https://employee.mytransitbenefit.com/',
]
uas = list(csv.DictReader(open(sys.argv[1], encoding='utf-8'), delimiter='\t'))
w = csv.writer(open(sys.argv[2], 'w', newline='', encoding='utf-8'))
w.writerow(['time_utc', 'url', 'agent', 'status', 'server', 'cf_mitigated', 'location', 'bytes', 'title_or_text'])
for u in URLS:
    for a in uas:
        cmd = ['curl', '-s', '-D', '-', '--max-time', '20', u] + ([] if a['agent'] == 'baseline-curl' else ['-A', a['user_agent']])
        out = subprocess.run(cmd, capture_output=True).stdout.decode('utf-8', 'replace')
        head, _, body = out.partition('\r\n\r\n')
        st = (re.match(r'HTTP/\S+ (\d+)', head) or [None, ''])[1]
        hv = lambda k: (re.search(rf'^{k}:\s*(.*?)\r?$', head, re.I | re.M) or [None, ''])[1]
        t = re.search(r'<title[^>]*>(.*?)</title>', body, re.S | re.I)
        txt = (t.group(1) if t else re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', body)))
        w.writerow([datetime.datetime.now(datetime.timezone.utc).strftime('%H:%M:%S'), u, a['agent'], st, hv('server'),
                    hv('cf-mitigated'), hv('location'), len(body.encode()), re.sub(r'\s+', ' ', txt).strip()[:90]])
        time.sleep(1)
