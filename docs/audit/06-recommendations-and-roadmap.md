# Recommendations and Action Roadmap

> Consolidate and sequence recommendations from both websites after the audit findings are reviewed.

**Status (2026-12-04):** Search Engine Optimization (SEO), Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), User Experience (UX), and accessibility inputs. All five reviews are complete; the accessibility review includes a VoiceOver session on 2026-12-02 on a selection of steps:
- SEO: [NITA report](02-seo/nita-illinois-gov.md), [My Transit Benefit report](02-seo/mytransitbenefit-com.md), [review matrix](02-seo/seo-review-matrix.md);
- AEO: [NITA report](03-aeo/nita-illinois-gov.md), [My Transit Benefit report](03-aeo/mytransitbenefit-com.md), [review matrix](03-aeo/aeo-review-matrix.md);
- GEO: [NITA report](04-geo/nita-illinois-gov.md), [My Transit Benefit report](04-geo/mytransitbenefit-com.md), [review matrix](04-geo/geo-review-matrix.md);
- UX: [NITA report](05-ux/nita-illinois-gov.md), [My Transit Benefit report](05-ux/mytransitbenefit-com.md), [review matrix](05-ux/ux-review-matrix.md);
- Accessibility: [NITA report](01-accessibility-ada/nita-illinois-gov.md), [My Transit Benefit report](01-accessibility-ada/mytransitbenefit-com.md), [review matrix](01-accessibility-ada/accessibility-review-matrix.md).

All five sections have now added their inputs. The roadmap is ready to be consolidated and re-sequenced across sections.

The UX items were cross-checked against the accessibility findings on 2026-12-01. Where both sections recommend the same change, the accessibility row names the UX item (“with `UX-NITA-010`”), so that one change closes both. Each section keeps its own priority until the roadmap is consolidated:
- the tabs (`UX-NITA-010`);
- the mobile menu (`UX-NITA-007`);
- the carousel (`UX-NITA-001`);
- the intro banner (`UX-NITA-018`);
- the footer (`UX-NITA-017`);
- the tables and the Ride Safe heading (`UX-NITA-019`, `UX-NITA-021`, `UX-NITA-023`);
- the tag archives (`UX-NITA-027`);
- the Ride Safe “Text” button (`UX-NITA-029`);
- the newsletter sidebar (`UX-NITA-028`);
- the My Transit Benefit hero caption and calculator (`UX-MTB-002`, `UX-MTB-003`).

## Timing used for the SEO and AEO inputs

These are proposed groupings for planning, not delivery commitments:

- **Immediate:** High-priority items and Medium-priority items with low complexity and no business decision needed, plus corrections to information that riders and the public act on, such as fares, meeting details, contact details, and benefit limits, once the owner confirms the correct value.
- **Short-term:** The remaining Medium-priority items that need a confirmation from NITA first, and Low-priority items with low complexity.
- **Long-term:** Items with medium complexity that need a decision, a template redesign, or work across many historical pages.

Each recommendation's type (technical or editorial) and the confirmation it needs before acting are listed in each site report under “Recommendation types and confirmations”. Where an AEO action changes the same page or template as an SEO action, the two are listed together. New answer passages and any wording that states a rule, fee, date, or contact detail need the program owner's approval before publication.

## Timing used for the accessibility inputs

The accessibility inputs use the same three groups, applied as follows:

- **Immediate:**
  - Critical and High items;
  - Medium items with low complexity and nothing to decide first;
  - any item that is the same change as an Immediate item in this or another section.
- **Short-term:**
  - the other Medium items, including those that need a decision from NITA or a component rebuild;
  - Low items with low complexity.
- **Long-term:** work across every existing image or page, or a change to the shared page layout.

Each recommendation's type (template or component, content, document, or NITA decision) and its third-party dependencies are listed in each accessibility site report under “Recommendation types and dependencies”.

The ADA Title II rule's compliance dates were checked again on 2026-12-01. They are 2027-04-26 for public entities with a total population of 50,000 or more, and 2028-04-26 for smaller entities and special district governments. If the earlier date applies, it is less than five months away. Which date applies is a legal question for NITA's counsel ([Title II risk summary](01-accessibility-ada/nita-illinois-gov.md#ada-title-ii-risk-summary)).

## Timing used for the GEO inputs

The GEO inputs use the same three groups and rules as the SEO and AEO inputs. In addition:

- **Third-party changes:** a recommendation that only another owner can carry out is placed by when NITA should start the request. Its completion depends on that owner. This applies to the City of Chicago, ward, county, and municipal pages, to Wikidata (`GEO-NITA-004`), and to the CTA and Ventra pages (`GEO-MTB-002`).
- **Shared changes:** where a GEO action is the same change as an SEO, AEO, or accessibility action, it is listed with that action and takes the earlier timing.
- **Classification:** each recommendation's type, owner, and confirmation are listed in each GEO site report under “Recommendation types and confirmations”.
- **No guaranteed outcome:** none of these changes guarantees that AI platforms will cite NITA or stop naming the RTA. The GEO reports describe the evidence and the risk.

## Immediate

- **Server and redirects (nita.illinois.gov):** redirect HTTP to HTTPS on every URL (`SEO-NITA-003`, High).
- **Links and information on current pages (nita.illinois.gov):** fix the broken links on Regional transit system and Paying for your ride (`SEO-NITA-008`), replace the Outlook Safe Links URLs starting with the seven core pages (`SEO-NITA-026`), and correct past dates, the expired registration-site alert, and the conflicting ADA Paratransit call hours (`SEO-NITA-027`).
- **Homepage stability (nita.illinois.gov):** reserve the slider height to fix the desktop layout shift (`SEO-NITA-019`).
- **Shared CMS settings (both websites):** remove `/404` from both sitemaps (`SEO-MTB-001`, `SEO-NITA-007`) and turn off ellipsis truncation of titles and descriptions (`SEO-MTB-002`, `SEO-NITA-012`).
- **My Transit Benefit identity:** correct the organization structured data (`SEO-MTB-004`).
- **Board meetings, before the meeting of 2026-12-10 (nita.illinois.gov):** give the Meeting Materials photo labeled “Oak Park Meeting” an empty alternative text and label the date and location in the card (`AEO-NITA-009`); correct the meeting-day pattern, the start times, the public-comment email link, and the calendar title (`AEO-NITA-003`).
- **FOIA contact details (nita.illinois.gov):** correct the agency name and point the email link to the NITA address once the FOIA officer confirms it (`AEO-NITA-007`); the request form is reissued with the same confirmation.
- **My Transit Benefit limits:** state the 2026 limits the same way on every page, explain the savings figures, and update the limits each January (`AEO-MTB-001`).
- **Mega-menu link visibility (nita.illinois.gov):** give mega-menu sub-page links a visible affordance distinct from plain card descriptions (`UX-NITA-022`).
- **Mobile table overflow (nita.illinois.gov):** wrap fare-comparison and community-project tables in their own scrollable containers with a visible scroll cue (`UX-NITA-019`, `UX-NITA-021`).
- **Hero carousel and translation (nita.illinois.gov):** fix the hero carousel's layout so translated text doesn't overlap itself or its controls (`UX-NITA-001`); mirror the layout for Arabic/Urdu (`UX-NITA-006`); fix the Polish navigation mistranslation (`UX-NITA-003`).
- **Shared component fixes (nita.illinois.gov):** align the logo's breakpoint with the nav's (`UX-NITA-011`); fix the footer's tablet overflow (`UX-NITA-017`); fix footer icon sizing (`UX-NITA-014`) and field misalignment (`UX-NITA-016`); remove the intro-banner's silent text clipping (`UX-NITA-018`); fix tabbed sections losing their headers on scroll (`UX-NITA-010`); fix the transit-mode gap/misalignment (`UX-NITA-020`); add button hover feedback (`UX-NITA-013`); make the mobile nav menu cover the full screen (`UX-NITA-007`).
- **Page-specific fixes (nita.illinois.gov):** warn before the Trip Planner redirect (`UX-NITA-008`); sort the map dropdowns (`UX-NITA-009`); fix the Ride Safe App's clipped heading (`UX-NITA-023`) and its "Text" button, which opens a phone call instead of a text (`UX-NITA-029`); fill the Contact page's blank gap (`UX-NITA-025`); fix blog tag-archive labeling (`UX-NITA-027`) and the empty newsletter sidebar (`UX-NITA-028`).
- **My Transit Benefit:** fix the hero caption's invisible range (`UX-MTB-002`); correct the Savings Calculator's tax-rate error (`UX-MTB-003`).
- **GEO — rider documents and the fare portal (nita.illinois.gov):**
  - On the Travel Assistance Digital Library, replace or remove the Access documents that describe a pilot that ended on 2025-07-31, and rewrite the page note that calls every document “still accurate” (`GEO-NITA-007`).
  - Link the NITA Fare Programs portal by its own address on the three rider pages and name it in the text (`GEO-NITA-001`). Do this together with the Safe Links replacement (`SEO-NITA-026`) and the single portal name (`AEO-NITA-008`).
- **GEO — My Transit Benefit limits at partner websites:** once the program team confirms the wording, ask CTA and Ventra to correct the $325 and $270 limits and the program name on their transit benefit pages (`GEO-MTB-002`). Do this together with the on-site limit statement (`AEO-MTB-001`).
- **Accessibility — essential rider and public information (nita.illinois.gov):**
  - Rebuild the tabbed-section component (`A11Y-NITA-019`, Critical; with `UX-NITA-010`).
  - Re-export the 2027 budget book, and say on the budget page how to request an accessible format (`A11Y-NITA-024`).
  - Re-export the Spanish rider brochures with tags and Spanish as the language (`A11Y-NITA-023`).
  - Make the video lightbox an accessible dialog, or replace it or embed the video (`A11Y-NITA-031`, High).
  - Fix the FOIA request form when it is reissued (`A11Y-NITA-028`, with `AEO-NITA-007`).
- **Accessibility — shared templates (nita.illinois.gov):**
  - Trip planner: connect the trip planner, map selector, and year filter labels, and announce the trip planner's error (`A11Y-NITA-001`, `034`).
  - Visible text: restore the tag archives' visible text (`A11Y-NITA-013`, with `UX-NITA-027`).
  - Menus: close the desktop menus on Escape and when focus leaves them (`029`).
  - Forms: fix the contact forms' checkbox name and labels (`007`).
  - Headings and tables: table header cells (`008`) and Meeting Materials headings (`009`).
  - Drop-down menus: a Go button on menus that act on change (`021`).
  - Newsletter: the newsletter fields' text and button name (`014`, `005`).
  - Banner and footer: the intro banner and the footer's social row (`017`, `016`, the same changes as `UX-NITA-018` and `UX-NITA-017`).
- **Accessibility — My Transit Benefit:**
  - Label the savings calculator, announce its results, and check its input, together with the tax-rate fix (`A11Y-MTB-001`, `010`, `013`, `UX-MTB-003`).
  - Re-export the set-up guide with tags (`A11Y-MTB-008`).
  - Mark the contact form's required fields and add autofill (`A11Y-MTB-012`, `004`).
  - Keep the hero caption readable (`A11Y-MTB-007`, with `UX-MTB-002`).

## Short-Term

- **Redirect map review with NITA (nita.illinois.gov):** confirm successor pages, then send former RTA paths, the coalition URLs, and removed pages to the matching current page in one step, with HTTPS targets (`SEO-NITA-024`, `SEO-NITA-006`, `SEO-NITA-009`, `SEO-NITA-004`).
- **Titles, headings, and descriptions (both websites):** homepage and core titles in the words people search with, including permit and service names and the RTA-to-NITA change (`SEO-NITA-010`, `SEO-NITA-011`, `SEO-NITA-028`, `SEO-NITA-002`, `SEO-NITA-001`, `SEO-MTB-003`).
- **Sitemap, canonical, and structured data settings (nita.illinois.gov):** `SEO-NITA-015`, `SEO-NITA-005` (after confirming the listings should be indexed), `SEO-NITA-016`.
- **Performance (both websites):** image compression and caching on My Transit Benefit (`SEO-MTB-006`); script loading and slider images on NITA (`SEO-NITA-020`).
- **Answer passages on rider pages (nita.illinois.gov):** add visible passages for fares, the ADA Paratransit application and eligibility, older riders, and trip planning by phone, and move the paratransit accordions into the ADA Paratransit section (`AEO-NITA-001`, `AEO-NITA-004`). Do this together with the corrected call hours (`SEO-NITA-027`), the permit names people search with (`SEO-NITA-028`), and the wide fare tables (`UX-NITA-019`).
- **Rider forms and program names (nita.illinois.gov):** confirm the mailing address and add it to the program page, then reissue the seven rider PDFs with the NITA name (`AEO-NITA-002`); use one name for each permit, the fare portal, and the Access Program (`AEO-NITA-008`).
- **Public and community information (nita.illinois.gov):** a dated NITA Act and sales tax passage with the current rates (`AEO-NITA-005`), and “Who can apply and when” on the three community program pages (`AEO-NITA-006`).
- **My Transit Benefit content:** an opening passage that names the program and NITA, the three product sections, and common questions for employees and employers (`AEO-MTB-002`, `AEO-MTB-003`). Do this together with the H1 rewrite (`SEO-MTB-003`) and the organization markup (`SEO-MTB-004`).
- **Navigation and links (both websites):** parent-page links for menu-only pages and the advisory councils (`SEO-NITA-023`), a direct link from My Transit Benefit to NITA and removal of RTA labels (`SEO-MTB-007`, `SEO-MTB-005`), and the Employers law wording after legal review (`SEO-MTB-008`).
- **GEO — RTA-era documents and third-party pages (nita.illinois.gov):**
  - Keep one URL for each Reduced Fare and Ride Free form, and redirect the duplicate and earlier files (the 2025 flow chart, the 2019 Senior Permit application, and the May 2026 RTA system map).
  - Reissue the most cited Digital Library documents with the NITA name, starting with the Reduced Fare brochure, the ADA Paratransit brochure, and *Your Guide to Travel Independence* (`GEO-NITA-007`). Do this together with the forms reissue (`AEO-NITA-002`, `A11Y-NITA-025`).
  - Send the ready-to-use text to the City of Chicago (CHI 311 first), the 44th Ward, Kane County, SWCCCASE, and St. Charles (`GEO-NITA-009`).
- **GEO — machine-readable signals (nita.illinois.gov):**
  - Rewrite the organization description and add `sameAs`, `areaServed`, and `foundingDate`, and update the RTA Wikidata item under Wikidata's conflict-of-interest guidance (`GEO-NITA-004`, with `SEO-NITA-016`).
  - Add the RTA archive note and markup to posts and press releases dated before 2026-09-01 (`GEO-NITA-008`).
  - Set stored PDF titles when files are exported, starting with board materials (`GEO-NITA-005`, the same checklist as `A11Y-NITA-027`).
  - Rename and declare the blog feed (`GEO-NITA-006`).
- **GEO — data hub (nita.illinois.gov):** review the CloudFront rule with the data hub's owners and decide whether the reports are meant to be public (`GEO-NITA-002`, with the Data Hub redirects in `SEO-NITA-018`).
- **GEO — My Transit Benefit:** redirect the earlier RTA employer guide to the current one (`GEO-MTB-001`).
- **Translation and content gaps (nita.illinois.gov):** investigate why the homepage's first hero slide isn't translated (`UX-NITA-002`); add a homepage section with task-oriented entry points, reusing the existing `/riders` tabbed pattern (`UX-NITA-004`, partial).
- **Meeting Materials filter (nita.illinois.gov):** update the Category/Year filters in place instead of a full page reload (`UX-NITA-026`).
- **Low-priority polish (nita.illinois.gov):** add introductory copy to the Contact page form (`UX-NITA-024`); make the automatic browser-language translation less silent (`UX-NITA-012`); fix the stray duplicate comma in the Spanish footer text (`UX-NITA-015`).
- **My Transit Benefit:** confirm with the ArcGIS provider why the Employers map embed never loads on mobile, then fix (`UX-MTB-001`); fix the mixed "RTA"/"NITA" branding on the prepaid card page as part of the already-planned redesign (`UX-MTB-004`); add clearly named registration links for new employers and employees next to the login buttons (`UX-MTB-006`).
- **Accessibility — after a NITA decision (nita.illinois.gov):**
  - Accommodations: the channel for accommodation requests (`A11Y-NITA-037`).
  - Forms: required fields and checks on the Freeform forms, then autofill (`033`, `012`).
  - Rider applications: fillable or online, in the NITA-name reissue (`025`, with `AEO-NITA-002`).
  - Captions: correcting captions, and live captioning (`036`).
  - Link color: the link color shared by both websites (`002`, `A11Y-MTB-003`).
  - Homepage and Ride Safe App: the carousel (`020`, with `UX-NITA-001`) and the Ride Safe App hero (`018`).
- **Accessibility — components and documents (nita.illinois.gov):**
  - Components:
    - the mobile menu (`030`, with `UX-NITA-007`);
    - table and section reflow (`015`, with `UX-NITA-019`, `UX-NITA-021`, and `UX-NITA-023`);
    - the language switcher through Weglot (`032`);
    - the search and back-to-top buttons (`022`);
    - the breadcrumb and empty links (`004`, `003`);
    - heading levels (`010`);
    - Vimeo titles (`006`).
  - Documents: document titles and a publication checklist (`027`), the budget executive summaries (`026`), and text versions of the scanned by-laws and Title VI complaint form, with another way to file a complaint until then (`038`).
- **Accessibility — My Transit Benefit:**
  - the header buttons, once NITA confirms there are no submenus (`A11Y-MTB-002`);
  - mobile menu focus (`009`);
  - image alternatives and logo names (`014`, with `SEO-MTB-005`);
  - landmarks and headings (`006`, with `SEO-MTB-003`);
  - the Login drop-down (`011`);
  - “Learn More” links (`005`).

## Long-Term

- **Multilingual search (nita.illinois.gov):** decide which translations should be discoverable and serve them on their own URLs (`SEO-NITA-021`).
- **News archive (nita.illinois.gov):** topic-based Related Articles, press-release tags, a shorter path to older content, unique titles and descriptions, and bulk updates of former RTA links (`SEO-NITA-025`, `SEO-NITA-013`, `SEO-NITA-014`, `SEO-NITA-018`).
- **Image alternative text (both websites):** a required alternative-text field and descriptions for content images, coordinated with the accessibility section (`SEO-NITA-017`, `SEO-MTB-005`).
- **Meeting pages (nita.illinois.gov, optional):** if NITA decides to give each board meeting and public hearing its own page, add `Event` markup that matches the page (part of `AEO-NITA-009`); Google showed no events panel for board meeting searches on 2026-11-26.
- **Content governance (nita.illinois.gov):** owners and review dates for time-sensitive content and a publishing check for email-copied links (process parts of `SEO-NITA-027` and `SEO-NITA-026`).
- **GEO — existing PDF titles (nita.illinois.gov):** correct the stored titles and authors of existing PDFs as they are revised, after the export routine in `GEO-NITA-005` is in place.
- **Homepage audience priority (nita.illinois.gov):** confirm with the client which audience the site should prioritize, then give Riders more visual prominence if confirmed (`UX-NITA-005`); if pursued, a guided step-by-step eligibility tool for complex rider programs is a larger, separate effort (`UX-NITA-004`, guided-tool option).
- **My Transit Benefit translation:** confirm with the client whether a sitewide translation layer (matching nita.illinois.gov) is in scope, then evaluate adding one (`UX-MTB-005`).
- **Accessibility — alternative text (nita.illinois.gov):** a CMS alternative-text field with a decorative option, then descriptions, shared components first (`A11Y-NITA-035`, with `SEO-NITA-017`). The logo's “RTA” name and the menu icons can be fixed at once.
- **Accessibility — page layout (nita.illinois.gov):** one main landmark per page and a skip link (`A11Y-NITA-011`). The skip link alone is a small change that can come earlier.

## Prioritized Recommendations

| Recommendation | Website | Priority | Complexity | Suggested Timing |
| --- | --- | --- | --- | --- |
| SEO — Redirect every HTTP URL to HTTPS with a server-level 301; add HSTS after verification. (`SEO-NITA-003`) | nita.illinois.gov | High | Low | Immediate |
| SEO — Fix the Data Portal button and the two Access card links on current pages. (`SEO-NITA-008`) | nita.illinois.gov | Medium | Low | Immediate |
| SEO — Replace the 68 Outlook Safe Links URLs with direct links, core pages first; add a CMS check. (`SEO-NITA-026`) | nita.illinois.gov | Medium | Low | Immediate |
| SEO — Correct past dates, the expired alert, and the conflicting paratransit hours; set review dates for time-sensitive content. (`SEO-NITA-027`) | nita.illinois.gov | Medium | Low to Medium | Immediate |
| SEO — Reserve the homepage slider height so the page does not shift while loading. (`SEO-NITA-019`) | nita.illinois.gov | Medium | Low | Immediate |
| SEO — Remove `/404` from the sitemap and mark it `noindex` (same fix as `SEO-NITA-007`). (`SEO-MTB-001`) | mytransitbenefit.com | Medium | Low | Immediate |
| SEO — Correct the organization structured data (name, type, email). (`SEO-MTB-004`) | mytransitbenefit.com | Medium | Low | Immediate |
| SEO — Rewrite the four titles and turn off ellipsis truncation in the shared CMS setting (with `SEO-NITA-012`). (`SEO-MTB-002`) | mytransitbenefit.com | Medium | Low | Immediate |
| AEO — Give the Meeting Materials photo an empty alternative text and label the meeting date and location in the card. (`AEO-NITA-009`) | nita.illinois.gov | Medium | Low | Immediate |
| AEO — Correct the board meeting pattern, start times, comment email link, and calendar title. (`AEO-NITA-003`) | nita.illinois.gov | Medium | Low | Immediate |
| AEO — Correct the agency name and email link on FOIA after confirming the contact details; reissue the request form. (`AEO-NITA-007`) | nita.illinois.gov | Medium | Low | Immediate |
| AEO — State the 2026 limits the same way on every page and explain the savings figures. (`AEO-MTB-001`) | mytransitbenefit.com | Medium | Low | Immediate |
| GEO — Replace or remove the expired Access documents on the Digital Library and rewrite its page note (reissue of the other documents is Short-term). (`GEO-NITA-007`) | nita.illinois.gov | Medium | Medium | Immediate |
| GEO — Link the fare portal as `fares.nita.illinois.gov` and name it in the text (with `SEO-NITA-026` and `AEO-NITA-008`). (`GEO-NITA-001`) | nita.illinois.gov | Medium | Low | Immediate |
| GEO — Ask CTA and Ventra to correct the limit and program name on their transit benefit pages (third-party; with `AEO-MTB-001`). (`GEO-MTB-002`) | mytransitbenefit.com | Medium | Low | Immediate |
| UX — Rebuild the carousel slide layout so translated text doesn't overlap; test across languages. (`UX-NITA-001`) | nita.illinois.gov | High | Medium | Immediate |
| UX — Set `dir="rtl"` for Arabic/Urdu so layout mirrors correctly. (`UX-NITA-006`) | nita.illinois.gov | High | Medium | Immediate |
| UX — Add a manual Weglot override for "Riders" in Polish; spot-check other labels. (`UX-NITA-003`) | nita.illinois.gov | Medium | Low | Immediate |
| UX — Make the mobile menu panel cover the full viewport height. (`UX-NITA-007`) | nita.illinois.gov | Medium | Low | Immediate |
| UX — Open the Trip Planner's Google Maps result in a new tab, with a warning it leaves the site. (`UX-NITA-008`) | nita.illinois.gov | Medium | Low | Immediate |
| UX — Sort the Neighborhood Maps and Bus Connection Maps dropdowns. (`UX-NITA-009`) | nita.illinois.gov | Medium | Low | Immediate |
| UX — Keep tab headers visible (or switch to accordion) so switching tabs needs no scrolling. (`UX-NITA-010`) | nita.illinois.gov | High | Medium | Immediate |
| UX — Align the logo's breakpoint with the nav's desktop breakpoint. (`UX-NITA-011`) | nita.illinois.gov | High | Low | Immediate |
| UX — Add a hover state to buttons, consistent with nav links. (`UX-NITA-013`) | nita.illinois.gov | Medium | Low | Immediate |
| UX — Give footer contact icons a fixed size. (`UX-NITA-014`) | nita.illinois.gov | Medium | Low | Immediate |
| UX — Give the footer's "Email"/"Home Phone" label pair a shared fixed height. (`UX-NITA-016`) | nita.illinois.gov | Medium | Low | Immediate |
| UX — Fix the footer's three-column overflow at tablet widths. (`UX-NITA-017`) | nita.illinois.gov | High | Medium | Immediate |
| UX — Remove the intro banner's fixed-height/overflow-hidden clipping. (`UX-NITA-018`) | nita.illinois.gov | High | Medium | Immediate |
| UX — Wrap fare comparison tables in a scrollable container with a visible scroll cue. (`UX-NITA-019`) | nita.illinois.gov | High | Medium | Immediate |
| UX — Align columns and remove the gap in the shared transit-mode component. (`UX-NITA-020`) | nita.illinois.gov | Medium | Low | Immediate |
| UX — Wrap project/capital tables in their own scrollable container. (`UX-NITA-021`) | nita.illinois.gov | High | Medium | Immediate |
| UX — Give mega-menu sub-page links a clearly perceptible affordance. (`UX-NITA-022`) | nita.illinois.gov | High | Low | Immediate |
| UX — Replace the fixed `text-7xl` heading class with responsive breakpoints. (`UX-NITA-023`) | nita.illinois.gov | High | Low | Immediate |
| UX — Fill the Contact page's "We're Here to Help" blank gap. (`UX-NITA-025`) | nita.illinois.gov | Medium | Low | Immediate |
| UX — Name the tag on blog tag-archive pages and update the "Connections Blog" heading. (`UX-NITA-027`) | nita.illinois.gov | Medium | Low | Immediate |
| UX — Make the newsletter sidebar sticky, or remove the flex stretch. (`UX-NITA-028`) | nita.illinois.gov | Medium | Low | Immediate |
| UX — Change the Ride Safe App's "Text" button from `tel:` to `sms:`. (`UX-NITA-029`) | nita.illinois.gov | High | Low | Immediate |
| UX — Add the missing `md:` breakpoint to the hero caption's offset. (`UX-MTB-002`) | mytransitbenefit.com | Medium | Low | Immediate |
| UX — Fix the Employee Savings Calculator's tax-rate data error. (`UX-MTB-003`) | mytransitbenefit.com | Medium | Low | Immediate |
| Accessibility — Rebuild the tabbed-section component as accessible tabs, or show the sections openly or as accordions (with `UX-NITA-010`). (`A11Y-NITA-019`) | nita.illinois.gov | Critical | Medium | Immediate |
| Accessibility — Re-export the 2027 budget book with tags, language, title, and bookmarks; say on the page how to request an accessible format. (`A11Y-NITA-024`) | nita.illinois.gov | High | Medium | Immediate |
| Accessibility — Connect the visible labels of the trip planner, map selectors, and year filters to their fields. (`A11Y-NITA-001`) | nita.illinois.gov | High | Low | Immediate |
| Accessibility — Restore visible text on the blog tag archives (with `UX-NITA-027` and `SEO-NITA-001`). (`A11Y-NITA-013`) | nita.illinois.gov | High | Low | Immediate |
| Accessibility — Re-export the Spanish rider brochures with tags and Spanish as the document language. (`A11Y-NITA-023`) | nita.illinois.gov | High | Low | Immediate |
| Accessibility — Make the video lightbox an accessible dialog, or replace it or embed the video. (`A11Y-NITA-031`) | nita.illinois.gov | High | Medium | Immediate |
| Accessibility — Close the open desktop menu panel on Escape and when focus leaves it. (`A11Y-NITA-029`) | nita.illinois.gov | Medium | Low | Immediate |
| Accessibility — Point the contact forms' newsletter checkbox at its visible label, and close and connect the field labels. (`A11Y-NITA-007`) | nita.illinois.gov | Medium | Low | Immediate |
| Accessibility — Mark the header rows of the Metra fare and project tables as header cells. (`A11Y-NITA-008`) | nita.illinois.gov | Medium | Low | Immediate |
| Accessibility — Use one heading per meeting on Meeting Materials and make “Agenda”, “Minutes”, “Slides”, and “Watch” plain link text. (`A11Y-NITA-009`) | nita.illinois.gov | Medium | Low | Immediate |
| Accessibility — Add a Go button to the menus that open a page as soon as an option is chosen. (`A11Y-NITA-021`) | nita.illinois.gov | Medium | Low | Immediate |
| Accessibility — Make text typed into the newsletter fields visible (with `UX-NITA-028`). (`A11Y-NITA-014`) | nita.illinois.gov | Medium | Low | Immediate |
| Accessibility — Let the intro banner grow with its text (same fix as `UX-NITA-018`). (`A11Y-NITA-017`) | nita.illinois.gov | Medium | Low | Immediate |
| Accessibility — Let the footer's social links wrap at narrow widths (with `UX-NITA-017`). (`A11Y-NITA-016`) | nita.illinois.gov | Low | Low | Immediate |
| Accessibility — Announce the trip planner's error and link it to the missing field (with `A11Y-NITA-001`). (`A11Y-NITA-034`) | nita.illinois.gov | Low | Low | Immediate |
| Accessibility — Replace the FOIA form's floating text box and legacy checkboxes and apply heading styles (with `AEO-NITA-007`). (`A11Y-NITA-028`) | nita.illinois.gov | Low | Low | Immediate |
| Accessibility — Name the newsletter button “Subscribe” (with `A11Y-NITA-014`). (`A11Y-NITA-005`) | nita.illinois.gov | Low | Low | Immediate |
| Accessibility — Label the savings calculator fields (with `A11Y-MTB-010` and `013`). (`A11Y-MTB-001`) | mytransitbenefit.com | Medium | Low | Immediate |
| Accessibility — Announce the savings calculator's results in a live region. (`A11Y-MTB-010`) | mytransitbenefit.com | Medium | Low | Immediate |
| Accessibility — Re-export the employer set-up guide with tags, headings, and a title. (`A11Y-MTB-008`) | mytransitbenefit.com | Medium | Low | Immediate |
| Accessibility — Write “required” in the contact form labels, raise the asterisk contrast, and add `required`. (`A11Y-MTB-012`) | mytransitbenefit.com | Medium | Low | Immediate |
| Accessibility — Accept only positive amounts in the calculator and explain invalid entries (with `UX-MTB-003`). (`A11Y-MTB-013`) | mytransitbenefit.com | Low | Low | Immediate |
| Accessibility — Keep the dark band behind the hero caption at every width (same fix as `UX-MTB-002`). (`A11Y-MTB-007`) | mytransitbenefit.com | Low | Low | Immediate |
| Accessibility — Add `autocomplete` to the contact form fields (with `A11Y-MTB-012`). (`A11Y-MTB-004`) | mytransitbenefit.com | Low | Low | Immediate |
| SEO — Confirm successors and redirect former RTA paths to the matching current page; update internal links. (`SEO-NITA-024`) | nita.illinois.gov | Medium | Low | Short-term |
| SEO — Confirm the coalition destination and replace the six-hop redirect chain with one 301. (`SEO-NITA-006`) | nita.illinois.gov | Medium | Low | Short-term |
| SEO — Give the homepage a descriptive title and one stable H1. (`SEO-NITA-010`) | nita.illinois.gov | Medium | Low | Short-term |
| SEO — Rewrite core page titles to lead with the page topic. (`SEO-NITA-011`) | nita.illinois.gov | Medium | Low | Short-term |
| SEO — Compress and resize masthead images, add caching headers, and load the Employers map on demand. (`SEO-MTB-006`) | mytransitbenefit.com | Medium | Low to Medium | Short-term |
| AEO — Add visible fare and ADA Paratransit answer passages; move the paratransit accordions into the ADA Paratransit section. (`AEO-NITA-001`) | nita.illinois.gov | Medium | Low | Short-term |
| AEO — Add answer passages for older riders, paratransit eligibility and trip purpose, and the Travel Information Center; annotate the 2011 FAQ. (`AEO-NITA-004`) | nita.illinois.gov | Medium | Low | Short-term |
| AEO — Confirm the mailing address, then reissue the seven rider PDFs with the NITA name and addresses. (`AEO-NITA-002`) | nita.illinois.gov | Medium | Medium | Short-term |
| AEO — Add a dated NITA Act section and the current sales tax rates; rewrite pre-2026 funding text. (`AEO-NITA-005`) | nita.illinois.gov | Medium | Low | Short-term |
| AEO — Fill the product sections and add common questions on enrollment, the card, unused funds, and fees. (`AEO-MTB-003`) | mytransitbenefit.com | Medium | Low | Short-term |
| SEO — Point legacy document redirects and links to HTTPS URLs (with the `SEO-NITA-003` server work). (`SEO-NITA-004`) | nita.illinois.gov | Low | Low to Medium | Short-term |
| SEO — Remove `/404` from the sitemap and mark it `noindex`. (`SEO-NITA-007`) | nita.illinois.gov | Low | Low | Short-term |
| SEO — Exclude shortcut and placeholder entries from the sitemap. (`SEO-NITA-015`) | nita.illinois.gov | Low | Low | Short-term |
| SEO — Give paginated listings self-referencing canonicals, after confirming they should be indexed. (`SEO-NITA-005`) | nita.illinois.gov | Low | Low | Short-term |
| SEO — Fix broken internal links in historical posts and add confirmed redirects for removed pages. (`SEO-NITA-009`) | nita.illinois.gov | Low | Medium | Short-term |
| SEO — Link menu-only and single-link pages from their parent pages, including the advisory councils. (`SEO-NITA-023`) | nita.illinois.gov | Low | Low to Medium | Short-term |
| SEO — Correct the structured data types, logo, `sameAs`, and press-release breadcrumbs. (`SEO-NITA-016`) | nita.illinois.gov | Low | Low | Short-term |
| SEO — Stop truncating titles and descriptions with an ellipsis (shared CMS setting). (`SEO-NITA-012`) | nita.illinois.gov | Low | Low to Medium | Short-term |
| SEO — Write descriptions for the homepage and the core pages with placeholder text. (`SEO-NITA-002`) | nita.illinois.gov | Low | Low | Short-term |
| SEO — Name the topic in tag archive titles and H1s; replace “Connections Blog”. (`SEO-NITA-001`) | nita.illinois.gov | Low | Low | Short-term |
| SEO — Use permit and service names in rider program titles; note the RTA-to-NITA change (with `SEO-NITA-011`). (`SEO-NITA-028`) | nita.illinois.gov | Low | Low | Short-term |
| SEO — Defer the Weglot script, limit reCAPTCHA to the form, and optimize slider images. (`SEO-NITA-020`) | nita.illinois.gov | Low | Medium | Short-term |
| SEO — Add a direct link to NITA and replace RTA labels and links. (`SEO-MTB-007`) | mytransitbenefit.com | Low | Low | Short-term |
| SEO — Make inner-page H1s name the topic and audience. (`SEO-MTB-003`) | mytransitbenefit.com | Low | Low | Short-term |
| SEO — Correct the logo label and file-name `alt` text. (`SEO-MTB-005`) | mytransitbenefit.com | Low | Low | Short-term |
| SEO — Correct the law name and tense on Employers after legal review. (`SEO-MTB-008`) | mytransitbenefit.com | Low | Low | Short-term |
| AEO — Add “Who can apply and when” to Access to Transit, Community Planning, and Section 5310. (`AEO-NITA-006`) | nita.illinois.gov | Low | Low | Short-term |
| AEO — Use one name for each permit, the fare portal, and the Access Program; fix the Ride Free replacement text. (`AEO-NITA-008`) | nita.illinois.gov | Low | Low | Short-term |
| AEO — Open the homepage and Employees with a short statement of what the program is and who runs it. (`AEO-MTB-002`) | mytransitbenefit.com | Low | Low | Short-term |
| GEO — Send update requests to the City, ward, county, and municipal pages that present the RTA programs as current (third-party). (`GEO-NITA-009`) | nita.illinois.gov | Medium | Medium | Short-term |
| GEO — Review the data hub's CloudFront rule and decide whether the reports should be readable by crawlers (with `SEO-NITA-018`). (`GEO-NITA-002`) | nita.illinois.gov | Medium | Medium | Short-term |
| GEO — Rewrite the organization description and add `sameAs`, `areaServed`, and `foundingDate` (with `SEO-NITA-016`); update the RTA Wikidata item. (`GEO-NITA-004`) | nita.illinois.gov | Low | Low | Short-term |
| GEO — Set stored PDF titles at export and add them to the publication checklist (with `A11Y-NITA-027`); existing files Long-term. (`GEO-NITA-005`) | nita.illinois.gov | Low | Low | Short-term |
| GEO — Show an RTA archive note on posts and press releases before 2026-09-01 and fix their author markup. (`GEO-NITA-008`) | nita.illinois.gov | Low | Low | Short-term |
| GEO — Rename the blog feed and declare it with an autodiscovery tag, or remove it. (`GEO-NITA-006`) | nita.illinois.gov | Low | Low | Short-term |
| GEO — Redirect the earlier RTA employer guide to the current guide. (`GEO-MTB-001`) | mytransitbenefit.com | Low | Low | Short-term |
| UX — Confirm why hero slide 1 is excluded from Weglot and fix it. (`UX-NITA-002`) | nita.illinois.gov | Medium | Medium | Short-term |
| UX — Add a homepage section with task-oriented entry points, reusing the `/riders` tabbed pattern. (`UX-NITA-004`) | nita.illinois.gov | Medium | Low to Medium | Short-term |
| UX — Update Meeting Materials filters in place instead of a full page reload. (`UX-NITA-026`) | nita.illinois.gov | Medium | Medium | Short-term |
| UX — Add introductory copy before the Contact page form. (`UX-NITA-024`) | nita.illinois.gov | Low | Low | Short-term |
| UX — Show a dismissible notice when auto-translating by browser language. (`UX-NITA-012`) | nita.illinois.gov | Low | Low | Short-term |
| UX — Remove the mid-sentence `<br>` causing the Spanish duplicate comma. (`UX-NITA-015`) | nita.illinois.gov | Low | Low | Short-term |
| UX — Confirm with the ArcGIS provider why the Employers map embed fails on mobile, then fix. (`UX-MTB-001`) | mytransitbenefit.com | Medium | Medium | Short-term |
| UX — Fix the mixed "RTA"/"NITA" branding as part of the planned card redesign. (`UX-MTB-004`) | mytransitbenefit.com | Low | Low | Short-term |
| UX — Add registration links for new employers and employees next to the login buttons. (`UX-MTB-006`) | mytransitbenefit.com | Low | Low | Short-term |
| Accessibility — Make the mobile menu's Back control and section items buttons, and keep focus inside the open menu (with `UX-NITA-007`). (`A11Y-NITA-030`) | nita.illinois.gov | Medium | Medium | Short-term |
| Accessibility — Mark required fields, use email and phone field types, and check entries before sending on the Freeform forms. (`A11Y-NITA-033`) | nita.illinois.gov | Medium | Low | Short-term |
| Accessibility — Re-export the rider applications and English brochures with headings and alternative text; make the applications fillable or point to the online application (with `AEO-NITA-002`). (`A11Y-NITA-025`) | nita.illinois.gov | Medium | Medium | Short-term |
| Accessibility — Replace the scanned by-laws and Title VI complaint form with tagged text versions or web pages; name another way to file a complaint until then. (`A11Y-NITA-038`) | nita.illinois.gov | Medium | Low | Short-term |
| Accessibility — Name the channel for accommodation requests instead of “the form to the right”. (`A11Y-NITA-037`) | nita.illinois.gov | Medium | Low | Short-term |
| Accessibility — Correct the rider videos' captions, publish corrected captions or transcripts for meetings, and plan live captions. (`A11Y-NITA-036`) | nita.illinois.gov | Medium | Medium | Short-term |
| Accessibility — Let data tables scroll in their own container and remove the clipping section wrapper (with `UX-NITA-019`, `UX-NITA-021`, and `UX-NITA-023`). (`A11Y-NITA-015`) | nita.illinois.gov | Medium | Medium | Short-term |
| Accessibility — Darken the link color on light-blue sections and remove the pasted press-release color (with `A11Y-MTB-003`). (`A11Y-NITA-002`) | nita.illinois.gov | Medium | Low | Short-term |
| Accessibility — Make the carousel indicators named buttons with a visible active state, or use a static list (with `UX-NITA-001`). (`A11Y-NITA-020`) | nita.illinois.gov | Medium | Low | Short-term |
| Accessibility — Give the Ride Safe App hero text a solid dark backing (with `UX-NITA-029`). (`A11Y-NITA-018`) | nita.illinois.gov | Medium | Low | Short-term |
| Accessibility — Give the search and back-to-top buttons a focus style and clear names. (`A11Y-NITA-022`) | nita.illinois.gov | Low | Low | Short-term |
| Accessibility — Mark up the breadcrumb as a navigation list that includes the current page (with `A11Y-NITA-003`). (`A11Y-NITA-004`) | nita.illinois.gov | Low | Low | Short-term |
| Accessibility — Add `autocomplete` to the personal-information fields (with `A11Y-NITA-033`). (`A11Y-NITA-012`) | nita.illinois.gov | Low | Low | Short-term |
| Accessibility — Reserve H1 for the page title, remove empty headings, and use paragraph styles for intro sentences. (`A11Y-NITA-010`) | nita.illinois.gov | Low | Low | Short-term |
| Accessibility — Remove the empty links from the breadcrumb, the document cards, and two pages. (`A11Y-NITA-003`) | nita.illinois.gov | Low | Low | Short-term |
| Accessibility — Set a title in each PDF and DOCX and add it to the publication checklist. (`A11Y-NITA-027`) | nita.illinois.gov | Low | Low | Short-term |
| Accessibility — Mark the executive summaries' decorative images as artifacts and tag the Spanish headings. (`A11Y-NITA-026`) | nita.illinois.gov | Low | Low | Short-term |
| Accessibility — Fix the language switcher's roles and keys through Weglot, or build a custom switcher. (`A11Y-NITA-032`) | nita.illinois.gov | Low | Low | Short-term |
| Accessibility — Give each Vimeo embed a title. (`A11Y-NITA-006`) | nita.illinois.gov | Low | Low | Short-term |
| Accessibility — Remove the empty buttons around the header links, unless submenus are planned. (`A11Y-MTB-002`) | mytransitbenefit.com | Medium | Low | Short-term |
| Accessibility — Close the mobile menu on Escape and keep focus inside it while it is open. (`A11Y-MTB-009`) | mytransitbenefit.com | Low | Low | Short-term |
| Accessibility — Mark decorative icons and images, describe the photos, and name both logos “NITA home” (with `SEO-MTB-005`). (`A11Y-MTB-014`) | mytransitbenefit.com | Low | Low | Short-term |
| Accessibility — Add a main landmark and a skip link, and show slogans and “Login” as text rather than headings (with `SEO-MTB-003`). (`A11Y-MTB-006`) | mytransitbenefit.com | Low | Low | Short-term |
| Accessibility — Treat the Login drop-down as a disclosure and say that the portals open in a new tab. (`A11Y-MTB-011`) | mytransitbenefit.com | Low | Low | Short-term |
| Accessibility — Make each “Learn More” link name its destination. (`A11Y-MTB-005`) | mytransitbenefit.com | Low | Low | Short-term |
| Accessibility — Use the darker link color for the current-page link (with `A11Y-NITA-002`). (`A11Y-MTB-003`) | mytransitbenefit.com | Low | Low | Short-term |
| SEO — Decide which translations to expose, then serve them on their own URLs with `hreflang`. (`SEO-NITA-021`) | nita.illinois.gov | Medium | Medium | Long-term |
| SEO — Base Related Articles on shared topics, tag press releases, and shorten the archive path. (`SEO-NITA-025`) | nita.illinois.gov | Low | Medium | Long-term |
| SEO — Fix outbound links on current pages (including the retired Metra domain and unpublished Pace hearing pages), add Data Hub redirects for former RTAMS paths, then rewrite former RTA domain links in bulk. (`SEO-NITA-018`) | nita.illinois.gov | Low | Medium | Long-term |
| SEO — Make recurring post and budget page titles unique. (`SEO-NITA-013`) | nita.illinois.gov | Low | Low to Medium | Long-term |
| SEO — Replace copied meta descriptions with page-specific ones. (`SEO-NITA-014`) | nita.illinois.gov | Low | Low to Medium | Long-term |
| SEO — Add a required alternative-text field and describe content images (with the accessibility section). (`SEO-NITA-017`) | nita.illinois.gov | Low | Medium | Long-term |
| UX — Confirm the priority audience with the client, then give Riders more visual weight if confirmed. (`UX-NITA-005`) | nita.illinois.gov | Low | Medium | Long-term |
| UX — Guided step-by-step eligibility tool for complex rider programs, if pursued. (`UX-NITA-004`) | nita.illinois.gov | Medium | High | Long-term |
| UX — Confirm scope with the client, then evaluate a sitewide translation layer. (`UX-MTB-005`) | mytransitbenefit.com | High | High | Long-term |
| Accessibility — Separate the CMS alternative-text field from the asset title, add a decorative option, then describe images, shared components first (with `SEO-NITA-017`). (`A11Y-NITA-035`) | nita.illinois.gov | Medium | Medium | Long-term |
| Accessibility — Use one main landmark per page, outside the header, and add a skip link. (`A11Y-NITA-011`) | nita.illinois.gov | Low | Medium | Long-term |
