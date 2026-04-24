# SecureLearn Daily

A gamified 5-minute-a-day cybersecurity microlearning prototype for busy
home care nurses. Mobile-first web app, no build step, designed to be
easy to port to a native mobile app.

<p align="center">
  <img src="mockup.png" alt="SecureLearn Daily UI mockup" width="280" />
</p>

## Why

Home care nurses have about one hour per week for learning. This
prototype delivers cybersecurity training in **daily 5-minute bites**,
grounded in real situations they actually face: home visits, lost
tablets, unexpected phone calls, nosy relatives, ePrescription flows,
EHDS cross-border data sharing, and more.

## Run it

1. Clone or download this repository.
2. Open `index.html` in any modern browser.

That is all. No dependencies, no server, no build step. Progress is
stored in `localStorage`.

On desktop the app is centered and capped at 440px wide to mimic a
phone. On a real phone or tablet it fills the screen.

## What's inside

- **10 scenario-based modules**: ePrescription Safety, EHDS Data
  Sharing, Fieldwork Data, Phishing & Social Engineering, Consent &
  Privacy (GDPR), Passwords & MFA, Lost Device Response, Secure
  Messaging, Ransomware Awareness, Incident Reporting.
- **Structured briefings**: each module starts with a short ~5-minute
  read (Why it matters / Core rules / Common pitfalls / What 'good'
  looks like) plus links to authoritative further reading (Kanta,
  Fimea, ENISA, EDPB, Findata, NCSC UK, NIST, WHO, GDPR-info, Finnish
  Data Protection Ombudsman).
- **Micro-challenges**: 3 scenario-based questions per module, each
  under a minute, with explanations that name the underlying principle.
- **Gamification**: daily streak, weekly activity dots, points,
  9 unlockable badges, per-module progress bars, module-complete
  celebration.
- **Four screens**: Home (today's challenge), Modules (library),
  Badges (stats + unlocks), Settings.

## Add your own content

- **Non-technical authors** (nurses, educators, subject-matter experts)
  → start with [HOW_TO_ADD_CONTENT.md](HOW_TO_ADD_CONTENT.md). Plain
  language, no coding background required.
- **Developers** → see [CONTENT_GUIDE.md](CONTENT_GUIDE.md) for the full
  schema, localisation notes, and native-port guidance.

All content lives in a single JSON-shaped file
([data/modules.js](data/modules.js)); add a new module object and
reload the browser. No code changes needed.

## Porting to native mobile

The content file and the progression logic in [app.js](app.js) have no
DOM coupling and are designed to copy into a React Native app:

- `data/modules.js` is pure data and can be re-exported as an ES module.
- `recordAnswer`, `checkBadges`, `getModuleProgress` etc. have no DOM
  calls.
- `localStorage` maps directly to `AsyncStorage`.

See the *Porting to native mobile* section of
[CONTENT_GUIDE.md](CONTENT_GUIDE.md) for the step-by-step.

## File layout

```
index.html              App shell and tab bar
styles.css              All styling
app.js                  State, progression, rendering
data/modules.js         Content: modules, scenarios, badges
HOW_TO_ADD_CONTENT.md   Plain-language content guide
CONTENT_GUIDE.md        Developer schema + porting notes
mockup.png              Original UI reference
```

## Status

Prototype, v0.1. Intended for pilot testing and feedback with home care
nursing teams. Briefing texts are synthesised from general cybersecurity
and healthcare guidance; the linked sources are authoritative further
reading rather than direct citations. Before using briefing content in
formal training, a subject-matter expert and your organisation's Data
Protection Officer should review it for local accuracy.

## License

No license has been set yet. If you intend to reuse or adapt the
content, please open an issue first.
