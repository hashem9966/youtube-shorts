#!/usr/bin/env python3
"""Timeline AFTER the voice: exact word times from the character timestamps. usage: align.py <ep>
Reads <ep>/voice/full.json (ElevenLabs with-timestamps "alignment") and <ep>/voice/full.mp3. Stops if captions and recorded text differ."""
import json,re,sys,os
ep=sys.argv[1];sc=json.load(open(ep+'/script.json'));a=json.load(open(ep+'/voice/full.json'))['alignment'];C,S,E=a['characters'],a['character_start_times_seconds'],a['character_end_times_seconds']
n=lambda c:c if re.match('[\u0621-\u063a\u0641-\u064a]',c) else ''
i=''.join(C).find(']')+1;seq=[(c,k) for k,c in enumerate(C) if k>=i and n(c)];p=0;T=[]
for l in sc['lines']:
    wt=[]
    for w in l['c'].split():
        w2=''.join(map(n,w))
        if not w2: wt.append(wt[-1] if wt else [0,0]);continue
        got=''.join(x for x,_ in seq[p:p+len(w2)]);assert got==w2,f'caption "{w}" but recorded "{got}"'
        wt.append([S[seq[p][1]],E[seq[p+len(w2)-1][1]]]);p+=len(w2)
    T.append({**l,'wt':wt})
assert p==len(seq),'recorded text is longer than the captions'
sh=max(0,.06-T[0]['wt'][0][0])
for l in T: l['wt']=[[x+sh,y+sh] for x,y in l['wt']];l['vs']=l['wt'][0][0];l['ve']=l['wt'][-1][1]
for k,l in enumerate(T): l['st']=0 if k==0 else round(max(T[k-1]['ve']-.02,l['vs']-.12),3)
for k,l in enumerate(T): l['en']=T[k+1]['st'] if k<len(T)-1 else round(max(l['ve']+.55,l['st']+2.3),3);print(k,l['st'],round(l['en']-l['st'],2),l['c'])
os.makedirs(ep+'/build',exist_ok=True);T[0]['shift']=sh;json.dump(T,open(ep+'/build/tl.json','w'),ensure_ascii=False);print('total',T[-1]['en'])
