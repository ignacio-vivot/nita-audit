"""Build update_doc request batches for one part chunk.

  python3 build.py plan PART               -> chunk plan
  python3 build.py chunk PART N START REV  -> writes out/PART-N.json (+ .expect.json)
PART: es | s1n s1m s2n s2m ... s5m | rm
"""
import sys, os, json, re
import mdparse as m
from emit import Emitter, u16

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'out')
os.makedirs(OUT, exist_ok=True)
LIMIT = int(os.environ.get('LIMIT', '30000'))

SECTIONS = {1: ('01-accessibility-ada', 'Accessibility & ADA'), 2: ('02-seo', 'Search Engine Optimization (SEO)'),
            3: ('03-aeo', 'Answer Engine Optimization (AEO)'), 4: ('04-geo', 'Generative Engine Optimization (GEO)'),
            5: ('05-ux', 'User Experience (UX)')}


def part_blocks(part):
    if part == 'es':
        return m.parse_file('00-executive-summary.md', 0)
    if part == 'rm':
        return m.parse_file('06-recommendations-and-roadmap.md', 0)
    n, site = int(part[1]), part[2]
    folder, title = SECTIONS[n]
    f = f'{folder}/' + ('nita-illinois-gov.md' if site == 'n' else 'mytransitbenefit-com.md')
    blocks = m.parse_file(f, 1)
    if site == 'n':
        blocks = [{'type': 'cover', 'num': n, 'title': title}] + blocks
    return blocks


def emit_blocks(em, blocks, first_in_part):
    first_heading_done = not first_in_part
    for b in blocks:
        t = b['type']
        if t == 'cover':
            em.para([('SECTION %d' % b['num'], frozenset())], kind='cover_label')
            em.para([(b['title'], frozenset())], kind='heading', level=1, cover=True)
            em.para([('nita.illinois.gov and mytransitbenefit.com', frozenset())], kind='cover_sites')
        elif t == 'heading':
            pb = not first_heading_done
            first_heading_done = True
            em.para(b['runs'], kind='heading', level=b['level'], finding=b['finding'], page_break=pb)
        elif t == 'para':
            em.para(b['runs'], kind='para')
        elif t == 'li':
            runs = ([('\t' * b['level'], frozenset())] if b['level'] else []) + b['runs']
            em.para(runs, kind='li', level=b['level'], ordered=b['ordered'])
        elif t == 'table':
            em.table(b['rows'])
        elif t == 'image':
            em.image(b['file'])


def chunks(part):
    blocks = part_blocks(part)
    # split points: before headings (never before a table)
    cuts = [0]
    est = 0
    sizes = []
    def size_of(bs):
        em = Emitter(100000, images={x['file']: 'X' * 33 for x in bs if x['type'] == 'image'},
                     dims={x['file']: (1000, 800) for x in bs if x['type'] == 'image'})
        emit_blocks(em, bs, False)
        em.finish()
        return len(json.dumps(em.build('R' * 120), ensure_ascii=False, separators=(',', ':')))
    i = 0
    cur_start = 0
    out = []
    while cur_start < len(blocks):
        end = cur_start + 1
        best = None
        while end <= len(blocks):
            if end == len(blocks) or (blocks[end]['type'] == 'heading'):
                sz = size_of(blocks[cur_start:end])
                if sz <= LIMIT or best is None:
                    best = (end, sz)
                if sz > LIMIT:
                    break
            end += 1
        out.append((cur_start, best[0], best[1]))
        cur_start = best[0]
    return blocks, out


def main():
    cmd, part = sys.argv[1], sys.argv[2]
    blocks, plan = chunks(part)
    if cmd == 'plan':
        for k, (a, b, sz) in enumerate(plan):
            imgs = [x['file'] for x in blocks[a:b] if x['type'] == 'image']
            h = next((m.plain(x['runs']) for x in blocks[a:b] if x['type'] == 'heading'), '')
            print(f'chunk {k}: blocks {a}-{b} size {sz} images {len(imgs)} first heading: {h[:70]}')
        return
    k, start, rev = int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
    a, b, _ = plan[k]
    bs = blocks[a:b]
    images = json.load(open(os.path.join(HERE, 'images.json'))) if os.path.exists(os.path.join(HERE, 'images.json')) else {}
    dims = json.load(open(os.path.join(HERE, 'dims.json'))) if os.path.exists(os.path.join(HERE, 'dims.json')) else {}
    em = Emitter(start, images=images, dims=dims)
    emit_blocks(em, bs, k == 0)
    em.finish()
    body = em.build(rev)
    if em.warn:
        print('WARNING', em.warn)
    js = json.dumps(body, ensure_ascii=False, separators=(',', ':'))
    open(os.path.join(OUT, f'{part}-{k}.json'), 'w').write(js)
    expect = []
    for p in em.paras:
        txt = p['text'].lstrip('\t') if p['kind'] == 'li' else p['text']
        expect.append({'start': p['start'], 'kind': p['kind'], 'text': txt, 'level': p.get('level'),
                       'finding': p.get('finding'), 'file': p.get('file')})
    tables = [{'start': t['start'], 'R': t['R'], 'C': t['C'], 'texts': t['texts']} for t in em.tables]
    json.dump({'start': start, 'end_final': em.cur, 'paras': expect, 'tables': tables,
               'fl': sum(1 for r in body['requests'] if 'createNamedRange' in r and r['createNamedRange']['name'].startswith('FL:')),
               'fh': sum(1 for r in body['requests'] if 'createNamedRange' in r and r['createNamedRange']['name'].startswith('FH:'))},
              open(os.path.join(OUT, f'{part}-{k}.expect.json'), 'w'), ensure_ascii=False)
    print('bytes', len(js.encode()), 'requests', len(body['requests']), 'final index (pre-bullets/images)', em.cur)


if __name__ == '__main__':
    main()
