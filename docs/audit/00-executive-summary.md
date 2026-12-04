# Executive summary

This audit assessed [nita.illinois.gov](https://nita.illinois.gov/) and [mytransitbenefit.com](https://www.mytransitbenefit.com/) in five areas: digital accessibility and ADA Title II, Search Engine Optimization (SEO), Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), and User Experience (UX). The audit ran from 2026-11-02 to 2026-12-03. It began with scoping and planning; the evidence behind the findings was collected from 2026-11-19 onward, through a crawl of both websites, automated and scripted checks, a manual review of representative pages, templates, user journeys, and key documents, a screen reader session with VoiceOver, and checks of how Google and AI platforms answer questions about NITA and the transit benefit program. Evidence collection and analysis were AI-assisted; the audit team reviewed each result and the final report.

## Overall assessment

Both websites have a sound technical base. nita.illinois.gov can be crawled and indexed, its navigation is consistent across pages, and AI platforms state most facts about NITA correctly: in 105 of the 115 answers checked, the facts asked about match NITA's official information. My Transit Benefit redirects correctly to HTTPS, its four pages are indexable, and its savings calculators update as values are entered.

The audit found 144 issues: 111 on nita.illinois.gov and 33 on mytransitbenefit.com. Three risks stand out:
- **Accessibility barriers on the pages and documents that riders with disabilities use most.** The ADA Title II compliance date that may apply to NITA is less than five months after this review.
- **Visible traces of the transition from the RTA.** Rider forms, contact details, documents, and partner pages still present the RTA, and AI platforms repeat them.
- **Layout problems at tablet and mobile widths and in the translated versions** of nita.illinois.gov.

Most fixes are changes to shared templates and components, so one change usually corrects many pages.

## Key findings

### 1. Essential rider information is not accessible to everyone (nita.illinois.gov)

- **Tabbed sections (Critical, [`A11Y-NITA-019`](01-accessibility-ada/nita-illinois-gov.md#tabbed-sections-cannot-be-operated-with-a-keyboard-so-their-hidden-content-is-unreachable)):** on 9 core pages, keyboard users cannot open any tab after the first. They cannot reach how to apply for the Access Program, how to renew or replace a Ride Free permit, or how to file a Title VI complaint. Screen reader users can open the tabs, but are not told that the labels are controls.
- **Documents used to apply for programs or take part in public processes:**
  - the 300-page proposed 2027 budget book has no usable tags, language, or bookmarks during its public comment period ([`A11Y-NITA-024`](01-accessibility-ada/nita-illinois-gov.md#the-proposed-2027-budget-book-is-a-300-page-pdf-without-usable-tags-language-or-bookmarks), High);
  - the Spanish Reduced Fare and Ride Free brochures are untagged and declare Arabic as their language ([`A11Y-NITA-023`](01-accessibility-ada/nita-illinois-gov.md#the-spanish-rider-brochures-are-untagged-and-declare-arabic-as-their-language), High);
  - the English Title VI complaint form is a scanned image with no text ([`A11Y-NITA-038`](01-accessibility-ada/nita-illinois-gov.md#the-board-by-laws-and-the-english-title-vi-complaint-form-are-scanned-images-with-no-text));
  - the rider applications cannot be filled in on screen ([`A11Y-NITA-025`](01-accessibility-ada/nita-illinois-gov.md#rider-application-pdfs-have-flat-or-missing-tags-and-cannot-be-filled-in-on-screen)).
- **Other High-priority barriers:**
  - the video on accessibility features cannot be started or closed with a screen reader ([`A11Y-NITA-031`](01-accessibility-ada/nita-illinois-gov.md#the-video-lightbox-is-not-a-keyboard-accessible-dialog));
  - the trip planner's fields have no accessible names ([`A11Y-NITA-001`](01-accessibility-ada/nita-illinois-gov.md#trip-planner-map-selectors-and-year-filters-have-visible-labels-that-are-not-connected-to-the-fields));
  - the 78 blog tag archives show their text in white on white ([`A11Y-NITA-013`](01-accessibility-ada/nita-illinois-gov.md#text-on-all-blog-tag-archives-is-white-on-a-white-background)).

### 2. The transition from the RTA is still visible (both websites)

- **Rider forms and contact details:**
  - rider application forms and brochures still carry the RTA name and mailing address ([`AEO-NITA-002`](03-aeo/nita-illinois-gov.md#rider-application-forms-and-brochures-still-carry-the-rta-name-and-mailing-address));
  - the FOIA page misnames NITA and sends requests to former RTA contact details ([`AEO-NITA-007`](03-aeo/nita-illinois-gov.md#the-foia-page-misnames-nita-and-sends-requests-to-former-rta-contact-details));
  - some redirects from former RTA addresses end in a general section page or a “not found” page ([`SEO-NITA-024`](02-seo/nita-illinois-gov.md#former-rta-urls-redirect-to-section-overview-pages-instead-of-the-matching-current-page), [`SEO-NITA-006`](02-seo/nita-illinois-gov.md#coalition-page-redirects-pass-through-six-hops-and-end-in-a-404)).
- **AI answers:** 26 of the 115 answers about NITA present the RTA as the current agency, 23 of them while giving the facts asked about correctly, and 32 send riders to RTA-named portals or offices.
  - Most of these answers cite NITA's own documents that name only the RTA, including an expired Access pilot offered as current guidance ([`GEO-NITA-007`](04-geo/nita-illinois-gov.md#the-travel-assistance-digital-library-offers-rta-only-rider-documents-including-an-expired-access-pilot-that-platforms-cite-for-current-guidance)).
  - Others cite city, ward, and other third-party pages that still describe the RTA programs ([`GEO-NITA-009`](04-geo/nita-illinois-gov.md#city-ward-and-other-third-party-pages-that-answers-cite-still-present-the-rta-rider-programs-as-current)).
- **My Transit Benefit:**
  - its structured data describes NITA as a business, with a former RTA email address ([`SEO-MTB-004`](02-seo/mytransitbenefit-com.md#structured-data-describes-nita-as-a-business-with-the-wrong-name-and-an-rta-email));
  - its logos are named “RTA” ([`A11Y-MTB-014`](01-accessibility-ada/mytransitbenefit-com.md#images-and-icons-use-file-names-as-their-text-alternative-and-the-logos-name-the-former-agency));
  - its prepaid card mixes the RTA and NITA names ([`UX-MTB-004`](05-ux/mytransitbenefit-com.md#prepaid-card-product-mixes-rta-and-nita-branding-including-within-the-same-sentence)).

### 3. Layouts break at common widths and in translated versions (nita.illinois.gov)

The UX review found eleven High-priority issues on nita.illinois.gov, most of them in shared components:
- **Translated versions:** the homepage carousel overlaps itself once translated ([`UX-NITA-001`](05-ux/nita-illinois-gov.md#hero-carousel-text-overlaps-itself-and-on-page-controls-in-translated-languages)), and Arabic and Urdu are not mirrored right to left ([`UX-NITA-006`](05-ux/nita-illinois-gov.md#right-to-left-languages-arabic-urdu-are-translated-but-the-layout-is-not-mirrored)).
- **Shared layout components:**
  - the logo shrinks to a very small size between about 1024 and 1250 px ([`UX-NITA-011`](05-ux/nita-illinois-gov.md#logo-renders-at-a-tiny-size-across-a-wide-range-of-intermediate-viewport-widths));
  - the footer overflows at tablet widths ([`UX-NITA-017`](05-ux/nita-illinois-gov.md#footers-three-column-layout-overflows-the-viewport-at-tablet-widths-768-to-950-px-causing-page-wide-horizontal-scroll));
  - the intro banner hides page text ([`UX-NITA-018`](05-ux/nita-illinois-gov.md#intro-banner-component-silently-hides-page-text-when-it-is-longer-than-the-adjacent-photo-is-tall));
  - the fare and project tables are cut off on phones ([`UX-NITA-019`](05-ux/nita-illinois-gov.md#fare-comparison-tables-overflow-the-viewport-at-mobile-width-hiding-columns-with-no-scroll-affordance), [`UX-NITA-021`](05-ux/nita-illinois-gov.md#projects-table-is-silently-clipped-at-mobile-width-with-no-scroll-or-indicator-that-content-is-missing)).
- **Controls that do not look or act as expected:**
  - mega-menu links look like plain text ([`UX-NITA-022`](05-ux/nita-illinois-gov.md#mega-menu-sub-pages-are-styled-as-plain-description-text-with-no-visible-link-affordance));
  - the Ride Safe App's “Text” button places a phone call ([`UX-NITA-029`](05-ux/nita-illinois-gov.md#ride-safe-apps-text-button-is-a-phone-call-link-not-a-text-message-link)).

Several of these components are also accessibility issues at 320 px and 200% zoom ([`A11Y-NITA-015`](01-accessibility-ada/nita-illinois-gov.md#tables-and-layout-blocks-are-cut-off-or-push-the-page-sideways-at-320-px-and-200-zoom)), so one fix serves both.

### 4. Search and answer visibility can improve with focused changes (nita.illinois.gov)

NITA already appears in the first Google results for 13 of the 14 priority searches checked, and is a listed source in 12 AI Overviews.

The gaps are specific:
- **HTTPS redirect:** every page also loads over unencrypted HTTP, with no redirect to HTTPS, the only High-priority SEO issue ([`SEO-NITA-003`](02-seo/nita-illinois-gov.md#http-pages-load-without-redirecting-to-https)).
- **Page titles:** the homepage and core page titles use “Home” or slogans instead of the topics people search for ([`SEO-NITA-010`](02-seo/nita-illinois-gov.md#homepage-title-says-only-home-and-its-h1s-come-from-rotating-announcements), [`SEO-NITA-011`](02-seo/nita-illinois-gov.md#core-page-titles-use-slogans-instead-of-the-page-topic)).
- **Translations:** the translations into seven languages are not visible to search engines ([`SEO-NITA-021`](02-seo/nita-illinois-gov.md#translations-into-seven-languages-are-visible-to-users-but-not-to-search-engines)).
- **Hidden answers:** fare and ADA Paratransit answers sit in closed accordions and tables, and common questions about older riders, paratransit eligibility, and trip planning by phone have no answer passage ([`AEO-NITA-001`](03-aeo/nita-illinois-gov.md#fare-and-ada-paratransit-answers-have-no-visible-answer-passage), [`AEO-NITA-004`](03-aeo/nita-illinois-gov.md#common-rider-questions-about-seniors-paratransit-and-trip-planning-have-no-answer-passage)).
- **Board meetings:** meeting details differ between pages ([`AEO-NITA-003`](03-aeo/nita-illinois-gov.md#board-meeting-day-time-and-comment-details-differ-between-pages)). Google's AI Overview placed the next board meeting in Oak Park, based on an image label on Meeting Materials ([`AEO-NITA-009`](03-aeo/nita-illinois-gov.md#googles-ai-overview-places-the-next-board-meeting-in-oak-park-taken-from-an-image-label-on-meeting-materials)).

### 5. The My Transit Benefit calculator and program facts need correction (mytransitbenefit.com)

- **Calculator:**
  - the Employee Savings Calculator shows a lower tax rate and smaller savings for a higher income bracket ([`UX-MTB-003`](05-ux/mytransitbenefit-com.md#employee-savings-calculator-shows-a-lower-tax-rate-and-smaller-savings-for-a-higher-income-bracket));
  - it accepts letters and negative amounts ([`A11Y-MTB-013`](01-accessibility-ada/mytransitbenefit-com.md#the-savings-calculator-accepts-letters-and-negative-amounts-and-shows-nan-or-negative-savings));
  - its fields are not labeled for assistive technology, and its results are not announced ([`A11Y-MTB-001`](01-accessibility-ada/mytransitbenefit-com.md#savings-calculator-fields-have-no-programmatic-labels), [`A11Y-MTB-010`](01-accessibility-ada/mytransitbenefit-com.md#the-savings-calculators-results-are-not-announced)).
- **Program facts:**
  - the monthly limit is stated differently from page to page ([`AEO-MTB-001`](03-aeo/mytransitbenefit-com.md#the-monthly-limit-and-the-savings-figures-are-stated-differently-across-pages));
  - the CTA and Ventra pages that AI answers cite give limits of $325 and $270 and a different program name ([`GEO-MTB-002`](04-geo/mytransitbenefit-com.md#partner-pages-that-program-answers-cite-give-outdated-limits-and-other-names-for-the-program)).
- **Enrollment path:** new employers and employees can register only through buttons labeled “Login” ([`UX-MTB-006`](05-ux/mytransitbenefit-com.md#new-employers-and-employees-can-reach-registration-only-through-buttons-labeled-login)).
- **No translated version:** the website has no translated version ([`UX-MTB-005`](05-ux/mytransitbenefit-com.md#website-has-no-language-switcher-at-all-unlike-nitaillinoisgov), High). Adding one depends on a decision by NITA.

### 6. Publishing processes recreate issues (both websites)

Several issues return with every new page or file unless the publishing process changes:
- the CMS fills image alternative text from file names ([`A11Y-NITA-035`](01-accessibility-ada/nita-illinois-gov.md#images-use-file-names-photo-codes-or-the-wrong-brand-as-their-text-alternative-and-none-is-marked-decorative), [`SEO-NITA-017`](02-seo/nita-illinois-gov.md#image-alternative-text-repeats-file-names-and-the-footer-logo-is-labeled-rta));
- videos have only automatic captions ([`A11Y-NITA-036`](01-accessibility-ada/nita-illinois-gov.md#videos-have-only-auto-generated-captions));
- PDFs are exported without tags or titles, or as scans ([`A11Y-NITA-027`](01-accessibility-ada/nita-illinois-gov.md#the-checked-documents-show-a-file-name-instead-of-a-title), [`GEO-NITA-005`](04-geo/nita-illinois-gov.md#pdf-titles-stored-in-the-files-are-missing-or-name-the-rta-including-nita-board-decks-titled-as-a-2022-rta-meeting));
- links are copied from Outlook emails ([`SEO-NITA-026`](02-seo/nita-illinois-gov.md#links-copied-from-outlook-emails-route-through-microsoft-safe-links-and-include-staff-email-addresses));
- past dates remain as current information ([`SEO-NITA-027`](02-seo/nita-illinois-gov.md#past-events-an-expired-alert-and-conflicting-phone-hours-appear-as-current-information)).

## ADA Title II

The Department of Justice's Title II rule sets WCAG 2.1 Level A and AA as the standard for the web content and mobile apps that state and local governments provide. Its compliance dates are:
- 2027-04-26 for public entities with a total population of 50,000 or more;
- 2028-04-26 for smaller entities and special district governments.

Which date applies to NITA, and whether an exception applies to any content, are questions for NITA's counsel.

On nita.illinois.gov, the barriers most likely to matter are:
- the tabbed sections;
- the documents used to apply for programs or take part in public processes. The rule's exception for documents posted before the compliance date does not cover documents currently used to apply for, gain access to, or participate in a program.
- the keyboard and form barriers in shared templates;
- the content processes that keep adding images without descriptions and videos with only automatic captions.

On mytransitbenefit.com, no barrier blocks a task. The calculator, the header menu, the employer set-up guide, and the contact form are the areas most likely to matter.

This audit identifies accessibility barriers and potential compliance risks; it is not a legal determination or certification.

## Strengths

- **Search basics (nita.illinois.gov):** every page has a title, description, and H1; none is marked `noindex`; content does not depend on JavaScript; and the same responsive HTML is served to all devices.
- **Accessibility basics:**
  - the global navigation is consistent and the page language is set correctly;
  - there are no keyboard traps, and the accordions work with a keyboard;
  - on My Transit Benefit, the contact form is labeled correctly and the pages reflow at 320 px.
- **Answer passages:** pages with a direct, visible answer, such as Ride Safe, the Access Program, and the People Over Parking Act, rank in the first results for their questions and are cited in Google's AI Overviews.
- **AI access:** nita.illinois.gov is open to AI crawlers, it is the source that AI platforms cite most for NITA, and its page structure is not what limits answer accuracy.
- **My Transit Benefit:** the technical base is sound for its size, and the navigation, forms, and footer are consistent across its four pages.

## Priority overview

Priorities follow the definitions in the project proposal: **Critical** for issues that need immediate attention, particularly accessibility and compliance risks; **High** for significant issues that affect usability, performance, or discoverability; **Medium** for improvements that meaningfully enhance the experience; **Low** for minor and longer-term enhancements. Each section rates priority from its own perspective, so the same component can carry different priorities in two sections: for example, the footer that makes pages scroll sideways on narrow screens is High in UX and Low in Accessibility & ADA.

| Section | Website | Critical | High | Medium | Low | Total |
| --- | --- | --- | --- | --- | --- | --- |
| Accessibility & ADA | nita.illinois.gov | 1 | 5 | 18 | 14 | 38 |
| Accessibility & ADA | mytransitbenefit.com | 0 | 0 | 5 | 9 | 14 |
| SEO | nita.illinois.gov | 0 | 1 | 9 | 17 | 27 |
| SEO | mytransitbenefit.com | 0 | 0 | 4 | 4 | 8 |
| AEO | nita.illinois.gov | 0 | 0 | 7 | 2 | 9 |
| AEO | mytransitbenefit.com | 0 | 0 | 2 | 1 | 3 |
| GEO | nita.illinois.gov | 0 | 0 | 4 | 4 | 8 |
| GEO | mytransitbenefit.com | 0 | 0 | 1 | 1 | 2 |
| UX | nita.illinois.gov | 0 | 11 | 14 | 4 | 29 |
| UX | mytransitbenefit.com | 0 | 1 | 3 | 2 | 6 |
| **Total** | **nita.illinois.gov** | **1** | **17** | **52** | **41** | **111** |
| **Total** | **mytransitbenefit.com** | **0** | **1** | **15** | **17** | **33** |

The [roadmap](06-recommendations-and-roadmap.md) places 65 findings in the Immediate period, 69 in the Short term, and 10 in the Long term. Every Critical and High finding on nita.illinois.gov is in the Immediate period. The only High finding on mytransitbenefit.com, the missing translated version, is in the Long term, because it depends on a decision by NITA about scope.

## Recommended next steps

The roadmap sets out the full sequence of work. Four steps depend on NITA and should come first:

1. **Correct the board meeting details before the meeting of 2026-12-10,** including the image label that led Google's AI Overview to place the meeting in Oak Park.
2. **Ask NITA's counsel which ADA Title II compliance date applies,** because it sets the deadline for the accessibility work.
3. **Approve the roadmap's Immediate period,** so that the web developer can start with the shared template and component changes, which correct many pages at once.
4. **Take the decisions and confirmations that the section reports list before acting,** such as the channel for accommodation requests and whether My Transit Benefit should offer translations.

## Scope and limitations

- **Sample:** the audit reviewed a representative sample of pages, templates, journeys, and documents, using public access only. It did not submit forms with valid data, sign in to any portal, or test with people with disabilities.
- **Screen reader testing:** one screen reader (VoiceOver) was tested, on a selection of steps. Whether the rider videos show information only visually was not assessed.
- **Search and AI results:** these are observations on the dates checked. The audit does not predict rankings, clicks, or AI citations, and none of the recommendations guarantees a particular result.
- **Details:** each section report states its own scope, methods, coverage, and limitations.
