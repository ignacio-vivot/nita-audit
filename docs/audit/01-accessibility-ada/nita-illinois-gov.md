# Accessibility & ADA — nita.illinois.gov

## Assessment Scope

- **Website:** [nita.illinois.gov](https://nita.illinois.gov/)
- **Review date:** 2026-11-30 (in progress)
- **Pages, templates, or journeys reviewed:** 24 representative pages (the 23-page UX scope plus one press release), an automated sweep of the 75 core pages and about 20 posts and press releases, six key journeys, and about ten key rider and program documents ([page, component, journey, and document scope](accessibility-review-matrix.md#page-level-review-scope)).
- **Standard:** Web Content Accessibility Guidelines (WCAG) 2.1 Level A and AA, the technical standard of the Department of Justice's ADA Title II rule for state and local government websites ([context](accessibility-audit-plan.md#ada-title-ii-context-and-how-the-audit-frames-it)).
- **Methods and tools:** axe-core 4.14.1 run through Playwright 1.65.1 with Google Chrome 158 at desktop (1280×800) and mobile (375×812) widths; scripted keyboard, reflow, zoom, and text-spacing checks; manual operation of components in the browser; `pdfinfo` and veraPDF for documents; a VoiceOver session on macOS Safari and an iPhone. SEO, AEO, and UX evidence is reused as listed in the [work plan](accessibility-audit-plan.md#boundaries-with-the-other-sections). The review is AI-assisted: Claude runs the scripts and browser checks, and the team reviews each part.
- **Control checklist:** [accessibility review matrix](accessibility-review-matrix.md#review-controls-and-current-status) and [WCAG 2.1 Level AA coverage](accessibility-review-matrix.md#wcag-21-level-aa-coverage)

## Summary

**Draft.** Step 1 of the [accessibility work plan](accessibility-audit-plan.md) is complete. Step 2 (automated and scripted checks) was completed on 2026-11-30 in four parts:
- part A, rule-based scan ([evidence](../../../evidence/accessibility/2026-11-30/step2a/README.md));
- part B, structure and semantics ([evidence](../../../evidence/accessibility/2026-11-30/step2b/README.md));
- part C, visual adaptation and contrast ([evidence](../../../evidence/accessibility/2026-11-30/step2c/README.md));
- part D, keyboard ([evidence](../../../evidence/accessibility/2026-11-30/step2d/README.md)).

Most issues come from a few shared templates rather than individual pages.

The most serious barrier (Critical) is the tabbed-section component: on 9 core pages, including Access Program, Discounted Fare and Ride Free Programs, Accessible transit, and Contact, keyboard users cannot open any tab after the first. They therefore cannot reach how to apply for Access, how to renew or replace a Ride Free permit, or how to file a Title VI complaint.

The two High-priority issues are:
- the 78 blog tag archives show their text in white on white;
- the trip planner, map selectors, and year filters have visible labels that are not connected to the fields.

Medium-priority issues:
- the homepage carousel cannot be operated from the keyboard;
- low contrast of the link color and of the Ride Safe App hero;
- invisible text in the newsletter fields, and a contact-form checkbox announced only as “checkbox”;
- tables without header cells, and 146 level-2 headings on Meeting Materials;
- content cut off at 320 px and 200% zoom, and the intro banner hiding text with increased text spacing;
- drop-down menus that open pages as soon as an option is chosen.

Lower-priority issues cover headings, landmarks, empty links, the breadcrumb, autofill, button names, video titles, the footer's sideways scrolling, and two buttons without a focus indicator.

Positive results: the global navigation is consistent, the page language is set correctly, form fields have visible boundaries and focus styles, there are no keyboard traps, and focus follows the reading order. Component, form-error, and screen reader checks follow in Step 3, so this list is not yet complete.

This review identifies accessibility barriers and potential ADA Title II compliance risks; it is not a legal determination or certification.

### Findings at a glance

Findings are listed in report order, by priority. IDs are stable references assigned when each finding was created.

| ID | Finding | Priority | Complexity |
| --- | --- | --- | --- |
| [`A11Y-NITA-019`](#tabbed-sections-cannot-be-operated-with-a-keyboard-so-their-hidden-content-is-unreachable) | Tabbed sections cannot be operated with a keyboard, so their hidden content is unreachable | Critical | Medium |
| [`A11Y-NITA-001`](#trip-planner-map-selectors-and-year-filters-have-visible-labels-that-are-not-connected-to-the-fields) | Trip planner, map selectors, and year filters have visible labels that are not connected to the fields | High | Low |
| [`A11Y-NITA-013`](#text-on-all-blog-tag-archives-is-white-on-a-white-background) | Text on all blog tag archives is white on a white background | High | Low |
| [`A11Y-NITA-020`](#homepage-carousel-slides-2-to-4-cannot-be-reached-with-a-keyboard) | Homepage carousel slides 2 to 4 cannot be reached with a keyboard | Medium | Low |
| [`A11Y-NITA-002`](#link-and-emphasis-text-falls-below-the-contrast-minimum-on-light-blue-and-dark-blue-sections) | Link and emphasis text falls below the contrast minimum on light-blue and dark-blue sections | Medium | Low |
| [`A11Y-NITA-007`](#the-newsletter-checkbox-in-the-contact-forms-is-announced-only-as-checkbox) | The newsletter checkbox in the contact forms is announced only as “checkbox” | Medium | Low |
| [`A11Y-NITA-008`](#fare-and-project-tables-mark-their-header-row-as-ordinary-cells) | Fare and project tables mark their header row as ordinary cells | Medium | Low |
| [`A11Y-NITA-009`](#meeting-materials-marks-dates-meeting-types-and-link-labels-all-as-level-2-headings) | Meeting Materials marks dates, meeting types, and link labels all as level-2 headings | Medium | Low |
| [`A11Y-NITA-014`](#text-typed-into-the-newsletter-sign-up-is-white-on-a-white-field) | Text typed into the newsletter sign-up is white on a white field | Medium | Low |
| [`A11Y-NITA-015`](#tables-and-layout-blocks-are-cut-off-or-push-the-page-sideways-at-320-px-and-200-zoom) | Tables and layout blocks are cut off or push the page sideways at 320 px and 200% zoom | Medium | Medium |
| [`A11Y-NITA-017`](#the-intro-banner-hides-more-text-when-users-increase-text-spacing) | The intro banner hides more text when users increase text spacing | Medium | Low |
| [`A11Y-NITA-018`](#ride-safe-app-hero-text-is-hard-to-read-over-the-lighter-part-of-its-gradient) | Ride Safe App hero text is hard to read over the lighter part of its gradient | Medium | Low |
| [`A11Y-NITA-021`](#choosing-an-option-in-several-drop-down-menus-opens-a-page-immediately-without-a-go-button-or-warning) | Choosing an option in several drop-down menus opens a page immediately, without a Go button or warning | Medium | Low |
| [`A11Y-NITA-003`](#empty-links-receive-keyboard-focus-on-how-to-ride-section-5310-and-two-other-pages) | Empty links receive keyboard focus on How to ride, Section 5310, and two other pages | Low | Low |
| [`A11Y-NITA-004`](#breadcrumb-lists-contain-the-current-page-name-as-loose-text) | Breadcrumb lists contain the current page name as loose text | Low | Low |
| [`A11Y-NITA-005`](#the-newsletter-button-reads-subscribe-but-is-named-submit) | The newsletter button reads “Subscribe” but is named “Submit” | Low | Low |
| [`A11Y-NITA-006`](#embedded-vimeo-videos-have-no-title) | Embedded Vimeo videos have no title | Low | Low |
| [`A11Y-NITA-010`](#heading-levels-on-several-pages-do-not-match-the-page-structure) | Heading levels on several pages do not match the page structure | Low | Low |
| [`A11Y-NITA-011`](#the-main-landmark-sits-inside-the-header-and-wraps-only-the-introduction-and-there-is-no-skip-link) | The main landmark sits inside the header and wraps only the introduction, and there is no skip link | Low | Medium |
| [`A11Y-NITA-012`](#personal-information-fields-do-not-identify-their-purpose-for-autofill) | Personal-information fields do not identify their purpose for autofill | Low | Low |
| [`A11Y-NITA-016`](#the-footers-social-media-icons-make-every-page-scroll-sideways-on-narrow-screens) | The footer's social-media icons make every page scroll sideways on narrow screens | Low | Low |
| [`A11Y-NITA-022`](#the-search-button-and-the-back-to-top-button-show-no-focus-indicator-and-have-unclear-names) | The search button and the back-to-top button show no focus indicator and have unclear names | Low | Low |

## Findings

### Tabbed sections cannot be operated with a keyboard, so their hidden content is unreachable

- **Finding ID:** A11Y-NITA-019
- **Page or component:** Tabbed-section component on 9 of the 24 sample pages:
  - [Riders](https://nita.illinois.gov/riders) (“Pay for your ride”, “Free and discounted fare programs”);
  - [How to ride](https://nita.illinois.gov/riders/how-to-ride) (CTA Trains, Metra Trains, Pace Buses);
  - [Discounted Fare and Ride Free Programs](https://nita.illinois.gov/riders/free-and-reduced-fare-programs) (“How to renew Ride Free Permits”, “How to replace your Ride Free Permit”);
  - [Accessible transit](https://nita.illinois.gov/riders/accessible-transit) (CTA Trains, Metra);
  - [Access Program](https://nita.illinois.gov/riders/access) (“How do I get Access?”);
  - [Communities](https://nita.illinois.gov/communities);
  - [Access to Transit](https://nita.illinois.gov/communities/access-to-transit-program);
  - [Contact](https://nita.illinois.gov/contact) (Whistle Blower Hotline, Office of Executive Inspector General, Title VI Program and Complaint Form, Data Feedback);
  - [Maintaining and improving the system](https://nita.illinois.gov/transit-funding/improving-the-system).
- **Priority:** Critical
- **Evidence:** Checked on 2026-11-30 with Playwright and Chrome ([`tabs-carousel.txt`](../../../evidence/accessibility/2026-11-30/step2d/tabs-carousel.txt), [`pointer-only.csv`](../../../evidence/accessibility/2026-11-30/step2d/pointer-only.csv), [Step 2 part D evidence](../../../evidence/accessibility/2026-11-30/step2d/README.md)):
  - Each tab label is a `<div class="py-4 text-center cursor-pointer …" data-target="…">` with no `role`, no `tabindex`, and no keyboard handler. It responds only to a mouse click or tap.
  - The panels of the tabs that are not selected have the class `hidden` (`display: none`).
  - Pressing Tab from the element before the tab row skips the labels and goes into the first panel's content.
  - The scripted keyboard traversal never reached a tab label on any of the 9 pages.

  The content of every tab except the first can therefore not be displayed from the keyboard. Because hidden panels are also removed from the accessibility tree, screen readers do not read it until someone clicks the label.
- **Impact:** People who use a keyboard instead of a mouse, including many people with motor disabilities and screen reader users, cannot reach essential rider and civil-rights information, for example:
  - how to apply for the income-based Access Program;
  - how to renew or replace a Ride Free permit (a program for older adults and people with disabilities);
  - the accessibility of CTA trains and Metra;
  - how to file a Title VI complaint or reach the whistle-blower hotline.

  The barrier blocks these tasks completely for those users and affects the pages most used by riders with disabilities, which is why it is rated Critical.
- **Recommendation:** Rebuild the tab component as an accessible tab pattern:
  - each label a `<button role="tab">` with `aria-selected` and `aria-controls`, inside a `role="tablist"`;
  - panels with `role="tabpanel"` and `aria-labelledby`;
  - Enter and Space activate a tab, and the arrow keys move between tabs.

  Alternatively, replace the tabs with headings and sections that are always visible, or with the `<details>` accordions already used elsewhere on the website. Fix the shared component so every page that uses it is corrected at once, and confirm the result with VoiceOver in Step 3.
- **Implementation complexity:** Medium (one shared component, but it needs scripting, ARIA, and testing).
- **Related standard:** WCAG 2.1 success criteria 2.1.1 Keyboard (Level A) and 4.1.2 Name, Role, Value (Level A).

### Trip planner, map selectors, and year filters have visible labels that are not connected to the fields

- **Finding ID:** A11Y-NITA-001
- **Page or component:** Trip planner on [How to ride](https://nita.illinois.gov/riders/how-to-ride) and [Getting to the Obama Presidential Center](https://nita.illinois.gov/riders/how-to-ride/getting-to-the-obama-presidential-center); the four map selectors on How to ride (for example Neighborhood Maps and Bus Connection Maps); the year filter on the [On Track blog](https://nita.illinois.gov/blog), its category listings (`/blog/plan`, `/blog/move`, `/blog/invest`, `/blog/archive`, `/blog/uncategorized`), and the [press-release listing](https://nita.illinois.gov/news/press-releases).
- **Priority:** High
- **Evidence:** Axe-core 4.14.1 reported `label` and `select-name` violations on these pages on 2026-11-30 at desktop and mobile widths ([`rule-summary.csv`](../../../evidence/accessibility/2026-11-30/step2a/rule-summary.csv), [`nodes.csv`](../../../evidence/accessibility/2026-11-30/step2a/nodes.csv)). The live pages were then checked ([`context-check.txt`](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/context-check.txt), [screenshot](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/nita-trip-planner.png)):
  - Trip planner: “Starting Location” is a `<label for="saddr">`, but `saddr` is the field's `name`; its `id` is `start`, so the label is not connected. “Destination”, “Date”, and “Time” are `<span>` elements with a `for` attribute, which has no effect on a `<span>`. None of the four fields has an accessible name.
  - Map selectors: four `<select>` elements without `id`, label, or `aria-label`; the visible headings above them (for example “Neighborhood Maps”) are not connected ([screenshot](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/nita-map-selects.png)).
  - Year filter: “Filter news by year:” is a `<span>` next to `<select id="yearFilterNews">` (`yearFilterPR` on press releases) ([screenshot](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/nita-year-filter.png)).
- **Impact:** Screen reader users hear these fields only as “edit text” or “pop-up button” with no name, so in the trip planner they cannot tell the starting location from the destination, or the date from the time, without guessing from field order. Voice-control users cannot target the fields by their visible label (“click Destination”). Planning a trip and finding maps are core rider tasks.
- **Recommendation:** Connect each visible label to its field: change the trip planner's `<span>` elements to `<label>` elements and point every `for` at the field's `id` (for example `for="start"`); add `<label>` elements (or `aria-labelledby` pointing at the visible heading) to the map selectors and the year filters. These are template changes, so each fix applies to every page that uses the component.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 1.3.1 Info and Relationships (Level A) and 4.1.2 Name, Role, Value (Level A).

### Text on all blog tag archives is white on a white background

- **Finding ID:** A11Y-NITA-013
- **Page or component:** Blog tag archive template: all 78 tag archives in the 2026-11-19 baseline, for example [CTA](https://nita.illinois.gov/blog/tags/cta), [Metra](https://nita.illinois.gov/blog/tags/metra), and [Accessibility](https://nita.illinois.gov/blog/tags/accessibility).
- **Priority:** High
- **Evidence:** On 2026-11-30 the H1 “Connections Blog” measured `#ffffff` text on the `#ffffff` page background (1:1) on all 78 archives ([`tag-archives.csv`](../../../evidence/accessibility/2026-11-30/step2c/tag-archives.csv)). Axe-core found 40 text elements at 1:1 on each of the CTA, Metra, Pace, and Accessibility archives:
  - the breadcrumb, including the tag name (for example “Metra”);
  - the H1;
  - every post title, excerpt, and date;
  - “Next Page”.

  At desktop and mobile widths the CTA archive shows only the breadcrumb links “News” and “Connections Blog” and the post photos; everything else is invisible ([screenshot](../../../evidence/accessibility/2026-11-30/step2c/screenshots/tag-archive-cta--desktop.jpg), [Step 2 part C evidence](../../../evidence/accessibility/2026-11-30/step2c/README.md)). The template gives these elements the class `text-white` while the background behind them is white.
- **Impact:** Sighted users cannot read anything on these pages except the photos; they cannot see which tag they are viewing, what the posts are, or how to reach the next page. Screen reader users get the text, so the barrier falls on everyone who reads the screen, including people with low vision. The UX review recorded that these pages do not say which tag is shown (`UX-NITA-027`); the tag name is in fact in the breadcrumb, but invisible.
- **Recommendation:** Restore the dark banner behind the archive header, or change the template's text colors to the standard dark text on white, so that the breadcrumb, H1, post titles, excerpts, dates, and pagination are visible. Then apply the H1 and title changes in `UX-NITA-027` and `SEO-NITA-001`.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.4.3 Contrast (Minimum) (Level AA).

### Homepage carousel slides 2 to 4 cannot be reached with a keyboard

- **Finding ID:** A11Y-NITA-020
- **Page or component:** [Homepage](https://nita.illinois.gov/) hero carousel and its indicator bar (`ul#dot-navigation`).
- **Priority:** Medium
- **Evidence:** The four indicators are `<li class="cursor-pointer h-3 w-30 …">` elements with no role, name, or `tabindex` (raw HTML and DOM, 2026-11-30). Slides 2–4 have `visibility: hidden` and `opacity: 0` until a slide is chosen with the mouse ([`tabs-carousel.txt`](../../../evidence/accessibility/2026-11-30/step2d/tabs-carousel.txt)):
  - slide 2: “Weigh in on NITA's draft regional budget”;
  - slide 3: “Municipalities can apply for assistance in adhering to POPA”;
  - slide 4: “Ride into the holidays with CTA, Metra, and Pace”.

  The keyboard traversal of the homepage reached slide 1's “Learn more” link but no indicator and no link on slides 2–4. The carousel does not advance on its own (UX review), so keyboard users only ever see slide 1.
- **Impact:** Keyboard and screen reader users miss three of the four homepage announcements, including the invitation to comment on the budget. The pages behind them are also in the main menu, so the information can be found another way, which limits the impact.
- **Recommendation:** Make each indicator a `<button>` with an accessible name (“Show slide 2: Weigh in on NITA's draft regional budget”) and `aria-current` on the active one, or add Previous and Next buttons. Alternatively, replace the carousel with a static list of the current announcements.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 2.1.1 Keyboard (Level A) and 4.1.2 Name, Role, Value (Level A).

### Link and emphasis text falls below the contrast minimum on light-blue and dark-blue sections

- **Finding ID:** A11Y-NITA-002
- **Page or component:** The link color `#0a7fae` (class `text-nitalinkblue-500`) used for breadcrumbs, links, and bold text inside light-blue page sections; 18 of the 24 sample pages and 59 of the 72 sweep pages, for example [Access Program](https://nita.illinois.gov/riders/access). Also: links on the dark-blue band of [Ride Safe App](https://nita.illinois.gov/safety/app), the “News” breadcrumb on the [CTA tag archive](https://nita.illinois.gov/blog/tags/cta), and one press release with a pasted inline color.
- **Priority:** Medium
- **Evidence:** Axe-core 4.14.1 `color-contrast` violations on 2026-11-30, confirmed by computed styles on the live pages ([`confirmation.txt`](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/confirmation.txt)):

  | Text | Background | Ratio | Example |
  | --- | --- | --- | --- |
  | `#0a7fae`, 18–20 px regular and 16–18 px bold | `#eff9fe` (light-blue section) | 4.22:1 | “Riders” breadcrumb and bold “GetAccess.org” on Access Program ([screenshot](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/nita-bold-in-light-section.png)) |
  | `#0a7fae`, 18 px bold | `#00293a` (dark-blue band) | 3.38:1 | “CTA” link on Ride Safe App ([screenshot](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/nita-link-in-dark-section.png)) |
  | `#6dcff6`, 18–20 px | `#ffffff` | 1.76:1 | “News” breadcrumb on the CTA tag archive ([screenshot](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/nita-tag-archive-news-link.png)) |
  | `#3397ff` (inline style), 16 px bold | `#fbfcfe` | 2.91:1 | Links in the press release [“With new funding from the Northern Illinois Transit Authority Act…”](https://nita.illinois.gov/about-rta/press-releases/with-new-funding-from-the-northern-illinois-transit-authority-act-transit-agencies-team-up-to-make-student-fare-policies-more-coordinated-and-affordable) |

  The minimum for this text size is 4.5:1 (none of it reaches the large-text sizes of 24 px, or 18.66 px bold). The same `#0a7fae` reaches 4.51:1 on white, so it fails only on the light-blue background.
- **Impact:** People with low vision or reduced contrast sensitivity, and anyone reading on a phone in bright light, find these links and highlighted terms harder to read. The main case is a small shortfall, but it appears on most pages, including the breadcrumb on every inner page with a light-blue header; the “News” breadcrumb at 1.76:1 is very hard to read.
- **Recommendation:** Darken the link color used on light-blue sections slightly, for example to `#0979a7` (4.57:1 on `#eff9fe`, 4.88:1 on white), or define a separate link color for light-blue sections. On dark-blue bands, use the light brand blue `#6dcff6` (8.64:1 on `#00293a`). Change the tag archive breadcrumb to the standard link color, and remove the pasted inline color from the press release.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.4.3 Contrast (Minimum) (Level AA).

### The newsletter checkbox in the contact forms is announced only as “checkbox”

- **Finding ID:** A11Y-NITA-007
- **Page or component:** Footer contact form (21 of the 24 sample pages, every page that shows it) and the form on [Contact](https://nita.illinois.gov/contact).
- **Priority:** Medium
- **Evidence:** Raw HTML read with curl and Chrome's accessibility tree, 2026-11-30 ([Step 2 part B evidence](../../../evidence/accessibility/2026-11-30/step2b/README.md), [`fields.csv`](../../../evidence/accessibility/2026-11-30/step2b/fields.csv)):
  - The checkbox is `<input aria-label="checkbox" type="checkbox" id="formCheckbox" …>` (`aria-label="Checkbox"` on Contact), followed by `<label … for="exampleCheck87">I would like to receive the NITA Newsletter</label>`. No element has the id `exampleCheck87`, and the `aria-label` takes precedence, so the checkbox's computed name is “checkbox”.
  - Every field label is written `<label>First Name<label>` without a closing tag (5 in the footer form, 9 on Contact), so each field sits inside two nested, unclosed labels; axe-core flagged “multiple labels” on 22 sample pages (Step 2 part A). The text fields still get a correct name from their `aria-label`.
- **Impact:** Screen reader users hear “checkbox, not checked” with no indication of what they would agree to by checking it, on a form shown on almost every page. Voice-control users cannot select it by saying its visible text. The broken labels also mean that clicking a label does not reliably move focus to its field.
- **Recommendation:** Remove the `aria-label` from the checkbox and point the visible label at it (`for="formCheckbox"`); close each `<label>` and connect it with `for` to its field's `id`, after which the `aria-label` attributes on the text fields can be removed. Apply the fix in the form template so the footer and Contact forms share it.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 4.1.2 Name, Role, Value (Level A), 1.3.1 Info and Relationships (Level A), and 2.5.3 Label in Name (Level A).

### Fare and project tables mark their header row as ordinary cells

- **Finding ID:** A11Y-NITA-008
- **Page or component:** [Paying for your ride](https://nita.illinois.gov/riders/paying-for-your-ride): the three Metra fare tables (one-way, day passes, monthly) and the Regional Passes table, inside accordions; the project tables on [Access to Transit](https://nita.illinois.gov/communities/access-to-transit-program) (22 rows) and [Community Planning](https://nita.illinois.gov/communities/community-planning) (11 rows).
- **Priority:** Medium
- **Evidence:** With the accordions opened, the tables were read from the DOM and Chrome's accessibility tree on 2026-11-30 ([`accordion-tables.txt`](../../../evidence/accessibility/2026-11-30/step2b/accordion-tables.txt), [`aria-snapshots.txt`](../../../evidence/accessibility/2026-11-30/step2b/aria-snapshots.txt)). In these six tables the header row (“Zone, 1 – 2, 1 – 3, 1 – 4, 2 – 4”; “Applicant, County, Project Type, Project Description”) is made of `<td>` cells with bold text and is exposed as ordinary cells. The CTA and Pace, Children, and Students tables on the same page use `<th>` and are exposed with column headers, so the pattern depends on how each table was entered in the CMS. The AEO review recorded the same tables ([Step 3 part C](../../../evidence/aeo/2026-11-26/step3c/README.md)).
- **Impact:** When a screen reader user moves through a fare cell, the zone it belongs to is not announced, so each fare amount has to be matched to its zone by memory. Metra fares are information riders act on, and the project tables are the main content of two community program pages.
- **Recommendation:** Mark the header row of each table with `<th scope="col">` (and the first column with `<th scope="row">` where it names the row, such as “One-Way” or the applicant). If the CMS table field cannot produce header cells, enable the editor's header-row option or adjust the table template.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.3.1 Info and Relationships (Level A).

### Meeting Materials marks dates, meeting types, and link labels all as level-2 headings

- **Finding ID:** A11Y-NITA-009
- **Page or component:** [Meeting Materials](https://nita.illinois.gov/about-nita/boards-and-committees/meeting-materials), meeting card template.
- **Priority:** Medium
- **Evidence:** Chrome's accessibility tree on 2026-11-30 ([`headings.csv`](../../../evidence/accessibility/2026-11-30/step2b/headings.csv), [`aria-snapshots-2.txt`](../../../evidence/accessibility/2026-11-30/step2b/aria-snapshots-2.txt)) lists 152 headings: 1 H1, 146 H2, and 5 H3. The H2s are 29 meeting dates, 29 meeting types, and 84 link labels placed as headings inside the links (“Agenda” 29 times, “Minutes” 20, “Slides” 19, “Watch” 16). For example, a card reads: H2 “November 12, 2026”, H2 “Board Meeting”, then links containing H2 “Agenda”, H2 “Watch”, H2 “Slides”. The AEO review found the same count on 2026-11-26.
- **Impact:** Screen reader users often move through a page by headings. Here the heading list is 146 entries at one level, mostly repeated words such as “Agenda”, which do not say which meeting they belong to, so finding the materials for one meeting by headings is slow and confusing. This page is the main public source for board and committee meeting materials.
- **Recommendation:** Keep one heading per meeting that combines the date and type (for example H2 “Board Meeting, November 12, 2026”) and turn the “Agenda”, “Minutes”, “Slides”, and “Watch” labels into plain link text, optionally with visually hidden context (“Agenda, Board Meeting, November 12, 2026”). Group meetings under H2 sections (“Upcoming meetings”, “Past meetings”) with each meeting as H3 if a further level is useful.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 1.3.1 Info and Relationships (Level A) and 2.4.6 Headings and Labels (Level AA).

### Text typed into the newsletter sign-up is white on a white field

- **Finding ID:** A11Y-NITA-014
- **Page or component:** Newsletter sign-up (Mailchimp form) in the blog article sidebar and on the news and press-release listings, for example [NITA expands the Access fare pilot](https://nita.illinois.gov/blog/2026/10/01/nita-expanding-access-pilot-program-to-cta-and-pace-starting-october-1-offering-income-based-reduced-fare-transit-regionwide).
- **Priority:** Medium
- **Evidence:** On 2026-11-30 sample text was typed into the email, first-name, and last-name fields without submitting. Each field's computed text color is `rgb(255, 255, 255)` on a `rgb(255, 255, 255)` field (1:1), and the typed text does not appear ([`input-text-check.txt`](../../../evidence/accessibility/2026-11-30/step2c/input-text-check.txt), [screenshot](../../../evidence/accessibility/2026-11-30/step2c/screenshots/newsletter-typed.png)). Axe-core flagged the same fields for review in Step 2 part A.
- **Impact:** Anyone signing up cannot see or check what they type, so typing mistakes in the email address go unnoticed and the sign-up may fail silently. People with cognitive or motor disabilities, who are more likely to need to review their input, are most affected.
- **Recommendation:** Set the field text color to the site's dark text color (for example `#00293a`, 15.24:1 on white) in the newsletter form's styles, and check the placeholder and focus styles at the same time.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.4.3 Contrast (Minimum) (Level AA).

### Tables and layout blocks are cut off or push the page sideways at 320 px and 200% zoom

- **Finding ID:** A11Y-NITA-015
- **Page or component:** Content sections wrapped in `div.overflow-hidden` on [Maintaining and improving the system](https://nita.illinois.gov/transit-funding/improving-the-system), [Access to Transit](https://nita.illinois.gov/communities/access-to-transit-program), [Community Planning](https://nita.illinois.gov/communities/community-planning), [Contact](https://nita.illinois.gov/contact), the [2027 budget](https://nita.illinois.gov/transit-funding/2027-regional-transit-budget), and [Accessible transit](https://nita.illinois.gov/riders/accessible-transit); report-type lists on [Ride Safe App](https://nita.illinois.gov/safety/app).
- **Priority:** Medium
- **Evidence:** On 2026-11-30 each page was rendered at 320 px wide (the equivalent of 400% zoom) and at 640 px with double pixel density (200% zoom) ([`visual-summary.csv`](../../../evidence/accessibility/2026-11-30/step2c/visual-summary.csv)). Containers with `overflow: hidden` cut off content with no scroll bar:
  - Maintaining and improving the system: the capital program tables lose the 2030, 2031, and Total columns at 200% zoom (383 px hidden) and more at 320 px (703 px) ([screenshot at 200%](../../../evidence/accessibility/2026-11-30/step2c/screenshots/crop-improving-table--zoom200.png)).
  - Access to Transit: the Project Description column at 320 px (226 px hidden; [screenshot](../../../evidence/accessibility/2026-11-30/step2c/screenshots/crop-access-to-transit-table--reflow320.png)).
  - Community Planning (99 px), Contact (190 px), the 2027 budget highlights and steps (14–28 px), and Accessible transit (18 px), all at 320 px.
  - On Ride Safe App, the 72 px H1 is cut off at 320 px, showing “somethin” and “discreetl” ([screenshot](../../../evidence/accessibility/2026-11-30/step2c/screenshots/crop-ride-safe-hero--reflow320.png); recorded in `UX-NITA-023`), and the report-type lists in a layout table widen the page to 391 px.

  The UX review recorded the Community Planning table on mobile (`UX-NITA-021`) and the Ride Safe heading (`UX-NITA-023`).
- **Impact:** People who zoom in or use large text cannot reach the hidden columns at all: the capital program totals and project descriptions disappear without any sign that something is missing. On Ride Safe App they must scroll sideways to read each line.
- **Recommendation:** Wrap each data table in a container that scrolls horizontally (`overflow-x: auto`, with `tabindex="0"` and an accessible name so keyboard users can scroll it), or let narrow tables stack their cells. Remove `overflow: hidden` from the content section wrappers, give the Ride Safe heading responsive font sizes, and lay out the budget highlights and Ride Safe report types with flexible columns instead of tables.
- **Implementation complexity:** Medium (shared section wrapper plus several tables; assumes the wrapper is one template component).
- **Related standard:** WCAG 2.1 success criteria 1.4.10 Reflow (Level AA) and 1.4.4 Resize Text (Level AA). Data tables are exempt from reflow only if their content can still be reached by scrolling.

### The intro banner hides more text when users increase text spacing

- **Finding ID:** A11Y-NITA-017
- **Page or component:** Intro banner (text and photo) at the top of inner pages; 10 of the 24 sample pages.
- **Priority:** Medium
- **Evidence:** On 2026-11-30 each page was rendered at 1280×800 with the WCAG text-spacing values applied (line height 1.5, paragraph spacing 2em, letter spacing 0.12em, word spacing 0.16em) ([`visual-summary.csv`](../../../evidence/accessibility/2026-11-30/step2c/visual-summary.csv)). The banner's fixed height with `overflow: hidden` then hides 48–316 px of its text:
  - On 3 pages nothing is hidden at default spacing: [How to ride](https://nita.illinois.gov/riders/how-to-ride) (70 px), the 2027 budget (48 px), and Maintaining and improving the system (124 px).
  - On 7 pages text is already hidden at default spacing and more is hidden with spacing, for example [Pension Committee](https://nita.illinois.gov/about-nita/boards-and-committees/pension-committee) (152 px, then 316 px; [screenshot](../../../evidence/accessibility/2026-11-30/step2c/screenshots/crop-pension-banner--spacing.png)) and Meeting Materials (21 px, then 228 px).

  The UX review recorded the default-spacing problem (`UX-NITA-018`).
- **Impact:** People who use custom style sheets or browser extensions to space text more widely, often because of dyslexia or low vision, lose the end of the page introduction, which on several pages states what the program is or who to contact.
- **Recommendation:** Remove the fixed height and `overflow: hidden` from the banner's text column so it grows with its content (the fix for `UX-NITA-018`), then re-test with the text-spacing values.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.4.12 Text Spacing (Level AA).

### Ride Safe App hero text is hard to read over the lighter part of its gradient

- **Finding ID:** A11Y-NITA-018
- **Page or component:** Hero section of [Ride Safe App](https://nita.illinois.gov/safety/app).
- **Priority:** Medium
- **Evidence:** The hero background runs from dark blue at the top to light blue at the bottom. On 2026-11-30 the background behind each text element was captured with the text hidden, and the contrast was computed against every pixel ([`contrast-results.csv`](../../../evidence/accessibility/2026-11-30/step2c/contrast-results.csv), [screenshot](../../../evidence/accessibility/2026-11-30/step2c/screenshots/ride-safe-hero--desktop.jpg)):
  - the white subtitle “One free app and one text number for CTA, Metra, and Pace.” is 4.36:1 at desktop width;
  - the white label of the “Text 312.313.9015” button, on a transparent button, is 3.41:1;
  - the “Public Safety” breadcrumb link (`#0a7fae`) is 2.77–3.05:1.

  The minimum for this text size is 4.5:1.
- **Impact:** The page's main actions and the line that explains the service are harder to read for people with low vision, on the page riders use to report safety concerns. The same “Text” button also starts a phone call instead of a text message (`UX-NITA-029`).
- **Recommendation:** Keep the hero text on the dark part of the gradient or add a solid dark backing behind the text column; give the “Text” button a solid dark fill with white text (it reaches 15.24:1 on `#00293a`); and use the light link color `#6dcff6` for the breadcrumb on dark backgrounds (`A11Y-NITA-002`).
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.4.3 Contrast (Minimum) (Level AA).

### Choosing an option in several drop-down menus opens a page immediately, without a Go button or warning

- **Finding ID:** A11Y-NITA-021
- **Page or component:** Homepage Quick Links menu; the four map selectors on [How to ride](https://nita.illinois.gov/riders/how-to-ride); the year filters on the [blog](https://nita.illinois.gov/blog) and [press-release listing](https://nita.illinois.gov/news/press-releases); the category and year filters on [Meeting Materials](https://nita.illinois.gov/about-nita/boards-and-committees/meeting-materials).
- **Priority:** Medium
- **Evidence:** On 2026-11-30 each menu was focused and its second option chosen ([`select-change.txt`](../../../evidence/accessibility/2026-11-30/step2d/select-change.txt)):
  - Quick Links went straight to About NITA.
  - The map selector opened the 35th Lou Jones neighborhood map PDF in a new tab.
  - The year and category filters reloaded the page with the filter applied. The Meeting Materials category filter loads a page under the former `/about-rta/` path.

  None of these menus has a Go or Apply button, and the text next to them does not say that choosing an option opens a page. The state menu in the Contact form, tested as a control case, does not act on change.
- **Impact:** With a keyboard on Windows, pressing the down arrow on a closed menu selects the next option immediately, so the page changes before the user can look at the other options; screen reader users are moved to a new page or tab without warning. For people with cognitive or visual disabilities an unexpected new tab with a PDF is disorienting.
- **Recommendation:** Add a Go or Apply button and act only when it is pressed, or turn the Quick Links and map menus into lists of links. If a menu must act on change, say so in its label (for example “Choose a map to open it as a PDF in a new tab”).
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 3.2.2 On Input (Level A).

### Empty links receive keyboard focus on How to ride, Section 5310, and two other pages

- **Finding ID:** A11Y-NITA-003
- **Page or component:** [How to ride](https://nita.illinois.gov/riders/how-to-ride) (breadcrumb); [Section 5310](https://nita.illinois.gov/region/section-5310) (document cards); [Grant support letters](https://nita.illinois.gov/grant-support-letters) and the [2025 regional transit budget](https://nita.illinois.gov/transit-funding/2025-regional-transit-budget) (body text).
- **Priority:** Low
- **Evidence:** Axe-core `link-name` violations on 2026-11-30, confirmed on the live pages ([`context-check.txt`](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/context-check.txt)): How to ride has `<li><a href="#" class="text-xl text-nitalinkblue-500"></a></li>` at the end of the breadcrumb; Section 5310 has three `<a href="…pdf"><!-- Document Footer start --> </a>` elements, one per document card (Program Management Plan, HSTP, Subrecipient Guide); the other two pages contain `<a …><br></a>` links pasted into the text (to a congressional letter PDF and a Pace Zoom webinar). All are invisible (zero size) but in the tab order.
- **Impact:** Keyboard users reach a focus stop with nothing visible on screen, and screen reader users hear “link” with no name or only a file address. On Section 5310 the same documents also have visible links, so no content is lost, but the extra stops are confusing.
- **Recommendation:** Remove the empty `<a href="#">` from the breadcrumb template, remove or close the empty link that the document card template opens before its footer, and delete the two empty links from the page text in the CMS.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 2.4.4 Link Purpose (In Context) (Level A) and 4.1.2 Name, Role, Value (Level A).

### Breadcrumb lists contain the current page name as loose text

- **Finding ID:** A11Y-NITA-004
- **Page or component:** Breadcrumb component on inner pages: 18 of 24 sample pages and 54 of 72 sweep pages, for example [Access Program](https://nita.illinois.gov/riders/access).
- **Priority:** Low
- **Evidence:** Axe-core `list` violation on 2026-11-30, confirmed on the live page: `<ul class="text-lg lg:text-xl p-6 pt-10"> <li class="inline text-nitalinkblue-500"><a href="https://nita.illinois.gov/riders">Riders</a></li> / Access Program </ul>`. The separator and the current page name sit directly inside the `<ul>` instead of a list item ([screenshot](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/nita-breadcrumb.png)).
- **Impact:** Screen readers announce the breadcrumb as a list of one item and may read or skip the loose text inconsistently, so the current page's position in the website is less clear. The breadcrumb is also not inside a `<nav>` element, so it is not identified as breadcrumb navigation (raw HTML checked with curl on 2026-11-30).
- **Recommendation:** Put each breadcrumb entry, including the current page, in its own `<li>`, wrap the list in `<nav aria-label="Breadcrumb">`, mark the current page with `aria-current="page"`, and draw the separators with CSS so they are not read.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.3.1 Info and Relationships (Level A).

### The newsletter button reads “Subscribe” but is named “Submit”

- **Finding ID:** A11Y-NITA-005
- **Page or component:** Newsletter sign-up in the blog article sidebar and on the news and press-release listings (14 of the scanned pages, for example [NITA expands the Access fare pilot](https://nita.illinois.gov/blog/2026/10/01/nita-expanding-access-pilot-program-to-cta-and-pace-starting-october-1-offering-income-based-reduced-fare-transit-regionwide)).
- **Priority:** Low
- **Evidence:** Axe-core `label-content-name-mismatch` violation on 2026-11-30, confirmed on the live page: `<button id="mc-embedded-subscribe" aria-label="Submit" …>Subscribe</button>` ([screenshot](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/nita-newsletter-button.png)). The `aria-label` replaces the visible text as the button's name.
- **Impact:** Voice-control users who say “click Subscribe” are not understood, because the button's name is “Submit”. Screen reader users hear a different word from the one on screen.
- **Recommendation:** Remove the `aria-label`, or change it to “Subscribe”.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 2.5.3 Label in Name (Level A).

### Embedded Vimeo videos have no title

- **Finding ID:** A11Y-NITA-006
- **Page or component:** Vimeo embeds on [Ride Safe App](https://nita.illinois.gov/safety/app) (two videos), [Save ADA](https://nita.illinois.gov/saveada), and [Take action](https://nita.illinois.gov/take-action).
- **Priority:** Low
- **Evidence:** Axe-core `frame-title` violations on 2026-11-30, confirmed on the live page: `<iframe src="https://player.vimeo.com/video/1248108371?…" … class="w-full h-auto aspect-video rounded-3xl"></iframe>` has no `title` ([`confirmation.txt`](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/confirmation.txt)). The YouTube embeds on other pages have titles (for example “About NITA Ride Safe”).
- **Impact:** Screen reader users moving through the page hear an unnamed frame and cannot tell what the video is before entering it.
- **Recommendation:** Add a `title` that names each video (for example `title="Video: How to use the Ride Safe app"`) in the Vimeo embed template or field.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 4.1.2 Name, Role, Value (Level A).

### Heading levels on several pages do not match the page structure

- **Finding ID:** A11Y-NITA-010
- **Page or component:** Related-content and call-to-action blocks, intro text, and contact blocks on 10 of the 24 sample pages.
- **Priority:** Low
- **Evidence:** Chrome's accessibility tree on 2026-11-30 ([`headings.csv`](../../../evidence/accessibility/2026-11-30/step2b/headings.csv)):
  - Secondary blocks are marked as a second or third H1 on 8 pages, for example “Recent Blog Posts” ([Accessible transit](https://nita.illinois.gov/riders/accessible-transit)), “Related Articles” ([Community Planning](https://nita.illinois.gov/communities/community-planning)), “Three ways to get involved today” ([2027 budget](https://nita.illinois.gov/transit-funding/2027-regional-transit-budget)), and “Newsletter” and “Disclaimer” ([About NITA](https://nita.illinois.gov/about-nita)). The SEO review recorded the same H1s as an observation.
  - Full sentences are marked as H3 headings on About NITA (“Stakeholders and news media can learn about recent work…”) and [Communities](https://nita.illinois.gov/communities) (“NITA has developed several toolkits and educational resources…”), and a 100-character list of topics is an H2 on [Contact](https://nita.illinois.gov/contact).
  - Empty H2s on Community Planning (after the project table) and [How to ride](https://nita.illinois.gov/riders/how-to-ride) (the trip planner's error placeholder).
  - Contact jumps from H2 to H5 (“NITA Administrative Offices”).
- **Impact:** Screen reader users who list or jump between headings get a misleading outline: several top-level headings that are not the page topic, sentences in the heading list, and empty headings that are announced as “heading level 2” with nothing after them.
- **Recommendation:** Reserve H1 for the page title in the templates; make the related-posts, newsletter, and call-to-action block titles H2; use paragraph styles for intro sentences instead of heading levels; remove the empty headings (render the trip planner's error heading only when there is an error); and change the Contact H5 to H3.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 1.3.1 Info and Relationships (Level A) and 2.4.6 Headings and Labels (Level AA).

### The main landmark sits inside the header and wraps only the introduction, and there is no skip link

- **Finding ID:** A11Y-NITA-011
- **Page or component:** Page template on all 24 sample pages.
- **Priority:** Low
- **Evidence:** Raw HTML (curl) and Chrome's accessibility tree on 2026-11-30 ([`landmarks.csv`](../../../evidence/accessibility/2026-11-30/step2b/landmarks.csv)):
  - On every page the first `<main>` is inside `<header>` and contains only the page title and introduction; the rest of the page content sits between `</header>` and `<footer>` outside any landmark.
  - Six pages have more than one `<main>`: the homepage has four (one per carousel slide), [Discounted Fare and Ride Free Programs](https://nita.illinois.gov/riders/free-and-reduced-fare-programs) five, and Access Program, Accessible transit, How to ride, and Paying for your ride two each.
  - No page has a skip link. The first focusable element is the “Careers” link, and 12 to 14 visible focus stops come before the page content.
- **Impact:** Screen reader users who jump to the main landmark land on the introduction, but the landmark list shows several “main” regions and leaves most of the content unmarked, so landmark navigation does not reflect the page. Keyboard users without a screen reader must tab through the header on every page. Headings still let screen reader users reach the content, so this is not a blocking barrier.
- **Recommendation:** Use one `<main>` per page that starts at the page title and ends before the footer, outside `<header>`; use `<section>` or `<div>` for carousel slides and content blocks; and add a “Skip to main content” link as the first focusable element, visible on focus.
- **Implementation complexity:** Medium (changes the shared page layout template; assumes one template change covers all pages).
- **Related standard:** WCAG 2.1 success criterion 1.3.1 Info and Relationships (Level A); the skip link supports 2.4.1 Bypass Blocks (Level A), which the headings already satisfy.

### Personal-information fields do not identify their purpose for autofill

- **Finding ID:** A11Y-NITA-012
- **Page or component:** Footer contact form (first name, last name, email, home phone); [Contact](https://nita.illinois.gov/contact) form (also address, city, state, ZIP code); [2027 budget](https://nita.illinois.gov/transit-funding/2027-regional-transit-budget) comment form (first name, last name, email, city); newsletter sign-up on blog articles (email, first name, last name).
- **Priority:** Low
- **Evidence:** None of these fields has an `autocomplete` attribute ([`fields.csv`](../../../evidence/accessibility/2026-11-30/step2b/fields.csv), DOM read on 2026-11-30); the footer email field is also `type="text"` rather than `type="email"`.
- **Impact:** People with cognitive or motor disabilities, and anyone on a phone, rely on the browser to fill in their name, email, and address reliably. Without `autocomplete`, browsers must guess, and assistive tools that add icons or familiar labels to fields cannot identify them.
- **Recommendation:** Add the standard tokens to each field, for example `autocomplete="given-name"`, `"family-name"`, `"email"`, `"tel"`, `"street-address"`, `"address-level2"` (city), `"address-level1"` (state), and `"postal-code"`, and change the footer email field to `type="email"`.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.3.5 Identify Input Purpose (Level AA).

### The footer's social-media icons make every page scroll sideways on narrow screens

- **Finding ID:** A11Y-NITA-016
- **Page or component:** Footer social-link row on every page.
- **Priority:** Low
- **Evidence:** On 2026-11-30, every one of the 24 sample pages was 336 px wide at a 320 px viewport, and 867 px wide at 812 px landscape (where the fixed language switcher also extends past the edge). In both cases the element past the edge is the footer's row of social-media links (`div.flex.mt-12.space-x-6`); at 320 px the TikTok icon is cut off ([screenshot](../../../evidence/accessibility/2026-11-30/step2c/screenshots/crop-footer-social--reflow320.png), [`visual-summary.csv`](../../../evidence/accessibility/2026-11-30/step2c/visual-summary.csv)). The UX review recorded footer overflow at 768–950 px (`UX-NITA-017`).
- **Impact:** People who zoom in or use a small phone get a page that moves sideways as they scroll, which makes reading harder, and the last social link is partly hidden.
- **Recommendation:** Let the social-link row wrap (`flex-wrap`) or reduce the spacing between icons at narrow widths; fix it together with `UX-NITA-017`.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.4.10 Reflow (Level AA).

### The search button and the back-to-top button show no focus indicator and have unclear names

- **Finding ID:** A11Y-NITA-022
- **Page or component:** Header search button (the arrow next to the “Search” field) on every page; back-to-top button (`#myBtn`) that appears at the bottom right of long pages after scrolling.
- **Priority:** Low
- **Evidence:** In the keyboard traversal on 2026-11-30, with CSS transitions disabled, both buttons gain only a transparent outline (`outline: 2px solid rgba(0, 0, 0, 0)`) when focused, with no change of border, background, or shadow ([`focus-indicator-missing.csv`](../../../evidence/accessibility/2026-11-30/step2d/focus-indicator-missing.csv)). The focused and unfocused screenshots of the search button are identical ([unfocused](../../../evidence/accessibility/2026-11-30/step2d/focus-shot-search-button--unfocused.png), [focused](../../../evidence/accessibility/2026-11-30/step2d/focus-shot-search-button--focused.png)). The search button is the 12th focus stop on all 24 NITA sample pages, and its accessible name is “Submit”. The back-to-top button (42×42 px) was reached on 4 long pages; it is an `<a href="#">` with no text or accessible name.
- **Impact:** A keyboard user who tabs from the search field cannot see that focus is on the search button. On long pages they reach an unnamed, invisible-on-focus control near the end of the page. Screen reader users hear “Submit” instead of “Search”, and nothing for the back-to-top link.
- **Recommendation:** Give both buttons a visible focus style (for example the site's `focus:ring` style or a 2 px dark outline with offset), name the search button “Search” (`aria-label="Search"`), and give the back-to-top link a name such as “Back to top”.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 2.4.7 Focus Visible (Level AA) and 4.1.2 Name, Role, Value (Level A).

## Positive Observations

- The global navigation has the same 95 links in the same order on all 24 sample pages, and the footer is the same wherever the footer form appears ([`nav-consistency.txt`](../../../evidence/accessibility/2026-11-30/step2b/nav-consistency.txt)).
- Every page declares `lang="en"`, and after a language change with the Weglot switcher the page's `lang` changes to the chosen language (checked for Spanish, Polish, and Arabic); each language option in the switcher is marked with its own `lang` ([`weglot-lang.txt`](../../../evidence/accessibility/2026-11-30/step2b/weglot-lang.txt)).
- The CTA and Pace fares, passes, children's fares, and student fares tables use header cells that are exposed as column headers ([`accordion-tables.txt`](../../../evidence/accessibility/2026-11-30/step2b/accordion-tables.txt)).
- The 2027 budget comment form and the newsletter sign-up label every field with a connected `<label>`, and the YouTube embeds have descriptive titles.
- The accessible-features video on Accessible transit has captions (UX review, 2026-11-26).
- Form field boundaries reach at least 3:1 against their background (footer fields 15.24:1, trip planner 14.26:1), pages show no orientation lock, and the homepage carousel heading has strong contrast over its slide (14.26:1) ([Step 2 part C](../../../evidence/accessibility/2026-11-30/step2c/README.md)).
- Apart from the capital program tables, the sample pages keep all their content at 200% zoom.
- There are no keyboard traps: focus moves through and out of the Vimeo embeds and the trip planner's date and time fields. Hidden mega-menu and mobile-menu links are kept out of the tab order, and links and menu buttons show the browser's focus ring ([Step 2 part D](../../../evidence/accessibility/2026-11-30/step2d/README.md)).

## Limitations

- The review covers a representative sample of pages, components, journeys, and documents, not every page or interaction on the website.
- Automated rules check only part of each WCAG criterion; no criterion is considered met on a clean automated result alone.
- Forms are tested only with empty or invalid values; no form is submitted with valid data, so server-side errors and confirmation messages are not verified.
- Mobile results come from Chromium device emulation, except the VoiceOver check on an iPhone. One screen reader (VoiceOver) is tested; others, such as JAWS, NVDA, and TalkBack, are not.
- Documents are checked by machine only (`pdfinfo` and veraPDF); reading order, alternative-text quality, and whether tags match the content are not judged.
- No testing with people with disabilities, and no access to the CMS, so authoring controls such as required alternative-text fields cannot be verified.
- Which ADA Title II compliance date applies to NITA, and whether a rule exception applies to any content, are legal determinations outside this audit.
