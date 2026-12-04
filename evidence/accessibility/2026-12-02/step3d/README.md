# Accessibility — Step 3 part D: VoiceOver session (2026-12-02)

The team ran the screen reader session with the [short VoiceOver session script](../../../../docs/audit/01-accessibility-ada/voiceover-session-script-short.md), on macOS Safari and Safari on an iPhone. The script keeps only the steps whose result could change a finding's conclusion or priority. Step IDs match the [full script](../../../../docs/audit/01-accessibility-ada/voiceover-session-script.md).

## Files

| File | Content |
| --- | --- |
| [`voiceover-results.md`](voiceover-results.md) | Session header (devices and versions) and one row per step: result, what VoiceOver said, notes |
| [`m14-voiceover-hint.png`](m14-voiceover-hint.png) | VoiceOver caption panel on the tab label “How to renew Ride Free Permits” (M14) |
| [`m22-voiceover-hint.png`](m22-voiceover-hint.png) | VoiceOver caption panel on a trip planner field (M22) |
| [`m34-voiceover-menu-item.png`](m34-voiceover-menu-item.png) | VoiceOver caption panel on the My Transit Benefit header item “Behind the Benefits” (M34) |

## Setup

- **Mac:** Mac mini (M1, 2020), macOS 27.2.1, Safari 27.2, with “Press Tab to highlight each item on a webpage” on, in a private window. The default English voice; Spanish and Arabic voices were installed for M17.
- **iPhone:** iPhone 15 Pro, iOS 27.2.1, Safari in a private tab.
- **Ground rules:** no form was submitted and no portal was signed in to. No screen recording was made; the caption panel screenshots above record three announcements.

## Results

| ID | Component | Result | Summary | Finding |
| --- | --- | --- | --- | --- |
| M13 | Tabs, Discounted Fare and Ride Free Programs (Tab only) | Problem | Tab skips the three tab labels and goes to the next link | `A11Y-NITA-019` |
| M14 | Same, VoiceOver cursor | Problem | The label is announced as plain selectable text; VO+Space opens the tab and the content can be read | `A11Y-NITA-019` |
| M15 | Tabs, Access Program | Problem | Same as M14 | `A11Y-NITA-019` |
| M17 | Spanish Ride Free brochure (PDF) | Problem | The voice followed VoiceOver's automatic language detection, not the declared Arabic; page 1 read only a first sentence | `A11Y-NITA-023` |
| M39 | English Title VI complaint form (PDF) | Blocked (Safari) | Nothing read; only “Page 1” and “Page 2”. In Chrome, its own text recognition gave large, disorganized blocks and no form field | `A11Y-NITA-038` |
| M08 | Homepage carousel | Blocked | Slides 2 to 4 not reached or read; indicators not announced | `A11Y-NITA-020` |
| M20 | Video lightbox, Accessible transit | Blocked | Focus stayed on the page behind; no dialog announced; the video could not be started or closed | `A11Y-NITA-031` |
| M22 | Trip planner, How to ride | Problem | Fields announced only as a text field, with no name; button “Submit” | `A11Y-NITA-001` |
| M34 | My Transit Benefit header menu | Problem | One Tab stop per item, announced as “collapsed, button”; Return does nothing; VoiceOver's own commands open the page | `A11Y-MTB-002` |
| M37 | Employers savings calculator | Problem | Fields announced as “text field” (the second with “$”); estimate not announced | `A11Y-MTB-001`, `010` |
| M38 | Employers contact form | Problem | Required fields announced with “star”, not as required | `A11Y-MTB-012` |
| P02 | NITA mobile menu (iPhone) | Problem | “Icon region rv Region”; Back not reachable by swiping, only by touch; swipes move to the page under the menu | `A11Y-NITA-030` |
| P05 | Tabs, Access Program (iPhone) | Problem | Label announced as text; a double-tap opens it and the content can be read | `A11Y-NITA-019` |
| P09 | Employees savings calculator (iPhone) | Problem | Fields read as a separate title, then “text field”; after a salary range is chosen, VoiceOver moves to the top of the page; estimate not announced | `A11Y-MTB-001`, `010` |
| V01–V03 | Rider videos with sound | Not done | The viewing was suspended by the team; WCAG 1.2.3 and 1.2.5 stay not assessed | `A11Y-NITA-036` |

## Effect on the findings

- **Priority changed:** `A11Y-NITA-031` (video lightbox) was raised from Medium to High: with VoiceOver, the video could not be started or closed. The roadmap timing moved from Short-term to Immediate.
- **Priority reviewed and kept:**
  - `A11Y-NITA-019` stays Critical: keyboard-only users cannot open the tabs; screen reader users can, but are not told the labels are controls.
  - `A11Y-NITA-023` stays High: VoiceOver on macOS did not apply the declared Arabic, but most of page 1 of the brochure could not be read, a result of the missing tags.
  - `A11Y-MTB-002` stays Medium: in Safari the header menu cannot open its pages from the keyboard, but the same pages are linked from the homepage and the footer. WCAG 2.1.1 was added to its related criteria, and the My Transit Benefit criteria count changed to findings under 13, no issue under 30.
- **Added to a finding:** the iPhone focus jump after the salary range is chosen (P09) was recorded in `A11Y-MTB-010`. The page's script does not move focus (checked in the live page source on 2026-12-04), so the cause was not confirmed.
- **Confirmed without change:** `A11Y-NITA-001`, `020`, `030`, `038`; `A11Y-MTB-001`, `010`, `012`.

## Limits

One screen reader on one date does not represent every user; JAWS, NVDA, and TalkBack were not tested. The session covered a selection of steps. Landmarks, headings, the desktop menus, tables, the other forms, the language switcher, the My Transit Benefit mobile menu and Login drop-down, and the set-up guide were not checked with a screen reader.
