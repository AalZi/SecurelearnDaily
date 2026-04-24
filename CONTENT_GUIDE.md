# SecureLearn Daily — Content Authoring Guide

This guide shows how to add a new learning module so it fits the standard frame
and works in the app without any code changes beyond editing `data/modules.js`.

## Design principles

- **One micro-challenge = under 60 seconds.** A whole session is 5 minutes.
- **Scenarios come from real nurse challenges.** Start from a situation, not a policy.
- **Three options per question.** One correct, two plausible-but-wrong.
- **Explain the *why*, not just the *what*.** The explanation is the learning.
- **Plain language.** No jargon unless the term itself is the learning point.

## File to edit

All content lives in [`data/modules.js`](data/modules.js). The app reads two
arrays from `window`: `MODULES` and `BADGES`. No build step is required —
reloading the page picks up new content.

## Module schema

```js
{
  id:        "kebab-case-unique-id",   // never change after publishing
  title:     "Short Module Name",       // shown in lists
  icon:      "\u{1F48A}",               // one emoji escape
  topic:     "Short category",          // e.g. "Medication", "Privacy"
  summary:   "One-line description.",   // shown under title
  intro:     { minutes: 5, sections: [ /* see below */ ] },
  scenarios: [ /* 3 or more */ ]
}
```

## Intro (briefing) schema

The briefing is a short learning text shown **before** the first scenario of
a module. It is the 5-minute piece of reading material that prepares the
nurse for the challenges to come.

```js
intro: {
  minutes: 5,                           // approximate read time shown to user
  sections: [
    { heading: "Why it matters",        body: "..." },
    { heading: "Core rules",            body: "..." },
    { heading: "Common pitfalls",       body: "..." },
    { heading: "What 'good' looks like", body: "..." }
  ]
}
```

Guidelines for a good briefing:

- **Total length: 300–500 words.** That reads in about 5 minutes with reflection.
- **3–5 sections.** Short headings (2–4 words). No nested lists.
- **Principle first, example second.** Name the rule, then show it in a nurse's day.
- **Same voice as the scenarios.** Plain language, second person ("you").
- **No external links.** The briefing must be self-contained so it works offline
  and on native mobile without a browser.

## Scenario schema

```js
{
  tag:     "HOME VISIT",                // short, ALL CAPS label
  prompt:  "You are visiting ... What is the secure protocol?",
  options: [
    "Wrong but tempting answer",
    "Correct secure answer",
    "Another wrong answer"
  ],
  correct: 1,                           // 0-based index into options
  explain: "Why this answer is correct and what the principle is."
}
```

### Writing a good scenario

1. **Open with a concrete situation.** Name the setting ("home visit",
   "shift change", "noisy cafe"). Avoid abstractions.
2. **End with a decision.** The question should be *what do you do next?* or
   *what is the safest action?* — not trivia.
3. **Make wrong options realistic.** They should be what a tired nurse
   might actually do on a bad day.
4. **Keep the prompt under ~45 words.** It has to fit on a phone screen.
5. **Explanations: 1–2 sentences, principle-first.** Name the rule or risk
   (e.g. "Data minimisation means…"), then apply it to the scene.

## Adding a module — step by step

1. Open `data/modules.js`.
2. Copy an existing module object as a template.
3. Change `id`, `title`, `icon`, `topic`, `summary`.
4. Replace the `scenarios` array. Include at least 3 scenarios; 5–7 is ideal
   for a full week of daily micro-challenges.
5. Save the file and reload the app.

The new module automatically appears:
- in the **Modules** tab list,
- as the next **Module X** on the Home progress card once earlier modules
  are completed,
- in streak, CPD and badge calculations.

## Adding a badge

Append to the `BADGES` array. Each badge takes a predicate over the user
stats object `{ streak, cpd, totalAnswered, totalCorrect, bestCorrectStreak,
modulesCompleted }`:

```js
{ id: "streak-14", name: "Fortnight", emoji: "\u{1F4C5}",
  desc: "Reach a 14-day streak", test: (s) => s.streak >= 14 }
```

## Localisation

All user-facing strings live inside the `MODULES` / `BADGES` content and the
HTML template. To ship in another language, duplicate `data/modules.js` per
locale (`modules.fi.js`, `modules.en.js`) and swap the `<script src>` — no
code changes needed.

## Porting to native mobile

The UI is plain HTML + CSS + vanilla JS with no frameworks and no build step.
The content layer (`data/modules.js`) is pure JSON-shaped data with no DOM
dependencies. Porting to React Native:

- Copy `data/modules.js` and rename its exports to an ES module (`export const
  MODULES = [...]`). It can be reused as-is.
- Re-implement the four views (`Home`, `Modules`, `Badges`, `Settings`) as
  React Native screens using the same state shape defined in `app.js`
  (`defaultState()`). `localStorage` maps to `AsyncStorage`.
- Re-use the `recordAnswer`, `checkBadges`, `getModuleProgress` logic verbatim
  — it has no DOM calls.

## Quality checklist before publishing a module

- [ ] Every scenario has exactly one correct option.
- [ ] Wrong options are plausible, not absurd.
- [ ] Each explanation names the underlying principle.
- [ ] Prompts fit on a phone screen without scrolling (≈ 45 words).
- [ ] The module `id` is unique and will never change.
- [ ] A nurse on the target team has read it and agrees it's realistic.
