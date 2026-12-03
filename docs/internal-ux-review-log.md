# UX audit — internal review log (not for client delivery)

Tracks who found each UX finding and how, for the team's own reference. This file is **not** part of the client deliverable — everything under `docs/audit/` is the deliverable tree (see `CLAUDE.md`); this file lives outside it on purpose. Findings in the delivered reports describe only the evidence and verification method, never who on the team found it.

| Finding ID | Found by | Notes |
| --- | --- | --- |
| UX-NITA-001 | Claude | Homepage hero carousel, automated pass |
| UX-NITA-002 | Claude | Homepage hero carousel, automated pass |
| UX-NITA-003 | Claude | Homepage nav translation, automated pass |
| UX-NITA-004 | Claude | Homepage body, automated pass |
| UX-NITA-005 | Claude | Nav audience weighting, automated pass |
| UX-NITA-006 | Claude | Homepage RTL, automated pass |
| UX-NITA-007 | Claude | Homepage mobile menu, automated pass |
| UX-NITA-008 | Claude | How to ride — Trip Planner, automated pass |
| UX-NITA-009 | Claude | How to ride — Neighborhood Maps dropdown, automated pass |
| UX-NITA-010 | Fernando | Tabbed section at tablet width — found manually, Claude reproduced after |
| UX-NITA-011 | Fernando | Logo tiny at intermediate widths — confirmed manually in real Chrome/Firefox; Claude's automated tool could not reproduce it |
| UX-NITA-012 | Fernando | Auto-translation via browser language (Tagalog) — found manually |
| UX-NITA-013 | Fernando | Button hover state missing — confirmed manually, resolving an earlier inconclusive automated check |
| UX-NITA-014 | Fernando | Footer phone icon size inconsistency — flagged manually; Claude measured and confirmed via DOM |
| UX-NITA-015 | Fernando | Footer duplicate-comma text artifact in Spanish — flagged manually; Claude reproduced and traced to source `<br>` split |
| UX-NITA-016 | Fernando | Footer form Email/Home Phone field misalignment — flagged manually at 768px in Polish/Tagalog in a real browser; Claude's first attempt (at 756/974px) failed to reproduce it, then confirmed and measured at the exact width Fernando reported |
| UX-NITA-017 | Fernando | Footer page-wide horizontal overflow at ~768-950px — spotted incidentally in Tagalog/Polish while browsing outside the current review batch (`/riders/free-and-reduced-fare-programs`); Claude confirmed it also happens in English and mapped the exact width range |
| UX-NITA-018 | Fernando | Intro banner hiding "Travel Assistance Digital Library" text on `/riders/free-and-reduced-fare-programs` — spotted incidentally in the same browsing session; Claude traced it to a fixed-height `overflow:hidden` container and confirmed the same component exists (non-clipping) on `/riders` |
| UX-NITA-019 | Claude, confirmed by Fernando | Fare comparison tables overflowing at mobile width on `/riders/paying-for-your-ride` — found during the lighter spot-check pass after Fernando noted the page looked similar to others; Fernando independently confirmed the table overflowing its box after being pointed to it. 2nd instance (Registration Site Alerts address table on `/riders/free-and-reduced-fare-programs`) found by Fernando on 2026-11-29 while retroactively re-checking the page, confirmed live by Claude |
| UX-NITA-020 | Fernando | Gap and column misalignment in the Metra tab section on `/riders/accessible-transit` — flagged manually with a screenshot after the page was already closed; Claude measured it precisely via the DOM at two widths (default and 1024px) |
| UX-NITA-021 | Claude, confirmed by Fernando | Projects table silently clipped at mobile width on `/communities/community-planning` (confirmed again on `/communities/access-to-transit-program`, then on `/transit-funding/improving-the-system`) — found during the lighter spot-check pass; Fernando independently confirmed seeing the same clipped-with-no-scroll table; a new, more severe variant of the already-known fare-table overflow (`UX-NITA-019`) |
| UX-NITA-022 | Fernando | Mega-menu sub-pages styled as plain description text — flagged manually from screenshots of the live menu; Claude extracted the full DOM link inventory (50 pages, 15 disguised) to quantify it |
| UX-NITA-023 | Fernando, confirmed by Claude | Ride Safe App hero heading clipped at mobile/tablet — flagged via a red marker on the Figma screenshot board (Public Safety); Claude reproduced live and mapped the exact affected range (360-900px) |
| UX-NITA-024 | Fernando, confirmed by Claude | Contact page missing introductory copy before the form — flagged from the Figma board; Claude confirmed live at desktop and 375px |
| UX-NITA-025 | Fernando, confirmed by Claude | "We're Here to Help" unexplained blank gap on Contact — flagged from the Figma board; Claude traced it to an empty subtitle paragraph plus table-based markup via the DOM |
| UX-NITA-026 | Fernando, confirmed by Claude | Meeting Materials Category/Year filter reload losing scroll position on mobile — flagged manually by testing the live filter; Claude reproduced and confirmed the desktop/mobile difference |
| UX-NITA-027 | Claude, confirmed by Fernando | CTA tag archive has no visible indication of which tag is being viewed — found while closing the sample page from the SEO representative list; Fernando independently flagged the same page as suspicious/possibly not real, unprompted, while doing his own parallel review |
| UX-NITA-028 | Fernando, confirmed by Claude | Blog article newsletter sidebar leaves a large empty color block on long articles — Fernando flagged it as "sounds odd, maybe unavoidable" during his parallel review; Claude measured it via the DOM and confirmed it as a real, scoped (desktop-only) defect |
| UX-NITA-029 | Claude | Ride Safe App's "Text" buttons use `tel:` instead of `sms:` — found while doing the full heuristic walkthrough of the page that was owed after it was first closed via a targeted Figma-flagged check only |
| UX-NITA-020 (2nd page) | Fernando, confirmed by Claude | Flagged the same gap/misalignment pattern on How to ride's "CTA Trains" tab while reviewing screenshots during the evidence-checking pass (2026-11-30); Claude confirmed live via DOM measurement and updated the finding's scope from Page to Component |
| UX-NITA-019 (evidence fix) | Fernando | During the evidence-checking pass (2026-11-30), Claude found the existing devtools-emulation screenshots didn't actually show the overflow (the capture tool renders the page at its expanded width rather than clipping to the nominal viewport). Fernando supplied real iPhone 16 Pro Max screenshots showing the table pressed against the screen edge and the page scrolled sideways with content cut off, which replaced the misleading screenshots as the finding's visual evidence |
| UX-NITA-021 (evidence fix + Spanish confirmation) | Fernando | Fernando flagged that `improving-the-system-capital-table-mobile-clipped.jpg` didn't make sense on its own (large unexplained blank gap, no page context); Claude recaptured it live to include the page's own intro text for context. Fernando also supplied a Spanish-language screenshot of the Community Planning table showing the same clipped-header/cut-mid-word pattern, added as a text-only tally mention (no new image kept, consistent with how the Tagalog confirmation was recorded) |
| UX-NITA-022 (evidence correction) | Fernando, corrected by Claude | Fernando noticed the "Upcoming public meetings on transit service" link subtitle looked visually different (a distinct blue) from a plain description in his own screenshots, contradicting the finding's claim of "no distinct color." Claude checked via DOM computed styles and confirmed Fernando was right: descriptions render at `rgb(239,249,254)`/400 weight, links at `rgb(109,207,246)`/500 weight, consistently. Corrected the Evidence, Impact, and Recommendation text to describe the real (but too-subtle-to-register) distinction instead of claiming no distinction exists |
| UX-MTB-001 | Fernando, confirmed by Claude | Employers page map embed never loads at mobile width, leaving paragraph text visible inside the empty widget — flagged when Fernando asked Claude to re-review screenshots taken earlier in the session; Claude confirmed via network request log that the iframe's request never fires at 375px, reproduced across reloads |
| UX-MTB-002 | Fernando, confirmed by Claude | Homepage hero caption unreadable (white-on-white) between ~862-1023px — Fernando tested multiple widths himself and pinned the range to 859px (fine) vs 919px/960px (broken); Claude traced the root cause via the DOM (a missing `md:` breakpoint on the caption's margin-top, out of sync with the photo container's responsive height) and confirmed the precise 862-1023px range. Fernando then found the same component breaks on `/employers` too, in a different range (531-767px, due to its longer caption); Claude confirmed live. Also confirmed (tallied) on `/employees` (75px overflow at 650px, flagged by Fernando). 3 of this site's 4 pages now confirmed affected |
| UX-MTB-003 | Claude | Employee Savings Calculator shows a lower tax rate (30.45%) for the $100,526-191,950 bracket than for the bracket below it (34.65% for $47,151-100,525) — found during a full heuristic pass, while testing the calculator's interactivity across several income brackets |
| UX-MTB-004 | Claude | "RTA/NITA" mixed branding on the Prepaid Mastercard product (heading, card artwork, and body copy all inconsistent, sometimes within the same sentence) — found during the same full heuristic pass of Behind the Benefits |
| UX-MTB-005 | Fernando, confirmed by Claude | Site has no language switcher at all (unlike nita.illinois.gov's 7 languages) — Fernando asked whether this would count as a finding; Claude confirmed via DOM inspection (no Weglot, no hreflang, no visible switcher) across all 4 pages |
| UX-MTB-006 | Claude, at the team's request | New employers and employees can reach registration only through buttons labeled “Login” — found on 2026-12-03 during a specific check of MTB navigation and calls to action, requested by the team during the close-out review because those two Coverage areas had no dedicated control. Priority set to Low by the team. Not yet cross-confirmed by Fernando. |

All 5 original MTB findings (`UX-MTB-001`–`005`) cross-confirmed by Fernando on 2026-11-30: he reviewed the 4 MTB pages independently and reported his own findings matched this set, both his and Claude's.

## Page verification status

Tracks, per page, whether Claude and/or Fernando have personally verified it — not just whether a finding exists. A page can be "closed" in the matrix because its findings are settled, without this table showing both reviewers, so check here before assuming a page had a two-person check.

| Page | Verified by Claude | Verified by Fernando | Notes |
| --- | --- | --- | --- |
| Homepage | Yes (automated pass, 2026-11-24) | Yes (confirmed retroactively, 2026-11-29 — these were the first findings of the audit) | — |
| Riders (`/riders`) | Yes | Yes (confirmed retroactively, 2026-11-29 — recalls finding several of these himself) | — |
| How to ride | Yes | Yes (confirmed retroactively, 2026-11-29) | — |
| Discounted Fare and Ride Free Programs | Yes | Yes (confirmed retroactively, 2026-11-29 — also caught a new issue Claude's original pass had missed, the Registration Site Alerts table at 360px, added to `UX-NITA-019`) | — |
| Access Program | Yes | Yes (confirmed retroactively, 2026-11-29) | — |
| Paying for your ride | Yes | Yes (confirmed retroactively, 2026-11-29 — confirms it's generic across several fare accordions, not just CTA/Pace, matching the finding's existing evidence) | — |
| Accessible transit | Yes | Yes (flagged the Metra tab gap, `UX-NITA-020`) | — |
| Communities | Yes | Yes (confirmed retroactively, 2026-11-29) | — |
| Community Planning | Yes | Yes (confirmed the clipped table) | — |
| Access to Transit | Yes | Yes (confirmed retroactively, 2026-11-29 — also reproduced `UX-NITA-021` in Tagalog) | — |
| 2027 Regional Transit Budget | Yes | Yes (confirmed retroactively, 2026-11-29 — "ya la revisamos y pasamos algunos comentarios") | Re-checked by Claude again 2026-11-29 after a Figma annotation turned out to point elsewhere (confirmed clean) |
| Ride Safe App (`/safety/app`) | Yes — full heuristic walkthrough completed 2026-11-29, found a 2nd defect (`UX-NITA-029`) beyond the originally flagged one | Yes — tested live himself at 391/369/360px in Chrome DevTools and Firefox responsive mode, pinning down the exact 391px cutoff | — |
| Maintaining and improving the system | Yes — full heuristic walkthrough 2026-11-29, found a 6th confirmed instance of `UX-NITA-010` | Yes (confirmed live, 2026-11-29) | — |
| Contact | Yes — full heuristic walkthrough 2026-11-29 (also noted form fields use `type="text"` for email/phone, a minor accessibility-adjacent note, not logged as a separate UX finding) | Yes (confirmed, 2026-11-29) | — |
| Meeting Materials | Yes — full heuristic walkthrough added 2026-11-29 | **Yes — described testing the live category/year filter himself, including figuring out the category→year default behavior** | Clear evidence of a live, hands-on check |
| Board of Directors | Yes (confirmed live, 2026-11-29 — desktop and 360px, no clipping, no overflow) | Yes — explicitly said "lo veo bien en los distintos tamaños" | — |
| Pension Committee and Board of Trustees | Yes — full heuristic walkthrough 2026-11-29 | Yes (confirmed, 2026-11-29 — "es una página simple") | — |
| How the system is working | Yes (2026-11-29) | Yes (2026-11-29) | Both independently found no issue |
| On Track blog listing (`/blog`) | Yes (2026-11-29) | Yes (2026-11-29) | — |
| Blog article (sample) | Yes (2026-11-29) | Yes (2026-11-29) | Found `UX-NITA-028` |
| CTA tag archive | Yes (2026-11-29) | Yes (2026-11-29) | Found `UX-NITA-027` |
| About NITA — overview | Yes (2026-11-29) | Yes (2026-11-29) | — |
| About NITA — Transparency and oversight | Yes (2026-11-29) | No — Fernando reported it fine, but Claude's DOM check found 172px of silently clipped text (`UX-NITA-018`, 10th page) | This defect leaves no visible sign anything is missing, so a visual-only check missing it is expected, not a quality gap in Fernando's review |
| Homepage (MTB) | Yes (2026-11-29) | Yes (confirmed, 2026-11-30) | — |
| I'm an Employer | Yes (2026-11-29) | Yes (confirmed, 2026-11-30) | — |
| I'm an Employee | Yes (2026-11-29) | Yes (confirmed, 2026-11-30) | — |
| Behind the Benefits | Yes (2026-11-29) | Yes (confirmed, 2026-11-30) | — |

All 11 originally-unconfirmed NITA pages were retroactively confirmed by Fernando on 2026-11-29, going through each one's finding list page by page; one of those passes (Discounted Fare and Ride Free Programs) also turned up a new confirmed instance of `UX-NITA-019` (the Registration Site Alerts address table) that Claude's original pass had missed. All 4 mytransitbenefit.com pages were retroactively confirmed by Fernando on 2026-11-30, closing the cross-confirmation gap noted for that site: he reviewed it independently and reported his own findings matched the 5 recorded (`UX-MTB-001`–`005`). The table above is now fully filled in for every page in scope across both sites.
