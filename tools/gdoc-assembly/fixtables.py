"""Build Docs requests that rebuild the raw-text tables (last N remaining) as real tables.
python3 fixtables.py DOC.json OUT.json MAXBYTES"""
import json,sys
from itables import md_tables, doc_groups, norm
from emit import col_widths
import mdparse as m
FH=json.load(open('fh_ids.json'))
LINK={"red":0.067,"green":0.333,"blue":0.8}
BLACK={"color":{"rgbColor":{}}}
def u16(s): return len(s.encode('utf-16-le'))//2
def build(fn):
    T=md_tables(); d,body,G=doc_groups(fn)
    rows=[x for g in G for x in g]
    data=[x for x in rows if not set(x[2].strip())<=set('|-: ')]
    # remaining tables = MD tables whose rows still exist as raw paragraphs; match from the end
    need=[]
    k=len(data)
    for t in reversed(T):
        n=len(t['rows'])
        if k-n<0: break
        cand=data[k-n:k]
        if all(norm(''.join(x for c in r for x,_ in c))==norm(c2[2]) for r,c2 in zip(t['rows'],cand)):
            t['doc']=cand; need.append(t); k-=n
        else:
            alltxt={norm(x[2]) for x in data[:k]}
            if all(norm(''.join(x for c in r for x,_ in c)) not in alltxt for r in t['rows']): continue
            break
    return d,body,need,rows
def table_reqs(t,body,rows):
    reqs=[]
    lo=t['doc'][0][0]; hi=t['doc'][-1][0]
    rowparas=[x for x in rows if lo<=x[0]<=hi]
    # 1. delete row paragraphs back to front
    for bi,c,txt in sorted(rowparas,key=lambda x:-x[0]):
        reqs.append({"deleteContentRange":{"range":{"startIndex":c['startIndex'],"endIndex":c['endIndex']}}})
    F=body[lo]['startIndex']
    R=len(t['rows']); C=len(t['rows'][0])
    reqs.append({"insertTable":{"rows":R,"columns":C,"location":{"index":F-1}}})
    E0=F+2+R*(1+2*C)
    reqs.append({"deleteContentRange":{"range":{"startIndex":E0,"endIndex":E0+1}}})
    reqs.append({"deleteParagraphBullets":{"range":{"startIndex":F+1,"endIndex":E0-1}}})
    reqs.append({"updateParagraphStyle":{"range":{"startIndex":F+1,"endIndex":E0-1},"paragraphStyle":{"namedStyleType":"NORMAL_TEXT","spaceAbove":{"magnitude":4,"unit":"PT"},"spaceBelow":{"magnitude":4,"unit":"PT"},"indentStart":{"magnitude":0,"unit":"PT"},"indentFirstLine":{"magnitude":0,"unit":"PT"},"alignment":"START"},"fields":"namedStyleType,spaceAbove,spaceBelow,indentStart,indentFirstLine,alignment"}})
    reqs.append({"updateTextStyle":{"range":{"startIndex":F+1,"endIndex":E0-1},"textStyle":{},"fields":"bold,italic,underline,foregroundColor,link,fontSize,backgroundColor"}})
    # 2. fill cells back to front
    for r in reversed(range(R)):
        for cc in reversed(range(C)):
            pos=F+1+r*(1+2*C)+1+2*cc+1
            runs=[(x,s) for x,s in t['rows'][r][cc]]
            text=''.join(x for x,_ in runs)
            if not text: continue
            reqs.append({"insertText":{"location":{"index":pos},"text":text}})
            off=pos
            for x,s in runs:
                L=u16(x); ts={}; f=[]
                if r==0: ts['bold']=True; f.append('bold')
                elif 'b' in s: ts['bold']=True; f.append('bold')
                if 'i' in s: ts['italic']=True; f.append('italic')
                for y in s:
                    if isinstance(y,tuple) and y[0]=='url': ts['link']={"url":y[1]}
                    if isinstance(y,tuple) and y[0]=='fl': ts['link']={"headingId":FH[y[1]]}
                if 'link' in ts:
                    ts['foregroundColor']={"color":{"rgbColor":LINK}}; ts['underline']=True; f+=['link','foregroundColor','underline']
                if f: reqs.append({"updateTextStyle":{"range":{"startIndex":off,"endIndex":off+L},"textStyle":ts,"fields":",".join(f)}})
                off+=L
    # 3. table look
    tsl={"index":F}
    bd={"color":BLACK,"dashStyle":"SOLID","width":{"magnitude":0.75,"unit":"PT"}}
    pad={"magnitude":4,"unit":"PT"}
    reqs.append({"updateTableCellStyle":{"tableStartLocation":tsl,"tableCellStyle":{"borderTop":bd,"borderBottom":bd,"borderLeft":bd,"borderRight":bd,"paddingTop":pad,"paddingBottom":pad,"paddingLeft":pad,"paddingRight":pad,"contentAlignment":"TOP"},"fields":"borderTop,borderBottom,borderLeft,borderRight,paddingTop,paddingBottom,paddingLeft,paddingRight,contentAlignment"}})
    reqs.append({"updateTableCellStyle":{"tableRange":{"tableCellLocation":{"tableStartLocation":tsl,"rowIndex":0,"columnIndex":0},"rowSpan":1,"columnSpan":C},"tableCellStyle":{"backgroundColor":{"color":{"rgbColor":{"red":0.937,"green":0.937,"blue":0.937}}}},"fields":"backgroundColor"}})
    texts=[[m.plain(c) for c in row] for row in t['rows']]
    ws=col_widths(texts) or [468.0]
    for i,w in enumerate(ws):
        reqs.append({"updateTableColumnProperties":{"tableStartLocation":tsl,"columnIndices":[i],"tableColumnProperties":{"widthType":"FIXED_WIDTH","width":{"magnitude":round(w,1),"unit":"PT"}},"fields":"widthType,width"}})
    return reqs
if __name__=='__main__':
    fn,out,maxb=sys.argv[1],sys.argv[2],int(sys.argv[3])
    d,body,need,rows=build(fn)
    print('rev',d['revisionId'],'remaining tables',len(need))
    batch=[];names=[]
    for t in need:   # need is last-first order
        rq=table_reqs(t,body,rows)
        if batch and len(json.dumps(batch+rq,separators=(',',':')))>maxb: break
        batch+=rq; names.append(f"{t['file']}:{t['line']} {len(t['rows'])}x{len(t['rows'][0])}")
        if len(json.dumps(batch,separators=(',',':')))>maxb: break
    json.dump(batch,open(out,'w'),separators=(',',':'),ensure_ascii=False)
    print(len(batch),'requests',len(json.dumps(batch,separators=(',',':'),ensure_ascii=False)),'bytes'); print('\n'.join(names))
