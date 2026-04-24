# How to add content to SecureLearn Daily

A friendly guide for nurses, educators and subject-matter experts.
**No coding background required.**

If you can edit a Word document, you can add a module, a briefing or a
challenge to this app.

---

## What's in a module?

Every module in the app has three parts, always in this order:

1. **Briefing** — a short read (about 5 minutes) that explains the topic
   before the nurse is tested on it.
2. **Challenges** — 3 or more micro-scenarios (quizzes). Each one is a
   realistic situation with three answer choices and a short explanation
   of the right answer.
3. **Read more** — one to three links for the curious nurse who wants
   to go deeper. Always from official or authoritative sources.

A good module fits one real-world topic ("Phishing", "Lost device",
"Consent"). Keep the scope tight — a whole shift, not a whole semester.

---

## The one file you edit

All the learning content lives in one file:

> **`data/modules.js`**

Open it in any text editor (Notepad, VS Code, Sublime — anything). You
don't need to install anything. When you save, just refresh the app in
the browser to see your change.

At the top of the file there is a short comment explaining the shape of
a module. The rest of the file is just ten example modules you can copy
and adapt.

---

## Step 1 — Copy an existing module as a template

Find any module in the file (for example, `"ePrescription Safety"`) and
copy the whole block, from the opening `{` to the closing `}`,
including the comma at the end. Paste it just after the last module so
you have a duplicate. Then edit the fields below.

---

## Step 2 — Fill in the module header

```
id:      "your-module-id"        → lowercase, dashes, never change later
title:   "Lost Device Response"  → short name shown in lists
icon:    "📱"                     → one emoji that fits the topic
topic:   "Incidents"              → short category label
summary: "What to do when a work phone or tablet goes missing."
```

**Tip for the id:** use lowercase English words with dashes. Examples:
`phishing-awareness`, `lost-device`, `eprescription-safety`. Never
change an id after publishing — user progress is stored under it.

---

## Step 3 — Write the briefing (~5 minutes to read)

The briefing is 3–5 short sections. A section has a **heading** (2–4
words) and a **body** (one short paragraph).

Suggested headings that work for almost any topic:

- **Why it matters** — the risk in human terms
- **Core rules** — the 3–4 things the nurse must know
- **Common pitfalls** — the mistakes people really make
- **What 'good' looks like** — the habit to aim for

Total length target: **300–500 words**. That's about 5 minutes with
reflection. Write it in plain language, speaking directly to the nurse
("you", not "the user"). No technical jargon unless you explain it in
the same sentence.

### Good briefing checklist

- [ ] 3 to 5 sections
- [ ] Every section has a short heading (2–4 words)
- [ ] Total length is 300–500 words
- [ ] No abbreviations without explanation
- [ ] A colleague outside cybersecurity can read it without getting stuck
- [ ] The briefing makes it clear *why* the rules exist, not just what they are

---

## Step 4 — Write the challenges (3 or more)

Each challenge is a mini-scenario with a question and three answer
choices. It should take the nurse **under 60 seconds**.

A challenge has five parts:

```
tag:     "HOME VISIT"    → short scenario label, ALL CAPS
prompt:  "You are visiting a patient and the mobile network is down.
          You need to record medication data. What is the secure
          protocol?"
options: [
  "Write on paper and transcribe later",
  "Use Secure Offline Mode & Sync later",
  "Call the GP to record it verbally"
]
correct: 1               → which option is right (0 = first, 1 = second...)
explain: "Offline mode ensures data is encrypted locally and syncs
          automatically when the connection is restored, preventing
          data loss or exposure."
```

### How to write a great challenge

1. **Start with a real situation** you've seen, heard about from
   colleagues, or been told about in an incident review.
2. **End with a decision.** The question should be *what do you do
   next?* — not trivia about definitions.
3. **Write three realistic options.** All three should be something a
   tired, busy nurse might genuinely consider. If the wrong answers are
   obviously absurd, the challenge teaches nothing.
4. **Name the principle in the explanation.** One or two sentences.
   Start with *why* the right answer is right.
5. **Keep the prompt under 45 words.** It has to fit on a phone screen
   without scrolling.

### Counting from zero

Computers count from zero. So in the options list:

- the **first** option is number **0**
- the **second** option is number **1**
- the **third** option is number **2**

If the correct answer is the second one, set `correct: 1`.

---

## Step 5 — Add the "Read more" links

The app shows 1–3 links at the bottom of each briefing. Use only
**authoritative, stable sources**. Good places to find sources:

- Kanta (kanta.fi) — the Finnish national health data service
- European Commission — Health pages
- ENISA — the EU cybersecurity agency
- EDPB — the European Data Protection Board
- Findata — the Finnish social and health data authority
- Traficom / NCSC-FI — Finnish national cyber security centre
- ICO (UK) — Information Commissioner's Office
- CISA — US cybersecurity agency
- NCSC UK — National Cyber Security Centre
- WHO — World Health Organization
- NIST — standards and guidance

Avoid blog posts, vendor marketing pages, and news articles. They
change URL, disappear, or become out of date.

```
sources: [
  { title: "Kanta — Electronic prescription",
    url:   "https://www.kanta.fi/en/electronic-prescription" },
  { title: "ENISA — Cybersecurity in the Healthcare Sector",
    url:   "https://www.enisa.europa.eu/topics/sectoral-cert-services/health" }
]
```

---

## Step 6 — Save and test

1. Save `data/modules.js`.
2. Open `index.html` in a browser (or refresh the app if it's already
   open).
3. Go to the **Modules** tab — your new module should appear in the
   list.
4. Tap it. The briefing should open first.
5. Tap "I've read it — start today's challenge" and go through your
   scenarios.

If something looks wrong — for example the app doesn't load after your
edit — the most common cause is a missing comma, a missing `"` or a
missing `}`. Compare your module to a known-good one. If in doubt, undo
the change and try again in smaller steps.

---

## What NOT to do

- **Don't** paste real patient details into scenarios, even if they're
  changed slightly. Use invented names, ages and conditions.
- **Don't** name specific colleagues or units. Keep it generic.
- **Don't** link to copyrighted PDFs, internal intranet pages, or
  anything that needs a login.
- **Don't** change the `id` of an existing module. Add a new one instead.
- **Don't** delete modules users are in the middle of. Archive by
  removing from the list only after checking progress isn't lost.

---

## Quick template

Here's the smallest correct module you can add. Copy it, rename the
`id`, fill in the rest:

```js
{
  id: "my-new-topic",
  title: "My New Topic",
  icon: "📘",
  topic: "Category",
  summary: "One short sentence about what this module covers.",
  sources: [
    { title: "Official source name", url: "https://example.org/" }
  ],
  intro: {
    minutes: 5,
    sections: [
      { heading: "Why it matters",
        body: "One short paragraph explaining the risk in human terms." },
      { heading: "Core rules",
        body: "Three or four rules the nurse must know." },
      { heading: "Common pitfalls",
        body: "The mistakes that real people make under pressure." },
      { heading: "What 'good' looks like",
        body: "The habit you want the nurse to build." }
    ]
  },
  scenarios: [
    {
      tag: "SCENE LABEL",
      prompt: "A concrete situation ending in a question.",
      options: [
        "A plausible-but-wrong answer",
        "The correct answer",
        "Another plausible-but-wrong answer"
      ],
      correct: 1,
      explain: "Why the correct answer is correct and what principle it applies."
    }
  ]
}
```

---

## Need a second pair of eyes?

Before publishing, ask a nurse on the target team to read the module.
If any scenario makes them say *"that would never happen on our
ward"*, rewrite it. The scenarios only teach when they feel real.
