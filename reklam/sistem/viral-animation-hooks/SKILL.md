---
name: viral-animation-hooks
description: Design, prompt, and code high-retention opening hooks (first 1 to 3 seconds) for AI code-generated animations in Remotion, Manim, Motion Canvas, HTML5 Canvas, Three.js, p5.js, or HyperFrames. Use when the user asks to create viral short-form video hooks (9:16 TikTok, Reels, Shorts), motion-graphics intros, kinetic typography hooks, or animated explainers with code while strictly avoiding AI slop and meaningless on-screen technical labels.
---

# Viral Animation Hooks

Create scroll-stopping opening hooks (0 to 3 seconds) for code-generated vertical and horizontal animations. Every visual element on screen must serve the viewer's story, curiosity, or emotional payoff rather than exposing developer telemetry or generic AI templates.

## When to Use

- Building a 9:16 short-form video hook (TikTok, Instagram Reels, YouTube Shorts) with code.
- Coding kinetic typography, UI product launches, papercut explainers, physics loops, terminal reveals, or math/diagram animations in Remotion, Manim, Motion Canvas, HTML5 Canvas, Three.js, p5.js, or HyperFrames.
- Reviewing, fixing, or rewriting an AI-generated animation that feels static, generic, or cluttered with technical labels.

## Core Rule: Zero On-Screen Technical Telemetry

Never render internal production, timing, or engineering metadata onto the video canvas. Viewers do not care about BPM, frame numbers, easing curves, or engine names, and seeing them instantly breaks immersion and exposes the video as an automated AI template.

Strictly forbid on-screen text such as:

- Rhythm or timing labels: `120 BPM`, `BEAT 2`, `RITM 2`, `0.67s`, `FRAME 19`, `KADR 19`, `60 FPS`, `30 FPS`.
- Structure or phase tags: `HOOK`, `SCENE 01`, `FORMULA 02`, `PATTERN INTERRUPT`, `HIT + HOLD`, `LOOP`.
- Engine or physics readouts: `AI HOOK ENGINE`, `SPRING: 200`, `DAMPING`, `RENDER: 100%`, `SAFE ZONE`, `REMOTION`.

Keep all timing, BPM, frame, and phase metadata strictly inside code comments or external logs. The only exception is when a real CLI command or metric is itself the story's visual proof (for example, typing a real command in a developer product launch).

## Step-by-Step Workflow

### 1. Lock the Hook Concept Before Writing Code

Do not jump straight into animation code. First propose a short beat-synced storyboard covering the opening 0 to 3 seconds and wait for approval if the topic is open-ended.

Choose one primary hook archetype that fits the topic:

- **One-Sentence Paradox + Lighting Pivot:** Open with an immediate paradox (under 10 words), escalate with zero dead air, then shift lighting or palette at the explanation pivot (around 1.8 to 2.2s).
- **Beat-Grid Morph:** Land short headline words on musical beats (0 to 2s), then morph one highlighted word continuously into the product UI or hero visual (2 to 3.5s).
- **SAY / WRITE / SHOW Decoupling:** Keep voiceover (`SAY`), a short on-screen fact banner (`WRITE`), and the visual metaphor (`SHOW`) complementary so the screen never lazily repeats the narration word for word.
- **Closed-Loop Physics Tension:** State a clear visual rule on Frame 0 (e.g., "Every escape adds 2 balls"), use high-contrast colors on a pitch-black background, and pair every collision with crisp procedural audio.
- **Terminal / Self-Drawing Proof:** Animate a crisp terminal command or self-drawing SVG diagram (`stroke-dashoffset`) alongside `tabular-nums` counters so numbers never jitter horizontally.
- **Curiosity-Gap Transform:** Ask a concrete visual question on Frame 0 and use smooth geometric `Transform` continuity toward an "aha" visual reveal instead of abrupt cuts.

### 2. Enforce Frame-0 and Pacing Rules

- **Frame 0 is the thumbnail:** The core hook headline (10 words or fewer) must already be legible on Frame 0 and make complete sense with the sound muted.
- **Move before Frame 15 (0.5s):** At 30 fps, visible motion must begin within the first 15 frames.
- **Use HIT-Hold-Build rhythm:** Land the visual hit, hold 15 to 20 frames so the viewer reads it cleanly, then build or reveal the proof between 1.0s and 3.0s.
- **Reset every 2 to 4 seconds:** Never leave a static frame untouched for more than 2 seconds. Add subtle idle motion (slow Ken Burns `1 -> 1.08`, gentle breathing, or parallax) to keep scenes alive.
- **Faster exits than entrances:** Make exit animations roughly 30 to 50% faster than entrances (~10 frames vs. ~20 frames) so energy never drags.

### 3. Apply Real Motion Physics and 5-Layer Visual Depth

- **Compound entrances only:** Animate 2 to 3 properties together (`opacity` + `translateY` + `scale`, optionally `blur 8px -> 0`). Never use a lone opacity fade-in.
- **Replace linear math with spring physics:** Ban linear interpolation for entrances. Use tuned spring presets:
  - Crisp UI / explainer (zero overshoot): `damping: 200, stiffness: 300, mass: 1`.
  - Energetic / social bounce: `damping: 14, stiffness: 200, mass: 0.8`.
  - Playful / elastic pop: `damping: 6, stiffness: 180, mass: 0.4`.
- **Stagger related items:** Offset words or list items by 3 to 6 frames (80 to 200ms).
- **Build 5 visual layers (bottom to top):**
  1. Drifting gradient mesh or textured paper/chalkboard surface (never a flat solid default).
  2. Structural assets, diagrams, or scenes with subtle depth/motion.
  3. Main kinetic hook typography and focal proof.
  4. Color grade or subtle light sweep between beats.
  5. Ultra-subtle film grain (3 to 5% opacity) and soft vignette.

### 4. Respect 9:16 Mobile Safe Zones and Typography

For `1080x1920` vertical video (TikTok, Reels, Shorts), keep all hook headlines, captions, and critical visuals strictly inside the cross-platform safe box:

- **Top exclusion:** `288 px` (15% height) for search bars and status tabs.
- **Bottom exclusion:** `672 px` (35% height) for captions, handles, and audio bars.
- **Left exclusion:** `96 px` (8.9% width).
- **Right exclusion:** `192 px` (17.8% width) for Like, Comment, Share, and Profile icons. For centered text, pad `192 px` on both sides.
- **Minimum font sizes:** Headlines `>= 56 px`, subtitles `>= 36 px`, secondary labels `>= 28 px`.
- **Spacing units:** Use explicit `px` values for margins and flex gaps rather than `em`.

### 5. Build Audio-First and Deterministically

- **Audio before animation:** Lock cuts and visual hits to word timestamps (such as ElevenLabs character timings or Whisper captions) or a measured beat grid (`beats.json`), normalized to `-14 LUFS`.
- **Pure function of time:** Drive 100% of animation from frame or time `t` (`useCurrentFrame()` or `seek(t)`) with seeded randomness (e.g., `mulberry32`). Never use CSS transitions, `setTimeout`, `Date.now()`, or unseeded `Math.random()`.

### 6. Run Pre-Render Visual QA

Before final MP4 export, render 4 to 6 key beat frames into a single contact sheet and verify every item below:

- Does Frame 0 clearly hook a viewer with the sound muted?
- Is the screen 100% free of meaningless technical labels (`BPM`, `FPS`, `Frame`, `Hook`, `Scene`, `Engine`)?
- Does all text stay comfortably inside the 9:16 safe zone with high contrast?
- Are all banned "AI Slop" cliches absent?

Fix the top 3 visual defects before rendering the final video.

## Gotchas and Strict Bans ("AI Slop" Checklist)

Avoid these patterns because they train viewers to scroll away within 1 second:

- Generic openings such as `"In today's world..."`, slow brand-logo intros, or empty title cards in the first 3 seconds.
- Default dark-mode purple gradients, neon glow on UI chrome, shockwave rings, lens flares, RGB split spam, generic particle bursts, or sci-fi grid floors.
- Leaking debug, timing, or prompt terminology onto the rendered canvas.
- Monolithic single-scene files where editing second 1 breaks second 15; always isolate scenes and reference exact frame ranges when iterating.
