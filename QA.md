# Verification

## December 14, 2026 · S53–S54

Checked the first Research title, four authors in order and permalink against the [NCA entry](https://www.xcdsystem.com/nca/program/t7NPXli/index.cfm?pgid=3035&sid=56249&abid=188409). The research dates and conference date are distinct. Checked layouts from 320 to 1280px.

About and Projects now lead with 4K inference, followed by Chess Coaching and Fog of War. Local tests verified the new Projects default, keyboard focus, history and all three direct links. The three project articles and struvite entry are unchanged.

Pages deployed [c46dc30](https://github.com/JiufuZh/Homepage/commit/c46dc30). Live tests passed. The NCA link opened the correct abstract with Jiufu Zhou listed. Research and 4K screenshots at 390px and 1280px matched local captures.

## December 14, 2026 · S51–S52

The new title is 4K Image Inference Optimization. The phone link reads “4K Inference” and the introduction identifies MiniMax-H3-Image. Local tests covered the project name at nine widths, the unchanged `#minimax-h3` address, browser title, About link and existing walkthroughs.

GitHub Pages deployed `94ad998` successfully. The same tests passed on the live site. The 1280px and 390px tile map screenshots matched the local versions byte for byte.

## December 14, 2026 · S47–S50

Recalculated the two batch averages and checked the memory results against the public retests linked in [Content](CONTENT.md). The tile map illustrates the recorded assignment rule. The website does not include the source report or private repository. The GitHub Pages project path responds, while the former root URL returned 404.

Local Edge checks covered all five views at 320, 390, 560, 561, 760, 761, 900, 1001 and 1280 CSS pixels. No horizontal overflow. Inspected all three H3 topics at representative widths, shortened the phone labels and kept the model name together. A scrolled full-page screenshot misplaced the sticky header. A normal viewport capture and bounding rectangles confirmed its correct position.

Passed chip selection, table contents, hash reload, history, About link, Chess default, keyboard navigation, reduced motion, both chess viewers, focus restoration, all seven recording topics and page-change pausing. H3 controls were at least 44px high. Local links, unique IDs, ARIA references, script syntax and whitespace checks passed. These were browser tests using simulated viewport sizes.

GitHub Pages built [96f98e0](https://github.com/JiufuZh/Homepage/commit/96f98e02609380b67b5bfc52d7fca26109bea844). Its Git tree matched the local release exactly. Repeated the browser checks at the [original site](https://jiufuzh.github.io/Homepage/) and inspected the live H3 tile map and phone results table. All checks passed, including the [direct project link](https://jiufuzh.github.io/Homepage/#minimax-h3).

## October 22, 2026

This pass expands the project walkthroughs. Earlier checks are in [QA-HISTORY.md](QA-HISTORY.md).

| Check | Evidence / result |
|---|---|
| Scope and direction | Inspected 1265×712 incumbent project views. Preserve the accepted identity; move introduction above a larger recording, add a task selector and contextual notes, remove the redundant footer. Previously approved Jev agent simulation advised this direction; no API call. |
| Chess evidence | Two clips use seven existing real app captures, including the previously omitted hint. Original source images remain unchanged. Broader features are identified as implementation notes, not additional footage. No live LLM request. |
| FOW evidence | Five topics: observation preparation, CPU training, checkpoint resume, self-play, browser execution. Original-code data/self-play output is explicitly labeled as a rendered local execution trace. Training uses the earlier event viewer; browser footage uses the original userscript and local test board. |
| New execution | Original source hashes unchanged. Tiny synthetic fixture replay, visibility/history masking and disjoint game splits checked. Actual capped CPU self-play produced valid moves, changed weights, saved optimizer state and a reloadable checkpoint. No promotion or playing-strength claim. |
| Media | Seven GIFs have 26 frame entries. Every source and GIF exists; each GIF frame count and duration matches its clip metadata. New frames and caption strips visually inspected. |
| Controller | All 27 isolated checks pass: existing playback/loading/error/retry/modal lifecycle plus generated topics, poster-to-start playback, manual poster override, dynamic notes, original-image selection, failed initial loads and invalid poster fallback. |
| Navigation and structure | Grouped Projects and legacy routes pass. Static validation reports 28 resolved references, 19 unique IDs and valid ARIA references. Script syntax and diff whitespace checks pass. |
| Publication | GitHub Pages built `8894c41`; the public site loads the seven-topic version and no footer. |
| Desktop and tablet | Inspected desktop captures at a 1280×720 viewport and tablet at 900×1100. The larger media, top controls, readable notes and topic selection match the constrained baseline changes. Tablet media spans about 819px. |
| Phone | Inspected 390×844 top and media viewports; measured 320px controls. No horizontal overflow at 1280, 900, 390 or 320px. Playback targets remain 44px high and topics 48px. |
| Live interactions | All five FOW topics have one selected button, matching poster/count, note and GIF. Chess poster Play starts at step 1 and advances; switching to Practice pauses and the Hint step updates its note. Enlarge carries the correct image/context; Escape restores focus. |
| Keyboard and motion | Enter selects a topic. Reduced-motion disables timed playback and permits Next to the Hint. Changing to Research pauses FOW; project and research navigation preserve the expected views. Overrides restored. No browser warnings/errors observed. |

Private source, data, runs, checkpoints and detailed evidence stay in ignored `.research/` and `.qa/`. Only approved presentation assets are published. New Chess browser captures are unavailable in this environment; the page does not claim recordings of its broader feature set. No physical-device or formal accessibility-conformance claim.

Valid captures include `.qa/projects-fow-full.png`, `projects-desktop-final.png`, `projects-tablet-final.png`, `projects-phone-top-final.png` and `projects-phone-media-final.png`. Full-page capture was unreliable after resizing: two phone captures misplaced sticky elements, and a later desktop capture failed. They were not counted as layout passes; normal viewport captures and DOM measurements verified the affected states. A preview-control timeout recovered after resetting the viewport and reloading. Failure/retry behavior in this pass was checked by the isolated tests; earlier live failure checks remain in the history.
