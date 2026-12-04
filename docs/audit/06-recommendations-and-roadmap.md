# Recommendations and Action Roadmap

This roadmap sequences the recommendations of the five audit sections for both websites: when to start each one, and which changes should be made together. Each finding's priority, implementation complexity, and full recommendation are in its section report, together with the type of work it needs and what to confirm before acting.

Every finding is placed in one period, the one in which work on it should start. Where two sections recommend the same change, they are listed together, so that one change closes both. A few findings have a part that comes later, and the later part is listed in its own period.

## How timing was assigned

The three periods are proposed groupings for planning, not delivery commitments:

- **Immediate:**
  - Critical and High findings;
  - Medium findings with low complexity and nothing to decide first;
  - corrections to information that riders and the public act on, such as fares, meeting details, contact details, and benefit limits, once the owner confirms the correct value;
  - any finding that is the same change as an Immediate finding in another section.
- **Short-term:**
  - the other Medium findings, including those that need a confirmation or decision from NITA first, or a component rebuild;
  - Low findings with low complexity.
- **Long-term:** findings that need a decision followed by a redesign, or work across every existing image, page, or historical post.

The periods also take into account the following:
- **Accessibility:** the ADA Title II compliance dates, described in the accessibility report for nita.illinois.gov.
- **Third-party changes:** a recommendation that only another owner can carry out is placed in the period when NITA should start the request; its completion depends on that owner. This applies to the City of Chicago, ward, county, and municipal pages, to Wikidata, and to the CTA and Ventra pages.

## Immediate

- **HTTPS (nita.illinois.gov):** redirect every HTTP URL to HTTPS with a server-level 301, and add HSTS after verification (`SEO-NITA-003`).
- **Links and information on current pages (nita.illinois.gov):**
  - fix the broken links on Regional transit system and Paying for your ride (`SEO-NITA-008`);
  - replace the Outlook Safe Links URLs, starting with the seven core pages (`SEO-NITA-026`);
  - correct past dates, the expired registration-site alert, and the conflicting ADA Paratransit call hours (`SEO-NITA-027`).
- **Homepage stability (nita.illinois.gov):** reserve the slider height so that the page does not shift while loading (`SEO-NITA-019`).
- **Shared CMS settings (both websites):**
  - remove `/404` from both sitemaps and mark it `noindex` (`SEO-MTB-001`, `SEO-NITA-007`);
  - turn off the ellipsis truncation of titles and descriptions, and rewrite the four My Transit Benefit titles (`SEO-MTB-002`, `SEO-NITA-012`).
- **My Transit Benefit identity:** correct the organization structured data: name, type, and email (`SEO-MTB-004`).
- **Board meetings, before the meeting of 2026-12-10 (nita.illinois.gov):**
  - give the Meeting Materials photo labeled “Oak Park Meeting” an empty alternative text, and label the date and location in the card (`AEO-NITA-009`);
  - correct the meeting-day pattern, the start times, the public-comment email link, and the calendar title (`AEO-NITA-003`).
- **FOIA (nita.illinois.gov):**
  - correct the agency name and point the email link to the NITA address once the FOIA officer confirms it (`AEO-NITA-007`);
  - with the same confirmation, reissue the request form without its floating text box and legacy checkboxes, and with heading styles (`A11Y-NITA-028`).
- **My Transit Benefit limits:**
  - state the 2026 limits the same way on every page, explain the savings figures, and update the limits each January (`AEO-MTB-001`);
  - once the program team confirms the wording, ask CTA and Ventra to correct the $325 and $270 limits and the program name on their transit benefit pages (`GEO-MTB-002`).
- **Rider documents and the fare portal (nita.illinois.gov):**
  - on the Travel Assistance Digital Library, replace or remove the Access documents that describe a pilot that ended on 2025-07-31, and rewrite the page note that calls every document “still accurate” (`GEO-NITA-007`; the reissue of the other documents is Short-term);
  - link the NITA Fare Programs portal by its own address on the three rider pages and name it in the text (`GEO-NITA-001`), together with the Safe Links replacement (`SEO-NITA-026`).
- **Essential rider and public information (nita.illinois.gov):**
  - rebuild the tabbed-section component as accessible tabs, or show the sections openly or as accordions, and keep the tab labels in view at tablet and mobile widths (`A11Y-NITA-019`, `UX-NITA-010`);
  - re-export the 2027 budget book with tags, language, title, and bookmarks, and say on the budget page how to request an accessible format (`A11Y-NITA-024`);
  - re-export the Spanish rider brochures with tags and Spanish as the document language (`A11Y-NITA-023`);
  - make the video lightbox an accessible dialog, or replace it or embed the video (`A11Y-NITA-031`).
- **Translated versions (nita.illinois.gov):**
  - rebuild the carousel slide layout so that translated text does not overlap itself or its controls (`UX-NITA-001`);
  - set `dir="rtl"` for Arabic and Urdu so that the layout is mirrored (`UX-NITA-006`);
  - add a manual Weglot translation for “Riders” in Polish, and spot-check other labels (`UX-NITA-003`).
- **Shared layout components (nita.illinois.gov):**
  - align the logo's breakpoint with the navigation's desktop breakpoint (`UX-NITA-011`);
  - fix the footer's three-column overflow at tablet widths, and let its social links wrap at narrow widths (`UX-NITA-017`, `A11Y-NITA-016`);
  - give the footer contact icons a fixed size (`UX-NITA-014`), and the “Email” and “Home Phone” labels a shared height (`UX-NITA-016`);
  - let the intro banner grow with its text, including with increased text spacing (`UX-NITA-018`, `A11Y-NITA-017`);
  - align the columns and remove the gap in the transit-mode component (`UX-NITA-020`);
  - add a hover state to buttons (`UX-NITA-013`);
  - make the mobile menu panel cover the full screen height (`UX-NITA-007`);
  - wrap the fare and project tables in their own scrollable containers, with a visible scroll cue (`UX-NITA-019`, `UX-NITA-021`);
  - give the mega-menu sub-page links a clearly visible link style (`UX-NITA-022`);
  - replace the fixed heading size on the Ride Safe App hero with responsive sizes (`UX-NITA-023`).
- **Shared templates: forms, menus, and text (nita.illinois.gov):**
  - connect the visible labels of the trip planner, map selectors, and year filters to their fields, and announce the trip planner's error (`A11Y-NITA-001`, `A11Y-NITA-034`);
  - restore visible text on the blog tag archives, and name the tag shown (`A11Y-NITA-013`, `UX-NITA-027`);
  - close the open desktop menu panel on Escape and when focus leaves it (`A11Y-NITA-029`);
  - point the contact forms' newsletter checkbox at its visible label, and close and connect the field labels (`A11Y-NITA-007`);
  - mark the header rows of the Metra fare and project tables as header cells (`A11Y-NITA-008`), and use one heading per meeting on Meeting Materials (`A11Y-NITA-009`);
  - add a Go button to the menus that open a page as soon as an option is chosen (`A11Y-NITA-021`);
  - make text typed into the newsletter fields visible, name its button “Subscribe”, and remove the empty block beside long articles (`A11Y-NITA-014`, `A11Y-NITA-005`, `UX-NITA-028`).
- **Page-specific fixes (nita.illinois.gov):**
  - open the Trip Planner's Google Maps result in a new tab, with a warning that it leaves the website (`UX-NITA-008`);
  - sort the Neighborhood Maps and Bus Connection Maps lists (`UX-NITA-009`);
  - change the Ride Safe App's “Text” button from a phone-call link to a text-message link (`UX-NITA-029`);
  - remove the blank gap in “We're Here to Help” on Contact (`UX-NITA-025`).
- **My Transit Benefit calculator and hero:**
  - correct the Employee Savings Calculator's tax rates (`UX-MTB-003`);
  - in the same change, label the calculator fields, announce the results, and accept only positive amounts, with an explanation of invalid entries (`A11Y-MTB-001`, `A11Y-MTB-010`, `A11Y-MTB-013`);
  - keep the dark band behind the hero caption at every width (`UX-MTB-002`, `A11Y-MTB-007`).
- **My Transit Benefit set-up guide and contact form:**
  - re-export the employer set-up guide with tags, headings, and a title (`A11Y-MTB-008`);
  - write “required” in the contact form labels, raise the asterisk contrast, add `required`, and add `autocomplete` (`A11Y-MTB-012`, `A11Y-MTB-004`).

## Short-term

- **Redirect map review with NITA (nita.illinois.gov):** confirm the successor pages, then send former RTA paths, the coalition URLs, and removed pages to the matching current page in one step, with HTTPS targets (`SEO-NITA-024`, `SEO-NITA-006`, `SEO-NITA-009`, `SEO-NITA-004`).
- **Titles, headings, and descriptions (both websites):**
  - give the homepage a descriptive title and one stable H1 (`SEO-NITA-010`);
  - lead core page titles with the page topic, and use permit and service names in rider program titles, noting the change from the RTA to NITA (`SEO-NITA-011`, `SEO-NITA-028`);
  - write descriptions for the homepage and the core pages that have placeholder text (`SEO-NITA-002`);
  - name the topic in tag archive titles and H1s, and replace “Connections Blog” (`SEO-NITA-001`);
  - make the My Transit Benefit inner-page H1s name the topic and audience (`SEO-MTB-003`).
- **Sitemap, canonical, and structured data settings (nita.illinois.gov):**
  - exclude shortcut and placeholder entries from the sitemap (`SEO-NITA-015`);
  - give paginated listings self-referencing canonicals, after confirming that they should be indexed (`SEO-NITA-005`);
  - correct the structured data types, logo, `sameAs`, and press-release breadcrumbs (`SEO-NITA-016`).
- **Performance (both websites):**
  - compress and resize the My Transit Benefit masthead images, and add caching headers (`SEO-MTB-006`; the Employers map is listed with `UX-MTB-001`);
  - defer the Weglot script, limit reCAPTCHA to the form, and optimize the slider images on nita.illinois.gov (`SEO-NITA-020`).
- **Answer passages on rider pages (nita.illinois.gov):**
  - add visible fare and ADA Paratransit answer passages, and move the paratransit accordions into the ADA Paratransit section (`AEO-NITA-001`);
  - add passages for older riders, paratransit eligibility and trip purpose, and the Travel Information Center (`AEO-NITA-004`).
- **Rider forms, applications, and program names (nita.illinois.gov):**
  - confirm the mailing address and add it to the program page, then reissue the seven rider PDFs with the NITA name and addresses (`AEO-NITA-002`);
  - in the same reissue, add headings and alternative text to the rider applications and English brochures, and make the applications fillable or point to the online application (`A11Y-NITA-025`);
  - reissue the most cited Digital Library documents with the NITA name, starting with the Reduced Fare brochure, the ADA Paratransit brochure, and *Your Guide to Travel Independence* (later part of `GEO-NITA-007`);
  - keep one URL for each Reduced Fare and Ride Free form, and redirect the duplicate and earlier files: the 2025 flow chart, the 2019 Senior Permit application, and the May 2026 RTA system map;
  - use one name for each permit, the fare portal, and the Access Program, and fix the Ride Free replacement text (`AEO-NITA-008`).
- **Public and community information (nita.illinois.gov):**
  - add a dated NITA Act section with the current sales tax rates, and rewrite pre-2026 funding text (`AEO-NITA-005`);
  - add “Who can apply and when” to Access to Transit, Community Planning, and Section 5310 (`AEO-NITA-006`).
- **My Transit Benefit content:**
  - open the homepage and Employees with a short statement of what the program is and who runs it (`AEO-MTB-002`);
  - fill the three product sections, and add common questions on enrollment, the card, unused funds, and fees (`AEO-MTB-003`);
  - add registration links for new employers and employees next to the login buttons (`UX-MTB-006`).
- **Navigation and links (both websites):**
  - link menu-only and single-link pages from their parent pages, including the advisory councils (`SEO-NITA-023`);
  - add a direct link from My Transit Benefit to NITA, and replace RTA labels and links (`SEO-MTB-007`);
  - correct the law name and tense on Employers after legal review (`SEO-MTB-008`).
- **Third-party pages (nita.illinois.gov):** send ready-to-use text to the City of Chicago (CHI 311 first), the 44th Ward, Kane County, SWCCCASE, and St. Charles, whose pages present the RTA programs as current (`GEO-NITA-009`).
- **Machine-readable signals (nita.illinois.gov):**
  - rewrite the organization description and add `sameAs`, `areaServed`, and `foundingDate`, and update the RTA Wikidata item under Wikidata's conflict-of-interest guidance (`GEO-NITA-004`);
  - show an RTA archive note on posts and press releases dated before 2026-09-01, and fix their author markup (`GEO-NITA-008`);
  - rename the blog feed and declare it with an autodiscovery tag, or remove it (`GEO-NITA-006`).
- **Data hub (nita.illinois.gov):** review the CloudFront rule with the data hub's owners, and decide whether its reports should be readable by crawlers (`GEO-NITA-002`).
- **My Transit Benefit employer guide:** redirect the earlier RTA employer guide to the current guide (`GEO-MTB-001`).
- **Homepage and translation (nita.illinois.gov):**
  - confirm why the first homepage slide is not translated, and fix it (`UX-NITA-002`);
  - add a homepage section with task-oriented entry points, reusing the Riders tabbed pattern once it is rebuilt (`UX-NITA-004`; the guided eligibility tool is Long-term);
  - show a dismissible notice when the website translates itself based on the browser language (`UX-NITA-012`);
  - remove the line break that causes a duplicate comma in the Spanish footer text (`UX-NITA-015`).
- **Meeting Materials and Contact (nita.illinois.gov):**
  - update the Meeting Materials filters in place instead of reloading the page (`UX-NITA-026`);
  - add introductory copy before the Contact page form (`UX-NITA-024`).
- **My Transit Benefit map and card:**
  - replace the Employers map embed with a static preview that opens the interactive map, or make the embed taller on phones, and ask the map's owner to update its RTA description (`UX-MTB-001`, `SEO-MTB-006`);
  - correct the mixed RTA and NITA names on the prepaid card page as part of the planned card redesign (`UX-MTB-004`).
- **Accessibility decisions for NITA (nita.illinois.gov):**
  - name the channel for accommodation requests instead of “the form to the right” (`A11Y-NITA-037`);
  - mark required fields, use email and phone field types, and check entries before sending on the Freeform forms, then add `autocomplete` to the personal-information fields (`A11Y-NITA-033`, `A11Y-NITA-012`);
  - correct the rider videos' captions, publish corrected captions or transcripts for meetings, and plan live captions (`A11Y-NITA-036`);
  - darken the link color on light-blue sections on both websites, and remove the pasted press-release color (`A11Y-NITA-002`, `A11Y-MTB-003`);
  - make the carousel indicators named buttons with a visible active state, or replace the carousel with a static list (`A11Y-NITA-020`);
  - give the Ride Safe App hero text a solid dark backing (`A11Y-NITA-018`).
- **Accessibility components (nita.illinois.gov):**
  - make the mobile menu's Back control and section items buttons, and keep focus inside the open menu (`A11Y-NITA-030`);
  - let data tables scroll in their own container, and remove the clipping section wrapper (`A11Y-NITA-015`);
  - fix the language switcher's roles and keys through Weglot, or build a custom switcher (`A11Y-NITA-032`);
  - give the search and back-to-top buttons a focus style and clear names (`A11Y-NITA-022`);
  - mark up the breadcrumb as a navigation list that includes the current page, and remove empty links (`A11Y-NITA-004`, `A11Y-NITA-003`);
  - reserve H1 for the page title, remove empty headings, and use paragraph styles for introductory sentences (`A11Y-NITA-010`);
  - give each Vimeo embed a title (`A11Y-NITA-006`).
- **Accessibility documents (nita.illinois.gov):**
  - set a title in each PDF and DOCX when it is exported, and add the title and the other document checks to a publication checklist (`A11Y-NITA-027`, `GEO-NITA-005`; correcting existing files is Long-term);
  - mark the executive summaries' decorative images as artifacts, and tag the Spanish headings (`A11Y-NITA-026`);
  - replace the scanned by-laws and Title VI complaint form with tagged text versions or web pages, and name another way to file a complaint until then (`A11Y-NITA-038`).
- **Accessibility on My Transit Benefit:**
  - remove the empty buttons around the header links, unless submenus are planned (`A11Y-MTB-002`);
  - close the mobile menu on Escape, and keep focus inside it while it is open (`A11Y-MTB-009`);
  - mark decorative icons and images, describe the photos, and name both logos “NITA home” (`A11Y-MTB-014`, `SEO-MTB-005`);
  - add a main landmark and a skip link, and show slogans and “Login” as text rather than headings (`A11Y-MTB-006`);
  - treat the Login drop-down as a disclosure, and say that the portals open in a new tab (`A11Y-MTB-011`);
  - make each “Learn More” link name its destination (`A11Y-MTB-005`).

## Long-term

- **Multilingual search (nita.illinois.gov):** decide which translations should be discoverable, then serve them on their own URLs with `hreflang` (`SEO-NITA-021`).
- **News archive (nita.illinois.gov):**
  - base Related Articles on shared topics, tag press releases, and shorten the path to older content (`SEO-NITA-025`);
  - make recurring post and budget page titles unique (`SEO-NITA-013`), and replace copied meta descriptions with page-specific ones (`SEO-NITA-014`);
  - fix outbound links on current pages, add Data Hub redirects for former RTA addresses, and update former RTA links in bulk (`SEO-NITA-018`).
- **Image alternative text (nita.illinois.gov):** separate the CMS alternative-text field from the asset title, make it required, and add a decorative option; then describe images, shared components first (`SEO-NITA-017`, `A11Y-NITA-035`). The logo's “RTA” name and the menu icons can be fixed at once.
- **Page layout (nita.illinois.gov):** use one main landmark per page, outside the header, and add a skip link (`A11Y-NITA-011`). The skip link alone is a small change that can come earlier.
- **Content governance (nita.illinois.gov):** owners and review dates for time-sensitive content, and a publishing check for links copied from email (the process parts of `SEO-NITA-027` and `SEO-NITA-026`).
- **Existing PDF titles (nita.illinois.gov):** correct the stored titles and authors of existing PDFs as they are revised, once titles are set at export (`GEO-NITA-005`).
- **Meeting pages (nita.illinois.gov, optional):** if NITA decides to give each board meeting and public hearing its own page, add `Event` markup that matches the page (part of `AEO-NITA-009`).
- **Homepage audience (nita.illinois.gov):**
  - confirm which audience the website should put first, then give Riders more visual weight if confirmed (`UX-NITA-005`);
  - if NITA pursues it, build a guided, step-by-step eligibility tool for the complex rider programs, a larger and separate effort (`UX-NITA-004`).
- **My Transit Benefit translation:** confirm whether a translated version is in scope, then evaluate a sitewide translation layer like the one on nita.illinois.gov (`UX-MTB-005`).
