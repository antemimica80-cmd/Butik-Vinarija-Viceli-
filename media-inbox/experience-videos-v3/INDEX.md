# Wine Experience — promo video v3 (people: F 4:5, G triptych)

Third round from the same Google Photos album (names v01–v63 as in `../experience-videos/INDEX.md`; sources are **not** committed). Client feedback on v2 (D, E): "Why didn't you put people in? Put in more people, showing how they enjoy it."

**Share of guests on screen:** F — every shot (100 %). G — 78 % of panel time; each panel has one short establishing shot, and they are staggered so that at least two of the three panels show guests (apart from moments inside a dissolve).

Common: original colours, no audio, 30 fps, 0.5 s cross-dissolves, seamless loop, H.264 High (preset slow), yuv420p, `+faststart`. No WebM this round.

![contact sheet](contact-sheet.jpg)

## Cut F — 4:5, 18.1 s, 8 shots of 2.77 s

1080×1350 crop of the 1080×1920 frame, not rescaled apart from the stabiliser zoom (see below).

| # | what the people are doing | source | in → out (s) | crop top y | stabilised (zoom) | sharpness |
|---|---|---|---|---|---|---|
| 1 | couple in each other's arms above the sea (opening) | v04 | 0.0 → 2.77 | 330 | yes (0.7 %) | 1047 |
| 2 | guest tasting wine by the sea | v31 | 0.5 → 3.27 | 150 | no | 706 |
| 3 | two guests at the long table, red wine in front of them | v05 | 4.0 → 6.77 | 330 | yes (3.2 %) | 281 |
| 4 | two friends laughing and talking, sea behind | v06 | 3.0 → 5.77 | 330 | yes (2.4 %) | 282 |
| 5 | friends talking at the table above the vines | v58 | 0.5 → 3.27 | 330 | no | 165 |
| 6 | three friends raising their glasses | v60 | 0.2 → 2.97 | 230 | yes (0.6 %) | 662 |
| 7 | five friends together above the sea, wine in hand | v07 | 4.2 → 6.97 | 570 | no | 164 |
| 8 | long table in evening light, guests talking (loops to 1) | v53 | 5.5 → 8.27 | 450 | yes (0.6 %) | 76 |

| file | size | notes |
|---|---|---|
| `cut-F-1080x1350.mp4` | 4.80 MB | crf 30 |
| `cut-F-864x1080.mp4` | 2.88 MB | lanczos downscale, crf 31 |
| `cut-F-poster.jpg` | 0.28 MB | 1080×1350, q85, @ 13.0 s (three friends, glasses raised) |

## Cut G — 16:9 triptych, 18.0 s, 1920×1080

Layout as v2 cut E: three full portrait frames scaled **down** to 600×1067 at x = 46 / 660 / 1274, y = 6, on #111 with 14 px gaps. Four shots per panel; the panels are offset by 0 / 0.6 / 1.2 s so they do not all change together.

| panel | what the people are doing | source | in → out (s) | stabilised (zoom) | sharpness |
|---|---|---|---|---|---|
| left 1 | *establishing: sea over the pines* | v08 | 13.0 → 18.0 | yes (0.8 %) | 722 |
| left 2 | guest tasting wine by the sea | v31 | 0.3 → 7.3 | no | 709 |
| left 3 | three friends raising their glasses | v60 | 0.0 → 4.0 | yes (0.9 %) | 682 |
| left 4 | guests at the long table with red wine | v05 | 3.4 → 7.4 | yes (2.6 %) | 281 |
| centre 1 | three friends with wine, laughing, sea behind | v59 | 2.4 → 9.2 | yes (1.8 %) | 737 |
| centre 2 | *establishing: vines and red chairs* | v51 | 2.2 → 6.2 | yes (0.2 %) | 857 |
| centre 3 | two friends laughing and talking | v06 | 2.6 → 6.6 | yes (2.0 %) | 284 |
| centre 4 | friends talking at the table | v58 | 0.0 → 5.2 | no | 170 |
| right 1 | guests relaxing at the table at golden hour | v28 | 0.0 → 6.0 | yes (2.8 %) | 96 |
| right 2 | long table, guests talking | v53 | 4.5 → 9.1 | yes (0.8 %) | 83 |
| right 3 | *establishing: table set, vines and sea* | v41 | 21.9 → 26.3 | yes (5.9 %) | 418 |
| right 4 | five friends together above the sea | v07 | 4.0 → 9.0 | yes (3.6 %) | 130 |

| file | size | notes |
|---|---|---|
| `cut-G-1920x1080.mp4` | 5.74 MB | crf 31 |
| `cut-G-1280x720.mp4` | 2.81 MB | lanczos downscale, crf 31 |
| `cut-G-poster.jpg` | 0.37 MB | 1920×1080, q85, @ 5.5 s (tasting · friends · golden hour) |

## Things to know

- **Stabiliser zoom.** `vidstabtransform optzoom=1` (same as v2) enlarges a frame slightly to hide its moving borders. In F that means five shots are enlarged by 0.6–3.2 %; nothing else is upscaled. In G every panel is still a net downscale.
- **Same guests twice.** v59 and v60 are the same three friends, and v06 / v07 the same group; both pairs appear in G, in different panels.
- **Softer shots.** v53 (76–83) and v28 (96) are evening light and measure lowest; they were kept for the atmosphere.
- **Recognisable guests.** Faces are clearly visible in most shots; check that these guests agreed to be on the website before publishing.

## How shots were chosen

All 59 usable videos were reviewed by eye on contact sheets (v47, v48, v57, v63 excluded as before). 16 videos with people, plus v01–v03, v08 and v09, were also measured at 5 samples/s: faces (Haar frontal + profile), people (HOG), sharpness (variance of the Laplacian), motion and jitter. Face detection misses profiles, sunglasses and backlit guests, so the final choice was made by eye. Sharpness in the tables is the median over the full frame of the window used.

Rejected: v52 (toast at the long table — the best moment in the album, but sharpness ≈ 42 and heavy shake), v37 (sharpness 12–42 while the person is in frame), v12 (an edited compilation of other clips), v22/v23 (walking, heavy shake), v29 (night, blurry), v45/v46 (phones, people cut by the frame), v54/v55 (backs to camera). There is no usable shot of wine being poured for a guest.

## Checks

All four MP4s decode end to end with `ffmpeg -f null` (0 errors). Loop seam, mean frame difference in the lossless masters: F 5.1 (previous steps 4.3–4.7), G 1.9 (previous steps 2.0–2.2) — the wrap is just the last step of the closing dissolve.
