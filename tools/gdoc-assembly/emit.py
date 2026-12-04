"""Turn parsed blocks into Google Docs batchUpdate requests, appended at the doc end.

Usage from build.py. Coordinates: UTF-16 code units.
"""
import json, math, re
ID_RE = re.compile(r'(A11Y|SEO|AEO|GEO|UX)-(NITA|MTB)-\d{3}')

DARK_BLUE = {'red': 0.07058824, 'green': 0.18039216, 'blue': 0.32941177}
GRAY = {'red': 0.4, 'green': 0.4, 'blue': 0.4}
LINK_BLUE = {'red': 0.06666667, 'green': 0.33333334, 'blue': 0.8}
HEADER_FILL = {'red': 0.9372549, 'green': 0.9372549, 'blue': 0.9372549}
MONO = 'Roboto Mono'
PAGE_W = 468.0
IMG_MAX_H = 420.0


def u16(s):
    return len(s.encode('utf-16-le')) // 2


def rng(a, b):
    return {'startIndex': a, 'endIndex': b}


def color(c):
    return {'color': {'rgbColor': c}}


class Emitter:
    def __init__(self, start, images=None, dims=None):
        self.cur = start          # index of the final (empty) paragraph
        self.start = start
        self.pending = []         # list of (text_with_newline, para_record)
        self.inserts = []         # phase-1 requests
        self.paras = []           # records: dict(start, end, kind, ...)
        self.tables = []
        self.images = images or {}
        self.dims = dims or {}
        self.expect = []          # expected paragraphs for verification
        self.after_table = False
        self.warn = None

    # ---------------------------------------------------------------- phase 1
    def _queue(self, text, rec):
        off = sum(u16(t) for t, _ in self.pending)
        rec['start'] = self.cur + off
        rec['end'] = rec['start'] + u16(text) + 1
        rec['text'] = text
        if self.after_table:
            rec['after_table'] = True
            self.after_table = False
        self.pending.append((text + '\n', rec))
        self.paras.append(rec)

    def _flush(self, keep_last_newline=True):
        if not self.pending:
            return
        s = ''.join(t for t, _ in self.pending)
        if not keep_last_newline:
            s = s[:-1]
        self.inserts.append({'insertText': {'location': {'index': self.cur}, 'text': s}})
        self.cur += u16(s)
        self.pending = []

    def para(self, runs, kind='para', **kw):
        text = ''.join(t for t, _ in runs)
        rec = dict(kind=kind, runs=runs, **kw)
        self._queue(text, rec)
        return rec

    def table(self, rows):
        R, C = len(rows), len(rows[0])
        if self.pending:
            self._flush(keep_last_newline=False)
            T = self.cur  # newline of the last paragraph (now the final paragraph's newline)
            self.paras[-1]['before_table'] = True
        else:
            T = self.cur
            self.warn = 'table without preceding paragraph in chunk'
        self.inserts.append({'insertTable': {'rows': R, 'columns': C, 'location': {'index': T}}})
        base = lambda r, c: T + 4 + r * (2 * C + 1) + 2 * c
        texts = [[''.join(t for t, _ in cell) for cell in row] for row in rows]
        for r in range(R - 1, -1, -1):
            for c in range(C - 1, -1, -1):
                if texts[r][c]:
                    self.inserts.append({'insertText': {'location': {'index': base(r, c)}, 'text': texts[r][c]}})
        # final positions
        acc = 0
        cells = []
        for r in range(R):
            for c in range(C):
                st = base(r, c) + acc
                cells.append(dict(r=r, c=c, start=st, end=st + u16(texts[r][c]) + 1, runs=rows[r][c], text=texts[r][c]))
                acc += u16(texts[r][c])
        tstart = T + 1
        tend = T + 2 + R * (2 * C + 1) + acc  # exclusive end of table element
        self.tables.append(dict(start=tstart, end=tend, R=R, C=C, cells=cells, texts=texts))
        self.cur = T + 3 + R * (2 * C + 1) + acc
        self.after_table = True
        self.expect.append(('TABLE', R, C, texts))

    def image(self, fname):
        rec = self._queue_img(fname)

    def _queue_img(self, fname):
        rec = dict(kind='image', runs=[], file=fname)
        self._queue('', rec)
        cap = dict(kind='caption', runs=[(fname, frozenset())])
        self._queue(fname, cap)
        return rec

    def finish(self):
        self._flush(keep_last_newline=True)

    # ---------------------------------------------------------------- phase 2/3
    def build(self, revision):
        reqs = list(self.inserts)
        styles = []
        named = []
        # paragraph-level
        body_ranges = []
        prev = None
        for i, p in enumerate(self.paras):
            k = p['kind']
            a, b = p['start'], p['end']
            if k == 'heading':
                ps = {'namedStyleType': 'HEADING_%d' % p['level']}
                fields = ['namedStyleType']
                if p.get('page_break'):
                    ps['pageBreakBefore'] = True
                    fields.append('pageBreakBefore')
                if p.get('cover'):
                    ps['spaceBelow'] = {'magnitude': 12, 'unit': 'PT'}
                    fields.append('spaceBelow')
                styles.append({'updateParagraphStyle': {'range': rng(a, b), 'paragraphStyle': ps, 'fields': ','.join(fields)}})
            elif k == 'cover_label':
                styles.append({'updateParagraphStyle': {'range': rng(a, b), 'paragraphStyle': {
                    'pageBreakBefore': True, 'spaceAbove': {'magnitude': 150, 'unit': 'PT'}, 'spaceBelow': {'magnitude': 10, 'unit': 'PT'}},
                    'fields': 'pageBreakBefore,spaceAbove,spaceBelow'}})
            elif k == 'cover_sites':
                styles.append({'updateParagraphStyle': {'range': rng(a, b), 'paragraphStyle': {
                    'namedStyleType': 'SUBTITLE', 'spaceBelow': {'magnitude': 0, 'unit': 'PT'},
                    'borderBottom': {'color': color(DARK_BLUE), 'dashStyle': 'SOLID', 'padding': {'magnitude': 14, 'unit': 'PT'}, 'width': {'magnitude': 1.5, 'unit': 'PT'}}},
                    'fields': 'namedStyleType,spaceBelow,borderBottom'}})
            elif k == 'image':
                styles.append({'updateParagraphStyle': {'range': rng(a, b), 'paragraphStyle': {
                    'alignment': 'CENTER', 'keepWithNext': True, 'spaceAbove': {'magnitude': 4, 'unit': 'PT'}},
                    'fields': 'alignment,keepWithNext,spaceAbove'}})
            elif k == 'caption':
                styles.append({'updateParagraphStyle': {'range': rng(a, b), 'paragraphStyle': {
                    'alignment': 'CENTER', 'spaceAbove': {'magnitude': 2, 'unit': 'PT'}, 'spaceBelow': {'magnitude': 10, 'unit': 'PT'}},
                    'fields': 'alignment,spaceAbove,spaceBelow'}})
                styles.append({'updateTextStyle': {'range': rng(a, b - 1), 'textStyle': {
                    'italic': True, 'fontSize': {'magnitude': 9, 'unit': 'PT'}, 'foregroundColor': color(GRAY)},
                    'fields': 'italic,fontSize,foregroundColor'}})
            if k in ('para', 'li'):
                if body_ranges and body_ranges[-1][1] == a:
                    body_ranges[-1][1] = b
                else:
                    body_ranges.append([a, b])
            if p.get('after_table') and k in ('para', 'li', 'image', 'caption'):
                styles.append({'updateParagraphStyle': {'range': rng(a, b), 'paragraphStyle': {
                    'spaceAbove': {'magnitude': 8, 'unit': 'PT'}}, 'fields': 'spaceAbove'}})
        for a, b in body_ranges:
            styles.append({'updateParagraphStyle': {'range': rng(a, b), 'paragraphStyle': {
                'spaceBelow': {'magnitude': 8, 'unit': 'PT'}}, 'fields': 'spaceBelow'}})
        # text-level
        def runs_styles(runs, pos, in_heading=False, in_table=False, header=False):
            for t, s in runs:
                n = u16(t)
                if n == 0:
                    continue
                ts, fields = {}, []
                if 'b' in s and not header:
                    ts['bold'] = True; fields.append('bold')
                if 'i' in s:
                    ts['italic'] = True; fields.append('italic')
                if 'code' in s:
                    ts['weightedFontFamily'] = {'fontFamily': MONO}; fields.append('weightedFontFamily')
                for x in s:
                    if isinstance(x, tuple) and x[0] == 'url':
                        ts['link'] = {'url': x[1]}
                        fields.append('link')
                    if isinstance(x, tuple) and x[0] == 'fl' and not ID_RE.fullmatch(t):
                        named.append({'createNamedRange': {'name': 'FL:' + x[1], 'range': rng(pos, pos + n)}})
                if fields:
                    styles.append({'updateTextStyle': {'range': rng(pos, pos + n), 'textStyle': ts, 'fields': ','.join(fields)}})
                pos += n
        for p in self.paras:
            if p['kind'] in ('para', 'li', 'heading'):
                runs_styles(p['runs'], p['start'], in_heading=p['kind'] == 'heading')
            if p.get('cover'):
                styles.append({'updateTextStyle': {'range': rng(p['start'], p['end'] - 1), 'textStyle': {
                    'bold': True, 'fontSize': {'magnitude': 30, 'unit': 'PT'}, 'foregroundColor': color(DARK_BLUE)},
                    'fields': 'bold,fontSize,foregroundColor'}})
            if p['kind'] == 'cover_label':
                styles.append({'updateTextStyle': {'range': rng(p['start'], p['end'] - 1), 'textStyle': {
                    'bold': True, 'fontSize': {'magnitude': 10, 'unit': 'PT'}, 'foregroundColor': color(DARK_BLUE)},
                    'fields': 'bold,fontSize,foregroundColor'}})
        for t in self.tables:
            loc = {'index': t['start']}
            for cell in t['cells']:
                runs_styles(cell['runs'], cell['start'], in_table=True, header=cell['r'] == 0)
                if cell['r'] == 0 and cell['text']:
                    styles.append({'updateTextStyle': {'range': rng(cell['start'], cell['end'] - 1), 'textStyle': {'bold': True}, 'fields': 'bold'}})
            styles.append({'updateTableCellStyle': {'tableRange': {'tableCellLocation': {'tableStartLocation': loc, 'rowIndex': 0, 'columnIndex': 0},
                'rowSpan': 1, 'columnSpan': t['C']}, 'tableCellStyle': {'backgroundColor': color(HEADER_FILL)}, 'fields': 'backgroundColor'}})
            # column widths
            widths = col_widths(t['texts'])
            if widths:
                for ci, w in enumerate(widths):
                    styles.append({'updateTableColumnProperties': {'tableStartLocation': loc, 'columnIndices': [ci],
                        'tableColumnProperties': {'widthType': 'FIXED_WIDTH', 'width': {'magnitude': w, 'unit': 'PT'}}, 'fields': 'widthType,width'}})
        styles = [s for s in styles if s]
        # phase 3: bottom-up bullets and images
        ops = []
        runs_ = []
        for p in self.paras:
            if p['kind'] == 'li':
                if runs_ and runs_[-1]['end'] == p['start'] and not (p['level'] == 0 and runs_[-1]['ordered'] != p['ordered']):
                    runs_[-1]['end'] = p['end']
                else:
                    runs_.append(dict(start=p['start'], end=p['end'], ordered=p['ordered']))
        for r in runs_:
            ops.append((r['start'], {'createParagraphBullets': {'range': rng(r['start'], r['end']),
                'bulletPreset': 'NUMBERED_DECIMAL_ALPHA_ROMAN' if r['ordered'] else 'BULLET_DISC_CIRCLE_SQUARE'}}))
        for p in self.paras:
            if p['kind'] == 'image':
                fid = self.images[p['file']]
                w, h = self.dims[p['file']]
                sc = min(PAGE_W / w, IMG_MAX_H / h, 0.75)
                ops.append((p['start'], {'insertInlineImage': {'uri': 'https://drive.google.com/uc?export=view&id=' + fid,
                    'location': {'index': p['start']}, 'objectSize': {
                        'width': {'magnitude': round(w * sc, 1), 'unit': 'PT'}, 'height': {'magnitude': round(h * sc, 1), 'unit': 'PT'}}}}))
        ops.sort(key=lambda x: -x[0])
        reqs += styles + named + [o for _, o in ops]
        return {'requests': reqs, 'writeControl': {'requiredRevisionId': revision}}


def col_widths(texts):
    C = len(texts[0])
    if C < 2:
        return None
    lens = []
    for c in range(C):
        L = [len(r[c]) for r in texts]
        mx = max(L)
        avg = sum(L) / len(L)
        lens.append(max(min(mx, 14), 0.5 * mx + 0.5 * avg))
    ws = [max(l, 6) ** 0.85 for l in lens]
    tot = sum(ws)
    w = [PAGE_W * x / tot for x in ws]
    # minimum width from the longest word in each column
    mins = []
    for c in range(C):
        longest = max((len(wd) for r in texts for wd in r[c].split()), default=4)
        mins.append(min(max(longest * 6.2 + 12, 36), 160))
    for _ in range(5):
        short = [i for i in range(C) if w[i] < mins[i]]
        if not short:
            break
        need = sum(mins[i] - w[i] for i in short)
        for i in short:
            w[i] = mins[i]
        others = [i for i in range(C) if i not in short]
        ot = sum(w[i] for i in others)
        for i in others:
            w[i] -= need * w[i] / ot
    return [round(x, 1) for x in w]
