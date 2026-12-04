# Accessibility & ADA — nita.illinois.gov

## Assessment scope

- **Website:** [nita.illinois.gov](https://nita.illinois.gov/)
- **Review date:** 2026-11-30 to 2026-12-03
- **Pages, templates, or journeys reviewed:** 24 representative pages (the 23-page UX scope plus one press release), an automated sweep of the 75 core pages and about 20 posts and press releases, six key journeys, and 14 key documents (11 rider, program, and budget PDFs, the FOIA request form, and, checked on 2026-12-03, the two scanned PDFs linked from About NITA and Contact) (listed under Coverage).
- **Standard:** Web Content Accessibility Guidelines (WCAG) 2.1 Level A and AA, the technical standard of the Department of Justice's ADA Title II rule for state and local government websites.
- **Methods and tools:** axe-core 4.14.1 run through Playwright 1.65.1 with Google Chrome 158 at desktop (1280×800) and mobile (375×812) widths; scripted keyboard, reflow, zoom, and text-spacing checks; manual operation of components in the browser; `pdfinfo` and veraPDF for documents; a VoiceOver session on macOS Safari and an iPhone on 2026-12-02, covering a selection of steps. Evidence already collected in the SEO, AEO, and UX reviews was reused where it applied. Evidence collection and analysis were AI-assisted; the audit team reviewed each result and the final report.

## Summary

The review found 38 issues: 1 Critical, 5 High, 18 Medium, and 14 Low. Most issues on the web pages come from a few shared templates rather than individual pages, and most document issues come from how the PDFs are exported. The issues fall into five themes:

- **Components that do not work with a keyboard:** the most serious barrier (Critical) is the tabbed-section component. On 9 core pages, including Access Program, Discounted Fare and Ride Free Programs, Accessible transit, and Contact, keyboard users cannot open any tab after the first, so they cannot reach how to apply for Access, how to renew or replace a Ride Free permit, or how to file a Title VI complaint. Screen reader users can open the tabs with VoiceOver's own commands, but are not told that the labels are controls. The video lightbox (High) cannot be used with a keyboard, and with VoiceOver the video could not be started or closed. The desktop and mobile menus, the homepage carousel, and several drop-down menus also hide focus or cannot be fully operated from the keyboard.
- **Documents used to apply for programs or take part in public processes:** the 300-page proposed 2027 budget book has no usable tags, language, or bookmarks during its public comment period, and the Spanish Reduced Fare and Ride Free brochures are untagged and declare Arabic as their language (both High). The rider applications cannot be filled in on screen, the English Title VI complaint form and the board by-laws are scanned images with no text, and the FOIA form and other documents lack structure or a title.
- **Forms:** the trip planner, map selectors, and year filters have visible labels that are not connected to the fields (High). The contact and budget comment forms do not identify required fields or check entries before sending, their newsletter checkbox is announced only as “checkbox”, and the trip planner's error message is not announced.
- **Text that people cannot see or read:** the 78 blog tag archives show their text in white on white (High), and so does text typed into the newsletter sign-up. Link text on light-blue sections and the Ride Safe App hero fall below the contrast minimum, and content is cut off at 320 px, at 200% zoom, or with increased text spacing.
- **Content processes:** the CMS fills alternative text from file names, every video has only automatic captions, the accommodation instructions point to a form that is not there, and headings, landmarks, and breadcrumbs do not match the page structure.

Most fixes are template or component changes for the web developer: 29 of the 38 recommendations, 18 of them with no other kind of work. Ten also involve content edits and 7 are document fixes. Ten need a decision from NITA, for example which channel handles accommodation requests, whether to caption meetings live, and whether to make the rider applications fillable. Twelve depend on platform or third-party code: Craft CMS, Freeform, Mailchimp, Weglot, fslightbox, YouTube, or Vimeo ([recommendation types and confirmations](#recommendation-types-and-confirmations)).

Positive results: the global navigation is consistent, the page language is set correctly, form fields have visible boundaries and focus styles, there are no keyboard traps, focus follows the reading order, the accordions are native and work with the keyboard, and the 12 key documents checked on 2026-11-30 are real text rather than scanned images. The VoiceOver session on 2026-12-02 tested a selection of barriers, not these positive results, which rest on the keyboard checks and the browser's accessibility tree.

This review identifies accessibility barriers and potential ADA Title II compliance risks; it is not a legal determination or certification.

### ADA Title II risk summary

This summary describes which barriers are most likely to matter under the Department of Justice's Title II rule. It is not a legal determination. Which compliance date applies to NITA, and whether a rule exception applies to any content, are for NITA's counsel.

**Rule status, checked again on 2026-12-01** ([evidence](../../../evidence/accessibility/2026-12-01/step4d/README.md)):
- The technical standard is still WCAG 2.1 Level A and AA.
- The compliance dates are still those set by the interim final rule of 2026-04-20:
  - 2027-04-26 for public entities with a total population of 50,000 or more;
  - 2028-04-26 for smaller entities and special district governments.
- The Federal Register shows no later rule, and the text of 28 CFR 35.200 has not changed since then.
- If the earlier date applies, it is less than five months after this review.

The rule covers the web content and mobile apps a public entity provides or makes available “directly or through contractual, licensing, or other arrangements”. On that basis, the barriers most likely to matter are these:

1. **Rider program and civil-rights information in tabs ([`A11Y-NITA-019`](#tabbed-sections-cannot-be-operated-with-a-keyboard-so-their-hidden-content-is-unreachable), Level A):** on 9 core pages, keyboard users cannot open the tabs that explain how to apply for Access, how to renew or replace a Ride Free permit, and how to file a Title VI complaint.
2. **Documents used to apply for programs or take part in public processes:**
   - The rule's exception for documents posted before the compliance date does not extend to documents “currently used to apply for, gain access to, or participate in” a service, program, or activity (28 CFR 35.201(b)).
   - The rider applications and brochures are linked as the way to apply ([`A11Y-NITA-023`](#the-spanish-rider-brochures-are-untagged-and-declare-arabic-as-their-language), [`025`](#rider-application-pdfs-have-flat-or-missing-tags-and-cannot-be-filled-in-on-screen)), the FOIA form is the request form ([`028`](#the-foia-request-form-has-no-headings-an-unnamed-text-box-for-the-request-and-unlabeled-checkboxes)), and the Title VI complaint form is the way to file a civil-rights complaint ([`038`](#the-board-by-laws-and-the-english-title-vi-complaint-form-are-scanned-images-with-no-text)).
   - The 2027 budget book is posted for public comment ([`A11Y-NITA-024`](#the-proposed-2027-budget-book-is-a-300-page-pdf-without-usable-tags-language-or-bookmarks)).
3. **Keyboard and form barriers in shared templates:**
   - unlabeled trip planner, map, and filter fields ([`A11Y-NITA-001`](#trip-planner-map-selectors-and-year-filters-have-visible-labels-that-are-not-connected-to-the-fields));
   - menus and the video lightbox that hide focus or cannot be closed or left with the keyboard ([`029`](#an-open-main-menu-panel-stays-open-over-the-page-and-hides-the-focused-element), [`030`](#the-mobile-menus-back-control-cannot-be-used-with-a-keyboard-and-focus-moves-under-the-open-menu), [`031`](#the-video-lightbox-is-not-a-keyboard-accessible-dialog)); with VoiceOver, the video in the lightbox could not be started or closed;
   - forms that do not identify required fields ([`033`](#the-contact-and-budget-comment-forms-do-not-identify-required-fields-or-check-entries-before-sending)), and a checkbox announced only as “checkbox” ([`007`](#the-newsletter-checkbox-in-the-contact-forms-is-announced-only-as-checkbox)).
4. **Content processes that keep producing barriers:**
   - The CMS fills alternative text from file names ([`A11Y-NITA-035`](#images-use-file-names-photo-codes-or-the-wrong-brand-as-their-text-alternative-and-none-is-marked-decorative)), and videos have only automatic captions ([`036`](#videos-have-only-auto-generated-captions)).
   - Every new image and video repeats these issues, so content published after the compliance date will carry them unless the CMS and the publishing checklist change.
   - Future live-streamed meetings fall under 1.2.4 Captions (Live).
5. **Text that sighted users cannot see:** the 78 tag archives ([`A11Y-NITA-013`](#text-on-all-blog-tag-archives-is-white-on-a-white-background)) and the newsletter fields ([`014`](#text-typed-into-the-newsletter-sign-up-is-white-on-a-white-field)).

The review also recorded, for NITA's counsel, the facts that bear on the rule's exceptions:
- the blog archive and press releases from before NITA;
- the third-party services used for NITA's own content (Weglot, YouTube, Vimeo, Mailchimp, reCAPTCHA, and Google services);
- the password-protected portals that were not audited.

The Low-priority findings are refinements, most of them small template changes. The positive observations below show that much of the website already works with a keyboard and assistive technology. The VoiceOver session on 2026-12-02 tested a selection of these barriers; its results are in each finding, and it raised the video lightbox ([`A11Y-NITA-031`](#the-video-lightbox-is-not-a-keyboard-accessible-dialog)) to High.

### Findings at a glance

Findings are listed in report order, by priority. IDs are stable references assigned when each finding was created.

| ID | Finding | Priority | Complexity |
| --- | --- | --- | --- |
| [`A11Y-NITA-019`](#tabbed-sections-cannot-be-operated-with-a-keyboard-so-their-hidden-content-is-unreachable) | Tabbed sections cannot be operated with a keyboard, so their hidden content is unreachable | Critical | Medium |
| [`A11Y-NITA-024`](#the-proposed-2027-budget-book-is-a-300-page-pdf-without-usable-tags-language-or-bookmarks) | The proposed 2027 budget book is a 300-page PDF without usable tags, language, or bookmarks | High | Medium |
| [`A11Y-NITA-001`](#trip-planner-map-selectors-and-year-filters-have-visible-labels-that-are-not-connected-to-the-fields) | Trip planner, map selectors, and year filters have visible labels that are not connected to the fields | High | Low |
| [`A11Y-NITA-013`](#text-on-all-blog-tag-archives-is-white-on-a-white-background) | Text on all blog tag archives is white on a white background | High | Low |
| [`A11Y-NITA-023`](#the-spanish-rider-brochures-are-untagged-and-declare-arabic-as-their-language) | The Spanish rider brochures are untagged and declare Arabic as their language | High | Low |
| [`A11Y-NITA-031`](#the-video-lightbox-is-not-a-keyboard-accessible-dialog) | The video lightbox is not a keyboard-accessible dialog | High | Medium |
| [`A11Y-NITA-035`](#images-use-file-names-photo-codes-or-the-wrong-brand-as-their-text-alternative-and-none-is-marked-decorative) | Images use file names, photo codes, or the wrong brand as their text alternative, and none is marked decorative | Medium | Medium |
| [`A11Y-NITA-030`](#the-mobile-menus-back-control-cannot-be-used-with-a-keyboard-and-focus-moves-under-the-open-menu) | The mobile menu's Back control cannot be used with a keyboard, and focus moves under the open menu | Medium | Medium |
| [`A11Y-NITA-029`](#an-open-main-menu-panel-stays-open-over-the-page-and-hides-the-focused-element) | An open main-menu panel stays open over the page and hides the focused element | Medium | Low |
| [`A11Y-NITA-033`](#the-contact-and-budget-comment-forms-do-not-identify-required-fields-or-check-entries-before-sending) | The contact and budget comment forms do not identify required fields or check entries before sending | Medium | Low |
| [`A11Y-NITA-007`](#the-newsletter-checkbox-in-the-contact-forms-is-announced-only-as-checkbox) | The newsletter checkbox in the contact forms is announced only as “checkbox” | Medium | Low |
| [`A11Y-NITA-025`](#rider-application-pdfs-have-flat-or-missing-tags-and-cannot-be-filled-in-on-screen) | Rider application PDFs have flat or missing tags and cannot be filled in on screen | Medium | Medium |
| [`A11Y-NITA-038`](#the-board-by-laws-and-the-english-title-vi-complaint-form-are-scanned-images-with-no-text) | The board by-laws and the English Title VI complaint form are scanned images with no text | Medium | Low |
| [`A11Y-NITA-037`](#the-accommodation-request-instructions-point-to-the-form-to-the-right-which-is-not-there) | The accommodation request instructions point to “the form to the right”, which is not there | Medium | Low |
| [`A11Y-NITA-036`](#videos-have-only-auto-generated-captions) | Videos have only auto-generated captions | Medium | Medium |
| [`A11Y-NITA-015`](#tables-and-layout-blocks-are-cut-off-or-push-the-page-sideways-at-320-px-and-200-zoom) | Tables and layout blocks are cut off or push the page sideways at 320 px and 200% zoom | Medium | Medium |
| [`A11Y-NITA-008`](#fare-and-project-tables-mark-their-header-row-as-ordinary-cells) | Fare and project tables mark their header row as ordinary cells | Medium | Low |
| [`A11Y-NITA-002`](#link-and-emphasis-text-falls-below-the-contrast-minimum-on-light-blue-and-dark-blue-sections) | Link and emphasis text falls below the contrast minimum on light-blue and dark-blue sections | Medium | Low |
| [`A11Y-NITA-020`](#homepage-carousel-slides-2-to-4-cannot-be-reached-with-a-keyboard) | Homepage carousel slides 2 to 4 cannot be reached with a keyboard | Medium | Low |
| [`A11Y-NITA-009`](#meeting-materials-marks-dates-meeting-types-and-link-labels-all-as-level-2-headings) | Meeting Materials marks dates, meeting types, and link labels all as level-2 headings | Medium | Low |
| [`A11Y-NITA-021`](#choosing-an-option-in-several-drop-down-menus-opens-a-page-immediately-without-a-go-button-or-warning) | Choosing an option in several drop-down menus opens a page immediately, without a Go button or warning | Medium | Low |
| [`A11Y-NITA-014`](#text-typed-into-the-newsletter-sign-up-is-white-on-a-white-field) | Text typed into the newsletter sign-up is white on a white field | Medium | Low |
| [`A11Y-NITA-017`](#the-intro-banner-hides-more-text-when-users-increase-text-spacing) | The intro banner hides more text when users increase text spacing | Medium | Low |
| [`A11Y-NITA-018`](#ride-safe-app-hero-text-is-hard-to-read-over-the-lighter-part-of-its-gradient) | Ride Safe App hero text is hard to read over the lighter part of its gradient | Medium | Low |
| [`A11Y-NITA-022`](#the-search-button-and-the-back-to-top-button-show-no-focus-indicator-and-have-unclear-names) | The search button and the back-to-top button show no focus indicator and have unclear names | Low | Low |
| [`A11Y-NITA-011`](#the-main-landmark-sits-inside-the-header-and-wraps-only-the-introduction-and-there-is-no-skip-link) | The main landmark sits inside the header and wraps only the introduction, and there is no skip link | Low | Medium |
| [`A11Y-NITA-016`](#the-footers-social-media-icons-make-every-page-scroll-sideways-on-narrow-screens) | The footer's social-media icons make every page scroll sideways on narrow screens | Low | Low |
| [`A11Y-NITA-004`](#breadcrumb-lists-contain-the-current-page-name-as-loose-text) | Breadcrumb lists contain the current page name as loose text | Low | Low |
| [`A11Y-NITA-012`](#personal-information-fields-do-not-identify-their-purpose-for-autofill) | Personal-information fields do not identify their purpose for autofill | Low | Low |
| [`A11Y-NITA-010`](#heading-levels-on-several-pages-do-not-match-the-page-structure) | Heading levels on several pages do not match the page structure | Low | Low |
| [`A11Y-NITA-003`](#empty-links-receive-keyboard-focus-on-how-to-ride-section-5310-and-two-other-pages) | Empty links receive keyboard focus on How to ride, Section 5310, and two other pages | Low | Low |
| [`A11Y-NITA-034`](#the-trip-planners-error-message-is-not-announced-or-linked-to-the-fields) | The trip planner's error message is not announced or linked to the fields | Low | Low |
| [`A11Y-NITA-027`](#the-checked-documents-show-a-file-name-instead-of-a-title) | The checked documents show a file name instead of a title | Low | Low |
| [`A11Y-NITA-026`](#the-budget-executive-summaries-have-images-without-alternative-text-and-the-spanish-version-has-no-heading-tags) | The budget executive summaries have images without alternative text, and the Spanish version has no heading tags | Low | Low |
| [`A11Y-NITA-028`](#the-foia-request-form-has-no-headings-an-unnamed-text-box-for-the-request-and-unlabeled-checkboxes) | The FOIA request form has no headings, an unnamed text box for the request, and unlabeled checkboxes | Low | Low |
| [`A11Y-NITA-032`](#the-language-switchers-aria-does-not-match-how-it-works) | The language switcher's ARIA does not match how it works | Low | Low |
| [`A11Y-NITA-005`](#the-newsletter-button-reads-subscribe-but-is-named-submit) | The newsletter button reads “Subscribe” but is named “Submit” | Low | Low |
| [`A11Y-NITA-006`](#embedded-vimeo-videos-have-no-title) | Embedded Vimeo videos have no title | Low | Low |

## Coverage

**Pages, journeys, and documents reviewed.**
- **24 pages** received the automated, scripted, and manual checks at desktop (1280×800) and mobile (375×812) widths: the homepage; Riders, How to ride, Paying for your ride, Discounted Fare and Ride Free Programs, Access Program, and Accessible transit; Communities, Community Planning, and Access to Transit; the 2027 NITA Regional Budget, How the system is working, and Maintaining and improving the system; the On Track blog, one blog article, the CTA blog tag archive, and one press release; About NITA, Transparency, Contact, Meeting Materials, Board of Directors, and Pension Committee; and the Ride Safe App page. Each shared component was operated once and spot-checked on the other pages.
- **An automated sweep** of the 75 core pages in the 2026-11-19 crawl and about 20 posts and press releases from different years.
- **Six key journeys,** followed end to end with the keyboard: find the fare for a trip; learn about Reduced Fare and Ride Free and open the application; find ADA Paratransit eligibility; plan a trip (up to the handoff to Google Maps); prepare a public comment on the 2027 budget (empty and invalid values only); and change the language and navigate on a phone.
- **14 key documents,** checked by machine: the Ride Free, Reduced Fare, and permit replacement applications; the English and Spanish Reduced Fare and Ride Free brochures; the NITA Act summary and timeline; the proposed 2027 budget book and its English and Spanish executive summaries; the FOIA request form (DOCX); and the board by-laws and the English Title VI complaint form.

**Areas checked.** All areas of the agreed accessibility scope were checked:

| Area | Result |
| --- | --- |
| Evaluation against WCAG 2.1 Level AA | Every Level A and AA criterion has a result: findings under 24 criteria, no issue under 20, 3 not applicable, 1 not verifiable, and 2 not assessed (see below) |
| Navigation and keyboard accessibility | [`A11Y-NITA-019`](#tabbed-sections-cannot-be-operated-with-a-keyboard-so-their-hidden-content-is-unreachable), [`020`](#homepage-carousel-slides-2-to-4-cannot-be-reached-with-a-keyboard), [`021`](#choosing-an-option-in-several-drop-down-menus-opens-a-page-immediately-without-a-go-button-or-warning), [`022`](#the-search-button-and-the-back-to-top-button-show-no-focus-indicator-and-have-unclear-names), [`029`](#an-open-main-menu-panel-stays-open-over-the-page-and-hides-the-focused-element), [`030`](#the-mobile-menus-back-control-cannot-be-used-with-a-keyboard-and-focus-moves-under-the-open-menu), [`031`](#the-video-lightbox-is-not-a-keyboard-accessible-dialog), [`032`](#the-language-switchers-aria-does-not-match-how-it-works), [`003`](#empty-links-receive-keyboard-focus-on-how-to-ride-section-5310-and-two-other-pages) |
| Screen reader compatibility | VoiceOver on macOS Safari and an iPhone on 2026-12-02, for a selection of steps ([`A11Y-NITA-001`](#trip-planner-map-selectors-and-year-filters-have-visible-labels-that-are-not-connected-to-the-fields), [`019`](#tabbed-sections-cannot-be-operated-with-a-keyboard-so-their-hidden-content-is-unreachable), [`020`](#homepage-carousel-slides-2-to-4-cannot-be-reached-with-a-keyboard), [`023`](#the-spanish-rider-brochures-are-untagged-and-declare-arabic-as-their-language), [`030`](#the-mobile-menus-back-control-cannot-be-used-with-a-keyboard-and-focus-moves-under-the-open-menu), [`031`](#the-video-lightbox-is-not-a-keyboard-accessible-dialog), [`038`](#the-board-by-laws-and-the-english-title-vi-complaint-form-are-scanned-images-with-no-text)); other names, roles, and states checked in the browser's accessibility tree ([`005`](#the-newsletter-button-reads-subscribe-but-is-named-submit), [`007`](#the-newsletter-checkbox-in-the-contact-forms-is-announced-only-as-checkbox), [`032`](#the-language-switchers-aria-does-not-match-how-it-works)) |
| Color contrast, typography, and visual accessibility | [`A11Y-NITA-002`](#link-and-emphasis-text-falls-below-the-contrast-minimum-on-light-blue-and-dark-blue-sections), [`013`](#text-on-all-blog-tag-archives-is-white-on-a-white-background), [`014`](#text-typed-into-the-newsletter-sign-up-is-white-on-a-white-field), [`015`](#tables-and-layout-blocks-are-cut-off-or-push-the-page-sideways-at-320-px-and-200-zoom), [`016`](#the-footers-social-media-icons-make-every-page-scroll-sideways-on-narrow-screens), [`017`](#the-intro-banner-hides-more-text-when-users-increase-text-spacing), [`018`](#ride-safe-app-hero-text-is-hard-to-read-over-the-lighter-part-of-its-gradient) |
| Images, video, and text alternatives | [`A11Y-NITA-035`](#images-use-file-names-photo-codes-or-the-wrong-brand-as-their-text-alternative-and-none-is-marked-decorative), [`036`](#videos-have-only-auto-generated-captions), [`030`](#the-mobile-menus-back-control-cannot-be-used-with-a-keyboard-and-focus-moves-under-the-open-menu), [`025`](#rider-application-pdfs-have-flat-or-missing-tags-and-cannot-be-filled-in-on-screen), [`026`](#the-budget-executive-summaries-have-images-without-alternative-text-and-the-spanish-version-has-no-heading-tags), [`006`](#embedded-vimeo-videos-have-no-title) |
| Links | [`A11Y-NITA-003`](#empty-links-receive-keyboard-focus-on-how-to-ride-section-5310-and-two-other-pages), [`022`](#the-search-button-and-the-back-to-top-button-show-no-focus-indicator-and-have-unclear-names), [`031`](#the-video-lightbox-is-not-a-keyboard-accessible-dialog), [`035`](#images-use-file-names-photo-codes-or-the-wrong-brand-as-their-text-alternative-and-none-is-marked-decorative) |
| Forms and instructions | [`A11Y-NITA-001`](#trip-planner-map-selectors-and-year-filters-have-visible-labels-that-are-not-connected-to-the-fields), [`005`](#the-newsletter-button-reads-subscribe-but-is-named-submit), [`007`](#the-newsletter-checkbox-in-the-contact-forms-is-announced-only-as-checkbox), [`012`](#personal-information-fields-do-not-identify-their-purpose-for-autofill), [`033`](#the-contact-and-budget-comment-forms-do-not-identify-required-fields-or-check-entries-before-sending), [`034`](#the-trip-planners-error-message-is-not-announced-or-linked-to-the-fields), [`037`](#the-accommodation-request-instructions-point-to-the-form-to-the-right-which-is-not-there) |
| Interactive elements | [`A11Y-NITA-019`](#tabbed-sections-cannot-be-operated-with-a-keyboard-so-their-hidden-content-is-unreachable), [`020`](#homepage-carousel-slides-2-to-4-cannot-be-reached-with-a-keyboard), [`021`](#choosing-an-option-in-several-drop-down-menus-opens-a-page-immediately-without-a-go-button-or-warning), [`029`](#an-open-main-menu-panel-stays-open-over-the-page-and-hides-the-focused-element), [`030`](#the-mobile-menus-back-control-cannot-be-used-with-a-keyboard-and-focus-moves-under-the-open-menu), [`031`](#the-video-lightbox-is-not-a-keyboard-accessible-dialog), [`032`](#the-language-switchers-aria-does-not-match-how-it-works) |
| Semantic HTML and accessibility attributes | [`A11Y-NITA-004`](#breadcrumb-lists-contain-the-current-page-name-as-loose-text), [`005`](#the-newsletter-button-reads-subscribe-but-is-named-submit), [`006`](#embedded-vimeo-videos-have-no-title), [`007`](#the-newsletter-checkbox-in-the-contact-forms-is-announced-only-as-checkbox), [`008`](#fare-and-project-tables-mark-their-header-row-as-ordinary-cells), [`009`](#meeting-materials-marks-dates-meeting-types-and-link-labels-all-as-level-2-headings), [`010`](#heading-levels-on-several-pages-do-not-match-the-page-structure), [`011`](#the-main-landmark-sits-inside-the-header-and-wraps-only-the-introduction-and-there-is-no-skip-link), [`012`](#personal-information-fields-do-not-identify-their-purpose-for-autofill) |
| Desktop and mobile experiences | [`A11Y-NITA-015`](#tables-and-layout-blocks-are-cut-off-or-push-the-page-sideways-at-320-px-and-200-zoom), [`016`](#the-footers-social-media-icons-make-every-page-scroll-sideways-on-narrow-screens), [`030`](#the-mobile-menus-back-control-cannot-be-used-with-a-keyboard-and-focus-moves-under-the-open-menu) |
| Documents (PDF and DOCX) | [`A11Y-NITA-023`](#the-spanish-rider-brochures-are-untagged-and-declare-arabic-as-their-language), [`024`](#the-proposed-2027-budget-book-is-a-300-page-pdf-without-usable-tags-language-or-bookmarks), [`025`](#rider-application-pdfs-have-flat-or-missing-tags-and-cannot-be-filled-in-on-screen), [`026`](#the-budget-executive-summaries-have-images-without-alternative-text-and-the-spanish-version-has-no-heading-tags), [`027`](#the-checked-documents-show-a-file-name-instead-of-a-title), [`028`](#the-foia-request-form-has-no-headings-an-unnamed-text-box-for-the-request-and-unlabeled-checkboxes), [`038`](#the-board-by-laws-and-the-english-title-vi-complaint-form-are-scanned-images-with-no-text) |
| Potential ADA Title II compliance risks | See the ADA Title II risk summary above |

**Not assessed.**
- The VoiceOver session covered selected steps only. Landmarks, headings, the desktop menus, tables, the other forms, and the language switcher were not checked with a screen reader; their findings rest on the browser's accessibility tree and the keyboard checks. No other screen reader (JAWS, NVDA, or TalkBack) was tested.
- Whether the three rider videos show information only visually (WCAG 1.2.3 and 1.2.5): the viewing with sound planned for the screen reader session was not done.
- The other 836 PDFs and 16 DOCX files linked from the website, and the reading order, alternative-text quality, and tag accuracy of the 14 documents checked.

**Not verifiable with public access.** Testing with people with disabilities, the CMS's authoring controls (such as required alternative-text fields), the server's response to valid form submissions, captions during past live streams (WCAG 1.2.4), and the password-protected and third-party services linked from the website (Google Maps, the online permit application, and Ventra).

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

  The VoiceOver session on 2026-12-02 tested the component on Discounted Fare and Ride Free Programs and Access Program ([results](../../../evidence/accessibility/2026-12-02/step3d/README.md)):
  - **macOS Safari:** Tab skipped the three labels and went to the next link, “Illinois Department of Aging's”. The VoiceOver cursor reached each label, which was announced as plain text: “How to renew Ride Free Permits”, then “You are currently on a selectable text, inside of web content” ([screenshot](../../../evidence/accessibility/2026-12-02/step3d/m14-voiceover-hint.png)). No tab or button role was announced. VO+Space opened the tab, and its content could then be read.
  - **iPhone Safari:** “How do I get Access?” was announced as text; a double-tap opened it, and the content could be read by swiping.
- **Impact:** People who use a keyboard without a screen reader, including many people with motor disabilities, cannot reach essential rider and civil-rights information, for example:
  - how to apply for the income-based Access Program;
  - how to renew or replace a Ride Free permit (a program for older adults and people with disabilities);
  - the accessibility of CTA trains and Metra;
  - how to file a Title VI complaint or reach the whistle-blower hotline.

  Screen reader users can open the tabs with the screen reader's own commands, as VoiceOver did, but each label is announced as plain text. Nothing tells them that it is a control or that more content is hidden behind it, so they find the content only if they try to activate text. The barrier blocks these tasks completely for keyboard users and affects the pages most used by riders with disabilities, which is why it is rated Critical.
- **Recommendation:** Rebuild the tab component as an accessible tab pattern:
  - each label a `<button role="tab">` with `aria-selected` and `aria-controls`, inside a `role="tablist"`;
  - panels with `role="tabpanel"` and `aria-labelledby`;
  - Enter and Space activate a tab, and the arrow keys move between tabs.

  Alternatively, replace the tabs with headings and sections that are always visible, or with the `<details>` accordions already used elsewhere on the website. Fix the shared component so every page that uses it is corrected at once, and confirm the result with the keyboard and a screen reader.
- **Implementation complexity:** Medium (one shared component, but it needs scripting, ARIA, and testing).
- **Related standard:** WCAG 2.1 success criteria 2.1.1 Keyboard (Level A) and 4.1.2 Name, Role, Value (Level A).

### The proposed 2027 budget book is a 300-page PDF without usable tags, language, or bookmarks

- **Finding ID:** A11Y-NITA-024
- **Page or component:** [Proposed 2027 NITA Regional Budget](https://nita.illinois.gov/uploads/files/general/Transit-Funding/2027/NITA-Proposed-Budget-Book.pdf) (link text “Download the Proposed 2027 NITA Regional Budget”) on [2027 regional transit budget](https://nita.illinois.gov/transit-funding/2027-regional-transit-budget).
- **Priority:** High
- **Evidence:** Downloaded and checked on 2026-11-30 with `pdfinfo` and veraPDF (PDF/UA-1 profile) ([Step 2 part E](../../../evidence/accessibility/2026-11-30/step2e/README.md#results), [`verapdf-rules.csv`](../../../evidence/accessibility/2026-11-30/step2e/verapdf-rules.csv)).
  - The file is not marked as tagged, and its tag tree is damaged: `pdfinfo -struct` stops with “Nums object is wrong type”.
  - veraPDF reports 81,041 content items that are neither tagged nor marked as decorative, 42,617 text items with no language, and 38 links without a tag or description.
  - The file has no document language, no title, and no bookmarks.
  - The producer is “macOS Version 26.7 Quartz PDFContext”. This suggests that the book was combined or saved through macOS, a route that does not keep tags.
  - The text is real text, except on three pages that are images only: the cover, the “Appendix E: Debt Management” divider on page 250 ([render](../../../evidence/accessibility/2026-11-30/step2e/pages/budget-book-250.png)), and the back cover.
  - The book contains many tables, for example the bodies and roles in the safety framework on page 30; none is marked as a table.
  - Page 20 states that the budget is open for public comment from November 3 through December 4 ([render](../../../evidence/accessibility/2026-11-30/step2e/pages/budget-book-020.png)).
- **Impact:** A screen reader user can only read the book as one continuous stream of 300 pages. There are no headings or bookmarks to jump to a chapter or appendix, table cells are read without their column headers, and the reader has no language to apply. This makes it hard for blind and low-vision residents to review the budget, including during the public comment period. The two executive summaries are tagged but cover only the highlights, and they have gaps of their own ([`A11Y-NITA-026`](#the-budget-executive-summaries-have-images-without-alternative-text-and-the-spanish-version-has-no-heading-tags)).
- **Recommendation:**
  - Export the book from its source files with tags turned on. If sections are combined, combine them in Acrobat, which keeps tags, instead of through macOS Print or Preview.
  - Set the language and the title, and add a bookmark for each chapter and appendix.
  - Mark table header cells, and give the three image-only pages real text or alternative text.
  - Check the result with veraPDF or the Acrobat accessibility checker, and add these steps to the publication checklist for future budgets.
  - Until a corrected file is posted, say on the budget page how to request the budget in an accessible format.
- **Implementation complexity:** Medium. This assumes that the source files (for example InDesign or Word) can be exported again with tags. If only the combined PDF is available, fixing 300 pages by hand would be High.
- **Related standard:** WCAG 2.1 success criteria 1.3.1 Info and Relationships (Level A), 3.1.1 Language of Page (Level A), and 2.4.2 Page Titled (Level A); WCAG techniques PDF6 (table tags), PDF9 (heading tags), PDF16 (language), PDF18 (title), and PDF2 (bookmarks).

### Trip planner, map selectors, and year filters have visible labels that are not connected to the fields

- **Finding ID:** A11Y-NITA-001
- **Page or component:** Trip planner on [How to ride](https://nita.illinois.gov/riders/how-to-ride) and [Getting to the Obama Presidential Center](https://nita.illinois.gov/riders/how-to-ride/getting-to-the-obama-presidential-center); the four map selectors on How to ride (for example Neighborhood Maps and Bus Connection Maps); the year filter on the [On Track blog](https://nita.illinois.gov/blog), its category listings (`/blog/plan`, `/blog/move`, `/blog/invest`, `/blog/archive`, `/blog/uncategorized`), and the [press-release listing](https://nita.illinois.gov/news/press-releases).
- **Priority:** High
- **Evidence:** Axe-core 4.14.1 reported `label` and `select-name` violations on these pages on 2026-11-30 at desktop and mobile widths ([`rule-summary.csv`](../../../evidence/accessibility/2026-11-30/step2a/rule-summary.csv), [`nodes.csv`](../../../evidence/accessibility/2026-11-30/step2a/nodes.csv)). The live pages were then checked ([`context-check.txt`](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/context-check.txt), [screenshot](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/nita-trip-planner.png)):
  - Trip planner: “Starting Location” is a `<label for="saddr">`, but `saddr` is the field's `name`; its `id` is `start`, so the label is not connected. “Destination”, “Date”, and “Time” are `<span>` elements with a `for` attribute, which has no effect on a `<span>`. None of the four fields has an accessible name.
  - Map selectors: four `<select>` elements without `id`, label, or `aria-label`; the visible headings above them (for example “Neighborhood Maps”) are not connected ([screenshot](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/nita-map-selects.png)).
  - Year filter: “Filter news by year:” is a `<span>` next to `<select id="yearFilterNews">` (`yearFilterPR` on press releases) ([screenshot](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/nita-year-filter.png)).
  - VoiceOver on macOS Safari, 2026-12-02 ([results](../../../evidence/accessibility/2026-12-02/step3d/README.md)): Tab reached the trip planner fields, which were announced only as a text field, with no name (“You are currently on a text field, inside of web content”, [screenshot](../../../evidence/accessibility/2026-12-02/step3d/m22-voiceover-hint.png)). “Starting Location” and “Destination” were not read. The button was announced as “Submit”.
- **Impact:** Screen reader users hear these fields with no name (VoiceOver said only “text field” in the trip planner), so in the trip planner they cannot tell the starting location from the destination, or the date from the time, without guessing from field order. Voice-control users cannot target the fields by their visible label (“click Destination”). Planning a trip and finding maps are core rider tasks.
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

  At desktop and mobile widths the CTA archive shows only the breadcrumb links “News” and “Connections Blog” and the post photos; everything else is invisible ([screenshot](../../../evidence/accessibility/2026-11-30/step2c/screenshots/tag-archive-cta--desktop.jpg), [Step 2 part C evidence](../../../evidence/accessibility/2026-11-30/step2c/README.md)). The template gives these elements the class `text-white` while the background behind them is white. The “News” breadcrumb that does show is light blue (`#6dcff6`) on white, 1.76:1 ([screenshot](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/nita-tag-archive-news-link.png)); these colors are made for a dark banner that the template no longer shows.
- **Impact:** Sighted users cannot read anything on these pages except the photos; they cannot see which tag they are viewing, what the posts are, or how to reach the next page. Screen reader users get the text, so the barrier falls on everyone who reads the screen, including people with low vision. The UX review recorded that these pages do not say which tag is shown ([`UX-NITA-027`](../05-ux/nita-illinois-gov.md#blog-tag-archive-pages-give-no-visible-indication-of-which-tag-is-being-viewed)); the tag name is in fact in the breadcrumb, but invisible.
- **Recommendation:** Restore the dark banner behind the archive header, or change the template's text and breadcrumb colors to the standard dark text and link color on white, so that the breadcrumb, H1, post titles, excerpts, dates, and pagination are visible. Then apply the H1 and title changes in [`UX-NITA-027`](../05-ux/nita-illinois-gov.md#blog-tag-archive-pages-give-no-visible-indication-of-which-tag-is-being-viewed) and [`SEO-NITA-001`](../02-seo/nita-illinois-gov.md#blog-tag-archive-titles-and-headings-do-not-identify-their-topics).
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.4.3 Contrast (Minimum) (Level AA).

### The Spanish rider brochures are untagged and declare Arabic as their language

- **Finding ID:** A11Y-NITA-023
- **Page or component:** The [Spanish Reduced Fare brochure](https://nita.illinois.gov/uploads/files/general/Riders/Reduced-Fare-Brochure-Spanish_v1.pdf) and the [Spanish Ride Free brochure](https://nita.illinois.gov/uploads/files/general/Riders/Ride-Free-Brochure-Spanish_v1.pdf), both linked from [Discounted Fare and Ride Free Programs](https://nita.illinois.gov/riders/free-and-reduced-fare-programs).
- **Priority:** High
- **Evidence:** Checked on 2026-11-30 with `pdfinfo` 24.11.0 and veraPDF 1.30.0 (PDF/UA-1 profile) on the live files, which are identical to the copies saved by the AEO review ([Step 2 part E](../../../evidence/accessibility/2026-11-30/step2e/README.md#results), [`documents-summary.csv`](../../../evidence/accessibility/2026-11-30/step2e/documents-summary.csv)).
  - Both brochures are untagged (`Tagged: no`). veraPDF finds no structure tree and 460 and 466 content items that are neither tagged nor marked as decorative.
  - The document catalog of each file sets the language to Arabic: `/Lang(ar-SA)`.
  - The English versions of the same brochures are tagged and declare `en-US`. The Spanish files were made with Adobe InDesign 19.1 for Windows, and the English ones with InDesign 19.2 for Mac.
  - **VoiceOver on macOS Safari, 2026-12-02, Spanish Ride Free brochure ([results](../../../evidence/accessibility/2026-12-02/step3d/README.md)):** with Spanish and Arabic voices installed and VoiceOver's “Detect languages” option on, the text was read with a Spanish voice, and numbers and URLs with the default English voice. With the option off, the whole file was read with the English voice. The Arabic voice was never used, so VoiceOver on macOS did not apply the declared language. On page 1, VoiceOver read only a first sentence and could not reach the rest of the page; on page 2 it read more of the text.
- **Impact:** The Reduced Fare and Ride Free programs serve seniors and people with disabilities, and these files are the programs' information in Spanish. In the VoiceOver session, most of page 1 of the Ride Free brochure could not be read at all, and the files offer no headings or lists to move through; both follow from the missing tags. VoiceOver on macOS ignored the declared Arabic and chose the voice from the text itself, and only when its automatic language detection was on. Screen readers that follow the declared language, which were not tested, may read the Spanish text with Arabic pronunciation rules or voice. The users who depend on these files are Spanish-speaking blind and low-vision riders.
- **Recommendation:** Re-export both brochures from InDesign with tags turned on and the document language set to Spanish (`es-US` or `es`). Set a document title, describe meaningful images, and mark decorative images as artifacts. Check the result with veraPDF or the Adobe Acrobat accessibility checker. The AEO review already recommends reissuing these brochures with the NITA name ([`AEO-NITA-002`](../03-aeo/nita-illinois-gov.md#rider-application-forms-and-brochures-still-carry-the-rta-name-and-mailing-address)), so both changes can go into the same reissue, together with the English brochures and applications ([`A11Y-NITA-025`](#rider-application-pdfs-have-flat-or-missing-tags-and-cannot-be-filled-in-on-screen)).
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 3.1.1 Language of Page (Level A) and 1.3.1 Info and Relationships (Level A); WCAG techniques PDF16 (document language) and PDF9 (heading tags).

### The video lightbox is not a keyboard-accessible dialog

- **Finding ID:** A11Y-NITA-031
- **Page or component:** The accessible-features video on [Accessible transit](https://nita.illinois.gov/riders/accessible-transit), which opens in a lightbox (fslightbox library) over the page.
- **Priority:** High
- **Evidence:** Operated with the keyboard on 2026-11-30 at 1280×800 ([`video-modal.txt`](../../../evidence/accessibility/2026-11-30/step3a/video-modal.txt), [`video-modal-reach.txt`](../../../evidence/accessibility/2026-11-30/step3a/video-modal-reach.txt), [screenshot](../../../evidence/accessibility/2026-11-30/step3a/video-modal-open.png)).
  - **Trigger:** a link (`<a data-fslightbox href="//www.youtube.com/embed/439Aw3fSoBE">`) whose only name is the photo's alternative text, “Person in wheelchair about to board onto a handicap lift on a CTA bus.” Nothing tells the user that it plays a video.
  - **Lightbox:** Enter opens a full-screen overlay (`position: fixed`, 1280×800) with no `role="dialog"`, name, or `aria-modal`. Its Close and Enter fullscreen controls are `<div>`s with a `title` and `tabindex=-1`, so they cannot be reached with Tab. The YouTube player inside has no `title`.
  - **Focus:** focus stays on the trigger behind the overlay. The next Tab presses move through the page's links, all covered by the overlay. Focus reached the player only after 55 Tab presses (or 19 Shift+Tab presses).
  - **Escape:** Escape closes the lightbox. If it is pressed immediately, focus is still on the trigger.
  - **VoiceOver on macOS Safari, 2026-12-02 ([results](../../../evidence/accessibility/2026-12-02/step3d/README.md)):** activating the video opened the lightbox, but VoiceOver announced only “You are currently on a link”, with no dialog or video. Neither Tab nor the VoiceOver cursor reached the player or its controls; both kept moving through the page behind the overlay. The video could not be started or closed.
- **Impact:** A keyboard user who opens the video sees it but cannot reach the play button without dozens of presses on hidden links. For screen reader users the video cannot be used: in the VoiceOver session it could not be started or closed, and no dialog was announced. The video, “How to Use Accessibility Features”, is aimed at riders with disabilities, which is why the finding is rated High. It can also be watched on YouTube; its captions are automatic only ([`A11Y-NITA-036`](#videos-have-only-auto-generated-captions)).
- **Recommendation:**
  - When the lightbox opens, move focus into it and keep it there until it closes.
  - Give the container `role="dialog"`, `aria-modal="true"`, and a name (the video title). Make Close a `<button>` named “Close video”, and give the player a `title`.
  - Return focus to the trigger on close.
  - Name the trigger as a video, for example “Play video: How to Use Accessibility Features”, the title shown in the player.
  - If the library cannot be configured this way, replace it with an accessible modal or embed the video in the page.
- **Implementation complexity:** Medium. The lightbox is a third-party library; the effort depends on whether it can be configured or must be replaced.
- **Related standard:** WCAG 2.1 success criteria 2.4.3 Focus Order (Level A), 2.1.1 Keyboard (Level A), 4.1.2 Name, Role, Value (Level A), 2.4.4 Link Purpose (In Context) (Level A), and 2.4.7 Focus Visible (Level AA).

### Images use file names, photo codes, or the wrong brand as their text alternative, and none is marked decorative

- **Finding ID:** A11Y-NITA-035
- **Page or component:** Image alternative text on all 24 sample pages. It affects shared components (the logo, header menu news cards, mobile-menu and section icons, blog cards) and content images. The pattern comes from the CMS, which fills `alt` from the asset title, itself derived from the file name.
- **Priority:** Medium
- **Evidence:** All images on the 24 pages were inventoried on 2026-11-30 with their `alt`, the name Chrome computes, and their link context, then classified and reviewed on contact sheets ([`alt-review.csv`](../../../evidence/accessibility/2026-11-30/step3c/alt-review.csv), [`alt-summary.txt`](../../../evidence/accessibility/2026-11-30/step3c/alt-summary.txt), [`alt-inventory.csv`](../../../evidence/accessibility/2026-11-30/step3c/alt-inventory.csv)). Of 174 unique images:
  - **No `alt=""`:** none is marked as decorative. Every image has some `alt`, so screen readers announce all of them.
  - **File names and codes:** 54 content images have a file name or camera code as their alternative, for example “People2”, “22 RTA 1234”, “Holiday graphic cropped”, “NITA Ride Safe App Graphic 4 3 v2”, “E Mlz Yh5 XYAAAB9 K”, and “Image”. One has a URL (“https://nita.illinois.gov/uploads/images/general/people3.png”).
  - **Board of Directors portraits:** surnames or file names (“Atkins 2”, “Williams preferred”, “Management Dennis Mondero edited edited”).
  - **Icons:** 32 icons are named from their file (“Icon CTA Train gray”, “Icon region rv”), although the text next to them already says the same thing.
  - **Photo-library captions:** 7 photos have captions in capitals, some with library metadata (“SUMMER 2026 NITA IMAGE LIBRARY JEFFREY JUMP + DOWNTOWN BUSES”).
  - **Image-only links:** on the blog listing, the CTA tag archive, and the news cards, 18 post photos are separate links whose only name is the photo's code, for example “22 RTA 1153” and “221107 RTA 1589”.
  - **Logo:** the NITA logo linking to the homepage is named “RTA” on all 24 pages.
  - **Good examples:** 75 images have written descriptions, most of them good, for example “Person in wheelchair boarding CTA L train.”
- **Impact:** Screen reader users hear file names and codes in place of content and cannot tell what an image shows or whether it matters. They also hear icons that repeat the text next to them. On the blog pages, every post card adds a link announced as a string of letters and digits, and the logo announces the former agency's name. The noise makes pages slower to read, and the graphics that carry information (the Ride Safe phone graphic, the holiday service graphic with the agency logos) are not described.
- **Recommendation:**
  - In the CMS, separate the alternative-text field from the asset title, make it required, and add a “decorative” option that outputs `alt=""`.
  - Give `alt=""` to icons and photos that only decorate, describe the images that carry information, and name the logo “NITA home”.
  - On blog cards, mark the photo decorative or merge it with the title into one link.
  - Fix the shared components first (the logo, menu icons, news cards, and blog cards), then the content images page by page.
  - The SEO review recorded the same root cause for search ([`SEO-NITA-017`](../02-seo/nita-illinois-gov.md#image-alternative-text-repeats-file-names-and-the-footer-logo-is-labeled-rta)).
- **Implementation complexity:** Medium. The template and CMS change is small, but every existing image needs an editorial decision.
- **Related standard:** WCAG 2.1 success criteria 1.1.1 Non-text Content (Level A) and 2.4.4 Link Purpose (In Context) (Level A, for the image-only links).

### The mobile menu's Back control cannot be used with a keyboard, and focus moves under the open menu

- **Finding ID:** A11Y-NITA-030
- **Page or component:** Mobile menu (`#mobilenav`), shown below 1024 px on every page, including when a desktop browser is zoomed in.
- **Priority:** Medium
- **Evidence:** Operated with the keyboard at 375×812 in a desktop browser on 2026-11-30 ([`nita-mobile-menu.txt`](../../../evidence/accessibility/2026-11-30/step3a/nita-mobile-menu.txt), [`nita-mobile-menu-2.txt`](../../../evidence/accessibility/2026-11-30/step3a/nita-mobile-menu-2.txt), [`nita-mobile-back.txt`](../../../evidence/accessibility/2026-11-30/step3a/nita-mobile-back.txt)).
  - The “Open menu” button is named and exposes `aria-expanded`. Enter opens the menu, and Tab then moves through the menu in a logical order.
  - **Section items:** the seven section items (Region to About NITA) are `<a href="#">` links that open a sub-panel. They have no expanded state. Their names start with the icon's file-name alternative text, for example “Icon region rv Region” and “Icon Bus Rapid Transit rv Riders”; that naming comes from the CMS pattern in [`A11Y-NITA-035`](#images-use-file-names-photo-codes-or-the-wrong-brand-as-their-text-alternative-and-none-is-marked-decorative).
  - **Back:** the sub-panel's visible “Back” control is a `<div>` with only a click listener (`tabindex=-1`). Tab and Shift+Tab skip it, so a keyboard user cannot return to the section list ([screenshot](../../../evidence/accessibility/2026-11-30/step3a/mobile-menu-region-enter.png)).
  - **Covered focus:** after the last link of a sub-panel, Tab moves to the next section items (Communities, Riders, …), which are hidden under the sub-panel. After the menu's last link (“Contact”), Tab moves into the page, starting with the carousel “Learn more” link, which is covered by the open menu ([screenshot](../../../evidence/accessibility/2026-11-30/step3a/mobile-menu-covers-focus.png)).
  - **Close and Escape:** “Close menu” closes the menu but leaves focus on the page body, at the top of the document. Escape does nothing.
  - **VoiceOver on an iPhone, 2026-12-02 ([results](../../../evidence/accessibility/2026-12-02/step3d/README.md)):** the Region item was announced as “Icon region rv Region”, in the navigation landmark. After it was opened, swiping did not reach “Back”: at times it moved to elements of the page under the open menu. “Back” could be reached only by touching it on the screen.
- **Impact:** On a phone or a zoomed-in desktop browser, the mobile menu is the only way to use the main navigation. A keyboard user can open one section, but cannot go back to choose another one without closing and reopening the whole menu. Meanwhile, Tab takes them to links they cannot see. After closing the menu they start again from the top of the page. Screen reader users hear section names prefixed with file-name text and are not told that the items open a sub-panel. On an iPhone, VoiceOver users cannot reach Back by swiping, and their swipes move to the page under the menu; they can reach it only by finding it on the screen by touch.
- **Recommendation:**
  - Make “Back” a `<button>`.
  - Make the section items buttons with `aria-expanded`. Give their icons empty alternative text (`alt=""`) as part of [`A11Y-NITA-035`](#images-use-file-names-photo-codes-or-the-wrong-brand-as-their-text-alternative-and-none-is-marked-decorative).
  - Move focus to the sub-panel's first item when it opens and back to its section item when it closes.
  - Keep Tab inside the open menu, or close the menu when focus leaves it.
  - Close the menu on Escape, and return focus to “Open menu” when it closes.
- **Implementation complexity:** Medium
- **Related standard:** WCAG 2.1 success criteria 2.1.1 Keyboard (Level A), 2.4.3 Focus Order (Level A), 2.4.7 Focus Visible (Level AA), and 4.1.2 Name, Role, Value (Level A). The icon names fall under 1.1.1 Non-text Content and are counted in [`A11Y-NITA-035`](#images-use-file-names-photo-codes-or-the-wrong-brand-as-their-text-alternative-and-none-is-marked-decorative).

### An open main-menu panel stays open over the page and hides the focused element

- **Finding ID:** A11Y-NITA-029
- **Page or component:** Main navigation mega-menus (Region, Communities, Riders, Public Safety, Funding, News, About NITA) at desktop widths, on every page.
- **Priority:** Medium
- **Evidence:** Operated with the keyboard and the pointer on the homepage on 2026-11-30 (Chrome 158 through Playwright, 1280×800) ([`nita-menus.txt`](../../../evidence/accessibility/2026-11-30/step3a/nita-menus.txt), [`nita-menu-followup.txt`](../../../evidence/accessibility/2026-11-30/step3a/nita-menu-followup.txt)).
  - Each menu button is a native `<button>` with `aria-expanded`. Enter and Space open the panel and `aria-expanded` changes to `true`. Enter on the button closes it, and opening another menu closes the first one. Hovering alone opens nothing.
  - The page has no keyboard handler for these menus. Escape does nothing, either on the button or on a link in the panel.
  - The panel stays open when focus leaves it. It sits in the sticky header, so it stays on screen while the user keeps pressing Tab.
  - With the Riders panel open, Tab reached the carousel's “Learn more” link (Tab 18) and the footer form's First Name field (Tab 37), and both were completely covered by the panel ([screenshot, Tab 18](../../../evidence/accessibility/2026-11-30/step3a/menu-covers-focus--riders-tab18.png), [screenshot, Tab 37](../../../evidence/accessibility/2026-11-30/step3a/menu-covers-focus--riders-tab37.png), [`menu-cover-shots.txt`](../../../evidence/accessibility/2026-11-30/step3a/menu-cover-shots.txt)).
  - In the run with the Riders panel open, 15 page and footer stops in the first 40 Tab presses were covered by it (the carousel link, the footer phone and navigation links, and the first four form fields).
- **Impact:** A keyboard user who opens a menu and then continues with Tab instead of choosing a link loses sight of focus. They cannot see which link or field they are on, and the panel's height leaves little of the page visible. Escape, the key most users try first, does not close it.
- **Recommendation:** Close the open panel when focus moves out of it, and when Escape is pressed (returning focus to its button). Keep the current button and `aria-expanded` behavior.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 2.4.7 Focus Visible (Level AA). WCAG 2.2 success criterion 2.4.11 Focus Not Obscured (Minimum) addresses the same problem directly (observation only; WCAG 2.2 is outside the Title II standard).

### The contact and budget comment forms do not identify required fields or check entries before sending

- **Finding ID:** A11Y-NITA-033
- **Page or component:** The Freeform forms: the footer contact form (on every page with the footer form), the [Contact](https://nita.illinois.gov/contact) page form, and the public comment form on [2027 regional transit budget](https://nita.illinois.gov/transit-funding/2027-regional-transit-budget).
- **Priority:** Medium
- **Evidence:** Tested on 2026-11-30 with empty and clearly invalid values ([`forms-inventory.txt`](../../../evidence/accessibility/2026-11-30/step3b/forms-inventory.txt), [`form-errors.txt`](../../../evidence/accessibility/2026-11-30/step3b/form-errors.txt), [`form-details.txt`](../../../evidence/accessibility/2026-11-30/step3b/form-details.txt)). Every POST request was blocked in the browser, so nothing reached NITA.
  - **Required fields:** no field has `required` or `aria-required`, and no form explains which fields are required. On the budget form, only Email is marked: its label has the class `required`, which adds an asterisk with CSS (8.64:1). The footer and Contact forms mark nothing.
  - **Email format:** the footer and Contact email fields are `type="text"`, so “not-an-email” is accepted. On the budget form the field is `type="email"`, and the browser shows its own message and moves focus to the field.
  - **No check before sending:** submitted empty, all three forms tried to send the data to the server at once. With an invalid email, the footer and Contact forms also tried to send. The blocked requests contained the empty fields.
  - **Server response not observed:** how the website reports server-side errors (Freeform's banner, “Sorry, there was an error submitting the form. Please try again.”) was not observed, because that requires sending the form. The audit's access boundary rules this out.
- **Impact:** Users cannot tell before sending which fields they must complete, and screen reader users get no required state for any field. A user who leaves out required information, or mistypes an email address on the footer or Contact form, learns about it only from the server's response. Whether that response names the field and is announced could not be checked. The budget form is how residents comment on the 2027 budget during the public comment period.
- **Recommendation:**
  - Mark required fields in the label text (for example “Email (required)”) and with the `required` attribute, and state at the top of each form which fields are required.
  - Use `type="email"` and `type="tel"` on the footer and Contact forms.
  - Validate before sending. Show each error as text next to its field, linked with `aria-describedby` and marked with `aria-invalid="true"`, and move focus to the first field with an error, or to an error summary.
  - On a test environment, check that Freeform's server-side error and success banners are announced (`role="alert"` or a live region) and name the fields in error.
  - Make these changes in the shared form template together with the label and checkbox fixes ([`A11Y-NITA-007`](#the-newsletter-checkbox-in-the-contact-forms-is-announced-only-as-checkbox)) and the autofill attributes ([`A11Y-NITA-012`](#personal-information-fields-do-not-identify-their-purpose-for-autofill)).
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 3.3.2 Labels or Instructions (Level A), 1.3.1 Info and Relationships (Level A), and 3.3.1 Error Identification (Level A; server-side behavior not verifiable in public scope).

### The newsletter checkbox in the contact forms is announced only as “checkbox”

- **Finding ID:** A11Y-NITA-007
- **Page or component:** Footer contact form (21 of the 24 sample pages, every page that shows it) and the form on [Contact](https://nita.illinois.gov/contact).
- **Priority:** Medium
- **Evidence:** Raw HTML read with curl and Chrome's accessibility tree, 2026-11-30 ([Step 2 part B evidence](../../../evidence/accessibility/2026-11-30/step2b/README.md), [`fields.csv`](../../../evidence/accessibility/2026-11-30/step2b/fields.csv)):
  - The checkbox is `<input aria-label="checkbox" type="checkbox" id="formCheckbox" …>` (`aria-label="Checkbox"` on Contact), followed by `<label … for="exampleCheck87">I would like to receive the NITA Newsletter</label>`. No element has the id `exampleCheck87`, and the `aria-label` takes precedence, so the checkbox's computed name is “checkbox”.
  - Every field label is written `<label>First Name<label>` without a closing tag (5 in the footer form, 9 on Contact), so each field sits inside two nested, unclosed labels; axe-core flagged “multiple labels” on 22 sample pages. The text fields still get a correct name from their `aria-label`.
- **Impact:** Screen reader users hear “checkbox, not checked” with no indication of what they would agree to by checking it, on a form shown on almost every page. Voice-control users cannot select it by saying its visible text. The broken labels also mean that clicking a label does not reliably move focus to its field.
- **Recommendation:** Remove the `aria-label` from the checkbox and point the visible label at it (`for="formCheckbox"`); close each `<label>` and connect it with `for` to its field's `id`, after which the `aria-label` attributes on the text fields can be removed. Apply the fix in the form template so the footer and Contact forms share it.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 4.1.2 Name, Role, Value (Level A), 1.3.1 Info and Relationships (Level A), and 2.5.3 Label in Name (Level A).

### Rider application PDFs have flat or missing tags and cannot be filled in on screen

- **Finding ID:** A11Y-NITA-025
- **Page or component:** The [Ride Free application](https://nita.illinois.gov/uploads/files/general/Riders/RTA-Ride-Free-Application-240117-v11.pdf), the [Reduced Fare application](https://nita.illinois.gov/uploads/files/general/Riders/Reduced-Fare-Application-240301-mk-v12.pdf), and the [permit replacement application](https://nita.illinois.gov/uploads/files/general/Riders/RTA-FP-0056-Permit-Replacement-Application-Pad-24_v4-1.pdf). The same tagging pattern is found in the English [Reduced Fare](https://nita.illinois.gov/uploads/files/general/Riders/Reduced-Fare-Brochure-240301-mk-v7.pdf) and [Ride Free](https://nita.illinois.gov/uploads/files/general/Riders/Ride-Free-Brochure-240201-mk-v17.pdf) brochures. All five are linked from [Discounted Fare and Ride Free Programs](https://nita.illinois.gov/riders/free-and-reduced-fare-programs).
- **Priority:** Medium
- **Evidence:** Checked on 2026-11-30 with `pdfinfo` and veraPDF (PDF/UA-1 profile) on the live files ([Step 2 part E](../../../evidence/accessibility/2026-11-30/step2e/README.md#results), [`documents-summary.csv`](../../../evidence/accessibility/2026-11-30/step2e/documents-summary.csv)).
  - **Permit replacement application:** untagged and with no document language. It was made in Adobe Illustrator 26.5. veraPDF finds 163 content items neither tagged nor marked as decorative and 104 text items with no language. The fields (name, ID number, address, date of birth, signature) are drawn lines ([render](../../../evidence/accessibility/2026-11-30/step2e/pages/permit-replacement-1.png)).
  - **Ride Free application (2 pages) and Reduced Fare application (4 pages):** tagged and declared `en-US`, but flat. Every block is tagged as a paragraph or span, with no headings, and their 2 and 3 images (icons, a QR code, and a phone graphic) have no alternative text ([render](../../../evidence/accessibility/2026-11-30/step2e/pages/ride-free-app-1.png)).
  - **English brochures:** the same pattern, with no headings and one image without alternative text each.
  - **No fillable fields:** none of the three applications has form fields (`Form: none`), so each must be printed and filled in by hand.
  - **Online alternative:** page 1 of the Ride Free application says that new, renewal, and replacement permits can be requested online at fares.rtachicago.org. That portal is outside this audit and was not tested.
- **Impact:** These programs serve seniors and people with disabilities. A screen reader user can hear the text of the applications and brochures but cannot jump between eligibility, instructions, and the form, because nothing is marked as a heading. On the permit replacement application, the text also has no structure or language. A blind user cannot complete any of the paper forms without help. Users who can use the online portal have an alternative, if the portal itself is accessible.
- **Recommendation:**
  - Re-export the applications and English brochures from InDesign with paragraph styles mapped to heading tags and a document title.
  - Give meaningful images alternative text and mark decorative ones as artifacts.
  - Rebuild the permit replacement application in InDesign, or tag it in Acrobat, with the language set.
  - Either make the applications fillable, with labeled form fields in a logical tab order, or point clearly to the online application from the page and the PDFs and confirm that the portal is accessible.
  - Combine this with the NITA-name reissue ([`AEO-NITA-002`](../03-aeo/nita-illinois-gov.md#rider-application-forms-and-brochures-still-carry-the-rta-name-and-mailing-address)) and the Spanish brochures ([`A11Y-NITA-023`](#the-spanish-rider-brochures-are-untagged-and-declare-arabic-as-their-language)).
- **Implementation complexity:** Medium
- **Related standard:** WCAG 2.1 success criteria 1.3.1 Info and Relationships (Level A), 1.1.1 Non-text Content (Level A), and 3.1.1 Language of Page (Level A, permit replacement application); WCAG techniques PDF9 (heading tags), PDF1 and PDF4 (images), PDF16 (language), and PDF10 and PDF12 (form fields, if added).

### The board by-laws and the English Title VI complaint form are scanned images with no text

- **Finding ID:** A11Y-NITA-038
- **Page or component:** The board by-laws (`16-RTA Board By-Laws.pdf`), linked as “by-laws” from [About NITA](https://nita.illinois.gov/about-nita), and the English Title VI complaint form (`Title VI Complaint Form.pdf`), linked as “NITA Title VI Complaint Form” from [Contact](https://nita.illinois.gov/contact).
- **Priority:** Medium
- **Evidence:** Checked on 2026-12-03 with `pdfinfo`, `pdffonts`, `pdftotext`, and veraPDF (PDF/UA-1 profile) on the live files ([scanned PDF checks](../../../evidence/accessibility/2026-12-03/scanned-pdfs/README.md)).
  - **Images only:** both files are page images made on office copiers (17 and 2 pages), with no text layer, no fonts, and no tags. No text can be extracted, and veraPDF reports the content of every page as untagged.
  - **The complaint form:** it is headed “RTA's Title VI Complaint Form” and asks for the complainant's name, address, and phone, the person discriminated against, and the reason, on drawn lines ([render](../../../evidence/accessibility/2026-12-03/scanned-pdfs/pages/title-vi-complaint-form-1.png)). It has no form fields, and its only stored title is the copier's job name, “16th Floor Mailroom COLOR Copier-20170508154415”.
  - **The Spanish form is text:** the Spanish complaint form linked next to it is a tagged Word export with real text.
  - **No other channel on the page:** the Title VI section of Contact says “File a complaint using the NITA Title VI Complaint Form” and names no other way to file.
  - **VoiceOver, 2026-12-02, complaint form ([results](../../../evidence/accessibility/2026-12-02/step3d/README.md)):** in Safari, VoiceOver read nothing from the file and could move only between “Page 1” and “Page 2”. In Google Chrome, which ran its own text recognition on the file, VoiceOver could read the recognized text in large, disorganized blocks, but reached no form field.
- **Impact:** A screen reader finds no text in either file, as VoiceOver confirmed for the complaint form in Safari; a browser's own text recognition, where it exists, gives disorganized text and no fields. A blind user cannot read the questions of the complaint form or the board's by-laws without help, and users who enlarge text or change its colors cannot adapt them. The complaint form is the way the website tells people to file a civil-rights complaint, so the barrier falls on a process that people with disabilities may need to use.
- **Recommendation:**
  - **Replace the complaint form** with a tagged, text-based PDF exported from its source, with the NITA name, a document title, and labeled form fields, or with a web form. Reissue the Spanish version at the same time.
  - **Replace the by-laws** with a tagged, text-based PDF or a web page. The file is named for the RTA: if NITA has adopted its own by-laws, publish those instead.
  - **Until then,** state on Contact another way to file a complaint, such as a phone number or email address, and how to request either document in another format.
  - **Prevent new scans:** add “no scanned documents” to the publication checklist ([`A11Y-NITA-027`](#the-checked-documents-show-a-file-name-instead-of-a-title)).
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 1.1.1 Non-text Content (Level A) and 1.4.5 Images of Text (Level AA); WCAG technique PDF7 (performing OCR on a scanned PDF document).

### The accommodation request instructions point to “the form to the right”, which is not there

- **Finding ID:** A11Y-NITA-037
- **Page or component:** “Individuals Needing Reasonable Accommodation” tab on [Contact](https://nita.illinois.gov/contact).
- **Priority:** Medium
- **Evidence:** On 2026-11-30, the tab's text read: “Persons requiring assistance are requested to notify NITA by completing the form to the right with details about the necessary accommodations.” ([`contact-position.txt`](../../../evidence/accessibility/2026-11-30/step3c/contact-position.txt), [`sensory.txt`](../../../evidence/accessibility/2026-11-30/step3c/sensory.txt)).
  - At 1280 px the text sits in the right-hand column, about 2,700 px below the only form on the page, which is the general contact form at the top. At 375 px the form is also far above it.
  - Nothing to the right of the text is a form, and the sentence names no form or heading.
  - Other position words on the sample pages also name the item they point to (for example “the comment box below”, “the table below”), and “the form above” elsewhere on Contact matches the reading order.
- **Impact:** People who need a disability accommodation are sent to a form that is not where the text says. Screen reader users cannot use “to the right” at all. The text also does not say whether the general contact form at the top is the right channel for accommodation requests. The priority is Medium rather than Low: the WCAG issue is narrow, but the task is how people with disabilities ask NITA for an accommodation, and the text leaves the channel unclear. Keyboard users also cannot open this tab ([`A11Y-NITA-019`](#tabbed-sections-cannot-be-operated-with-a-keyboard-so-their-hidden-content-is-unreachable)).
- **Recommendation:** Name the channel instead of its position, for example “use the contact form at the top of this page” linked to it, or a dedicated accommodation request form or email address. Confirm with NITA which channel handles accommodation requests.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.3.3 Sensory Characteristics (Level A).

### Videos have only auto-generated captions

- **Finding ID:** A11Y-NITA-036
- **Page or component:** Every video embedded in or linked from the sample:
  - “How to Use Accessibility Features” (YouTube, 9 min) on [Accessible transit](https://nita.illinois.gov/riders/accessible-transit);
  - “NITA Ride Safe General” (35 s) and “NITA Ride Safe Tutorial” (55 s) (Vimeo) on [Ride Safe App](https://nita.illinois.gov/safety/app);
  - the 14 board and committee meeting recordings linked as “Watch” on [Meeting Materials](https://nita.illinois.gov/about-nita/boards-and-committees/meeting-materials) (YouTube, 1 to 5 hours each).
- **Priority:** Medium
- **Evidence:** Caption tracks were read on 2026-11-30 from the public YouTube player data and from inside the Vimeo players on the page ([`captions.csv`](../../../evidence/accessibility/2026-11-30/step3c/captions.csv), [`vimeo-captions.txt`](../../../evidence/accessibility/2026-11-30/step3c/vimeo-captions.txt)).
  - Every YouTube video has only automatic captions (track kind `asr`) and no caption track uploaded by the channel. On YouTube, correcting automatic captions creates an uploaded track, so these have not been edited.
  - Both Vimeo videos have only “English (auto-generated)” subtitles.
  - The meeting recordings were live streams (`isLiveContent`). Whether they had captions while live could not be checked.
  - One “Watch” link (the March 19, 2026 Board Meeting) points to `http://bBYSGRLeg4Y`, which is not a valid address.
- **Impact:** Deaf and hard-of-hearing users depend on captions. Automatic captions commonly get names, place names, transit terms, and numbers wrong, so the accessible-features video, the Ride Safe instructions, and the record of public board meetings, including the budget public hearing, may be inaccurate or incomplete for them.
- **Recommendation:**
  - Review and correct the captions, starting with the three rider videos, and publish them as uploaded caption tracks.
  - For meeting recordings, publish corrected captions or a transcript with each recording, and use live captioning (CART or reviewed automatic captioning) for future live streams.
  - Check whether the Ride Safe tutorial and the accessible-features video show information only visually; if so, add audio description or a text alternative.
  - Fix the March 19 link.
- **Implementation complexity:** Medium. Short rider videos are quick to correct; the meeting recordings are long and recur monthly.
- **Related standard:** WCAG 2.1 success criteria 1.2.2 Captions (Prerecorded) (Level A) and 1.2.4 Captions (Live) (Level AA). Audio description (1.2.3, 1.2.5) was not assessed.

### Tables and layout blocks are cut off or push the page sideways at 320 px and 200% zoom

- **Finding ID:** A11Y-NITA-015
- **Page or component:** Content sections wrapped in `div.overflow-hidden` on [Maintaining and improving the system](https://nita.illinois.gov/transit-funding/improving-the-system), [Access to Transit](https://nita.illinois.gov/communities/access-to-transit-program), [Community Planning](https://nita.illinois.gov/communities/community-planning), [Contact](https://nita.illinois.gov/contact), the [2027 budget](https://nita.illinois.gov/transit-funding/2027-regional-transit-budget), and [Accessible transit](https://nita.illinois.gov/riders/accessible-transit); report-type lists on [Ride Safe App](https://nita.illinois.gov/safety/app).
- **Priority:** Medium
- **Evidence:** On 2026-11-30 each page was rendered at 320 px wide (the equivalent of 400% zoom) and at 640 px with double pixel density (200% zoom) ([`visual-summary.csv`](../../../evidence/accessibility/2026-11-30/step2c/visual-summary.csv)). Containers with `overflow: hidden` cut off content with no scroll bar:
  - Maintaining and improving the system: the capital program tables lose the 2030, 2031, and Total columns at 200% zoom (383 px hidden) and more at 320 px (703 px) ([screenshot at 200%](../../../evidence/accessibility/2026-11-30/step2c/screenshots/crop-improving-table--zoom200.png)).
  - Access to Transit: the Project Description column at 320 px (226 px hidden; [screenshot](../../../evidence/accessibility/2026-11-30/step2c/screenshots/crop-access-to-transit-table--reflow320.png)).
  - Community Planning (99 px), Contact (190 px), the 2027 budget highlights and steps (14–28 px), and Accessible transit (18 px), all at 320 px.
  - On Ride Safe App, the 72 px H1 is cut off at 320 px, showing “somethin” and “discreetl” ([screenshot](../../../evidence/accessibility/2026-11-30/step2c/screenshots/crop-ride-safe-hero--reflow320.png); recorded in [`UX-NITA-023`](../05-ux/nita-illinois-gov.md#ride-safe-app-hero-heading-is-clipped-off-screen-at-mobile-and-tablet-widths)), and the report-type lists in a layout table widen the page to 391 px.

  The UX review recorded the Community Planning table on mobile ([`UX-NITA-021`](../05-ux/nita-illinois-gov.md#projects-table-is-silently-clipped-at-mobile-width-with-no-scroll-or-indicator-that-content-is-missing)) and the Ride Safe heading ([`UX-NITA-023`](../05-ux/nita-illinois-gov.md#ride-safe-app-hero-heading-is-clipped-off-screen-at-mobile-and-tablet-widths)).
- **Impact:** People who zoom in or use large text cannot reach the hidden columns at all: the capital program totals and project descriptions disappear without any sign that something is missing. On Ride Safe App they must scroll sideways to read each line.
- **Recommendation:** Wrap each data table in a container that scrolls horizontally (`overflow-x: auto`, with `tabindex="0"` and an accessible name so keyboard users can scroll it), or let narrow tables stack their cells. Remove `overflow: hidden` from the content section wrappers, give the Ride Safe heading responsive font sizes, and lay out the budget highlights and Ride Safe report types with flexible columns instead of tables.
- **Implementation complexity:** Medium (shared section wrapper plus several tables; assumes the wrapper is one template component).
- **Related standard:** WCAG 2.1 success criteria 1.4.10 Reflow (Level AA) and 1.4.4 Resize Text (Level AA). Data tables are exempt from reflow only if their content can still be reached by scrolling.

### Fare and project tables mark their header row as ordinary cells

- **Finding ID:** A11Y-NITA-008
- **Page or component:** [Paying for your ride](https://nita.illinois.gov/riders/paying-for-your-ride): the three Metra fare tables (one-way, day passes, monthly) and the Regional Passes table, inside accordions; the project tables on [Access to Transit](https://nita.illinois.gov/communities/access-to-transit-program) (22 rows) and [Community Planning](https://nita.illinois.gov/communities/community-planning) (11 rows).
- **Priority:** Medium
- **Evidence:** With the accordions opened, the tables were read from the DOM and Chrome's accessibility tree on 2026-11-30 ([`accordion-tables.txt`](../../../evidence/accessibility/2026-11-30/step2b/accordion-tables.txt), [`aria-snapshots.txt`](../../../evidence/accessibility/2026-11-30/step2b/aria-snapshots.txt)). In these six tables the header row (“Zone, 1 – 2, 1 – 3, 1 – 4, 2 – 4”; “Applicant, County, Project Type, Project Description”) is made of `<td>` cells with bold text and is exposed as ordinary cells. The CTA and Pace, Children, and Students tables on the same page use `<th>` and are exposed with column headers, so the pattern depends on how each table was entered in the CMS. The AEO review recorded the same tables ([Step 3 part C](../../../evidence/aeo/2026-11-26/step3c/README.md)).
- **Impact:** When a screen reader user moves through a fare cell, the zone it belongs to is not announced, so each fare amount has to be matched to its zone by memory. Metra fares are information riders act on, and the project tables are the main content of two community program pages.
- **Recommendation:** Mark the header row of each table with `<th scope="col">` (and the first column with `<th scope="row">` where it names the row, such as “One-Way” or the applicant). If the CMS table field cannot produce header cells, enable the editor's header-row option or adjust the table template.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.3.1 Info and Relationships (Level A).

### Link and emphasis text falls below the contrast minimum on light-blue and dark-blue sections

- **Finding ID:** A11Y-NITA-002
- **Page or component:** The link color `#0a7fae` (class `text-nitalinkblue-500`) used for breadcrumbs, links, and bold text inside light-blue page sections; 18 of the 24 sample pages and 59 of the 72 sweep pages, for example [Access Program](https://nita.illinois.gov/riders/access). Also: links on the dark-blue band of [Ride Safe App](https://nita.illinois.gov/safety/app), and one press release with a pasted inline color.
- **Priority:** Medium
- **Evidence:** Axe-core 4.14.1 `color-contrast` violations on 2026-11-30, confirmed by computed styles on the live pages ([`confirmation.txt`](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/confirmation.txt)):

  | Text | Background | Ratio | Example |
  | --- | --- | --- | --- |
  | `#0a7fae`, 18–20 px regular and 16–18 px bold | `#eff9fe` (light-blue section) | 4.22:1 | “Riders” breadcrumb and bold “GetAccess.org” on Access Program ([screenshot](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/nita-bold-in-light-section.png)) |
  | `#0a7fae`, 18 px bold | `#00293a` (dark-blue band) | 3.38:1 | “CTA” link on Ride Safe App ([screenshot](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/nita-link-in-dark-section.png)) |
  | `#3397ff` (inline style), 16 px bold | `#fbfcfe` | 2.91:1 | Links in the press release [“With new funding from the Northern Illinois Transit Authority Act…”](https://nita.illinois.gov/about-rta/press-releases/with-new-funding-from-the-northern-illinois-transit-authority-act-transit-agencies-team-up-to-make-student-fare-policies-more-coordinated-and-affordable) |

  The minimum for this text size is 4.5:1 (none of it reaches the large-text sizes of 24 px, or 18.66 px bold). The same `#0a7fae` reaches 4.51:1 on white, so it fails only on the light-blue background.
- **Impact:** People with low vision or reduced contrast sensitivity, and anyone reading on a phone in bright light, find these links and highlighted terms harder to read. The main case is a small shortfall, but it appears on most pages, including the breadcrumb on every inner page with a light-blue header. The light-blue “News” breadcrumb on the tag archives (1.76:1) has the same cause as the white text there and is part of [`A11Y-NITA-013`](#text-on-all-blog-tag-archives-is-white-on-a-white-background).
- **Recommendation:** Darken the link color used on light-blue sections slightly, for example to `#0979a7` (4.57:1 on `#eff9fe`, 4.88:1 on white), or define a separate link color for light-blue sections. On dark-blue bands, use the light brand blue `#6dcff6` (8.64:1 on `#00293a`). Remove the pasted inline color from the press release. The same color pair is used on My Transit Benefit ([`A11Y-MTB-003`](mytransitbenefit-com.md#the-current-page-link-in-the-header-falls-just-below-the-contrast-minimum)), so one corrected value can serve both websites.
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

  The keyboard traversal of the homepage reached slide 1's “Learn more” link but no indicator and no link on slides 2–4. The carousel does not advance on its own (UX review), so keyboard users only ever see slide 1. In the VoiceOver session on macOS Safari on 2026-12-02 ([results](../../../evidence/accessibility/2026-12-02/step3d/README.md)), the VoiceOver cursor did not reach slides 2 to 4, VoiceOver did not read them, and the indicators were not announced.

  For pointer users, the indicator of the current slide is the hardest to see. It is light blue (`#6dcff6`) on the near-white banner (`#eff9fe`), 1.65:1, while the other three are dark blue (14.26:1) (measured 2026-12-01, [`states-ways.txt`](../../../evidence/accessibility/2026-12-01/step4a/states-ways.txt), [screenshot](../../../evidence/accessibility/2026-12-01/step4a/carousel-dots.png)).
- **Impact:** Keyboard and screen reader users miss three of the four homepage announcements, including the invitation to comment on the budget. The pages behind them are also in the main menu, so the information can be found another way, which limits the impact.
- **Recommendation:** Make each indicator a `<button>` with an accessible name (“Show slide 2: Weigh in on NITA's draft regional budget”) and `aria-current` on the active one, or add Previous and Next buttons. Give the active indicator at least 3:1 against the banner (for example dark blue with a light-blue outline). Alternatively, replace the carousel with a static list of the current announcements.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 2.1.1 Keyboard (Level A), 4.1.2 Name, Role, Value (Level A), and 1.4.11 Non-text Contrast (Level AA).

### Meeting Materials marks dates, meeting types, and link labels all as level-2 headings

- **Finding ID:** A11Y-NITA-009
- **Page or component:** [Meeting Materials](https://nita.illinois.gov/about-nita/boards-and-committees/meeting-materials), meeting card template.
- **Priority:** Medium
- **Evidence:** Chrome's accessibility tree on 2026-11-30 ([`headings.csv`](../../../evidence/accessibility/2026-11-30/step2b/headings.csv), [`aria-snapshots-2.txt`](../../../evidence/accessibility/2026-11-30/step2b/aria-snapshots-2.txt)) lists 152 headings: 1 H1, 146 H2, and 5 H3. The H2s are 29 meeting dates, 29 meeting types, and 84 link labels placed as headings inside the links (“Agenda” 29 times, “Minutes” 20, “Slides” 19, “Watch” 16). For example, a card reads: H2 “November 12, 2026”, H2 “Board Meeting”, then links containing H2 “Agenda”, H2 “Watch”, H2 “Slides”. The AEO review found the same count on 2026-11-26.
- **Impact:** Screen reader users often move through a page by headings. Here the heading list is 146 entries at one level, mostly repeated words such as “Agenda”, which do not say which meeting they belong to, so finding the materials for one meeting by headings is slow and confusing. This page is the main public source for board and committee meeting materials.
- **Recommendation:** Keep one heading per meeting that combines the date and type (for example H2 “Board Meeting, November 12, 2026”) and turn the “Agenda”, “Minutes”, “Slides”, and “Watch” labels into plain link text, optionally with visually hidden context (“Agenda, Board Meeting, November 12, 2026”). Group meetings under H2 sections (“Upcoming meetings”, “Past meetings”) with each meeting as H3 if a further level is useful.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 1.3.1 Info and Relationships (Level A) and 2.4.6 Headings and Labels (Level AA).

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

### Text typed into the newsletter sign-up is white on a white field

- **Finding ID:** A11Y-NITA-014
- **Page or component:** Newsletter sign-up (Mailchimp form) in the blog article sidebar and on the news and press-release listings, for example [NITA expands the Access fare pilot](https://nita.illinois.gov/blog/2026/10/01/nita-expanding-access-pilot-program-to-cta-and-pace-starting-october-1-offering-income-based-reduced-fare-transit-regionwide).
- **Priority:** Medium
- **Evidence:** On 2026-11-30 sample text was typed into the email, first-name, and last-name fields without submitting. Each field's computed text color is `rgb(255, 255, 255)` on a `rgb(255, 255, 255)` field (1:1), and the typed text does not appear ([`input-text-check.txt`](../../../evidence/accessibility/2026-11-30/step2c/input-text-check.txt), [screenshot](../../../evidence/accessibility/2026-11-30/step2c/screenshots/newsletter-typed.png)). Axe-core flagged the same fields for review.
- **Impact:** Anyone signing up cannot see or check what they type, so typing mistakes in the email address go unnoticed and the sign-up may fail silently. People with cognitive or motor disabilities, who are more likely to need to review their input, are most affected.
- **Recommendation:** Set the field text color to the site's dark text color (for example `#00293a`, 15.24:1 on white) in the newsletter form's styles, and check the placeholder and focus styles at the same time. Fix the button name in the same embed ([`A11Y-NITA-005`](#the-newsletter-button-reads-subscribe-but-is-named-submit)).
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.4.3 Contrast (Minimum) (Level AA).

### The intro banner hides more text when users increase text spacing

- **Finding ID:** A11Y-NITA-017
- **Page or component:** Intro banner (text and photo) at the top of inner pages; 10 of the 24 sample pages.
- **Priority:** Medium
- **Evidence:** On 2026-11-30 each page was rendered at 1280×800 with the WCAG text-spacing values applied (line height 1.5, paragraph spacing 2em, letter spacing 0.12em, word spacing 0.16em) ([`visual-summary.csv`](../../../evidence/accessibility/2026-11-30/step2c/visual-summary.csv)). The banner's fixed height with `overflow: hidden` then hides 48–316 px of its text:
  - On 3 pages nothing is hidden at default spacing: [How to ride](https://nita.illinois.gov/riders/how-to-ride) (70 px), the 2027 budget (48 px), and Maintaining and improving the system (124 px).
  - On 7 pages text is already hidden at default spacing and more is hidden with spacing, for example [Pension Committee](https://nita.illinois.gov/about-nita/boards-and-committees/pension-committee) (152 px, then 316 px; [screenshot](../../../evidence/accessibility/2026-11-30/step2c/screenshots/crop-pension-banner--spacing.png)) and Meeting Materials (21 px, then 228 px).

  The UX review recorded the default-spacing problem ([`UX-NITA-018`](../05-ux/nita-illinois-gov.md#intro-banner-component-silently-hides-page-text-when-it-is-longer-than-the-adjacent-photo-is-tall)).
- **Impact:** People who use custom style sheets or browser extensions to space text more widely, often because of dyslexia or low vision, lose the end of the page introduction, which on several pages states what the program is or who to contact.
- **Recommendation:** Remove the fixed height and `overflow: hidden` from the banner's text column so it grows with its content (the fix for [`UX-NITA-018`](../05-ux/nita-illinois-gov.md#intro-banner-component-silently-hides-page-text-when-it-is-longer-than-the-adjacent-photo-is-tall)), then re-test with the text-spacing values.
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
- **Impact:** The page's main actions and the line that explains the service are harder to read for people with low vision, on the page riders use to report safety concerns. The same “Text” button also starts a phone call instead of a text message ([`UX-NITA-029`](../05-ux/nita-illinois-gov.md#ride-safe-apps-text-button-is-a-phone-call-link-not-a-text-message-link)).
- **Recommendation:** Keep the hero text on the dark part of the gradient or add a solid dark backing behind the text column; give the “Text” button a solid dark fill with white text (it reaches 15.24:1 on `#00293a`); and use the light link color `#6dcff6` for the breadcrumb on dark backgrounds ([`A11Y-NITA-002`](#link-and-emphasis-text-falls-below-the-contrast-minimum-on-light-blue-and-dark-blue-sections)).
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.4.3 Contrast (Minimum) (Level AA).

### The search button and the back-to-top button show no focus indicator and have unclear names

- **Finding ID:** A11Y-NITA-022
- **Page or component:** Header search button (the arrow next to the “Search” field) on every page, and the search button in the mobile menu; back-to-top button (`#myBtn`) that appears at the bottom right of long pages after scrolling.
- **Priority:** Low
- **Evidence:** In the keyboard traversal on 2026-11-30, with CSS transitions disabled, both buttons gain only a transparent outline (`outline: 2px solid rgba(0, 0, 0, 0)`) when focused, with no change of border, background, or shadow ([`focus-indicator-missing.csv`](../../../evidence/accessibility/2026-11-30/step2d/focus-indicator-missing.csv)). The focused and unfocused screenshots of the search button are identical ([unfocused](../../../evidence/accessibility/2026-11-30/step2d/focus-shot-search-button--unfocused.png), [focused](../../../evidence/accessibility/2026-11-30/step2d/focus-shot-search-button--focused.png)). The search button is the 12th focus stop on all 24 NITA sample pages, and its accessible name is “Submit”. The back-to-top button (42×42 px) was reached on 4 long pages; it is an `<a href="#">` with no text or accessible name. In the mobile menu (2026-11-30), the search button has no accessible name at all: it contains only an arrow icon ([`nita-mobile-back.txt`](../../../evidence/accessibility/2026-11-30/step3a/nita-mobile-back.txt)).
- **Impact:** A keyboard user who tabs from the search field cannot see that focus is on the search button. On long pages they reach an unnamed, invisible-on-focus control near the end of the page. Screen reader users hear “Submit” instead of “Search”, and nothing for the back-to-top link.
- **Recommendation:** Give both buttons a visible focus style (for example the site's `focus:ring` style or a 2 px dark outline with offset), name both search buttons “Search” (`aria-label="Search"`), and give the back-to-top link a name such as “Back to top”.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 2.4.7 Focus Visible (Level AA) and 4.1.2 Name, Role, Value (Level A).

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

### The footer's social-media icons make every page scroll sideways on narrow screens

- **Finding ID:** A11Y-NITA-016
- **Page or component:** Footer social-link row on every page.
- **Priority:** Low
- **Evidence:** On 2026-11-30, every one of the 24 sample pages was 336 px wide at a 320 px viewport, and 867 px wide at 812 px landscape (where the fixed language switcher also extends past the edge). In both cases the element past the edge is the footer's row of social-media links (`div.flex.mt-12.space-x-6`); at 320 px the TikTok icon is cut off ([screenshot](../../../evidence/accessibility/2026-11-30/step2c/screenshots/crop-footer-social--reflow320.png), [`visual-summary.csv`](../../../evidence/accessibility/2026-11-30/step2c/visual-summary.csv)). The UX review recorded footer overflow at 768–950 px ([`UX-NITA-017`](../05-ux/nita-illinois-gov.md#footers-three-column-layout-overflows-the-viewport-at-tablet-widths-768-950px-causing-page-wide-horizontal-scroll)).
- **Impact:** People who zoom in or use a small phone get a page that moves sideways as they scroll, which makes reading harder, and the last social link is partly hidden.
- **Recommendation:** Let the social-link row wrap (`flex-wrap`) or reduce the spacing between icons at narrow widths; fix it together with [`UX-NITA-017`](../05-ux/nita-illinois-gov.md#footers-three-column-layout-overflows-the-viewport-at-tablet-widths-768-950px-causing-page-wide-horizontal-scroll).
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.4.10 Reflow (Level AA).

### Breadcrumb lists contain the current page name as loose text

- **Finding ID:** A11Y-NITA-004
- **Page or component:** Breadcrumb component on inner pages: 18 of 24 sample pages and 54 of 72 sweep pages, for example [Access Program](https://nita.illinois.gov/riders/access).
- **Priority:** Low
- **Evidence:** Axe-core `list` violation on 2026-11-30, confirmed on the live page: `<ul class="text-lg lg:text-xl p-6 pt-10"> <li class="inline text-nitalinkblue-500"><a href="https://nita.illinois.gov/riders">Riders</a></li> / Access Program </ul>`. The separator and the current page name sit directly inside the `<ul>` instead of a list item ([screenshot](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/nita-breadcrumb.png)).
- **Impact:** Screen readers announce the breadcrumb as a list of one item and may read or skip the loose text inconsistently, so the current page's position in the website is less clear. The breadcrumb is also not inside a `<nav>` element, so it is not identified as breadcrumb navigation (raw HTML checked with curl on 2026-11-30).
- **Recommendation:** Put each breadcrumb entry, including the current page, in its own `<li>`, wrap the list in `<nav aria-label="Breadcrumb">`, mark the current page with `aria-current="page"`, and draw the separators with CSS so they are not read. Remove the empty link at the end of the How to ride breadcrumb in the same change ([`A11Y-NITA-003`](#empty-links-receive-keyboard-focus-on-how-to-ride-section-5310-and-two-other-pages)).
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.3.1 Info and Relationships (Level A).

### Personal-information fields do not identify their purpose for autofill

- **Finding ID:** A11Y-NITA-012
- **Page or component:** Footer contact form (first name, last name, email, home phone); [Contact](https://nita.illinois.gov/contact) form (also address, city, state, ZIP code); [2027 budget](https://nita.illinois.gov/transit-funding/2027-regional-transit-budget) comment form (first name, last name, email, city); newsletter sign-up on blog articles (email, first name, last name).
- **Priority:** Low
- **Evidence:** None of these fields has an `autocomplete` attribute ([`fields.csv`](../../../evidence/accessibility/2026-11-30/step2b/fields.csv), DOM read on 2026-11-30); the footer email field is also `type="text"` rather than `type="email"`.
- **Impact:** People with cognitive or motor disabilities, and anyone on a phone, rely on the browser to fill in their name, email, and address reliably. Without `autocomplete`, browsers must guess, and assistive tools that add icons or familiar labels to fields cannot identify them.
- **Recommendation:** Add the standard tokens to each field, for example `autocomplete="given-name"`, `"family-name"`, `"email"`, `"tel"`, `"street-address"`, `"address-level2"` (city), `"address-level1"` (state), and `"postal-code"`, and change the footer email field to `type="email"`.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 1.3.5 Identify Input Purpose (Level AA).

### Heading levels on several pages do not match the page structure

- **Finding ID:** A11Y-NITA-010
- **Page or component:** Related-content and call-to-action blocks, intro text, and contact blocks on 10 of the 24 sample pages.
- **Priority:** Low
- **Evidence:** Chrome's accessibility tree on 2026-11-30 ([`headings.csv`](../../../evidence/accessibility/2026-11-30/step2b/headings.csv)):
  - Secondary blocks are marked as a second or third H1 on 8 pages, for example “Recent Blog Posts” ([Accessible transit](https://nita.illinois.gov/riders/accessible-transit)), “Related Articles” ([Community Planning](https://nita.illinois.gov/communities/community-planning)), “Three ways to get involved today” ([2027 budget](https://nita.illinois.gov/transit-funding/2027-regional-transit-budget)), and “Newsletter” and “Disclaimer” ([About NITA](https://nita.illinois.gov/about-nita)). The SEO review recorded the same H1s as an observation.
  - Full sentences are marked as H3 headings on About NITA (“Stakeholders and news media can learn about recent work…”) and [Communities](https://nita.illinois.gov/communities) (“NITA has developed several toolkits and educational resources…”), and a 100-character list of topics is an H2 on [Contact](https://nita.illinois.gov/contact).
  - Empty H2s on Community Planning (after the project table) and [How to ride](https://nita.illinois.gov/riders/how-to-ride) (the trip planner's error placeholder, [`A11Y-NITA-034`](#the-trip-planners-error-message-is-not-announced-or-linked-to-the-fields)).
  - Contact jumps from H2 to H5 (“NITA Administrative Offices”).
- **Impact:** Screen reader users who list or jump between headings get a misleading outline: several top-level headings that are not the page topic, sentences in the heading list, and empty headings that are announced as “heading level 2” with nothing after them.
- **Recommendation:** Reserve H1 for the page title in the templates; make the related-posts, newsletter, and call-to-action block titles H2; use paragraph styles for intro sentences instead of heading levels; remove the empty headings (render the trip planner's error heading only when there is an error); and change the Contact H5 to H3.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 1.3.1 Info and Relationships (Level A) and 2.4.6 Headings and Labels (Level AA).

### Empty links receive keyboard focus on How to ride, Section 5310, and two other pages

- **Finding ID:** A11Y-NITA-003
- **Page or component:** [How to ride](https://nita.illinois.gov/riders/how-to-ride) (breadcrumb); [Section 5310](https://nita.illinois.gov/region/section-5310) (document cards); [Grant support letters](https://nita.illinois.gov/grant-support-letters) and the [2025 regional transit budget](https://nita.illinois.gov/transit-funding/2025-regional-transit-budget) (body text).
- **Priority:** Low
- **Evidence:** Axe-core `link-name` violations on 2026-11-30, confirmed on the live pages ([`context-check.txt`](../../../evidence/accessibility/2026-11-30/step2a/live-confirmation/context-check.txt)): How to ride has `<li><a href="#" class="text-xl text-nitalinkblue-500"></a></li>` at the end of the breadcrumb; Section 5310 has three `<a href="…pdf"><!-- Document Footer start --> </a>` elements, one per document card (Program Management Plan, HSTP, Subrecipient Guide); the other two pages contain `<a …><br></a>` links pasted into the text (to a congressional letter PDF and a Pace Zoom webinar). All are invisible (zero size) but in the tab order.
- **Impact:** Keyboard users reach a focus stop with nothing visible on screen, and screen reader users hear “link” with no name or only a file address. On Section 5310 the same documents also have visible links, so no content is lost, but the extra stops are confusing.
- **Recommendation:** Remove the empty `<a href="#">` from the breadcrumb template, remove or close the empty link that the document card template opens before its footer, and delete the two empty links from the page text in the CMS.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 2.4.4 Link Purpose (In Context) (Level A) and 4.1.2 Name, Role, Value (Level A).

### The trip planner's error message is not announced or linked to the fields

- **Finding ID:** A11Y-NITA-034
- **Page or component:** Trip planner on [How to ride](https://nita.illinois.gov/riders/how-to-ride).
- **Priority:** Low
- **Evidence:** Tested on 2026-11-30. Submitting the form empty, or with only the starting location, keeps the user on the page and shows “*Please add a Starting Location and Destination” below the Submit button ([screenshot](../../../evidence/accessibility/2026-11-30/step3b/tripplanner-empty-block.png), [`form-details.txt`](../../../evidence/accessibility/2026-11-30/step3b/form-details.txt), [`tripplanner-position.txt`](../../../evidence/accessibility/2026-11-30/step3b/tripplanner-position.txt)).
  - The message is an `<h2 id="error">`, hidden until submission. It is not in a live region and is not referenced by the fields (`aria-describedby`). Neither field gets `aria-invalid`.
  - Focus stays on Submit.
  - The text is readable (14.26:1).
  - The fields' visible labels are not connected to them ([`A11Y-NITA-001`](#trip-planner-map-selectors-and-year-filters-have-visible-labels-that-are-not-connected-to-the-fields)).
- **Impact:** Sighted users see the message, but screen reader users hear nothing after pressing Submit. They have to read on to find the message, and the fields do not say which one is missing. Marking the message as a heading also adds an error to the page's heading outline.
- **Recommendation:** Put the message in a live region (`role="alert"`) or move focus to it. Name the missing field (“Enter a destination”), and link the message to that field with `aria-describedby` and `aria-invalid="true"`. Use a paragraph instead of a heading. Fix the labels as recommended in [`A11Y-NITA-001`](#trip-planner-map-selectors-and-year-filters-have-visible-labels-that-are-not-connected-to-the-fields).
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 4.1.3 Status Messages (Level AA) and 3.3.1 Error Identification (Level A).

### The checked documents show a file name instead of a title

- **Finding ID:** A11Y-NITA-027
- **Page or component:** The 11 NITA PDFs checked by machine on 2026-11-30 and the FOIA request form (DOCX); the pattern probably applies to other documents on the website.
- **Priority:** Low
- **Evidence:** veraPDF (PDF/UA-1 profile, 2026-11-30) reports that none of the 11 PDFs sets `DisplayDocTitle`, so viewers show the file name, for example `Ride-Free-Brochure-Spanish_v1.pdf` or `6a_NITA_Act_Summary_and_Timeline.pdf`, rather than a title. Nine of the 11 have no `dc:title` in their metadata; the NITA Act summary's is empty, and the permit replacement application's is its file code, “RTA-FP-0056 Permit Replacement Application Pad 24_v4”. The FOIA form has no title in its document properties ([`documents-summary.csv`](../../../evidence/accessibility/2026-11-30/step2e/documents-summary.csv), [`docx-check.txt`](../../../evidence/accessibility/2026-11-30/step2e/docx-check.txt)).
- **Impact:** Screen reader users hear the file name when a document opens or when they switch between windows, which makes it harder to confirm they have the right document, especially when several are open.
- **Recommendation:** Set a descriptive title in each document's properties and turn on “Show document title” in the PDF export (for example, “Ride Free Application — NITA”). Add the title to the document publication checklist.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criterion 2.4.2 Page Titled (Level A); WCAG technique PDF18.

### The budget executive summaries have images without alternative text, and the Spanish version has no heading tags

- **Finding ID:** A11Y-NITA-026
- **Page or component:** [2027 budget executive summary in English](https://nita.illinois.gov/uploads/files/general/Transit-Funding/2027/NITA-Budget-Executive-Summary.pdf) and [in Spanish](https://nita.illinois.gov/uploads/files/general/Transit-Funding/2027/NITA-Budget-Executive-Summary-Spanish.pdf), on [2027 regional transit budget](https://nita.illinois.gov/transit-funding/2027-regional-transit-budget).
- **Priority:** Low
- **Evidence:** Checked on 2026-11-30 with `pdfinfo` and veraPDF (PDF/UA-1 profile) ([Step 2 part E](../../../evidence/accessibility/2026-11-30/step2e/README.md#results)).
  - Both 7-page summaries are tagged and declare their language (`en-US`, `es-ES`).
  - 11 of 15 images in the English summary and 12 of 15 in the Spanish one have no alternative text. They are icons next to each section, illustrations, the CTA, Metra, and Pace logos (the agency names also appear as text), and a QR code whose address also appears as text ([pages 4 to 7](../../../evidence/accessibility/2026-11-30/step2e/pages/budget-exec-summary-en-4-7.png)).
  - The English summary tags 4 headings, with one nesting error. The Spanish summary tags none, although it shows the same large headings (for example “¡Esto es lo que ofrece el presupuesto…”).
  - veraPDF reports 74 and 73 content items neither tagged nor marked as decorative.
- **Impact:** Screen reader users of the Spanish summary cannot move through it by heading, and in both versions the images are announced inconsistently or as unlabeled graphics. Most of the images repeat information that is already in the text, so little information is lost.
- **Recommendation:** Mark the icons, illustrations, and logos as artifacts, and give the QR code alternative text that names its address. Map the Spanish file's heading styles to heading tags, correct the heading order in the English file, and set a title in both.
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 1.1.1 Non-text Content (Level A) and 1.3.1 Info and Relationships (Level A); WCAG techniques PDF4 (decorative images as artifacts) and PDF9 (heading tags).

### The FOIA request form has no headings, an unnamed text box for the request, and unlabeled checkboxes

- **Finding ID:** A11Y-NITA-028
- **Page or component:** [FOIA request form](https://nita.illinois.gov/uploads/files/general/About-RTA/FOIA-Request-Form-9-30-2015-1.docx) (DOCX) on [FOIA](https://nita.illinois.gov/about-nita/transparency/foia).
- **Priority:** Low
- **Evidence:** The form's XML was read with a script on 2026-11-30; the live file is identical to the copy saved by the AEO review ([`docx-check.txt`](../../../evidence/accessibility/2026-11-30/step2e/docx-check.txt)).
  - All 35 paragraphs use the Normal style, including the title “Freedom of Information Request”; there are no headings. 15 paragraphs are empty and only add spacing.
  - The space for describing the requested records, after “I, the undersigned, am requesting the following documents under the Act:”, is an empty floating text box (“Text Box 4”) with no alternative text.
  - The commercial and non-commercial purpose choices are legacy checkbox fields. Both are named `Check2`, and neither has help text.
  - The requester details are in a six-row table of labels and blank cells, which works as a form layout.
  - The language is set (`en-US`).
- **Impact:** Screen reader users may not find the floating text box where the request is typed, because floating objects sit outside the reading order. The checkboxes are announced without a reliable label. The form states that a letter or email with the request is also accepted, which gives users an alternative.
- **Recommendation:** Replace the floating text box with an in-line table cell or a content control that has a title. Replace the legacy checkboxes with checkbox content controls titled with their option text. Apply the Title and heading styles, and remove the empty spacing paragraphs. Offer an accessible PDF or a web form as well, and update the agency name and contacts ([`AEO-NITA-007`](../03-aeo/nita-illinois-gov.md#the-foia-page-misnames-nita-and-sends-requests-to-former-rta-contact-details)).
- **Implementation complexity:** Low
- **Related standard:** WCAG 2.1 success criteria 1.3.1 Info and Relationships (Level A) and 4.1.2 Name, Role, Value (Level A).

### The language switcher's ARIA does not match how it works

- **Finding ID:** A11Y-NITA-032
- **Page or component:** Weglot language switcher, fixed at the bottom right of every page.
- **Priority:** Low
- **Evidence:** Operated with the keyboard on the homepage on 2026-11-30 ([`weglot.txt`](../../../evidence/accessibility/2026-11-30/step3a/weglot.txt), [`weglot-ids.txt`](../../../evidence/accessibility/2026-11-30/step3a/weglot-ids.txt)).
  - The switcher works with Tab and Enter. It is the last focus stop on the homepage (51st). Enter opens the list, Tab moves through the languages, and Enter on Español translates the page and sets `<html lang="es">`.
  - It is marked up as a `combobox` containing a second `combobox`. Both point with `aria-controls` to ids that do not exist on the page (`language-list`, `weglot-listbox`), open or closed. Axe-core flagged this attribute for review on every page.
  - Arrow keys, which a combobox announces as the way to choose an option, do nothing.
  - Escape closes the list but leaves focus on the page body.
- **Impact:** Screen reader users are told to use a combobox and arrow keys, but have to use Tab instead. After Escape, they lose their place at the end of the page. Users who need a translated page can still reach and use the switcher.
- **Recommendation:** Check whether the current Weglot version or switcher settings fix the roles, references, and keyboard behavior, and report the problem to Weglot if not. Otherwise, use a custom switcher built as a disclosure button with a list of links, each with its `lang`, through Weglot's JavaScript API.
- **Implementation complexity:** Low. This depends on the third party: the switcher is Weglot's code.
- **Related standard:** WCAG 2.1 success criteria 4.1.2 Name, Role, Value (Level A) and 2.4.3 Focus Order (Level A).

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

## Recommendation types and confirmations

Each recommendation is classified by the kind of work it needs:
- **Template or component:** a change to a shared template, component, style, or CMS setting, usually made by the web developer (DHD).
- **Content:** a change editors make in the CMS, such as text, alternative text, tables, captions, or embed fields.
- **Document:** a corrected PDF or DOCX, exported again from its source file or repaired.
- **NITA decision:** NITA must decide or confirm something before or during the fix, such as a policy, a channel, or a design choice.

A recommendation can have more than one type. The third column names the platform or third-party code the fix depends on. The last column lists what NITA, DHD, or another owner should decide or confirm before acting.

| Finding | Type | Platform or third-party dependency | Decide or confirm before acting |
| --- | --- | --- | --- |
| [`A11Y-NITA-019`](#tabbed-sections-cannot-be-operated-with-a-keyboard-so-their-hidden-content-is-unreachable) | Template or component; NITA decision | None | NITA and DHD: rebuild the tabs as an accessible tab pattern, or show the sections openly or as accordions. |
| [`A11Y-NITA-024`](#the-proposed-2027-budget-book-is-a-300-page-pdf-without-usable-tags-language-or-bookmarks) | Document; content | None | Finance team: whether the book's source files can be exported again with tags. NITA communications: the note on the budget page about requesting an accessible format. |
| [`A11Y-NITA-001`](#trip-planner-map-selectors-and-year-filters-have-visible-labels-that-are-not-connected-to-the-fields) | Template or component | None | None. |
| [`A11Y-NITA-013`](#text-on-all-blog-tag-archives-is-white-on-a-white-background) | Template or component | None | None. |
| [`A11Y-NITA-023`](#the-spanish-rider-brochures-are-untagged-and-declare-arabic-as-their-language) | Document | None | Fare programs team and NITA communications: the reissue with the NITA name ([`AEO-NITA-002`](../03-aeo/nita-illinois-gov.md#rider-application-forms-and-brochures-still-carry-the-rta-name-and-mailing-address)). |
| [`A11Y-NITA-031`](#the-video-lightbox-is-not-a-keyboard-accessible-dialog) | Template or component | fslightbox (lightbox library); YouTube player | DHD: whether fslightbox can be configured as an accessible dialog or must be replaced. |
| [`A11Y-NITA-035`](#images-use-file-names-photo-codes-or-the-wrong-brand-as-their-text-alternative-and-none-is-marked-decorative) | Template or component; content | Craft CMS (asset title and alternative-text fields) | Content owners: a description for each meaningful image, or the decision that it is decorative. |
| [`A11Y-NITA-030`](#the-mobile-menus-back-control-cannot-be-used-with-a-keyboard-and-focus-moves-under-the-open-menu) | Template or component | None | None. |
| [`A11Y-NITA-029`](#an-open-main-menu-panel-stays-open-over-the-page-and-hides-the-focused-element) | Template or component | None | None. |
| [`A11Y-NITA-033`](#the-contact-and-budget-comment-forms-do-not-identify-required-fields-or-check-entries-before-sending) | Template or component | Freeform (Craft CMS forms plugin); reCAPTCHA | NITA: which fields are required on each form. DHD: checks before sending must keep the reCAPTCHA step working, and one test submission on a test environment should confirm the server's messages. |
| [`A11Y-NITA-007`](#the-newsletter-checkbox-in-the-contact-forms-is-announced-only-as-checkbox) | Template or component | Freeform | None. |
| [`A11Y-NITA-025`](#rider-application-pdfs-have-flat-or-missing-tags-and-cannot-be-filled-in-on-screen) | Document; NITA decision | Online permit application (fares.rtachicago.org), linked but not audited | NITA: make the applications fillable, or point to the online application and confirm that it is accessible. Fare programs team: the reissue ([`AEO-NITA-002`](../03-aeo/nita-illinois-gov.md#rider-application-forms-and-brochures-still-carry-the-rta-name-and-mailing-address)). |
| [`A11Y-NITA-038`](#the-board-by-laws-and-the-english-title-vi-complaint-form-are-scanned-images-with-no-text) | Document; NITA decision | None | Title VI program staff: the current complaint form, its mailing address, another way to file, and whether to offer a web form. Board office or general counsel: which by-laws document applies. |
| [`A11Y-NITA-037`](#the-accommodation-request-instructions-point-to-the-form-to-the-right-which-is-not-there) | Content; NITA decision | None | NITA: which channel handles accommodation requests (the contact form, a dedicated form, or an email address). |
| [`A11Y-NITA-036`](#videos-have-only-auto-generated-captions) | Content; NITA decision | YouTube and Vimeo (caption tracks); a live-captioning provider for future meetings | NITA: who corrects captions, and whether to caption meetings live (CART or reviewed automatic captions). |
| [`A11Y-NITA-015`](#tables-and-layout-blocks-are-cut-off-or-push-the-page-sideways-at-320-px-and-200-zoom) | Template or component; content | None | None. |
| [`A11Y-NITA-008`](#fare-and-project-tables-mark-their-header-row-as-ordinary-cells) | Content; template or component if the table field cannot output header cells | Craft CMS (table field) | None. |
| [`A11Y-NITA-002`](#link-and-emphasis-text-falls-below-the-contrast-minimum-on-light-blue-and-dark-blue-sections) | Template or component; content | None | NITA communications: the slightly darker link color, shared with My Transit Benefit ([`A11Y-MTB-003`](mytransitbenefit-com.md#the-current-page-link-in-the-header-falls-just-below-the-contrast-minimum)). |
| [`A11Y-NITA-020`](#homepage-carousel-slides-2-to-4-cannot-be-reached-with-a-keyboard) | Template or component; NITA decision | None | NITA communications: keep the carousel with accessible controls, or replace it with a static list; the active indicator's color. |
| [`A11Y-NITA-009`](#meeting-materials-marks-dates-meeting-types-and-link-labels-all-as-level-2-headings) | Template or component | None | None. |
| [`A11Y-NITA-021`](#choosing-an-option-in-several-drop-down-menus-opens-a-page-immediately-without-a-go-button-or-warning) | Template or component; NITA decision | None | None for a Go button. NITA: whether the Quick Links and map menus become lists of links. |
| [`A11Y-NITA-014`](#text-typed-into-the-newsletter-sign-up-is-white-on-a-white-field) | Template or component | Mailchimp (embedded sign-up form; its styles are on the NITA page) | None. |
| [`A11Y-NITA-017`](#the-intro-banner-hides-more-text-when-users-increase-text-spacing) | Template or component | None | None (same fix as [`UX-NITA-018`](../05-ux/nita-illinois-gov.md#intro-banner-component-silently-hides-page-text-when-it-is-longer-than-the-adjacent-photo-is-tall)). |
| [`A11Y-NITA-018`](#ride-safe-app-hero-text-is-hard-to-read-over-the-lighter-part-of-its-gradient) | Template or component; NITA decision | None | NITA communications: the change to the hero design. |
| [`A11Y-NITA-022`](#the-search-button-and-the-back-to-top-button-show-no-focus-indicator-and-have-unclear-names) | Template or component | None | None. |
| [`A11Y-NITA-011`](#the-main-landmark-sits-inside-the-header-and-wraps-only-the-introduction-and-there-is-no-skip-link) | Template or component | None | None. |
| [`A11Y-NITA-016`](#the-footers-social-media-icons-make-every-page-scroll-sideways-on-narrow-screens) | Template or component | None | None (with [`UX-NITA-017`](../05-ux/nita-illinois-gov.md#footers-three-column-layout-overflows-the-viewport-at-tablet-widths-768-950px-causing-page-wide-horizontal-scroll)). |
| [`A11Y-NITA-004`](#breadcrumb-lists-contain-the-current-page-name-as-loose-text) | Template or component | None | None. |
| [`A11Y-NITA-012`](#personal-information-fields-do-not-identify-their-purpose-for-autofill) | Template or component | Freeform; Mailchimp | None. |
| [`A11Y-NITA-010`](#heading-levels-on-several-pages-do-not-match-the-page-structure) | Template or component; content | None | None. |
| [`A11Y-NITA-003`](#empty-links-receive-keyboard-focus-on-how-to-ride-section-5310-and-two-other-pages) | Template or component; content | None | None. |
| [`A11Y-NITA-034`](#the-trip-planners-error-message-is-not-announced-or-linked-to-the-fields) | Template or component | None | None. |
| [`A11Y-NITA-027`](#the-checked-documents-show-a-file-name-instead-of-a-title) | Document; NITA decision | None | NITA communications: add the title and the other document checks to the publication checklist. |
| [`A11Y-NITA-026`](#the-budget-executive-summaries-have-images-without-alternative-text-and-the-spanish-version-has-no-heading-tags) | Document | None | None. |
| [`A11Y-NITA-028`](#the-foia-request-form-has-no-headings-an-unnamed-text-box-for-the-request-and-unlabeled-checkboxes) | Document; NITA decision | None | FOIA officer: the contact details ([`AEO-NITA-007`](../03-aeo/nita-illinois-gov.md#the-foia-page-misnames-nita-and-sends-requests-to-former-rta-contact-details)), and whether to offer a web form as well. |
| [`A11Y-NITA-032`](#the-language-switchers-aria-does-not-match-how-it-works) | Template or component | Weglot (language switcher) | DHD: whether a Weglot setting or version fixes it; if not, report it to Weglot or build a custom switcher with Weglot's API. |
| [`A11Y-NITA-005`](#the-newsletter-button-reads-subscribe-but-is-named-submit) | Template or component | Mailchimp | None. |
| [`A11Y-NITA-006`](#embedded-vimeo-videos-have-no-title) | Template or component; content | Vimeo (the `title` is set in the embed code on the NITA page) | None. |

### Platform and third-party dependencies

The fixes depend on code that DHD configures rather than writes in these cases:
- **Craft CMS:** the asset fields that fill alternative text from the file name ([`A11Y-NITA-035`](#images-use-file-names-photo-codes-or-the-wrong-brand-as-their-text-alternative-and-none-is-marked-decorative)), and the table field ([`A11Y-NITA-008`](#fare-and-project-tables-mark-their-header-row-as-ordinary-cells)).
- **Freeform (Craft CMS forms plugin):** the footer, Contact, and budget comment forms ([`A11Y-NITA-033`](#the-contact-and-budget-comment-forms-do-not-identify-required-fields-or-check-entries-before-sending), [`007`](#the-newsletter-checkbox-in-the-contact-forms-is-announced-only-as-checkbox), [`012`](#personal-information-fields-do-not-identify-their-purpose-for-autofill)).
- **reCAPTCHA:**
  - No finding. Its key listeners were checked under 2.1.4, and none of the 13 keys tested changed anything ([Step 4 part A](../../../evidence/accessibility/2026-12-01/step4a/README.md)).
  - In the form tests, the Freeform forms did not try to send until reCAPTCHA issued its token ([Step 3 part B](../../../evidence/accessibility/2026-11-30/step3b/README.md)). New checks before sending must keep that step working.
- **Mailchimp:** the newsletter sign-up embedded on blog and news pages ([`A11Y-NITA-014`](#text-typed-into-the-newsletter-sign-up-is-white-on-a-white-field), [`005`](#the-newsletter-button-reads-subscribe-but-is-named-submit), [`012`](#personal-information-fields-do-not-identify-their-purpose-for-autofill)).
- **Weglot:** the language switcher ([`A11Y-NITA-032`](#the-language-switchers-aria-does-not-match-how-it-works)). The page language after a change is set correctly.
- **fslightbox:** the video lightbox ([`A11Y-NITA-031`](#the-video-lightbox-is-not-a-keyboard-accessible-dialog)).
- **YouTube and Vimeo:** the players, their titles, and caption tracks ([`A11Y-NITA-031`](#the-video-lightbox-is-not-a-keyboard-accessible-dialog), [`006`](#embedded-vimeo-videos-have-no-title), [`036`](#videos-have-only-auto-generated-captions)). The players' own controls were not examined.
- **Google Programmable Search:** no finding. The results page shows a result count and a named search field.

Linked services that NITA does not host were not audited: Google Maps, which receives the trip planner's request; the online permit application (fares.rtachicago.org), named in [`A11Y-NITA-025`](#rider-application-pdfs-have-flat-or-missing-tags-and-cannot-be-filled-in-on-screen); and Ventra. Where a recommendation points riders to one of them, NITA should confirm with the provider that it is accessible.

## Positive observations

- The global navigation has the same 95 links in the same order on all 24 sample pages, and the footer is the same wherever the footer form appears ([`nav-consistency.txt`](../../../evidence/accessibility/2026-11-30/step2b/nav-consistency.txt)).
- Every page declares `lang="en"`, and after a language change with the Weglot switcher the page's `lang` changes to the chosen language (checked for Spanish, Polish, and Arabic); each language option in the switcher is marked with its own `lang` ([`weglot-lang.txt`](../../../evidence/accessibility/2026-11-30/step2b/weglot-lang.txt)).
- The CTA and Pace fares, passes, children's fares, and student fares tables use header cells that are exposed as column headers ([`accordion-tables.txt`](../../../evidence/accessibility/2026-11-30/step2b/accordion-tables.txt)).
- The 2027 budget comment form and the newsletter sign-up label every field with a connected `<label>`, and the YouTube embeds have descriptive titles.
- Form field boundaries reach at least 3:1 against their background (footer fields 15.24:1, trip planner 14.26:1), pages show no orientation lock, and the homepage carousel heading has strong contrast over its slide (14.26:1) ([Step 2 part C](../../../evidence/accessibility/2026-11-30/step2c/README.md)).
- Apart from the capital program tables, the sample pages keep all their content at 200% zoom.
- There are no keyboard traps: focus moves through and out of the Vimeo embeds and the trip planner's date and time fields. Hidden mega-menu and mobile-menu links are kept out of the tab order, and links and menu buttons show the browser's focus ring ([Step 2 part D](../../../evidence/accessibility/2026-11-30/step2d/README.md)).
- The menu buttons on desktop and the mobile menu's open button expose their state with `aria-expanded`; desktop menus open only on click or Enter, not on hover. The accordions are native `<details>` elements that open with Enter and Space, the language switcher can be used with Tab and Enter, and the blog listing's pagination uses plain “Previous Page” and “Next Page” links ([Step 3 part A](../../../evidence/accessibility/2026-11-30/step3a/README.md)).
- Where a field is `type="email"` or `required` (the budget comment form's email field and the Mailchimp newsletter), the browser rejects an empty or invalid value with its own message and moves focus to the field. The trip planner shows a readable text message (14.26:1) when a location is missing, and the search results page (Google Programmable Search) shows a result count and a named search field ([Step 3 part B](../../../evidence/accessibility/2026-11-30/step3b/README.md)).
- 75 of the 174 unique images on the sample pages have written descriptions, most of them good (for example “Person in wheelchair boarding CTA L train.”), and the agency logos linking to CTA, Metra, and Pace are named correctly. Every video offers captions, even if automatic. Generic link texts (“Learn more”, “here”) are preceded by a heading or sentence that gives their purpose, and position words such as “the table below” also name what they point to ([Step 3 part C](../../../evidence/accessibility/2026-11-30/step3c/README.md)).
- Nothing moves, plays, or flashes on its own: no autoplaying media, no running animations, and no carousel rotation. There are no time limits or automatic redirects, no single-key shortcuts, and no actions that need gestures, device motion, or a press without release. Content can be reached by the menus, search, the footer, and breadcrumbs, and reordering with CSS never changes the order of text ([Step 4 part A](../../../evidence/accessibility/2026-12-01/step4a/README.md)).
- Every key document checked on 2026-11-30 is real text rather than a scanned image (except three cover and divider pages of the budget book), and all fonts are embedded. The NITA Act summary and timeline has 39 heading tags, list tags, a table, 33 bookmarks, and a declared language. The English rider brochures and applications are tagged and declare English ([Step 2 part E](../../../evidence/accessibility/2026-11-30/step2e/README.md)).

## Limitations

- The review covers a representative sample of pages, components, journeys, and documents, not every page or interaction on the website.
- Automated rules check only part of each WCAG criterion; no criterion is considered met on a clean automated result alone.
- Forms are tested only with empty or invalid values; no form is submitted with valid data, so server-side errors and confirmation messages are not verified.
- Mobile results come from Chromium device emulation, except the steps tested with VoiceOver on an iPhone. The VoiceOver session on 2026-12-02 (macOS Safari and an iPhone) covered a selection of steps, chosen because their results could change a finding's conclusion or priority; the other names, roles, and states were read from Chrome's accessibility tree. One screen reader on one date does not represent every user; others, such as JAWS, NVDA, and TalkBack, were not tested. The viewing of the rider videos with sound, planned for the same session, was not done.
- Documents are checked by machine (`pdfinfo` and veraPDF for the PDFs, a script for the FOIA DOCX form), and two of them were also opened with VoiceOver (the Spanish Ride Free brochure and the Title VI complaint form); reading order, alternative-text quality, and whether tags match the content are not judged. About 836 other linked PDFs and 16 DOCX files were not checked.
- No testing with people with disabilities, and no access to the CMS, so authoring controls such as required alternative-text fields cannot be verified.
- Which ADA Title II compliance date applies to NITA, and whether a rule exception applies to any content, are legal determinations outside this audit.
