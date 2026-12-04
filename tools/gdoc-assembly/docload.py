import json
def load(fn):
    d=json.load(open(fn))['content']
    tab=d['tabs'][0]['documentTab']
    paras=[]
    def walk(cs,intable=False):
        for c in cs:
            if 'paragraph' in c:
                p=c['paragraph']; txt=''.join(e.get('textRun',{}).get('content','') for e in p['elements'])
                paras.append((c['startIndex'],c['endIndex'],p,txt,intable))
            elif 'table' in c:
                for r in c['table']['tableRows']:
                    for cell in r['tableCells']:
                        walk(cell['content'],True)
    walk(tab['body']['content'])
    return d,tab,paras
