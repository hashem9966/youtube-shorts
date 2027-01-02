#!/usr/bin/env bash
# engine/build.sh episodes/<ep>   -> episodes/<ep>/video.mp4   (uses the voice if voice/full.json + full.mp3 exist, else guessed timing and effects only)
set -euo pipefail; EP="${1%/}"; H="$(cd "$(dirname "$0")" && pwd)"
GAP=$(python3 -c "import json;print(json.load(open('$EP/script.json')).get('gap',''))")
if [ -f "$EP/voice/full.json" ] && [ -n "$GAP" ]; then python3 "$H/gaps.py" "$EP" "$GAP"; fi
if [ -f "$EP/voice/full.json" ]; then python3 "$H/align.py" "$EP"; else python3 "$H/est.py" "$EP"; fi
python3 "$H/audio.py" "$EP"; B="$EP/build"; J=$(nproc)
N=$(python3 -c "import json;print(round(json.load(open('$B/tl.json'))[-1]['en']*30))"); Q=$((N/J+1)); rm -f "$B"/seg*.mp4 "$B/l.txt"; P=()
for ((i=0;i<J;i++)); do a=$((i*Q)); b=$(((i+1)*Q)); [ $b -gt $N ] && b=$N; printf "file seg%02d.mp4\n" $i >> "$B/l.txt"; node "$H/render.js" "$EP" seg $a $b "$B/seg$(printf %02d $i).mp4" & P+=($!); done
for p in "${P[@]}"; do wait "$p"; done
ffmpeg -y -loglevel error -f concat -i "$B/l.txt" -i "$B/audio.wav" -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$EP/video.mp4"
ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames -show_entries format=duration,size -of compact "$EP/video.mp4"
