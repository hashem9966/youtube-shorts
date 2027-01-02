#!/usr/bin/env python3
"""Clear pause after every sentence (owner, 2027-01-02): each sentence is read on its own, then a clear stop.
usage: gaps.py <ep> [seconds=0.5]   run after voice.py, before build.sh. Costs no credit.
Keeps the one continuous take, but makes the silence after every sentence end (. ! ؟ ?) at least <seconds>.
The first run saves the take as voice/full_raw.mp3 / full_raw.json; later runs start again from those, so it can be re-run with another length."""
import json,sys,os,shutil,subprocess,numpy as np
ep=sys.argv[1];G=float(sys.argv[2]) if len(sys.argv)>2 else .5;V=ep+'/voice';sr=44100
for x in ('mp3','json'):
    if not os.path.exists(f'{V}/full_raw.{x}'):shutil.copy(f'{V}/full.{x}',f'{V}/full_raw.{x}')
d=json.load(open(V+'/full_raw.json'));a=d['alignment'];C,S,E=a['characters'],list(a['character_start_times_seconds']),list(a['character_end_times_seconds'])
pcm=subprocess.run(['ffmpeg','-v','quiet','-i',V+'/full_raw.mp3','-f','f32le','-ac','1','-ar',str(sr),'-'],capture_output=True).stdout;v=np.frombuffer(pcm,np.float32).copy()
i0=''.join(C).find(']')+1;cuts=[]
for k in range(i0,len(C)):
    if C[k] in '.!؟?':
        n=next((j for j in range(k+1,len(C)) if C[j].strip()),None)
        if n is None:continue
        pause=S[n]-E[k];add=max(0,G-pause)
        if add>0:cuts.append(((E[k]+S[n])/2,add))
out=[];last=0;shift=0;sh=[]
for t,add in cuts:
    p=int(t*sr);out+= [v[last:p],np.zeros(int(add*sr),np.float32)];last=p;sh.append((t,add))
out.append(v[last:]);w=np.concatenate(out)
def mv(x):return x+sum(add for t,add in sh if t<=x)
a['character_start_times_seconds']=[round(mv(x),3) for x in S];a['character_end_times_seconds']=[round(mv(x),3) for x in E]
d['gaps']={'seconds':G,'added':[[round(t,3),round(g,3)] for t,g in sh]};json.dump(d,open(V+'/full.json','w'),ensure_ascii=False)
subprocess.run(['ffmpeg','-v','quiet','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-b:a','192k',V+'/full.mp3'],input=w.tobytes(),check=True)
print(f'{len(sh)} pauses made at least {G}s, +{sum(g for _,g in sh):.1f}s, total {len(w)/sr:.1f}s')
