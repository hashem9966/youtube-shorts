# وراها القصة: the new style (owner's choice, 2026-12-29)

The approved style for every Short of the channel published from Friday January 1, 2027. It replaces the old dark, two-part series.
Two worked examples: `episodes/elevator` (approved, published 2026-12-29) and `episodes/formula` (a machine that comes apart). Everything here is self-contained and separate from the old `engine/` and `episodes/` at the top of the repo.
Next topics, in order: `TOPICS.md`. Run every command below from inside `waraha-style/`.

## How many a day
- **January 1 to 8: one Short a day.** From January 9: two a day.
- **January 1 is the Formula Short.** Its picture and voice are finished. It goes out only after the owner approves the final video, so don't make another one for that day and don't publish it on your own.
- Voice budget (40,000 characters a month): a script of 500 characters or less keeps two a day at about 30,000, which leaves room for other recordings. At 560 to 700 characters, two a day use almost all of it or go over. So the plan from January 9 is scripts of 500 characters or less, tag included (about 40 seconds), unless the owner decides otherwise. `voice.py --check` prints the length.

## Rules
1. **Hook, first 2 seconds.** The subject is already on screen, big, on frame 1. A person in a situation the viewer knows, or the whole machine with one startling true number. No title card, no «هل تعلم».
2. **One Short, whole story.** No «الجزء 1 / الجزء 2». 40 to 59 seconds (never 60 or more), 16 to 24 caption lines, a new picture for every line.
3. **Machines come apart**: open on the whole machine, take off only the parts that matter, and for each say *what it is, what it does, about what it costs*. 5 to 6 parts, the most surprising last, then put it back together with the bill (`bill()`). End on a joke or a twist, then «اشترك» and the next machine.
4. **Bright and full.** Light walls, saturated colours, thick dark outline, something at the front, middle and back. Never the old dark navy background. Every shot moves: camera push, hit + shake, pop.
5. **The hero** is the man in thobe and red shemagh (`man()`), faces: happy, joy, shock, tired, flat, relief. He reacts to the number. Mechanics are `crew()`.
6. **Captions**: one or two words at a time at the top, yellow for the key word (`k` in script.json). Keep y 330 to 1560 for the picture; the bottom 380 px is under the YouTube buttons.
7. **Price tags** in riyals with «حوالي» or «فوق». Use a published price only. If sources differ, say the lowest safe floor («فوق ٣٠ مليون»). No source, no price.
8. **No real team names, logos, sponsors or faces.** Own colours.
9. Facts: check each at a good source and keep the source in meta.json.
10. Not made for kids. YouTube AI setting as on the other Shorts (off).

## Voice: Fahad, voice 1
- Settings are in script.json and `engine/voice.py`: eleven_v3, tag `[strong Saudi accent]` once at the start, the WHOLE script in one request, seed 7, normal speed.
- Write the way people talk in Saudi, in flowing sentences. **No full tashkeel**: with it he sounds foreign (tested and rejected). A mark only where a word has two readings.
- Line by line recording also sounded wrong. Always one take.
- **A clear stop after every sentence (owner, 2027-01-02).** Each sentence is read on its own, then a clear pause before the next one; sentences must not run into each other. Still one take: end every sentence with «.» «!» or «؟» (commas only inside a sentence), put `"gap": 0.5` in script.json, and `build.sh` runs `engine/gaps.py`, which makes the silence after every sentence at least that long (no credit; it keeps the raw take as `voice/full_raw.*`). The pauses add about 0.3 s per sentence, so write a little shorter: `est.py` already counts them.
- Words he says badly: ع right after ر (أسرع، قرعة، يرعى، سرعة). «ومقاضيك» came out wrong, use «أغراضك». Prefer short common words.
- Numbers as words («نص مليون», «ثانيتين ونص»).
- After recording, transcribe and compare; a misheard word is a hint, not proof. The caption must be letter for letter what is spoken (align.py stops if not).
- Cost: one credit a character. Don't record a whole script again for a small slip.
- The two examples' recordings are not in this folder. They are on branch `saeed-trial-voice`: `trials/elevator-full-fahad` and `trials/formula-full-fahad`. Copy `full.mp3` to `<ep>/voice/full.mp3` and `timings.json` to `<ep>/voice/full.json` to rebuild with the voice, no new credit.

## Make a new Short
```
cp -r episodes/formula episodes/<date>-<slug> ; rm -rf episodes/<...>/{build,voice,video.mp4}
#  edit script.json (lines) and scenes.js (one SH[i] per line)
python3 engine/est.py  episodes/<ep>          # guessed timing, no credit
engine/shots.sh        episodes/<ep>          # contact sheet: build/sheet.jpg. LOOK at it, fix, repeat
engine/build.sh        episodes/<ep>          # video with effects, still no voice
python3 engine/voice.py episodes/<ep> --check # text and length; run without --check to record (costs credit)
engine/build.sh        episodes/<ep>          # captions, scenes and sounds now follow the real voice
```
Once: `cd engine && npm install` (@napi-rs/canvas, no browser needed), python numpy, ffmpeg. Sounds come from the `sfx/` folder at the top of this repo (or `SFX=/path`). A build takes about 45 seconds on 4 cores.

## script.json
`lines[i]`: `c` caption, `say` spoken text with commas (left out = same as c), `k` yellow words. `sfx`: `[sound, line, when, volume, seconds?]`; `when` = seconds into the line or `"w2+0.1"` = when word 2 starts.

## scenes.js
`SH[i]=(p,s,d,t)=>{…}`: p 0..1 through the line, s seconds in the line, d its length, t global time.
- **Hang every reveal on a word**: `at(2)` = when word 2 of this line is spoken. Then nothing needs re-timing after the voice.
- `cam(x,y,zoom)` BEFORE the background, so floor and object stay together. `shake(s,hit)`, `pop(s,a)`, `eio(seg(s,a,b))`.
- Places: `garage()`, `stage(t,c1,c2,floor)`, `sky()`, `track()` (formula), `lobby()/stairs()/shaft()` (elevator).
- Props: `price(x,y,pop,'٥٠٠ ألف',{pre,unit})`, `bill(x,y,rows,n)`, `subscribe(s,a,b)`, `money(t)`, `smoke`, `spark`, `rays`, `arrow`, `star`, `plant`.
- **Comes apart**: `PARTS=[{id, draw(), off:[dx,dy,rot], piv:[x,y], r}]` in drawing order, then `machine(PARTS,{e, gone, glow})`. `e:0..1` spreads everything, `e:{id:q}` one part, `gone:{id:1}` = already taken off, running it from 1 to 0 puts it back together. Works the same for a rocket (stack the parts vertically, off = sideways), a truck, a plane or a satellite.
- `window.cover()` draws the cover.

## What a new topic costs
- The kit, hero, places, tags, timing and sound are done. New each time: the machine's parts and 15 to 20 shots, about 120 to 170 lines of drawing code, plus fact and price checks.
- Two a day with whole stories is a lot of drawing. Pair a new machine with one that reuses a machine or place that already exists.
- Parts and places drawn for one topic stay in its scenes.js; copy them into the next one when they fit.
