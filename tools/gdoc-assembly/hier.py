import json,sys
from docload import load
d,tab,paras=load(sys.argv[1])
def rgb(h): return {"red":round(int(h[1:3],16)/255,3),"green":round(int(h[3:5],16)/255,3),"blue":round(int(h[5:7],16)/255,3)}
STY={'HEADING_1':(26,'#0F3D8A'),'HEADING_2':(19,'#0B57D0'),'HEADING_3':(15,'#1A73E8'),'HEADING_4':(12.5,'#1565C0')}
navy={"blue": 0.32941177, "green": 0.18039216, "red": 0.07058824}
A=[];B=[]
for s,e,p,t,it in paras:
    st=p['paragraphStyle'].get('namedStyleType','')
    if st in STY:
        size,col=STY[st]
        cover = st=='HEADING_1' and any(el.get('textRun',{}).get('textStyle',{}).get('fontSize',{}).get('magnitude')==30 for el in p['elements'])
        if cover:
            A.append({"updateTextStyle":{"range":{"startIndex":s,"endIndex":e},"textStyle":{"foregroundColor":{"color":{"rgbColor":rgb(col)}}},"fields":"foregroundColor"}})
        else:
            (B if st=='HEADING_4' else A).append({"updateTextStyle":{"range":{"startIndex":s,"endIndex":e},"textStyle":{"bold":True,"fontSize":{"magnitude":size,"unit":"PT"},"foregroundColor":{"color":{"rgbColor":rgb(col)}}},"fields":"bold,fontSize,foregroundColor"}})
        if st=='HEADING_2':
            A.append({"updateParagraphStyle":{"range":{"startIndex":s,"endIndex":e},"paragraphStyle":{"borderBottom":{"color":{"color":{"rgbColor":rgb('#8AB4F8')}},"dashStyle":"SOLID","padding":{"magnitude":3,"unit":"PT"},"width":{"magnitude":1.5,"unit":"PT"}}},"fields":"borderBottom"}})
    else:
        for el in p['elements']:
            ts=el.get('textRun',{}).get('textStyle',{})
            if ts.get('foregroundColor',{}).get('color',{}).get('rgbColor')==navy:
                A.append({"updateTextStyle":{"range":{"startIndex":el['startIndex'],"endIndex":el['endIndex']},"textStyle":{"foregroundColor":{"color":{"rgbColor":rgb('#0F3D8A')}}},"fields":"foregroundColor"}})
print('rev',d['revisionId'],'A',len(A),'B',len(B))
json.dump(A,open('hA.json','w'),separators=(',',':'));json.dump(B,open('hB.json','w'),separators=(',',':'))
