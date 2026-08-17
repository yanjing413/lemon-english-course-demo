# Prototype Instructions

## Durable Lemon English direction

- The landscape course journey has three reusable levels before the story player: a horizontally draggable 12-unit track, a five-lesson unit map, and a lesson-module train.
- The unit track shows roughly four units at a time; later units stay off canvas until the learner drags horizontally.
- Every lesson node must reserve separate space for both `Lesson N` and the lesson's specific English/Chinese title from the Level 6 course outline.
- Lesson-module cards use a standardized anatomy only: one module name at the top and one replaceable image slot below. Do not add a child entering/leaving a train carriage.
- Every lesson-module card shows three star slots beneath its image for the post-activity score. Do not render decorative train wheels or empty circles below module cards.
- Selecting any lesson module opens a reusable Goal screen before the activity. The Goal screen uses a left preview image and replaceable right-side content; only the selected module's content changes and the landscape structure stays fixed.
- Goal content follows the activity type: `Interactive Story` and `Final Challenge` show only a short Chinese teaser, while teachable knowledge modules such as `Vocabulary`, `Sentence Patterns`, `Grammar`, and future `Listening` may list concise `重点内容` plus one short Chinese summary. Do not overload Story or Final Challenge with learning-point chips.
- The implemented primary route is `Unit 1 → Lesson 1 → Interactive Story`, which opens the existing fixed story-player shell.
- Sight Words never interrupt sentence audio. Finish the whole subtitle sentence first, then show the short `Tap the word.` prompt. If a sentence contains multiple uncollected Sight Words, require taps in text order and advance only after every target in that sentence has been collected.
- The country/tradition activity is a drag-and-drop check: three horizontal country drop zones above three shuffled tradition image cards. Do not show connector lines or any correctness cue before the learner has placed all three and checks the answer.
- Country drop zones start compact so all three source images remain fully visible. When a dragged image enters a country card, animate the white card and drop zone larger; keep it expanded after placement and allow the learner to drag the placed image again.
- Festival dragging must listen at the window level during an active gesture. Moving a card may highlight a target but must never place it. Placement happens only on pointer release, only after at least 50 px of intentional movement, and only when the release point is inside the country card or its narrow 12 px touch tolerance. Do not use nearest-card or full-card-overlap auto-placement. Consecutive drops, including USA after another card expands, must not lose the release event or leave a stuck drag ghost.
- The complete tradition card is one drag handle. Its raster image must have native image dragging disabled and must pass pointer gestures through to the parent card, so pressing the picture, label, or white card background behaves identically.
- The story player always has a top-left Exit control that returns to the lesson-module screen. Unit, lesson, and module screens each have a working Back control, with the unit-level Back returning to the course home screen.
- `reference-ui.png` is the single visual authority for the fixed story-player shell.
- Preserve the same landscape structure across every Scene: title at upper left, `Sight Words` badge at upper right, large story stage, and fixed bottom language bar with avatar, speaker name, subtitles, replay progress, replay, speed, and play controls.
- Scene changes may replace only the story media, active avatar/name, subtitle, and progress state.
- Lightweight interactions such as the door hotspot or raise-hand prompt appear only inside the story stage after dialogue completes. The door uses one small pulsing hand marker with no instruction card or large outline.
- Matching and picture-choice exercises open as modal overlays above the story stage while the fixed shell remains in place. Completing the exercise closes the overlay and resumes the story.
- Use the supplied 1672×941 Scene 1 art and the supplied independent Alex/Mia avatars. Do not crop avatars from a scene image.
- Keep the prototype a responsive landscape web course with no phone bezel, device status bar, or simulator chrome. Preserve 16:9 story media and avoid cropping key characters or the door.

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.
