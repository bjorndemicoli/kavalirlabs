# Kavalir Labs customer lifecycle demo

The demo runs for 34 seconds at 30 fps in 9:16 portrait. Open `index.html` in a browser to play or scrub the visual timeline. The MP4s include the instrumental score.

| Time | Scene |
| --- | --- |
| 0:00–0:03 | Customer signup |
| 0:03–0:13 | Automated onboarding |
| 0:13–0:20 | Inactivity and re-engagement |
| 0:20–0:30 | Subscription renewal |
| 0:30–0:34 | Connected systems and closing |

## Edit

| File | Contents |
| --- | --- |
| `index.html` | Scene copy, fictional client data, and interface layout |
| `style.css` | Brand colors, typography, layout, and poster styles |
| `timeline.js` | Scene timing, animations, workflow states, and poster content |
| `score.py` | Original instrumental score and cues |
| `render.mjs` | Master, social, web, and poster export settings |

The production folder includes the Inter and Space Grotesk fonts and their licenses. The sound is synthesized by `score.py` without external samples.

## Export

Use Node.js, Python 3, FFmpeg with `libx264`, and the WebP command-line encoder `cwebp`. From this source folder, install Playwright and its Chromium build and render the files.

```sh
npm install
npx playwright install chromium
npm run render
```

The exports are written to the sibling `exports` directory. You can set `VIDEO_OUTPUT` to choose another destination and `FFMPEG_PATH`, `CWEBP_PATH`, or `CHROMIUM_PATH` to use a local binary. To export review frames, run `npm run render -- --stills` with a separate `VIDEO_OUTPUT` directory.

| Export | Format |
| --- | --- |
| Master | 1080 × 1920 H.264 video and stereo AAC |
| Social | 1080 × 1920 H.264 video and stereo AAC |
| Web | 720 × 1280 H.264 video and stereo AAC |
| Poster | 720 × 1280 WebP |
