# VoiceOver session script — Step 3 part D

Script for the screen reader session of the [accessibility work plan](accessibility-audit-plan.md#step-3--manual-and-assistive-technology-review). Fernando runs the session (team decision, 2026-11-30) on macOS Safari and on an iPhone. Claude prepared this script on 2026-11-30 (section Q added on 2026-12-01) and records the results afterwards. The team postponed the session on 2026-12-01.

The session confirms with a real screen reader what the scripts found in Steps 2 and 3, and checks what scripts cannot judge: what VoiceOver announces, and whether a task can be completed by listening. It covers the key journeys and the findings where screen reader behavior could change the conclusion or the priority. One assistive technology on one date does not represent every user; the reports will say so.

**Estimated time:** about 2 hours on the Mac, 1 hour on the iPhone, and 15 minutes to watch three videos (section Q, added 2026-12-01). The parts can be done on different days.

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
- **Optional recording:** a screen recording with system audio helps Claude transcribe exact announcements. Keep it local and share it only with the team.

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
| Table navigation | Inside a table: VO+Arrow keys | Rotor on Rows or Columns, if offered |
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

Send the file (and the recording, if any) to Claude, who will update the findings, the matrix, and the reports.

## Part 1 — Mac, Safari

### A. Page structure (about 10 minutes)

| ID | Page | Steps | Listen for | Related |
| --- | --- | --- | --- | --- |
| M01 | [Homepage](https://nita.illinois.gov/) | Open the rotor (VO+U) on Landmarks. List them. | Is there a main landmark that holds the page content? Expected problem: “main” only around the top banner. | `A11Y-NITA-011` |
| M02 | Homepage | Press Tab once from the top of the page. | Is the first stop a “Skip to content” link? Expected: no, it is “Careers”. | `A11Y-NITA-011` |
| M03 | [Riders](https://nita.illinois.gov/riders) | Rotor on Headings. Read the list. | Does the outline make sense? Note any extra level-1 headings. | `A11Y-NITA-010` |
| M04 | [Meeting Materials](https://nita.illinois.gov/about-nita/boards-and-committees/meeting-materials) | Rotor on Headings. Scroll the list for 30 seconds. | Is the list usable? Expected: dates, meeting types, and “Agenda”, “Minutes”, “Slides”, “Watch” all at level 2. | `A11Y-NITA-009` |

### B. Main menu and carousel (about 15 minutes)

| ID | Page | Steps | Listen for | Related |
| --- | --- | --- | --- | --- |
| M05 | Homepage | Tab to “Riders” in the main menu and press VO+Space. | Is it announced as a button, and is “expanded” or “collapsed” announced? | `A11Y-NITA-029` |
| M06 | Homepage | With the Riders menu open, press Tab into it, then Escape. | Does Escape close the menu? Expected: no. | `A11Y-NITA-029` |
| M07 | Homepage | With a menu open, keep pressing Tab past its last link, about 10 times. | Does focus seem to move behind the open menu (the announced links are not visible on screen)? Ask someone sighted, or check the screen yourself, if possible. | `A11Y-NITA-029` |
| M08 | Homepage | Find the large slideshow near the top. Move through it with VO+Right Arrow. Try to reach slides 2 to 4 (“Weigh in on NITA's draft regional budget”, the People Over Parking Act, holiday travel). | Can you reach or hear slides 2 to 4 in any way? Are the small dots below the slide announced? | `A11Y-NITA-020` |
| M09 | Homepage | In the footer, find the logo link to the homepage. | What is it called? Expected problem: “RTA”. | `A11Y-NITA-035` |

### C. Journey J1 — find the fare for a trip (about 10 minutes)

| ID | Page | Steps | Listen for | Related |
| --- | --- | --- | --- | --- |
| M10 | [Paying for your ride](https://nita.illinois.gov/riders/paying-for-your-ride) | Open the “CTA and Pace” section (an expandable section) with VO+Space. | Is it announced as collapsed or expanded? | — (expected to work) |
| M11 | Same | Enter the first table (VO+Shift+Down Arrow) and move across a row with VO+Right Arrow, then down a column. | Are column headers announced as you move? Expected: yes for CTA and Pace. | `A11Y-NITA-008` |
| M12 | Same | Open the “Metra” section and do the same in its first table. | Are column headers announced? Expected problem: no, the header row is ordinary cells. | `A11Y-NITA-008` |

### D. Journey J2 — Ride Free: learn, renew, and open the application (about 20 minutes)

| ID | Page | Steps | Listen for | Related |
| --- | --- | --- | --- | --- |
| M13 | [Discounted Fare and Ride Free Programs](https://nita.illinois.gov/riders/free-and-reduced-fare-programs) | Find the row of three labels starting “How to apply for a Ride Free Permit”, “How to renew Ride Free Permits”. **First with Tab only:** can you reach “How to renew Ride Free Permits”? | Expected: Tab skips the labels. Record what Tab reaches instead. | `A11Y-NITA-019` (Critical) |
| M14 | Same | **Now with the VoiceOver cursor:** move with VO+Right Arrow to “How to renew Ride Free Permits” and press VO+Space. Then read on. | Is the label announced as a tab, a button, or plain text? After VO+Space, can you hear the renewal steps? **This decides whether the Critical issue also blocks screen reader users.** | `A11Y-NITA-019` |
| M15 | [Access Program](https://nita.illinois.gov/riders/access) | Repeat M14 for the label “How do I get Access?” | Same question: can you open and hear the content? | `A11Y-NITA-019` |
| M16 | Discounted Fare and Ride Free Programs | Open the [Ride Free application PDF](https://nita.illinois.gov/uploads/files/general/Riders/RTA-Ride-Free-Application-240117-v11.pdf) in Safari. Read from the top with VO+A for 1 minute, then try the headings rotor. | Is the text read in a sensible order? Are there any headings? Expected problem: none. | `A11Y-NITA-025` |
| M17 | Same | Open the [Spanish Ride Free brochure](https://nita.illinois.gov/uploads/files/general/Riders/Ride-Free-Brochure-Spanish_v1.pdf). Read for 1 minute. | **Which voice and pronunciation does VoiceOver use?** The file declares Arabic. Does it read the Spanish text normally, switch to an Arabic voice, or spell or skip words? | `A11Y-NITA-023` (High) |

### E. Journey J3 — accessible transit and the video (about 15 minutes)

| ID | Page | Steps | Listen for | Related |
| --- | --- | --- | --- | --- |
| M18 | [Accessible transit](https://nita.illinois.gov/riders/accessible-transit) | Open “Paratransit Certification” (an expandable section). | Announced as expanded or collapsed? | — (expected to work) |
| M19 | Same | Find the video (a photo of a person in a wheelchair boarding a bus). | How is it announced? Expected problem: only the photo description, with no mention of a video. | `A11Y-NITA-031` |
| M20 | Same | Activate it. Then try to find the video player and a Close button using VO+Right Arrow and Tab. | Is a dialog announced? Can you reach the player and Close? How many steps did it take? | `A11Y-NITA-031` |
| M21 | Same | In the player, turn on captions (CC) if you can, and play 30 seconds. Press Escape. | Can you start the video and the captions? Does Escape close the video, and where are you afterwards? | `A11Y-NITA-031`, `036` |

### F. Journey J4 — plan a trip (about 10 minutes)

| ID | Page | Steps | Listen for | Related |
| --- | --- | --- | --- | --- |
| M22 | [How to ride](https://nita.illinois.gov/riders/how-to-ride) | Tab into the Trip Planner. Listen to each field. | Are “Starting Location” and “Destination” announced as the field names? Expected problem: “edit text” with no name. | `A11Y-NITA-001` (High) |
| M23 | Same | Leave both fields empty and press Submit. | Is anything announced? Expected problem: nothing, although “Please add a Starting Location and Destination” appears on screen. | `A11Y-NITA-034` |
| M24 | Same | Find the four map selectors (drop-down menus) below the planner. Use VO+Space and the arrow keys to change one. | Are they named? Does choosing an option open a PDF at once? | `A11Y-NITA-001`, `021` |

### G. Journey J5 — public comment on the budget (about 15 minutes)

| ID | Page | Steps | Listen for | Related |
| --- | --- | --- | --- | --- |
| M25 | [2027 regional transit budget](https://nita.illinois.gov/transit-funding/2027-regional-transit-budget) | Tab through the comment form. | Are fields named? Is Email announced as required, or with “star”? Is any field announced as required? | `A11Y-NITA-033` |
| M26 | Same | Type `test@` in Email only and press Submit. | Is the browser's error message announced? Quote it. Where is focus afterwards? **Do not fill in the other fields.** | `A11Y-NITA-033` |
| M27 | Same | Open the [proposed budget book PDF](https://nita.illinois.gov/uploads/files/general/Transit-Funding/2027/NITA-Proposed-Budget-Book.pdf). Try the headings rotor, then read one page with a table (for example around page 30). | Any headings or bookmarks? Is the table read as a table? Expected problem: no headings, no table. | `A11Y-NITA-024` (High) |

### H. Footer form, newsletter, and contact (about 10 minutes)

| ID | Page | Steps | Listen for | Related |
| --- | --- | --- | --- | --- |
| M28 | Homepage footer | Tab to the newsletter checkbox in the footer form. | How is it announced? Expected problem: “checkbox” instead of “I would like to receive the NITA Newsletter”. | `A11Y-NITA-007` |
| M29 | [Blog article](https://nita.illinois.gov/blog/2026/10/01/nita-expanding-access-pilot-program-to-cta-and-pace-starting-october-1-offering-income-based-reduced-fare-transit-regionwide) | Find the newsletter sign-up. Type a few letters in Email. | Is the typed text read back? It is white on white on screen. What is the Subscribe button called? | `A11Y-NITA-014`, `005` |
| M30 | [Contact](https://nita.illinois.gov/contact) | Find the label “Individuals Needing Reasonable Accommodation” and read its text. | Can you tell how to request an accommodation? The text mentions “the form to the right”. | `A11Y-NITA-037`, `019` |

### I. Blog, images, and language (about 10 minutes)

| ID | Page | Steps | Listen for | Related |
| --- | --- | --- | --- | --- |
| M31 | [Blog](https://nita.illinois.gov/blog) | Rotor on Links. Scroll through the first 20. | Do you hear photo codes such as “22 RTA 1153” as link names? | `A11Y-NITA-035` |
| M32 | [CTA tag archive](https://nita.illinois.gov/blog/tags/cta) | Read the page with VO+A for 30 seconds. | VoiceOver should read the text normally; on screen it is white on white. Confirm it is read. | `A11Y-NITA-013` |
| M33 | Homepage | Tab to the language switcher at the bottom right (“English”). Open it, try the arrow keys, then choose Español with Tab and Return. | Is it announced as a combobox or a list? Do the arrows work? After choosing Español, does VoiceOver switch to a Spanish voice? | `A11Y-NITA-032` |

### J. My Transit Benefit — journeys J7 and J8 (about 15 minutes)

| ID | Page | Steps | Listen for | Related |
| --- | --- | --- | --- | --- |
| M34 | [Homepage](https://www.mytransitbenefit.com/) | Tab through the header menu. | Does each item take two stops (a button, then a link with the same name)? | `A11Y-MTB-002` |
| M35 | Homepage | Find the four features with icons (Registration, Support, Benefits, Flexibility). | What do the icons say before each title? Expected problem: “Apply”, “Doing Business”, and so on. | `A11Y-MTB-014` |
| M36 | [Employees](https://www.mytransitbenefit.com/employees) | Find Login, open it with VO+Space, and try the arrow keys, then Tab. Do not follow the links. | Is it announced as a menu? Do arrows work? Is “expanded” announced? | `A11Y-MTB-011` |
| M37 | [Employers](https://www.mytransitbenefit.com/employers) | In the savings calculator, Tab to each field. Type `25` and `120`, then Tab. | Are fields named? Is the savings estimate announced when it appears? Expected problem: no names, no announcement. | `A11Y-MTB-001`, `010` |
| M38 | Employers | Tab through the contact form. Do not submit. | Are required fields announced as required, or as “star”? | `A11Y-MTB-012` |

## Part 2 — iPhone, Safari

### N. Journey J6 — language and navigation on a phone (about 30 minutes)

| ID | Page | Steps | Listen for | Related |
| --- | --- | --- | --- | --- |
| P01 | [NITA homepage](https://nita.illinois.gov/) | Swipe to “Open menu” and double-tap. | Is “collapsed” then “expanded” announced? Where is focus after opening? | `A11Y-NITA-030` |
| P02 | Same | Swipe to “Region” in the menu and double-tap. Then try to find and double-tap “Back”. | How are the section items announced (for example “Icon region rv Region”)? **Can you reach and use Back by swiping?** | `A11Y-NITA-030` |
| P03 | Same | Swipe to “Close menu” and double-tap. | Where does VoiceOver go after closing? | `A11Y-NITA-030` |
| P04 | Same | Find the language switcher and change to Español. | Does it work with double-tap? Does the voice switch to Spanish? | `A11Y-NITA-032` |
| P05 | [Access Program](https://nita.illinois.gov/riders/access) | Find the label “How do I get Access?” and double-tap it. | Does the content open and can you swipe to it? **Same question as M14 on a phone.** | `A11Y-NITA-019` |
| P06 | Homepage | Find the slideshow and try to reach slides 2 to 4 by swiping or double-tapping the dots. | Can you reach them? | `A11Y-NITA-020` |
| P07 | [How to ride](https://nita.illinois.gov/riders/how-to-ride) | Double-tap “Starting Location”'s field. | Is it named? | `A11Y-NITA-001` |

### O. My Transit Benefit on a phone (about 15 minutes)

| ID | Page | Steps | Listen for | Related |
| --- | --- | --- | --- | --- |
| P08 | [My Transit Benefit homepage](https://www.mytransitbenefit.com/) | Open the menu, swipe through it, and continue past the last item. | Does VoiceOver move to content hidden under the menu? Can you close it? | `A11Y-MTB-009` |
| P09 | [Employees](https://www.mytransitbenefit.com/employees) | In the calculator, enter `150` and choose a salary range. | Are the fields named? Is the estimate announced? | `A11Y-MTB-001`, `010` |

### P. Free observations (about 10 minutes)

| ID | Page | Steps | Listen for | Related |
| --- | --- | --- | --- | --- |
| P10 | Any page | Note anything that surprised you, was hard to find, or worked better than expected on either device. | Anything. | — |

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
| M01 | | | |
| M02 | | | |
| M03 | | | |
| M04 | | | |
| M05 | | | |
| M06 | | | |
| M07 | | | |
| M08 | | | |
| M09 | | | |
| M10 | | | |
| M11 | | | |
| M12 | | | |
| M13 | | | |
| M14 | | | |
| M15 | | | |
| M16 | | | |
| M17 | | | |
| M18 | | | |
| M19 | | | |
| M20 | | | |
| M21 | | | |
| M22 | | | |
| M23 | | | |
| M24 | | | |
| M25 | | | |
| M26 | | | |
| M27 | | | |
| M28 | | | |
| M29 | | | |
| M30 | | | |
| M31 | | | |
| M32 | | | |
| M33 | | | |
| M34 | | | |
| M35 | | | |
| M36 | | | |
| M37 | | | |
| M38 | | | |
| P01 | | | |
| P02 | | | |
| P03 | | | |
| P04 | | | |
| P05 | | | |
| P06 | | | |
| P07 | | | |
| P08 | | | |
| P09 | | | |
| P10 | | | |
| V01 | | | |
| V02 | | | |
| V03 | | | |

## What happens with the results

Claude records the session as Step 3 part D:
- adds the evidence README;
- updates each related finding with the VoiceOver result, confirming it, adjusting its priority, or recording that it was not reproduced;
- sets the matrix statuses for criteria that need assistive technology confirmation (for example 1.3.1, 4.1.2, 4.1.3, and 3.1.1 for documents).

Two results matter most for priorities:
- **M14, M15, and P05:** whether screen reader users can open the tabs. This decides whether `A11Y-NITA-019` blocks keyboard-only users, screen reader users, or both.
- **M17:** how the Arabic language value affects the Spanish brochures (`A11Y-NITA-023`).
