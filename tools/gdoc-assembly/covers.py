import json,sys
from docload import load
d,tab,paras=load(sys.argv[1])
for i,(s,e,p,t,tb) in enumerate(paras[:14]):
    print(s,e,json.dumps(p['paragraphStyle'])[:300],'|',t.strip()[:50])
print('---')
for i,(s,e,p,t,tb) in enumerate(paras):
    if t.startswith('SECTION ') or t.strip()=='nita.illinois.gov and mytransitbenefit.com':
        print(s,e,json.dumps(p['paragraphStyle'])[:200],'|',t.strip())
