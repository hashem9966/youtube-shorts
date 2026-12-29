#!/usr/bin/env python3
"""Fahad, one continuous take with character timestamps -> <ep>/voice/full.mp3 + full.json. usage: voice.py <ep> [--check]
COSTS CREDIT (1 per character). Never records the same text twice; --check only prints the text and its length.
Needs api.elevenlabs.io (the environment adds the key; never write one in a file)."""
import json,sys,os,base64,urllib.request,ssl
ep=sys.argv[1];sc=json.load(open(ep+'/script.json'));text=sc['tag']+' '+' '.join(l.get('say',l['c']) for l in sc['lines']);out=ep+'/voice'
print(len(text),'characters\n'+text)
if '--check' in sys.argv: sys.exit()
if os.path.exists(out+'/full.json') and json.load(open(out+'/full.json')).get('text')==text: sys.exit('already recorded, nothing spent')
S={'stability':.5,'similarity_boost':.8,'style':.2,'use_speaker_boost':True}
body=json.dumps({'text':text,'model_id':sc['model'],'language_code':'ar','seed':sc.get('seed',7),'voice_settings':S}).encode()
ca=os.environ.get('SSL_CERT_FILE','/root/.ccr/ca-bundle.crt');ctx=ssl.create_default_context(cafile=ca) if os.path.exists(ca) else None
rq=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{sc['voice_id']}/with-timestamps?output_format=mp3_44100_128",data=body,headers={'xi-api-key':'proxy-injected','Content-Type':'application/json'})
d=json.loads(urllib.request.urlopen(rq,context=ctx,timeout=300).read());os.makedirs(out,exist_ok=True)
open(out+'/full.mp3','wb').write(base64.b64decode(d['audio_base64']));json.dump({'text':text,'settings':S,'alignment':d['alignment']},open(out+'/full.json','w'),ensure_ascii=False);print('recorded')
