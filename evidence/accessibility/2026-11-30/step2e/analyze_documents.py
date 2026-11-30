"""Step 2 part E (2026-11-30): summarize the machine checks of the key PDFs.

Reads documents.tsv and the per-document outputs in pdf-checks/ (pdfinfo, pdfinfo -struct, pdffonts,
veraPDF PDF/UA-1 JSON, gzipped when large). Adds, with the standard library only:
- the document language (/Lang in the catalog), found by scanning the raw file and every
  FlateDecode stream (object streams included) for /Lang entries;
- the number of bookmarks (/Count of the /Outlines dictionary, found the same way);
- extractable text per page (pdftotext), to tell real text from images of text;
- counts of structure tags (headings, figures, tables, lists, form fields) from pdfinfo -struct.
Writes documents-summary.csv and verapdf-rules.csv (one row per failed PDF/UA-1 rule per document).
Run from the repository root: python3 -I evidence/accessibility/2026-11-30/step2e/analyze_documents.py
"""
import csv, gzip, json, re, subprocess, zlib
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
CHK = HERE / 'pdf-checks'


def scan(path):
    """Return the /Lang values and the bookmark count (/Count of the /Outlines dictionary, 0 if none)."""
    data = Path(path).read_bytes()
    chunks = [data]
    for m in re.finditer(rb'stream\r?\n', data):
        start = m.end()
        end = data.find(b'endstream', start)
        try:
            chunks.append(zlib.decompressobj().decompress(data[start:end]))
        except zlib.error:
            continue
    found = [v for c in chunks for v in re.findall(rb'/Lang\s*\(([^)]*)\)', c)]
    outlines = [int(n) for c in chunks for n in re.findall(rb'/Type\s*/Outlines[^>]*?/Count\s*(-?\d+)|/Count\s*(-?\d+)[^>]*?/Type\s*/Outlines', c) for n in n if n]
    return Counter(v.decode('latin-1') for v in found), (abs(outlines[0]) if outlines else 0)


def info(id_):
    out = {}
    for line in (CHK / f'{id_}.pdfinfo.txt').read_text(errors='replace').splitlines():
        k, _, v = line.partition(':')
        out[k.strip()] = v.strip()
    return out


rows, rules = [], []
docs = list(csv.DictReader(open(HERE / 'documents.tsv'), delimiter='\t'))
for d in docs:
    if not d['url'].endswith('.pdf'):
        continue
    f = ROOT / (d['saved_copy'] or f"evidence/accessibility/2026-11-30/step2e/docs/{d['id']}.pdf")
    pi = info(d['id'])
    pages = int(pi.get('Pages', 0))
    text = subprocess.run(['pdftotext', '-layout', str(f), '-'], capture_output=True, text=True).stdout
    per_page = [len(p.strip()) for p in text.split('\f')][:pages]
    struct = (CHK / f"{d['id']}.struct.txt").read_text(errors='replace')
    tags = Counter(m.group(1) for m in re.finditer(r'^\s+([A-Z][A-Za-z0-9]*)(?: \((?:block|inline)\))?:?[ \t]*$', struct, re.M))
    fonts = (CHK / f"{d['id']}.fonts.txt").read_text().splitlines()[2:]
    not_embedded = sum(1 for l in fonts if len(l.split()) >= 5 and l.split()[-5] == 'no')
    vp = CHK / f"{d['id']}.verapdf.json"
    vr = json.load(open(vp) if vp.exists() else gzip.open(f'{vp}.gz', 'rt'))['report']['jobs'][0]['validationResult'][0]
    det = vr['details']
    for r in det['ruleSummaries']:
        rules.append({'id': d['id'], 'rule': f"{r['clause']}-{r['testNumber']}", 'failed_checks': r['failedChecks'],
                      'tags': ' '.join(r['tags']), 'description': r['description']})
    failed = {f"{r['clause']}-{r['testNumber']}": r['failedChecks'] for r in det['ruleSummaries']}
    lg, bookmarks = scan(f)
    rows.append({
        'id': d['id'], 'website': d['website'], 'title': d['title'], 'url': d['url'], 'pages': pages,
        'creator': pi.get('Creator', ''), 'producer': pi.get('Producer', ''),
        'info_title': pi.get('Title', ''), 'tagged': pi.get('Tagged', ''), 'acroform': pi.get('Form', ''),
        'catalog_or_tag_lang': '; '.join(f'{k} x{v}' for k, v in lg.most_common()) or '(none)',
        'text_chars_min_page': min(per_page) if per_page else 0, 'text_chars_total': sum(per_page),
        'tags_headings': sum(v for k, v in tags.items() if re.fullmatch(r'H\d?', k)),
        'tags_figure': tags.get('Figure', 0), 'tags_table': tags.get('Table', 0), 'tags_list': tags.get('L', 0),
        'tags_link': tags.get('Link', 0), 'tags_form': tags.get('Form', 0), 'tags_p': tags.get('P', 0),
        'fonts_not_embedded': not_embedded, 'bookmarks': bookmarks,
        'verapdf_failed_rules': det['failedRules'], 'verapdf_failed_checks': det['failedChecks'],
        'figures_without_alt': failed.get('7.3-1', 0), 'untagged_content_items': failed.get('7.1-3', 0),
        'no_display_doc_title': '7.1-10' in failed, 'no_dc_title': '7.1-9' in failed,
        'no_struct_tree': '7.1-11' in failed, 'text_without_language': failed.get('7.2-34', 0),
        'heading_nesting_errors': failed.get('7.4.2-1', 0), 'links_without_description': failed.get('7.18.5-2', 0),
    })
for name, data in (('documents-summary.csv', rows), ('verapdf-rules.csv', rules)):
    with open(HERE / name, 'w', newline='') as fh:
        w = csv.DictWriter(fh, fieldnames=list(data[0]), lineterminator='\n'); w.writeheader(); w.writerows(data)
for r in rows:
    print({k: r[k] for k in ('id', 'pages', 'tagged', 'info_title', 'catalog_or_tag_lang', 'text_chars_min_page', 'text_chars_total',
                             'tags_headings', 'tags_figure', 'tags_table', 'tags_form', 'figures_without_alt', 'fonts_not_embedded')})
