# UX Review Matrix — NITA websites

Control checklist for the UX workstream, following the general [review controls and coverage method](../authoring-guide.md#3-review-controls-and-coverage) and the status definitions in the authoring guide. This matrix is the single place for coverage detail; site reports ([nita-illinois-gov.md](nita-illinois-gov.md), [mytransitbenefit-com.md](mytransitbenefit-com.md)) carry the summary, findings, positive observations, and limitations, and link here rather than repeating it.

Each row states the control, the scope/method applied so far, the current status, and linked finding IDs. A row can be revisited and its status updated as coverage grows; do not mark a row `Verified — no issue observed` until it has actually been checked within a stated scope.

## nita.illinois.gov

### Homepage (`https://nita.illinois.gov/`)

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Visual hierarchy and content presentation | Hero carousel renders correctly in every supported language | Desktop + iPad Pro 13 (1032×1376); English, Spanish, Polish, Arabic, Urdu checked 2026-11-24 | **Finding recorded** | Text overlap (ES/PL) and untranslated slide 1 (all languages tested) | `UX-NITA-001`, `UX-NITA-002` |
| 2 | Visual hierarchy and content presentation | Hero carousel renders correctly in remaining supported languages (Chinese, Tagalog, Gujarati) | Not yet checked | **Not assessed** | Same component/mechanism as row 1; pattern plausible but unconfirmed | — |
| 2b | Content readability and accessibility | Right-to-left languages (Arabic, Urdu) render with mirrored layout | Desktop, 2026-11-24; `dir`/`lang` confirmed via console | **Finding recorded** | `dir` empty for both; layout stays left-to-right | `UX-NITA-006` |
| 3 | Consistency across pages and interface elements | Content/navigation translation quality (machine translation spot-check) | Polish nav spot-checked 2026-11-24 | **Finding recorded** (partial coverage) | "Riders" → "Kolarze" (cyclists) | `UX-NITA-003` |
| 4 | User journeys and clarity of key actions | Carousel interaction controls: manual advance, pause/stop if autoplaying | Desktop, 2026-11-24: waited 8s (no autoplay change), clicked indicator dot (advanced correctly) | **Verified — no issue observed** | No autoplay; manual advance works via dots | — |
| 5 | Navigation structure and information architecture | Homepage surfaces primary tasks/audiences without opening the main menu | Desktop, 2026-11-24; compared with `/riders` tabbed section | **Finding recorded** | Only a generic "Quick Links" dropdown below the hero; reusable pattern exists on `/riders` | `UX-NITA-004` |
| 6 | Navigation structure and information architecture | Primary navigation reflects user tasks/audiences, not only internal structure | Desktop, 2026-11-24 | **Finding recorded** | 7 department-level categories, equal weight | `UX-NITA-005` |
| 7 | Mobile responsiveness and usability | Homepage usable at common phone width (375px) | 375×812 (Chrome DevTools mobile emulation), 2026-11-24: hero and body content checked | **Finding recorded** (partial — menu checked; full-page scroll not re-verified beyond hero) | Mobile menu panel leaves a gap exposing page content underneath | `UX-NITA-007` |
| 8 | Consistency across pages and interface elements | Hover/focus visual feedback on nav items and buttons | Desktop, 2026-11-24: nav link hover confirmed; button hover confirmed absent by reviewer in a real browser (resolving this audit's earlier tool-based inconclusive check) | **Verified — no issue observed** (nav links); **Finding recorded** (buttons) | Nav item changes color on hover; buttons show no hover state | `UX-NITA-013` |
| 9 | Calls to action and user engagement opportunities | Footer contact form: labels, validation, clarity | Desktop, 2026-11-24: field labels/layout reviewed; not submitted. Revisited 2026-11-26 at 768px (Polish, Tagalog) | **Finding recorded** (field alignment); **Needs manual validation** (submission behavior, not testable without sending a real message) | Email/Home Phone fields misalign when one label wraps to more lines than the other | `UX-NITA-016` |
| 9b | Consistency across pages and interface elements | Footer contact icons (phone entries) render at a consistent size | Desktop, 2026-11-24 (English) and 2026-11-26 (Polish), 974px and 768px | **Finding recorded** | Icon shrinks as its adjacent text wraps to more lines; more visible in Polish (longer translated labels) | `UX-NITA-014` |
| 9c | Content readability and accessibility | Footer "nearest customer service location" sentence translates cleanly | Spanish and Polish, 2026-11-26 | **Finding recorded** (Spanish); **Verified — no issue observed** (Polish) | Spanish renders a stray duplicate comma from a mid-sentence `<br>` split; not present in Polish | `UX-NITA-015` |
| 9d | Consistency across pages and interface elements | Footer navigation list repeats the same translation defects as the primary nav | Polish, 2026-11-26 | **Verified — no issue observed** (confirms existing finding, no new defect) | Footer nav also shows "Kolarze" for "Riders" — same root cause, not a new issue | `UX-NITA-003` |
| 9e | Mobile responsiveness and usability | Footer's three-column layout fits the viewport at tablet widths | 700-1024px range tested, 2026-11-26, English/Tagalog/Polish (first noticed on `/riders/free-and-reduced-fare-programs`, outside the current page batch, since the footer is a shared site-wide component) | **Finding recorded** | Page-wide horizontal overflow from ~768px to ~950px, in every language tested, not just translated ones | `UX-NITA-017` |
| 10 | Content readability and accessibility | Homepage copy readability (non-WCAG aspects: tone, scannability, jargon) | Not yet checked | **Not assessed** | — | — |
| 11 | Consistency across pages and interface elements | Homepage interface patterns (buttons, color use, spacing) match inner pages | Desktop, 2026-11-24: compared with `/riders`, `/riders/paying-for-your-ride` | **Verified — no issue observed** | Header, typography, color palette, and button styling consistent across the three pages checked | — |
| 12 | Navigation structure and information architecture | Mega-menu dropdown panels (Region, Communities, Riders, Public Safety, Funding, News, About NITA) give a visible affordance distinguishing clickable sub-page links from plain description text | Desktop, 2026-11-29; all 7 panels checked via a full DOM link extraction (not limited to manually opening a few), cross-checked against the SEO crawl baseline | **Finding recorded** (4 of 7 panels affected: Region, Communities, Riders, About NITA; Public Safety, Funding, News verified not to show the pattern) | 15 of the menu's 50 real destination pages (30%) are disguised sub-links; full inventory in [`mega-menu-link-inventory.md`](../../../evidence/ux/nita-illinois-gov/2026-11-29/mega-menu-link-inventory.md) | `UX-NITA-022` |

### Riders overview (`https://nita.illinois.gov/riders`)

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | User journeys and clarity of key actions | Page surfaces primary rider tasks with clear CTAs | Desktop, 2026-11-24 | **Verified — no issue observed** | Tabbed "How to ride transit" section (Plan your trip / Pay for your ride / Free and discounted fare programs), each with a clear CTA | — |
| 2 | Mobile responsiveness and usability | Tabbed section adapts to phone width | 375×812, 2026-11-24 (layout/overlap check); revisited 2026-11-26 (tab-switching interaction) | **Finding recorded** | Tabs stack as a vertical list without overlap, but switching tabs has the same scroll problem as tablet width, and it is worse on mobile (headers scroll out after a single scroll gesture) | `UX-NITA-010` |
| 3 | Visual hierarchy and content presentation | Component handles translated (longer) text without overlap | Spanish, desktop, 2026-11-24 | **Verified — no issue observed** | Tab labels wrap to two lines cleanly; contrasts with the homepage carousel (`UX-NITA-001`) | — |
| 4 | Consistency across pages and interface elements | Cross-links to related programs (e.g., My Transit Benefit) | Desktop, 2026-11-24 | **Verified — no issue observed** | Closing "Transit Benefit for Commuters" section links out appropriately | — |
| 5 | Mobile responsiveness and usability | Tabbed section usable at tablet width (768-978px) | 768, 850, 926, 978px, 2026-11-24; reviewer-reported, reproduced | **Finding recorded** | Tab headers scroll out of view; must scroll up to switch tabs | `UX-NITA-010` |
| 6 | Consistency across pages and interface elements | Header logo renders at consistent size across viewport widths | Reviewer-tested in real Chrome and Firefox windows (not devtools), hard-refreshed, at ~830/1066/1286px; not reproduced in this audit's automated browser at matching widths | **Finding recorded** (reviewer-confirmed; tool discrepancy noted) | Logo renders tiny while desktop nav is already shown | `UX-NITA-011` |
| 7 | Content readability and accessibility | Automatic language detection/switching behavior | Reviewer-reported, 2026-11-24 | **Finding recorded** | Page auto-translated to Tagalog without visitor selection | `UX-NITA-012` |

### How to ride (`https://nita.illinois.gov/riders/how-to-ride`)

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | User journeys and clarity of key actions | Trip Planner tool completes its task without unexpected behavior | Desktop, 2026-11-24: filled and submitted with test addresses | **Finding recorded** | Silently navigates to Google Maps in the same tab, no warning | `UX-NITA-008` |
| 2 | Navigation structure and information architecture | Map/resource selector dropdowns are easy to scan | Desktop, 2026-11-24 (Neighborhood Maps); 2026-11-26 (Bus Connection Maps also checked) | **Finding recorded** | Both "Neighborhood Maps" and "Bus Connection Maps" dropdowns (20+ items each) have no discernible order | `UX-NITA-009` |
| 3 | Mobile responsiveness and usability | Trip Planner and tabbed sections adapt to phone width | 375×812, 2026-11-24 | **Verified — no issue observed** | Fields and tabs stack cleanly, full-width, readable | — |
| 4 | Consistency across pages and interface elements | Tabbed "How to ride" (CTA Buses/Trains, Metra, Pace) component matches the pattern seen on `/riders` | Desktop, 2026-11-24; tablet (768px) revisited 2026-11-26 | **Finding recorded** | Same tab pattern reused consistently in layout, but also shares `/riders`' tablet/mobile tab-scroll defect | `UX-NITA-010` |
| 5 | Visual hierarchy and content presentation | "CTA Trains" (and other transit-mode) tab sections are internally consistent (no gap/misalignment between the photo row and text row below it) | Desktop, 1440px, 2026-11-30; flagged by the reviewer | **Finding recorded** | Confirms `UX-NITA-020` on a 2nd page: 188px empty gap, 64px column misalignment — same shared component defect first found on Accessible transit | `UX-NITA-020` |

### Discounted Fare and Ride Free Programs (`https://nita.illinois.gov/riders/free-and-reduced-fare-programs`)

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Visual hierarchy and content presentation | Intro banner (text + photo) renders all its content | Desktop, 1116×844, 2026-11-26; English, Spanish | **Finding recorded** | Fixed-height, overflow-hidden container silently hides text longer than the photo; 44px hidden in English, 296px (entire final paragraph) hidden in Spanish | `UX-NITA-018` |
| 2 | User journeys and clarity of key actions | Registration Site Alerts, holiday closures, CTA/Metra/Pace eligibility accordions expand correctly | Desktop, 2026-11-26 | **Verified — no issue observed** | All tested accordions expand/collapse correctly with accurate content | — |
| 3 | User journeys and clarity of key actions | "How to apply/renew/replace a Ride Free Permit" tabbed section | Desktop and 768px, 2026-11-26 | **Finding recorded** | Shares the same tablet tab-header-scroll defect as `/riders` and `/riders/how-to-ride` | `UX-NITA-010` |
| 4 | Mobile responsiveness and usability | Page adapts to phone width (375px), including the intro banner | 375×812, 2026-11-26 | **Verified — no issue observed** | Intro banner stacks without clipping at mobile width; rest of page stacks cleanly (this pass predates row 5's narrower 360px check) | — |
| 5 | Mobile responsiveness and usability | Registration Site Alerts' address table fits the viewport at mobile width | 360×740, 2026-11-29; flagged by Fernando while re-checking this page | **Finding recorded** | Table measures 368px against a 360px viewport, forcing the page to 408px wide; "Northeast (Levy) Senior Center" column pushed off-screen with no scroll cue | `UX-NITA-019` |
| 5 | Mobile responsiveness and usability | Page layout fits tablet widths (~768-950px) without horizontal overflow | 768px, 2026-11-26 | **Finding recorded** | Shares the site-wide footer overflow defect | `UX-NITA-017` |

### Access Program (`https://nita.illinois.gov/riders/access`)

Reviewed with a lighter, spot-check protocol rather than a full repeat walkthrough: this page reuses the same ~5-6 shared components already audited on prior pages (intro banner, diagonal CTA block, tabbed section, FAQ accordion, related-posts list, footer). For a page built entirely from already-audited components, the efficient check is (a) whether each known risky component's defect triggers on this page's specific content, and (b) a scan for any content or component not already covered — not a from-scratch heuristic/mobile/tablet/language pass.

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Visual hierarchy and content presentation | Intro banner renders all its content | Desktop, 2026-11-26; English, Spanish | **Finding recorded** | Confirms `UX-NITA-018` on a 4th page: 100px hidden in English, 260px in Spanish | `UX-NITA-018` |
| 2 | Consistency across pages and interface elements | Page composed entirely of already-audited shared components (no unique content/component found) | Desktop, 2026-11-26, full scroll | **Verified — no issue observed** | Intro banner, diagonal "Apply Now" CTA, "Who is eligible / How do I get Access" tabs, FAQ accordion, related-posts list, footer — all already-known patterns |

### Paying for your ride (`https://nita.illinois.gov/riders/paying-for-your-ride`)

Opened with the lighter spot-check protocol (page looked similar to others at a glance), but its fare comparison tables are a content type not seen on prior pages, so that part got a full check.

| # | Proposal area | Control / method | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Visual hierarchy and content presentation | Intro banner renders all its content | Desktop, 2026-11-26; English, Spanish | **Verified — no issue observed** | This page's intro text is short enough to fit within the banner's fixed height in both languages tested | — |
| 2 | Mobile responsiveness and usability | Fare comparison tables (CTA/Pace, Metra, others) fit the viewport at mobile width | 375×812, 2026-11-26; confirmed again at 360×740, 2026-11-29 | **Finding recorded** | Tables overflow the viewport with no horizontal-scroll wrapper; the rightmost column (e.g. "Cash Reduced") ends up almost entirely off-screen with no scroll cue; at 360px the layout viewport itself grows to fit the table | `UX-NITA-019` |
| 3 | Consistency across pages and interface elements | Accordions (fare tables, by transit provider) expand/collapse correctly | Desktop, 2026-11-26 | **Verified — no issue observed** | CTA and Pace, Metra accordions tested, both expand correctly with accurate content | — |

### Accessible transit (`https://nita.illinois.gov/riders/accessible-transit`)

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Visual hierarchy and content presentation | Intro banner renders all its content, including its in-page jump links | Desktop, 2026-11-26, English | **Finding recorded** | Confirms `UX-NITA-018` on a 5th page; this time clips part of an in-page jump-link list, not just body copy | `UX-NITA-018` |
| 2 | User journeys and clarity of key actions | Embedded accessibility-features video plays and has captions | Desktop, 2026-11-26 | **Verified — no issue observed** | YouTube embed opens in a modal, plays correctly, captions available (CC button) |  — |
| 3 | Consistency across pages and interface elements | Remaining content (tabs, accordions, related posts) matches already-audited patterns | Desktop, 2026-11-26, full scroll | **Verified — no issue observed** | No new component or defect found |  — |
| 4 | Visual hierarchy and content presentation | Transit-mode tab sections (photo + text, two-column layout) are internally consistent | Desktop default width and 1024px, 2026-11-26 | **Finding recorded** | Flagged after this page was already closed; 284px empty gap on one column, 48px column misalignment between the two text rows, measured at both widths | `UX-NITA-020` |

### Communities (`https://nita.illinois.gov/communities`)

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Visual hierarchy and content presentation | Intro banner renders all its content | Desktop, 2026-11-26, English, Spanish | **Finding recorded** | Confirms `UX-NITA-018` on a 6th page: fits in English, 56px hidden in Spanish | `UX-NITA-018` |
| 2 | Mobile responsiveness and usability | "Local Planning" tabbed section (Community Planning / Access to Transit) usable at tablet width | 768px, 2026-11-26 | **Finding recorded** | Shares the tablet tab-header-scroll defect | `UX-NITA-010` |
| 3 | Consistency across pages and interface elements | Remaining content matches already-audited patterns | Desktop, 2026-11-26, full scroll | **Verified — no issue observed** | Diagonal CTA block, tools/resources block, footer — all already-known patterns |  — |

### Community Planning (`https://nita.illinois.gov/communities/community-planning`)

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Visual hierarchy and content presentation | Intro banner renders all its content | Desktop, 2026-11-26, English, Spanish | **Verified — no issue observed** | Fits within the fixed-height banner in both languages tested | — |
| 2 | Mobile responsiveness and usability | "2026 Community Planning Program of Projects" table fits the viewport at mobile width | 375×812, 2026-11-26; confirmed again at 360×740, 2026-11-29 | **Finding recorded** | Table is clipped by an ancestor `overflow-hidden`, not just page overflow — "Project Description" column (header and every row) cut mid-word with no way to reveal it | `UX-NITA-021` |

### Access to Transit (`https://nita.illinois.gov/communities/access-to-transit-program`)

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Visual hierarchy and content presentation | Intro banner renders all its content | Desktop, 2026-11-26, English | **Finding recorded** | Confirms `UX-NITA-018` on a 7th page: 100px hidden in English | `UX-NITA-018` |
| 2 | Mobile responsiveness and usability | "2026 NITA Access to Transit Program of Projects" table fits the viewport at mobile width | 375×812, 2026-11-26; confirmed again at 360×740, 2026-11-29 | **Finding recorded** | Confirms `UX-NITA-021` on a 2nd table/page: "Applicant" and "County" columns pushed entirely off-screen, unreachable | `UX-NITA-021` |

### 2027 Regional Transit Budget (`https://nita.illinois.gov/transit-funding/2027-regional-transit-budget`)

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Visual hierarchy and content presentation | Intro banner renders all its content | Desktop, 2026-11-26, English | **Finding recorded** | Confirms `UX-NITA-018` on an 8th page: 12px hidden in English (minor) | `UX-NITA-018` |
| 2 | Mobile responsiveness and usability | Budget tables fit the viewport at mobile width | 375×812, 2026-11-26 | **Verified — no issue observed** | Both tables on this page (327px) fit within the 375px viewport; narrower content than the project-listing tables | — |
| 3 | Calls to action and user engagement opportunities | "Submit a comment" public-comment form: field alignment across languages | Desktop, 430px, 700px, 2026-11-26; English, Spanish | **Verified — no issue observed** | Unlike the footer form (`UX-NITA-016`), this form's fields stack to a single column at narrower widths rather than pairing side by side, so the two-label misalignment pattern does not apply here |  — |

### Ride Safe App (`https://nita.illinois.gov/safety/app`)

Added to scope 2026-11-29, outside the original 17-page sample: surfaced by the reviewer's consolidated Figma screenshot review, which flagged this page specifically. Given a full heuristic walkthrough (not only the flagged defect) on 2026-11-29.

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Mobile responsiveness and usability | Hero heading renders fully within the viewport at mobile and tablet widths | 360×740, 375×812, 768×1024, 1024×768, 2026-11-29; precise 391px cutoff confirmed by Fernando testing fixed-width 391/369/360px live | **Finding recorded** | Fixed 72px (`text-7xl`) heading with no responsive breakpoints; cuts off below 391px, and separately at 768px (narrower column next to the phone image); fits again at 1024px | `UX-NITA-023` |
| 2 | User journeys and clarity of key actions | "Text 312.313.9015" buttons actually open a text-message composer | Desktop, 2026-11-29, full scroll + DOM check of every link | **Finding recorded** | Both buttons use `tel:` (phone call), not `sms:` (text message) — contradicts the page's own FAQ ("report... without making a call") | `UX-NITA-029` |
| 3 | Consistency across pages and interface elements | Remaining content (How it works, What you can report, FAQ, diagonal CTA) renders correctly and matches known patterns | Desktop, 2026-11-29, full scroll | **Verified — no issue observed** | FAQ is static text (not a collapsible accordion, so not exposed to the `UX-NITA-010` tab-scroll pattern); all external links (CTA/Metra/Pace, Google Play, App Store) resolve correctly | — |

### Maintaining and improving the system (`https://nita.illinois.gov/transit-funding/improving-the-system`)

Added to scope 2026-11-29, outside the original 17-page sample: surfaced by the reviewer's consolidated Figma screenshot review, which flagged the Funding section.

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Mobile responsiveness and usability | Capital-investment-by-year tables (NITA, CTA, Metra, Pace, System) fit the viewport at mobile width | 360×740, 2026-11-29 | **Finding recorded** | Confirms `UX-NITA-021` on a 3rd page: table clipped by the same `overflow-hidden` page-shell ancestor, unscrollable, only ~2 of 6 columns partially visible | `UX-NITA-021` |
| 2 | Mobile responsiveness and usability | Hero/heading text fits the viewport at mobile width | 360×740, 2026-11-29 | **Verified — no issue observed** | `h1` ("Maintaining and improving the system") uses a 36px responsive size; no overflow | — |
| 3 | User journeys and clarity of key actions | "Where does capital funding come from? / How is capital funding spent?" tabbed section gives visible feedback when switching on mobile/tablet | 375×812, 768×1024, 2026-11-29 (full heuristic pass) | **Finding recorded** | Confirms `UX-NITA-010` on a 6th instance: same shared tab component, side-by-side at 768px / stacked at 375px | `UX-NITA-010` |
| 4 | Consistency across pages and interface elements | Remaining content (capital-funding sections, CTAs, related articles, footer) matches known patterns | Desktop, 2026-11-29, full scroll | **Verified — no issue observed** (footer tablet overflow is the already-known site-wide `UX-NITA-017`) | No new component or defect found | `UX-NITA-017` |

### Contact (`https://nita.illinois.gov/contact`)

Added to scope 2026-11-29, outside the original 17-page sample: surfaced by the reviewer's consolidated Figma screenshot review, which flagged this page specifically.

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Calls to action and user engagement opportunities | Contact form is introduced with clear, inviting copy before the fields | Desktop, 375×812, 2026-11-29 | **Finding recorded** | Heading goes directly into the form with no introductory sentence | `UX-NITA-024` |
| 2 | Visual hierarchy and content presentation | "We're Here to Help" section renders without unexplained blank space | Desktop, 375×812, 2026-11-29 | **Finding recorded** | Empty subtitle paragraph plus table-based markup produce a 280-330px blank gap before the office/phone listing | `UX-NITA-025` |
| 3 | Mobile responsiveness and usability | Tabbed section (Individuals Needing Reasonable Accommodation / Whistleblower Hotline / OEIG / Title VI / Data Feedback) gives visible feedback when switching tabs on mobile | 375×812, 2026-11-29 | **Finding recorded** | Confirms `UX-NITA-010` on a 5th instance: clicking a tab changes its active state but the shared content panel below all headers shows no visible change in the current viewport | `UX-NITA-010` |
| 4 | Content readability and accessibility | Form field types and labels are reasonable | Desktop, 2026-11-29 (full heuristic pass) | **Not flagged as a UX finding** | Email/phone fields use `type="text"` rather than `type="email"`/`type="tel"` (no mobile keyboard optimization); site-wide pattern, better owned by the accessibility section if in scope there | — |
| 5 | Mobile responsiveness and usability | Page fits mobile width; footer tablet overflow | 360×740, 768×1024, 2026-11-29 | **Verified — no issue observed** (360px); shares site-wide `UX-NITA-017` at 768px | Clean at 360px | `UX-NITA-017` |

### Meeting Materials (`https://nita.illinois.gov/about-nita/boards-and-committees/meeting-materials`)

Added to scope 2026-11-29, outside the original 17-page sample: surfaced by the reviewer's consolidated Figma screenshot review, which flagged this page specifically for a closer look at its Category/Year filters.

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | User journeys and clarity of key actions | Selecting a Category/Year filter gives clear feedback and keeps both filters reachable | Desktop, 375×812, 2026-11-29 | **Finding recorded** | Each filter selection reloads the page and scrolls to top; at mobile width this hides both filters off-screen, so the still-unset Year filter goes unnoticed | `UX-NITA-026` |
| 2 | Visual hierarchy and content presentation | Intro banner renders all its content | Desktop, 2026-11-29 (full heuristic pass) | **Verified — no issue observed** | 0px hidden | — |
| 3 | Consistency across pages and interface elements | Upcoming Meetings / Meeting Archives cards and pagination render correctly | Desktop, 2026-11-29, full scroll | **Verified — no issue observed** | Consistent card grid, Agenda/Watch/Slides links present where applicable, plain "Next Page" pagination link | — |
| 4 | Mobile responsiveness and usability | Page fits mobile width; footer tablet overflow | 768×1024, 2026-11-29 | **Verified — no issue observed** (page content); shares site-wide `UX-NITA-017` at 768px (footer) | — | `UX-NITA-017` |

### Board of Directors (`https://nita.illinois.gov/about-nita/boards-and-committees/board-of-directors`)

Added to scope 2026-11-29, outside the original 17-page sample: surfaced by the reviewer's consolidated Figma screenshot review.

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Consistency across pages and interface elements | Member grid and page layout hold up across desktop, tablet, and mobile | Desktop, tablet, mobile, 2026-11-29 (reviewer's own pass; independently reproduced by Claude at desktop and 360px on 2026-11-29) | **Verified — no issue observed** | Simple page (intro text + 20-member photo grid); no clipping, no overflow at either size tested | — |

### Pension Committee and Board of Trustees (`https://nita.illinois.gov/about-nita/boards-and-committees/pension-committee`)

Added to scope 2026-11-29, outside the original 17-page sample: surfaced by the reviewer's consolidated Figma screenshot review, which flagged this page as an instance of the known intro-banner clipping pattern across English, Polish, and Spanish.

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Visual hierarchy and content presentation | Intro banner renders all its content | Desktop, 2026-11-29, English | **Finding recorded** | Confirms `UX-NITA-018` on a 9th page: 296px hidden in English alone — the entire closing sentence, including its Meeting Materials cross-link | `UX-NITA-018` |
| 2 | Consistency across pages and interface elements | Remaining content (Pension Plan Administrative Committee, Pension Board of Trustees sections, member lists) matches known patterns | Desktop, 2026-11-29, full scroll | **Verified — no issue observed** | Plain text/list sections, no tables or tabs on this page | — |
| 3 | Mobile responsiveness and usability | Page fits mobile width | 360×740, 2026-11-29 | **Verified — no issue observed** | No overflow | — |

### How the system is working (`https://nita.illinois.gov/region/how-system-working`)

Closed 2026-11-29, resuming the structured one-page-at-a-time review per `ux-audit-plan.md`.

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Visual hierarchy and content presentation | Intro banner renders all its content | Desktop, 2026-11-29 | **Verified — no issue observed** | 0px hidden; this page's intro text is short enough to fit | — |
| 2 | Mobile responsiveness and usability | Page layout fits tablet/mobile widths without horizontal overflow | 768×1024 and 360×740, 2026-11-29 | **Finding recorded** (tablet only) | Shares the site-wide footer overflow defect at 768px; clean at 360px | `UX-NITA-017` |
| 3 | Consistency across pages and interface elements | Remaining content (quick links, report-link sections, survey list) matches already-audited patterns | Desktop, 2026-11-29, full scroll | **Verified — no issue observed** | Plain text/link sections, no tables or tabs on this page; references to "the RTA" are correctly framed as historical, not a branding bug | — |

### On Track blog listing (`https://nita.illinois.gov/blog`)

Closed 2026-11-29, continuing the structured one-page-at-a-time review.

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | User journeys and clarity of key actions | Year filter gives clear feedback | Desktop, 2026-11-29 | **Verified — no issue observed** | Also reloads the page (like Meeting Materials), but with only one filter, results are visible immediately after — no hidden second control | — |
| 2 | Mobile responsiveness and usability | Page fits mobile/tablet widths | 360×740 and 768×1024, 2026-11-29 | **Finding recorded** (tablet only) | Shares the site-wide footer overflow defect at 768px; clean at 360px | `UX-NITA-017` |
| 3 | User journeys and clarity of key actions | Pagination ("Next Page") works as expected | Desktop, 2026-11-29 | **Verified — no issue observed** | Plain link to `/blog/p2`, no issues | — |

### Blog article — sample (`https://nita.illinois.gov/blog/2026/10/01/...income-based-reduced-fare-transit-regionwide`)

Closed 2026-11-29. Representative article template, also reviewed earlier via the Figma pass (News section) and confirmed by Fernando at multiple sizes; re-checked here for the structured record.

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Mobile responsiveness and usability | Article template fits mobile/tablet widths | 360×740 and 768×1024, 2026-11-29 | **Finding recorded** (tablet only) | Clean at 360px (no overflow at all, not even recaptcha); shares the footer overflow at 768px | `UX-NITA-017` |
| 2 | Visual hierarchy and content presentation | Newsletter sidebar renders proportionally next to the article body on long articles | Desktop, 2026-11-29; flagged by Fernando as uncertain, confirmed by Claude via DOM measurement | **Finding recorded** | Sidebar stretches to match article height via flexbox default, leaving ~1,900px (73%) of empty color below the form; desktop-only, fine at 768px (stacks full-width) | `UX-NITA-028` |

### CTA tag archive (`https://nita.illinois.gov/blog/tags/cta`)

Closed 2026-11-29.

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Navigation structure and information architecture | Page identifies which tag/filter is being viewed | Desktop, 360×740, 2026-11-29 | **Finding recorded** | `<h1>` reads "Connections Blog" (a stale name); nothing on the page names the "CTA" tag | `UX-NITA-027` |

### About NITA — overview (`https://nita.illinois.gov/about-nita`)

Closed 2026-11-29. Fernando reviewed it independently and found it fine; Claude's own check below.

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Visual hierarchy and content presentation | Intro banner renders all its content | Desktop, 2026-11-29 | **Verified — no issue observed** | 0px hidden | — |
| 2 | Mobile responsiveness and usability | Page fits mobile width | 360×740, 2026-11-29 | **Verified — no issue observed** | No overflow | — |

### About NITA — Transparency and oversight (`https://nita.illinois.gov/about-nita/transparency`)

Closed 2026-11-29. Fernando reviewed it independently and reported it fine; Claude's own DOM check caught a silent clipping instance he had not noticed, which is exactly this defect's known failure mode (nothing visually signals that content is missing).

| # | Proposal area | Control / method | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Visual hierarchy and content presentation | Intro banner renders all its content | Desktop, 2026-11-29 | **Finding recorded** | Confirms `UX-NITA-018` on a 10th page: 172px hidden in English — the final sentence and its Data Transparency Portal link disappear | `UX-NITA-018` |
| 2 | Mobile responsiveness and usability | Page fits mobile width | 360×740, 2026-11-29 | **Verified — no issue observed** | No overflow | — |

### Other NITA pages/journeys (per `ux-audit-plan.md` sample)

Remaining pages: none — this was the last item in the original 17-page sample's representative list (see `ux-audit-plan.md` Step 1). All NITA pages in the confirmed scope are now closed.

## mytransitbenefit.com

First full heuristic pass completed 2026-11-29 (all 4 known pages); cross-confirmed by a second reviewer 2026-11-30 — see `docs/internal-ux-review-log.md`.

### Homepage (`https://www.mytransitbenefit.com/`)

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Visual hierarchy and content presentation | Hero photo caption renders readably at all common widths | Desktop (500-1024px tested), 2026-11-29 | **Finding recorded** | Caption overflows its dark background band between 862-1023px, becoming unreadable white-on-white | `UX-MTB-002` |
| 2 | Content readability and accessibility | Site offers a non-English language option | All pages, 2026-11-29 | **Finding recorded** | No Weglot, no hreflang, no visible switcher anywhere on the site | `UX-MTB-005` |
| 3 | Consistency across pages and interface elements | Cards, CTAs, forms, footer, mobile nav match a consistent pattern | Desktop, 360×740, 2026-11-29, full scroll | **Verified — no issue observed** | Mobile menu covers full viewport height (unlike `UX-NITA-007`'s equivalent gap) | — |
| 4 | User journeys and clarity of key actions | "Recent News" links lead to working, current content | Desktop, 2026-11-29 | **Verified — no issue observed** | Links point to legacy `rtachicago.org` URLs but redirect correctly to current `nita.illinois.gov` pages | — |
| 5 | Navigation structure and information architecture | Menu, Contact link, and footer lead clearly to each audience page; every navigation link works | All 4 pages, desktop 1280×800, every link followed plus link-status requests, 2026-12-03 ([check notes](../../../evidence/ux/mytransitbenefit-com/2026-12-03/cta-and-navigation-check.md)) | **Verified — no issue observed** | Same header menu (Behind the Benefits, I'm an Employer, I'm an Employee, Login) and footer on all 4 pages; "Contact" jumps to the form on every page; each audience page is one click from anywhere; all internal and portal links return 200 | — |
| 6 | Calls to action and user engagement opportunities | Enrollment calls to action make the path to register clear for new employers and employees | All 4 pages and the two portal landing pages, desktop 1280×800, 2026-12-03 ([check notes](../../../evidence/ux/mytransitbenefit-com/2026-12-03/cta-and-navigation-check.md)) | **Finding recorded** | "Enroll Now and Save" H1 and the "Registration" card have no action; Employers and Employees offer only "Employer Login"/"Employee Login"; the portals behind them are where "New Employer"/"New Employee" registration happens | `UX-MTB-006` |

### I'm an Employer (`https://www.mytransitbenefit.com/employers`)

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | User journeys and clarity of key actions | Eligibility map embed loads and is usable | 375×812 and desktop, 2026-11-29 | **Finding recorded** | At mobile width the map app loads, but its description panel fills the 327×262 px embed and hides the map; works at desktop. Cause corrected on 2026-12-04 (the first note said the iframe request never fired) | `UX-MTB-001` |
| 2 | Visual hierarchy and content presentation | Hero photo caption renders readably at all common widths | 500-768px tested, 2026-11-29 | **Finding recorded** | Confirms `UX-MTB-002` on a 2nd page, broken at 531-767px (longer caption than homepage) | `UX-MTB-002` |
| 3 | User journeys and clarity of key actions | Employer Savings Calculator updates correctly | Desktop, 2026-11-29 | **Verified — no issue observed** | Live-updates correctly for number of employees × monthly expense | — |
| 4 | Mobile responsiveness and usability | Page fits mobile width | 360×740, 2026-11-29 | **Verified — no issue observed** | No overflow | — |

### I'm an Employee (`https://www.mytransitbenefit.com/employees`)

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Visual hierarchy and content presentation | Hero photo caption renders readably at all common widths | 650px tested, 2026-11-29 | **Finding recorded** | Confirms `UX-MTB-002` on a 3rd page (tallied), 75px overflow at 650px | `UX-MTB-002` |
| 2 | User journeys and clarity of key actions | Employee Savings Calculator produces consistent results across income brackets | Desktop, 2026-11-29, tested 2 adjacent brackets | **Finding recorded** | A higher income bracket shows a lower tax rate and smaller savings than the bracket below it | `UX-MTB-003` |
| 3 | Mobile responsiveness and usability | Page fits mobile width | 360×740, 2026-11-29 | **Verified — no issue observed** | No overflow | — |

### Behind the Benefits (`https://www.mytransitbenefit.com/behind-the-benefits`)

| # | Proposal area | Control / question | Scope and method | Status | Evidence / notes | Related findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Content readability and accessibility | Product names and branding are consistent | Desktop, 2026-11-29, full scroll | **Finding recorded** | "RTA/NITA" mixed in the Prepaid Mastercard heading, artwork, and body copy; redesign already noted as planned on the page | `UX-MTB-004` |
| 2 | Consistency across pages and interface elements | Remaining product sections (Ventra Direct Loads, Pace Vanpool) match known patterns | Desktop, 2026-11-29, full scroll | **Verified — no issue observed** | No new component or defect found |  — |
| 3 | Mobile responsiveness and usability | Page fits mobile width | 360×740, 2026-11-29 | **Verified — no issue observed** | No overflow; this page does not use the hero-caption component, so `UX-MTB-002` does not apply here | — |

## Change log (mytransitbenefit.com)

| Date | Change |
| --- | --- |
| 2026-11-29 | First full heuristic pass of all 4 known MTB pages. Findings `UX-MTB-001` (map embed, Employers) and `UX-MTB-002` (hero caption, Home/Employers/Employees) started from the reviewer cross-checking earlier NITA screenshots; completing the pass added `UX-MTB-003` (Employee Savings Calculator tax-rate data error), `UX-MTB-004` (RTA/NITA mixed branding on the prepaid card), and `UX-MTB-005` (no language switcher anywhere on the site, High priority). Not yet cross-confirmed by a second reviewer. |
| 2026-11-30 | Fernando independently reviewed all 4 mytransitbenefit.com pages and reported his own findings matched the 5 already recorded (`UX-MTB-001`–`005`). Closes the cross-confirmation gap for this site; internal review log updated. |
| 2026-12-03 | Close-out check of the two areas that had no specific control (navigation and calls to action), at the team's request: added homepage rows 5 and 6. Navigation verified with no issue; calls to action produced `UX-MTB-006` (registration reachable only through "Login" buttons), set to Low by the team. Report, roadmap, and internal review log updated. |
| 2026-12-04 | Final review (`FR-03`): rechecked the Employers map at 375×812 and 1280×800 to reconcile `UX-MTB-001` with `SEO-MTB-006`. The app loads at every width; at mobile width its description panel covers the map. `UX-MTB-001` evidence, title, recommendation, and complexity (Medium to Low) corrected; priority unchanged ([recheck notes](../../../evidence/ux/mytransitbenefit-com/2026-12-04/README.md)). |
| 2026-11-30 | During the screenshot evidence review, Fernando flagged that How to ride's "CTA Trains" tab shows the same oversized-gap/misaligned-columns pattern as `UX-NITA-020` (first found on Accessible transit's "Metra" tab). Confirmed live with DOM measurements (188px gap, 64px misalignment) and added as a 2nd confirmed page; `UX-NITA-020`'s scope updated from "Page (Accessible transit)" to "Component," since it's driven by the shared transit-mode tab component, not one page's content. |

## Change log

| Date | Change |
| --- | --- |
| 2026-11-24 | Matrix created. Homepage rows 1, 3, 5, 6 reflect findings already recorded in `nita-illinois-gov.md`; rows 2, 4, 7–11 opened as `Not assessed` to track remaining homepage coverage before moving to other pages. |
| 2026-11-24 | Homepage first pass closed as a full model: added row 2b (RTL layout, finding recorded); closed rows 4, 8, 11 as verified/no-issue or needs-manual-validation; row 7 (mobile) upgraded to finding recorded; row 9 (footer form) marked needs-manual-validation (not submitted — see site report Limitations). Row 2 (remaining languages) and row 10 (readability) remain `Not assessed`. Homepage is not 100% closed, but every control has an explicit status; remaining gaps are intentional and documented, not silent. |
| 2026-11-26 | Riders closed, with the global header and footer (shared by every page) reviewed alongside it: upgraded Riders row 2 to finding recorded (mobile tab-scroll issue, `UX-NITA-010`); added homepage rows 9b-9d for footer icon sizing (`UX-NITA-014`), the Spanish footer translation artifact (`UX-NITA-015`), and footer nav repeating the known "Kolarze" defect (`UX-NITA-003`, no new ID); upgraded row 9 to finding recorded for footer form field misalignment (`UX-NITA-016`). Logo finding `UX-NITA-011` reproduced and range-mapped independently (no longer reviewer-only); priority raised to High alongside `UX-NITA-010`. Next: How to ride (`/riders/how-to-ride`), continuing the partial coverage already recorded below. |
| 2026-11-26 | Access Program, Paying for your ride, Accessible transit, and Communities closed with the spot-check protocol: `UX-NITA-018` confirmed clipping on 3 more pages (worse in Spanish); `UX-NITA-019` added (fare tables overflow at mobile width, found via the new content on Paying for your ride); `UX-NITA-010` confirmed on 2 more tab instances. After Accessible transit was already closed, Fernando flagged a layout gap/misalignment in its Metra tab section, added as `UX-NITA-020`. Next: `/communities/community-planning`. |
| 2026-11-26 | Discounted Fare and Ride Free Programs closed: no new page-specific defects found; confirmed it shares `UX-NITA-010` (tab scroll) and `UX-NITA-017` (footer overflow), and surfaced a new, more serious finding (`UX-NITA-018`, intro banner silently hiding text when longer than its photo) first noticed incidentally here, worse in Spanish than English. Access Program closed with a lighter spot-check protocol (see that page's matrix section) since it reuses only already-audited components; confirmed `UX-NITA-018` again on a 4th page. Next: continuing through the remaining pages, applying the spot-check protocol wherever a page turns out to reuse only known components. |
| 2026-11-26 | How to ride closed: row 2 updated to cover both map dropdowns being unordered, correcting an earlier unverified claim that "Bus Connection Maps" was properly sorted (`UX-NITA-009`); row 4 upgraded to finding recorded, confirming the page's own tab component (CTA Buses/Trains/Metra/Pace) shares `UX-NITA-010`'s tablet scroll defect. Added homepage row 9e for a new footer finding (`UX-NITA-017`, page-wide horizontal overflow at ~768-950px), first noticed incidentally on `/riders/free-and-reduced-fare-programs` and confirmed to reproduce on How to ride and in every language tested. Next: `/riders/free-and-reduced-fare-programs`, already partially explored. |
| 2026-11-29 | Fernando flagged that the global mega-menu dropdowns mix two text roles — plain descriptions and clickable sub-page links — in one identical visual style, which he had not recognized as links himself despite reviewing the menus throughout this audit. Added homepage row 12 and `UX-NITA-022` (High priority, site-wide). Followed up by extracting every link from the homepage DOM (all 7 mega-menu panels are present in the DOM at load, not injected on hover) to answer, precisely rather than by estimate, how many real pages the navigation exposes versus the SEO crawl's raw count: 50 distinct destination pages across the 7 top-level menus, of which 15 (30%, in Region/Communities/Riders/About NITA) are disguised sub-links; Public Safety, Funding, and News confirmed clear of the pattern. Full inventory in [`mega-menu-link-inventory.md`](../../../evidence/ux/nita-illinois-gov/2026-11-29/mega-menu-link-inventory.md). |
| 2026-11-29 | Fernando flagged that several of the site's tables (fare comparison, project-listing) look broken at the narrower 360px mobile width. Confirmed directly at 360×740: `UX-NITA-019` (fare tables) reproduces and is slightly worse (the browser's own layout viewport grows to fit the table, rather than just the table overflowing within a 375px viewport); `UX-NITA-021` (project tables) reproduces identically (same `overflow-hidden` clipping, same unscrollable table). No new finding — both IDs' evidence updated with the 360px confirmation. |
| 2026-11-29 | Fernando shared a Figma board consolidating desktop screenshots of every page for a holistic cross-check (not yet done for mobile) and flagged two specific spots in it (Public Safety and Funding). Reviewed live and confirmed both as new findings outside the original 17-page sample: added Ride Safe App (`UX-NITA-023`, High — 72px fixed-size hero heading overflows the viewport at 360-768px) and confirmed `UX-NITA-021` on a 3rd page, Maintaining and improving the system (capital-investment tables clipped by the same ancestor). Both pages added to scope; see `ux-audit-plan.md` for the updated page count. |
| 2026-11-29 | Continuing the page-by-page Figma classification pass: Region, Communities, Riders, Public Safety, Funding, News, and "Contact y otras" all confirmed to reuse the same known modules, with no new issues beyond what was already flagged. One annotation near the 2027 Regional Budget page was checked and found **not** to indicate a defect on that specific page (the nearby defects already recorded, `UX-NITA-021` on Maintaining and improving the system and `UX-NITA-023` on Ride Safe App, are on neighboring pages in the board, not this one). In About NITA, Fernando found that selecting a Category filter on Meeting Materials reloads the page and scrolls to top, burying the still-unset Year filter off-screen on mobile; confirmed live and added as `UX-NITA-026` (Medium), with Board of Directors checked by Fernando directly and found fine at all sizes. Pension Committee and Board of Trustees confirmed as a 9th page for `UX-NITA-018` (296px hidden in English alone, the largest English-only instance found so far) — its evidence bullet was also given a compact "confirmed on N pages" summary line, since the growing list of pages had become hard to scan. |
| 2026-11-29 | Fernando pointed to a third cluster in the Figma board ("Contact y otras," top right) and flagged two things on Contact specifically: the page jumping straight from heading to form with no introductory copy, and an empty-looking gap under "We're Here to Help"; he also noted a tab-like list (Individuals Needing Reasonable Accommodation, etc.) where clicking an option doesn't visibly show anything. Reviewed live and confirmed all three: added Contact to scope with `UX-NITA-024` (Low, missing intro copy), `UX-NITA-025` (Medium, 280-330px unexplained blank gap — empty subtitle paragraph plus table-based markup), and a 5th confirmed instance of `UX-NITA-010` (same shared tab component, clicking a middle tab on mobile gives no visible feedback because the content panel sits below all headers). The My Transit Benefit cluster was also reviewed (4 pages, no new findings there; an apparent missing map on the Employers page turned out to be a screenshot-capture timing artifact, confirmed fine live — see Limitations). |
| 2026-11-29 | Resumed the structured one-page-at-a-time review (per the working agreement) after the Figma classification pass concluded. Closed `/region/how-system-working`: no new issues found; confirms `UX-NITA-017` (footer tablet overflow) once more, tallied only per the evidence-cap decision. Fernando independently re-confirmed this page himself; both reviewers' status now tracked per-page in `docs/internal-ux-review-log.md`. Next page: `/blog`. |
| 2026-11-29 | Closed `/blog`, the sample blog article, and the CTA tag archive. `/blog` and the article: no new issues, both confirm `UX-NITA-017` (tally only); the Year filter on `/blog` also reloads the page like Meeting Materials, but with only one filter this causes no confusion (verified, no issue). The CTA tag archive surfaced a new finding, `UX-NITA-027` (Medium): the page's own `<h1>` reads "Connections Blog" (a stale name, inconsistent with the blog's current "On Track: A blog from NITA" branding) and nothing on the page names the tag being viewed. Next pages: `/about-nita` and `/about-nita/transparency`. |
| 2026-11-29 | Fernando reviewed the same 5 pages independently (`/blog`, the sample article, the CTA tag archive, `/about-nita`, `/about-nita/transparency`) and reported back: `/blog` already seen and fine; on the sample article, flagged the newsletter sidebar's tall empty color block as something that "sounds odd" but possibly unavoidable — confirmed via DOM measurement as a real, scoped defect (`UX-NITA-028`, Medium, desktop-only); independently corroborated the CTA tag archive issue, unprompted, by asking whether the page was even real since it showed no title; `/about-nita` and `/about-nita/transparency` both confirmed fine. Page verification table in `docs/internal-ux-review-log.md` updated for all 5. Claude then independently checked `/about-nita` (clean) and `/about-nita/transparency` (not clean): the intro banner silently clips 172px of text there, a 10th confirmed page for `UX-NITA-018` that Fernando had not caught — expected, since this defect's whole character is that nothing on the page signals anything is missing. This closes the last 2 pages of the original 17-page NITA sample; see `ux-audit-plan.md` for what remains (My Transit Benefit, not yet formally started). |
| 2026-11-29 | Fernando asked whether all 23 NITA pages had the same depth of analysis — they didn't: 6 pages (Ride Safe App, Maintaining and improving the system, Contact, Meeting Materials, Board of Directors, Pension Committee) had only been given a targeted check of the specific Figma-flagged defect, not the full heuristic/mobile/tablet walkthrough the rest of the scope received. Went back and gave all 6 that full walkthrough. Found two more issues: `UX-NITA-029` (Ride Safe App's "Text 312.313.9015" buttons use `tel:` instead of `sms:`, so tapping them opens the phone dialer instead of a text composer — directly contradicting the page's own "report without making a call" promise; High priority) and a 6th confirmed instance of `UX-NITA-010` on Maintaining and improving the system's "Where does capital funding come from? / How is capital funding spent?" tabs. The other 4 pages confirmed clean beyond their already-recorded findings. All 6 pages' rows added to their matrix sections above; internal review log updated to reflect full heuristic coverage. This closes the depth-consistency gap across the full 23-page NITA scope. |
| 2026-12-03 | Close-out review: structure for the client PDF. Both site reports now have a Coverage section (pages, widths, languages; the eight areas with finding IDs; not assessed; not verifiable) and no longer link to this matrix or the work plan. Reviewer references, internal-log references, and testing-tool notes were removed from the text that stays in the PDF; NITA “Findings at a glance” now has Complexity and Timing; both summaries rewritten. Statuses and findings unchanged. Added a “Recommendation types and confirmations” table to both reports (type and what to confirm before acting, in report order). Consistency check passed (29 NITA and 5 MTB findings). |
| 2026-12-03 | Section complete: the close-out review of both UX site reports is finished and the section is final for the PDF. |
| 2026-12-03 | After the close-out commit: `UX-MTB-006` added (Low) from a specific check of My Transit Benefit navigation and calls to action; MTB report now has six findings and a “Findings at a glance” table. |
