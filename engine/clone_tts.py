#!/usr/bin/env python3
"""Cloned-voice TTS (Chatterbox Multilingual, MIT licence) for the Arabic narration.
usage: <venv>/bin/python engine/clone_tts.py lines.json out_dir
lines.json = ["text 1","text 2",...]; writes out_dir/c<i>.wav (24 kHz mono).
Reference voice: voice/ref.wav (owner has the voice owner's permission, 2026-12-08).
Set up once per container with engine/setup_clone.sh."""
import json,os,sys,torch,torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
texts=json.load(open(sys.argv[1])); out=sys.argv[2]; os.makedirs(out,exist_ok=True)
ref=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','voice','ref.wav')
torch.manual_seed(7)
m=ChatterboxMultilingualTTS.from_pretrained(device='cpu')
for i,t in enumerate(texts):
    w=m.generate(t,language_id='ar',audio_prompt_path=ref,exaggeration=0.5,cfg_weight=0.5)
    ta.save(os.path.join(out,f'c{i}.wav'),w,m.sr); print(f'clone {i+1}/{len(texts)}',flush=True)
