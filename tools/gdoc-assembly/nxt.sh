#!/bin/bash
# usage: nxt.sh SAVEDREAD N
cp "$1" newdoc$2.json && python3 fixtables.py newdoc$2.json tb.json 27000 >fx.log; head -c 300 fx.log; grep -v '^\[' fx.log | tail -n +2
python3 - <<'P'
import json
r=json.load(open('tb.json'))
s=json.dumps(r,ensure_ascii=False)
if len(s)<=27000:
    json.dump(r,open('tbA.json','w'),ensure_ascii=False); open('tbB.json','w').write('[]')
else:
    ins=[i for i,x in enumerate(r) if 'insertText' in x]; best=None
    for i in ins:
        if len(json.dumps(r[:i],ensure_ascii=False))<27000: best=i
    json.dump(r[:best],open('tbA.json','w'),ensure_ascii=False); json.dump(r[best:],open('tbB.json','w'),ensure_ascii=False)
print('B bytes',len(open('tbB.json').read()))
P
