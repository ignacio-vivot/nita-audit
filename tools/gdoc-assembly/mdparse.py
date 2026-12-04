"""Parse and clean the audit Markdown deliverables for Google Docs assembly.

Produces a block list per part. Each block:
  {'type': 'heading', 'level': n, 'runs': [...], 'finding': ID or None}
  {'type': 'para', 'runs': [...]}
  {'type': 'li', 'level': n, 'ordered': bool, 'runs': [...]}
  {'type': 'table', 'rows': [[runs, ...], ...]}
  {'type': 'image', 'file': name, 'path': repo path}
Runs: (text, style) with style a frozenset of: 'b', 'i', 'code', ('url', u), ('fl', ID)
"""
import os, re, sys, unicodedata

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
AUDIT = os.path.join(ROOT, 'docs/audit')
FILES = ['00-executive-summary.md'] + [
    f'{s}/{site}' for s in ['01-accessibility-ada', '02-seo', '03-aeo', '04-geo', '05-ux']
    for site in ['nita-illinois-gov.md', 'mytransitbenefit-com.md']] + ['06-recommendations-and-roadmap.md']


def slugify(text):
    # GitHub-style anchor
    t = text.strip().lower()
    out = []
    for ch in t:
        if ch == ' ':
            out.append('-')
        elif ch == '-' or ch == '_':
            out.append(ch)
        elif unicodedata.category(ch)[0] in 'LN':
            out.append(ch)
        # else dropped
    return ''.join(out)


def heading_plain(md):
    # strip inline markdown for slug purposes
    s = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', md)
    s = s.replace('`', '').replace('**', '').replace('*', '')
    return s


def build_heading_map():
    """(file, slug) -> {'text', 'level', 'finding'}"""
    hmap = {}
    for f in FILES:
        lines = open(os.path.join(AUDIT, f), encoding='utf-8').read().split('\n')
        seen = {}
        for i, line in enumerate(lines):
            m = re.match(r'^(#{1,6}) (.*)$', line)
            if not m:
                continue
            text = m.group(2).strip()
            base = slugify(heading_plain(text))
            n = seen.get(base, 0)
            slug = base if n == 0 else f'{base}-{n}'
            seen[base] = n + 1
            finding = None
            for j in range(i + 1, min(i + 6, len(lines))):
                mm = re.match(r'^- \*\*Finding ID:\*\* `?([A-Z0-9]+-[A-Z]+-\d{3})`?', lines[j])
                if mm:
                    finding = mm.group(1)
                    break
                if lines[j].startswith('#'):
                    break
            hmap[(f, slug)] = {'text': text, 'level': len(m.group(1)), 'finding': finding}
    return hmap


HMAP = build_heading_map()


def resolve(cur_file, target):
    """Classify link target. Returns (kind, value)."""
    if re.match(r'^(https?|mailto):', target):
        return ('url', target)
    path, _, anchor = target.partition('#')
    if path == '':
        f = cur_file
    else:
        f = os.path.normpath(os.path.join(os.path.dirname(cur_file), path))
    if f in FILES and anchor:
        h = HMAP.get((f, anchor))
        if h is None:
            raise ValueError(f'unresolved anchor {target} in {cur_file}')
        if h['finding']:
            return ('finding', h['finding'])
        return ('repo', target)
    if re.search(r'\.(png|jpe?g)$', path, re.I):
        return ('image', os.path.normpath(os.path.join(AUDIT, os.path.dirname(cur_file), path)))
    return ('repo', target)


# ---------------------------------------------------------------- inline tokens
LINK_RE = re.compile(r'\[((?:[^\[\]`]|`[^`]*`|\[[^\]]*\])*)\]\(([^()\s]+(?:\([^()\s]*\)[^()\s]*)*)\)')


def tokenize(s, cur_file):
    """Return items: ('c', ch) | ('code', text) | ('link', items, kind, value, rawtarget)"""
    items = []
    i = 0
    while i < len(s):
        ch = s[i]
        if ch == '\\' and i + 1 < len(s) and s[i + 1] in '\\`*_[]()#+-.!|<>':
            items.append(('c', s[i + 1]))
            i += 2
            continue
        if ch == '`':
            j = s.find('`', i + 1)
            if j == -1:
                raise ValueError('unclosed code span: ' + s)
            items.append(('code', s[i + 1:j]))
            i = j + 1
            continue
        if ch == '[':
            m = LINK_RE.match(s, i)
            if m:
                inner = tokenize(m.group(1), cur_file)
                kind, val = resolve(cur_file, m.group(2))
                items.append(('link', inner, kind, val, m.group(2)))
                i = m.end()
                continue
        items.append(('c', ch))
        i += 1
    return items


def is_removable(it):
    return it[0] == 'link' and it[2] in ('repo', 'image')


def link_text(it):
    return ''.join(x[1] if x[0] in ('c', 'code') else link_text(x) for x in it[1])


LOG = []

# Mixed parentheses whose remaining text only describes the evidence file: remove whole.
WHOLE = {
    ('01-accessibility-ada/mytransitbenefit-com.md', 270), ('02-seo/nita-illinois-gov.md', 126),
    ('02-seo/nita-illinois-gov.md', 152), ('02-seo/nita-illinois-gov.md', 184), ('02-seo/nita-illinois-gov.md', 204),
    ('02-seo/nita-illinois-gov.md', 232), ('02-seo/nita-illinois-gov.md', 243), ('02-seo/nita-illinois-gov.md', 270),
    ('02-seo/nita-illinois-gov.md', 282), ('02-seo/nita-illinois-gov.md', 304), ('02-seo/nita-illinois-gov.md', 389),
    ('02-seo/nita-illinois-gov.md', 424), ('02-seo/nita-illinois-gov.md', 542), ('02-seo/nita-illinois-gov.md', 644),
    ('02-seo/nita-illinois-gov.md', 668), ('02-seo/nita-illinois-gov.md', 692), ('02-seo/nita-illinois-gov.md', 703),
    ('02-seo/nita-illinois-gov.md', 714), ('02-seo/mytransitbenefit-com.md', 139), ('02-seo/mytransitbenefit-com.md', 178),
    ('02-seo/mytransitbenefit-com.md', 201), ('03-aeo/nita-illinois-gov.md', 204), ('04-geo/mytransitbenefit-com.md', 55),
    ('05-ux/nita-illinois-gov.md', 182), ('05-ux/nita-illinois-gov.md', 258),
}


def clean_parens(items, ctx):
    """Apply the evidence-link rules. Mutates/returns new list. Collects images."""
    images = [it[3] for it in items if it[0] == 'link' and it[2] == 'image']
    # nested links inside link text never contain images here
    changed = True
    while changed:
        changed = False
        # find innermost parentheses containing removable links
        stack = []
        for idx, it in enumerate(items):
            if it == ('c', '('):
                stack.append(idx)
            elif it == ('c', ')') and stack:
                a = stack.pop()
                content = items[a + 1:idx]
                if not any(is_removable(x) for x in content):
                    continue
                rest = [x for x in content if not is_removable(x)]
                rest_txt = ''.join(x[1] if x[0] in ('c', 'code') else '#' for x in rest)
                fl = tuple(ctx.rsplit(':', 1)); fl = (fl[0], int(fl[1]))
                if re.fullmatch(r'[\s,;]*(and[\s,;]*)?', rest_txt) or fl in WHOLE:
                    # whole parenthesis is evidence: remove with preceding spaces
                    s = a
                    while s > 0 and items[s - 1] == ('c', ' '):
                        s -= 1
                    removed = items[s:idx + 1]
                    LOG.append(('removed-paren', ctx, render_plain(removed)))
                    items = items[:s] + items[idx + 1:]
                    changed = True
                    break
                # mixed parenthesis: drop removable links adjacent to separators
                new = list(content)
                k = 0
                did = False
                while k < len(new):
                    if is_removable(new[k]):
                        # pattern: SEP ' ' LINK  where after LINK comes end or SEP
                        after = new[k + 1] if k + 1 < len(new) else None
                        before = ''.join(x[1] for x in new[max(0, k - 2):k] if x[0] == 'c')
                        if (after is None or after in (('c', ','), ('c', ';'))) and re.search(r'[,;] $', before):
                            LOG.append(('removed-link', ctx, render_plain(new[k - 2:k + 1])))
                            del new[k - 2:k + 1]
                            k -= 2
                            did = True
                            continue
                        # pattern: start LINK SEP ' '
                        if k == 0 and after in (('c', ','), ('c', ';')):
                            j = k + 2
                            while j < len(new) and new[j] == ('c', ' '):
                                j += 1
                            LOG.append(('removed-link', ctx, render_plain(new[k:j])))
                            del new[k:j]
                            did = True
                            continue
                    k += 1
                if did:
                    items = items[:a + 1] + new + items[idx:]
                    changed = True
                    break
    # remaining removable links -> plain text (recorded)
    out = []
    for it in items:
        if is_removable(it):
            LOG.append(('plain-link', ctx, link_text(it), it[4]))
            out.extend(it[1])
        elif it[0] == 'link' and it[2] in ('repo', 'image'):
            out.extend(it[1])
        else:
            out.append(it)
    return out, images


def render_plain(items):
    out = []
    for it in items:
        if it[0] == 'c':
            out.append(it[1])
        elif it[0] == 'code':
            out.append('`' + it[1] + '`')
        else:
            out.append('[' + link_text(it) + '](' + it[4] + ')')
    return ''.join(out)


def to_runs(items, base=frozenset()):
    """Turn items into runs handling ** and * markers."""
    runs = []
    style = set(base)
    n = len(items)
    i = 0
    buf = []

    def flush():
        if buf:
            runs.append((''.join(buf), frozenset(style)))
            buf.clear()

    def ch(k):
        return items[k][1] if 0 <= k < n and items[k][0] == 'c' else None

    while i < n:
        it = items[i]
        if it[0] == 'c':
            c = it[1]
            if c == '*' and ch(i + 1) == '*':
                flush()
                style ^= {'b'}
                i += 2
                continue
            if c == '*':
                prev, nxt = ch(i - 1), ch(i + 1)
                if 'i' not in style and nxt not in (None, ' ') and (prev is None or prev in ' (“"'):
                    # check a closing * exists
                    if any(items[k] == ('c', '*') for k in range(i + 1, n)):
                        flush(); style.add('i'); i += 1; continue
                if 'i' in style and prev not in (None, ' '):
                    flush(); style.discard('i'); i += 1; continue
            buf.append(c)
            i += 1
        elif it[0] == 'code':
            flush()
            runs.append((it[1], frozenset(style | {'code'})))
            i += 1
        else:
            flush()
            extra = set()
            if it[2] == 'url':
                extra.add(('url', it[3]))
            elif it[2] == 'finding':
                extra.add(('fl', it[3]))
            runs.extend(to_runs(it[1], frozenset(style | extra)))
            i += 1
    flush()
    if ({'b','i'} & style) != ({'b','i'} & set(base)):
        raise ValueError('unbalanced emphasis: ' + render_plain(items))
    # merge
    merged = []
    for t, s in runs:
        if merged and merged[-1][1] == s:
            merged[-1] = (merged[-1][0] + t, s)
        elif t:
            merged.append((t, s))
    return merged


def inline(s, cur_file, ctx):
    items = tokenize(s, cur_file)
    items, images = clean_parens(items, ctx)
    runs = to_runs(items)
    # tidy: collapse double spaces created by removal, space before punctuation
    return runs, images


def parse_file(f, heading_shift):
    lines = open(os.path.join(AUDIT, f), encoding='utf-8').read().split('\n')
    blocks = []
    i = 0
    list_stack = []  # (indent, content_col)
    while i < len(lines):
        line = lines[i]
        ctx = f'{f}:{i + 1}'
        if not line.strip():
            list_stack = []
            i += 1
            continue
        m = re.match(r'^(#{1,6}) (.*)$', line)
        if m:
            lvl = len(m.group(1))
            runs, imgs = inline(m.group(2), f, ctx)
            assert not imgs
            text = m.group(2).strip()
            slug_base = slugify(heading_plain(text))
            finding = None
            for (ff, sl), h in HMAP.items():
                if ff == f and h['text'] == text and h['finding']:
                    finding = h['finding']
            blocks.append({'type': 'heading', 'level': lvl + heading_shift, 'runs': runs, 'finding': finding, 'md': text})
            i += 1
            continue
        if line.startswith('|'):
            rows = []
            while i < len(lines) and lines[i].startswith('|'):
                row = lines[i].strip()
                cells = re.split(r'(?<!\\)\|', row)[1:-1]
                if not re.fullmatch(r'[\s:|-]+', row):
                    rows.append(cells)
                i += 1
            trows = []
            timgs = []
            for r, cells in enumerate(rows):
                tr = []
                for c in cells:
                    runs, imgs = inline(c.strip(), f, ctx)
                    timgs += imgs
                    tr.append(runs)
                trows.append(tr)
            ncol = len(trows[0])
            assert all(len(r) == ncol for r in trows), ctx
            blocks.append({'type': 'table', 'rows': trows})
            for p in timgs:
                blocks.append({'type': 'image', 'path': p, 'file': os.path.basename(p)})
            continue
        m = re.match(r'^( *)([-*]|\d+\.) (.*)$', line)
        if m:
            indent = len(m.group(1))
            while list_stack and list_stack[-1] > indent:
                list_stack.pop()
            if not list_stack or list_stack[-1] < indent:
                list_stack.append(indent)
            level = len(list_stack) - 1
            runs, imgs = inline(m.group(3), f, ctx)
            blocks.append({'type': 'li', 'level': level, 'ordered': m.group(2)[0].isdigit(), 'runs': runs})
            for p in imgs:
                blocks.append({'type': 'image', 'path': p, 'file': os.path.basename(p)})
            i += 1
            continue
        if line.startswith('    ') or line.startswith('>') or line.startswith('```'):
            raise ValueError('unsupported block at ' + ctx)
        # paragraph (single line in these files)
        runs, imgs = inline(line, f, ctx)
        blocks.append({'type': 'para', 'runs': runs})
        for p in imgs:
            blocks.append({'type': 'image', 'path': p, 'file': os.path.basename(p)})
        i += 1
    return blocks


def plain(runs):
    return ''.join(t for t, _ in runs)


if __name__ == '__main__':
    total_find = 0
    for f in FILES:
        shift = 0 if f.startswith('0') and '/' not in f else 1
        b = parse_file(f, shift)
        nf = sum(1 for x in b if x['type'] == 'heading' and x['finding'])
        ni = sum(1 for x in b if x['type'] == 'image')
        total_find += nf
        print(f, len(b), 'findings', nf, 'images', ni)
    print('total findings', total_find)
    kinds = {}
    for e in LOG:
        kinds[e[0]] = kinds.get(e[0], 0) + 1
    print(kinds)
