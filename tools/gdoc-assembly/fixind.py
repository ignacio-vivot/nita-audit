import json,sys
c=json.load(open(sys.argv[1]))['content'];b=c['tabs'][0]['documentTab']['body']['content']
t=lambda e:''.join(x.get('textRun',{}).get('content','') for x in e['paragraph']['elements'])
def plain(e): return 'paragraph' in e and not e['paragraph'].get('bullet') and not e['paragraph']['paragraphStyle'].get('namedStyleType','').startswith('HEAD')
def stop(e): return 'paragraph' in e and not plain(e)
ev=set();nest=set();ind=set();rep=[]
for i,e in enumerate(b):
  if 'table' not in e: continue
  j=i-1
  while j>0 and (plain(b[j]) or 'table' in b[j]): j-=1
  if not ('paragraph' in b[j] and b[j]['paragraph'].get('bullet')): continue
  first=j+1
  if first==i: continue
  ft=t(b[first])
  if ft.startswith(('Areas checked','A recommendation can have')): continue
  k=i+1
  while k<len(b) and (plain(b[k]) or 'table' in b[k]): k+=1
  if ft.startswith("The sample represents"): continue
  if ft.startswith('Evidence:'): ev.add(first); st=first+1
  elif ft[:1].islower(): nest.add(first); st=first+1
  else: st=first
  rep.append((e['startIndex'],ft[:30]))
  for x in range(st,k):
    if 'paragraph' in b[x]: ind.add(x)
  rep.append((e['startIndex'],k-first-1))
R=[]
for x in sorted(ev):
  s,en=b[x]['startIndex'],b[x]['endIndex']-1
  R.append({"createParagraphBullets":{"range":{"startIndex":s,"endIndex":en},"bulletPreset":"BULLET_DISC_CIRCLE_SQUARE"}})
  R.append({"updateParagraphStyle":{"range":{"startIndex":s,"endIndex":en},"paragraphStyle":{"indentStart":{"magnitude":30,"unit":"PT"},"indentFirstLine":{"magnitude":12,"unit":"PT"}},"fields":"indentStart,indentFirstLine"}})
for x in sorted(ind):
  s,en=b[x]['startIndex'],b[x]['endIndex']-1
  if en<=s: en=s+1 if b[x]['endIndex']>s else s
  R.append({"updateParagraphStyle":{"range":{"startIndex":s,"endIndex":max(en,s+1)},"paragraphStyle":{"indentStart":{"magnitude":30,"unit":"PT"},"indentFirstLine":{"magnitude":30,"unit":"PT"}},"fields":"indentStart,indentFirstLine"}})
N=[]
for x in sorted(nest,reverse=True):
  s0,en=b[x]['startIndex'],b[x]['endIndex']-1
  N+= [{"insertText":{"location":{"index":s0},"text":"\t"}},{"createParagraphBullets":{"range":{"startIndex":s0,"endIndex":en+1},"bulletPreset":"BULLET_DISC_CIRCLE_SQUARE"}}]
json.dump(N,open('nest.json','w'))
for r in rep: print(r)
print(c['revisionId'],len(ev),len(ind),len(json.dumps(R)))
json.dump(R,open('ind.json','w'),separators=(',',':'))
