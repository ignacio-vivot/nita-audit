#!/usr/bin/env python3
"""GEO Step 3 part C: check rider and program documents on nita.illinois.gov and mytransitbenefit.com.

Usage: python3 -I doc_check.py doc-urls.tsv DOWNLOAD_DIR OUT_CSV TEXT_DIR
  doc-urls.tsv  columns: id, set, url  (set = where the document is linked, or "not linked")
For each URL: follow redirects with curl, save the file in DOWNLOAD_DIR, read the stored PDF
metadata with poppler pdfinfo (dates converted to UTC), extract the text with pdftotext into TEXT_DIR, and count the
non-space characters, agency names, web and mailing addresses, and phone numbers in the text. Writes one row per document to OUT_CSV.
Needs curl, pdfinfo, and pdftotext on the PATH. Uses only the Python standard library.
"""
import csv, os, re, subprocess, sys

src, dl, out, txtdir = sys.argv[1:5]
os.makedirs(dl, exist_ok=True); os.makedirs(txtdir, exist_ok=True)

PATTERNS = {
    'rta_mentions': r'\bRTA\b|Regional Transportation Authority',
    'nita_mentions': r'\bNITA\b|Northern Illinois Transit Authority',
    'rtachicago_address': r'rtachicago\.(?:org|com)',
    'nita_address': r'nita\.illinois\.gov',
    'rta_po_box': r'PO Box 301150|P\.O\. Box 301150',
}
PHONES = r'\(?\b\d{3}\)?[-. ]\d{3}[-. ](?:\d{4}|[A-Z]{4})\b|1-8\d\d-\d{3}-\d{4}'

def utc(v):
    """Convert a pdfinfo -isodates value (offset like -05, -05:00, or Z) to UTC, written with Z."""
    m = re.match(r'^(\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d)(Z|[+-]\d\d(?::?\d\d)?)?$', v)
    if not m: return v
    from datetime import datetime, timedelta, timezone
    t = datetime.fromisoformat(m.group(1))
    tz = m.group(2) or 'Z'
    if tz != 'Z':
        sign = -1 if tz[0] == '-' else 1
        hh, mm = int(tz[1:3]), int(tz.replace(':', '')[3:5] or 0)
        t = t - sign * timedelta(hours=hh, minutes=mm)
    return t.strftime('%Y-%m-%dT%H:%M:%SZ')

def pdfinfo(path):
    r = subprocess.run(['pdfinfo', '-isodates', path], capture_output=True, text=True, env={**os.environ, 'TZ': 'UTC'})
    info = {}
    for line in r.stdout.splitlines():
        k, _, v = line.partition(':')
        info[k.strip()] = v.strip()
    return info

rows = []
for rec in csv.DictReader(open(src, encoding='utf-8'), delimiter='\t'):
    fn = os.path.join(dl, rec['id'] + '.pdf')
    w = subprocess.run(['curl', '-sL', '-o', fn, '-w', '%{http_code}\t%{url_effective}\t%{content_type}\t%{num_redirects}', rec['url']],
                       capture_output=True, text=True).stdout.split('\t')
    hdr = subprocess.run(['curl', '-sIL', rec['url']], capture_output=True, text=True).stdout
    lm = re.findall(r'(?im)^last-modified:\s*(.+?)\s*$', hdr)
    row = {'id': rec['id'], 'set': rec['set'], 'url': rec['url'], 'status': w[0], 'final_url': w[1],
           'content_type': w[2], 'redirects': w[3], 'last_modified_header': lm[-1] if lm else ''}
    if w[0] == '200' and 'pdf' in w[2]:
        info = pdfinfo(fn)
        row.update({'pages': info.get('Pages', ''), 'stored_title': info.get('Title', ''), 'stored_author': info.get('Author', ''),
                    'created': utc(info.get('CreationDate', '')), 'modified': utc(info.get('ModDate', ''))})
        tp = os.path.join(txtdir, rec['id'] + '.txt')
        subprocess.run(['pdftotext', '-layout', fn, tp])
        t = open(tp, encoding='utf-8', errors='replace').read()
        row['text_chars'] = len(re.sub(r'\s', '', t))
        for k, p in PATTERNS.items():
            row[k] = len(re.findall(p, t))
        row['phones'] = ' '.join(sorted(set(re.sub(r'\W+', '-', x).strip('-') for x in re.findall(PHONES, t))))
    rows.append(row)

cols = ['id', 'set', 'url', 'status', 'final_url', 'content_type', 'redirects', 'last_modified_header', 'pages', 'stored_title',
        'stored_author', 'created', 'modified', 'text_chars', *PATTERNS, 'phones']
with open(out, 'w', newline='', encoding='utf-8') as f:
    w = csv.DictWriter(f, fieldnames=cols); w.writeheader(); w.writerows(rows)
print(len(rows), 'documents')
