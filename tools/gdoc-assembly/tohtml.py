"""Generate the full report as HTML for Google Docs import.

  python3 tohtml.py OUT.html [parts...]   (default: all parts)
"""
import sys, os, re, base64, html, json, subprocess
import mdparse as m
from build import part_blocks, SECTIONS
from emit import col_widths

ROOT = m.ROOT
PAGE_W = 468.0
IMG_MAX_H = 420.0

CSS = """
body { font-family: Arial; font-size: 11pt; line-height: 1.15; }
p { margin: 0 0 8pt 0; }
h1 { font-family: Arial; font-size: 20pt; font-weight: normal; margin: 20pt 0 6pt 0; page-break-after: avoid; }
h2 { font-family: Arial; font-size: 16pt; font-weight: normal; margin: 18pt 0 6pt 0; page-break-after: avoid; }
h3 { font-family: Arial; font-size: 14pt; font-weight: normal; color: #434343; margin: 16pt 0 4pt 0; page-break-after: avoid; }
h4 { font-family: Arial; font-size: 12pt; font-weight: normal; color: #666666; margin: 14pt 0 4pt 0; page-break-after: avoid; }
a { color: #1155cc; text-decoration: underline; }
ul, ol { margin: 0 0 8pt 0; }
li { margin: 0; }
table { border-collapse: collapse; margin: 0 0 8pt 0; }
td, th { border: 1px solid #000000; padding: 4pt; vertical-align: top; }
"""

DIMS = {}


def esc(t):
    return html.escape(t, quote=False)


def runs_html(runs, header=False):
    out = []
    for t, s in runs:
        h = esc(t)
        if 'code' in s:
            h = '<span style="font-family:\'Roboto Mono\'">' + h + '</span>'
        if 'i' in s:
            h = '<i>' + h + '</i>'
        if 'b' in s and not header:
            h = '<b>' + h + '</b>'
        for x in s:
            if isinstance(x, tuple) and x[0] == 'url':
                h = '<a href="' + html.escape(x[1]) + '">' + h + '</a>'
            if isinstance(x, tuple) and x[0] == 'fl':
                h = '<a href="#' + anchor(x[1]) + '">' + h + '</a>'
        out.append(h)
    s = ''.join(out)
    return '<b>' + s + '</b>' if header else s


def anchor(fid):
    return 'f-' + fid.lower()


IMGIDS = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'images.json')))


def img_src(b):
    return 'https://drive.google.com/uc?export=view&amp;id=' + IMGIDS[b['file']]


def img_html(b):
    w, h = DIMS[b['file']]
    sc = min(PAGE_W / w, IMG_MAX_H / h, 0.75)
    # img width/height in HTML px; Docs maps 1px = 0.75pt
    pw, ph = round(w * sc / 0.75), round(h * sc / 0.75)
    return ('<p style="text-align:center;margin:4pt 0 0 0">'
            f'<img src="{img_src(b)}" width="{pw}" height="{ph}"></p>\n'
            '<p style="text-align:center;margin:2pt 0 10pt 0"><i><span style="font-size:9pt;color:#666666">'
            + esc(b['file']) + '</span></i></p>\n')


def inline_img(b, lvl):
    p = b['path']
    w, h = DIMS[b['file']]
    maxw = PAGE_W - 36 * (lvl + 1)
    sc = min(maxw / w, IMG_MAX_H / h, 0.75)
    pw, ph = round(w * sc / 0.75), round(h * sc / 0.75)
    return (f'<br><img src="{img_src(b)}" width="{pw}" height="{ph}">'
            '<br><i><span style="font-size:9pt;color:#666666">' + esc(b['file']) + '</span></i>')


PB = ''


def cover_html():
    blue = '#122e54'
    return (f'<p style="margin:150pt 0 10pt 0"><b><span style="font-size:10pt;color:{blue}">WEBSITE AUDIT REPORT</span></b></p>\n'
            f'<p style="margin:0 0 12pt 0"><b><span style="font-size:30pt;color:{blue}">NITA Website Audit and Digital Optimization Assessment</span></b></p>\n'
            f'<p style="margin:0"><span style="font-size:15pt;color:#666666">nita.illinois.gov and mytransitbenefit.com</span></p>\n'
            '<p style="margin:150pt 0 2pt 0"><b><span style="font-size:9pt;color:#666666">Prepared for</span></b></p>\n'
            '<p style="margin:0"><span style="font-size:13pt">DHD Marketing</span></p>\n'
            '<p style="margin:14pt 0 2pt 0"><b><span style="font-size:9pt;color:#666666">Prepared by</span></b></p>\n'
            '<p style="margin:0"><span style="font-size:13pt">Si Comunicaciones and Zebra Studio</span></p>\n'
            '<p style="margin:14pt 0 2pt 0"><b><span style="font-size:9pt;color:#666666">Date</span></b></p>\n'
            '<p style="margin:0"><span style="font-size:13pt">2026-12-04</span></p>\n')


def part_html(part):
    blocks = part_blocks(part)
    out = []
    first_heading = True
    i = 0
    while i < len(blocks):
        b = blocks[i]
        t = b['type']
        if t == 'cover':
            blue = '#122e54'
            out.append(PB)
            out.append(f'<p style="margin:150pt 0 10pt 0"><b><span style="font-size:10pt;color:{blue}">SECTION {b["num"]}</span></b></p>\n')
            out.append(f'<h1 style="margin:0 0 12pt 0"><b><span style="font-size:30pt;color:{blue}">{esc(b["title"])}</span></b></h1>\n')
            out.append(f'<p style="margin:0"><span style="font-size:15pt;color:#666666">nita.illinois.gov and mytransitbenefit.com</span></p>\n')
        elif t == 'heading':
            if first_heading:
                out.append(PB)
                first_heading = False
            lvl = b['level']
            idattr = f' id="{anchor(b["finding"])}"' if b['finding'] else ''
            out.append(f'<h{lvl}{idattr}>{runs_html(b["runs"])}</h{lvl}>\n')
        elif t == 'para':
            out.append(f'<p>{runs_html(b["runs"])}</p>\n')
        elif t == 'li':
            # gather the list run (li blocks, with images attached to the item before them)
            j = i
            items = []
            while j < len(blocks) and blocks[j]['type'] in ('li', 'image'):
                if blocks[j]['type'] == 'image':
                    items[-1] = dict(items[-1], imgs=items[-1].get('imgs', []) + [blocks[j]])
                else:
                    items.append(blocks[j])
                j += 1
            out.append(list_html(items))
            # images attached to list items come after the run
            i = j
            continue
        elif t == 'table':
            rows = b['rows']
            texts = [[m.plain(c) for c in row] for row in rows]
            ws = col_widths(texts) or [PAGE_W]
            out.append('<table style="width:468pt">\n')
            for r, row in enumerate(rows):
                out.append('<tr>')
                for ci, c in enumerate(row):
                    st = f'width:{ws[ci]}pt' + (';background-color:#efefef' if r == 0 else '')
                    out.append(f'<td style="{st}">{runs_html(c, header=(r == 0))}</td>')
                out.append('</tr>\n')
            out.append('</table>\n')
        elif t == 'image':
            out.append(img_html(b))
        i += 1
    return ''.join(out)


def list_html(items):
    # build nested lists; images inside a run are emitted after the containing top-level item closes
    out = []
    stack = []  # (level, tag)
    pend_imgs = []
    for it in items:
        lvl = it['level']
        tag = 'ol' if it['ordered'] else 'ul'
        while stack and stack[-1][0] > lvl:
            out.append('</li></' + stack[-1][1] + '>')
            stack.pop()
        if stack and stack[-1][0] == lvl:
            out.append('</li>')
            if stack[-1][1] != tag:
                out.append('</' + stack[-1][1] + '><' + tag + '>')
                stack[-1] = (lvl, tag)
        else:
            out.append('<' + tag + '>')
            stack.append((lvl, tag))
        out.append('<li>' + runs_html(it['runs']) + ''.join(inline_img(b, lvl) for b in it.get('imgs', [])))
    while stack:
        out.append('</li></' + stack[-1][1] + '>')
        stack.pop()
    return ''.join(out) + '\n'


def load_dims(parts):
    global DIMS
    cache = os.path.join(os.path.dirname(__file__), 'dims.json')
    if os.path.exists(cache):
        DIMS = json.load(open(cache))
    for p in parts:
        for b in part_blocks(p):
            if b['type'] == 'image' and b['file'] not in DIMS:
                o = subprocess.run(['sips', '-g', 'pixelWidth', '-g', 'pixelHeight', b['path']], capture_output=True, text=True).stdout
                w = int(re.search(r'pixelWidth: (\d+)', o).group(1)); h = int(re.search(r'pixelHeight: (\d+)', o).group(1))
                DIMS[b['file']] = (w, h)
    json.dump(DIMS, open(cache, 'w'))


ALL = ['es', 's1n', 's1m', 's2n', 's2m', 's3n', 's3m', 's4n', 's4m', 's5n', 's5m', 'rm']

if __name__ == '__main__':
    outp = sys.argv[1]
    parts = sys.argv[2:] or ALL
    load_dims(parts)
    body = [cover_html()]
    if parts == ALL:
        body.append('<p style="margin:0">[Table of contents]</p>\n')
    for p in parts:
        body.append(part_html(p))
    doc = ('<!DOCTYPE html>\n<html><head><meta charset="utf-8"><title>NITA Website Audit and Digital Optimization Assessment</title>'
           '<style>' + CSS + '</style></head><body>\n' + ''.join(body) + '</body></html>\n')
    open(outp, 'w', encoding='utf-8').write(doc)
    print('bytes', len(doc.encode()))
