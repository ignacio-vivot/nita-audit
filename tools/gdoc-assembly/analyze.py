import json,sys,re,collections
d=json.load(open(sys.argv[1]))['content']
print('rev',d['revisionId'])
tab=d['tabs'][0]['documentTab']
body=tab['body']['content']
print('inlineObjects',len(tab.get('inlineObjects',{})))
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
walk(body)
st=collections.Counter(p['paragraphStyle'].get('namedStyleType') for _,_,p,_,_ in paras)
print(st)
h4=[(s,t.strip()) for s,e,p,t,_ in paras if p['paragraphStyle'].get('namedStyleType')=='HEADING_4']
fh=[x for x in h4 if re.match(r'(A11Y|SEO|AEO|GEO|UX)-(NITA|MTB)-\d+',x[1])]
print('H4',len(h4),'finding H4',len(fh),'nita',sum('-NITA-' in t for _,t in fh),'mtb',sum('-MTB-' in t for _,t in fh))
# heading ids
hid={p['paragraphStyle'].get('headingId'):t.strip() for s,e,p,t,_ in paras if p['paragraphStyle'].get('headingId')}
bm=collections.Counter(); links=collections.Counter(); bad=[]
for s,e,p,t,_ in paras:
    for el in p['elements']:
        l=el.get('textRun',{}).get('textStyle',{}).get('link')
        if l:
            k=tuple(sorted(l.keys())); links[k]+=1
            if 'headingId' in l and l['headingId'] not in hid: bad.append(l)
            if 'bookmarkId' in l: bm[l['bookmarkId']]+=1
            if 'url' in l and l['url'].startswith('#'): bad.append(l)
print('link kinds',links)
print('bad',len(bad),bad[:3])
imgs=sum(1 for s,e,p,t,_ in paras for el in p['elements'] if 'inlineObjectElement' in el)
print('inline image elements',imgs)
# named ranges/bookmarks
print('bookmarks? keys',[k for k in tab.keys()])
fid=[re.search(r'Finding ID:\s*(\S+)',t).group(1) for s,e,p,t,_ in paras if re.search(r'Finding ID:',t)]
print('Finding ID lines',len(fid),'nita',sum('-NITA-' in x for x in fid),'mtb',sum('-MTB-' in x for x in fid),'unique',len(set(fid)))
bids=collections.Counter()
for s,e,p,t,_ in paras:
    for el in p['elements']:
        l=el.get('textRun',{}).get('textStyle',{}).get('link')
        if l and 'bookmark' in l: bids[l['bookmark']['id']]+=1
print('distinct bookmark targets',len(bids))
caps=[t.strip() for s,e,p,t,_ in paras if re.fullmatch(r'[\w.-]+\.(png|jpg)\s*',t.strip()+' ')]
print('caption-only paras',len(caps))
full=''.join(t for *_,t,_ in paras)
for w in ['evidence/','.md','[Table of contents]','Argentina','  ']:
    print(repr(w),full.count(w))
# H1/H2 list
for s,e,p,t,_ in paras:
    if p['paragraphStyle'].get('namedStyleType') in ('HEADING_1','HEADING_2','TITLE','SUBTITLE'): print(s,p['paragraphStyle']['namedStyleType'],t.strip()[:70])
