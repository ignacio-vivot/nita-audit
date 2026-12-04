import json,re,os,sys
import mdparse as m
from docload import load
def md_tables():
    out=[]
    for f in m.FILES:
        lines=open(os.path.join(m.AUDIT,f),encoding='utf-8').read().split('\n')
        i=0
        while i<len(lines):
            if re.match(r'^ +\|',lines[i]):
                rows=[]; start=i
                while i<len(lines) and re.match(r'^ +\|',lines[i]):
                    row=lines[i].strip()
                    if not re.fullmatch(r'[\s:|-]+',row):
                        cells=re.split(r'(?<!\\)\|',row)[1:-1]
                        rows.append([m.inline(c.strip(),f,f'{f}:{i+1}')[0] for c in cells])
                    i+=1
                assert all(len(r)==len(rows[0]) for r in rows),(f,start)
                out.append({'file':f,'line':start+1,'rows':rows})
            else: i+=1
    return out
def doc_groups(fn):
    d=json.load(open(fn))['content']; body=d['tabs'][0]['documentTab']['body']['content']
    groups=[];cur=[]
    for k,c in enumerate(body):
        if 'paragraph' in c:
            t=''.join(e.get('textRun',{}).get('content','') for e in c['paragraph']['elements'])
            if t.lstrip().startswith('|'):
                cur.append((k,c,t)); continue
        if cur: groups.append(cur); cur=[]
    return d,body,groups
norm=lambda s: re.sub(r'[\s|\\]','',s)
if __name__=='__main__':
    T=md_tables(); d,body,G=doc_groups(sys.argv[1])
    print(len(T),len(G))
    bad=0
    for t,g in zip(T,G):
        mdtxt=''.join(norm(''.join(x for x,_ in c)) for r in t['rows'] for c in r)
        dtxt=''.join(norm(x[2]) for x in g if not set(x[2].strip())<=set('|-: '))
        if mdtxt!=dtxt:
            bad+=1; print('MISMATCH',t['file'],t['line']); 
            import difflib
            for i,(a,b) in enumerate(zip(mdtxt,dtxt)):
                if a!=b: print(mdtxt[i-30:i+30]); print(dtxt[i-30:i+30]); break
    print('mismatch',bad)
    for t in T: print(t['file'],t['line'],len(t['rows']),'x',len(t['rows'][0]))
