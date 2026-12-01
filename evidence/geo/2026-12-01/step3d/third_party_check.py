#!/usr/bin/env python3
"""GEO Step 3 part D: recheck the third-party pages that the traced answers cite.

Usage: python3 -I third_party_check.py third-party-urls.tsv DOWNLOAD_DIR OUT_CSV TEXT_DIR
For each URL: fetch it with curl (default curl user agent, redirects followed, compressed responses decoded), save it in
DOWNLOAD_DIR, extract its text (HTML tags removed, or poppler pdftotext for PDFs; for the Wikidata
JSON, the English label, description, and end-time claims), save the text in TEXT_DIR, and record:
  - the response, final URL, and content type;
  - RTA and NITA names, rtachicago.org and nita.illinois.gov addresses in the text;
  - dollar amounts written with “per month” or “/month” nearby, and the transit benefit limits
    $270, $315, $325, and $340;
  - the ADA Paratransit certification line hours (8:00 or 8:30 a.m.) when the page gives them.
Pages that refuse curl or return no text are marked; they are covered in third-party-browser-check.txt. Uses only the Python standard library.
"""
import csv, html, json, os, re, subprocess, sys

src, dl, out, txtdir = sys.argv[1:5]
os.makedirs(dl, exist_ok=True); os.makedirs(txtdir, exist_ok=True)

def text_of(path, ctype, url):
    if 'pdf' in ctype or url.lower().endswith('.pdf'):
        r = subprocess.run(['pdftotext', '-layout', path, '-'], capture_output=True, text=True)
        return r.stdout
    raw = open(path, encoding='utf-8', errors='replace').read()
    if 'json' in ctype:
        d = json.loads(raw)['entities']
        e = next(iter(d.values()))
        lines = [f"label: {e['labels'].get('en', {}).get('value', '')}",
                 f"description: {e['descriptions'].get('en', {}).get('value', '')}"]
        for p, name in (('P582', 'end time'), ('P576', 'dissolved, abolished or demolished date'), ('P1366', 'replaced by'), ('P856', 'official website')):
            for c in e['claims'].get(p, []):
                v = c['mainsnak'].get('datavalue', {}).get('value')
                lines.append(f'{name} ({p}): {json.dumps(v)}')
            if p not in e['claims']:
                lines.append(f'{name} ({p}): none')
        return '\n'.join(lines)
    raw = re.sub(r'(?is)<(script|style|noscript|svg)\b.*?</\1>', ' ', raw)
    return re.sub(r'[ \t]+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', raw)))

rows = []
for rec in csv.DictReader(open(src, encoding='utf-8'), delimiter='\t'):
    fn = os.path.join(dl, rec['id'])
    w = subprocess.run(['curl', '-sL', '--compressed', '--max-time', '40', '-o', fn, '-w', '%{http_code}\t%{url_effective}\t%{content_type}', rec['url']],
                       capture_output=True, text=True).stdout.split('\t')
    row = {'id': rec['id'], 'owner': rec['owner'], 'step2b_id': rec['step2b_id'], 'url': rec['url'],
           'status': w[0], 'final_url': w[1] if len(w) > 1 else '', 'content_type': w[2] if len(w) > 2 else ''}
    t = ''
    if w[0] == '200' and os.path.exists(fn):
        try:
            t = text_of(fn, row['content_type'], rec['url'])
        except Exception as ex:
            t = ''; row['note'] = f'text not extracted: {type(ex).__name__}'
    open(os.path.join(txtdir, rec['id'] + '.txt'), 'w', encoding='utf-8').write(t)
    flat = re.sub(r'\s+', ' ', t)
    row.update({
        'text_chars': len(re.sub(r'\s', '', t)),
        'rta_mentions': len(re.findall(r'\bRTA\b|Regional Transportation Authority', flat)),
        'nita_mentions': len(re.findall(r'\bNITA\b|Northern Illinois Transit Authority', flat)),
        'rtachicago_address': len(re.findall(r'rtachicago\.(?:org|com)', flat, re.I)),
        'nita_address': len(re.findall(r'nita\.illinois\.gov', flat, re.I)),
        'monthly_amounts': ' '.join(dict.fromkeys(re.findall(r'\$\d{3}(?=[^.]{0,40}(?:per month|/month|a month|monthly))', flat))),
        'benefit_limits_named': ' '.join(x for x in ('$270', '$315', '$325', '$340') if x in flat),
        'ada_hours': ' '.join(dict.fromkeys(re.findall(r'8:[03]0\s*a\.?m\.?', flat, re.I))),
    })
    if w[0] in ('403', '000') or (w[0] == '200' and row['text_chars'] < 200 and 'json' not in row['content_type']):
        row['note'] = (row.get('note', '') + ' refused or empty with curl; see third-party-browser-check.txt').strip()
    rows.append(row)

cols = ['id', 'owner', 'step2b_id', 'url', 'status', 'final_url', 'content_type', 'text_chars', 'rta_mentions', 'nita_mentions',
        'rtachicago_address', 'nita_address', 'monthly_amounts', 'benefit_limits_named', 'ada_hours', 'note']
with open(out, 'w', newline='', encoding='utf-8') as f:
    w = csv.DictWriter(f, fieldnames=cols, extrasaction='ignore'); w.writeheader(); w.writerows(rows)
print(len(rows), 'pages')
