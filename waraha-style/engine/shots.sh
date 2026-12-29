#!/usr/bin/env bash
# contact sheet of every shot: engine/shots.sh episodes/<ep> [fractions]   -> <ep>/build/sheet.jpg
set -e; EP="${1%/}"; F="${2:-0.12 0.5 0.92}"; H="$(cd "$(dirname "$0")" && pwd)"; rm -rf "$EP/build/pv"
T=$(python3 -c "import json;print(','.join('%.2f'%(l['st']+f*(l['en']-l['st'])) for l in json.load(open('$EP/build/tl.json')) for f in map(float,'$F'.split())))")
node "$H/render.js" "$EP" preview "$T"; n=$(ls "$EP/build/pv" | wc -l); c=9; [ $n -lt 9 ] && c=$n
ffmpeg -y -loglevel error -pattern_type glob -framerate 1 -i "$EP/build/pv/*.jpg" -vf "scale=216:-1,tile=${c}x$(((n+c-1)/c)):padding=5" -frames:v 1 "$EP/build/sheet.jpg"
