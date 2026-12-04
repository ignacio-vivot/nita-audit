import json,sys
from docload import load
d,tab,paras=load(sys.argv[1])
print('rev',d['revisionId'])
want={(r['updateTextStyle']['range']['startIndex'],r['updateTextStyle']['range']['endIndex']):r['updateTextStyle']['textStyle']['link']['headingId'] for r in json.load(open('lreq.json'))}
runs={}
for s,e,p,t,it in paras:
    for el in p['elements']:
        tr=el.get('textRun')
        if tr and 'link' in tr.get('textStyle',{}): runs[el['startIndex']]=(el['endIndex'],tr['textStyle']['link'])
ok=bad=bm=0
for (s,e),h in want.items():
    # walk runs covering s..e
    i=s; good=True; isbm=False
    while i<e:
        if i not in runs: good=False;break
        ee,l=runs[i]
        if 'bookmark' in l: isbm=True
        if (l.get('headingId') or l.get('heading',{}).get('id'))!=h: good=False
        i=ee
    if good: ok+=1
    elif isbm: bm+=1
    else: bad+=1; print('BAD',s,e,h,runs.get(s))
print('ok',ok,'still bookmark',bm,'bad',bad,'bookmark runs total',sum(1 for v in runs.values() if 'bookmark' in v[1]))
