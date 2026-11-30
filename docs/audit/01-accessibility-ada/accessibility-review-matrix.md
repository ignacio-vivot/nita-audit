# Accessibility Review Matrix — NITA websites

Use this matrix to track every review area committed in the [project proposal](../../project-overview.md#21-ada-compliance--digital-accessibility) and every WCAG 2.1 Level A and AA success criterion. It records checks that pass as well as issues. A matrix status is not a finding; findings are created only for evidence-backed issues that merit action. Status definitions follow the [authoring guide](../authoring-guide.md#3-review-controls-and-coverage). Method, tools, and sequence are in the [accessibility work plan](accessibility-audit-plan.md).

This matrix is the single place for coverage detail and caveats; the site reports link here instead of repeating them.

**Status on 2026-11-30:** Step 1 complete; Step 2 parts A (rule-based scan, confirmed on live pages), B (structure and semantics), and C (visual adaptation and contrast) complete, with findings `A11Y-NITA-001` to `018` and `A11Y-MTB-001` to `007` ([part A](../../../evidence/accessibility/2026-11-30/step2a/README.md), [part B](../../../evidence/accessibility/2026-11-30/step2b/README.md), [part C evidence](../../../evidence/accessibility/2026-11-30/step2c/README.md)). A criterion with a recorded finding can still have parts pending; the status cell says which. Observations handed over by the SEO, AEO, and UX reviews are listed in [Incoming observations](#incoming-observations-from-other-sections) and are not yet assessed against WCAG.

## Page-level review scope

All pages below get the automated and scripted checks (Step 2) at desktop (1280×800) and mobile (375×812) widths. The manual review (Step 3) tests each shared component once, on the page noted in [Shared components](#shared-components), and spot-checks the other pages for content-specific issues.

**My Transit Benefit — complete four-URL website (scope confirmed for SEO on 2026-11-19):**

| URL | Accessibility focus |
| --- | --- |
| [Homepage](https://www.mytransitbenefit.com/) | Header, hero, program summary, footer. |
| [Behind the benefits](https://www.mytransitbenefit.com/behind-the-benefits) | Long-form content, images, headings. |
| [Employees](https://www.mytransitbenefit.com/employees) | “Login” heading and link to the account portal (`SEO-MTB-003`). |
| [Employers](https://www.mytransitbenefit.com/employers) | Savings calculator: field labels marked as H3s (AEO), inputs, results, set-up guide PDF. |

**NITA — 24 pages: the 23 pages in the UX scope plus the SEO press release (team decision, 2026-11-30, to align with the [UX scope](../05-ux/ux-audit-plan.md#current-work-status--2026-11-29)):**

| URL | Accessibility focus |
| --- | --- |
| [Homepage](https://nita.illinois.gov/) | Header, main menu, search, language switcher, carousel and its controls, Quick Links dropdown, rotating H1s, footer and contact form. |
| [Riders](https://nita.illinois.gov/riders) | Tabbed section (keyboard and screen reader behavior). |
| [How to ride](https://nita.illinois.gov/riders/how-to-ride) | Trip planner form and its empty error heading, map selectors, tabs. |
| [Paying for your ride](https://nita.illinois.gov/riders/paying-for-your-ride) | Fare tables (header cells, reflow). |
| [Discounted Fare and Ride Free Programs](https://nita.illinois.gov/riders/free-and-reduced-fare-programs) | Intro banner overflow, accordions, application PDFs, registration-site table. |
| [Access Program](https://nita.illinois.gov/riders/access) | Accordions used for questions. |
| [Accessible transit](https://nita.illinois.gov/riders/accessible-transit) | ADA Paratransit information, video modal and captions, skipped heading levels in the certification accordion. |
| [Communities](https://nita.illinois.gov/communities) | Audience hub; long sentences marked as headings. |
| [Community Planning](https://nita.illinois.gov/communities/community-planning) | Projects table clipped on mobile (`UX-NITA-021`); empty H2 after the table. |
| [Access to Transit](https://nita.illinois.gov/communities/access-to-transit-program) | Project tables without header cells. |
| [2027 NITA Regional Budget](https://nita.illinois.gov/transit-funding/2027-regional-transit-budget) | Public comment form; steps typed as “1.” to “3.”; budget document. |
| [How the system is working](https://nita.illinois.gov/region/how-system-working) | Explanatory content; charts or data visuals if present. |
| [On Track blog](https://nita.illinois.gov/blog) | Listing, pagination, category labels. |
| [NITA expands the Access fare pilot](https://nita.illinois.gov/blog/2026/10/01/nita-expanding-access-pilot-program-to-cta-and-pace-starting-october-1-offering-income-based-reduced-fare-transit-regionwide) | Article template, related posts. |
| [CTA blog tag archive](https://nita.illinois.gov/blog/tags/cta) | Archive template. |
| [NITA's first regional budget proposal (press release)](https://nita.illinois.gov/about-rta/press-releases/northern-illinois-transit-authoritys-first-regional-budget-proposal-expands-service-creates-jobs-and-improves-safety-across-six-counties) | Automated and scripted checks only; for manual review the press release shares the article template (UX decision, 2026-11-26). |
| [About NITA](https://nita.illinois.gov/about-nita) | Institutional page (UX addition); long sentences marked as H3. |
| [Transparency](https://nita.illinois.gov/about-nita/transparency) | FOIA and transparency hub (UX addition); documents. |
| [Ride Safe App](https://nita.illinois.gov/safety/app) | Steps as numbered blocks and FAQ as bold paragraphs (AEO); hero heading clipped on mobile (`UX-NITA-023`); “Text” button that is a phone link (`UX-NITA-029`). |
| [Maintaining and improving the system](https://nita.illinois.gov/transit-funding/improving-the-system) | Funding content; tables and project lists. |
| [Contact](https://nita.illinois.gov/contact) | Main contact form; H2 to H5 skip (AEO); address and phone tables. |
| [Meeting Materials](https://nita.illinois.gov/about-nita/boards-and-committees/meeting-materials) | 146 H2s, 84 of them link labels (AEO); filter that reloads the page (`UX-NITA-026`); meeting documents and video links. |
| [Board of Directors](https://nita.illinois.gov/about-nita/boards-and-committees/board-of-directors) | Board member photos and names (alternative text, list structure). |
| [Pension Committee](https://nita.illinois.gov/about-nita/boards-and-committees/pension-committee) | Committee template; documents. |

**Automated sweep (agreed 2026-11-30, axe only, desktop):** the 75 NITA pages in the 2026-11-19 baseline that are not blog posts (792), press releases (420), paginated listings (248), or tag and category archives (78), plus about 20 posts and press releases sampled across years. Source: [`url-inventory.csv`](../../../evidence/crawls/screaming-frog/nita-illinois-gov/2026-11-19/url-inventory.csv).

The sample is representative, not a page-by-page review of the 1,613 HTML pages in the crawl baseline.

## Shared components

Each component is tested once in depth, on the page listed, and its result applies wherever it appears (same approach as the [UX plan](../05-ux/ux-audit-plan.md#site-wide-vs-page-specific-findings)).

| Component | Website | Tested on | Main criteria | Status |
| --- | --- | --- | --- | --- |
| Header, main menu with dropdowns, skip link | NITA | Homepage | 2.1.1, 2.4.1, 2.4.3, 2.4.7, 1.4.13, 4.1.2 | Not assessed |
| Search (shown only at wide widths) | NITA | Homepage | 2.4.5, 3.3.2, 4.1.2 | Not assessed |
| Mobile menu | NITA | Homepage at 375 px | 2.1.1, 2.4.3, 4.1.2 | Not assessed |
| Language switcher (Weglot) | NITA | Homepage | 3.1.1, 3.1.2, 4.1.2, 1.4.10 | In progress — page `lang` updates and options carry `lang` (Step 2 part B); keyboard and `aria-controls` pending |
| Homepage carousel and indicator dots | NITA | Homepage | 2.1.1, 2.2.2, 4.1.2, 1.4.3 over images | In progress — heading contrast 14.26:1 (Step 2 part C); the dots are `<li>` elements with no role, name, or focus, to test in Step 2 part D |
| Quick Links dropdown | NITA | Homepage | 3.2.2, 4.1.2 | Not assessed |
| Tabbed sections | NITA | Riders | 2.1.1, 4.1.2, 1.3.1 | Not assessed |
| Accordions | NITA | Discounted Fare and Ride Free Programs | 2.1.1, 4.1.2, 1.3.1 | Not assessed |
| Intro banner (text and photo) | NITA | Discounted Fare and Ride Free Programs | 1.4.4, 1.4.12, 1.4.10 | **Finding recorded** — hides text with WCAG text spacing on 10 pages (`A11Y-NITA-017`; default spacing in `UX-NITA-018`) |
| Data tables | NITA | Paying for your ride; Community Planning | 1.3.1, 1.4.10 | **Finding recorded** — header cells missing on six tables (`A11Y-NITA-008`); cut off at 320 px and 200% zoom (`A11Y-NITA-015`) |
| Video modal (YouTube) | NITA | Accessible transit | 1.2.x, 2.1.1, 2.4.3, 4.1.2 | Not assessed |
| Trip planner form | NITA | How to ride | 3.3.1, 3.3.2, 1.3.5, 4.1.2 | In progress — labels not connected (`A11Y-NITA-001`) |
| Budget public comment form | NITA | 2027 NITA Regional Budget | 3.3.1–3.3.3, 1.3.5, 4.1.3 | In progress — labels connected; no `autocomplete` (`A11Y-NITA-012`) |
| Footer and footer contact form (with reCAPTCHA) | NITA | Homepage | 3.3.1, 3.3.2, 1.3.5, 1.4.3, 4.1.3 | In progress — checkbox name and malformed labels (`A11Y-NITA-007`), no `autocomplete` (`A11Y-NITA-012`), social row overflows at 320 px (`A11Y-NITA-016`); field contrast passes |
| Related posts list and pagination | NITA | Blog article; On Track blog | 2.4.4, 1.3.1 | Not assessed |
| Blog tag archive | NITA | CTA tag archive | 1.4.3, 2.4.2, 2.4.6 | **Finding recorded** — all text white on white on 78 archives (`A11Y-NITA-013`) |
| Breadcrumb | NITA | Access Program | 1.3.1, 1.4.3 | In progress — list markup (`A11Y-NITA-004`), contrast (`A11Y-NITA-002`) |
| Newsletter sign-up (Mailchimp) | NITA | Blog article | 2.5.3, 3.3.2, 1.4.3 | **Finding recorded** — button name (`A11Y-NITA-005`); typed text white on white (`A11Y-NITA-014`) |
| Video embeds (YouTube, Vimeo) | NITA | Ride Safe App | 4.1.2, 1.2.x | In progress — Vimeo without title (`A11Y-NITA-006`); YouTube player internals are third-party |
| Header, navigation, footer | My Transit Benefit | Homepage | 2.1.1, 2.4.1, 2.4.7, 4.1.2 | In progress — links nested in buttons (`A11Y-MTB-002`); current-page link contrast (`A11Y-MTB-003`) |
| Savings calculator | My Transit Benefit | Employers | 1.3.1, 3.3.2, 4.1.2, 4.1.3 | In progress — fields without labels (`A11Y-MTB-001`) |
| Login link to the account portal | My Transit Benefit | Employees | 2.4.4, 2.4.6 | Not assessed |

## Key journeys

Keyboard (Step 2 part D and Step 3 part A) and screen reader (Step 3 part D) testing follows these journeys end to end on the websites; linked third-party services are noted but not audited.

| # | Website | Journey | Pages | Status |
| --- | --- | --- | --- | --- |
| J1 | NITA | Find the fare for a trip | Homepage → Riders → Paying for your ride | Not assessed |
| J2 | NITA | Learn about Reduced Fare and Ride Free and open the application | Riders → Discounted Fare and Ride Free Programs → application PDF | Not assessed |
| J3 | NITA | Find ADA Paratransit eligibility and how to apply | Homepage → Accessible transit (accordions, video) | Not assessed |
| J4 | NITA | Plan a trip | How to ride → trip planner (up to the handoff to Google Maps) | Not assessed |
| J5 | NITA | Prepare a public comment on the 2027 budget | 2027 NITA Regional Budget → comment form (empty and invalid values only) | Not assessed |
| J6 | NITA | Change the language and navigate on a phone | Homepage at 375 px → language switcher → mobile menu | Not assessed |
| J7 | My Transit Benefit | Understand the benefit and reach Login | Homepage → Employees → Login | Not assessed |
| J8 | My Transit Benefit | Estimate employer savings | Employers → savings calculator → set-up guide PDF | Not assessed |

## Documents

Scope agreed on 2026-11-30: machine checks only, with `pdfinfo` and veraPDF (PDF/UA-1) on the documents below; the DOCX form is checked with a script. Manual review of documents and triage of all 836 linked PDFs were not selected. Machine checks cover only part of PDF/UA (they cannot judge reading order, alternative-text quality, or whether tags match the content); the site reports state this limit. Already saved files are reused in place.

| Document | Website | Why | Saved copy | Status |
| --- | --- | --- | --- | --- |
| Ride Free application | NITA | Application form in active use | [PDF](../../../evidence/aeo/2026-11-25/answer-map/RTA-Ride-Free-Application-240117-v11.pdf) | Not assessed (tagged per 2026-11-27 triage) |
| Reduced Fare application | NITA | Application form in active use | [PDF](../../../evidence/aeo/2026-11-25/answer-map/Reduced-Fare-Application-240301-mk-v12.pdf) | Not assessed (tagged) |
| Permit replacement application | NITA | Application form in active use | [PDF](../../../evidence/aeo/2026-11-26/step3a/rider-pdfs/RTA-FP-0056-Permit-Replacement-Application-Pad-24_v4-1.pdf) | Not assessed (**untagged**) |
| Reduced Fare brochure (English, Spanish) | NITA | Program information | [English](../../../evidence/aeo/2026-11-26/step3a/rider-pdfs/Reduced-Fare-Brochure-240301-mk-v7.pdf), [Spanish](../../../evidence/aeo/2026-11-26/step3a/rider-pdfs/Reduced-Fare-Brochure-Spanish_v1.pdf) | Not assessed (English tagged; **Spanish untagged**) |
| Ride Free brochure (English, Spanish) | NITA | Program information | [English](../../../evidence/aeo/2026-11-26/step3a/rider-pdfs/Ride-Free-Brochure-240201-mk-v17.pdf), [Spanish](../../../evidence/aeo/2026-11-26/step3a/rider-pdfs/Ride-Free-Brochure-Spanish_v1.pdf) | Not assessed (English tagged; **Spanish untagged**) |
| FOIA request form | NITA | Request form in active use | [DOCX](../../../evidence/aeo/2026-11-26/step3c/foia/FOIA-Request-Form-9-30-2015-1.docx) | Not assessed |
| NITA Act summary and timeline | NITA | Public information | [PDF](../../../evidence/aeo/2026-11-26/step3b/nita-act-docs/6a_NITA_Act_Summary_and_Timeline.pdf) | Not assessed (tagged) |
| Current budget document | NITA | Public comment period | To be downloaded in Step 2 part E | Not assessed |
| Transit benefit set-up guide | My Transit Benefit | Employer enrollment | [PDF](../../../evidence/aeo/2026-11-26/step3b/mtb-docs/NITA-TBP-Set-Up-Guide-mk-v2.pdf) | Not assessed (**untagged**) |

The tagged/untagged notes come from a `pdfinfo` 24.11.0 check on 2026-11-27 and are an early signal only; a tagged PDF can still have reading-order, alternative-text, or table problems. Not in scope: the other internal PDFs (836 in all) and DOCX files (16) linked from NITA pages in the [2026-11-19 link discovery](../../../evidence/crawls/link-discovery/2026-11-19/README.md).

## Review controls and current status

| Proposal area / control | What to verify | Primary method and evidence | NITA status | My Transit Benefit status |
| --- | --- | --- | --- | --- |
| Evaluation against WCAG 2.1 Level AA | Every Level A and AA criterion has a supported result within the sample. | [Per-criterion table](#wcag-21-level-aa-coverage); Steps 2 and 3. | **In progress.** Step 2 part A done: findings under 1.3.1, 1.4.3, 2.4.4, 2.5.3, and 4.1.2. | **In progress.** Step 2 part A done: findings under 1.3.1, 1.4.3, 2.4.3, and 4.1.2. |
| Navigation and keyboard accessibility | All functions work with a keyboard; focus order is logical; focus is visible; no traps; skip link and landmarks; menus open and close with the keyboard. | Scripted Tab traversal with focus screenshots (Step 2 part D); component operation (Step 3 part A). | **In progress.** Empty links in the tab order (`A11Y-NITA-003`). UX found buttons without hover feedback (`UX-NITA-013`); focus visibility is checked separately. | **Finding recorded:** two focus stops per header menu item (`A11Y-MTB-002`). |
| Screen reader compatibility | Names, roles, states, reading order, headings, and announcements make the key journeys understandable. | Accessibility-tree snapshots (Step 3 part A); VoiceOver session on the key journeys, run by Fernando on macOS Safari and on an iPhone (Step 3 part D; team decision, 2026-11-30). | **Not assessed.** AEO passed on heading and table markup observations. | **Not assessed.** AEO noted calculator labels marked as H3s. |
| Color contrast, typography, and visual accessibility | Text and non-text contrast, text over images, resize to 200%, text spacing, reflow at 320 px, use of color, images of text. | Axe contrast rules; scripted visual-adaptation checks with screenshots (Step 2 part C). | **Finding recorded:** text contrast `A11Y-NITA-002`, `013` (tag archives), `014` (newsletter fields), `018` (Ride Safe hero); reflow and zoom `A11Y-NITA-015`, `016`; text spacing `A11Y-NITA-017`. Verified: orientation, field boundary contrast, use of color, images of text ([Step 2 part C](../../../evidence/accessibility/2026-11-30/step2c/README.md)). | **Finding recorded:** `A11Y-MTB-003` (header link), `A11Y-MTB-007` (hero caption at medium widths). Verified: reflow, resize, text spacing, orientation, field boundary contrast. |
| Images and alternative text | Meaningful images have equivalent text; decorative images are hidden; functional images in links name the destination. | Axe image rules; SEO [`image-alt-review.csv`](../../../evidence/public-technical/2026-11-20/image-alt-review.csv); manual review (Step 3 part C). | **Not assessed.** SEO recorded file-name alt text and a footer logo labeled “RTA” (`SEO-NITA-017`). | **Not assessed.** Same pattern recorded in `SEO-MTB-005`. |
| Links | Link purpose from text or context; no empty links; links that open new windows or files are identified where needed. | SEO link graph anchors ([README](../../../evidence/crawls/link-discovery/2026-11-24/README.md)); axe link rules; manual review. | **Finding recorded** (empty links): `A11Y-NITA-003`. Generic “Learn more” links follow a topic heading; Meeting Materials link labels follow their meeting headings (heading structure in `A11Y-NITA-009`). AEO found link labels marked as H2s on Meeting Materials. | **Finding recorded:** four “Learn More” links (`A11Y-MTB-005`). |
| Forms | Labels and instructions, required fields, input purpose (`autocomplete`), error identification and suggestions, status messages. | Axe form rules; field inventory; empty and invalid input tests (Step 3 part B). No valid submissions. | **Finding recorded** (labels and input purpose): `A11Y-NITA-001` (trip planner, map selectors, year filters), `A11Y-NITA-005` (newsletter button), `A11Y-NITA-007` (contact form checkbox and labels), `A11Y-NITA-012` (`autocomplete`). Footer form flagged for multiple labels, to review in Step 3 part B. UX found misaligned footer form fields (`UX-NITA-016`). | **Finding recorded** (labels and input purpose): `A11Y-MTB-001` (savings calculator), `A11Y-MTB-004` (`autocomplete`). The contact form's fields are labeled. |
| Interactive elements | Carousel, tabs, accordions, dropdowns, mobile menu, language switcher, video modal, calculator: keyboard operation, name, role, state, and content on hover or focus. | Step 3 part A. | **Not assessed.** UX verified no carousel autoplay and captions on the accessible-features video. Axe flagged the Weglot switcher's `aria-controls` for review. | **Finding recorded:** `A11Y-MTB-002` (header menu buttons). |
| Semantic HTML and accessibility attributes | Landmarks, headings, lists, tables, page language, ARIA used correctly, accessible name matches visible label. | Axe; structure scripts reusing AEO and SEO data (Step 2 part B). | **Finding recorded:** `A11Y-NITA-004` (breadcrumb list), `005` (label in name), `006` (frame titles), `007` (checkbox name, malformed labels), `008` (table headers), `009` and `010` (headings), `011` (landmarks), `012` (input purpose). Verified: page language, consistent navigation ([Step 2 part B](../../../evidence/accessibility/2026-11-30/step2b/README.md)). | **Finding recorded:** `A11Y-MTB-001` (calculator labels), `A11Y-MTB-002` (nested controls), `A11Y-MTB-004` (input purpose), `A11Y-MTB-006` (landmarks and headings). Verified: page language, consistent navigation. |
| Desktop and mobile experiences | Same checks at desktop and mobile widths; reflow, orientation, zoom; mobile menu; VoiceOver on iPhone for the mobile journeys. | Chromium device emulation (Step 2 part C); iPhone with VoiceOver (Step 3 part D). | **Finding recorded:** at 320 px (400% zoom equivalent) and 812 px landscape, `A11Y-NITA-015` and `016`. Mobile journeys with VoiceOver pending (Step 3 part D). | **In progress.** Reflow, zoom, and landscape pass (Step 2 part C); VoiceOver on iPhone pending. |
| Documents (PDF and DOCX) | Tags, title, language, structure, and form fields of documents used to apply for or understand services. | `pdfinfo`, veraPDF PDF/UA-1, and a DOCX script (Step 2 part E). Machine checks only (team decision, 2026-11-30). | **Not assessed.** Early signal: 3 of the 8 NITA PDFs already saved are untagged. | **Not assessed.** Early signal: the set-up guide is untagged. |
| Potential ADA Title II compliance risks | Which barriers affect essential services and are most likely to matter for the 2027 and 2028 compliance dates; facts relevant to the rule's exceptions. No legal conclusion. | Synthesis in Step 4 part D; [Title II context](accessibility-audit-plan.md#ada-title-ii-context-and-how-the-audit-frames-it). | **Not assessed.** | **Not assessed.** |
| Severity classification | Every finding has a priority under the authoring guide; Critical only for barriers to essential tasks, with the basis stated. | Step 4 part B. | **Not assessed.** | **Not assessed.** |
| Testing with users with disabilities; CMS authoring controls | Real-user task success; whether the CMS enforces alternative text or accessible tables. | Outside the [access boundary](accessibility-audit-plan.md#agreed-access-boundary). | **Not verifiable in public scope.** No user research or CMS access. | **Not verifiable in public scope.** Same reason. |

## WCAG 2.1 Level AA coverage

Method classes (explained in the [work plan](accessibility-audit-plan.md#can-the-checks-be-automated-as-in-seo)):
- **Automated:** a rule engine or script detects failures; the reviewer confirms a sample.
- **Scripted + review:** scripts collect the evidence across pages; the reviewer judges it.
- **Manual:** the reviewer operates the page in a browser and judges the result.

**AT** marks criteria where the VoiceOver session (Step 3 part D) confirms the result. No criterion is marked verified on a clean automated result alone.

| SC | Level | Criterion | Method class | Planned method | NITA status | MTB status | Related |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1.1.1 | A | Non-text Content | Scripted + review | Axe image rules; SEO alt inventory; screenshot review of each image's role (content, decorative, functional). | In progress — Step 2A (2026-11-30): no axe image violation; quality review pending | In progress — Step 2A (2026-11-30): no axe image violation on the site; ArcGIS embed image link without text (third party) | `SEO-NITA-017`, `SEO-MTB-005` |
| 1.2.1 | A | Audio-only and Video-only (Prerecorded) | Manual | Script inventories audio, video, and embeds; reviewer checks alternatives. | Not assessed | Not assessed | — |
| 1.2.2 | A | Captions (Prerecorded) | Manual | Check caption tracks on each embedded video and whether they are automatic or edited. | Not assessed | Not assessed | UX: accessible-features video has captions |
| 1.2.3 | A | Audio Description or Media Alternative (Prerecorded) | Manual | Check whether visual-only information in videos is described. | Not assessed | Not assessed | — |
| 1.2.4 | AA | Captions (Live) | Manual | Check whether the websites host live streams (for example board meetings) or only link to them. | Not assessed | Not assessed | — |
| 1.2.5 | AA | Audio Description (Prerecorded) | Manual | As 1.2.3. | Not assessed | Not assessed | — |
| 1.3.1 | A | Info and Relationships | Scripted + review; AT | Axe table, list, label, and ARIA rules; heading and table outlines from AEO; review. | **Finding recorded** — `A11Y-NITA-001`, `004`, `007`, `008`, `009`, `010`, `011`; reading order pending | **Finding recorded** — `A11Y-MTB-001`, `A11Y-MTB-006` | `A11Y-NITA-001`, `004`, `007`–`011`; `A11Y-MTB-001`, `006`; AEO Step 3 part C |
| 1.3.2 | A | Meaningful Sequence | Scripted + review | Compare DOM order with visual order (CSS order, positioning); review at both widths. | Not assessed | Not assessed | — |
| 1.3.3 | A | Sensory Characteristics | Manual | Text search for shape, color, and position instructions; review. | Not assessed | Not assessed | — |
| 1.3.4 | AA | Orientation | Automated | Portrait and landscape emulation; detect orientation locks. | **Verified — no issue observed** — Step 2C (2026-11-30): no orientation-dependent CSS or rotate message; content works at 812×375 landscape (overflow only from the footer row, `A11Y-NITA-016`) | **Verified — no issue observed** — Step 2C (2026-11-30): same checks | `A11Y-NITA-016` |
| 1.3.5 | AA | Identify Input Purpose | Automated | Axe `autocomplete-valid`; inventory of personal-data fields without `autocomplete`. | **Finding recorded** — `A11Y-NITA-012` | **Finding recorded** — `A11Y-MTB-004` | `A11Y-NITA-012`, `A11Y-MTB-004` |
| 1.4.1 | A | Use of Color | Scripted + review | Axe `link-in-text-block`; review of maps, charts, status labels, required-field markers. | **Verified — no issue observed** — Step 2C (2026-11-30): body-text links are bold and 3.38:1 against the text. A few links are styled exactly like the surrounding text (reCAPTCHA notice, Ride Safe app-store links, “investor relations”), an observation rather than a use of color | **Verified — no issue observed** — Step 2C (2026-11-30): body-text links are bold; reCAPTCHA notice links styled like the text (observation) | — |
| 1.4.2 | A | Audio Control | Automated | Detect autoplaying media and embed parameters. | Not assessed | Not assessed | — |
| 1.4.3 | AA | Contrast (Minimum) | Automated; Scripted + review over images | Axe `color-contrast` for solid backgrounds; pixel sampling and screenshots for text over images and gradients (carousel, banners). | **Finding recorded** — `A11Y-NITA-002`, `013`, `014`, `018` | **Finding recorded** — `A11Y-MTB-003`, `A11Y-MTB-007` | `A11Y-NITA-002`, `013`, `014`, `018`; `A11Y-MTB-003`, `007`; `UX-MTB-002` |
| 1.4.4 | AA | Resize Text | Scripted + review | 200% zoom; detect clipped or overlapping text; screenshots. | **Finding recorded** — `A11Y-NITA-015` (capital program tables lose columns at 200%); no other clipping at 200% in the sample | **Verified — no issue observed** — Step 2C (2026-11-30): no clipping or overlap at 200% | `A11Y-NITA-015` |
| 1.4.5 | AA | Images of Text | Scripted + review | Image inventory plus visual review for text in images (graphics, flyers, charts). | **Verified — no issue observed** — Step 2C (2026-11-30): 131 content images reviewed; text appears only in logos, card photos, and the Ride Safe phone graphic, whose message is repeated in the heading | **Verified — no issue observed** — Step 2C (2026-11-30): same review | — |
| 1.4.10 | AA | Reflow | Scripted + review | 320 CSS px width; detect horizontal scrolling and clipped content; apply the data-table exception. | **Finding recorded** — `A11Y-NITA-015` (content cut off), `A11Y-NITA-016` (footer row); fare tables widen the page but are exempt data tables | **Verified — no issue observed** — Step 2C (2026-11-30): no content lost at 320 px; one unbroken string widens pages to 325 px (negligible) | `A11Y-NITA-015`, `016`; `SEO-NITA-022`, `UX-NITA-017`, `019`, `021`, `023` |
| 1.4.11 | AA | Non-text Contrast | Scripted + review | Computed colors of input borders, icons, focus indicators, carousel dots; review. | In progress — Step 2C (2026-11-30): every form field boundary at least 3:1; carousel controls and focus indicators pending (Step 2 part D) | In progress — Step 2C (2026-11-30): field boundaries 5.94:1, calculator ring black; focus indicators pending | — |
| 1.4.12 | AA | Text Spacing | Scripted + review | Inject the WCAG spacing values; detect clipped or overlapping text. | **Finding recorded** — `A11Y-NITA-017` (intro banner hides 48–316 px on 10 pages) | **Verified — no issue observed** — Step 2C (2026-11-30): no text hidden with WCAG spacing | `A11Y-NITA-017`, `UX-NITA-018` |
| 1.4.13 | AA | Content on Hover or Focus | Manual | Menus, dropdowns, tooltips, language switcher: dismissible, hoverable, persistent. | Not assessed | Not assessed | — |
| 2.1.1 | A | Keyboard | Scripted + review | Tab traversal: reachable versus interactive elements; operate widgets with keys. | Not assessed | Not assessed | — |
| 2.1.2 | A | No Keyboard Trap | Scripted + review | Tab and Shift+Tab traversal detects stuck focus; confirm in modals and embeds. | Not assessed | Not assessed | — |
| 2.1.4 | A | Character Key Shortcuts | Manual | Check for single-key shortcuts in page scripts; likely not applicable. | Not assessed | Not assessed | — |
| 2.2.1 | A | Timing Adjustable | Manual | Check forms and sessions for time limits; likely not applicable. | Not assessed | Not assessed | — |
| 2.2.2 | A | Pause, Stop, Hide | Scripted + review | Detect moving or auto-updating content; UX verified no carousel autoplay. | Not assessed | Not assessed | UX homepage row 4 |
| 2.3.1 | A | Three Flashes or Below Threshold | Manual | Visual check of animations and videos. | Not assessed | Not assessed | — |
| 2.4.1 | A | Bypass Blocks | Automated | Axe `bypass` and landmark rules; confirm the skip link works with the keyboard. | **Verified — no issue observed** — Step 2B (2026-11-30): a heading marks the start of content on every page; no skip link and misplaced landmarks recorded as an improvement in `A11Y-NITA-011` | **Verified — no issue observed** — Step 2B (2026-11-30): headings mark the content; no skip link or main landmark (`A11Y-MTB-006`) | `A11Y-NITA-011`, `A11Y-MTB-006` |
| 2.4.2 | A | Page Titled | Automated | Titles from the SEO crawl; review whether each describes the page. | **Finding recorded** (SEO) — Step 2B (2026-11-30): every page has a title; tag archives share one title that does not name the topic (`SEO-NITA-001`); slogan titles in `SEO-NITA-011` | **Verified — no issue observed** — Step 2B (2026-11-30): titles state each page's purpose; truncation in `SEO-MTB-002` | `SEO-NITA-001`, `SEO-NITA-010`, `SEO-NITA-011`, `SEO-MTB-002` |
| 2.4.3 | A | Focus Order | Scripted + review; AT | Focus sequence with screenshots; menus, modals, and mobile menu. | In progress | **Finding recorded** — `A11Y-MTB-002` (two focus stops per menu item); full traversal pending | `A11Y-MTB-002` |
| 2.4.4 | A | Link Purpose (In Context) | Scripted + review | Anchor texts from the SEO link graph; axe `link-name`; review of generic or repeated texts. | **Finding recorded** — `A11Y-NITA-003`; other “Learn more” links follow a topic heading (H80) | **Finding recorded** — `A11Y-MTB-005` | `A11Y-NITA-003`, `A11Y-MTB-005` |
| 2.4.5 | AA | Multiple Ways | Manual | Navigation, search (hidden below the wide-screen breakpoint), sitemap, related links. | Not assessed | Not assessed | — |
| 2.4.6 | AA | Headings and Labels | Scripted + review; AT | Heading outlines and form labels; review whether they describe topic or purpose. | **Finding recorded** — `A11Y-NITA-009`, `A11Y-NITA-010`; form labels in `A11Y-NITA-001` | **Finding recorded** — `A11Y-MTB-006`; calculator labels in `A11Y-MTB-001` | `A11Y-NITA-009`, `010`; `A11Y-MTB-001`, `006`; `SEO-MTB-003`; AEO Step 3 part C |
| 2.4.7 | AA | Focus Visible | Scripted + review | Screenshot and style comparison at every focus stop. | Not assessed | Not assessed | `UX-NITA-013` (hover only) |
| 2.5.1 | A | Pointer Gestures | Manual | Check carousel, maps, and sliders for path or multipoint gestures without a single-pointer alternative. | Not assessed | Not assessed | — |
| 2.5.2 | A | Pointer Cancellation | Manual | Check custom controls that act on pointer down. | Not assessed | Not assessed | — |
| 2.5.3 | A | Label in Name | Scripted + review | Compare visible label text with the accessible name of buttons, links, and fields. | **Finding recorded** — `A11Y-NITA-005`, `A11Y-NITA-007`; no other mismatch in the scripted comparison | **Verified — no issue observed** — Step 2B (2026-11-30): no mismatch between visible text and computed name | `A11Y-NITA-005`, `A11Y-NITA-007` |
| 2.5.4 | A | Motion Actuation | Manual | Likely not applicable; confirm no motion-triggered functions. | Not assessed | Not assessed | — |
| 3.1.1 | A | Language of Page | Automated | Axe `html-has-lang` and `html-lang-valid`; check `lang` after a Weglot language change. | **Verified — no issue observed** — Step 2B (2026-11-30): `lang="en"` on all 24 pages; `lang` follows a Weglot change (es, pl, ar); `dir` stays empty in Arabic (`UX-NITA-006`) | **Verified — no issue observed** — Step 2B (2026-11-30): `lang="en"` on all four pages | `UX-NITA-006` |
| 3.1.2 | A | Language of Parts | Scripted + review | Detect passages and links in other languages (for example Spanish brochure links) without `lang`. | **Verified — no issue observed** — Step 2B (2026-11-30): no unmarked passage in another language in the English pages (word-pattern search); language options carry `lang`. In translated views the untranslated homepage slide is not marked `lang="en"` (resolved by fixing `UX-NITA-002`) | **Verified — no issue observed** — Step 2B (2026-11-30): same search | `UX-NITA-002` |
| 3.2.1 | A | On Focus | Scripted + review | Tab traversal detects navigation, pop-ups, or focus moves triggered by focus alone. | Not assessed | Not assessed | — |
| 3.2.2 | A | On Input | Manual | Quick Links dropdown, map selectors, language switcher, form fields: changes of context without warning. | Not assessed | Not assessed | `UX-NITA-012` (automatic translation) |
| 3.2.3 | AA | Consistent Navigation | Automated | Compare header, menu, and footer link order across the sample pages. | **Verified — no issue observed** — Step 2B (2026-11-30): same 95 global navigation links in the same order on all 24 pages; footer identical where the footer form appears | **Verified — no issue observed** — Step 2B (2026-11-30): navigation and footer identical on all four pages | — |
| 3.2.4 | AA | Consistent Identification | Scripted + review | Compare names of repeated controls and icons across pages. | **Verified — no issue observed** — Step 2B (2026-11-30): navigation, search, and switcher names consistent; the blog appears as “On Track” and “Connections Blog” in page content (`UX-NITA-027`) | **Verified — no issue observed** — Step 2B (2026-11-30) | `UX-NITA-027` |
| 3.3.1 | A | Error Identification | Manual | Empty and invalid values in each form; no valid submission. | Not assessed | Not assessed | — |
| 3.3.2 | A | Labels or Instructions | Automated | Axe label rules; review required-field and format instructions. | In progress — Step 2B (2026-11-30): labels connected except `A11Y-NITA-001` and `A11Y-NITA-007`; instructions and required-field cues reviewed in Step 3 part B | In progress — Step 2B (2026-11-30): contact form labeled; calculator in `A11Y-MTB-001` | `A11Y-NITA-001`, `007`; `A11Y-MTB-001` |
| 3.3.3 | AA | Error Suggestion | Manual | As 3.3.1: whether errors explain how to correct the input. | Not assessed | Not assessed | — |
| 3.3.4 | AA | Error Prevention (Legal, Financial, Data) | Manual | Confirm whether any form creates a legal or financial commitment; likely not applicable. | Not assessed | Not assessed | — |
| 4.1.1 | A | Parsing | — | Not applicable for HTML content per the W3C note in WCAG 2.1; markup problems that affect users are assessed under 1.3.1 and 4.1.2. | Not applicable | Not applicable | — |
| 4.1.2 | A | Name, Role, Value | Scripted + review; AT | Axe ARIA and name rules; accessibility-tree snapshots of each custom widget; VoiceOver confirmation. | **Finding recorded** — `A11Y-NITA-001`, `003`, `006`, `007`; widgets pending | **Finding recorded** — `A11Y-MTB-001`, `A11Y-MTB-002`; widgets pending | `A11Y-NITA-001`, `003`, `006`, `007`; `A11Y-MTB-001`, `002` |
| 4.1.3 | AA | Status Messages | Manual; AT | Form errors and confirmations, calculator results, search results: announced without moving focus. | Not assessed | Not assessed | — |

Totals: 9 Automated, 21 Scripted + review, 19 Manual, 1 Not applicable.

## Incoming observations from other sections

Observations recorded elsewhere that this review must assess against WCAG. Each is resolved by citing the existing finding, recording an accessibility finding for the part not covered, or recording a no-issue result.

| Source | Observation | Criteria to assess | Status |
| --- | --- | --- | --- |
| [AEO Step 3 part C](../../../evidence/aeo/2026-11-26/step3c/README.md) | 16 extra H1s on 10 pages; 5 empty headings on 3 pages; 7 skipped levels on 5 pages; 146 H2s on Meeting Materials (84 are link labels); ADA Paratransit content under the taxi heading | 1.3.1, 2.4.6 | Assessed in Step 2 part B: `A11Y-NITA-009` (Meeting Materials), `A11Y-NITA-010` (other pages in the sample). Section 5310 and the paratransit/taxi grouping are outside the 24-page sample; recorded here as context. |
| AEO Step 3 part C | 4 fare tables and 3 Program of Projects tables use ordinary cells for the header row; 6 tables used for layout | 1.3.1 | Assessed in Step 2 part B: `A11Y-NITA-008`. Ride Safe layout tables are exposed as layout tables (no issue); the two budget layout tables are exposed as data tables without headers (minor, no separate finding). |
| AEO Step 3 part C | Steps as numbered blocks or typed numbers, not lists; FAQ questions as bold paragraphs | 1.3.1 | Assessed in Step 2 part B: the step numbers are part of the text, so order is not lost (no finding); bold FAQ questions are read as ordinary text, a minor loss of structure noted with `A11Y-NITA-010`. |
| AEO Step 3 part C | My Transit Benefit: H3 slogan subtitles; calculator field labels marked as H3s | 1.3.1, 2.4.6, 3.3.2 | Assessed: `A11Y-MTB-006` (slogans), `A11Y-MTB-001` (calculator labels). |
| [SEO image alt review](../../../evidence/public-technical/2026-11-20/image-alt-review.csv) | File-name alt text, footer logo and social links labeled “RTA”, menu icons with text alternatives next to visible labels | 1.1.1, 2.4.4 | Not assessed |
| [SEO multiple H1s](../../../evidence/public-technical/2026-11-24/rendered-review/nita-multiple-h1.csv) | 18 core pages use an H1 for a secondary block | 1.3.1, 2.4.6 | Assessed in Step 2 part B: `A11Y-NITA-010` (8 of the 24 sample pages). |
| [SEO mobile review](../../../evidence/public-technical/2026-11-24/mobile-review/README.md) | 11.2 px reCAPTCHA text; breadcrumb and category links 21–22 px tall; 16×16 px checkboxes; language switcher covers text while scrolling | 1.4.4, 1.4.10; target size as a WCAG 2.2 observation | Assessed in Step 2 part C: no text lost at 200% except `A11Y-NITA-015`; the reCAPTCHA notice (11.2 px) scales with zoom (no 1.4.4 issue); target sizes remain a WCAG 2.2 observation; the fixed language switcher overlaps text while scrolling (observation, to check with the keyboard in Step 2 part D). |
| SEO, UX | Tables wider than the phone screen; projects table clipped with no scroll (`SEO-NITA-022`, `UX-NITA-019`, `UX-NITA-021`); footer overflow at tablet widths (`UX-NITA-017`) | 1.4.10 | Assessed in Step 2 part C: `A11Y-NITA-015` (content cut off), `A11Y-NITA-016` (footer row); fare tables are exempt data tables. |
| UX | Intro banner hides overflowing text (`UX-NITA-018`) | 1.4.4, 1.4.12 | Assessed in Step 2 part C: `A11Y-NITA-017` (text spacing). |
| UX | Buttons have no hover feedback (`UX-NITA-013`) | 2.4.7 (focus), 1.4.11 | Button boundaries not needed (text identifies them); focus checked in Step 2 part D. |
| UX, SEO | Right-to-left layout not mirrored, `dir` empty (`UX-NITA-006`); automatic translation (`UX-NITA-012`); translations only in the browser (`SEO-NITA-021`) | 3.1.1, 3.1.2, 3.2.2 | 3.1.1 and 3.1.2 assessed in Step 2 part B (page `lang` updates; no new finding); automatic switching (3.2.2) pending in Step 3 part A. |
| UX | Trip planner opens Google Maps in the same tab without warning (`UX-NITA-008`) | 3.2.2 (submission is an expected change; confirm), 2.4.4 | Not assessed |
| AEO | Rider PDFs to be reissued with the NITA name (`AEO-NITA-002`) | Document accessibility | Not assessed |
| UX (added 2026-11-29) | Mega-menu sub-page links styled like description text, with no visible link cue (`UX-NITA-022`) | 1.4.1, 2.4.4 | Not assessed |
| UX (added 2026-11-29) | Ride Safe App hero H1 clipped off-screen at mobile and tablet widths (fixed 72 px text, `UX-NITA-023`) | 1.4.10, 1.4.4 | Assessed in Step 2 part C: confirmed at 320 px, included in `A11Y-NITA-015`. |
| UX (added 2026-11-29) | “Text 312.313.9015” buttons are `tel:` links (`UX-NITA-029`) | 2.4.4, 2.5.3 (label versus action) | Not assessed |
| UX (added 2026-11-29) | Tag archive H1 “Connections Blog” does not name the tag (`UX-NITA-027`, `SEO-NITA-001`) | 2.4.2, 2.4.6 | Assessed in Step 2 part B: 2.4.2 recorded through `SEO-NITA-001`. Step 2 part C found the tag name is present in the breadcrumb but all archive text is white on white (`A11Y-NITA-013`); share with the UX review. |
| UX (added 2026-11-29) | Meeting Materials filter reloads the page and returns to the top (`UX-NITA-026`) | 3.2.2, 2.4.3 | Not assessed |
| UX My Transit Benefit (added 2026-11-29) | Logo accessible name “Regional Transportation Authority”; footer social links “RTA on Facebook” and similar (UX report, limitations note) | 1.1.1, 2.4.4 | Confirmed in the Step 2 part A keyboard test; assess in Step 3 part C with `SEO-MTB-005` |
| UX My Transit Benefit (added 2026-11-29) | Embedded ArcGIS map never loads at mobile width (`UX-MTB-001`) | 1.1.1 (text alternative for the map), 1.4.10 | Not assessed |
| UX My Transit Benefit (added 2026-11-29) | White hero caption loses its dark background between about 861 and 1023 px (`UX-MTB-002`) | 1.4.3, 1.4.10 | Assessed in Step 2 part C: `A11Y-MTB-007`. |

## Evidence and review log

| Date | Website | Control(s) reviewed | Method / evidence | Reviewer notes or follow-up |
| --- | --- | --- | --- | --- |
| 2026-11-27 | Both websites | Plan and matrix | [Work plan](accessibility-audit-plan.md); this matrix | Drafted the plan, page and component scope, journeys, document scope, and the per-criterion method classes. Checked local tools: Chrome 158, Node.js 24, Java 17, and `pdfinfo` 24.11.0 installed; axe-core, Playwright, and veraPDF not installed at that point. Confirmed the 2026-04-20 extension of the Title II compliance dates in the Federal Register. |
| 2026-11-27 | Both websites | Tooling (Step 1 item 2) | [`tools/accessibility/`](../../../tools/accessibility/README.md) | Team approved the install. axe-core 4.14.1, @axe-core/playwright 4.14.1, and Playwright 1.65.1 installed, using Chrome 158.0.8127.88. Smoke test of `axe-scan.mjs` on both homepages ran without errors; results are not used as evidence (Step 2 part A reruns them). |
| 2026-11-27 | Both websites | Documents (early signal) | `pdfinfo` 24.11.0 on the nine PDFs saved in the AEO evidence | Four untagged: permit replacement application, Spanish Reduced Fare and Ride Free brochures, transit benefit set-up guide. Not a finding until Step 2 part E. |
| 2026-11-30 | Both websites | Step 1 decisions and site reports | This matrix; [work plan](accessibility-audit-plan.md#open-decisions-for-the-team); [NITA report](nita-illinois-gov.md); [My Transit Benefit report](mytransitbenefit-com.md) | Team decisions: page sample aligned with the 23-page UX scope plus the SEO press release (24 NITA, 4 My Transit Benefit); sweep of 75 core pages plus about 20 posts and press releases; documents by machine checks only, with veraPDF (installed with Homebrew, package 1.30.4, binary reports 1.30.0); VoiceOver session by Fernando on macOS Safari and iPhone. Site reports updated to the guide structure. New UX observations added to Incoming observations. Step 1 closed. |
| 2026-11-30 | Both websites | Step 2 part A: rule-based scan | [Step 2 part A evidence](../../../evidence/accessibility/2026-11-30/step2a/README.md) | Axe-core 4.14.1 on 28 sample pages (desktop and mobile) and 72 sweep pages (desktop); three sweep pages rescanned after a network-idle timeout. Every violation group confirmed on a live page with computed styles, HTML, and screenshots; MTB header menu also tested with the keyboard. Added `A11Y-NITA-001` to `006` and `A11Y-MTB-001` to `003`. Third-party embed issues (YouTube player, ArcGIS app) recorded separately. “Needs review” items assigned to Step 2 part C and Step 3. |
| 2026-11-30 | Both websites | Step 2 part B: structure and semantics | [Step 2 part B evidence](../../../evidence/accessibility/2026-11-30/step2b/README.md) | Read Chrome's computed accessibility tree for the 28 sample pages and joined it with DOM facts; opened accordion tables; tested page language after Weglot changes; read the contact forms' raw HTML. Added `A11Y-NITA-007` to `012` and `A11Y-MTB-004` to `006`. Verified page language, language of parts, consistent navigation and identification, and label in name (My Transit Benefit). Incoming AEO, SEO, and UX heading and table observations assessed. |
| 2026-11-30 | Both websites | Step 2 part C: visual adaptation and contrast | [Step 2 part C evidence](../../../evidence/accessibility/2026-11-30/step2c/README.md) | Rendered the 28 sample pages at 1280, 640 at 200% scale, 320, 812 landscape, and with WCAG text spacing; corrected a first run that measured overflow against Chrome's widened mobile viewport. Pixel-sampled 162 contrast cases axe could not decide; checked all 78 tag archives; typed into the newsletter fields; measured field borders and link styling; reviewed 131 content images. Added `A11Y-NITA-013` to `018` and `A11Y-MTB-007`. Verified orientation, images of text, use of color, and field boundary contrast. |

## Related reports

- [NITA accessibility report](nita-illinois-gov.md)
- [My Transit Benefit accessibility report](mytransitbenefit-com.md)
- [Accessibility work plan](accessibility-audit-plan.md)
