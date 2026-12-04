# Accessibility & ADA — mytransitbenefit.com

## Assessment scope

- **Website:** [mytransitbenefit.com](https://www.mytransitbenefit.com/)
- **Review date:** 2026-11-30 to 2026-12-02
- **Pages, templates, or journeys reviewed:** all four pages of the website (Homepage, Behind the benefits, Employees, Employers), two key journeys (reach Login as an employee; estimate savings as an employer), and the transit benefit set-up guide (listed under Coverage).
- **Standard:** Web Content Accessibility Guidelines (WCAG) 2.1 Level A and AA, the technical standard of the Department of Justice's ADA Title II rule for state and local government websites.
- **Methods and tools:** axe-core 4.14.1 run through Playwright 1.65.1 with Google Chrome 158 at desktop (1280×800) and mobile (375×812) widths; scripted keyboard, reflow, zoom, and text-spacing checks; manual operation of components in the browser; `pdfinfo` and veraPDF for the set-up guide; a VoiceOver session on macOS Safari and an iPhone on 2026-12-02, covering a selection of steps. Evidence already collected in the SEO, AEO, and UX reviews was reused where it applied. Evidence collection and analysis were AI-assisted; the audit team reviewed each result and the final report.

## Summary

The review found 14 issues: 5 Medium and 9 Low. No issue blocks a task on this website, so none is Critical or High. The issues fall into four themes:

- **The savings calculator, the website's main interactive feature:** its fields have no programmatic labels, its results are not announced, and it accepts letters and negative amounts, showing “$NaN” or negative savings.
- **Header and navigation:** each header menu link is wrapped in a button that does nothing, so in Safari the menu cannot open those pages from the keyboard; the mobile menu does not close with Escape and lets focus move under it, the Login drop-down is marked up as an application menu, and pages have no main landmark.
- **The contact form and the employer set-up guide:** the form's required fields are marked only with a low-contrast asterisk that assistive technology does not receive, and its personal-information fields do not support autofill; the set-up guide that employers use to join the program is an untagged PDF.
- **Images, links, and contrast:** images and icons are named with file names and the logos with the former agency's name, four “Learn More” links lead to different pages, the current-page link falls just below the contrast minimum, and the hero caption loses its dark background at medium widths.

Thirteen of the 14 recommendations are template or component changes for the web developer; 2 also involve content edits, and 1 is a document fix. Two need a decision from NITA: whether the header will have submenus, and whether the account portals open in the same tab ([recommendation types and confirmations](#recommendation-types-and-confirmations)).

Positive results: the contact form is labeled correctly, the navigation and footer are identical on all four pages, and the pages reflow at 320 px without losing content. The keyboard review found a visible indicator on every focus stop, no traps, and focus that leaves the embedded map. The VoiceOver session on 2026-12-02 tested the calculator, the header menu, and the contact form, not these positive results.

This review identifies accessibility barriers and potential ADA Title II compliance risks; it is not a legal determination or certification.

### ADA Title II risk summary

This summary describes which barriers are most likely to matter under the Department of Justice's Title II rule. It is not a legal determination. Which compliance date applies, and whether a rule exception applies to any content, are for NITA's counsel.

**Rule status:** checked again on 2026-12-01 and unchanged ([evidence](../../../evidence/accessibility/2026-12-01/step4d/README.md); details in the [nita.illinois.gov report](nita-illinois-gov.md#ada-title-ii-risk-summary)). The standard is WCAG 2.1 Level A and AA, and the compliance dates are 2027-04-26 or 2028-04-26, depending on the entity.

No barrier on this website blocks a task, but four Medium-priority areas are the most likely to matter:
1. **Savings calculator, the website's main interactive feature:**
   - its fields have no programmatic labels ([`A11Y-MTB-001`](#savings-calculator-fields-have-no-programmatic-labels), Level A);
   - its results are not announced ([`010`](#the-savings-calculators-results-are-not-announced)).
2. **Header menu on every page:** each link is wrapped in a button that does nothing ([`A11Y-MTB-002`](#each-header-menu-link-is-wrapped-in-a-button-that-does-nothing), Level A). In Safari, keyboard users cannot open the linked pages from the menu; the same pages are linked from the homepage and the footer.
3. **The employer set-up guide ([`A11Y-MTB-008`](#the-transit-benefit-set-up-guide-is-an-untagged-pdf)):** it is linked as how employers set up the program. The rule's exception for documents posted before the compliance date does not extend to documents “currently used to apply for, gain access to, or participate in” a program (28 CFR 35.201(b)).
4. **The contact form's required fields ([`A11Y-MTB-012`](#required-fields-in-the-contact-form-are-marked-only-with-a-low-contrast-asterisk-that-is-not-exposed-to-assistive-technology), Level A).**

The transit benefit account portals reached through Login are password-protected services that were not audited. The ArcGIS map on Employers is a third-party embed with no accessibility finding.

### Findings at a glance

Findings are listed in report order, by priority. IDs are stable references assigned when each finding was created.

| ID | Finding | Priority | Complexity |
| --- | --- | --- | --- |
| [`A11Y-MTB-001`](#savings-calculator-fields-have-no-programmatic-labels) | Savings calculator fields have no programmatic labels | Medium | Low |
| [`A11Y-MTB-010`](#the-savings-calculators-results-are-not-announced) | The savings calculator's results are not announced | Medium | Low |
| [`A11Y-MTB-002`](#each-header-menu-link-is-wrapped-in-a-button-that-does-nothing) | Each header menu link is wrapped in a button that does nothing | Medium | Low |
| [`A11Y-MTB-008`](#the-transit-benefit-set-up-guide-is-an-untagged-pdf) | The transit benefit set-up guide is an untagged PDF | Medium | Low |
| [`A11Y-MTB-012`](#required-fields-in-the-contact-form-are-marked-only-with-a-low-contrast-asterisk-that-is-not-exposed-to-assistive-technology) | Required fields in the contact form are marked only with a low-contrast asterisk that is not exposed to assistive technology | Medium | Low |
| [`A11Y-MTB-009`](#the-mobile-menu-does-not-close-with-escape-and-focus-moves-under-the-open-menu) | The mobile menu does not close with Escape, and focus moves under the open menu | Low | Low |
| [`A11Y-MTB-014`](#images-and-icons-use-file-names-as-their-text-alternative-and-the-logos-name-the-former-agency) | Images and icons use file names as their text alternative, and the logos name the former agency | Low | Low |
| [`A11Y-MTB-006`](#pages-have-no-main-landmark-and-slogans-and-the-login-label-are-marked-as-headings) | Pages have no main landmark, and slogans and the Login label are marked as headings | Low | Low |
| [`A11Y-MTB-011`](#the-login-menu-on-employees-and-employers-is-marked-up-as-an-application-menu-but-works-like-a-list-of-links) | The Login menu on Employees and Employers is marked up as an application menu but works like a list of links | Low | Low |
| [`A11Y-MTB-005`](#four-learn-more-links-on-the-homepage-lead-to-different-pages) | Four “Learn More” links on the homepage lead to different pages | Low | Low |
| [`A11Y-MTB-013`](#the-savings-calculator-accepts-letters-and-negative-amounts-and-shows-nan-or-negative-savings) | The savings calculator accepts letters and negative amounts and shows “$NaN” or negative savings | Low | Low |
| [`A11Y-MTB-003`](#the-current-page-link-in-the-header-falls-just-below-the-contrast-minimum) | The current-page link in the header falls just below the contrast minimum | Low | Low |
| [`A11Y-MTB-007`](#the-homepage-hero-caption-loses-its-dark-background-at-medium-widths) | The homepage hero caption loses its dark background at medium widths | Low | Low |
| [`A11Y-MTB-004`](#the-contact-forms-personal-information-fields-do-not-identify-their-purpose-for-autofill) | The contact form's personal-information fields do not identify their purpose for autofill | Low | Low |

## Coverage

**Pages, journeys, and documents reviewed.** All four pages of the website (Homepage, Behind the benefits, Employees, and Employers) received the automated, scripted, and manual checks at desktop (1280×800) and mobile (375×812) widths. Two key journeys were followed end to end with the keyboard: understand the benefit and reach Login as an employee, and estimate savings as an employer. The transit benefit set-up guide (PDF) was checked by machine.

**Areas checked.** All areas of the agreed accessibility scope were checked:

| Area | Result |
| --- | --- |
| Evaluation against WCAG 2.1 Level AA | Every Level A and AA criterion has a result: findings under 13 criteria, no issue under 30, and 7 not applicable |
| Navigation and keyboard accessibility | [`A11Y-MTB-002`](#each-header-menu-link-is-wrapped-in-a-button-that-does-nothing), [`009`](#the-mobile-menu-does-not-close-with-escape-and-focus-moves-under-the-open-menu) |
| Screen reader compatibility | VoiceOver on macOS Safari and an iPhone on 2026-12-02, for the calculator, the header menu, and the contact form ([`A11Y-MTB-001`](#savings-calculator-fields-have-no-programmatic-labels), [`002`](#each-header-menu-link-is-wrapped-in-a-button-that-does-nothing), [`010`](#the-savings-calculators-results-are-not-announced), [`012`](#required-fields-in-the-contact-form-are-marked-only-with-a-low-contrast-asterisk-that-is-not-exposed-to-assistive-technology)); other names, roles, and states checked in the browser's accessibility tree ([`011`](#the-login-menu-on-employees-and-employers-is-marked-up-as-an-application-menu-but-works-like-a-list-of-links)) |
| Color contrast, typography, and visual accessibility | [`A11Y-MTB-003`](#the-current-page-link-in-the-header-falls-just-below-the-contrast-minimum), [`007`](#the-homepage-hero-caption-loses-its-dark-background-at-medium-widths) |
| Images and text alternatives | [`A11Y-MTB-014`](#images-and-icons-use-file-names-as-their-text-alternative-and-the-logos-name-the-former-agency) |
| Links | [`A11Y-MTB-005`](#four-learn-more-links-on-the-homepage-lead-to-different-pages) |
| Forms and instructions | [`A11Y-MTB-001`](#savings-calculator-fields-have-no-programmatic-labels), [`004`](#the-contact-forms-personal-information-fields-do-not-identify-their-purpose-for-autofill), [`012`](#required-fields-in-the-contact-form-are-marked-only-with-a-low-contrast-asterisk-that-is-not-exposed-to-assistive-technology), [`013`](#the-savings-calculator-accepts-letters-and-negative-amounts-and-shows-nan-or-negative-savings) |
| Interactive elements | [`A11Y-MTB-002`](#each-header-menu-link-is-wrapped-in-a-button-that-does-nothing), [`009`](#the-mobile-menu-does-not-close-with-escape-and-focus-moves-under-the-open-menu), [`010`](#the-savings-calculators-results-are-not-announced), [`011`](#the-login-menu-on-employees-and-employers-is-marked-up-as-an-application-menu-but-works-like-a-list-of-links) |
| Semantic HTML and accessibility attributes | [`A11Y-MTB-001`](#savings-calculator-fields-have-no-programmatic-labels), [`002`](#each-header-menu-link-is-wrapped-in-a-button-that-does-nothing), [`004`](#the-contact-forms-personal-information-fields-do-not-identify-their-purpose-for-autofill), [`006`](#pages-have-no-main-landmark-and-slogans-and-the-login-label-are-marked-as-headings) |
| Desktop and mobile experiences | [`A11Y-MTB-007`](#the-homepage-hero-caption-loses-its-dark-background-at-medium-widths), [`009`](#the-mobile-menu-does-not-close-with-escape-and-focus-moves-under-the-open-menu) |
| Documents (PDF) | [`A11Y-MTB-008`](#the-transit-benefit-set-up-guide-is-an-untagged-pdf) |
| Potential ADA Title II compliance risks | See the ADA Title II risk summary above |

**Not assessed.** The VoiceOver session covered the calculator, the header menu, and the contact form only. The mobile menu, the Login drop-down, landmarks, headings, and the set-up guide were not checked with a screen reader; their findings rest on the browser's accessibility tree and the keyboard checks. No other screen reader (JAWS, NVDA, or TalkBack) was tested. The reading order, alternative-text quality, and tag accuracy of the set-up guide were not judged.

**Not verifiable with public access.** Testing with people with disabilities, the CMS's authoring controls, the server's response to a valid contact form submission, and the password-protected transit benefit account portals reached through Login.

## Findings

### Savings calculator fields have no programmatic labels

- **Finding ID:** A11Y-MTB-001
- **Page or component:** Savings calculators on [Employees](https://www.mytransitbenefit.com/employees) (“Average transportation expenses per month” and the salary range) and [Employers](https://www.mytransitbenefit.com/employers) (“Number of employees” and “Average monthly transportation expense per employee”).
- **Priority:** Medium
- **Evidence:** Axe-core 4.14.1 reported `label` and `select-name` violations on both pages on 2026-11-30 at desktop and mobile widths ([`rule-summary.csv`](../../../evidence/accessibility/2026-11-30/step2a/rule-summary.csv)). On the live pages, each field's visible label is an `<h3>` above it, for example `<h3 class="text-xl pt-6 pb-2">Number of employees</h3> <input … id="employees" type="text">`; the inputs `trans_expense` and `employees` and the select `salary_rate` have no `<label>`, `aria-label`, or `aria-labelledby` ([`context-check.txt`](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/context-check.txt), [screenshot](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/mtb-calculator.png)). The contact form on the same pages labels every field correctly.

  In the VoiceOver session on 2026-12-02 ([results](../../../evidence/accessibility/2026-12-02/step3d/README.md)), the Employers fields were announced only as “text field” in macOS Safari, the second one with “$”. On Employees, in Safari on an iPhone, the visible title was read as separate text before each field, and the field itself only as “text field”.
- **Impact:** Screen reader users reach fields announced with no name (VoiceOver said only “text field”), so they must leave the field to find out what to enter; voice-control users cannot name the fields. The calculator is the main interactive feature for both audiences. Marking the labels as headings also puts field labels into the page outline that screen reader users navigate by (noted by the AEO review).
- **Recommendation:** Replace each `<h3>` with a `<label for="…">` styled the same way (or keep the visual style and add `aria-labelledby` pointing at it), and give the salary-range select a label that names it. Fix the calculator's announcements ([`A11Y-MTB-010`](#the-savings-calculators-results-are-not-announced)) and input checks ([`A11Y-MTB-013`](#the-savings-calculator-accepts-letters-and-negative-amounts-and-shows-nan-or-negative-savings)) in the same change; all three are in the same script and markup.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 1.3.1 Info and Relationships (Level A) and 4.1.2 Name, Role, Value (Level A).

### The savings calculator's results are not announced

- **Finding ID:** A11Y-MTB-010
- **Page or component:** Savings calculators on [Employees](https://www.mytransitbenefit.com/employees) and [Employers](https://www.mytransitbenefit.com/employers).
- **Priority:** Medium
- **Evidence:** Operated with the keyboard on 2026-11-30 at 1280×800 ([`mtb-components.txt`](../../../evidence/accessibility/2026-11-30/step3a/mtb-components.txt), screenshots [`mtb-calculator-employees.png`](../../../evidence/accessibility/2026-11-30/step3a/mtb-calculator-employees.png) and [`mtb-calculator-employers.png`](../../../evidence/accessibility/2026-11-30/step3a/mtb-calculator-employers.png)).
  - Typing values and moving on with Tab updates the results without a button. On Employees, entering $150 and choosing a salary range shows “Estimated Total Tax Rate: 12.65%” and “Savings Estimate $18.98 Monthly $227.76 Yearly”. On Employers, 25 employees at $120 shows “$253.50 Monthly $3,042.00 Yearly”.
  - The calculators contain no live region (`aria-live`, `role="status"`, or `<output>`), so nothing is announced when the results appear or change.
  - Focus moves on to the next element on the page, not to the results.
  - The fields are plain text inputs with no numeric input mode.
  - **VoiceOver, 2026-12-02 ([results](../../../evidence/accessibility/2026-12-02/step3d/README.md)):** on Employers, in macOS Safari, after `25` and `120` were typed and Tab was pressed, focus moved to a link further down and nothing was said about the estimate. On Employees, in Safari on an iPhone, the estimate was not announced either. After a salary range was chosen, VoiceOver moved to the top of the page, and the calculator had to be found again by swiping through the page. The page's script does not move focus, so the cause of the jump was not confirmed.
- **Impact:** Screen reader users get no signal that the estimate appeared or changed. They have to look for it in the content after the fields each time they change a value. On an iPhone, choosing a salary range also sent VoiceOver to the top of the page in the session, so the user had to find the calculator again before reading the result. The calculator is the main interactive feature for both audiences, and its fields are also unlabeled ([`A11Y-MTB-001`](#savings-calculator-fields-have-no-programmatic-labels)).
- **Recommendation:** Wrap the estimate in a polite live region (`role="status"`) so changes are announced once the values are complete. Use `inputmode="decimal"` (or `numeric` for the number of employees) to bring up a number keypad on phones. After the change, check with VoiceOver on an iPhone that choosing a salary range leaves focus on the selector.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 4.1.3 Status Messages (Level AA).

### Each header menu link is wrapped in a button that does nothing

- **Finding ID:** A11Y-MTB-002
- **Page or component:** Header menu on all four pages (“Behind the Benefits”, “I'm an Employer”, “I'm an Employee”).
- **Priority:** Medium
- **Evidence:** Axe-core `nested-interactive` violation on all four pages on 2026-11-30 (desktop). On the live homepage each item is `<button type="button" class="droptrigger …" aria-expanded="false"> <a href="…/behind-the-benefits">Behind the Benefits</a> </button>`. A keyboard test with Playwright on 2026-11-30 found two focus stops per item, the button and then the link; pressing Enter on the button does not open a menu or change the page, and `aria-expanded` stays `false`. The accessibility tree exposes each item as a button containing a link ([`mtb-menu-keyboard.txt`](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/mtb-menu-keyboard.txt)).

  In the VoiceOver session on the homepage in macOS Safari on 2026-12-02 ([results](../../../evidence/accessibility/2026-12-02/step3d/README.md)), Tab stopped once on each item, on the button, and VoiceOver announced it as “Behind the Benefits, collapsed, button” ([screenshot](../../../evidence/accessibility/2026-12-02/step3d/m34-voiceover-menu-item.png)). Pressing Return on “Behind the Benefits” did nothing, so the link inside could not be followed from the keyboard. VoiceOver's own commands (VO+Space, or moving into the item) did open the page. The other items use the same markup.
- **Impact:** Keyboard users meet a stop that does nothing on each item. In Chrome they need six Tab presses instead of three to cross the main navigation. In Safari the only stop is the button and Return does nothing, so keyboard users cannot open the linked pages from the menu; they can reach them through the links on the homepage and in the footer. VoiceOver announces each item as a collapsed button, which suggests a submenu that never opens, although VoiceOver users can open the page with VoiceOver's own commands. Some assistive technologies do not expose links nested inside buttons at all.
- **Recommendation:** Remove the `<button>` wrapper and keep the links, or, if submenus are planned, use a button that opens a list of links and updates `aria-expanded`.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 4.1.2 Name, Role, Value (Level A); also affects 2.4.3 Focus Order (Level A) and, in Safari, 2.1.1 Keyboard (Level A).

### The transit benefit set-up guide is an untagged PDF

- **Finding ID:** A11Y-MTB-008
- **Page or component:** [NITA Transit Benefit Program set-up guide](https://www.mytransitbenefit.com/uploads/files/general/NITA-TBP-Set-Up-Guide-mk-v2.pdf), linked from a button on [Employers](https://www.mytransitbenefit.com/employers).
- **Priority:** Medium
- **Evidence:** Checked on 2026-11-30 with `pdfinfo` 24.11.0 and veraPDF 1.30.0 (PDF/UA-1 profile) on the live file, which is identical to the copy saved by the AEO review ([Step 2 part E](../../../evidence/accessibility/2026-11-30/step2e/README.md#results), [`documents-summary.csv`](../../../evidence/accessibility/2026-11-30/step2e/documents-summary.csv)).
  - The 6-page guide is untagged (`Tagged: no`, made with Adobe InDesign 21.6). veraPDF finds no structure tree and 688 content items that are neither tagged nor marked as decorative.
  - Its visible headings (“Introduction”, “Setup Options”, “Decision 1: How will you handle employees whose monthly commute costs are greater than the pre-tax cap set by the IRS?”) and its bulleted options are therefore not available to assistive technology ([pages 2 and 3](../../../evidence/accessibility/2026-11-30/step2e/pages/tbp-setup-guide-2-3.png)).
  - The guide has no title; a viewer shows the file name.
  - The language is declared (`en-US`), and all text is real text.
- **Impact:** The guide is how employers learn to set up the transit benefit, and it is organized as a series of decisions. A screen reader user hears it as one stream of text, with no headings to jump between decisions and no lists to tell the options apart.
- **Recommendation:** Re-export the guide from InDesign with tags turned on, paragraph styles mapped to heading tags, and a document title (with “Show document title” turned on). Check the result with veraPDF or the Adobe Acrobat accessibility checker.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 1.3.1 Info and Relationships (Level A) and 2.4.2 Page Titled (Level A); WCAG techniques PDF9 (heading tags) and PDF18 (title).

### Required fields in the contact form are marked only with a low-contrast asterisk that is not exposed to assistive technology

- **Finding ID:** A11Y-MTB-012
- **Page or component:** Contact form at the bottom of all four pages; tested on [Employers](https://www.mytransitbenefit.com/employers).
- **Priority:** Medium
- **Evidence:** Tested on 2026-11-30 with empty and clearly invalid values; every POST request was blocked in the browser ([`form-errors.txt`](../../../evidence/accessibility/2026-11-30/step3b/form-errors.txt), [`form-details.txt`](../../../evidence/accessibility/2026-11-30/step3b/form-details.txt), [`search-contrast.txt`](../../../evidence/accessibility/2026-11-30/step3b/search-contrast.txt), [screenshot](../../../evidence/accessibility/2026-11-30/step3b/mtb-contact-form-labels.png)).
  - **Asterisks:** six of the seven fields (First Name, Last Name, Email, Phone Number, Company Name, Message) have a red asterisk added with CSS to labels with the class `required`.
  - **Contrast:** the asterisk is `#dd0000` on the dark-blue form background, 2.96:1.
  - **No explanation:** no text in the form says what the asterisk means.
  - **Not exposed:** no input has `required` or `aria-required`. Chrome's accessibility tree gives the First Name field the name “First Name*” with `required=false`.
  - **No check before sending:** submitted empty, the form tried to send at once. With “not-an-email” in the `type="email"` field, the browser showed its own message and moved focus to the field.
  - **Server response not observed:** the server's error response was not observed, because sending the form is outside the audit's access boundary.
  - **VoiceOver on macOS Safari, 2026-12-02 ([results](../../../evidence/accessibility/2026-12-02/step3d/README.md)):** the required fields were announced with “star”, not as required.
- **Impact:** Users with low vision may not see the asterisks, and no user is told what they mean. Screen reader users hear “star” in the field names, as VoiceOver confirmed, and are not told that the fields are required. Errors for empty required fields are left to the server's response, which could not be checked.
- **Recommendation:**
  - Write “(required)” in the label text, or add a legend explaining the asterisk, and raise its contrast to at least 4.5:1.
  - Add `required` to the required inputs and validate before sending, with errors next to the fields linked by `aria-describedby`.
  - On a test environment, check that the error and success banners are announced.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 3.3.2 Labels or Instructions (Level A), 1.3.1 Info and Relationships (Level A), and 1.4.3 Contrast (Minimum) (Level AA).

### The mobile menu does not close with Escape, and focus moves under the open menu

- **Finding ID:** A11Y-MTB-009
- **Page or component:** Mobile menu, shown at phone widths on all four pages.
- **Priority:** Low
- **Evidence:** Operated with the keyboard at 375×812 in a desktop browser on 2026-11-30 ([`mtb-components.txt`](../../../evidence/accessibility/2026-11-30/step3a/mtb-components.txt), [`mtb-followup.txt`](../../../evidence/accessibility/2026-11-30/step3a/mtb-followup.txt), [screenshot](../../../evidence/accessibility/2026-11-30/step3a/mtb-mobile-menu-covers-focus.png)).
  - The “Open menu” button is named and exposes `aria-expanded`. Enter opens the menu, and Tab moves through its links in order: Behind the Benefits, I'm an Employer, I'm an Employee, Employer Login, Employee Login, and the help email.
  - After the last menu link, Tab moves into the page. The first page link (“Behind the benefits”) is covered by the open menu.
  - Escape does nothing. Pressing Enter again on “Open menu” does not close the menu, and `aria-expanded` stays `true`.
  - “Close menu” closes it but leaves focus on the page body.
- **Impact:** Keyboard users of the phone layout, or of a zoomed-in browser, can use the menu. But after its last link they move to links they cannot see, and after closing it they start again from the top of the page.
- **Recommendation:** Keep Tab inside the open menu or close it when focus leaves, close it on Escape, and return focus to “Open menu” when it closes.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 2.4.3 Focus Order (Level A) and 2.4.7 Focus Visible (Level AA).

### Images and icons use file names as their text alternative, and the logos name the former agency

- **Finding ID:** A11Y-MTB-014
- **Page or component:** Image alternative text on the four pages: header and footer logos, the navigation and section icons, and content images.
- **Priority:** Low
- **Evidence:** All images on the four pages were inventoried and classified on 2026-11-30 ([`alt-review.csv`](../../../evidence/accessibility/2026-11-30/step3c/alt-review.csv), [`alt-summary.txt`](../../../evidence/accessibility/2026-11-30/step3c/alt-summary.txt)). Of 30 unique images:
  - **No `alt=""`:** none is marked as decorative.
  - **Icons:** 10 icons are named from their file. On the homepage and Behind the benefits, the four feature icons are named “Apply”, “Doing Business”, “Fare Integration”, and “Transit Funding”, but they illustrate items titled “Registration”, “Support”, “Benefits”, and “Flexibility” ([`mtb-icon-context.txt`](../../../evidence/accessibility/2026-11-30/step3c/mtb-icon-context.txt)).
  - **Content images:** 9 have file names, for example “Coworkers fn”, “Person on train fn”, “221107 NITA 1574 X3”, “Ventra iphone”, and “Vanpool”.
  - **Footer logo:** named “RTA”.
  - **Header logo link:** combines the image's “Northern Illinois Transit Authority Logo” with hidden text “Regional Transportation Authority”, so it is announced with both names.
  - **Partner logos:** the transit-agency logos in the footer are named correctly (“CTA”, “Metra”, “Pace”, “Amtrak”, “Chicago Water Taxi”).
- **Impact:** Screen reader users hear file names, and on the feature list a word that contradicts the item that follows (“Transit Funding, Flexibility”). The logos give two different agency names for the same link.
- **Recommendation:** Give `alt=""` to the feature icons and other decorative images, describe the photos that carry information, and name both logo links “NITA home” (removing the hidden “Regional Transportation Authority” text). The SEO review recorded the same pattern ([`SEO-MTB-005`](../02-seo/mytransitbenefit-com.md#image-alternative-text-repeats-file-names-and-the-footer-logo-is-labeled-rta)).
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.1.1 Non-text Content (Level A).

### Pages have no main landmark, and slogans and the Login label are marked as headings

- **Finding ID:** A11Y-MTB-006
- **Page or component:** Page template on all four pages.
- **Priority:** Low
- **Evidence:** Chrome's accessibility tree and DOM on 2026-11-30 ([`landmarks.csv`](../../../evidence/accessibility/2026-11-30/step2b/landmarks.csv), [`headings.csv`](../../../evidence/accessibility/2026-11-30/step2b/headings.csv)): no page has a `<main>` element or skip link; the H1 and the content that follows it are inside `<header>` or outside any landmark. On the homepage, Employees, and Employers, a slogan subtitle is an H3 directly under the H1 (for example “Simplify Your Commute and Save Big!”), skipping H2. On Employees, “Login” is a second H1. The calculator field labels marked as H3 are covered by [`A11Y-MTB-001`](#savings-calculator-fields-have-no-programmatic-labels).
- **Impact:** Screen reader users cannot jump to the main content by landmark, and the heading outline starts with slogans and a “Login” heading rather than the page sections. Headings still let users reach the content, so this is not a blocking barrier.
- **Recommendation:** Wrap the page content after the header in a single `<main>`, add a “Skip to main content” link, show the slogan subtitles as styled paragraphs, and present “Login” as a link or button rather than a heading (see also [`SEO-MTB-003`](../02-seo/mytransitbenefit-com.md#h1-headings-are-slogans-that-do-not-name-the-page-topic)).
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.3.1 Info and Relationships (Level A); the skip link supports 2.4.1 Bypass Blocks (Level A).

### The Login menu on Employees and Employers is marked up as an application menu but works like a list of links

- **Finding ID:** A11Y-MTB-011
- **Page or component:** The “Login” button and its drop-down (Employer, Employee) in the content of [Employees](https://www.mytransitbenefit.com/employees) and [Employers](https://www.mytransitbenefit.com/employers), at desktop widths.
- **Priority:** Low
- **Evidence:** Operated with the keyboard on Employees on 2026-11-30 ([`mtb-followup.txt`](../../../evidence/accessibility/2026-11-30/step3a/mtb-followup.txt), [screenshot](../../../evidence/accessibility/2026-11-30/step3a/mtb-login-open.png)); markup checked on both pages with curl.
  - The button (`<button @click="open = !open">Login</button>`) has no `aria-expanded` or `aria-haspopup`, so its state is not exposed.
  - Enter opens the drop-down, and Tab reaches its two links.
  - The drop-down has `role="menu"` and its links `role="menuitem"`, but the arrow keys do nothing. Its `aria-labelledby="options-menu"` points to an id that does not exist.
  - Escape does not close the drop-down; a click outside it does.
  - Both items open the account portals in a new tab (`target="_blank"`) without saying so.
- **Impact:** Screen reader users are told that a menu opened and that the arrow keys move through it, but they have to use Tab. They are not told whether the drop-down is open, and the portal opens in a new tab without warning, which can be disorienting.
- **Recommendation:** Remove `role="menu"` and `role="menuitem"` and treat the drop-down as a disclosure: add `aria-expanded` to the button, close the drop-down on Escape, and fix or remove `aria-labelledby`. Add “(opens in a new tab)” to the item names, or open the portals in the same tab.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 4.1.2 Name, Role, Value (Level A); opening a new window without notice is covered by advisory technique G201.

### Four “Learn More” links on the homepage lead to different pages

- **Finding ID:** A11Y-MTB-005
- **Page or component:** [Homepage](https://www.mytransitbenefit.com/): the employer and employee cards and the two news cards.
- **Priority:** Low
- **Evidence:** Chrome's accessibility tree on 2026-11-30 ([`aria-snapshots.txt`](../../../evidence/accessibility/2026-11-30/step2b/aria-snapshots.txt)) shows four links named “Learn More”, to `/employers`, `/employees`, and two former RTA blog posts. The text that explains each one is in a separate paragraph or plain text in the card, not in the same paragraph, list item, or a heading, so the link's purpose cannot be determined from the link and its programmatic context. Both product cards also use the same image text, “Transit benefit card”.
- **Impact:** Screen reader users who list links or move from link to link hear “Learn More” four times and cannot tell which is for employers, employees, or each news story without reading the surrounding text.
- **Recommendation:** Make each link name its destination, for example “Learn more about the program for employers” (visible text, or visually hidden text appended to “Learn More”), and give the news cards headings that the links follow.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 2.4.4 Link Purpose (In Context) (Level A).

### The savings calculator accepts letters and negative amounts and shows “$NaN” or negative savings

- **Finding ID:** A11Y-MTB-013
- **Page or component:** Savings calculator on [Employees](https://www.mytransitbenefit.com/employees) (and the same fields on [Employers](https://www.mytransitbenefit.com/employers)).
- **Priority:** Low
- **Evidence:** Tested on 2026-11-30 ([`form-details.txt`](../../../evidence/accessibility/2026-11-30/step3b/form-details.txt), [screenshot](../../../evidence/accessibility/2026-11-30/step3b/mtb-calculator-abc.png)). With a salary range chosen, the monthly expense field gave these results:
  - “abc”: “Savings Estimate $NaN Monthly $NaN Yearly”.
  - “-50”: “-$6.33 Monthly -$75.96 Yearly”.
  - “1e3”: read as 1,000.
  
  In every case the field is a plain text input with no format hint and no message.
- **Impact:** Users who make a typing error, including users with cognitive disabilities and screen reader users who cannot easily check what they typed, get a meaningless or negative estimate instead of being told what to enter.
- **Recommendation:** Accept digits and a decimal point only (`inputmode="decimal"` with validation). When the value is not a positive amount, show a short message next to the field, such as “Enter a monthly amount in dollars, for example 120”, linked with `aria-describedby`, and do not show an estimate. Make this change with the calculator's labels ([`A11Y-MTB-001`](#savings-calculator-fields-have-no-programmatic-labels)) and announcements ([`A11Y-MTB-010`](#the-savings-calculators-results-are-not-announced)).
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 3.3.1 Error Identification (Level A) and 3.3.3 Error Suggestion (Level AA) apply once a website detects an input error. The calculator detects none, so this is recorded as a usability barrier closely related to them, not as a failure.

### The current-page link in the header falls just below the contrast minimum

- **Finding ID:** A11Y-MTB-003
- **Page or component:** Header link for the current page (for example “I'm an Employee” on [Employees](https://www.mytransitbenefit.com/employees)), on Behind the Benefits, Employees, and Employers.
- **Priority:** Low
- **Evidence:** Axe-core `color-contrast` violation on 2026-11-30, confirmed by computed styles: `#0a7fae` text at 20 px on the header background `#eff9fe` gives 4.22:1, below the 4.5:1 minimum ([`confirmation.txt`](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/confirmation.txt), [screenshot](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/mtb-nav-link.png)). The color and background are the same pair as on nita.illinois.gov ([`A11Y-NITA-002`](nita-illinois-gov.md#link-and-emphasis-text-falls-below-the-contrast-minimum-on-light-blue-and-dark-blue-sections)).
- **Impact:** The link that tells users which page they are on is slightly harder to read for people with low vision.
- **Recommendation:** Use the darker link color recommended for nita.illinois.gov (for example `#0979a7`, 4.57:1 on `#eff9fe`) so both websites share one corrected value.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.4.3 Contrast (Minimum) (Level AA).

### The homepage hero caption loses its dark background at medium widths

- **Finding ID:** A11Y-MTB-007
- **Page or component:** [Homepage](https://www.mytransitbenefit.com/) hero caption (“Discover the Future of Commuting in Chicagoland!”), at widths of about 861–1023 px.
- **Priority:** Low
- **Evidence:** At 900 px on 2026-11-30, the background behind the white caption was captured with the text hidden and compared with the text color pixel by pixel ([`contrast-results.csv`](../../../evidence/accessibility/2026-11-30/step2c/contrast-results.csv), case 158). The caption sits partly outside its dark band: 31.6% of the background is below 4.5:1, and the worst 5% is 1.07:1 (white on white). The UX review identified the affected width range ([`UX-MTB-002`](../05-ux/mytransitbenefit-com.md#homepage-hero-caption-becomes-unreadable-at-a-mid-width-range-861-to-1023-px)).
- **Impact:** On tablets in landscape and small laptop windows, part of the homepage's opening line is unreadable for everyone, and harder still for people with low vision.
- **Recommendation:** Keep the dark band behind the caption at every width (the layout fix in [`UX-MTB-002`](../05-ux/mytransitbenefit-com.md#homepage-hero-caption-becomes-unreadable-at-a-mid-width-range-861-to-1023-px)), or give the caption its own dark background.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.4.3 Contrast (Minimum) (Level AA).

### The contact form's personal-information fields do not identify their purpose for autofill

- **Finding ID:** A11Y-MTB-004
- **Page or component:** Contact form on all four pages (first name, last name, email, phone number, company name).
- **Priority:** Low
- **Evidence:** None of the fields has an `autocomplete` attribute ([`fields.csv`](../../../evidence/accessibility/2026-11-30/step2b/fields.csv), DOM read on 2026-11-30). The fields are otherwise correctly labeled.
- **Impact:** People with cognitive or motor disabilities, and anyone on a phone, rely on the browser to fill in their details reliably; without `autocomplete`, browsers must guess, and assistive tools cannot identify the fields.
- **Recommendation:** Add `autocomplete="given-name"`, `"family-name"`, `"email"`, `"tel"`, and `"organization"` to the matching fields, as recommended for nita.illinois.gov ([`A11Y-NITA-012`](nita-illinois-gov.md#personal-information-fields-do-not-identify-their-purpose-for-autofill)).
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.3.5 Identify Input Purpose (Level AA).

## Recommendation types and confirmations

Each recommendation is classified by the kind of work it needs:
- **Template or component:** a change to a shared template, component, style, or CMS setting, usually made by the web developer (DHD).
- **Content:** a change editors make in the CMS, such as text, alternative text, tables, captions, or embed fields.
- **Document:** a corrected PDF or DOCX, exported again from its source file or repaired.
- **NITA decision:** NITA must decide or confirm something before or during the fix, such as a policy, a channel, or a design choice.

A recommendation can have more than one type. The third column names the platform or third-party code the fix depends on. The last column lists what NITA, DHD, or another owner should decide or confirm before acting.

| Finding | Type | Platform or third-party dependency | Decide or confirm before acting |
| --- | --- | --- | --- |
| [`A11Y-MTB-001`](#savings-calculator-fields-have-no-programmatic-labels) | Template or component | None | None (with [`A11Y-MTB-010`](#the-savings-calculators-results-are-not-announced) and [`013`](#the-savings-calculator-accepts-letters-and-negative-amounts-and-shows-nan-or-negative-savings)). |
| [`A11Y-MTB-010`](#the-savings-calculators-results-are-not-announced) | Template or component | None | None. |
| [`A11Y-MTB-002`](#each-header-menu-link-is-wrapped-in-a-button-that-does-nothing) | Template or component; NITA decision | None | NITA: whether the header will have submenus. If not, the buttons are removed. |
| [`A11Y-MTB-008`](#the-transit-benefit-set-up-guide-is-an-untagged-pdf) | Document | None | None. |
| [`A11Y-MTB-012`](#required-fields-in-the-contact-form-are-marked-only-with-a-low-contrast-asterisk-that-is-not-exposed-to-assistive-technology) | Template or component | Freeform (Craft CMS forms plugin); reCAPTCHA | DHD: checks before sending must keep the reCAPTCHA step working, and one test submission on a test environment should confirm the server's messages. |
| [`A11Y-MTB-009`](#the-mobile-menu-does-not-close-with-escape-and-focus-moves-under-the-open-menu) | Template or component | None | None. |
| [`A11Y-MTB-014`](#images-and-icons-use-file-names-as-their-text-alternative-and-the-logos-name-the-former-agency) | Template or component; content | Craft CMS (asset title and alternative-text fields) | Content owners: a description for each meaningful image, or the decision that it is decorative. |
| [`A11Y-MTB-006`](#pages-have-no-main-landmark-and-slogans-and-the-login-label-are-marked-as-headings) | Template or component | None | None (with [`SEO-MTB-003`](../02-seo/mytransitbenefit-com.md#h1-headings-are-slogans-that-do-not-name-the-page-topic)). |
| [`A11Y-MTB-011`](#the-login-menu-on-employees-and-employers-is-marked-up-as-an-application-menu-but-works-like-a-list-of-links) | Template or component; NITA decision | Transit benefit account portals, linked but not audited | NITA: whether the portals open in the same tab. |
| [`A11Y-MTB-005`](#four-learn-more-links-on-the-homepage-lead-to-different-pages) | Template or component; content | None | None. |
| [`A11Y-MTB-013`](#the-savings-calculator-accepts-letters-and-negative-amounts-and-shows-nan-or-negative-savings) | Template or component | None | Transit benefit program team: the valid range for each field, for example the highest monthly amount the calculator should accept. Fix together with the tax-rate error in [`UX-MTB-003`](../05-ux/mytransitbenefit-com.md#employee-savings-calculator-shows-a-lower-tax-rate-and-smaller-savings-for-a-higher-income-bracket). |
| [`A11Y-MTB-003`](#the-current-page-link-in-the-header-falls-just-below-the-contrast-minimum) | Template or component | None | NITA communications: the slightly darker link color, shared with nita.illinois.gov ([`A11Y-NITA-002`](nita-illinois-gov.md#link-and-emphasis-text-falls-below-the-contrast-minimum-on-light-blue-and-dark-blue-sections)). |
| [`A11Y-MTB-007`](#the-homepage-hero-caption-loses-its-dark-background-at-medium-widths) | Template or component | None | None (same fix as [`UX-MTB-002`](../05-ux/mytransitbenefit-com.md#homepage-hero-caption-becomes-unreadable-at-a-mid-width-range-861-to-1023-px)). |
| [`A11Y-MTB-004`](#the-contact-forms-personal-information-fields-do-not-identify-their-purpose-for-autofill) | Template or component | Freeform | None. |

### Platform and third-party dependencies

- **Craft CMS:** the asset fields that fill alternative text from the file name ([`A11Y-MTB-014`](#images-and-icons-use-file-names-as-their-text-alternative-and-the-logos-name-the-former-agency)), the same pattern as on nita.illinois.gov.
- **Freeform (Craft CMS forms plugin) and reCAPTCHA:** the contact form ([`A11Y-MTB-012`](#required-fields-in-the-contact-form-are-marked-only-with-a-low-contrast-asterisk-that-is-not-exposed-to-assistive-technology), [`004`](#the-contact-forms-personal-information-fields-do-not-identify-their-purpose-for-autofill)). reCAPTCHA itself caused no finding ([Step 4 part A](../../../evidence/accessibility/2026-12-01/step4a/README.md)).
- **ArcGIS:** the map on Employers. No accessibility finding; it has zoom buttons as well as dragging, and the text before it states the rule it illustrates. Its display problem on phones, where the description panel covers the map, is [`UX-MTB-001`](../05-ux/mytransitbenefit-com.md#the-employers-map-is-hidden-behind-its-description-panel-at-mobile-width).

The transit benefit account portals reached through Login are separate services and were not audited ([`A11Y-MTB-011`](#the-login-menu-on-employees-and-employers-is-marked-up-as-an-application-menu-but-works-like-a-list-of-links)).

## Positive observations

- The contact form labels every field with a connected `<label>` (how required fields are marked is covered in [`A11Y-MTB-012`](#required-fields-in-the-contact-form-are-marked-only-with-a-low-contrast-asterisk-that-is-not-exposed-to-assistive-technology)) ([`fields.csv`](../../../evidence/accessibility/2026-11-30/step2b/fields.csv)).
- The navigation and footer are identical on all four pages, and every page declares `lang="en"` ([`nav-consistency.txt`](../../../evidence/accessibility/2026-11-30/step2b/nav-consistency.txt)).
- The four pages keep all their content at 320 px, at 200% zoom, and with increased text spacing, and form fields (including the calculator's black ring) have strong boundary contrast ([Step 2 part C](../../../evidence/accessibility/2026-11-30/step2c/README.md)).
- The employer set-up guide declares its language and is real text throughout, so its content can be read even before it is tagged ([Step 2 part E](../../../evidence/accessibility/2026-11-30/step2e/README.md)).
- The mobile menu's open button is named and exposes `aria-expanded`, and the calculator updates its estimate as values are typed, without a separate submit step ([Step 3 part A](../../../evidence/accessibility/2026-11-30/step3a/README.md)).
- The contact form's email field is `type="email"`, so the browser rejects an invalid address with its own message and moves focus to the field ([Step 3 part B](../../../evidence/accessibility/2026-11-30/step3b/README.md)).
- The partner logos in the footer (CTA, Metra, Pace, Amtrak, Chicago Water Taxi) are named correctly, and the website has no video or audio content ([Step 3 part C](../../../evidence/accessibility/2026-11-30/step3c/README.md)).
- Nothing moves or plays on its own, there are no time limits, single-key shortcuts, or gesture-only actions, and all four pages are linked from every footer and from the homepage ([Step 4 part A](../../../evidence/accessibility/2026-12-01/step4a/README.md)).

## Limitations

- Automated rules check only part of each WCAG criterion; no criterion is considered met on a clean automated result alone.
- The savings calculator is tested with sample values only. The transit benefit account portal reached through Login is a separate service and is not audited.
- Mobile results come from Chromium device emulation, except the calculator steps tested with VoiceOver on an iPhone. The VoiceOver session on 2026-12-02 (macOS Safari and an iPhone) covered a selection of steps, chosen because their results could change a finding's conclusion or priority; the other names, roles, and states were read from Chrome's accessibility tree. One screen reader on one date does not represent every user; others, such as JAWS, NVDA, and TalkBack, were not tested.
- The set-up guide is checked by machine only (`pdfinfo` and veraPDF); reading order, alternative-text quality, and whether tags match the content are not judged.
- No testing with people with disabilities, and no access to the CMS.
- Which ADA Title II compliance date applies, and whether a rule exception applies to any content, are legal determinations outside this audit.
