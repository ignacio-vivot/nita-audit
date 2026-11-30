#!/usr/bin/env python3
"""GEO Step 2 part A: is the text of each linked PDF extractable, and what do
its metadata say about the publisher?

Usage: python3 -I pdf_text_check.py pdf-ok.txt pdf-dir pdf-links.csv out.csv
The PDFs were saved as <pdf-dir>/001.pdf, 002.pdf, ... in the order of
pdf-ok.txt. Uses poppler pdfinfo and pdftotext. A page counts as "without text" when pdftotext returns fewer than 20 non-space characters for it.
"""
import csv, hashlib, re, subprocess, sys

def info(path):
    out = subprocess.run(['pdfinfo', path], capture_output=True, text=True, errors='replace').stdout
    d = {}
    for line in out.splitlines():
        if ':' in line:
            k, v = line.split(':', 1)
            d[k.strip()] = v.strip()
    return d

def page_text(path, n):
    out = subprocess.run(['pdftotext', '-layout', '-f', '1', '-l', str(n), path, '-'],
                         capture_output=True, text=True, errors='replace').stdout
    return out.split('\f')[:n]

urls = [l.strip() for l in open(sys.argv[1]) if l.strip()]
links = list(csv.DictReader(open(sys.argv[3], encoding='utf-8')))
w = csv.writer(open(sys.argv[4], 'w', newline='', encoding='utf-8'))
w.writerow(['pdf_url', 'linked_from', 'link_text', 'sha256_16', 'bytes', 'pages', 'tagged',
            'meta_title', 'meta_author', 'meta_creator', 'pages_without_text',
            'text_chars', 'mentions_rta', 'mentions_nita', 'title_or_author_mentions_rta'])
for i, u in enumerate(urls, 1):
    p = f'{sys.argv[2]}/{i:03d}.pdf'
    data = open(p, 'rb').read()
    inf = info(p)
    n = int(inf.get('Pages', '0') or 0)
    pages = page_text(p, n) if n else []
    empty = sum(1 for t in pages if len(re.sub(r'\s', '', t)) < 20)
    text = ' '.join(pages)
    rta = len(re.findall(r'\bRTA\b|Regional Transportation Authority', text))
    nita = len(re.findall(r'\bNITA\b|Northern Illinois Transit Authority', text))
    meta = ' '.join([inf.get('Title', ''), inf.get('Author', ''), inf.get('Subject', '')])
    src = [l for l in links if l['pdf_url_resolved'] == u]
    w.writerow([u, ' | '.join(dict.fromkeys(l['page_url'] for l in src)),
                ' | '.join(dict.fromkeys(l['link_text'] for l in src)),
                hashlib.sha256(data).hexdigest()[:16], len(data), n, inf.get('Tagged', ''),
                inf.get('Title', ''), inf.get('Author', ''), inf.get('Creator', ''),
                empty, len(re.sub(r'\s', '', text)), rta, nita,
                'yes' if re.search(r'\bRTA\b|Regional Transportation Authority', meta) else 'no'])
