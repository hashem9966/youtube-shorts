#!/usr/bin/env python3
"""Cloned-voice TTS (Chatterbox Multilingual, MIT licence) for the Arabic narration.
usage: <venv>/bin/python engine/clone_tts.py lines.json out_dir
lines.json = [[spoken_text_with_tashkeel, caption_text], ...]; writes out_dir/c<i>.wav (24 kHz mono)
and out_dir/check.json. Each line is generated up to 3 times; faster-whisper listens to every take and the take
whose transcript best matches the caption is kept (score 1.0 = exact).
Reference voice: voice/ref.wav (owner has the voice owner's permission, 2026-12-08).
Set up once per container with engine/setup_clone.sh."""
import json,os,re,sys,difflib,torch,torchaudio as ta,librosa
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
from faster_whisper import WhisperModel
items=json.load(open(sys.argv[1])); out=sys.argv[2]; os.makedirs(out,exist_ok=True)
ref=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','voice','ref.wav')
norm=lambda s:re.sub(r'[ً-ْـ،؟!.,?…]','',s).replace('أ','ا').replace('إ','ا').replace('آ','ا').replace('ة','ه').replace('ى','ي').split()
m=ChatterboxMultilingualTTS.from_pretrained(device='cpu'); w=WhisperModel('medium',device='cpu',compute_type='int8')
rep=[]
for i,it in enumerate(items):
    sp,cap=(it,it) if isinstance(it,str) else it
    best=None
    for k in range(3):
        torch.manual_seed(100+k); x=m.generate(sp,language_id='ar',audio_prompt_path=ref,exaggeration=0.5,cfg_weight=0.5)
        hyp=' '.join(s.text for s in w.transcribe(librosa.resample(x.squeeze().numpy(),orig_sr=m.sr,target_sr=16000),language='ar',beam_size=5)[0])
        sc=difflib.SequenceMatcher(None,norm(cap),norm(hyp)).ratio()
        if not best or sc>best[0]: best=(sc,x,hyp)
        if sc==1: break
    ta.save(os.path.join(out,f'c{i}.wav'),best[1],m.sr); rep.append({'line':cap,'heard':best[2].strip(),'score':round(best[0],2)})
    print(f'clone {i+1}/{len(items)} score {best[0]:.2f}',flush=True)
json.dump(rep,open(os.path.join(out,'check.json'),'w'),ensure_ascii=False,indent=1)
