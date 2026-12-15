# IFIA anonymous project page

Static GitHub Pages draft: `index.html`, `styles.css`, and `site.js`. No build tool, external font, third-party analytics, author metadata, or institution links. It is not published by this directory.

## Preview and deploy

Run `python3 -m http.server 8000` in this directory and open `http://localhost:8000/`. To deploy later, copy these files to the root of a separate anonymous GitHub Pages repository and enable Pages for its default branch. Relative asset paths work at either a project URL or a user-site URL.

The page deliberately shows designed placeholders when files are absent. Adding a file at one of the paths below causes `site.js` to display it without editing the HTML. The Paper row becomes a relative PDF link as soon as `assets/ifia-paper.pdf` exists. If the site is opened directly with a `file://` URL, missing-file detection cannot run reliably; use the local HTTP preview.

| Reserved file | Where it appears | Capture guidance |
| --- | --- | --- |
| `assets/teaser.mp4` | Hero, Fig. 01 | Short, muted loop showing the action–outcome–adaptation cycle; no purported real-robot footage. |
| `assets/method-overview.svg` | Method, Fig. 02 | Final paper method figure with readable labels. |
| `assets/pushbar-demo.mp4` | Push Bar video, Demo 01 | Initial RGB, goal image, CEM-selected contact and push distance, observed result, and latent update. |
| `assets/slidebrick-demo.mp4` | SlideBrick video, Demo 02 | Same sequence, with hidden friction setting. |
| `assets/pushbar-start.webp` | Push Bar image-goal triptych: start | Actual pre-action RGB from a selected recorded run. |
| `assets/pushbar-goal.webp` | Push Bar image-goal triptych: goal | Independently generated goal image for that run; do not use a planner candidate prediction. |
| `assets/pushbar-outcome.webp` | Push Bar image-goal triptych: outcome | Actual stabilized outcome of the selected executed action. |
| `assets/slidebrick-start.webp` | SlideBrick image-goal triptych: start | Actual pre-action RGB from a selected recorded run. |
| `assets/slidebrick-goal.webp` | SlideBrick image-goal triptych: goal | Independently generated goal image for that run. |
| `assets/slidebrick-outcome.webp` | SlideBrick image-goal triptych: outcome | Actual stabilized outcome of the selected executed action. |
| `assets/reacher-demo.mp4` | Additional task media | Simulation clip; optional. |
| `assets/beerpong-demo.mp4` | Additional task media | Simulation clip; optional. |
| `assets/fetchslide-demo.mp4` | Additional task media | Simulation clip; optional. |
| `assets/pusht-demo.mp4` | Additional task media | Simulation clip; optional. |
| `assets/ifia-paper.pdf` | Paper row | The newly verified manuscript PDF; optional until ready. |

Source media should be taken from recorded model runs, with the actual method, initial-state layer, condition, goal, and outcome tracked separately in a media manifest. For a comparison montage, use matched target, initial physical state, planning budget, and feedback protocol. If displaying real-robot data in the future, distinguish it visibly from simulation.

## Numerical provenance

- Main charts use the sealed Push Bar and SlideBrick B suite from the 15 Dec 2026 IFIA result overview. Each of the four rows has 72 goals. IFIA is **reset to the common donor latent at each new target, then updated within that target**. Its comparison is recent-feedback Context, which re-encodes the latest executed simulator trajectory. Both task layers share the same 12 physical settings.
- The same-model update counts are Push Bar `56→66` and `30→58`, SlideBrick `43→55` and `10→32`, all out of 72. They compare frozen IFIA with target-local IFIA.
- The visible four-task same-checkpoint table gives the separate 12-condition × five-goal new-condition expansion (60 goals each): Reacher `56→56`, BeerPong `54→55`, FetchSlide `33→24`, PushT `49→42`. The clustered intervals for the two negative differences span zero.
- The historical 5-environment × three-planner-seed × 15-goal suite (225 per task) compares IFIA with the stronger **Context Frozen** result: Reacher `223/213`, BeerPong `194/190`, FetchSlide `151/141`, PushT `169/167`. The older BeerPong Context + donor `167` has a different donor protocol and is only a note, not the comparator in this table. A visible historical 15-environment × three-seed × five-goal disclosure reports BeerPong IFIA `186/225` versus Context Frozen `189/225`. Neither historical suite is the new-condition result or the official benchmark manifest.

Before release, check citations and count labels against the final paper and scrub video overlays, media metadata, document metadata, Git commit identity, and hosted repository settings for anonymity. Do not turn the media placeholders into evidence of results that have not been run.
