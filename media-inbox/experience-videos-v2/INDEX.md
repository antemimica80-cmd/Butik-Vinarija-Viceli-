# Wine Experience — promo video v2 (D: 4:5 native, E: triptych)

Second round of silent, seamlessly looping cuts from the owner's shared Google Photos album (63 portrait 1080×1920 phone videos; naming v01–v63 is the same as in `../experience-videos/INDEX.md`). Source files are **not** committed.

**What's different from v1:** nothing is upscaled. v1's 16:9 cuts were a 1080×608 band blown up 1.78×; here **D** is a native 1080×1350 crop of the portrait frame (pixel-for-pixel), and **E** shows three full portrait frames side by side, each scaled *down* (1080×1920 → 600×1067). Shot selection was much stricter (measured, then checked by eye), see below.

Common to both: original colours (no grading/filters/LUTs), no audio, 30 fps, 0.6 s cross-dissolves, seamless loop — the last shot dissolves into the opening shot and the file ends on the frame just before the first frame, so `<video loop>` has no visible seam (checked: last frame vs first frame side by side). H.264 High, yuv420p, `+faststart`; WebM is VP9 `crf 36, b:v 0`. All files were decoded end to end with `ffmpeg -f null` (0 errors).

![contact sheet](contact-sheet.jpg)

## How shots were chosen

- Every source was analysed at 10 samples/s on full-resolution grey frames: **sharpness** = variance of the Laplacian, **motion** = mean Farneback optical-flow magnitude (px per 1/30 s at full res), **jitter** = high-frequency part of the global (median) flow, plus mean luma and clipped-highlight fraction. Each video's best windows were ranked by 10th-percentile sharpness ÷ motion ÷ jitter.
- Top windows were then checked by eye on contact sheets and 1:1 crops. Rejected: v47, v48, v57 (TikTok watermark / filters), v63 (red sunset through swing ropes — sharpness only 8–16, soft), v05/v12/v52/v53 (crowded table, shaky or dim), v59/v60 (posing for the camera), v37 (pour — the pourer's towel fills the top of the frame), v22/v23 (walking, heavy shake), v29 (night, blurry), v32/v36 sunsets were softer than v26 for D.
- Sharpness is content-dependent (open sky and sunset gradients score low by nature), so scores compare windows within similar scenes, not across them.
- Slightly shaky windows were stabilised with `vidstabdetect` (shakiness 5, accuracy 15) → `vidstabtransform` (smoothing 20, `optzoom=1`, bicubic) **before** cropping/scaling.

## Cut D — 4:5, 16.8 s, 8 shots, native 1080×1350

Each shot is a 2.7 s source window (incl. dissolves); the 1080×1350 crop is taken straight from the 1080×1920 frame at the given top offset — no scaling.

| # | story beat | source | in → out (source s) | crop top y (of 1920) | stabilised | sharpness (median Lap. var) | flow |
|---|---|---|---|---|---|---|---|
| 1 | arrival — sea glitter over the pines | v08 | 16.0 → 18.7 | 300 | yes | 918 | 1.38 |
| 2 | vines on the slope, red chairs at the long table | v51 | 5.3 → 8.0 | 150 | yes | 1250 | 0.42 |
| 3 | table set under the pergola, sea behind | v41 | 14.5 → 17.2 | 350 | no | 373 | 0.17 |
| 4 | rosé bottle and glass on the terrace | v17 | 10.5 → 13.2 | 400 | no | 253 | 0.20 |
| 5 | white wine glasses against the sea | v03 | 12.4 → 15.1 | 450 | yes | 215 | 0.38 |
| 6 | guest tasting by the sea | v31 | 4.7 → 7.4 | 225 | no | 719 | 0.31 |
| 7 | golden hour — guests relaxed at the table | v28 | 1.4 → 4.1 | 380 | no | 127 | 0.49 |
| 8 | sunset over the sea (loops back to 1) | v26 | 0.1 → 2.8 | 100 | no | 94 | 0.47 |

Files:

| file | size | notes |
|---|---|---|
| `cut-D-1080x1350.mp4` | 4.81 MB | crf 28 (crf 24–27 were 8.8 / 7.5 / 6.5 / 5.6 MB) |
| `cut-D-864x1080.mp4` | 2.86 MB | lanczos downscale, crf 29 (crf 28 was 3.30 MB) |
| `cut-D-864x1080.webm` | 6.30 MB | VP9 crf 36 as specified — larger than the MP4 (sea glitter and leaves are very detailed); serve MP4 first or raise VP9 crf if size matters |
| `cut-D-poster.jpg` | 0.19 MB | 1080×1350, q85, @ 9.0 s (wine glasses against the sea) |

## Cut E — 16:9 triptych, 18.0 s, 1920×1080

Three portrait panels, each a full 1080×1920 frame scaled **down** to 600×1067 (lanczos), on a #111 background: panels at x = 46 / 660 / 1274, y = 6, 14 px gaps. Each panel shows three 6.6 s shots (6.0 s each + 0.6 s dissolve); the panels change in a stagger — left, then centre 0.6 s later, then right 0.6 s after that (changes at ≈4.2 / 4.8 / 5.4 s, 10.2 / 10.8 / 11.4 s, 16.2 / 16.8 / 17.4 s), like a living gallery wall. Each panel track loops on its own, so the whole file loops seamlessly.

| panel | # | source | in → out (source s) | stabilised | sharpness | flow |
|---|---|---|---|---|---|---|
| left | 1 | v08 — sea glitter over the pines | 13.0 → 19.6 | yes | 901 | 1.59 |
| left | 2 | v17 — rosé bottle and glasses under the roof | 0.1 → 6.7 | no | 225 | 0.56 |
| left | 3 | v25 — fish on the grill above the sea | 0.1 → 6.7 | yes | 639 | 1.50 |
| centre | 1 | v51 — vines and red chairs at the table | 2.2 → 8.8 | yes | 1234 | 0.46 |
| centre | 2 | v31 — guest tasting by the sea | 1.0 → 7.6 | no | 711 | 0.37 |
| centre | 3 | v28 — golden hour at the table | 0.1 → 6.7 | yes | 137 | 1.32 |
| right | 1 | v41 — table set, vineyard and sea | 21.9 → 28.5 | yes | 582 | 1.71 |
| right | 2 | v13 — Dingač bottles against the sea | 0.1 → 6.7 | no | 136 | 0.41 |
| right | 3 | v36 — sunset over the slope, vine leaves | 0.1 → 6.7 | no | 55 | 0.99 |

(Flow here includes subject motion: sea glitter, the cook's hand, people moving.)

Files:

| file | size | notes |
|---|---|---|
| `cut-E-1920x1080.mp4` | 5.59 MB | crf 29 (crf 24 / 26 / 28 were 12.0 / 8.8 / 6.5 MB) |
| `cut-E-1280x720.mp4` | 2.79 MB | lanczos downscale, crf 29 (crf 28 was 3.25 MB) |
| `cut-E-1280x720.webm` | 5.89 MB | VP9 crf 36 — larger than the MP4, as with D |
| `cut-E-poster.jpg` | 0.58 MB | 1920×1080, q85, @ 2.0 s (sea · vines · table) |

## Contact sheet

`contact-sheet.jpg` — top row: 6 frames from D (0.75, 2.85, 4.95, 7.05, 9.15, 13.35 s); rows 2–3: 6 frames from E (2, 5, 8, 11, 14, 17 s; 5 s, 11 s and 17 s catch the staggered dissolves in progress).
