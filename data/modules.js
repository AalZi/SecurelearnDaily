/*
 * SecureLearn Daily — Content Pack
 * ---------------------------------
 * Standardized module schema. See CONTENT_GUIDE.md for how to add new content.
 *
 * Module shape:
 * {
 *   id:        string   // stable unique id (kebab-case)
 *   title:     string   // short module name shown in lists
 *   icon:      string   // single emoji or short text for the icon tile
 *   topic:     string   // short category label
 *   summary:   string   // 1-line description shown under title
 *   intro:     Intro    // ~5-min briefing shown before the first scenario
 *   scenarios: Scenario[]  // 3+ daily micro-challenges
 * }
 *
 * Intro shape:
 * {
 *   minutes:  number    // approximate read time, shown to user (e.g., 5)
 *   sections: [{ heading: string, body: string }]   // 3-5 short sections
 * }
 *
 * Scenario shape:
 * {
 *   tag:        string    // short scenario label (e.g., "HOME VISIT")
 *   prompt:     string    // scenario narrative + question (1-3 sentences)
 *   options:    string[]  // 3 answer choices
 *   correct:    number    // index of the correct option
 *   explain:    string    // why the correct answer is correct
 * }
 */

window.MODULES = [
  {
    id: "eprescription-safety",
    title: "ePrescription Safety",
    icon: "\u{1F48A}",
    topic: "Medication",
    summary: "Safe handling of electronic prescriptions at the point of care.",
    sources: [
      { title: "Kanta — Prescription (for professionals)", url: "https://www.kanta.fi/en/professionals/prescription" },
      { title: "Fimea — Finnish Medicines Agency", url: "https://www.fimea.fi/" },
      { title: "WHO — Medication Without Harm", url: "https://www.who.int/initiatives/medication-without-harm" }
    ],
    intro: {
      minutes: 5,
      sections: [
        { heading: "Why it matters", body: "ePrescriptions move through national services like Kanta and carry sensitive identity, diagnosis and treatment data. A single misrouted prescription can expose a patient's condition, enable fraud, or cause a medication error. As a home care nurse you are often the last human check before a drug reaches a patient, and the first person a confused family member will ask for 'just a quick copy'." },
        { heading: "Core rules", body: "Every prescription action must be tied to your own strong authentication (smart card, mobile ID). Never share your session or PIN, even for a moment. Patient data is only shared through the official Kanta channels, not email, SMS or screenshots. Authorised family representatives are added inside the service, not by forwarding documents." },
        { heading: "Common pitfalls", body: "Trust and urgency create shortcuts: a colleague's logged-in tablet, a relative's helpful request, a pharmacist's phone call. All three have caused real incidents. A second common pitfall is skipping the dose sanity-check when you are rushed. High doses and duplicate therapy are exactly the errors the system expects a nurse to catch." },
        { heading: "What 'good' looks like", body: "You authenticate as yourself, verify the patient, check the dose against what you know about the patient, and use only authorised channels for any sharing. If something feels off (wrong dose, odd timing, unusual quantity), you pause, query the prescriber, and document the check. Slowing down for 30 seconds is cheaper than a medication incident." }
      ]
    },
    scenarios: [
      {
        tag: "HOME VISIT",
        prompt: "A patient asks you to email a copy of their ePrescription to their adult daughter so she can pick up the medication. What is the safest action?",
        options: [
          "Email a screenshot from your personal phone — it's faster",
          "Use the official Kanta service to grant the daughter authorised access",
          "Forward the prescription PDF via SMS to the daughter"
        ],
        correct: 1,
        explain: "Only the national prescription service (Kanta) can lawfully share ePrescription data. Personal email or SMS bypasses audit trails and consent records."
      },
      {
        tag: "AUTH",
        prompt: "You need to renew an ePrescription but your smart card reader isn't working on the tablet. A colleague offers their already-logged-in session. Do you…",
        options: [
          "Use the colleague's session just this once — it's an emergency",
          "Refuse and use a backup authentication method under your own identity",
          "Ask the colleague to type in her PIN and then do the renewal yourself"
        ],
        correct: 1,
        explain: "Every prescription action must be traceable to the prescriber's own strong authentication. Shared sessions break the legal audit chain and violate professional identity rules."
      },
      {
        tag: "VERIFY",
        prompt: "A prescription you just opened shows a dose that looks unusually high. You're in a hurry. What do you do first?",
        options: [
          "Dispense it — the prescribing doctor is the responsible party",
          "Pause, verify the dose with the prescriber, and document the check",
          "Reduce the dose yourself and note it in free text"
        ],
        correct: 1,
        explain: "Nurses are obliged to question obviously abnormal doses. Verifying with the prescriber and documenting the query protects the patient and your professional accountability."
      }
    ]
  },
  {
    id: "ehds-data-sharing",
    title: "EHDS Data Sharing",
    icon: "\u{1F310}",
    topic: "Cross-border",
    summary: "European Health Data Space: sharing patient data across borders.",
    sources: [
      { title: "European Commission — European Health Data Space", url: "https://health.ec.europa.eu/ehealth-digital-health-and-care/european-health-data-space_en" },
      { title: "Findata — Finnish Social & Health Data Authority", url: "https://findata.fi/en/" },
      { title: "MyHealth@EU — cross-border patient services", url: "https://health.ec.europa.eu/ehealth-digital-health-and-care/electronic-cross-border-health-services_en" }
    ],
    intro: {
      minutes: 5,
      sections: [
        { heading: "What EHDS is", body: "The European Health Data Space is the EU framework that lets health data flow safely across borders for care (primary use) and, under strict rules, for research, policy and innovation (secondary use). For you as a nurse, the most visible effect is cross-border access to a Patient Summary when you care for a patient from another EU country." },
        { heading: "Primary vs secondary use", body: "Primary use is treating the patient in front of you. You access only what's needed for that care, through the national contact point, never by asking the patient to email their records. Secondary use is research or analytics. Those requests never go directly through you; they are routed via the designated Health Data Access Body (in Finland, Findata), which applies legal, ethical and privacy checks." },
        { heading: "Patient rights you must respect", body: "Patients keep granular control: they can restrict specific categories of data from cross-border sharing, see who has accessed their records, and withdraw consent. When a patient raises one of these rights, your job is to record it, route it to the right team, and not improvise by editing records." },
        { heading: "Practical habits", body: "Always identify the patient before any cross-border lookup. Minimise what you read and what you export. Assume every access is logged, because it is. If you don't have a treatment relationship, you don't have a reason to open the chart." }
      ]
    },
    scenarios: [
      {
        tag: "CROSS-BORDER",
        prompt: "A tourist from Spain is your patient today. They ask you to look up their allergy list from their home country. Under EHDS, what is correct?",
        options: [
          "You cannot access any foreign records — refuse politely",
          "Access their Patient Summary via the authorised EHDS cross-border gateway after identifying them",
          "Ask them to email a copy of their records to your personal address"
        ],
        correct: 1,
        explain: "EHDS enables lawful cross-border access to a limited Patient Summary through a national contact point — only after proper patient identification and treatment justification."
      },
      {
        tag: "SECONDARY USE",
        prompt: "A research team asks you to send de-identified patient notes directly to them for a study. What is the compliant path?",
        options: [
          "Send the notes after removing names — that's enough",
          "Direct them to apply through the national Health Data Access Body (Findata / EHDS secondary-use route)",
          "Share via a private cloud folder with only study members"
        ],
        correct: 1,
        explain: "Under EHDS, secondary-use (research) data requests must go through the designated access body, which applies legal, ethical and privacy safeguards beyond simple de-identification."
      },
      {
        tag: "PATIENT RIGHTS",
        prompt: "A patient wants to block a specific diagnosis from appearing in cross-border shares. What do you tell them?",
        options: [
          "That's not possible — EHDS shares everything",
          "They can exercise granular opt-out / restriction rights and you'll help them file the request",
          "You can just delete the diagnosis from the system"
        ],
        correct: 1,
        explain: "EHDS preserves patient control: individuals can restrict specific data categories from sharing. Deleting records would be unlawful falsification."
      }
    ]
  },
  {
    id: "fieldwork-data",
    title: "Fieldwork Data",
    icon: "\u{1F4BC}",
    topic: "Mobile work",
    summary: "Protecting patient data during home visits and travel.",
    sources: [
      { title: "ENISA — Handbook on Security of Personal Data Processing", url: "https://www.enisa.europa.eu/publications/handbook-on-security-of-personal-data-processing" },
      { title: "Traficom / NCSC-FI — Cyber Security Centre", url: "https://www.kyberturvallisuuskeskus.fi/en" },
      { title: "NCSC UK — Device security guidance", url: "https://www.ncsc.gov.uk/collection/device-security-guidance" }
    ],
    intro: {
      minutes: 5,
      sections: [
        { heading: "Fieldwork is a different threat model", body: "A hospital ward has badge doors, locked screens and IT nearby. Your day has patient living rooms, cafes, buses, public toilets, strangers over your shoulder and flaky mobile signal. The same device, the same login, very different risks. Treat every visit as if the environment is untrusted until proven otherwise." },
        { heading: "Three risks to watch", body: "1) Visual privacy: people reading your screen or seeing names on notifications. 2) Network risk: open Wi-Fi in cafes, hotels or patient homes can be spoofed or monitored. 3) Physical risk: tablets and phones are stolen from bags, cars, and waiting rooms, often by opportunists rather than targeted attackers." },
        { heading: "Tools you already have", body: "Offline mode lets you document care without a connection and syncs encrypted data when you're back online. The organisation VPN (or your own 4G/5G hotspot) gives you a trusted channel instead of open Wi-Fi. Privacy filters reduce shoulder-surfing. Auto-lock, strong PIN and device encryption turn a lost device into a brick rather than a breach." },
        { heading: "Daily habits", body: "Lock the screen every time you look up from it. Angle the tablet away from other people in the room. Never use personal email, personal cloud or personal messaging apps for patient content. Treat the device as you would a controlled medication: know where it is at all times, and report immediately if it isn't." }
      ]
    },
    scenarios: [
      {
        tag: "HOME VISIT",
        prompt: "You are visiting a patient and the mobile network is down. You need to record medication data. What is the secure protocol?",
        options: [
          "Write on paper and transcribe later",
          "Use Secure Offline Mode & Sync later",
          "Call the GP to record it verbally"
        ],
        correct: 1,
        explain: "Offline mode ensures data is encrypted locally and syncs automatically when the connection is restored, preventing data loss or exposure."
      },
      {
        tag: "PUBLIC WIFI",
        prompt: "Between visits you stop at a cafe and connect to its open Wi-Fi to finish a chart. What's safest?",
        options: [
          "Use the cafe Wi-Fi — the app uses HTTPS anyway",
          "Use your phone's mobile hotspot or the organisation VPN",
          "Wait until you get home later today"
        ],
        correct: 1,
        explain: "Open Wi-Fi is vulnerable to interception and rogue access points. A personal hotspot or the corporate VPN gives you a trusted channel for patient data."
      },
      {
        tag: "VISUAL PRIVACY",
        prompt: "A family member is standing behind you as you open the patient's chart on the tablet. What should you do?",
        options: [
          "Carry on — they'll see the info eventually anyway",
          "Angle the screen away, enable the privacy filter, and continue discreetly",
          "Hand the tablet to the family member so they feel trusted"
        ],
        correct: 1,
        explain: "Shoulder-surfing is a real breach risk. Positioning, privacy screens, and minimal on-screen data protect confidentiality even in shared spaces."
      }
    ]
  },
  {
    id: "phishing-awareness",
    title: "Phishing & Social Engineering",
    icon: "\u{1F3A3}",
    topic: "Threats",
    summary: "Recognise fake emails, texts and phone calls that target nurses.",
    sources: [
      { title: "NCSC UK — Phishing attacks: defending your organisation", url: "https://www.ncsc.gov.uk/guidance/phishing" },
      { title: "NCSC UK — Suspicious email actions", url: "https://www.ncsc.gov.uk/guidance/suspicious-email-actions" },
      { title: "Traficom / NCSC-FI — Cyber Security Centre", url: "https://www.kyberturvallisuuskeskus.fi/en" }
    ],
    intro: {
      minutes: 5,
      sections: [
        { heading: "Why nurses are targeted", body: "Attackers love healthcare staff because you are busy, helpful, used to urgent requests, and have access to systems that matter. Phishing (email), smishing (SMS) and vishing (voice) campaigns specifically imitate IT helpdesks, HR, pharmacy vendors, and shift-scheduling tools. The goal is usually credentials, which become the foothold for ransomware or data theft." },
        { heading: "The four red flags", body: "Urgency ('before end of day'), authority ('this is IT'), unexpected links or attachments, and a mismatch between the claimed sender and the actual address or domain. Any two together should make you stop. All four together means it's almost certainly a phishing attempt." },
        { heading: "How to verify", body: "Never verify a suspicious message using the contact details it gives you. That is the attacker's channel. Instead, reach IT or the supposed sender through a known internal number, the intranet, or by walking over. Hovering a link to see where it really goes is safe; clicking it is not." },
        { heading: "When in doubt, report, don't forward", body: "Reporting a suspicious message through the official button or mailbox protects everyone; forwarding it to colleagues spreads the attack. Prompt reports let security teams block the campaign for the whole organisation. There is no penalty for reporting something that turns out to be legitimate. Reporting is the win." }
      ]
    },
    scenarios: [
      {
        tag: "EMAIL",
        prompt: "You get an email from 'IT Helpdesk <it-support@helpdesk-secure.com>' asking you to re-verify your credentials via a link before end of day. What do you do?",
        options: [
          "Click the link and log in — IT sent it",
          "Report it as phishing through the reporting button and do not click",
          "Forward it to colleagues to warn them"
        ],
        correct: 1,
        explain: "Legitimate IT never asks for credentials via email. The off-domain sender and urgency are classic phishing signals. Reporting — not forwarding — is the safe action."
      },
      {
        tag: "PHONE",
        prompt: "Someone calls claiming to be from the 'hospital vendor' and needs your login 'to push an urgent security patch'. They sound very professional. Next step?",
        options: [
          "Give the login — security patches are good",
          "Hang up, then contact IT through a known internal number to verify",
          "Put them on hold and ask a colleague what to do"
        ],
        correct: 1,
        explain: "Voice phishing (vishing) relies on urgency and authority. Always verify through an independent, known channel — never the one the caller provided."
      },
      {
        tag: "SMS",
        prompt: "An SMS: 'Your shift swap request is pending — approve here: hr-portl.co/approve'. You didn't request a swap. What do you do?",
        options: [
          "Tap the link to see what it is",
          "Delete the message and report it via the organisation's phishing channel",
          "Reply STOP to the sender"
        ],
        correct: 1,
        explain: "Unexpected links to misspelled domains are almost always smishing. Don't tap, don't reply — report and delete. Replying confirms your number is active."
      }
    ]
  },
  {
    id: "consent-privacy",
    title: "Consent & Privacy (GDPR)",
    icon: "\u{1F510}",
    topic: "Privacy",
    summary: "GDPR in practice: consent, minimisation and lawful access.",
    sources: [
      { title: "European Data Protection Board — Guidelines", url: "https://www.edpb.europa.eu/our-work-tools/general-guidance/guidelines-recommendations-best-practices_en" },
      { title: "Finnish Data Protection Ombudsman", url: "https://tietosuoja.fi/en/home" },
      { title: "GDPR — full text (Intersoft index)", url: "https://gdpr-info.eu/" }
    ],
    intro: {
      minutes: 5,
      sections: [
        { heading: "GDPR in one paragraph", body: "You may process personal data only for a lawful purpose, only to the minimum extent needed, only for as long as needed, and always with transparency toward the person the data is about. Health data is a special category with stricter rules. As a nurse, your lawful basis for reading a chart is almost always your treatment relationship with that patient." },
        { heading: "The 'need to know' test", body: "Before opening a record, ask yourself: do I have a current treatment relationship with this person, and do I need this specific information to do my job right now? If either answer is no, don't open it. EHR systems log every view; curiosity-browsing colleagues, neighbours or public figures is a traceable breach and regularly ends careers." },
        { heading: "Minimisation in practice", body: "When a colleague, social worker or relative asks for 'everything we have', translate the request: what exact information do they need for what exact purpose? Share only that, through the approved channel. Typing a free-text summary from memory is not a shortcut. It is an uncontrolled copy of patient data." },
        { heading: "Consent and withdrawal", body: "Consent can be narrow (one partner, one purpose) and can be withdrawn at any time. You must record the withdrawal and make sure future sharing respects it. Past lawful sharing isn't 'undone', but future flows stop. Patients also have rights to access their own data and to have errors corrected. Route these requests to the data protection contact rather than handling them informally." }
      ]
    },
    scenarios: [
      {
        tag: "NEED TO KNOW",
        prompt: "Curious about a local public figure on your ward, you open their chart just to see the diagnosis. You don't share anything. Is that OK?",
        options: [
          "Yes — you didn't tell anyone",
          "No — access without a treatment relationship is a GDPR breach and is logged",
          "Yes, as long as you don't copy anything"
        ],
        correct: 1,
        explain: "EHR access is auditable. Opening a record without a care relationship is an unlawful purpose under GDPR and professional rules, regardless of sharing."
      },
      {
        tag: "MINIMISATION",
        prompt: "A social worker asks for 'everything you have' on a shared patient. What should you send?",
        options: [
          "The full chart — she's a professional",
          "Only the specific information required for her stated purpose, via the secure channel",
          "A summary you type up quickly from memory"
        ],
        correct: 1,
        explain: "Data minimisation means sharing only what's needed for the defined purpose, through approved channels — even between professionals."
      },
      {
        tag: "CONSENT",
        prompt: "A patient withdraws consent for their data to be shared with a private rehabilitation partner. What do you do?",
        options: [
          "Tell them it's too late — it's already in the system",
          "Record the withdrawal and block further sharing to that partner in the system",
          "Ignore it — sharing is standard practice"
        ],
        correct: 1,
        explain: "Consent can be withdrawn at any time. You must record it and ensure future flows respect the new restriction. Past lawful processing isn't erased, but future sharing stops."
      }
    ]
  },
  {
    id: "password-mfa",
    title: "Passwords & MFA",
    icon: "\u{1F511}",
    topic: "Account security",
    summary: "Strong credentials and multi-factor authentication habits.",
    sources: [
      { title: "NIST — Digital Identity Guidelines (SP 800-63)", url: "https://pages.nist.gov/800-63-4/" },
      { title: "NCSC UK — Password administration for system owners", url: "https://www.ncsc.gov.uk/collection/passwords" },
      { title: "NCSC UK — Setting up two-factor authentication (2FA)", url: "https://www.ncsc.gov.uk/guidance/setting-two-factor-authentication-2fa" }
    ],
    intro: {
      minutes: 5,
      sections: [
        { heading: "Why this still matters", body: "The overwhelming majority of healthcare breaches start with a stolen or reused password. Attackers buy leaked password lists in bulk and try them against healthcare logins (credential stuffing). One reused password on a forgotten hobby site can be the door into the patient record system." },
        { heading: "Passphrases over passwords", body: "A long passphrase of four or five unrelated words is stronger and easier to remember than a short complex password. Better still: let the organisation's password manager generate and store a unique passphrase for every system. You only remember the one that unlocks the manager." },
        { heading: "MFA and MFA fatigue", body: "Multi-factor authentication (smart card + PIN, or app approval) stops the vast majority of credential attacks cold. But attackers respond with 'MFA fatigue': they spam approval prompts at 2am hoping you'll tap Approve to make it stop. Rule: if you didn't start a login, deny it and report it. That prompt is the alarm, not the nuisance." },
        { heading: "Shared stations, personal identity", body: "On shared workstations and tablets, always sign in as yourself and sign out when you leave. Every action under your session is attributed to you, including anything a colleague does in the next ten minutes. Locking the screen is free; the wrong attribution on a clinical action is not." }
      ]
    },
    scenarios: [
      {
        tag: "PASSWORDS",
        prompt: "You need a new password for the clinical system. Which is the strongest approach?",
        options: [
          "Reuse your personal Netflix password — it's long",
          "Use the organisation's password manager to generate a unique passphrase",
          "Write a tough one on a sticky note under the keyboard"
        ],
        correct: 1,
        explain: "A unique, manager-generated passphrase prevents credential-stuffing reuse attacks and removes the need for risky hand-written copies."
      },
      {
        tag: "MFA FATIGUE",
        prompt: "Your phone buzzes with a login-approval prompt at 2am but you're not logging in. What's happening and what do you do?",
        options: [
          "Approve — it'll stop buzzing",
          "Deny the prompt and report the event — someone has your password",
          "Ignore and turn off notifications"
        ],
        correct: 1,
        explain: "This is MFA fatigue — an attacker who has your password is spamming approval prompts. Deny and report so IT can reset your credentials immediately."
      },
      {
        tag: "SHARED DEVICE",
        prompt: "You're finishing a shift on a shared workstation. What's the last thing you must do?",
        options: [
          "Lock the screen with your PIN and let the next nurse sign in",
          "Leave it logged in — saves the next person time",
          "Close the browser tab with the chart open"
        ],
        correct: 0,
        explain: "Each user must sign in under their own identity. Leaving your session active means any actions taken next are attributed to you."
      }
    ]
  },
  {
    id: "lost-device",
    title: "Lost Device Response",
    icon: "\u{1F4F1}",
    topic: "Incidents",
    summary: "What to do when a work phone or tablet goes missing.",
    sources: [
      { title: "ENISA — Handbook on Security of Personal Data Processing", url: "https://www.enisa.europa.eu/publications/handbook-on-security-of-personal-data-processing" },
      { title: "NCSC UK — Device security guidance", url: "https://www.ncsc.gov.uk/collection/device-security-guidance" },
      { title: "GDPR Article 33 — Breach notification", url: "https://gdpr-info.eu/art-33-gdpr/" }
    ],
    intro: {
      minutes: 5,
      sections: [
        { heading: "The first hour is decisive", body: "A missing work tablet or phone is a potential breach until proven otherwise. Mobile Device Management (MDM) can remote-lock, locate or wipe the device, but only while it is still powered on and online. Every minute of delay reduces the chance of containment and extends the window of exposure." },
        { heading: "What to do, in order", body: "1) Stop and think about where it could be, but don't drive around for an hour silently. 2) Notify IT / security and your line manager immediately, usually within minutes. 3) Describe what was on the device and whether it was locked. 4) Change the passwords of accounts that were signed in, and re-enrol MFA on your replacement device. 5) Cooperate with the internal breach assessment." },
        { heading: "Encryption is not a free pass", body: "A strong PIN and full-disk encryption dramatically reduce risk, but they do not remove the duty to report. The Data Protection Officer, not you, decides whether the incident meets the GDPR notification threshold. Under-reporting is a much bigger organisational risk than over-reporting." },
        { heading: "Prevent what you can", body: "Keep devices in sight in public places. Never leave a device visible in a parked car. Enable auto-lock with a short timeout. Avoid storing one-off screenshots or exports that aren't in the managed apps. Those are the files that survive a wipe if something goes wrong." }
      ]
    },
    scenarios: [
      {
        tag: "FIRST HOUR",
        prompt: "You realise your work tablet isn't in your bag after the last visit. What's the first step?",
        options: [
          "Retrace your route for an hour before telling anyone",
          "Immediately notify IT / security so they can remote-lock and wipe the device",
          "Wait until tomorrow in case it turns up"
        ],
        correct: 1,
        explain: "Time is critical. Mobile Device Management can remote-lock or wipe a device, but only while it's online. Early reporting also starts the breach clock under GDPR."
      },
      {
        tag: "ENCRYPTION",
        prompt: "The missing tablet had encryption and a strong PIN. Does that mean no breach notification is needed?",
        options: [
          "Correct — encrypted means safe, no action",
          "Still report internally; the DPO decides whether notification is required",
          "Only report if patient data was actually accessed"
        ],
        correct: 1,
        explain: "Encryption greatly reduces risk but doesn't remove the duty to report internally. The Data Protection Officer assesses whether the incident meets the GDPR notification threshold."
      },
      {
        tag: "REPLACEMENT",
        prompt: "You get a replacement device and want to restore quickly. What's safest?",
        options: [
          "Sign in to apps using your old saved passwords",
          "Rotate affected passwords and reconfigure MFA from scratch on the new device",
          "Restore a backup from your personal cloud"
        ],
        correct: 1,
        explain: "Assume credentials and MFA seeds on the lost device may be compromised. Rotating passwords and re-enrolling MFA prevents reuse by whoever finds the device."
      }
    ]
  },
  {
    id: "secure-messaging",
    title: "Secure Messaging",
    icon: "\u{1F4AC}",
    topic: "Collaboration",
    summary: "Communicating about patients without leaking data.",
    sources: [
      { title: "ENISA — Handbook on Security of Personal Data Processing", url: "https://www.enisa.europa.eu/publications/handbook-on-security-of-personal-data-processing" },
      { title: "EDPB — Guidelines & best practices", url: "https://www.edpb.europa.eu/our-work-tools/general-guidance/guidelines-recommendations-best-practices_en" },
      { title: "Finnish Data Protection Ombudsman", url: "https://tietosuoja.fi/en/home" }
    ],
    intro: {
      minutes: 5,
      sections: [
        { heading: "The channel is part of the care record", body: "When you discuss a patient with a colleague, that exchange is part of the clinical record in spirit, and in many cases in law. Using a consumer app (WhatsApp, personal SMS, private email) puts patient data on servers and phones that aren't audited, can't be retained properly, and can't be found if the patient later requests their own data." },
        { heading: "Pick the right tool", body: "Use the organisation's approved clinical messenger, tied to the patient record. Use the approved clinical imaging app for wound or skin photos, so the image lives inside the record, not on your camera roll, not in your cloud backup, and not in a chat thumbnail cache. If an approved tool doesn't exist for what you need, that is a workflow gap to raise, not a reason to improvise." },
        { heading: "Identifiable detail is the problem", body: "Names, personal ID numbers, full dates of birth, addresses and specific diagnoses in combination quickly re-identify a person even in 'casual' messages. Use patient IDs or bed numbers in group chats, and keep the identifying detail inside the record itself." },
        { heading: "Correcting each other is culture work", body: "When a colleague posts identifying detail in a chat, a gentle reminder, and deleting the message if the tool allows, is part of building a safer team. The goal isn't blame; it's that nobody's casual message becomes tomorrow's data breach." }
      ]
    },
    scenarios: [
      {
        tag: "CHANNEL CHOICE",
        prompt: "You need to ask a colleague about a patient's wound status. Which channel is appropriate?",
        options: [
          "WhatsApp — it's encrypted",
          "The organisation's approved clinical messaging app tied to the patient record",
          "A personal SMS with the patient's initials only"
        ],
        correct: 1,
        explain: "Consumer apps, even encrypted ones, aren't integrated with audit trails or retention rules. Approved clinical messengers keep the discussion lawful and discoverable."
      },
      {
        tag: "PHOTOS",
        prompt: "A colleague asks for a photo of a wound to give advice. Your personal phone is closest. What do you do?",
        options: [
          "Snap it on your phone and send via secure messenger",
          "Use the approved clinical imaging app which stores the photo only in the patient record",
          "Take the photo and delete it from your phone after sending"
        ],
        correct: 1,
        explain: "Approved imaging apps keep the photo inside the clinical system — never on the personal camera roll, cloud backup, or thumbnail cache."
      },
      {
        tag: "GROUP CHAT",
        prompt: "In a team chat, someone posts a patient's full name with a diagnosis question. What's the right response?",
        options: [
          "Answer the clinical question quickly",
          "Remind the group to use patient IDs, ask them to remove the name, and flag it",
          "Screenshot the chat for the record"
        ],
        correct: 1,
        explain: "Identifiable details don't belong in group chats. Using patient IDs, correcting politely, and flagging helps the team build a safer communication habit."
      }
    ]
  },
  {
    id: "ransomware-awareness",
    title: "Ransomware Awareness",
    icon: "\u{1F480}",
    topic: "Threats",
    summary: "Spot and respond to ransomware signs in clinical systems.",
    sources: [
      { title: "NCSC UK — Ransomware hub", url: "https://www.ncsc.gov.uk/ransomware/home" },
      { title: "NCSC UK — Mitigating malware and ransomware attacks", url: "https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks" },
      { title: "ENISA — Handbook on Security of Personal Data Processing", url: "https://www.enisa.europa.eu/publications/handbook-on-security-of-personal-data-processing" }
    ],
    intro: {
      minutes: 5,
      sections: [
        { heading: "What ransomware actually does", body: "Ransomware encrypts files so the organisation can't use them, and usually also steals a copy of the data first. Attackers then demand payment both to decrypt and to not publish what they stole. This is called 'double extortion'. Healthcare is a prime target because downtime directly threatens patients, which pressures organisations to pay." },
        { heading: "Early signs nurses notice first", body: "Files renamed with strange extensions. A sudden 'readme' or 'how to recover' file in shared folders. Systems slowing down or logging out users. Printers spewing ransom notes. You are often the first to see these in a clinical workflow, faster than the security team, because you are using the systems." },
        { heading: "What to do in the first minute", body: "Disconnect the affected device from the network. Unplug the ethernet cable, turn Wi-Fi off, or power it down if you don't know how. Don't open the ransom note. Don't try to 'clean' files yourself. Call IT / security on a known internal number (not email, since email may be compromised)." },
        { heading: "Downtime is a clinical skill", body: "Every unit has paper and 'downtime' procedures for exactly this scenario. Knowing where they are and how they work is now part of patient safety. Personal devices, personal email or a handy USB stick are never substitutes for the clinical system. They are how the attack spreads to the next unit." }
      ]
    },
    scenarios: [
      {
        tag: "EARLY SIGN",
        prompt: "Files on a shared folder are suddenly renamed with a weird extension and you see a 'readme' text telling you to pay. What do you do?",
        options: [
          "Delete the readme file and keep working",
          "Disconnect the device from the network and call IT/security immediately",
          "Try to open the readme to understand what's going on"
        ],
        correct: 1,
        explain: "Isolating the device stops lateral spread. Every minute of delay costs more encrypted files. Do not interact with the ransom note."
      },
      {
        tag: "BACKUPS",
        prompt: "Your team leader says 'we have backups, so ransomware isn't really a risk for us'. Is that a safe assumption?",
        options: [
          "Yes — backups solve ransomware",
          "No — attackers also steal data and threaten to publish; backups don't prevent that",
          "Yes, as long as the backup is on the same network"
        ],
        correct: 1,
        explain: "Modern ransomware uses double extortion: encryption AND data theft. Backups restore availability but don't protect confidentiality."
      },
      {
        tag: "DURING INCIDENT",
        prompt: "During a hospital-wide ransomware incident, clinical systems are offline. What's your role as a nurse?",
        options: [
          "Go home — you can't work without the system",
          "Switch to the documented paper / downtime procedures and prioritise patient safety",
          "Use your personal laptop to access records via the web"
        ],
        correct: 1,
        explain: "Every healthcare unit has downtime procedures for exactly this situation. Personal devices must never be substituted for clinical systems."
      }
    ]
  },
  {
    id: "incident-reporting",
    title: "Incident Reporting",
    icon: "\u{1F6A8}",
    topic: "Governance",
    summary: "Reporting security events quickly and without blame.",
    sources: [
      { title: "GDPR Article 33 — Notification of a personal data breach", url: "https://gdpr-info.eu/art-33-gdpr/" },
      { title: "EDPB — Guidelines & best practices", url: "https://www.edpb.europa.eu/our-work-tools/general-guidance/guidelines-recommendations-best-practices_en" },
      { title: "WHO — Patient safety", url: "https://www.who.int/health-topics/patient-safety" }
    ],
    intro: {
      minutes: 5,
      sections: [
        { heading: "Reporting is the defence", body: "An organisation can only respond to incidents it knows about. Hidden events become tomorrow's big breaches. That's why every credible healthcare security programme depends on staff reporting small things early (a clicked phishing link, a lost badge, a misdirected email) before they become big things." },
        { heading: "The 72-hour clock", body: "Under GDPR Article 33, the organisation must notify the supervisory authority within 72 hours of becoming aware of a personal data breach that is likely to affect individuals. That clock starts when someone in the organisation knows. Your timely internal report is what makes the 72-hour window achievable, and a late report is what turns a manageable incident into a regulatory problem." },
        { heading: "Just culture", body: "Modern healthcare security uses a just-culture model: honest mistakes are treated as learning opportunities and system fixes; only reckless, negligent or malicious behaviour triggers sanctions. The purpose of reporting is not to punish you; it is to fix the system conditions that let the mistake happen. Staff who hide mistakes, by contrast, do carry personal risk." },
        { heading: "Report even if 'nothing happened'", body: "Many attacks leave no visible sign. If you clicked a suspicious link and 'nothing happened', report it anyway. IT can check for silent compromise, rotate your credentials, and look for the same campaign hitting colleagues. The cost of reporting is five minutes; the cost of not reporting can be the whole organisation." }
      ]
    },
    scenarios: [
      {
        tag: "WHEN TO REPORT",
        prompt: "You clicked a suspicious link before realising it was phishing, but nothing visible happened. Report it?",
        options: [
          "No — nothing happened",
          "Yes — prompt reporting lets IT check for silent compromise",
          "Only if you entered a password"
        ],
        correct: 1,
        explain: "Many attacks leave no visible trace. Reporting every suspected click-through gives the security team the window they need to investigate and contain."
      },
      {
        tag: "NO BLAME",
        prompt: "A colleague is afraid to report a mistake because they'll 'get in trouble'. What's true about just-culture reporting?",
        options: [
          "Only intentional or reckless behaviour is penalised; honest mistakes are treated as learning",
          "Every reported mistake leads to disciplinary action",
          "It's better not to report and hope no one notices"
        ],
        correct: 0,
        explain: "A just-culture approach separates honest error from reckless behaviour. Hiding events denies the organisation the chance to fix the conditions that caused them."
      },
      {
        tag: "72 HOURS",
        prompt: "An email with a patient's data was sent to the wrong recipient this morning. The GDPR clock for notifying the supervisory authority is roughly…",
        options: [
          "30 days",
          "72 hours from awareness of the breach",
          "One week"
        ],
        correct: 1,
        explain: "GDPR Article 33 requires notification within 72 hours of awareness where the breach is likely to affect individuals. Fast internal reporting is what makes that possible."
      }
    ]
  }
];

window.BADGES = [
  { id: "first-step",   name: "First Step",     emoji: "\u{1F331}", desc: "Complete your first scenario",       test: (s) => s.totalAnswered >= 1 },
  { id: "streak-3",     name: "On a Roll",      emoji: "\u{1F525}", desc: "Reach a 3-day streak",               test: (s) => s.streak >= 3 },
  { id: "streak-7",     name: "Week Warrior",   emoji: "\u{1F396}", desc: "Reach a 7-day streak",               test: (s) => s.streak >= 7 },
  { id: "streak-30",    name: "Month Master",   emoji: "\u{1F3C6}", desc: "Reach a 30-day streak",              test: (s) => s.streak >= 30 },
  { id: "module-1",     name: "Module Clear",   emoji: "\u{2705}",  desc: "Complete any module",                test: (s) => s.modulesCompleted >= 1 },
  { id: "module-5",     name: "Half Way",       emoji: "\u{1F4DA}", desc: "Complete 5 modules",                 test: (s) => s.modulesCompleted >= 5 },
  { id: "module-10",    name: "SecureLearn Pro",emoji: "\u{1F393}", desc: "Complete all 10 modules",            test: (s) => s.modulesCompleted >= 10 },
  { id: "perfect-10",   name: "Perfect 10",     emoji: "\u{1F31F}", desc: "Get 10 correct answers in a row",    test: (s) => s.bestCorrectStreak >= 10 },
  { id: "cpd-25",       name: "Point Collector",emoji: "\u{1F48E}", desc: "Earn 25 points",                     test: (s) => s.cpd >= 25 }
];
