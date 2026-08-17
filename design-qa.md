# Level 6 Course Journey — Design QA

- Source visual truth paths:
  - `/Users/zzzyj/.codex/generated_images/01a003f6-7046-7841-b7fe-6891b387d5ce/exec-3ec5c303-f218-402d-aef9-806c99c6e080.png`
  - `/Users/zzzyj/.codex/generated_images/01a003f6-7046-7841-b7fe-6891b387d5ce/exec-822cf37e-8e53-4244-93fa-442208597e34.png`
  - `/Users/zzzyj/.codex/generated_images/01a003f6-7046-7841-b7fe-6891b387d5ce/exec-f1f08c77-4ec3-4e48-a4c6-39877cffd6a7.png`
- Implementation URL used for QA: `http://127.0.0.1:4174/`
- Browser-rendered implementation screenshots:
  - `/Users/zzzyj/Documents/Codex/2026-08-14/kan-y/work/lemon-english-course/qa-journey-units.png`
  - `/Users/zzzyj/Documents/Codex/2026-08-14/kan-y/work/lemon-english-course/qa-journey-lessons.png`
  - `/Users/zzzyj/Documents/Codex/2026-08-14/kan-y/work/lemon-english-course/qa-journey-modules.png`
  - `/Users/zzzyj/Documents/Codex/2026-08-14/kan-y/work/lemon-english-course/qa-journey-story.png`
- Viewport: `1280 × 720` CSS px, landscape tablet, device scale factor 1.
- Source pixels: `1672 × 941`; implementation pixels: `1280 × 720`.
- Density normalization: each reference was cropped/resampled to the implementation's `1280 × 720` canvas before vertical side-by-side comparison.
- States: Unit map at initial scroll, Unit 1 lesson map, Lesson 1 module train, and loaded Interactive Story.

## Full-view comparison evidence

- Unit comparison: `/Users/zzzyj/Documents/Codex/2026-08-14/kan-y/work/lemon-english-course/qa-compare-units.png`
- Lesson comparison: `/Users/zzzyj/Documents/Codex/2026-08-14/kan-y/work/lemon-english-course/qa-compare-lessons.png`
- Module comparison: `/Users/zzzyj/Documents/Codex/2026-08-14/kan-y/work/lemon-english-course/qa-compare-modules.png`
- The implementation keeps the reference hierarchy, warm cream shell, navy/teal visual language, landscape proportions, large scenic middle region, clear numbered progression, and persistent bottom status/action area.
- Intentional product changes are visible and verified: only Units 1–4 appear initially; the unit rail is draggable; lesson cards contain both `Lesson N` and the Level 6 lesson name; module cars contain only one title and one replaceable image slot; no child/avatar appears in a carriage.

## Focused region comparison evidence

- A separate crop was not needed because all requested labels, image slots, lock states, and footer actions remain legible at full `1280 × 720` resolution in the three combined comparison sheets.
- The existing story-shell fidelity remains covered by `/Users/zzzyj/Documents/Codex/2026-08-14/kan-y/work/lemon-english-course/qa-journey-story.png` and the prior story-player reference.

## Findings

No actionable P0/P1/P2 findings remain.

Required fidelity surfaces:

- Fonts and typography: heavy navy display text, teal uppercase section labels, clear English/Chinese hierarchy, consistent module labels, and safe two-line wrapping are present.
- Spacing and layout rhythm: all three screens fit the landscape viewport without clipping; four unit cards appear initially; five lesson and module cards remain aligned; footer actions stay visible.
- Colors and visual tokens: cream, navy, teal, coral accents, white cards, soft shadows, and muted locked states map consistently to the selected visual direction.
- Image quality and asset fidelity: real lesson raster art fills every reusable image slot at a consistent 4:3 crop; no placeholder artwork, emoji, or handcrafted SVG is visible.
- Copy and content: Unit 1–12 names and Unit 1 Lesson 1–5 story names follow the supplied Level 6 outline. The primary route ends at the existing `The Big Meeting` story.

## Comparison history

1. Initial journey implementation: no P0/P1/P2 issue was found in the first normalized comparison. The visible differences from the generated mockups directly implement the user's requested revisions rather than design drift.
2. Interaction verification: the initial unit rail moved from `scrollLeft 4` to `849.5` during a real pointer drag and revealed Units 4–8. No click was accidentally triggered during the drag.
3. Navigation verification: `Unit 1 → Lesson 1 → Interactive Story` loaded `The Big Meeting`, Mia's first line, and the Sight Words bag without leaving journey UI behind.

## Primary interactions tested

- Initial viewport shows complete cards for Units 1–4 only.
- Pointer drag reveals later units on the same rail.
- Unit 1 opens the five-lesson map.
- All five Unit 1 lessons show the exact English and Chinese lesson names from the Level 6 document.
- Lesson 1 opens the standardized module train.
- Module cars expose only a title and image slot; no child/avatar is rendered in a carriage.
- Interactive Story opens the existing `The Big Meeting` scene player.
- Console errors checked: none.
- Production build checked: passed.

## Follow-up polish

- P3: final production could replace the current scenic backgrounds with unit-specific commissioned map illustrations while retaining the same reusable component structure.

## 2026-08-15 interaction update

- Current final implementation URL: `http://127.0.0.1:4177/`.
- Drag-activity QA build URL: `http://127.0.0.1:4179/` (same implementation with the activity opened directly for deterministic testing).
- Empty activity screenshot: `/Users/zzzyj/Documents/Codex/2026-08-14/kan-y/work/lemon-english-course/qa-tradition-drag-empty.png`.
- Filled activity screenshot: `/Users/zzzyj/Documents/Codex/2026-08-14/kan-y/work/lemon-english-course/qa-tradition-drag-filled.png`.
- Combined comparison input: `/Users/zzzyj/Documents/Codex/2026-08-14/kan-y/work/lemon-english-course/qa-compare-tradition-drag.png`.
- At `1280 × 720`, the compact country cards leave all three 334 × 115 px source-image cards fully visible. After placement, the receiving country card expands and keeps the placed picture and label readable without clipping.
- Real pointer-drag verification passed for all shuffled matches: `Chinese New Year → China`, `Thanksgiving → USA`, and `Diwali → India`. The drag ghost clears on release and `Check Answer` enables only after all three are placed.
- Unit 1 Start navigation, story Exit, module Back, lesson Back, unit Back, and course Continue were each exercised in the browser and reached the correct screen.
- Browser console errors/warnings checked on the final journey and drag-activity states: none.
- Production build and Sites worker tests checked after the changes: passed.

## 2026-08-15 module Goal refinement

- Current final implementation URL: `http://127.0.0.1:4183/`.
- Module-route screenshot: `/Users/zzzyj/Documents/Codex/2026-08-14/kan-y/work/lemon-english-course/qa-module-stars-no-wheels-final.png`.
- Interactive Story Goal screenshot: `/Users/zzzyj/Documents/Codex/2026-08-14/kan-y/work/lemon-english-course/qa-goal-story-concise.png`.
- Vocabulary Goal screenshot: `/Users/zzzyj/Documents/Codex/2026-08-14/kan-y/work/lemon-english-course/qa-goal-vocabulary.png`.
- Final Challenge Goal screenshot: `/Users/zzzyj/Documents/Codex/2026-08-14/kan-y/work/lemon-english-course/qa-goal-final-challenge.png`.
- Combined reference/implementation comparison: `/Users/zzzyj/Documents/Codex/2026-08-14/kan-y/work/lemon-english-course/qa-compare-goal-refinement.png`.
- The three score stars remain directly below every module image. The two decorative empty wheel circles from the supplied crop have been removed; browser-computed pseudo-element content is `none`.
- `Interactive Story` and `Final Challenge` now contain only a concise Chinese teaser and no `重点内容` section.
- `Vocabulary`, `Sentence Patterns`, and `Grammar` each show an activity-specific `重点内容` list and one brief Chinese summary. The same data-driven layout supports a future Listening module without changing the landscape shell.
- Sentence Patterns browser check: `From my perspective…` and `As far as I am concerned…` are visible.
- Grammar browser check: simple present, simple past, and simple future uses are visible.
- Regression check: sequential drag placement, including `Thanksgiving → USA`, remains successful; no stuck drag ghost remains.
- Browser console errors/warnings checked on the latest Goal flow and the drag-activity build: none.
- Production build and Sites worker tests: passed.

## 2026-08-15 drag hit-test correction

- Reproduced the learner complaint as a hit-test tolerance problem: the old release rule primarily judged the pointer coordinate, so a large dragged card could visibly overlap a country while the learner's fingertip ended just outside the small card.
- Final rule combines a 42 px release padding with full dragged-card overlap detection. A 14% overlap is sufficient to activate magnetic placement, while a pointer directly inside a country card still takes priority.
- Three deliberately imprecise pointer drags passed consecutively: bottom-right grab and low-edge release for `Diwali → India`, low-edge release for `Thanksgiving → USA`, and top-left grab with high-edge release for `Chinese New Year → China`.
- After all three placements: `Check Answer` enabled, no source card remained, the drag ghost count was zero, and no browser warnings/errors were recorded.
- Submitting the correct matches closed the exercise and advanced to the next story scene.

## 2026-08-15 lesson closure and card-drag refinement

- Current final implementation URL: `http://127.0.0.1:4185/`.
- Final people/plan order is intentionally crossed: left column `Alex, Mia`; right column `Family traditions, Western culture`. The pre-answer `.match-lines` element is absent from the DOM.
- Perfect completion produces a three-star result; one or more wrong attempts produce a two-star result with retry guidance.
- The result screen animates earned stars and exposes three working exits: `Try Again` restarts Scene 1 and resets Sight Words, `Next Lesson` opens the Unit 1 lesson map, and `Home` returns to the course home screen.
- The Sight Words badge is now a button. During dialogue, its animated dropdown shows the collected word buttons, pronunciation controls, live `n/5` progress, and unrevealed placeholder slots for remaining words.
- Tradition placement no longer uses nearest-card or dragged-card-overlap acceptance. It requires at least 50 px of intentional movement and accepts only on pointer release inside the target card or its narrow 12 px tolerance; movement only changes the hover highlight.
- Native browser image dragging is disabled on source and placed tradition images, and image pointer events pass through to the card. Pressing the picture, label, or card background now starts the same custom drag gesture.
- Browser checks: no fifth-part connector lines; two-word Sight Words dropdown visible; three-star and two-star branches visible; Try Again and Next Lesson routes worked; no console warnings/errors.
- Production build and Sites worker tests: passed.

final result: passed
