"""Step 3 part C (2026-11-30): classify the text alternatives in alt-inventory.csv.

Groups <img> rows by (src, alt) and counts pages. Rules (first match wins):
- missing: no alt attribute.
- hidden: aria-hidden ancestor or role=presentation/none (not read).
- empty: alt="" (marked decorative); flagged "empty-only-content" if it is the only content of a link.
- brand: the NITA logo described as "RTA" or "Regional Transportation Authority".
- logo-link: an agency or partner logo inside a link whose alt is the organization's name (acceptable).
- url: the alt is a URL.
- icon-filename: an icon file (path contains /icons/ or a file name starting with "icon") whose alt is
  derived from the file name. Icons next to text that says the same thing should have alt="".
- filename: every word of the alt appears in the file name, or the alt contains a file-name marker
  (an extension, "copy", "cropped", "v" + digit, "rv", a word ending in digits such as "people2", a
  camera or library code such as "22 RTA 1234", or the single word "Image").
- library-caption: an all-capital caption from the photo library (for example "OAK PARK").
- duplicate-of-link-text: the image is in a link whose other text repeats the alt.
- text: anything else (a written description; quality reviewed by eye on the contact sheets).
Writes alt-review.csv (unique images) and prints counts by class, region, and website.
"""
import csv, re
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import urlparse, unquote

HERE = Path(__file__).resolve().parent
rows = [r for r in csv.DictReader(open(HERE / 'alt-inventory.csv')) if r['kind'] == 'img']
norm = lambda s: re.sub(r'[^a-z0-9 ]', ' ', s.lower()).split()

def classify(r):
    alt, src = r['alt_attr'], r['src']
    if alt == '(missing)': return 'missing'
    if r['aria_hidden'] == 'true' or r['role'] in ('presentation', 'none'): return 'hidden'
    if alt.strip() == '': return 'empty-only-content' if r['in_control'] and not r['control_other_text'] else 'empty'
    path = unquote(urlparse(src).path); base = Path(path).stem
    if 'logo' in base.lower() and re.fullmatch(r'\s*(rta|regional transportation authority)\s*', alt, re.I): return 'brand'
    if r['in_control'] == 'a' and re.search(r'/dist/img/(icon-|.*logo)', path) and re.fullmatch(r'(CTA|Metra|Pace|Amtrak|NITA|NITA Logo)', alt.strip()): return 'logo-link'
    if re.match(r'https?://', alt.strip()): return 'url'
    words, fwords = norm(alt), set(norm(base.replace('_', ' ').replace('-', ' ')))
    marker = re.search(r'\.(jpe?g|png|gif|svg|webp)\b|\bcopy\b|\bcropped\b|\bv\d\b|\brv\b|\b[a-z]+\d+\b|\b\d{2,} rta \d+|^\s*image\s*$', alt.lower())
    is_file = bool(words) and (all(w in fwords for w in words) or bool(marker))
    if is_file and ('/icons/' in path.lower() or base.lower().startswith('icon')): return 'icon-filename'
    if is_file: return 'filename'
    if re.fullmatch(r"[A-Z0-9\s+&,.'-]{4,}", alt.strip()) and alt.strip().upper() == alt.strip(): return 'library-caption'
    if r['in_control'] and r['control_other_text'] and norm(alt) == norm(r['control_other_text'])[:len(norm(alt))]: return 'duplicate-of-link-text'
    return 'text'

groups = defaultdict(lambda: {'pages': set(), 'regions': set(), 'ctrl': set(), 'other': set(), 'size': '', 'visible': set()})
for r in rows:
    k = (r['src'], r['alt_attr'], classify(r))
    g = groups[k]; g['pages'].add(r['page']); g['regions'].add(r['region']); g['visible'].add(r['visible'])
    if r['in_control']: g['ctrl'].add(f"{r['in_control']} {r['control_href']}"); g['other'].add(r['control_other_text'][:80])
    g['size'] = g['size'] or f"{r['width']}x{r['height']}"
out = []
for (src, alt, cls), g in sorted(groups.items(), key=lambda kv: (kv[0][2], -len(kv[1]['pages']))):
    site = 'MTB' if 'mytransitbenefit' in next(iter(g['pages'])) else 'NITA'
    out.append({'site': site, 'class': cls, 'alt': alt, 'src': src, 'pages': len(g['pages']), 'regions': ' '.join(sorted(g['regions'])), 'size': g['size'],
                'visible': ' '.join(sorted(g['visible'])), 'in_control': ' | '.join(sorted(g['ctrl']))[:200], 'control_other_text': ' | '.join(sorted(g['other']))[:200],
                'example_page': sorted(g['pages'])[0]})
with open(HERE / 'alt-review.csv', 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=list(out[0]), lineterminator='\n'); w.writeheader(); w.writerows(out)
print('img rows', len(rows), 'unique', len(out))
print(Counter((o['site'], o['class']) for o in out))
for cls in ('missing', 'empty-only-content', 'brand', 'url', 'filename', 'library-caption', 'duplicate-of-link-text', 'text'):
    sel = [o for o in out if o['class'] == cls]
    print(f'\n== {cls} ({len(sel)})')
    for o in sel[:60]: print(f"  {o['site']} p={o['pages']} {o['regions']} {o['size']} alt={o['alt']!r} src=…{o['src'][-55:]} ctrl={o['in_control'][:50]!r} other={o['control_other_text'][:40]!r}")

# Summary for the report: pages affected, image-only links, decorative marking, and icons that repeat text.
BAD = {'filename', 'icon-filename', 'brand', 'url', 'library-caption'}
pages_bad = defaultdict(set); img_links = defaultdict(set)
for r in rows:
    c = classify(r); site = 'MTB' if 'mytransitbenefit' in r['page'] else 'NITA'
    if c in BAD:
        pages_bad[site].add(r['page'])
        if r['in_control'] == 'a' and not r['control_other_text'] and c != 'brand':
            img_links[(site, r['alt_attr'], r['control_href'])].add(r['page'])
pages_all = defaultdict(set)
for r in rows: pages_all['MTB' if 'mytransitbenefit' in r['page'] else 'NITA'].add(r['page'])
lines = ['Alt text summary (Step 3 part C, 2026-11-30)', '']
for site in ('NITA', 'MTB'):
    u = [o for o in out if o['site'] == site]
    lines.append(f"{site}: {len(u)} unique images on {len(pages_all[site])} pages; by class: " + ', '.join(f'{k} {v}' for k, v in Counter(o['class'] for o in u).most_common()))
    lines.append(f"  pages with at least one file-name, code, URL, brand, or library-caption alternative: {len(pages_bad[site])} of {len(pages_all[site])}")
    lines.append(f"  images marked decorative (alt=\"\"): {sum(1 for o in u if o['class'].startswith('empty'))}")
il = [(k, v) for k, v in img_links.items()]
lines += ['', f'Image-only links named by a file name, code, or caption (link has no other text): {len(il)} unique']
for (site, alt, href), pg in sorted(il, key=lambda kv: (kv[0][0], kv[0][2])):
    lines.append(f'  {site} alt={alt!r} -> {href} (pages: {len(pg)}; e.g. {sorted(pg)[0]})')
(HERE / 'alt-summary.txt').write_text('\n'.join(lines) + '\n')
print('\n'.join(lines))
