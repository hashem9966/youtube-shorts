#!/usr/bin/env python3
"""Sound effects + voice -> <ep>/build/audio.wav at -14 LUFS. usage: audio.py <ep>
script.json "sfx": [[name, line, when, volume, seconds?], ...]; when = seconds in the line, or "w2" / "w2+0.1" = when word 2 of that line starts.
Sounds come from the repo's sfx/ folder (SFX env to point elsewhere). The voice is used if <ep>/voice/full.mp3 exists."""
import json,subprocess,sys,os,wave,numpy as np
ep=sys.argv[1];H=os.path.dirname(os.path.abspath(__file__));SFX=os.environ.get('SFX',H+'/../../sfx');sr=44100
sc=json.load(open(ep+'/script.json'));L=json.load(open(ep+'/build/tl.json'));N=int(L[-1]['en']*sr);mix=np.zeros(N);S={}
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-f','s16le','-ac','1','-ar',str(sr),'-'],capture_output=True,check=True).stdout,np.int16).astype(float)/32768
def smp(k):
    if k not in S: a=load(f'{SFX}/{k}.mp3');a=a[np.argmax(np.abs(a)>.02*np.abs(a).max()):];S[k]=a/np.abs(a).max()
    return S[k]
def when(ln,o):
    if isinstance(o,str): w,_,x=o[1:].partition('+');return L[ln]['wt'][int(w)][0]+float(x or 0)
    return L[ln]['st']+o
for q in sc['sfx']:
    k,ln,o,v=q[:4];a=smp(k).copy()
    if len(q)>4: a=np.tile(a,int(np.ceil(q[4]*sr/len(a))))[:int(q[4]*sr)]
    f=min(len(a)//4,int(.06*sr));a[-f:]*=np.linspace(1,0,f);a[:200]*=np.linspace(0,1,200);i=int(when(ln,o)*sr);j=min(N,i+len(a))
    if j>i: mix[i:j]+=a[:j-i]*v
r=smp('room_hum');mix+=np.tile(r,N//len(r)+1)[:N]*.05;vo=np.zeros(N)
if os.path.exists(ep+'/voice/full.mp3'):
    v=load(ep+'/voice/full.mp3');v=v/np.sqrt(np.mean(v[np.abs(v)>.02]**2))*.16;i=int(L[0].get('shift',0)*sr);j=min(N,i+len(v));vo[i:j]+=v[:j-i]
    k=int(.12*sr);env=np.convolve(np.abs(vo),np.ones(k)/k,'same');mix*=.42-.22*np.clip(env/.05,0,1)   # effects duck under the voice
m=np.tanh((mix+vo)*1.15);m=m/np.abs(m).max()*.9;f=int(.2*sr);m[-f:]*=np.linspace(1,0,f);d=(m*32767).astype(np.int16)
w=wave.open(ep+'/build/raw.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes(np.stack([d,d],1).tobytes());w.close()
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',ep+'/build/raw.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=9','-ar',str(sr),ep+'/build/audio.wav'],check=True)
