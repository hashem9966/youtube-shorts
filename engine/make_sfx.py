#!/usr/bin/env python3
"""Build the realistic sound-effect library with ElevenLabs sound generation (key injected by the proxy).
usage: python3 engine/make_sfx.py            # make every sound in sfx/library.json that is missing
       python3 engine/make_sfx.py name "prompt" seconds   # add one new sound to the library and make it
Files: sfx/<name>.mp3. Each sound is made once and reused by every episode (script.json "sfx": {"<name>": [design times]})."""
import json,os,sys,ssl,urllib.request
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sfx'); LIB=os.path.join(R,'library.json')
lib=json.load(open(LIB))
if len(sys.argv)==4: lib[sys.argv[1]]=[sys.argv[2],float(sys.argv[3])]; json.dump(lib,open(LIB,'w'),ensure_ascii=False,indent=0)
ca='/root/.ccr/ca-bundle.crt'; ctx=ssl.create_default_context(cafile=ca) if os.path.exists(ca) else None
for name,(prompt,sec) in lib.items():
    out=os.path.join(R,name+'.mp3')
    if os.path.exists(out) and os.path.getsize(out)>2000: continue
    body=json.dumps({'text':prompt,'duration_seconds':sec,'prompt_influence':0.5}).encode()
    rq=urllib.request.Request('https://api.elevenlabs.io/v1/sound-generation',data=body,headers={'xi-api-key':'proxy-injected','Content-Type':'application/json'})
    open(out,'wb').write(urllib.request.urlopen(rq,context=ctx,timeout=120).read()); print('made',name,flush=True)
