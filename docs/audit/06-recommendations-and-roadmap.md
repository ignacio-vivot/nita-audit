# Recommendations and Action Roadmap

> Consolidate and sequence recommendations from both websites after the audit findings are reviewed.

**Status (2026-11-30):** Search Engine Optimization (SEO), Answer Engine Optimization (AEO), and User Experience (UX) inputs. All three reviews are complete:
- SEO: [NITA report](02-seo/nita-illinois-gov.md), [My Transit Benefit report](02-seo/mytransitbenefit-com.md), [review matrix](02-seo/seo-review-matrix.md);
- AEO: [NITA report](03-aeo/nita-illinois-gov.md), [My Transit Benefit report](03-aeo/mytransitbenefit-com.md), [review matrix](03-aeo/aeo-review-matrix.md);
- UX: [NITA report](05-ux/nita-illinois-gov.md), [My Transit Benefit report](05-ux/mytransitbenefit-com.md), [review matrix](05-ux/ux-review-matrix.md).

The accessibility and Generative Engine Optimization (GEO) sections will add their recommendations before this roadmap is consolidated and re-sequenced across sections; UX findings have not yet been cross-checked against the accessibility section for overlap (accessibility review is still in progress), so some UX items here may be merged or re-prioritized once that section closes.

## Timing used for the SEO and AEO inputs

These are proposed groupings for planning, not delivery commitments:

- **Immediate:** High-priority items and Medium-priority items with low complexity and no business decision needed, plus corrections to information that riders and the public act on, such as fares, meeting details, contact details, and benefit limits, once the owner confirms the correct value.
- **Short-term:** The remaining Medium-priority items that need a confirmation from NITA first, and Low-priority items with low complexity.
- **Long-term:** Items with medium complexity that need a decision, a template redesign, or work across many historical pages.

Each recommendation's type (technical or editorial) and the confirmation it needs before acting are listed in each site report under “Recommendation types and confirmations”. Where an AEO action changes the same page or template as an SEO action, the two are listed together. New answer passages and any wording that states a rule, fee, date, or contact detail need the program owner's approval before publication.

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

## Short-Term

- **Redirect map review with NITA (nita.illinois.gov):** confirm successor pages, then send former RTA paths, the coalition URLs, and removed pages to the matching current page in one step, with HTTPS targets (`SEO-NITA-024`, `SEO-NITA-006`, `SEO-NITA-009`, `SEO-NITA-004`).
- **Titles, headings, and descriptions (both websites):** homepage and core titles in the words people search with, including permit and service names and the RTA-to-NITA change (`SEO-NITA-010`, `SEO-NITA-011`, `SEO-NITA-028`, `SEO-NITA-002`, `SEO-NITA-001`, `SEO-MTB-003`).
- **Sitemap, canonical, and structured data settings (nita.illinois.gov):** `SEO-NITA-015`, `SEO-NITA-005` (after confirming the listings should be indexed), `SEO-NITA-016`.
- **Performance (both websites):** image compression and caching on My Transit Benefit (`SEO-MTB-006`); script loading and slider images on NITA (`SEO-NITA-020`).
- **Answer passages on rider pages (nita.illinois.gov):** add visible passages for fares, the ADA Paratransit application and eligibility, older riders, and trip planning by phone, and move the paratransit accordions into the ADA Paratransit section (`AEO-NITA-001`, `AEO-NITA-004`). Do this together with the corrected call hours (`SEO-NITA-027`), the permit names people search with (`SEO-NITA-028`), and the wide fare tables (`SEO-NITA-022`).
- **Rider forms and program names (nita.illinois.gov):** confirm the mailing address and add it to the program page, then reissue the seven rider PDFs with the NITA name (`AEO-NITA-002`); use one name for each permit, the fare portal, and the Access Program (`AEO-NITA-008`).
- **Public and community information (nita.illinois.gov):** a dated NITA Act and sales tax passage with the current rates (`AEO-NITA-005`), and “Who can apply and when” on the three community program pages (`AEO-NITA-006`).
- **My Transit Benefit content:** an opening passage that names the program and NITA, the three product sections, and common questions for employees and employers (`AEO-MTB-002`, `AEO-MTB-003`). Do this together with the H1 rewrite (`SEO-MTB-003`) and the organization markup (`SEO-MTB-004`).
- **Navigation and links (both websites):** parent-page links for menu-only pages and the advisory councils (`SEO-NITA-023`), wide fare tables on phones (`SEO-NITA-022`), a direct link from My Transit Benefit to NITA and removal of RTA labels (`SEO-MTB-007`, `SEO-MTB-005`), and the Employers law wording after legal review (`SEO-MTB-008`).
- **Translation and content gaps (nita.illinois.gov):** investigate why the homepage's first hero slide isn't translated (`UX-NITA-002`); add a homepage section with task-oriented entry points, reusing the existing `/riders` tabbed pattern (`UX-NITA-004`, partial).
- **Meeting Materials filter (nita.illinois.gov):** update the Category/Year filters in place instead of a full page reload (`UX-NITA-026`).
- **Low-priority polish (nita.illinois.gov):** add introductory copy to the Contact page form (`UX-NITA-024`); make the automatic browser-language translation less silent (`UX-NITA-012`); fix the stray duplicate comma in the Spanish footer text (`UX-NITA-015`).
- **My Transit Benefit:** confirm with the ArcGIS provider why the Employers map embed never loads on mobile, then fix (`UX-MTB-001`); fix the mixed "RTA"/"NITA" branding on the prepaid card page as part of the already-planned redesign (`UX-MTB-004`).

## Long-Term

- **Multilingual search (nita.illinois.gov):** decide which translations should be discoverable and serve them on their own URLs (`SEO-NITA-021`).
- **News archive (nita.illinois.gov):** topic-based Related Articles, press-release tags, a shorter path to older content, unique titles and descriptions, and bulk updates of former RTA links (`SEO-NITA-025`, `SEO-NITA-013`, `SEO-NITA-014`, `SEO-NITA-018`).
- **Image alternative text (both websites):** a required alternative-text field and descriptions for content images, coordinated with the accessibility section (`SEO-NITA-017`, `SEO-MTB-005`).
- **Meeting pages (nita.illinois.gov, optional):** if NITA decides to give each board meeting and public hearing its own page, add `Event` markup that matches the page (part of `AEO-NITA-009`); Google showed no events panel for board meeting searches on 2026-11-26.
- **Content governance (nita.illinois.gov):** owners and review dates for time-sensitive content and a publishing check for email-copied links (process parts of `SEO-NITA-027` and `SEO-NITA-026`).
- **Homepage audience priority (nita.illinois.gov):** confirm with the client which audience the site should prioritize, then give Riders more visual prominence if confirmed (`UX-NITA-005`); if pursued, a guided step-by-step eligibility tool for complex rider programs is a larger, separate effort (`UX-NITA-004`, guided-tool option).
- **My Transit Benefit translation:** confirm with the client whether a sitewide translation layer (matching nita.illinois.gov) is in scope, then evaluate adding one (`UX-MTB-005`).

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
| SEO — Make wide fare tables scroll inside their container on phones. (`SEO-NITA-022`) | nita.illinois.gov | Low | Low | Short-term |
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
| UX — Confirm why hero slide 1 is excluded from Weglot and fix it. (`UX-NITA-002`) | nita.illinois.gov | Medium | Medium | Short-term |
| UX — Add a homepage section with task-oriented entry points, reusing the `/riders` tabbed pattern. (`UX-NITA-004`) | nita.illinois.gov | Medium | Low to Medium | Short-term |
| UX — Update Meeting Materials filters in place instead of a full page reload. (`UX-NITA-026`) | nita.illinois.gov | Medium | Medium | Short-term |
| UX — Add introductory copy before the Contact page form. (`UX-NITA-024`) | nita.illinois.gov | Low | Low | Short-term |
| UX — Show a dismissible notice when auto-translating by browser language. (`UX-NITA-012`) | nita.illinois.gov | Low | Low | Short-term |
| UX — Remove the mid-sentence `<br>` causing the Spanish duplicate comma. (`UX-NITA-015`) | nita.illinois.gov | Low | Low | Short-term |
| UX — Confirm with the ArcGIS provider why the Employers map embed fails on mobile, then fix. (`UX-MTB-001`) | mytransitbenefit.com | Medium | Medium | Short-term |
| UX — Fix the mixed "RTA"/"NITA" branding as part of the planned card redesign. (`UX-MTB-004`) | mytransitbenefit.com | Low | Low | Short-term |
| SEO — Decide which translations to expose, then serve them on their own URLs with `hreflang`. (`SEO-NITA-021`) | nita.illinois.gov | Medium | Medium | Long-term |
| SEO — Base Related Articles on shared topics, tag press releases, and shorten the archive path. (`SEO-NITA-025`) | nita.illinois.gov | Low | Medium | Long-term |
| SEO — Fix outbound links on current pages (including the retired Metra domain and unpublished Pace hearing pages), add Data Hub redirects for former RTAMS paths, then rewrite former RTA domain links in bulk. (`SEO-NITA-018`) | nita.illinois.gov | Low | Medium | Long-term |
| SEO — Make recurring post and budget page titles unique. (`SEO-NITA-013`) | nita.illinois.gov | Low | Low to Medium | Long-term |
| SEO — Replace copied meta descriptions with page-specific ones. (`SEO-NITA-014`) | nita.illinois.gov | Low | Low to Medium | Long-term |
| SEO — Add a required alternative-text field and describe content images (with the accessibility section). (`SEO-NITA-017`) | nita.illinois.gov | Low | Medium | Long-term |
| UX — Confirm the priority audience with the client, then give Riders more visual weight if confirmed. (`UX-NITA-005`) | nita.illinois.gov | Low | Medium | Long-term |
| UX — Guided step-by-step eligibility tool for complex rider programs, if pursued. (`UX-NITA-004`) | nita.illinois.gov | Medium | High | Long-term |
| UX — Confirm scope with the client, then evaluate a sitewide translation layer. (`UX-MTB-005`) | mytransitbenefit.com | High | High | Long-term |

