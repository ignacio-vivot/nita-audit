# VoiceOver session script, short version — Step 3 part D

Short version of the [full VoiceOver session script](voiceover-session-script.md), for the screen reader session of the [accessibility work plan](accessibility-audit-plan.md#step-3--manual-and-assistive-technology-review). The team runs the session on macOS Safari and on an iPhone. This version was prepared on 2026-12-03 and replaces the full script for this session; the full script stays as a reference.

It keeps only the steps whose result can change a finding's conclusion or priority, plus the viewing of the rider videos needed to close WCAG 1.2.3 and 1.2.5. Step IDs are the same as in the full script, so results can be traced; `M39` is new and covers the scanned Title VI complaint form (`A11Y-NITA-038`), added after the full script was written. The other findings rely on the browser's accessibility tree, and the reports say that no screen reader confirmed them. One assistive technology on one date does not represent every user; the reports will say so.

**Estimated time:** about 50 minutes on the Mac, 20 minutes on the iPhone, and 15 minutes to watch three videos. The parts can be done on different days.

## Ground rules

- **No sending:** do not submit any form with complete, valid data. Use only the empty or invalid values given in the steps. Never type real personal data.
- **No signing in:** do not sign in to any portal (Ventra, the transit benefit account portals). Stop when a step reaches another service.
- **Quote what you hear:** write down what VoiceOver says, word for word where possible, rather than a summary. Short quotes are enough.
- **Time limit:** if a step does not work after about 3 minutes of trying, record it as **Blocked**, note what you tried, and move on. A blocked step is a result, not a failure of the session.
- **Normal use:** use default VoiceOver settings and navigate as a regular VoiceOver user would. Do not use the mouse or the trackpad during the Mac steps, except to set things up.

## Before you start

Record these in the session header of the results file (see [Recording the results](#recording-the-results)):

| Item | Value |
| --- | --- |
| Date and start time | |
| Mac model and macOS version | |
| Safari version | |
| iPhone model and iOS version | |
| VoiceOver speech rate (approximate) and voice | |
| Screen recording made (yes/no, where saved) | |

Setup on the Mac:
- **Tab to links:** Safari > Settings > Advanced > turn on “Press Tab to highlight each item on a webpage”. Without it, Tab skips links, and the keyboard steps would give wrong results.
- **Turn VoiceOver on:** Command+F5.
- **Clean browser:** use a private window, so no saved form data or language choice is used.
- **Optional recording:** a screen recording with system audio helps transcribe exact announcements. Keep it local and share it only with the team.

Setup on the iPhone:
- **Turn VoiceOver on:** Settings > Accessibility > VoiceOver.
- **Rotor items:** in Settings > Accessibility > VoiceOver > Rotor, make sure Headings, Links, Form Controls, and Landmarks are available.
- **Browser:** use Safari in a private tab.

### Quick reference

| Action | Mac (VO = Control+Option) | iPhone |
| --- | --- | --- |
| Next / previous item | VO+Right Arrow / VO+Left Arrow | Swipe right / left |
| Activate | VO+Space (or Return on links and buttons) | Double-tap |
| Rotor (headings, links, landmarks, form controls) | VO+U, then Left/Right Arrow to change list | Rotate two fingers, then swipe up or down |
| Next heading | VO+Command+H | Rotor on Headings, swipe down |
| Read from here | VO+A | Swipe down with two fingers |
| Move by keyboard focus | Tab / Shift+Tab | — |
| Interact with a group or table | VO+Shift+Down Arrow (stop: VO+Shift+Up Arrow) | — |
| Escape or back | Escape | Two-finger scrub (a quick Z) |

## Recording the results

Copy the [results table](#results-table) into a new file `evidence/accessibility/<session date>/step3d/voiceover-results.md` (or a spreadsheet with the same columns) and fill it in as you go:
- **Result:**
  - **Works** — the task can be done and announcements make sense;
  - **Problem** — it can be done, but something is missing, wrong, or confusing;
  - **Blocked** — it cannot be done;
  - **Not done.**
- **VoiceOver said:** the announcement, quoted.
- **Notes:** what you tried, and anything unexpected.

Add the file (and the recording, if any) to the evidence folder; the findings, the matrix, and the reports are then updated from it.

## Part 1 — Mac, Safari

### A. Tabbed sections (about 15 minutes)

These steps decide whether the Critical issue (`A11Y-NITA-019`) also blocks screen reader users.

| ID | Page | Steps | Listen for | Related |
| --- | --- | --- | --- | --- |
| M13 | [Discounted Fare and Ride Free Programs](https://nita.illinois.gov/riders/free-and-reduced-fare-programs) | Find the row of three labels starting “How to apply for a Ride Free Permit”, “How to renew Ride Free Permits”. **First with Tab only:** can you reach “How to renew Ride Free Permits”? | Expected: Tab skips the labels. Record what Tab reaches instead. | `A11Y-NITA-019` (Critical) |
| M14 | Same | **Now with the VoiceOver cursor:** move with VO+Right Arrow to “How to renew Ride Free Permits” and press VO+Space. Then read on. | Is the label announced as a tab, a button, or plain text? After VO+Space, can you hear the renewal steps? | `A11Y-NITA-019` |
| M15 | [Access Program](https://nita.illinois.gov/riders/access) | Repeat M14 for the label “How do I get Access?” | Same question: can you open and hear the content? | `A11Y-NITA-019` |

### B. Documents (about 10 minutes)

| ID | Page | Steps | Listen for | Related |
| --- | --- | --- | --- | --- |
| M17 | Discounted Fare and Ride Free Programs | Open the [Spanish Ride Free brochure](https://nita.illinois.gov/uploads/files/general/Riders/Ride-Free-Brochure-Spanish_v1.pdf). Read for 1 minute. | **Which voice and pronunciation does VoiceOver use?** The file declares Arabic. Does it read the Spanish text normally, switch to an Arabic voice, or spell or skip words? | `A11Y-NITA-023` (High) |
| M39 | [Contact](https://nita.illinois.gov/contact) | Open the [English Title VI complaint form](https://nita.illinois.gov/sites/default/files/documents/aboutus/Title%20VI%20Complaint%20Form.pdf). Read from the top with VO+A for 30 seconds, then try to move to a form field. | Is any text read? Expected problem: nothing, or only “image”, because the file is a scan. Can you reach any field? | `A11Y-NITA-038` |

### C. Homepage carousel, video lightbox, and trip planner (about 15 minutes)

| ID | Page | Steps | Listen for | Related |
| --- | --- | --- | --- | --- |
| M08 | [Homepage](https://nita.illinois.gov/) | Find the large slideshow near the top. Move through it with VO+Right Arrow. Try to reach slides 2 to 4 (“Weigh in on NITA's draft regional budget”, the People Over Parking Act, holiday travel). | Can you reach or hear slides 2 to 4 in any way? Are the small dots below the slide announced? | `A11Y-NITA-020` |
| M20 | [Accessible transit](https://nita.illinois.gov/riders/accessible-transit) | Find the video (a photo of a person in a wheelchair boarding a bus) and activate it. Then try to find the video player and a Close button using VO+Right Arrow and Tab. | Is a dialog announced? Can you reach the player and Close? How many steps did it take? | `A11Y-NITA-031` |
| M22 | [How to ride](https://nita.illinois.gov/riders/how-to-ride) | Tab into the Trip Planner. Listen to each field. | Are “Starting Location” and “Destination” announced as the field names? Expected problem: “edit text” with no name. | `A11Y-NITA-001` (High) |

### D. My Transit Benefit (about 10 minutes)

| ID | Page | Steps | Listen for | Related |
| --- | --- | --- | --- | --- |
| M34 | [Homepage](https://www.mytransitbenefit.com/) | Tab through the header menu. | Does each item take two stops (a button, then a link with the same name)? What is announced for the first stop? | `A11Y-MTB-002` |
| M37 | [Employers](https://www.mytransitbenefit.com/employers) | In the savings calculator, Tab to each field. Type `25` and `120`, then Tab. | Are fields named? Is the savings estimate announced when it appears? Expected problem: no names, no announcement. | `A11Y-MTB-001`, `010` |
| M38 | Employers | Tab through the contact form. Do not submit. | Are required fields announced as required, or as “star”? | `A11Y-MTB-012` |

## Part 2 — iPhone, Safari

### E. Phone checks (about 20 minutes)

| ID | Page | Steps | Listen for | Related |
| --- | --- | --- | --- | --- |
| P02 | [NITA homepage](https://nita.illinois.gov/) | Swipe to “Open menu” and double-tap. Swipe to “Region” in the menu and double-tap. Then try to find and double-tap “Back”. | How are the section items announced (for example “Icon region rv Region”)? **Can you reach and use Back by swiping?** | `A11Y-NITA-030` |
| P05 | [Access Program](https://nita.illinois.gov/riders/access) | Find the label “How do I get Access?” and double-tap it. | Does the content open and can you swipe to it? **Same question as M14 on a phone.** | `A11Y-NITA-019` |
| P09 | [Employees](https://www.mytransitbenefit.com/employees) | In the calculator, enter `150` and choose a salary range. | Are the fields named? Is the estimate announced? | `A11Y-MTB-001`, `010` |

### Q. Rider videos with sound

About 15 minutes, on either device. These steps do not need VoiceOver. They check whether the three rider videos show information only visually, which decides WCAG 1.2.3 and 1.2.5 (audio description).

| ID | Video | Steps | Listen for | Related |
| --- | --- | --- | --- | --- |
| V01 | “How to Use Accessibility Features” (9 min) on [Accessible transit](https://nita.illinois.gov/riders/accessible-transit) | Watch with sound. Then listen to a 2-minute stretch with your eyes closed. | Is anything important shown but not said: on-screen text, steps, button locations, phone numbers, sign wording? Note examples with their time. Also note obvious errors in the automatic captions. | `A11Y-NITA-036` |
| V02 | “NITA Ride Safe General” (35 s) on [Ride Safe App](https://nita.illinois.gov/safety/app) | As V01. | Same. | `A11Y-NITA-036` |
| V03 | “NITA Ride Safe Tutorial” (55 s) on the same page | As V01. | Same; a tutorial is likely to show app screens. | `A11Y-NITA-036` |

## Results table

Copy this table into the results file and fill in one row per step.

| ID | Result (Works / Problem / Blocked / Not done) | VoiceOver said | Notes |
| --- | --- | --- | --- |
| M13 | | | |
| M14 | | | |
| M15 | | | |
| M17 | | | |
| M39 | | | |
| M08 | | | |
| M20 | | | |
| M22 | | | |
| M34 | | | |
| M37 | | | |
| M38 | | | |
| P02 | | | |
| P05 | | | |
| P09 | | | |
| V01 | | | |
| V02 | | | |
| V03 | | | |

## What happens with the results

The session is recorded as Step 3 part D:
- an evidence README is added;
- each related finding is updated with the VoiceOver result, confirming it, adjusting its priority, or recording that it was not reproduced;
- the matrix statuses are set for the criteria that need assistive technology confirmation (for example 1.3.1, 4.1.2, 4.1.3, and 3.1.1 for documents), and 1.2.3 and 1.2.5 are closed from the video viewing;
- the site reports' review dates, methods, Coverage, and Limitations are updated, and they state that the session covered a selection of steps.

Two results matter most for priorities:
- **M14, M15, and P05:** whether screen reader users can open the tabs. This decides whether `A11Y-NITA-019` blocks keyboard-only users, screen reader users, or both.
- **M17:** how the Arabic language value affects the Spanish brochures (`A11Y-NITA-023`).

Steps of the full script that are not in this version (for example the landmarks, headings, menus, tables, forms, and language switcher) stay unconfirmed by a screen reader; their findings rest on the browser's accessibility tree and the keyboard checks.
