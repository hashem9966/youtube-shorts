#!/usr/bin/env python3
"""Timeline BEFORE the voice exists: guesses each word's time from its letters. usage: est.py <ep>
Fahad's approved read of the lift Short: about 11.6 letters a second, commas and full stops add a short rest."""
import json,re,sys
ep=sys.argv[1];sc=json.load(open(ep+'/script.json'));R=11.6;t=.25;T=[];G=float(sc.get('gap',0) or 0)
for i,l in enumerate(sc['lines']):
    ws=l['c'].split();wt=[]
    for w in ws:
        n=len(re.sub(r'[^\u0621-\u064a]','',w));d=max(.16,n/R);wt.append([round(t,3),round(t+d,3)]);t+=d+.05+(.22 if re.search('[،؛:]$',w) else max(.3,G) if re.search('[!؟.]$',w) and w is not ws[-1] else 0)
    T.append({**l,'wt':wt,'vs':wt[0][0],'ve':wt[-1][1]});t+=max(.24,G) if re.search('[!؟.]$',l.get('say',l['c'])) else .1
def cut(T):
    for k,l in enumerate(T): l['st']=0 if k==0 else round(max(T[k-1]['ve']-.02,l['vs']-.12),3)
    for k,l in enumerate(T): l['en']=T[k+1]['st'] if k<len(T)-1 else round(max(l['ve']+.55,l['st']+2.3),3)
cut(T);import os;os.makedirs(ep+'/build',exist_ok=True);json.dump(T,open(ep+'/build/tl.json','w'),ensure_ascii=False)
for k,l in enumerate(T): print(k,l['st'],round(l['en']-l['st'],2),l['c'])
print('total',T[-1]['en'],'| text for the voice:',len(sc['tag']+' '+' '.join(l.get('say',l['c']) for l in sc['lines'])),'characters')
