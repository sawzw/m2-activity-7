# Activity 07 — Virtual Object Placement

> **🛠️ Stack for this lesson** — Expo SDK 58 / React Native 0.88 + native platform APIs · runs in a development build on a real phone (native modules do not run in Expo Go).
> 📥 Template: [/learn/m2/template/activity-07-object-placement](/learn/m2/template/activity-07-object-placement)

The camera, canvas, floor and reticle from Activity 06 are already here, plus `assets/sculpture.glb` (a small placeholder you can swap) and a `metro.config.js` that lets the bundler treat `.glb` files as assets. You load the model once and place clones of it where you tap. This is 3D placement, not AR.

**Time:** ~50 min core path, ~25 min second sitting · **Concept:** Concept 08 — 3D Object Placement

---

## What You'll Build

| # | TODO | File |
|---|------|------|
| 1 | Load the sculpture once and return the same scene on every later call | `lib/loadModel.js` |
| 2 | Turn a tap into a point on the floor and move the reticle there | `App.js` |
| 3 | Put a copy of the sculpture on that point without touching earlier ones | `App.js` |
| 4 | Mark each placed sculpture so a later activity can select it | `App.js` |

There are no commented-out solutions in the code. Each TODO states an outcome, a way to check it and a question to answer in your Notes doc. Read what is already there, work out what each TODO asks for, and write it.

**Already in the starter:** `App.js` (camera, canvas, count and hint text); `lib/setupScene.js` and `lib/reticle.js` (from Activity 06); `components/CameraGate.js` (the camera permission screen); `assets/sculpture.glb` and `metro.config.js`.

## Run It

```bash
npm install --legacy-peer-deps
npx expo start --dev-client
```

Open your **development build** (the app from Activity 19) on a phone that is on the same Wi-Fi as your computer. It finds the running server and loads your code. Native modules do not run in Expo Go.

Real device only, as in Activity 06.

## Verify

Your activity is done when, on a real device:

- [ ] The first tap places a sculpture at the reticle within 1 second.
- [ ] Later taps place extra sculptures (cloned, not moved).
- [ ] Placing a new sculpture never moves earlier ones: each keeps its scene position.
- [ ] The sculpture sits on the floor, neither floating above it nor sunk into it.

## Stretch

Optional. Pick one and write a short note in your Notes doc about what you tried:

- **Pick your theme.** Cycle between three models via a small toolbar (any free `.glb` you are allowed to use) and arrange a mini gallery for something you collect.
- Add a "delete last" button.
- Show a thumbnail of the model that will be placed next beside the reticle.

## 🪞 Reflect on Your Work

Answer in 2-3 sentences each, in your Notes doc. Your tutor reads these as part of grading.

1. **What did you learn that you didn't know before?** Name the most surprising thing — a permission quirk, a platform difference, a debugging story.
2. **How did you collaborate with AI?** If you used Claude / ChatGPT / Cursor / Copilot, what part of the work did *you* contribute — the prompt, the verification, the design decision, the bug-fix? If you didn't use AI, what was the hardest thing to figure out alone?
3. **How do you know your code works?** Describe one specific thing you did to confirm — the device test you ran, the screenshot you took, the behavior you watched.

> AI is a great collaborator. Owning your thinking, verifying the output, and explaining your design choices is what *learning* looks like in this course.

## 📱 Device Evidence (required, 30% of grade)

Full marks need a real device, not a simulator or Expo's web preview. Link these in your Notes doc (`Activity 07 write-up`), under a heading **Device Notes**:

1. **`screenshot-portrait.png`** — one full-screen portrait screenshot from your device showing three sculptures standing on the floor, with the status bar visible (the clock and battery prove it is a real device).
2. **`recording.mp4`** — a 30–60 second screen recording of your real device showing placing at least three sculptures.
3. **Device Notes** (80–150 words): the phone model and OS, what worked first try, the exact text of anything that broke, and what only the real phone showed you.

Grading: 70% feature works in code, 30% device evidence. "I tested in Expo Go web" is not device evidence.

## Submit

When the Verify checklist is green, submit the link to your Notes doc, then press **Mark as Complete**.

<!-- claude-template-fix: readme-v3 -->

<!-- claude-template-fix: notes-migration-v1 -->
