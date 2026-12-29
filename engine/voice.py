#!/usr/bin/env python3
"""Voiceover + timeline + sound effects for one episode.
usage: python3 engine/voice.py episodes/<slug> [ar|en]
Reads <ep>/script.json, writes <ep>/build/ (Arabic) or <ep>/build-en/ (English) with timeline.json and audio.wav.
English uses script.json "en": {"voice", "rate", "lines":[{"caption","tts"}...]} with one entry per Arabic line;
timing ("at", "scene_start", "pause_before") and sfx are shared with the Arabic lines.
Arabic "voice":"elevenlabs" uses the owner-approved cloned voice on ElevenLabs (model eleven_v3, key injected by the proxy for api.elevenlabs.io).
Arabic "voice":"clone" uses the cloned voice (engine/clone_tts.py, voice/ref.wav).
Needs: pip install edge-tts ; network host speech.platform.bing.com (via the session proxy)."""
import json, os, subprocess, sys, wave
import numpy as np
EP=sys.argv[1]; LANG=sys.argv[2] if len(sys.argv)>2 else 'ar'
B=os.path.join(EP,'build' if LANG=='ar' else 'build-'+LANG); os.makedirs(B,exist_ok=True)
sc=json.load(open(os.path.join(EP,'script.json')))
voice=sc.get('voice','ar-SA-HamedNeural'); rate=sc.get('rate','+25%'); design=sc.get('design_duration',30.0)
if LANG!='ar':
    tr=sc[LANG]; assert len(tr['lines'])==len(sc['lines']), f'{LANG} needs exactly one line per Arabic line'
    sc['lines']=[{**a,'caption':b['caption'],'tts':b.get('tts',b['caption'])} for a,b in zip(sc['lines'],tr['lines'])]
    voice=tr.get('voice','en-US-AndrewNeural'); rate=tr.get('rate','+10%')
sr=44100
env=dict(os.environ, SSL_CERT_FILE=os.environ.get('SSL_CERT_FILE','/root/.ccr/ca-bundle.crt'))
proxy=os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
CLONE=None
if voice=='clone':
    import tempfile
    vpy=subprocess.run(['bash',os.path.join(os.path.dirname(__file__),'setup_clone.sh')],capture_output=True,text=True,check=True).stdout.strip().splitlines()[-1]
    CLONE=os.path.join(B,'clone'); lj=os.path.join(B,'clone_lines.json')
    json.dump([[L.get('tts',L['caption']),L['caption']] for L in sc['lines']],open(lj,'w'),ensure_ascii=False)
    subprocess.run([vpy,os.path.join(os.path.dirname(__file__),'clone_tts.py'),lj,CLONE],env=dict(env,HF_HUB_DISABLE_XET='1'),check=True)
EL_ID=(sc.get(LANG,{}).get('voice_id') if LANG!='ar' else None) or sc.get('voice_id','8SZpXaNXnp05c6v5xLyv')
EL_LANG='ar' if LANG=='ar' else LANG  # English Shorts (How Money Moves) use an English ElevenLabs voice
def eleven(text,mp3):
    import urllib.request,ssl
    body=json.dumps({'text':text,'model_id':(sc.get(LANG,{}).get('model') if LANG!='ar' else None) or sc.get('model','eleven_v3'),'language_code':EL_LANG,
        'voice_settings':{'stability':0.5,'similarity_boost':0.85,'style':0.2,'use_speaker_boost':True}}).encode()
    rq=urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{EL_ID}?output_format=mp3_44100_128',data=body,
        headers={'xi-api-key':'proxy-injected','Content-Type':'application/json'})  # real key is injected by the session proxy
    ctx=ssl.create_default_context(cafile=env['SSL_CERT_FILE']) if os.path.exists(env['SSL_CERT_FILE']) else None
    for k in range(3):
        try:
            open(mp3,'wb').write(urllib.request.urlopen(rq,context=ctx,timeout=120).read()); return
        except Exception as e: err=e
    sys.exit(f'ElevenLabs failed: {err}')
def tts(text,i):
    if voice=='elevenlabs':
        mp3=os.path.join(B,f'l{i}.mp3'); wav=os.path.join(B,f'l{i}.wav'); eleven(text,mp3)
        tempo=float(rate.strip('%+'))/100+1 if rate.endswith('%') else 1.0
        af=f'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,atempo={tempo}'
        subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-y','-i',mp3,'-af',af,'-ar',str(sr),'-ac','1',wav],check=True)
        w=wave.open(wav); return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
    if CLONE:
        src=os.path.join(CLONE,f'c{i}.wav'); wav=os.path.join(B,f'l{i}.wav')
        tempo=float(rate.strip('%+'))/100+1 if rate.endswith('%') else 1.0
        af=f'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo={tempo}'
        subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-y','-i',src,'-af',af,'-ar',str(sr),'-ac','1',wav],check=True)
        w=wave.open(wav); return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
    mp3=os.path.join(B,f'l{i}.mp3'); wav=os.path.join(B,f'l{i}.wav')
    cmd=['edge-tts','--voice',voice,f'--rate={rate}','--text',text,'--write-media',mp3]
    if proxy: cmd[1:1]=['--proxy',proxy]
    for _ in range(3):
        subprocess.run(cmd,env=env,stdin=subprocess.DEVNULL,capture_output=True)
        if os.path.exists(mp3) and os.path.getsize(mp3)>1000: break
    else: sys.exit(f'TTS failed for line {i}: {text}')
    af='silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse'
    subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-y','-i',mp3,'-af',af,'-ar',str(sr),'-ac','1',wav],check=True)
    w=wave.open(wav); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768; return a
t=0.2; anchors=[(0.0,0.0)]; caps=[]; clips=[]
if voice=='elevenlabs':
    # one continuous read of the whole script (same as the owner-approved sample), split by ElevenLabs character timestamps
    import base64,urllib.request,ssl
    texts=[L.get('tts',L['caption']).strip() for L in sc['lines']]; full=''; spans=[]
    if sc.get('prefix'): full=sc['prefix'].strip()  # e.g. an eleven_v3 tag like [strong Saudi accent]; not spoken, not captioned
    for x in texts:
        if full: full+=' '
        spans.append((len(full),len(full)+len(x))); full+=x
    body=json.dumps({'text':full,'seed':sc.get('seed',7),'model_id':(sc.get(LANG,{}).get('model') if LANG!='ar' else None) or sc.get('model','eleven_v3'),'language_code':EL_LANG,
        'voice_settings':sc.get('voice_settings') or {'stability':0.5,'similarity_boost':0.85,'style':0.2,'use_speaker_boost':True}}).encode()
    rq=urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{EL_ID}/with-timestamps?output_format=mp3_44100_128',data=body,
        headers={'xi-api-key':'proxy-injected','Content-Type':'application/json'})
    ctx=ssl.create_default_context(cafile=env['SSL_CERT_FILE']) if os.path.exists(env['SSL_CERT_FILE']) else None
    cache=os.path.join(B,'full.json')  # reuse the paid read when the text and voice settings are unchanged
    key=body.decode()
    if os.path.exists(cache) and json.load(open(cache)).get('key')==key: d=json.load(open(cache))
    else:
        for k in range(3):
            try: d=json.loads(urllib.request.urlopen(rq,context=ctx,timeout=300).read()); break
            except Exception as e: err=e
        else: sys.exit(f'ElevenLabs failed: {err}')
        d['key']=key; json.dump(d,open(cache,'w'))
    mp3=os.path.join(B,'full.mp3'); open(mp3,'wb').write(base64.b64decode(d['audio_base64']))
    tempo=float(rate.strip('%+'))/100+1 if rate.endswith('%') else 1.0  # e.g. "+6%" speeds the read up; timestamps scale with it
    raw=subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-i',mp3,'-af',f'atempo={tempo}','-f','s16le','-ac','1','-ar',str(sr),'-'],capture_output=True,check=True).stdout
    full_a=np.frombuffer(raw,np.int16).astype(float)/32768
    al=d['alignment']; cs=[x/tempo for x in al['character_start_times_seconds']]; ce=[x/tempo for x in al['character_end_times_seconds']]
    assert len(cs)==len(full), 'alignment length mismatch'
    clips.append((t,full_a))
    for (a0,a1),L in zip(spans,sc['lines']):
        st=t+cs[a0]; en=t+ce[a1-1]; a,b=L['at']; anchors+=[(st,a),(en,b)]; caps.append([round(st-0.05,3),round(en+0.2,3),L['caption']])
    t+=len(full_a)/sr
else:
  for i,L in enumerate(sc['lines']):
    if i>0: t+=L.get('pause_before', 0.45 if L.get('scene_start') else 0.12)
    clip=tts(L.get('tts',L['caption']),i); d=len(clip)/sr
    a,b=L['at']; anchors+= [(t,a),(t+d,b)]; clips.append((t,clip)); caps.append([round(t-0.05,3),round(t+d+0.2,3),L['caption']])
    t+=d
E=round(t+sc.get('tail',0.9),2); anchors.append((E,design))
for k in range(len(caps)-1): caps[k][1]=min(caps[k][1],caps[k+1][0])
n=int(E*sr); vo=np.zeros(n)
for st,c in clips: i=int(st*sr); vo[i:i+len(c)]+=c[:n-i]
ax=np.array(anchors); newt=lambda o: float(np.interp(o,ax[:,1],ax[:,0]))
rng=np.random.default_rng(1); sfx=np.zeros(n)
def envl(L,a,d): x=np.arange(L)/sr; return np.minimum(x/a,1)*np.exp(-x/d)
def add(s,at):
    i=int(at*sr); j=min(n,i+len(s))
    if 0<=i<n: sfx[i:j]+=s[:j-i]
def whoosh(at):
    L=int(.6*sr); x=np.arange(L)/sr; add(np.convolve(rng.normal(0,1,L),np.ones(25)/25,'same')*np.sin(np.pi*x/.6)**2*.35,at-.3)
def spark(at):
    L=int(.25*sr); add(np.diff(np.concatenate([[0],rng.normal(0,1,L)*envl(L,.001,.04)*.25])),at)
def boom(at):
    L=int(.8*sr); x=np.arange(L)/sr; add((np.sin(2*np.pi*(40+60*np.exp(-x*8))*x)+.4*np.convolve(rng.normal(0,1,L),np.ones(60)/60,'same'))*np.exp(-x*5)*.4,at)
def pop(at):
    L=int(.12*sr); x=np.arange(L)/sr; add(np.sin(2*np.pi*900*(1+2*x)*x)*envl(L,.001,.04)*.12,at)
def ding(at):
    L=int(.6*sr); x=np.arange(L)/sr; add((np.sin(2*np.pi*1320*x)+.5*np.sin(2*np.pi*1980*x))*envl(L,.002,.18)*.12,at)
FX=dict(whoosh=whoosh,spark=spark,boom=boom,pop=pop,ding=ding)
SFXDIR=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sfx'); _cache={}
def sample(name):
    if name not in _cache:
        raw=subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-i',os.path.join(SFXDIR,name+'.mp3'),'-f','s16le','-ac','1','-ar',str(sr),'-'],capture_output=True,check=True).stdout
        a=np.frombuffer(raw,np.int16).astype(float)/32768; a=a/max(1e-6,np.max(np.abs(a)))*0.6
        f=int(.03*sr); a[-f:]*=np.linspace(1,0,f); _cache[name]=a
    return _cache[name]
for k,times in sc.get('sfx',{}).items():
    for o in times:
        o,vol=(o if isinstance(o,list) else (o,1.0))
        if os.path.exists(os.path.join(SFXDIR,k+'.mp3')): add(sample(k)*vol,newt(o))
        else: FX[k](newt(o))
mix=vo+sfx*0.55; mix*=np.minimum(1,(E-np.arange(n)/sr)/0.4); mix=mix/np.max(np.abs(mix))*0.9
d=(mix*32767).astype(np.int16); w=wave.open(os.path.join(B,'audio.wav'),'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes(np.stack([d,d],1).tobytes()); w.close()
json.dump({'E':E,'anchors':anchors,'caps':caps,'scenes':[L['at'][0] for L in sc['lines'] if L.get('scene_start')]},open(os.path.join(B,'timeline.json'),'w'),ensure_ascii=False)
print(f'voice ok ({LANG}): {E:.1f}s, {len(caps)} lines')
