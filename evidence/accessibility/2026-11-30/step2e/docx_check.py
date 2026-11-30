"""Step 2 part E (2026-11-30): structure check of the FOIA request form (DOCX), standard library only.

Reports: document title (docProps/core.xml), default language (styles.xml w:lang), paragraph styles
used (headings or not), tables and whether they mark a header row (w:tblHeader), images and their
alternative text (wp:docPr descr/title), text boxes and floating shapes, form controls (legacy
FORMTEXT/FORMCHECKBOX fields, content controls w:sdt), empty paragraphs used for spacing, and the
visible text in reading order. Output: docx-check.txt.
Run from the repository root: python3 -I evidence/accessibility/2026-11-30/step2e/docx_check.py
"""
import re, zipfile
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
SRC = ROOT / 'evidence/aeo/2026-11-26/step3c/foia/FOIA-Request-Form-9-30-2015-1.docx'
W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'

z = zipfile.ZipFile(SRC)
doc = z.read('word/document.xml').decode('utf8')
styles = z.read('word/styles.xml').decode('utf8')
core = z.read('docProps/core.xml').decode('utf8') if 'docProps/core.xml' in z.namelist() else ''
style_names = dict(re.findall(r'<w:style [^>]*w:styleId="([^"]+)"[^>]*>.*?<w:name w:val="([^"]+)"', styles, re.S))
body = doc.split('<w:body>', 1)[1]
paras = re.findall(r'<w:p[ >].*?</w:p>', body, re.S)
used = Counter(style_names.get(s, s) for p in paras for s in (re.findall(r'<w:pStyle w:val="([^"]+)"', p) or ['Normal']))
text_of = lambda x: ''.join(re.findall(r'<w:t(?: [^>]*)?>([^<]*)</w:t>', x))
empty = sum(1 for p in paras if not text_of(p).strip() and '<w:drawing' not in p and '<w:pict' not in p)
out = [f'Source: {SRC.relative_to(ROOT)}', f'Files in package: {len(z.namelist())}', '']
out.append('Title (core.xml dc:title): ' + (re.findall(r'<dc:title>([^<]*)</dc:title>', core) or ['(none)'])[0])
out.append('Default language (styles.xml w:lang): ' + ', '.join(sorted(set(re.findall(r'<w:lang [^>]*w:val="([^"]+)"', styles)))) or '(none)')
out.append('Languages set on runs in document.xml: ' + str(Counter(re.findall(r'<w:lang [^>]*w:val="([^"]+)"', doc))))
out.append(f'Paragraphs: {len(paras)}; empty paragraphs (spacing): {empty}')
out.append('Paragraph styles used: ' + ', '.join(f'{k} x{v}' for k, v in used.most_common()))
out.append('Heading styles used: ' + (', '.join(k for k in used if re.match(r'(heading|title)', k, re.I)) or '(none)'))
tables = re.findall(r'<w:tbl>.*?</w:tbl>', body, re.S)
out.append(f'Tables: {len(tables)}; with a header row (w:tblHeader): {sum("<w:tblHeader" in t for t in tables)}')
for i, t in enumerate(tables, 1):
    rows = re.findall(r'<w:tr[ >].*?</w:tr>', t, re.S)
    first = [text_of(c).strip() for c in re.findall(r'<w:tc>.*?</w:tc>', rows[0], re.S)] if rows else []
    out.append(f'  table {i}: {len(rows)} rows; first row cells: {first}')
docpr = re.findall(r'<wp:docPr ([^>]*)/?>', doc)
out.append(f'Images and drawings (wp:docPr): {len(docpr)}')
for a in docpr:
    out.append('  ' + ' | '.join(f'{k}={v!r}' for k, v in re.findall(r'(\w+)="([^"]*)"', a)))
out.append(f'VML shapes (w:pict): {doc.count("<w:pict")}; text boxes (w:txbxContent): {doc.count("<w:txbxContent")}')
out.append(f'Legacy form fields: FORMTEXT {doc.count("FORMTEXT")}, FORMCHECKBOX {doc.count("FORMCHECKBOX")}; content controls (w:sdt): {doc.count("<w:sdt>")}')
out.append(f'Tab characters (w:tab in runs): {len(re.findall(r"<w:tab/>", doc))}; underscores used as blanks: {len(re.findall(r"_{3,}", text_of(body)))}')
out += ['', 'Text in reading order (one line per paragraph, style in brackets):']
for p in paras:
    s = style_names.get((re.findall(r'<w:pStyle w:val="([^"]+)"', p) or ['Normal'])[0], 'Normal')
    t = text_of(p).strip()
    if t:
        out.append(f'  [{s}] {t}')
(HERE / 'docx-check.txt').write_text('\n'.join(out) + '\n')
print('\n'.join(out[:40]))
