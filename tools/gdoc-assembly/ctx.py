import json,sys
b=json.load(open(sys.argv[1]))['content']['tabs'][0]['documentTab']['body']['content']
t=lambda e:''.join(x.get('textRun',{}).get('content','') for x in e['paragraph']['elements'])
def lab(e):
  if 'table' in e: return 'TABLE'
  if 'paragraph' not in e: return '?'
  p=e['paragraph'];s=p['paragraphStyle']
  return f"{'B' if p.get('bullet') else '-'} {s.get('namedStyleType','')[:4]} ind={s.get('indentStart',{}).get('magnitude')} {t(e)[:50]!r}"
for i,e in enumerate(b):
  if 'table' in e:
    p,pp=b[i-1],b[i-2]
    if 'paragraph' in p and 'paragraph' in pp and pp['paragraph'].get('bullet') and not p['paragraph'].get('bullet'):
      print('==',e['startIndex']);print('  prev',lab(p))
      for x in b[i+1:i+5]: print('  ',lab(x))
