# Social Reel (9:16)

A vertical 1080×1920 template for Instagram Reels, YouTube Shorts and TikTok:
voiceover, word-by-word captions synced to the voice, six scenes with
push transitions, and a progress rail. About 15 seconds.

Scenes: hook → promise → rule 1 → rule 2 → rule 3 → call to action.

## Make a new Reel from it

1. **Write the script.** Edit `script.txt`, one sentence per line. Short
   sentences read best as captions.
2. **Generate the voice and captions.**

   ```bash
   pip install kokoro-onnx soundfile numpy
   npx hyperframes tts "warm up"          # downloads the voice model once
   python3 scripts/build_voice.py --voice am_michael --speed 1.1
   ```

   This writes `narration.wav`, refreshes the `WORDS` caption block in
   `index.html`, and prints each sentence's start and end time.
   Run `npx hyperframes tts --list` to see all voices.

3. **Edit the scenes.** In `index.html`, change the on-screen text in each
   `.scene`, then line up the scene timings with the printed sentence times:
   - `push("#s1", "#s2", 3.45)`: the time each scene slides in (about 0.25s
     before its sentence starts).
   - The `tl.from(...)` entrance times for each scene (shortly after its push).
   - `data-duration` on `#root` and on `#narration`, and `DURATION` in the
     script: the audio length plus about 1.2s.
   - `EMPHASIS`: caption words to keep in the accent colour.
4. **Change the look.** The palette is declared at the top of the `<style>`
   block (background, text, accent). The fonts are Anton (headlines),
   Instrument Serif (italic voice lines) and JetBrains Mono (labels).
5. **Check and render.**

   ```bash
   npx hyperframes lint
   npx hyperframes validate
   npx hyperframes preview                       # optional: studio editor
   npx hyperframes render --quality high --output renders/reel.mp4
   ```

## Platform notes

- Keep important content out of the bottom ~350px and right ~120px, where
  Instagram and YouTube draw their buttons and captions. The layout already
  does this.
- For your own footage, add a muted `<video>` inside a scene and keep the
  audio as a separate `<audio>` element (see the `hyperframes` skill).
- Add background music as a second `<audio>` on its own `data-track-index`
  with `data-volume="0.15"` or so, under the voice.
