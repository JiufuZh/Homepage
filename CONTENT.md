# Homepage content

Public facts and wording for [index.html](index.html), reviewed December 14, 2026. Sources: the resume, explicit user clarifications and inspected implementation. Preserve the distinction between demonstrated behavior and implementation notes.

## Profile

Jiufu Zhou, Seattle, Washington. [Email](mailto:zjfu2003@gmail.com), [GitHub](https://github.com/JiufuZh).

University of Washington MS student. Connect the two DeepBrain projects, the separate H3 competition entry and the Albany study to their sections.

Technical focus: web applications, applied machine learning and AI-assisted learning tools.

- University of Washington: MS Information Management, expected June 2027; GPA 3.90/4.00.
- University at Albany, SUNY: BS Informatics, May 2025; GPA 3.88/4.00.

## Internship

DeepBrain Technology (StaySafeNow, Inc.), Tenafly, NJ, hybrid. Software Development Engineer Intern, May–September 2026. Both projects are internship work.

## Chess Coaching

React, FastAPI, Stockfish WASM, OpenAI API.

Built the interface and feedback features that turn a game review into a lesson: find the mistake, compare a better move, then practice the idea on the board.

Contribution includes Stockfish in a Web Worker, request cancellation and result versioning; checks for LLM response structure and consistency with engine evidence; API-failure fallbacks; and saved reviews that reopen without another LLM call.

Two walkthroughs contain seven steps: **Review & explain** covers import, review, coaching and Qe7 preview; **Practice a mistake** covers the exercise, staged hint and Qxf7# solution. These are original local app screenshots. Qe7 is a preview overlay, not a played move. Coaching uses local engine evidence, with no live LLM request.

Separate implementation notes cover configurable teaching profiles, candidate exploration, FEN/board editing, multi-move practice, saved reviews and practice history. These verified capabilities extend beyond the recorded coverage; do not imply new footage or measured learning gains.

## Fog of War Chess Engine

Python, PyTorch, FastAPI, JavaScript.

From partial-board observations to a move in the browser. My work covered data preparation, policy-and-value training, and the script that puts model predictions into play.

The internship archive contains **1,554 games and 88,949 plies**. Contributions include player-visible observations, masked opponent histories, whole-game splits, policy/value training, self-play updates, checkpoint resumption and the FastAPI/browser bridge.

Five walkthroughs contain 19 steps:

- **Prepare observations:** original replay and encoders process a synthetic example; rendered outputs show visible input, masked history and whole-game splits.
- **Train a model:** original CPU training runs on a tiny synthetic fixture; a local event viewer displays observed training and checkpoint events.
- **Resume a checkpoint:** a second process restores weights and optimizer state, completes the next epoch and saves the browser demonstration's checkpoint.
- **Run self-play:** an actual capped rollout is reconstructed from saved moves as White's visible input. Model weights change, optimizer state is saved and the checkpoint reloads. No model promotion or strength result is claimed.
- **Play in the browser:** the original userscript connects a permitted local test-board adapter to real inference using the resumed training checkpoint, applies e2→e4 and reads back the board.

These local runs are separate from historical training. Dataset counts do not describe the fixture. Rendered execution traces and capture tools are not original product UI. The browser demonstration shows one decision, not an autonomous online match. “Browser script” means the integration userscript, not LLM-generated code.

## 4K Image Inference Optimization · S47–S48, S51

The title emphasizes the task. The introduction names the model, MiniMax-H3-Image. December 2026 GitCode Ascend competition. Six steps at original precision, 4096 × 4096 PNG, 441 overlapping tiles split 221/220 across two chips. The illustration shows the assignment.

Approved local results after warmup, up to five requests in flight, 15 images per run. Two launches took 335.297 and 335.172 seconds per batch, averaging 22.353 and 22.345 seconds per image. Median request latency was 111.157 and 111.094 seconds. Each run matched all 15 reference RGB and PNG hashes. No competition score.

Separate vLLM-Omni tests measured peak additional allocation. [Assembly](https://github.com/vllm-project/vllm-omni/pull/12317#issuecomment-7724408849) cut the full decode peak by 28.74%. [Direct packing](https://github.com/vllm-project/vllm-omni/pull/12318#issuecomment-7724410998) cut the tile stage peak by 24.89%. These savings apply at different stages. No consistent speedup.

## Research

Show the Instagram study first and struvite second, with independent advisers, dates and status.

### Health supplement promotion

University at Albany, SUNY, August 2024–May 2025. **Transparency and message processing in health supplement promotion on Instagram** is the resume project title, not a verified NCA abstract title.

Designed and refined a codebook for **417 Instagram posts** promoting branded health supplements: sponsorship disclosure, influencer type, product category and Elaboration Likelihood Model (ELM) message-processing routes. Multi-stage analysis achieved intercoder reliability of **0.95–1.00** and showed missing sponsorship labels and heavy peripheral-route persuasion among influencers in the sample. Statistical analysis and exploratory Python work examined associations among influencer characteristics, disclosure transparency and processing strategies. Do not infer coefficient type, significance or causality.

Advised by [Prof. Archana Krishnan](https://www.albany.edu/communication/faculty/archana-krishnan) and PhD candidate Alex R. Stankus. A co-authored extended abstract was accepted for presentation at the [112th NCA Annual Convention](https://www.natcom.org/nca-112th-annual-convention/), November 2026; not already presented/published. The [February 2026 adviser CV, page 12](https://www.albany.edu/sites/default/files/resumes/Archana%20Krishnan_CV%20%28Feb%202026%29.pdf#page=12) lists related “Unlabeled influence” work as a COMET submission. Neither link verifies an exact NCA abstract.

### Struvite nutrient release

**Wastewater-derived struvite for sustainable agriculture: characterization and controls on nutrient release.** User-supplied title. Research Aide, University at Albany ESE Research Lab, Albany, NY, February–May 2025. Advised by [Prof. Rixiang Huang](https://www.albany.edu/environmental-sustainable-engineering/faculty/rixiang-huang) and PhD candidate Shyrill F. Mariano.

Tracked three struvite types dissolving in organic acids and deionized water over 24 hours using inductively coupled plasma (ICP) measurements, with pH at seven time points. Soil-column experiments simulated environmental conditions with ICP dissolution measurements. Cleaned/processed ICP and pH data and visualized factors affecting dissolution. No resulting publication, authorship or agricultural-performance outcome is verified.

## Disclosure

Publish approved demonstrations, profile, research and selected H3 results only. Exclude private source, datasets, reports, unapproved metrics, credentials, phone/address, original resume files and private repository links. No unverified latency, cost, model gains, GRU architecture or rating claims.
