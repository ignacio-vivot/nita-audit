import json,sys
from docload import load
d,tab,paras=load(sys.argv[1])
R=[]
def rng(s,e): return {'startIndex':s,'endIndex':e}
blue={'color':{'rgbColor':{'red':0.07058824,'green':0.18039216,'blue':0.32941177}}}
border={'color':blue,'width':{'magnitude':1.5,'unit':'PT'},'padding':{'magnitude':14,'unit':'PT'},'dashStyle':'SOLID'}
pb=[]
for s,e,p,t,tb in paras:
    ns=p['paragraphStyle'].get('namedStyleType'); tt=t.strip()
    if tb: continue
    if tt=='[Table of contents]' or (ns=='HEADING_1' and tt in ('Executive summary','Recommendations and action roadmap')) or tt.startswith('SECTION ') and len(tt)<12 or (ns=='HEADING_2' and ' — ' in tt and tt.endswith(('nita.illinois.gov','mytransitbenefit.com'))):
        pb.append((s,e,tt))
for s,e,tt in pb:
    R.append({'updateParagraphStyle':{'range':rng(s,e),'paragraphStyle':{'pageBreakBefore':True},'fields':'pageBreakBefore'}})
cov=paras[:9]
R.append({'updateParagraphStyle':{'range':rng(cov[1][0],cov[1][1]),'paragraphStyle':{'namedStyleType':'TITLE'},'fields':'namedStyleType'}})
R.append({'updateParagraphStyle':{'range':rng(cov[2][0],cov[2][1]),'paragraphStyle':{'namedStyleType':'SUBTITLE'},'fields':'namedStyleType'}})
R.append({'updateParagraphStyle':{'range':rng(cov[1][0],cov[1][1]),'paragraphStyle':{'spaceAbove':{'magnitude':0,'unit':'PT'},'spaceBelow':{'magnitude':12,'unit':'PT'}},'fields':'spaceAbove,spaceBelow'}})
sites=[(s,e) for s,e,p,t,tb in paras if t.strip()=='nita.illinois.gov and mytransitbenefit.com' and not tb]
for s,e in sites:
    R.append({'updateParagraphStyle':{'range':rng(s,e),'paragraphStyle':{'borderBottom':border,'spaceAbove':{'magnitude':0,'unit':'PT'},'spaceBelow':{'magnitude':0,'unit':'PT'}},'fields':'borderBottom,spaceAbove,spaceBelow'}})
print(len(pb),'page breaks:',[x[2][:30] for x in pb])
print(len(sites),'sites lines')
body={'requests':R,'writeControl':{'requiredRevisionId':d['revisionId']}}
open('post.json','w').write(json.dumps(body,separators=(',',':')))
print(len(R),'requests')
