# Accessibility & ADA Audit Work Plan — NITA websites

## Purpose and governing scope

This work plan operationalizes the accessibility scope in [`docs/project-overview.md`](../../project-overview.md#21-ada-compliance--digital-accessibility). That proposal is the source of truth for what the client was told would be reviewed. The accessibility assessment covers both [nita.illinois.gov](https://nita.illinois.gov/) and [mytransitbenefit.com](https://www.mytransitbenefit.com/) and includes:

1. Evaluation against WCAG 2.1 Level AA.
2. Navigation, keyboard accessibility, and screen reader compatibility.
3. Color contrast, typography, and visual accessibility.
4. Images, alternative text, links, forms, and interactive elements.
5. Semantic HTML structure and accessibility attributes.
6. Accessibility issues across desktop and mobile experiences.
7. Potential compliance risks related to ADA Title II requirements, with special attention to critical issues that may need immediate remediation.

The proposal calls for automated tools plus manual review of representative pages, templates, and interactions. It excludes a complete page-by-page certification and exhaustive testing of every interaction, and it is not a legal certification or a guarantee of ADA compliance. Findings are classified by severity and impact so that DHD and NITA can prioritize corrective actions.

The work is organized in four **steps** (Step 1–4), mirroring the [SEO](../02-seo/seo-audit-plan.md), [AEO](../03-aeo/aeo-audit-plan.md), and [GEO](../04-geo/geo-audit-plan.md) work plans. They are internal to this workstream and are distinct from the three project phases in the proposal.

## ADA Title II context and how the audit frames it

The Department of Justice's 2024 rule on web and mobile app accessibility for state and local governments (28 CFR part 35, subpart H) adopts WCAG 2.1 Level AA as the technical standard. An interim final rule published on 2026-04-20 extended the compliance dates: to 2027-04-26 for public entities with a total population of 50,000 or more, and to 2028-04-26 for smaller entities and special district governments ([Federal Register, 2026-04-20](https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web)). The technical standard did not change. Re-check the rule's status at Step 4, because the extension was open to public comment. **Checked again on 2026-12-01** ([evidence](../../../evidence/accessibility/2026-12-01/step4d/README.md)): no later rule in the Federal Register, and 28 CFR 35.200 unchanged since 2026-04-20, so the dates and the standard above still apply. Check again before the final report is delivered.

How the audit uses this context:

- **Which date applies to NITA, and whether a rule exception applies to any content, are legal determinations outside this audit.** The plan records both dates and does not choose one.
- The rule lists exceptions, for example archived web content, preexisting conventional electronic documents that are not currently used to apply for or access a service, and some third-party content. The audit records the facts that matter for those questions (for example, whether RTA-era posts sit in a clearly identified archive, and whether a PDF is an application form currently in use) and leaves the conclusion to NITA's counsel.
- Findings report WCAG 2.1 AA evidence and describe **potential compliance risk**; they never state that a page is or is not compliant ([authoring guide, sections 1 and 6](../authoring-guide.md#6-section-specific-guidance)).
- WCAG 2.2 criteria are not part of the agreed standard. Where a WCAG 2.2 criterion (for example 2.5.8 Target Size, Minimum) helps explain a usability barrier, record it as an observation or best practice, not as a WCAG 2.1 AA failure.

## Boundaries with the other sections

Accessibility owns the WCAG success criteria. Other sections have already recorded observations that touch them; this section assesses each against WCAG and cross-references, instead of duplicating, the existing finding:

| Topic | Already recorded in | Accessibility use |
| --- | --- | --- |
| Alternative text that repeats file names; footer logo labeled “RTA” | SEO (`SEO-NITA-017`, `SEO-MTB-005`), from [`image-alt-review.csv`](../../../evidence/public-technical/2026-11-20/image-alt-review.csv) | Assess against 1.1.1 for screen-reader users. Record an accessibility finding only for what SEO does not cover (for example, functional images in links, decorative images that are announced); otherwise cite the SEO ID. |
| Page titles (“Home”, slogans) and multiple H1s | SEO (`SEO-NITA-010`, `SEO-NITA-011`, `SEO-MTB-003`; [`nita-multiple-h1.csv`](../../../evidence/public-technical/2026-11-24/rendered-review/nita-multiple-h1.csv)) | Assess against 2.4.2 and 2.4.6. |
| Heading levels, empty headings, table header cells, numbered steps, FAQ markup | AEO Step 3 part C, explicitly passed to accessibility ([`step3c/README.md`](../../../evidence/aeo/2026-11-26/step3c/README.md)) | Assess against 1.3.1 and 2.4.6; for example the 146 H2s on Meeting Materials and the five H1s on Section 5310. |
| Text size, link and checkbox target size, language switcher covering text | SEO mobile review ([`mobile-review/README.md`](../../../evidence/public-technical/2026-11-24/mobile-review/README.md)) | Assess against 1.4.4 and 1.4.10; target size is a WCAG 2.2 observation only. |
| Fare tables and projects table wider than a phone screen, clipped content | UX (`UX-NITA-019`, `UX-NITA-021`) | Assess against 1.4.10, applying the exception for content that needs two-dimensional layout, such as data tables. Clipped content with no way to scroll to it is not covered by that exception. |
| Intro banner that hides overflowing text | UX (`UX-NITA-018`) | Assess against 1.4.4 and 1.4.12. |
| Buttons without hover feedback | UX (`UX-NITA-013`) | Check focus visibility separately (2.4.7); hover alone is not a WCAG 2.1 AA criterion. |
| Translations: right-to-left layout, automatic switching, untranslated slide | UX (`UX-NITA-002`, `UX-NITA-006`, `UX-NITA-012`), SEO (`SEO-NITA-021`) | Check whether the page `lang` changes with the language (3.1.1) and whether parts in another language are marked (3.1.2). |
| Accessible-features video has captions | UX matrix (Accessible transit, row 2) | Reuse as 1.2.2 evidence for that video; other media still need checking. |
| Rider PDFs to be reissued with the NITA name | AEO (`AEO-NITA-002`) | Assess the same PDFs for document accessibility so a reissue can fix both. |

Usability effects that go beyond a WCAG criterion stay in UX ([UX work plan](../05-ux/ux-audit-plan.md#relationship-to-other-sections)).

## Agreed access boundary

The audit uses publicly accessible pages, documents, and open tools, with no CMS, source code, hosting, analytics, or user research (project decision, 2026-11-19). Consequences:

- Accessibility features that exist only in the CMS (for example a required alternative-text field) can be recommended but not verified.
- Forms are tested only up to client-side validation, with empty or clearly invalid values. **No form is submitted with valid data**, because that would send a real message or public comment to NITA. Server-side error messages and confirmation messages are **Not verifiable in public scope** unless they appear without sending.
- Testing with people with disabilities is outside scope. Screen reader checks by the team show how the content behaves with one assistive technology on one date; they do not represent every user or assistive technology.
- Services that the websites link to but do not host (Ventra, Google Maps, ArcGIS, YouTube, the transit benefit account portal) are noted when a journey depends on them, but not audited.

## Can the checks be automated as in SEO?

Short answer: **about three-fifths of the WCAG 2.1 AA criteria can be checked mostly by scripts, as in SEO; the rest need someone to operate the pages, which Claude can do in a browser in the same AI-assisted way as SEO Step 3 and UX. Only screen reader behavior needs a person with an assistive technology. No paid tool is needed.**

The per-criterion classification is in the [review matrix](accessibility-review-matrix.md#wcag-21-level-aa-coverage). Summary of the 50 Level A and AA criteria:

| Method class | Meaning | Criteria |
| --- | --- | --- |
| **Automated** | A rule engine or script detects failures reliably across many pages; the reviewer confirms a sample. | 9 (for example 1.4.3 contrast on solid backgrounds, 2.4.1 bypass blocks, 3.1.1 page language, 3.3.2 labels) |
| **Scripted + review** | Scripts collect the evidence across pages (measurements, screenshots, inventories, focus order); the reviewer judges it. | 21 (for example 1.1.1 alternative text quality, 1.4.10 reflow, 1.4.12 text spacing, 2.1.1 keyboard, 2.4.7 focus visible, 4.1.2 name, role, value) |
| **Manual (browser)** | The reviewer operates the page and judges the result: media, forms and errors, menus on hover, changes of context. Claude can do this with the browser tools; the team reviews conclusions. | 19 (for example the five media criteria, 1.4.13, 3.2.2, 3.3.1, 4.1.3) |
| **Not applicable** | 4.1.1 Parsing: W3C notes that it should be considered always satisfied for HTML content; duplicate-ID and markup problems that affect users are assessed under 1.3.1 and 4.1.2. | 1 |

Three limits apply whatever the class:

1. **A clean automated result is not a pass.** Rule engines check only part of each criterion. A criterion is marked **Verified — no issue observed** only after the review step for its class, within the stated sample.
2. **Screen reader behavior.** Scripts can read the browser's accessibility tree, which is what screen readers receive, and that catches most naming and role problems. How a screen reader actually announces menus, accordions, tabs, live messages, and the language switcher still needs a person listening. The proposal names screen reader compatibility explicitly, so the plan includes a short human session with VoiceOver, which is built into macOS and iOS (Step 3 part D).
3. **Mobile.** Reflow, orientation, and zoom can be scripted in Chromium device emulation, as in the SEO and UX mobile reviews. Touch screen reader behavior is checked by the team with VoiceOver on an iPhone (Step 3 part D); other mobile results come from emulation, and the report says so. TalkBack (Android) is not tested.

## Tools and evidence

| Tool or source | Use | Status, evidence, and limits |
| --- | --- | --- |
| [axe-core](https://github.com/dequelabs/axe-core) (open source, MPL-2.0) run through [Playwright](https://playwright.dev/) (open source, Apache-2.0) with the installed Google Chrome | Rule-based WCAG 2.1 A/AA checks on the rendered page at desktop (1280×800) and mobile (375×812) widths; save violations and “needs review” items as JSON and CSV. | **Installed 2026-11-27** (team approval): axe-core 4.14.1, @axe-core/playwright 4.14.1, Playwright 1.65.1, in [`tools/accessibility/`](../../../tools/accessibility/README.md), driving the installed Chrome 158 (no Playwright browser downloaded). Each run records its versions. Axe reports only what its rules cover. |
| Playwright scripts written for this audit (Node.js 24, installed) | Keyboard traversal (Tab order, focus screenshots, focus style changes, traps, context changes on focus); reflow at 320 CSS px; 200% zoom; text-spacing override; orientation; accessible-name versus visible-label comparison; accessibility-tree snapshots of custom widgets; contrast sampling of text over images. | Same install as above. Shared scripts live in [`tools/accessibility/`](../../../tools/accessibility/README.md); one-off scripts are saved with their evidence, as in SEO. Keyboard events are sent by the browser automation, not a physical keyboard. |
| Built-in Chromium browser in the Claude desktop app | Manual operation of menus, tabs, accordions, carousel, forms, video, language switcher; screenshots. | Already used in SEO, GEO, and UX. Desktop and emulated mobile only. |
| poppler `pdfinfo` 24.11.0 (installed) | Document triage: tagged or not, title, form fields, structure tree (`-struct`). | No language or PDF/UA rule check. A tagged PDF is not necessarily accessible; key documents also need manual review. |
| [veraPDF](https://verapdf.org/) (open source) | PDF/UA-1 machine checks on the key documents. | **Installed 2026-11-30** (team decision) with Homebrew: package 1.30.4; the binary reports veraPDF 1.30.0. Version recorded with each run. Machine checks cover only part of PDF/UA. |
| Python standard library scripts | DOCX checks (headings, alternative text in the XML), result tables, joining axe output with the SEO inventories. | No install. |
| Existing evidence from SEO, AEO, and UX | Image alt inventory, heading outlines, multiple-H1 list, link-text graph, mobile measurements, rendered-versus-raw comparison, PDFs already downloaded. | Snapshots from their review dates; re-check live before citing a changed page. |
| VoiceOver (macOS Safari and iPhone) | Human screen reader session on the key journeys (Step 3 part D). | The team runs it (team decision, 2026-11-30); Claude prepares the script and records results. One assistive technology, one date. |
| WebAIM WAVE (web interface) | Optional cross-check of two or three pages if an axe result is disputed. | Free one page at a time; the WAVE API is paid and is not used. |

Alternatives considered and not used: Screaming Frog's accessibility tab (needs JavaScript rendering, which the free version lacks; see the [SEO plan](../02-seo/seo-audit-plan.md#crawl-baseline-method)); Lighthouse's accessibility score (a subset of axe, already shown in PageSpeed Insights); Pa11y (wraps the same engines); paid platforms such as Siteimprove or the axe DevTools Pro tier (paid subscriptions are excluded by the proposal unless agreed).

Store new evidence in dated folders under `evidence/accessibility/`, each with a README stating method, tool versions, viewport, date, and limits. Keep scripts with their outputs. Reference SEO, AEO, and UX evidence in place; do not copy it. Keep `evidence/crawls/screaming-frog/**` read-only.

## Page, component, and journey scope

Details and per-page reasons are in the [review matrix](accessibility-review-matrix.md#page-level-review-scope).

- **Representative pages (team decision, 2026-11-30):** the 23 NITA pages in the [UX scope](../05-ux/ux-review-matrix.md#nitaillinoisgov) (the 16-page SEO sample without its press release, plus About NITA, Transparency, Ride Safe App, Maintaining and improving the system, Contact, Meeting Materials, Board of Directors, and Pension Committee), the SEO press release for automated and scripted checks only, and the four My Transit Benefit pages: 24 NITA and 4 My Transit Benefit pages, 28 in all. All 28 get the automated and scripted checks at desktop and mobile widths. Aligning with UX makes cross-references direct and adds the Contact form and Meeting Materials, whose 146 headings AEO passed on. The manual review follows the UX approach: test each shared component once, on the page where it is most complete, then spot-check the other pages for content-specific issues (headings, tables, links, images, documents).
- **Automated sweep beyond the sample (agreed 2026-11-30):** the 75 NITA pages that are not blog posts, press releases, tag archives, or paginated listings in the 2026-11-19 baseline, plus a stratified sample of about 20 blog posts and press releases across years. Axe only, desktop width, about one page per second. This shows which issues recur across templates without manual review of every page. A full sweep of all 1,613 pages was not chosen.
- **Shared components:** header and main menu, search, mobile menu, language switcher, homepage carousel, Quick Links dropdown, tabbed sections, accordions, intro banner, data tables, related-posts list, embedded video, footer and footer contact form, trip planner, budget comment form, and, on My Transit Benefit, the header, savings calculator, and Login link.
- **Key journeys** for keyboard and screen reader testing: find a fare; learn about Reduced Fare and Ride Free and open the application; find ADA Paratransit eligibility and how to apply; plan a trip; prepare a public comment on the 2027 budget (up to validation); change the language and use the mobile menu; and, on My Transit Benefit, understand the benefit as an employee, estimate savings as an employer, and reach Login.
- **Documents (team decision, 2026-11-30):** the PDFs and DOCX files that riders use to apply for or understand programs (the rider applications and brochures in English and Spanish, the permit replacement application, the NITA Act summary, the FOIA request form, the transit benefit set-up guide, and the current budget document), about 10 files, checked by machine only: `pdfinfo`, veraPDF PDF/UA-1, and a DOCX script. Manual document review and triage of all 836 linked PDFs were not selected; the report states that machine checks cannot judge reading order, alternative-text quality, or whether tags match the content. Documents are not listed separately in the proposal; they are included because they are part of the pages' content and the Title II rule covers conventional electronic documents.

## Work sequence

Method (team decision for SEO Step 3, 2026-11-24, proposed here for the whole section): the review is AI-assisted. The reviewer (Claude) writes and runs the scripts, operates the pages in the browser, and drafts the findings; the team approves the tooling and scope, runs the VoiceOver session, and reviews each part before the next.

### Step 1 — Scope, tooling, and matrix

1. Agree the open decisions below: tool installation, page sample, the automated sweep, documents, and who runs the VoiceOver session. Done 2026-11-30.
2. Install the approved tools in a project tools folder, record versions, and run a smoke test on one page.
3. Update the two site reports to the [authoring guide structure](../authoring-guide.md#2-standard-section-structure).
4. Keep the [review matrix](accessibility-review-matrix.md) current: page scope, components, journeys, proposal-area controls, and the per-criterion table.

**Output:** approved scope and tools, working scripts, updated site reports.

### Step 2 — Automated and scripted checks

Work in parts and review each with the team before the next:

- **(A) Rule-based scan.** Axe on the 22 sample pages at desktop and mobile widths, plus the agreed sweep. Group results by rule, component, and template; separate violations from “needs review” items; confirm each grouped violation on at least one live page.
- **(B) Structure and semantics.** Landmarks, skip link, page language before and after a Weglot language change, titles, heading outlines (reusing AEO and SEO data), lists and tables, link text (reusing the SEO link graph), form labels and `autocomplete`, accessible name versus visible label, and consistency of navigation across pages.
- **(C) Visual adaptation.** Reflow at 320 CSS px, 200% zoom, the WCAG text-spacing override, portrait and landscape, contrast of text over images and of non-text elements (borders, icons, focus indicators), and images of text. Screenshots for every page and condition with a detected problem.
- **(D) Keyboard traversal.** Scripted Tab and Shift+Tab through each sample page: reachable elements compared with interactive elements, focus order, a screenshot and style comparison for every focus stop, traps, and context changes on focus.
- **(E) Documents.** `pdfinfo`, veraPDF PDF/UA-1, and DOCX checks on the key documents.

**Output:** dated evidence folders, grouped results per criterion, matrix statuses, and candidate findings.

Progress: part A completed 2026-11-30 ([evidence](../../../evidence/accessibility/2026-11-30/step2a/README.md); `A11Y-NITA-001` to `006` and `A11Y-MTB-001` to `003` added). The axe script now falls back to the load event plus 5 seconds when a page never reaches network idle. Part B completed 2026-11-30 ([evidence](../../../evidence/accessibility/2026-11-30/step2b/README.md); `A11Y-NITA-007` to `012` and `A11Y-MTB-004` to `006` added), using Chrome's computed accessibility tree rather than axe alone. Part C completed 2026-11-30 ([evidence](../../../evidence/accessibility/2026-11-30/step2c/README.md); `A11Y-NITA-013` to `018` and `A11Y-MTB-007` added): reflow, 200% zoom, text spacing, and landscape renders of the sample, pixel-sampled contrast for text over images and gradients, a contrast check of all 78 tag archives, field-border and link-style measurements, and a review of 131 content images. The first run was repeated after it was found that Chrome's phone emulation widens the viewport to the content width and hid the overflow; reflow is now measured in a desktop browser at 320 px. Part D completed 2026-11-30 ([evidence](../../../evidence/accessibility/2026-11-30/step2d/README.md); `A11Y-NITA-019` to `022` added): Tab traversal of the sample with focus-style comparison, plus targeted tests of the tabbed sections, the carousel, menus that act on change, and the date field. Part E completed 2026-11-30 ([evidence](../../../evidence/accessibility/2026-11-30/step2e/README.md); `A11Y-NITA-023` to `028` and `A11Y-MTB-008` added): `pdfinfo`, veraPDF PDF/UA-1, declared language, and bookmarks on 12 PDFs, and a script check of the FOIA DOCX. The budget page links three PDFs (the budget book and the executive summary in English and Spanish), so all three were checked, for 13 documents in all.

### Step 3 — Manual and assistive-technology review

Work in parts:

- **(A) Interactive components.** Operate each shared component with the keyboard and check its role, name, state, and behavior in the accessibility tree: menus and dropdowns (including content shown on hover or focus), mobile menu, tabs, accordions, carousel, language switcher, video modal, search, trip planner, calculator.
- **(B) Forms and errors.** Footer contact form, budget comment form, trip planner, savings calculator, and search: labels and instructions, required fields, error identification and suggestions with empty or invalid values, status messages. No valid submission.
- **(C) Content.** Alternative text quality and decorative images (with SEO's inventory), media captions and alternatives, sensory instructions, link purpose, language of parts, use of color, and the facts relevant to Title II exceptions (archive labeling, documents in active use).
- **(D) Screen reader session.** The team runs the key journeys with VoiceOver on macOS Safari and on an iPhone, following the [VoiceOver session script](voiceover-session-script.md) (prepared 2026-11-30: 38 Mac steps and 10 iPhone steps, about 3 hours), and notes what is announced. The script includes opening a Spanish rider brochure, to hear how its Arabic language value is handled (`A11Y-NITA-023`); Claude records the results and links them to criteria.

**Output:** accessibility findings for both websites with WCAG references, evidence, priority, and complexity; matrix statuses.

Progress: part A completed 2026-11-30 ([evidence](../../../evidence/accessibility/2026-11-30/step3a/README.md); `A11Y-NITA-029` to `032` and `A11Y-MTB-009` to `011` added, `A11Y-NITA-022` extended). The mobile menus were tested in a desktop browser at 375 px, the layout keyboard users also get when zoomed in; touch screen reader behavior is left to part D. Part B completed 2026-11-30 ([evidence](../../../evidence/accessibility/2026-11-30/step3b/README.md); `A11Y-NITA-033`, `034` and `A11Y-MTB-012`, `013` added). Forms were submitted with the keyboard, empty and with clearly invalid values, while every POST request and off-site navigation was aborted in the browser; only reCAPTCHA's own requests were allowed, so that the forms reached their submit step. Part C completed 2026-11-30 ([evidence](../../../evidence/accessibility/2026-11-30/step3c/README.md); `A11Y-NITA-035` to `037` and `A11Y-MTB-014` added): an image inventory with rule-based classification and visual review, caption tracks for every video, position wording, link text, four incoming UX observations, and the facts relevant to Title II exceptions, now in the [matrix](accessibility-review-matrix.md#facts-relevant-to-title-ii-exceptions).

### Step 4 — Close controls and report recommendations

Same structure as the other sections:

- **(A)** Give every matrix row and every criterion a final status for both websites.
- **(B)** Validate findings against the authoring guide, merge findings with one root cause in a shared component, and order them by priority. Assign **Critical** only where a barrier blocks an essential task (for example, a rider cannot reach ADA Paratransit or reduced-fare application information with a keyboard or a screen reader), and state the basis.
- **(C)** Classify recommendations as template or component fixes, content fixes, document fixes, or items needing a decision from NITA; note dependencies on third parties (Weglot, YouTube, reCAPTCHA, linked services).
- **(D)** Write the Title II risk summary for each website (which barriers are most likely to matter for the 2027 and 2028 compliance dates, without a legal conclusion), re-check the status of the rule, add inputs to the [roadmap](../06-recommendations-and-roadmap.md), and add the “Findings at a glance” table.

**Output:** completed accessibility matrix, site reports, evidence links, Title II risk summary, and roadmap inputs.

Progress: part A completed 2026-12-01 ([evidence](../../../evidence/accessibility/2026-12-01/step4a/README.md)). Every WCAG 2.1 Level A and AA criterion now has a status for both websites. The criteria still open after Step 3 (1.3.2, 1.4.2, 1.4.11, 2.1.4, 2.2.1, 2.2.2, 2.3.1, 2.4.5, 2.5.1, 2.5.2, 2.5.4) were checked with scripts; the carousel's active indicator (1.65:1) was added to `A11Y-NITA-020`. 1.2.3 and 1.2.5 need a viewing of the rider videos with sound, added to the session script (section Q).

Part B completed 2026-12-01 ([evidence](../../../evidence/accessibility/2026-12-01/step4b/README.md)). Every finding passes a scripted format check and was read against the authoring guide. Two overlaps were removed, and shared components with different root causes were cross-referenced rather than merged. `A11Y-NITA-019` remains the only Critical finding, and its basis is stated; seven others that touch essential tasks were considered and kept below Critical, with the reasons recorded. `A11Y-NITA-037` was raised to Medium. Findings are now ordered by impact within each priority.

Part C completed 2026-12-01. Each site report has a “Recommendation types and dependencies” table, the same place SEO and AEO record their recommendation types. Each recommendation is classified as a template or component fix, a content fix, a document fix, or an item needing a decision from NITA, with the platform or third-party code it depends on (Craft CMS, Freeform, reCAPTCHA, Mailchimp, Weglot, fslightbox, YouTube, Vimeo) and what to confirm before acting. Linked services that were not audited (Google Maps, the online permit application, the account portals, Ventra) are listed separately.

Part D completed 2026-12-01 ([evidence](../../../evidence/accessibility/2026-12-01/step4d/README.md)). Each site report has an “ADA Title II risk summary” in its Summary, with no legal conclusion. Its “Findings at a glance” table has a Timing column that matches the [roadmap](../06-recommendations-and-roadmap.md#timing-used-for-the-accessibility-inputs), where the 51 accessibility recommendations were added with the UX items they share a change with. If the earlier compliance date applies, it is less than five months after this review.

## Completion criteria

The accessibility workstream is ready for consolidation when:

- All seven proposal areas and all 50 WCAG 2.1 Level A and AA criteria have a final status for both websites, with evidence or a documented limitation.
- Every automated result used in a finding was confirmed on a live page, and no criterion is marked verified on the basis of a clean tool result alone.
- Desktop and mobile (emulated) are both covered for the sample, and the VoiceOver session on macOS and iPhone is recorded.
- Findings cite WCAG 2.1 success criteria, frame ADA Title II as potential risk, and make no compliance claim.
- Findings cross-reference related SEO, AEO, and UX findings instead of repeating them, and the site reports, matrix, and roadmap are consistent with the authoring guide.

## Open decisions for the team

1. ~~Install axe-core and Playwright.~~ **Decided 2026-11-27: installed** in [`tools/accessibility/`](../../../tools/accessibility/README.md).
2. ~~veraPDF.~~ **Decided 2026-11-30: installed**, for the key documents.
3. ~~Page sample.~~ **Decided 2026-11-30:** align with the 23-page UX scope plus the SEO press release (24 NITA, 4 My Transit Benefit).
4. ~~Automated sweep.~~ **Decided 2026-11-30:** the 75 core pages plus about 20 posts and press releases.
5. ~~Documents.~~ **Decided 2026-11-30:** about 10 key documents, machine checks only (`pdfinfo`, veraPDF, DOCX script); no manual document review and no triage of all 836 PDFs.
6. ~~Screen reader session.~~ **Decided 2026-11-30:** the team, VoiceOver on macOS Safari and on an iPhone.

All Step 1 decisions are closed.

## Current work status — 2026-12-04

- **Section complete (2026-12-04).** The team's final review of both accessibility site reports is finished; the accessibility section is final and ready for the PDF. NITA has 38 findings (1 Critical, 5 High, 18 Medium, 14 Low) and My Transit Benefit 14 (5 Medium, 9 Low). WCAG 1.2.3 and 1.2.5 stay not assessed, because the rider video viewing was not done.
- **VoiceOver results applied (2026-12-04).** The team ran the screen reader session (Step 3 part D) on 2026-12-02 with the [short script](voiceover-session-script-short.md), on macOS Safari and an iPhone ([evidence](../../../evidence/accessibility/2026-12-02/step3d/README.md)). The viewing of the rider videos (V01–V03) was suspended by the team, so WCAG 1.2.3 and 1.2.5 stay not assessed. The team then reviewed both reports (see above).
  - **Priority:** `A11Y-NITA-031` (video lightbox) raised from Medium to High, and to Immediate in the roadmap. `A11Y-NITA-019` (Critical), `A11Y-NITA-023` (High), and `A11Y-MTB-002` (Medium) were reviewed and kept (team decision, 2026-12-04).
  - **Findings updated with the VoiceOver result:** `A11Y-NITA-001`, `019`, `020`, `023`, `030`, `031`, `038`; `A11Y-MTB-001`, `002`, `010` (with the iPhone focus jump, cause not confirmed), `012`. `A11Y-MTB-002` now also lists WCAG 2.1.1 (Safari), so the My Transit Benefit counts are findings under 13 criteria and no issue under 30.
  - **Reports:** review dates, Methods, Summary, Title II summary, Coverage (the screen reader row and “Not assessed”), and Limitations now describe the session and what it did not cover. The items left for the session on 2026-12-03 are closed.
  - **Check:** 38 NITA findings (1 Critical, 5 High, 18 Medium, 14 Low) and 14 My Transit Benefit findings (5 Medium, 9 Low) match the summaries, “Findings at a glance” (order, titles, anchors, priorities, complexity, timing), the recommendation types tables, Coverage, and the roadmap.

## Status as of 2026-12-03

- **Close-out review in progress (2026-12-03).** Both accessibility site reports were adjusted to the structure of the client PDF, with the same criteria applied to SEO, AEO, GEO, and UX ([final deliverable contents](../../../README.md#final-deliverable-contents)); no finding, priority, complexity, or status changed:
  - **Coverage:** a new section in each report states the pages, journeys, and documents reviewed; the proposal's accessibility areas with their findings (each finding listed under every area it belongs to); the WCAG 2.1 result counts; what was not assessed (the VoiceOver session, the rider videos with sound, the documents not in scope); and what cannot be verified publicly.
  - **Summaries:** the “Draft.” label and the paragraphs on Steps 1 to 4 were removed. NITA now opens with the priority counts and five themes (components that do not work with a keyboard, documents used to apply or take part, forms, text people cannot see or read, content processes); My Transit Benefit with the counts and four themes. The paragraphs on recommendation types, positive results, and the legal disclaimer, and the Title II risk summaries, were kept.
  - **Removed from the text that stays in the PDF:** the Control checklist line, the links to the matrix and the work plan in the scope lines and the Title II summary, and the Step references inside sentences (in the NITA findings and in the recommendation sections of both reports). Step labels remain only as link text inside evidence parentheses that the PDF export removes.
  - **AI wording:** “Evidence collection and analysis were AI-assisted; the audit team reviewed each result and the final report.” replaced the sentence that named the AI application.
  - **Left for the VoiceOver session:** the review dates, the VoiceOver mention in Methods, the Limitations line on the session, and the two findings that say a VoiceOver result is still to be confirmed (`A11Y-NITA-023`, `A11Y-MTB-002`). These change with the session's results.
  - **VoiceOver session, short version (2026-12-03):** the team will run the session with a [short script](voiceover-session-script-short.md) (17 steps, about 1 hour 25 minutes) instead of the full one. It keeps the steps that can change a conclusion or priority (the tabs, the Spanish brochures, the carousel, the video lightbox, the trip planner, the My Transit Benefit header, calculator, and contact form, the mobile menu) and the three rider videos for 1.2.3 and 1.2.5, and adds `M39` for the scanned Title VI complaint form (`A11Y-NITA-038`). The full script stays as a reference; steps left out stay unconfirmed by a screen reader.
  - **Check:** 38 NITA findings (1 Critical, 4 High, 19 Medium, 14 Low) and 14 My Transit Benefit findings (5 Medium, 9 Low) match the summaries, “Findings at a glance” (order, titles, anchors, priorities, complexity, timing), the recommendation types tables, Coverage, and the roadmap.

## Status as of 2026-12-01

- Step 1 closed 2026-11-30: all open decisions taken (see above), tools installed (axe-core 4.14.1, Playwright 1.65.1, veraPDF), and both site reports updated to the authoring guide structure. The page sample now matches the 23-page UX scope plus the SEO press release.
- Step 2 part A completed 2026-11-30: axe-core scan of the 28 sample pages at desktop and mobile widths and 72 sweep pages at desktop width; every violation group confirmed on a live page ([evidence](../../../evidence/accessibility/2026-11-30/step2a/README.md)). Approved by the team on 2026-11-30.
- Step 2 part B completed 2026-11-30: landmarks, headings, tables, form labels and input purpose, link text, label in name, page language (including after a Weglot change), and navigation consistency, from Chrome's computed accessibility tree ([evidence](../../../evidence/accessibility/2026-11-30/step2b/README.md)).
- Step 2 part C completed 2026-11-30: reflow, zoom, text spacing, orientation, contrast over images and gradients, non-text contrast, link styling, and images of text ([evidence](../../../evidence/accessibility/2026-11-30/step2c/README.md)). Approved by the team on 2026-11-30.
- Step 2 part D completed 2026-11-30: keyboard traversal, focus visibility, traps, focus order, and changes of context ([evidence](../../../evidence/accessibility/2026-11-30/step2d/README.md)). Approved by the team on 2026-11-30. The first Critical finding, `A11Y-NITA-019`, is the tabbed-section component, which blocks keyboard access to the content of every tab except the first on 9 core pages; the team may want to tell DHD about it before the report. Two results should be shared with the UX review: the tag archives' text is present but white on white (`A11Y-NITA-013`, related to `UX-NITA-027`), and the homepage carousel controls are not focusable (`A11Y-NITA-020`).
- Step 2 part E completed 2026-11-30: machine checks of 12 PDFs and the FOIA DOCX ([evidence](../../../evidence/accessibility/2026-11-30/step2e/README.md)). Approved by the team on 2026-11-30. Two documents are High priority: the Spanish Reduced Fare and Ride Free brochures are untagged and declare Arabic (`ar-SA`) as their language (`A11Y-NITA-023`), and the 300-page proposed 2027 budget book has no usable tags, language, or bookmarks while it is open for public comment until December 4 (`A11Y-NITA-024`). The team may want to tell DHD about the budget book before the comment period ends. The 2026-11-27 early signal (four untagged PDFs) is confirmed.
- Step 3 part A completed 2026-11-30: keyboard and accessibility-tree operation of the menus, mobile menus, language switcher, accordions, video lightbox, pagination, calculators, and the Login drop-down ([evidence](../../../evidence/accessibility/2026-11-30/step3a/README.md)). Approved by the team on 2026-11-30. A recurring pattern: open panels and overlays (desktop menu, mobile menu, video lightbox) do not move or contain focus and do not close with Escape, so keyboard focus ends up hidden behind them.
- Step 3 part B completed 2026-11-30: forms tested with empty and invalid values, nothing sent ([evidence](../../../evidence/accessibility/2026-11-30/step3b/README.md)). Approved by the team on 2026-11-30. The Freeform forms (NITA footer, Contact, and budget comment; My Transit Benefit contact) run no check before sending and do not expose required fields, so their error handling depends on a server response that the audit cannot observe. The team may want to ask DHD to test one submission on a test environment.
- Step 3 part C completed 2026-11-30: alternative text, media captions, position wording, link text, and Title II exception facts ([evidence](../../../evidence/accessibility/2026-11-30/step3c/README.md)). Approved by the team on 2026-11-30. No image on either website is marked decorative, and every video has only automatic captions; both are content-process issues that the CMS and the publishing checklist can prevent.
- Findings so far: `A11Y-NITA-019` (Critical); `A11Y-NITA-001`, `013`, `023`, and `024` (High); `A11Y-NITA-002`, `007`, `008`, `009`, `014`, `015`, `017`, `018`, `020`, `021`, `025`, `029` to `031`, `033`, and `035` to `037` (Medium); `A11Y-NITA-003` to `006`, `010` to `012`, `016`, `022`, `026` to `028`, `032`, and `034` (Low); `A11Y-MTB-001`, `002`, `008`, `010`, and `012` (Medium); `A11Y-MTB-003` to `007`, `009`, `011`, `013`, and `014` (Low).
- Step 3 part D prepared 2026-11-30: the [VoiceOver session script](voiceover-session-script.md) covers journeys J1 to J8 and the findings where screen reader behavior could change a conclusion or priority; section Q (viewing the rider videos with sound, for 1.2.3 and 1.2.5) was added on 2026-12-01. **Postponed by the team on 2026-12-01.** The two results that matter most are whether VoiceOver users can open the tabs (`A11Y-NITA-019`) and how the Arabic language value affects the Spanish brochures (`A11Y-NITA-023`). The reports state that screen reader confirmation is pending.
- Step 4 part A completed 2026-12-01: final status for every criterion ([evidence](../../../evidence/accessibility/2026-12-01/step4a/README.md)). Approved by the team on 2026-12-01. NITA: findings under 23 criteria, 21 verified, 3 not applicable, 1 not verifiable in public scope (1.2.4), 2 pending the video viewing. My Transit Benefit: findings under 12, verified 31, not applicable 7. `A11Y-NITA-020` now also covers the carousel indicator's contrast.
- Step 4 part B completed 2026-12-01: findings validated, overlaps removed, priorities reviewed ([evidence](../../../evidence/accessibility/2026-12-01/step4b/README.md)). Approved by the team on 2026-12-01. All 51 findings pass the format check. One contradiction was corrected (`A11Y-NITA-031` said the accessible-features video has captions; they are automatic only, `036`). Two overlaps were removed (`002`/`013`, `030`/`035`). No findings were merged, because the findings that share a component have different root causes; they now name each other. `A11Y-NITA-037` was raised from Low to Medium, and findings were reordered by impact within each priority. NITA: 1 Critical, 4 High, 18 Medium, 14 Low. My Transit Benefit: 5 Medium, 9 Low.
- Step 4 part C completed 2026-12-01: recommendation types and dependencies in both site reports ([NITA](nita-illinois-gov.md#recommendation-types-and-dependencies), [My Transit Benefit](mytransitbenefit-com.md#recommendation-types-and-dependencies)). Approved by the team on 2026-12-01. NITA: 29 of 37 recommendations are template or component changes, 10 involve content, 6 are documents, and 9 need a NITA decision; 12 depend on platform or third-party code. My Transit Benefit: 13 of 14 are template or component changes, and 2 need a NITA decision.
- Step 4 part D completed 2026-12-01: Title II risk summaries, the rule's status checked again (unchanged), a Timing column in both glance tables, and the accessibility inputs in the [roadmap](../06-recommendations-and-roadmap.md) ([evidence](../../../evidence/accessibility/2026-12-01/step4d/README.md)). Awaiting team review. NITA: 16 Immediate, 19 Short-term, 2 Long-term. My Transit Benefit: 7 Immediate, 7 Short-term.
- Next: the section is ready for consolidation except for the VoiceOver session and the viewing of the rider videos (Step 3 part D, [script](voiceover-session-script.md)). When they run, record the results, update any finding or priority they change, and close 1.2.3 and 1.2.5. Check the rule's status again before the final report is delivered.

- 2026-12-03 (team decision during the GEO close-out): the GEO finding on scanned PDFs (formerly `GEO-NITA-003`) was moved to this section, because its effect on screen reader users is concrete while no GEO answer depended on the files. The board by-laws and the English and Spanish Title VI complaint forms were checked with the Step 2 part E tools ([evidence](../../../evidence/accessibility/2026-12-03/scanned-pdfs/README.md)). New finding `A11Y-NITA-038` (Medium, Low complexity, Short-term): the by-laws and the English complaint form are scans with no text. 1.4.5 Images of Text changed from verified to finding recorded for NITA. The NITA report now has 38 findings; the summary, Title II risk summary, “Findings at a glance”, recommendation types, matrix, and roadmap were updated.

