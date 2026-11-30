#!/usr/bin/env python3
"""GEO Step 2 part A: request each URL with each AI crawler user agent and
compare the response with a plain curl request.

Usage: python3 -I ua_access_test.py urls.txt user-agents.tsv out.csv [delay]

Each request uses curl with --compressed and no cookies. For HTML responses
the comparison uses a hash of the visible text (scripts, styles, tags and
form tokens removed), because Craft CMS writes a new form token into every
response. For other content types the raw body hash is used.
"""
import csv, hashlib, html, re, subprocess, sys, tempfile, time, os
from datetime import datetime, timezone

def visible_text(body):
    t = re.sub(r'(?is)<(script|style|noscript)\b.*?</\1>', ' ', body)
    t = re.sub(r'(?s)<!--.*?-->', ' ', t)
    t = re.sub(r'<[^>]+>', ' ', t)
    t = html.unescape(t)
    return re.sub(r'\s+', ' ', t).strip()

def first(pattern, body):
    m = re.search(pattern, body, re.I | re.S)
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', m.group(1)))).strip() if m else ''

def fetch(url, ua):
    with tempfile.TemporaryDirectory() as d:
        b, h = os.path.join(d, 'b'), os.path.join(d, 'h')
        cmd = ['curl', '-sS', '--compressed', '-L', '--max-redirs', '5', '--max-time', '60',
               '-o', b, '-D', h, '-w', '%{http_code}\t%{url_effective}\t%{num_redirects}\t%{content_type}']
        if ua != 'curl/8.7.1':
            cmd += ['-A', ua]
        cmd.append(url)
        p = subprocess.run(cmd, capture_output=True, text=True)
        meta = (p.stdout.split('\t') + ['', '', '', ''])[:4]
        body = open(b, 'rb').read() if os.path.exists(b) else b''
        hdr = open(h, encoding='latin-1').read() if os.path.exists(h) else ''
        return meta, body, hdr, p.stderr.strip()

def header(hdr, name):
    vals = re.findall(r'(?im)^' + re.escape(name) + r':\s*(.*?)\r?$', hdr)
    return ' | '.join(vals)

def main():
    urls = [u.strip() for u in open(sys.argv[1]) if u.strip()]
    agents = list(csv.DictReader(open(sys.argv[2], encoding='utf-8'), delimiter='\t'))
    delay = float(sys.argv[4]) if len(sys.argv) > 4 else 0.3
    out = open(sys.argv[3], 'w', newline='', encoding='utf-8')
    w = csv.writer(out)
    w.writerow(['utc_time', 'url', 'agent', 'http_code', 'final_url', 'redirects', 'content_type',
                'bytes', 'content_hash', 'same_as_baseline', 'title', 'h1', 'canonical',
                'meta_robots', 'x_robots_tag', 'server', 'curl_error'])
    for url in urls:
        base = None
        for a in agents:
            meta, body, hdr, err = fetch(url, a['user_agent'])
            code, final, redirs, ctype = meta
            text = body.decode('utf-8', 'replace')
            if 'html' in ctype:
                digest = hashlib.sha256(visible_text(text).encode()).hexdigest()[:16]
                title = first(r'<title[^>]*>(.*?)</title>', text)
                h1 = first(r'<h1[^>]*>(.*?)</h1>', text)
                canon = (re.search(r'<link[^>]+rel=["\']canonical["\'][^>]*href=["\']([^"\']+)', text, re.I) or [None, ''])[1]
                robots = (re.search(r'<meta[^>]+name=["\']robots["\'][^>]*content=["\']([^"\']*)', text, re.I) or [None, ''])[1]
            else:
                digest = hashlib.sha256(body).hexdigest()[:16]
                title = h1 = canon = robots = ''
            key = (code, digest)
            if a['agent'] == 'baseline-curl':
                base = key
                same = 'baseline'
            else:
                same = 'yes' if key == base else 'no'
            w.writerow([datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'), url, a['agent'], code,
                        final, redirs, ctype, len(body), digest, same, title, h1, canon, robots,
                        header(hdr, 'X-Robots-Tag'), header(hdr, 'Server'), err])
            out.flush()
            time.sleep(delay)
    out.close()

if __name__ == '__main__':
    main()
