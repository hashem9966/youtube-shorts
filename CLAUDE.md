# Daily YouTube Short: production procedure

This repo is an autopilot for an Arabic science-explainer YouTube Shorts channel. A scheduled session runs once a day and makes **two** Shorts (owner's choice since 2026-11-24). Run steps 2–3 once, then steps 4–10 for video A, then again for video B, then 11–12.
The goal the owner set: steady growth toward YouTube monetization. Optimise for retention (average view duration), returning viewers and consistency, not raw volume.
**Arabic only (owner's decision 2026-12-19):** English versions are STOPPED. Do not write English lines, build `video-en.mp4`, or schedule English posts (the 15:30 and 21:00 slots are no longer used). Each run makes and schedules only the two Arabic videos; build with `engine/make.sh episodes/<ep> ar` and leave the `"en"` block out of script.json. The "English version" section below is kept for reference only; ignore it unless the owner turns English back on.
**The owner chose fully automatic publishing.** Publish only if every check below passes. If anything fails, publish nothing and report the failure.

**New style from Friday 2027-01-01 (owner's decision 2026-12-29; template arrived the same day, commit d50c897):** every video is one complete story in a single Short (no Part 1/Part 2), made with the kit in `waraha-style/`. **Read `waraha-style/GUIDE.md` and follow it; for Shorts published from 2027-01-01 it replaces steps 5–8 and the series format below** (the old `engine/` stays only for Shorts up to 2026-12-31).
- Workflow (run from inside `waraha-style/`): copy `episodes/formula` to `episodes/<date>-<slug>`, write `script.json`, draw one shot per line in `scenes.js`, check with `engine/shots.sh` (look at `build/sheet.jpg`), record Fahad ONCE with `engine/voice.py` (run `--check` first; it is not yet tested against ElevenLabs), build with `engine/build.sh`. 40–59 s, never 60+.
- **How many:** one Short a day from 2027-01-01 to 2027-01-08 (slot A, 13:00 Riyadh); two a day (13:00 and 18:00) from 2027-01-09, with scripts of ≤ 500 characters including the tag.
- **2027-01-01 is the Formula Short.** It is finished and waits for the owner's approval; the other chat schedules it. Do not make another Short for 01-01 and do not publish or schedule the Formula Short yourself.
- **Topics:** after the Formula, take `waraha-style/TOPICS.md` in order, one per day: rocket (01-02), satellite, mining truck, plane, washing machine, … Check part prices against a published source before writing each script; no source, no price. Keep sources in meta.json.
- **Model = the elevator Short (owner, 2026-12-30: it became the channel's top video, about 11,000 views).** Every new Short copies it in everything: animation, how things are shown, the way of speaking, and the description (same shape and tone). Reference: `waraha-style/episodes/elevator`. Its published title, description and first comment are in `waraha-style/episodes/elevator/meta.json`: write every new description and first comment in that shape. **Fahad reads every sentence on its own, then a clear pause before the next (owner, 2027-01-02):** end every sentence with «.» «!» or «؟», set `"gap": 0.5` in script.json (build.sh then runs `engine/gaps.py`; one take, no extra credit), and write a little shorter to stay under 59 s. Fahad's voice, accent and delivery must match the elevator Short exactly (same settings: voice n1mWtQLxaIHH0B9jtygS, eleven_v3, language ar, seed 7, stability 0.5, similarity_boost 0.8, style 0.2, speaker boost on, «[strong Saudi accent]» at the start, connected sentences, no full tashkeel).
- **Some Shorts are scheduled directly on YouTube by the owner's other chat (from 2026-12-30).** A Metricool post marked draft can be on purpose (the video is already scheduled on YouTube). Never turn a Metricool draft back into a scheduled post and never schedule a video the other chat already scheduled: it would publish twice. The Rocket Short is scheduled on YouTube for 2027-01-01 16:00. Before scheduling anything, check log.md for what the other chat scheduled.
- Publishing, checks, Metricool, logging and reporting stay as in the steps below (no «الجزء» pill or « | الجزء N» in the title, no series block in meta.json; end with «اشترك» and the next machine).

**Narrator voice (owner's decision 2026-12-29, updated the same day: starts with the Shorts published Friday 2027-01-01; Shorts for 2026-12-30 and 2026-12-31, including Part 2 of the wireless-charger and ants series, keep the old cloned voice and old style):** the channel («وراها قصة» on YouTube) is narrated by the ElevenLabs library voice **Fahad** (`n1mWtQLxaIHH0B9jtygS`, "Fahad - Deep and Storied"). In script.json set `"voice":"elevenlabs"`, `"voice_id":"n1mWtQLxaIHH0B9jtygS"`, `"model":"eleven_v3"`, `"seed":7`, `"prefix":"[strong Saudi accent]"`, `"voice_settings":{"stability":0.5,"similarity_boost":0.8,"style":0.2,"use_speaker_boost":true}` (the settings of the approved sample `trials/elevator-sample-fahad` on branch saeed-trial-voice). One continuous read per video, so the tag is paid once. Natural, connected Saudi speech (سوالف, not reading); no full tashkeel, only where a word is truly ambiguous. Videos already voiced or scheduled before this stay as they are. Everything else in the section below (whisper check, credits, length) still applies.

**Arabic voice and language (owner's decision 2026-12-08, replaces the fusha rules below):** narrate with the owner-approved **cloned voice on ElevenLabs** in **white Saudi dialect (لهجة سعودية بيضاء)**. In script.json set `"voice":"elevenlabs"`, `"voice_id":"8SZpXaNXnp05c6v5xLyv"`, `"model":"eleven_v3"`, `"rate":"+0%"` (the owner compared samples and chose v3). The API key is injected by the session proxy for api.elevenlabs.io; never put a key in files. The owner has the voice owner's permission.
- Style = the reference ad: short spoken lines talking straight to one person («اللي»، «شوي شوي»، «لين»، «مرّة»، «بعدين»), an opening question, a short pause before the key point («والأهم،»), a clear ending. Easy white dialect any Arab understands; no slang that only one region uses.
- The engine reads the WHOLE script in one ElevenLabs request (like the approved sample) and splits it with character timestamps, so end every `tts` line with natural punctuation («،» inside a thought, «.» or «!» or «؟» at its end).
- `caption` = the dialect line without diacritics; `tts` = the same line (light tashkeel only where a word is ambiguous), numbers as words, «،» for pauses.
- After `voice.py`, transcribe `build/audio.wav` with faster-whisper (`HF_HUB_DISABLE_XET=1`, model medium, language ar) and compare with the captions; reword and regenerate any line that comes out wrong. Keep the Arabic video 30–35 s.
- Credits: Starter plan, 40,000 characters/month (about 600 per day for two videos). Check `GET /v1/user/subscription` at the start of a run; if fewer than 2,000 remain, or ElevenLabs fails after retries, fall back to the fusha rules below with ar-SA-HamedNeural, and tell the owner in the report and by PushNotification.
- First comments for Arabic videos may be in the same white dialect.

**Fallback only** (when ElevenLabs is unavailable): Language for everything the viewer sees or hears in Arabic: **simplified Modern Standard Arabic (فصحى مبسطة)** (owner's choice 2026-11-24, after dialect narration sounded bad).
- `caption`: clear fusha without diacritics, short.
- `tts`: the same sentence **fully vowelled with tashkeel** (e.g. «جَرَّةُ الفَخّارِ تُبَرِّدُ الماء!»), numbers written as words, «،» instead of «…». Diacritics are what make the voice pronounce correctly; never skip them.
- Voice `ar-SA-HamedNeural` at rate `+5%` (the owner listened to samples and picked this). No dialect words in narration or on-screen labels.
- The 2026-11-24 episodes are the reference for wording, tashkeel and labels.
Report to the owner in Arabic. **Links are clickable** (markdown `[text](url)`), never only inside a code block, so the owner opens them with one tap (owner's request 2026-12-18). **Text the owner may copy (titles, key names, text to paste) goes in its own code block** (```), so the app shows a copy button next to it (owner's request 2026-12-08).
The skills mention `~/.claude/youtube/voice.md` and asking for the creator's videos: this channel has no voice file and nobody to ask during the run. The voice is the reference episode's style. Skip that step and do not wait for input. The skills' "ship it, or change it?" gate is replaced by the owner's standing approval above.

## Series format (owner's request 2026-12-19, from 2026-12-20 on)
Why: about 70,000 views since 2026-11-23 (2,500–4,000 a day) but only 35 subscribers; people watch and leave. The goal now is subscribers.
- **Every topic is a two-part series.** Part 1 explains the first half and stops at the best moment (an open question the viewer wants answered); Part 2, published the next day in the same slot (A at 13:00, B at 18:00), opens with a 1-line recap and finishes the story with the payoff. Then start a new series in that slot. So on any day each slot carries either a Part 1 (new topic) or a Part 2 (yesterday's topic). Pick a new topic only for a slot whose last post was a Part 2.
- **Clear subscribe call at the end of every Short**, spoken and on screen: Part 1 ends «الجزء الثاني بكرة، اشترك لا يفوتك!»; Part 2 ends by teasing the next series, e.g. «بكرة سلسلة جديدة: <teaser>، اشترك!». The last scene shows a red «اشترك» button with a bell (see `endCard` in episodes/2026-12-20-wifi/scene.js). English: «Part 2 tomorrow: subscribe, don't miss it!».
- **Part number on the cover and in the title:** cover gets a red pill «الجزء ١» / «Part 1»; titles end with « | الجزء 1» (Arabic) or include «Part 1» (English). Store `"series": {"name","part","of","next"}` in meta.json; `next` says what Part 2 must cover.
- Part 2 must still stand on its own for a new viewer (recap line), and both parts follow every other rule in this file (facts, 30–35 s, hook with a number, sounds, drawing quality). The first comment of a Part 1 asks viewers to guess the answer.

## Fixed facts
- Metricool brand (blogId): `8317657`, timezone `Asia/Riyadh`, YouTube is the only connected network.
  - **Two Metricool connectors may be attached.** The second one belongs to a different channel, How Money Moves (brand 8401702). Never use it.
  - At the start of a run, call getBrandSettings on each Metricool connector and use only the one that returns 8317657.
  - Before every createScheduledPost, check that the blogId is 8317657.
- **Each run makes the NEXT day's content** (owner's standing order, 2026-11-25): the run on day D builds two videos and schedules them for day D+1 as soon as every check passes. Never ask the owner for approval or confirmation, and never stop to wait for a reply; the owner gave permanent approval.
- Publish times (on day D+1): video A at **13:00**, video B at **18:00** Asia/Riyadh (both inside Metricool's best-time window; the peak is 15:00–17:00).
- The two videos of a day must be on different topics and look different (different scenes and visual metaphors), so the channel never reads as mass-produced. YouTube does not monetise repetitive or templated content, so variety matters.
- GitHub access (2026-11-29): this Claude account's GitHub connection is shared by all its channels and is currently `howmoneymovessa-debug`, which the owner added as a Write collaborator on this repo. If a push fails with 403, run `gh api user --jq .login` and `gh api repos/hashem9966/youtube-shorts --jq .permissions.push`, and tell the owner which account is connected and that it needs Write access here.
- Video hosting: files committed to `main` are public at
  `https://raw.githubusercontent.com/hashem9966/youtube-shorts/main/<path>`. Metricool downloads the video from that URL.
- Voice: edge-tts `ar-SA-HamedNeural`, rate `+5%` (host `speech.platform.bing.com` is allowed in this environment; `engine/voice.py` passes the session proxy).

## English version (STOPPED 2026-12-19, reference only)
- `script.json` gets an `"en"` block: `{"title", "voice":"en-US-AndrewNeural", "rate":"+10%", "lines":[{"caption","tts"?}...]}` with exactly one entry per Arabic line (timing is shared). Write natural, punchy English for a global audience, not a word-for-word translation; keep each line ≤ 7 words.
- In `scene.js`, write every on-screen word as `T('عربي','English')`, lay out multi-word headlines left-to-right when `LANG==='en'`, and use western digits in English (`T(AR(n), String(n))`). Set `window.HIGHLIGHT` with Arabic and English keywords. See the reference episode.
- Hooks: the English hook is scored directly with `hookscore.py`; titles with `title.py`. Store the English title, description and tags under `"en"` in `meta.json`.
- Build both with `engine/make.sh episodes/<ep>` → `video.mp4` and `video-en.mp4`. Preview English too: `node engine/render.js episodes/<ep> --lang en --preview ...`.
- **Where English goes:** the owner chose to post English on the SAME channel (brand 8317657), at **15:30** (video A) and **21:00** (video B) Asia/Riyadh. If `getBrandSettings` ever shows a second brand for an English channel, ask in the report before moving English there.
- Owner review: the report arrives the day before publishing; the owner may reply with edits. With no reply, the scheduled posts go out.

## Steps

1. **Setup.** `pip install -q edge-tts`. Run from the repo root. **First check `log.md` and Metricool `getScheduledPosts` for tomorrow (D+1):** if tomorrow's videos are already scheduled, do not make new ones; only do steps 2, 11 and 12. Also check that today's posts exist; if a day has nothing scheduled, report it.
2. **Look at the channel first.** Use Metricool `getAnalyticsDataByMetrics` (brandId 8317657, last 14 days) with
   `YTVP17,YTVP05,YTVP06,YTVP08,YTVP09,YTVP11,YTVP12` (title, url, views, avg view duration, likes, comments, shares)
   and `YTEV01,YTEV05` (subscribers, gained). Append today's numbers to `log.md`.
   If competitors are set up in Metricool, also pull `YTCV06,YTCV04,YTCV07` (competitor video title, url, views) for the last 30 days.
3. **Pick the topic.**
   - **Default source: `content-plan.md`** (20-day plan, owner's request 2026-11-25). Take the row whose publish date is D+1: A from the A row, B from the B row. Follow its hook and visual idea, but improve them if analytics say so, and verify every fact as usual. Skip a row whose topic is already in `log.md`. When the plan runs out, go back to the rules below.
   - First, what our own channel shows works: which of our past topics/hook styles got the most views and longest average view duration.
   - Then competitor videos with the most views (step 2), and the `yt-viral` skill's way of judging: rank by how far a video beat its own channel's median, then name the formula. Make our own version of the *idea*; never copy a video's script, visuals, title or branding.
   - Otherwise take the first unchecked topic in `topics.md`.
   - Never repeat a topic that is already in `log.md`. Tick the chosen topics in `topics.md`.
   - Choose two topics per run: one from the strongest-performing pattern so far, and one that tests something new (a new subject area or hook formula). Say in the report which test it is.
   - **Every Friday**, also do a short channel review in the spirit of the `yt-audit` skill: retention and views per video, which hooks and topics win, and ONE change to apply next week. Reorder `topics.md` to match, and add new topics when fewer than 15 remain.
4. **Facts.** Write down each factual claim the video makes. Verify any claim you are not certain of with WebSearch; prefer encyclopedias, universities and official agencies. Use round, well-established numbers only, with «حوالي» where appropriate. Never invent a number. If a claim cannot be verified, cut it.
   Avoid medical advice, religion, politics, and anything dangerous to try at home.
5. **Script (follow the `yt-script` skill).** Write 5 hooks, translate each to English and score them with
   `python3 .claude/skills/yt-script/hookscore.py --hook "..."` (the scorer only reads English), keep the best.
   The structure is a hook (≤4 s, an open question), then the mechanism in 3–5 beats with one idea per beat, a one-line payoff, and a last line that loops back to the first.
   14–16 caption lines, each ≤ 6 words; aim for a 30–35 s Arabic video (Friday review 2026-11-27: shorter videos for higher completion; the final video must stay under 60 s).
6. **Build the episode** in `episodes/<YYYY-MM-DD>-<slug>/`:
   - `script.json`: same schema as the reference episode. `caption` is what's shown, `tts` is what's spoken (write numbers as words, e.g. «أربعمية», and use «،» instead of «…»), `at` = [start,end] in DESIGN time (0–30 s), `scene_start` true on the first line of each scene, `sfx` in design time (whoosh at scene changes; pop/ding/spark/boom where they fit).
   - `scene.js`: original animation drawn with the helpers in `engine/lib.js` (txt, stroked, chip, rr, arrow, glow, drop, bolt, flames, burst, barrel, sceneAlpha, seg/eo/back…). Define scene functions on design time, then `drawScenes(t)` and `drawCover()` and export both on `window`. Read the reference episode's `scene.js` before writing.
   - Layout rules: 1080×1920. Keep visuals inside x 90–940 and y 260–1300. Captions are drawn by the engine at y≈1430, so nothing important may sit at y 1330–1530. Keep the bottom 380 px empty for the Shorts UI. Keep the palette consistent across episodes.
   - Every beat must show something moving that matches what is being said.
   - **Drawing quality (owner's request 2026-12-08):** give objects volume and depth, not flat fills: `vfill(col,y0,y1)` (top-lit gradient) and `rfill(col,x,y,r)` (round objects), `groundShadow` under things that stand on something, `shine` on glossy/metal/glass, `particles('bubble'|'dust'|'spark'|'sand'|colour,…)` for living backgrounds, light rays/texture where they fit. The renderer already adds a per-scene camera push-in, soft drop shadows and a light/vignette pass; never fight them.
   - **Realistic sound effects (owner's request 2026-12-08):** every visible action gets its own real sound from `sfx/` (library list in `sfx/library.json`: wind, metal_clank, car_engine, water_splash, bubbles, fire_crackle, electric_zap, rumble…). In script.json `"sfx": {"<name>": [time, [time, volume], …]}` in design time. If a sound the scene needs is missing, add it once with `python3 engine/make_sfx.py <name> "<English prompt>" <seconds>` (ElevenLabs sound generation, about 10–20 credits) and commit it. Keep `whoosh` only for scene changes; do not reuse the same 2–3 sounds for everything.
7. **Check visually before rendering.** `python3 engine/voice.py episodes/<ep>`, then
   `node engine/render.js episodes/<ep> --preview 1,5,10,15,20,25,29` and view each PNG in `build/preview/` plus `cover.png`. Fix overlapping or clipped text, empty frames, and anything unreadable. Repeat until it is clean.
8. **Render.** `engine/make.sh episodes/<ep>`. Confirm 1080×1920, H.264 + AAC, and duration < 60 s.
9. **Package (follow `yt-package` and `yt-seo`).**
   - **Title:** write 10, run `python3 .claude/skills/yt-package/title.py <file>`, pick the best. It must carry a concrete number or name, stay ≤ 60 chars, and its words must match the real duration if a duration is mentioned.
   - **Cover text:** ≤ 3 words, different words from the title.
   - **Description:** the first 2 lines contain the words people search for. Add 2–3 hashtags, including `#shorts`.
   - **Tags:** ≤ 15.
   - Save it all in `episodes/<ep>/meta.json`: title, description, tags, hooks with their scores, and the facts checked with their sources.
**Anything that needs the owner → phone (owner's request, 2026-11-25 and 2026-11-27).** Whenever the run needs the owner for anything (an approval prompt, a failed step, a disconnected tool, a missing permission, a YouTube setting), send a PushNotification right away, one Arabic line naming what to do. Do not wait for the final report.
**Approval prompts → phone (owner's request, 2026-11-25).** Right before the first Metricool `createScheduledPost` of a run (and before any other call that may stop for a one-time approval), send a PushNotification in Arabic, e.g. «محتاج موافقتك في التطبيق لجدولة فيديوهات بكرة». If a call comes back denied or unanswered, send another PushNotification saying what is waiting, then carry on with the rest of the run.

10. **Publish.** `git add` the episode (keep `build/` out; it is gitignored), commit, then `git push origin HEAD:main`.
    `curl -sI` the raw video URL and require HTTP 200 and a `video/mp4` or `application/octet-stream` content type.
    Then Metricool `createScheduledPost` with:
    - providers `[{"network":"youtube"}]`, media `[raw video URL]`, text = description, autoPublish true;
    - youtubeData `{"title":…, "type":"short", "privacy":"public", "tags":[…], "category":"EDUCATION", "madeForKids":false, "isAiGeneratedContent":false}`;
    - publicationDate `{"dateTime":"<tomorrow>T13:00:00"|"<tomorrow>T18:00:00","timezone":"Asia/Riyadh"}` for video A and B;
    - firstCommentText: one short question to the viewers about the topic (white dialect allowed), to start comments.
    Confirm the response shows the youtube provider PENDING or PUBLISHED.
11. **Log.** Append a row to `log.md` with the date, topic, title, video path, Metricool plannerUrl and status. Commit and push.
12. **Report**, in Arabic and short. The owner asked to be told when the day's content is ready, so first send a push notification with the PushNotification tool (load it with ToolSearch "select:PushNotification"). Make it one Arabic line, e.g. «فيديوهات اليوم جاهزة: <A> و<B>، أول نشر 1:00 الظهر». Then write the final message:
    - tomorrow's two videos: each one's title, publish time and Metricool link;
    - channel numbers: subscribers, views in the last 24 h/7 d, and the best video so far;
    - what the numbers suggest for the next videos (one line);
    - anything that failed or needs the owner.
