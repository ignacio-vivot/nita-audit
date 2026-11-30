"""Step 2 part C (2026-11-30): contrast of text over images, gradients, and overlapping elements.

For each captured case in contrast-cases.json, decodes the background-only screenshot
(contrast/<id>-bg.png, text made transparent) with a small standard-library PNG decoder and computes
the WCAG contrast ratio between the computed text color and every background pixel. Reports the
ratio at the 5th percentile (the darkest/lightest 5% of the background, where text is hardest to
read), the median, and the minimum, against the threshold for the text size (4.5:1, or 3:1 for text
of at least 24 px, or 18.66 px bold). Text shadows are recorded but not modeled.
Writes contrast-results.csv.
"""
import csv, json, re, struct, zlib
from pathlib import Path

HERE = Path(__file__).resolve().parent


def read_png(path):
    data = Path(path).read_bytes()
    assert data[:8] == b'\x89PNG\r\n\x1a\n'
    pos, idat, w = 8, b'', None
    while pos < len(data):
        n, typ = struct.unpack('>I4s', data[pos:pos + 8]); body = data[pos + 8:pos + 8 + n]; pos += 12 + n
        if typ == b'IHDR':
            w, h, depth, ctype, _, _, interlace = struct.unpack('>IIBBBBB', body)
            assert depth == 8 and interlace == 0 and ctype in (2, 6), (depth, ctype, interlace)
            bpp = 3 if ctype == 2 else 4
        elif typ == b'IDAT':
            idat += body
    raw = zlib.decompress(idat); stride = w * bpp; prev = bytearray(stride); px = []; i = 0
    for _ in range(h):
        f = raw[i]; line = bytearray(raw[i + 1:i + 1 + stride]); i += 1 + stride
        for x in range(stride):
            a = line[x - bpp] if x >= bpp else 0; b = prev[x]; c = prev[x - bpp] if x >= bpp else 0
            if f == 1: line[x] = (line[x] + a) & 255
            elif f == 2: line[x] = (line[x] + b) & 255
            elif f == 3: line[x] = (line[x] + (a + b) // 2) & 255
            elif f == 4:
                p = a + b - c; pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                line[x] = (line[x] + (a if pa <= pb and pa <= pc else b if pb <= pc else c)) & 255
        px.extend(tuple(line[x:x + 3]) for x in range(0, stride, bpp)); prev = line
    return px


def lum(rgb):
    c = [v / 255 for v in rgb]
    c = [v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4 for v in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]


def ratio(l1, l2):
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)


cases = json.loads((HERE / 'contrast-cases.json').read_text())['cases']
rows = []
for c in cases:
    row = {k: c.get(k, '') for k in ('id', 'url', 'mode', 'target', 'text', 'color', 'fontSize', 'fontWeight', 'textShadow', 'status', 'note')}
    if c.get('status') == 'captured':
        rgb = tuple(int(float(v)) for v in re.findall(r'[\d.]+', c['color'])[:3])
        alpha = float(re.findall(r'[\d.]+', c['color'])[3]) if c['color'].startswith('rgba') else 1.0
        lt = lum(rgb)
        bg = read_png(HERE / 'contrast' / f"{c['id']}-bg.png")
        step = max(1, len(bg) // 40000)  # sample up to ~40k pixels
        rs = sorted(ratio(lt, lum(p)) for p in bg[::step])
        large = c['fontSize'] >= 24 or (c['fontSize'] >= 18.66 and c['fontWeight'] >= 700)
        need = 3.0 if large else 4.5
        p5 = rs[int(len(rs) * 0.05)]
        row.update({'text_alpha': alpha, 'large_text': large, 'required': need, 'ratio_min': round(rs[0], 2), 'ratio_p5': round(p5, 2),
                    'ratio_median': round(rs[len(rs) // 2], 2), 'share_below_required': round(sum(r < need for r in rs) / len(rs), 3),
                    'result': 'pass' if p5 >= need else ('fail' if rs[len(rs) // 2] < need else 'partial (fails over part of the background)')})
    rows.append(row)
fields = list(dict.fromkeys(k for r in rows for k in r))
with open(HERE / 'contrast-results.csv', 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=fields); w.writeheader(); w.writerows(rows)
from collections import Counter
print(Counter(r.get('result', r['status'][:25]) for r in rows))
