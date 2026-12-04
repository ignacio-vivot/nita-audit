# Executive Summary

This audit assessed [nita.illinois.gov](https://nita.illinois.gov/) and [mytransitbenefit.com](https://www.mytransitbenefit.com/) in five areas: digital accessibility and ADA Title II, search engine optimization (SEO), answer engine optimization (AEO), generative engine optimization (GEO), and user experience (UX). The review ran from 2026-11-19 to 2026-12-03. It combined a crawl of both websites, automated and scripted checks, a manual review of representative pages, templates, user journeys, and key documents, a screen reader session with VoiceOver, and checks of how Google and AI platforms answer questions about NITA and the transit benefit program. Evidence collection and analysis were AI-assisted; the audit team reviewed each result and the final report.

## Overall Assessment

Both websites have a sound technical base. nita.illinois.gov can be crawled and indexed, its navigation is consistent across pages, and AI platforms state most facts about NITA correctly: 105 of the 115 answers checked were correct. My Transit Benefit redirects correctly to HTTPS, its four pages are indexable, and its savings calculators update as values are entered.

The audit found 144 issues: 111 on nita.illinois.gov and 33 on mytransitbenefit.com. Three risks stand out:
- **Accessibility barriers on the pages and documents that riders with disabilities use most.** The ADA Title II compliance date that may apply to NITA is less than five months after this review.
- **Visible traces of the transition from the RTA.** Rider forms, contact details, documents, and partner pages still present the RTA, and AI platforms repeat them.
- **Layout problems at tablet and mobile widths and in the translated versions** of nita.illinois.gov.

Most fixes are changes to shared templates and components, so one change usually corrects many pages.

## Key Findings

### 1. Essential rider information is not accessible to everyone (nita.illinois.gov)

- **Tabbed sections (Critical, `A11Y-NITA-019`):** on 9 core pages, keyboard users cannot open any tab after the first. They cannot reach how to apply for the Access Program, how to renew or replace a Ride Free permit, or how to file a Title VI complaint. Screen reader users can open the tabs, but are not told that the labels are controls.
- **Documents used to apply for programs or take part in public processes:**
  - the 300-page proposed 2027 budget book has no usable tags, language, or bookmarks during its public comment period (`A11Y-NITA-024`, High);
  - the Spanish Reduced Fare and Ride Free brochures are untagged and declare Arabic as their language (`A11Y-NITA-023`, High);
  - the English Title VI complaint form is a scanned image with no text (`A11Y-NITA-038`);
  - the rider applications cannot be filled in on screen (`A11Y-NITA-025`).
- **Other High-priority barriers:**
  - the video on accessibility features cannot be started or closed with a screen reader (`A11Y-NITA-031`);
  - the trip planner's fields have no accessible names (`A11Y-NITA-001`);
  - the 78 blog tag archives show their text in white on white (`A11Y-NITA-013`).

### 2. The transition from the RTA is still visible (both websites)

- **Rider forms and contact details:**
  - rider application forms and brochures still carry the RTA name and mailing address (`AEO-NITA-002`);
  - the FOIA page misnames NITA and sends requests to former RTA contact details (`AEO-NITA-007`);
  - some redirects from former RTA addresses end in a general section page or a “not found” page (`SEO-NITA-024`, `SEO-NITA-006`).
- **AI answers:** 26 of the 115 answers about NITA present the RTA as the current agency, and 32 send riders to RTA-named portals or offices.
  - Most of these answers cite NITA's own documents that name only the RTA, including an expired Access pilot offered as current guidance (`GEO-NITA-007`).
  - Others cite city, ward, and other third-party pages that still describe the RTA programs (`GEO-NITA-009`).
- **My Transit Benefit:**
  - its structured data describes NITA as a business, with a former RTA email address (`SEO-MTB-004`);
  - its logos are named “RTA” (`A11Y-MTB-014`);
  - its prepaid card mixes the RTA and NITA names (`UX-MTB-004`).

### 3. Layouts break at common widths and in translated versions (nita.illinois.gov)

The UX review found eleven High-priority issues on nita.illinois.gov, most of them in shared components:
- **Translated versions:** the homepage carousel overlaps itself once translated (`UX-NITA-001`), and Arabic and Urdu are not mirrored right to left (`UX-NITA-006`).
- **Shared layout components:**
  - the logo shrinks to a very small size between about 1024 and 1250 px (`UX-NITA-011`);
  - the footer overflows at tablet widths (`UX-NITA-017`);
  - the intro banner hides page text (`UX-NITA-018`);
  - the fare and project tables are cut off on phones (`UX-NITA-019`, `UX-NITA-021`).
- **Controls that do not look or act as expected:**
  - mega-menu links look like plain text (`UX-NITA-022`);
  - the Ride Safe App's “Text” button places a phone call (`UX-NITA-029`).

Several of these components are also accessibility issues at 320 px and 200% zoom (`A11Y-NITA-015`), so one fix serves both.

### 4. Search and answer visibility can improve with focused changes (nita.illinois.gov)

NITA already appears in the first Google results for 13 of the 14 priority searches checked, and is a listed source in 12 AI Overviews.

The gaps are specific:
- **HTTPS redirect:** every page also loads over unencrypted HTTP, with no redirect to HTTPS, the only High-priority SEO issue (`SEO-NITA-003`).
- **Page titles:** the homepage and core page titles use “Home” or slogans instead of the topics people search for (`SEO-NITA-010`, `SEO-NITA-011`).
- **Translations:** the translations into seven languages are not visible to search engines (`SEO-NITA-021`).
- **Hidden answers:** fare and ADA Paratransit answers sit in closed accordions and tables, and common questions about older riders, paratransit eligibility, and trip planning by phone have no answer passage (`AEO-NITA-001`, `AEO-NITA-004`).
- **Board meetings:** meeting details differ between pages (`AEO-NITA-003`). Google's AI Overview placed the next board meeting in Oak Park, based on an image label on Meeting Materials (`AEO-NITA-009`).

### 5. The My Transit Benefit calculator and program facts need correction (mytransitbenefit.com)

- **Calculator:**
  - the Employee Savings Calculator shows a lower tax rate and smaller savings for a higher income bracket (`UX-MTB-003`);
  - it accepts letters and negative amounts (`A11Y-MTB-013`);
  - its fields are not labeled for assistive technology, and its results are not announced (`A11Y-MTB-001`, `A11Y-MTB-010`).
- **Program facts:**
  - the monthly limit is stated differently from page to page (`AEO-MTB-001`);
  - the CTA and Ventra pages that AI answers cite give limits of $325 and $270 and a different program name (`GEO-MTB-002`).
- **Enrollment path:** new employers and employees can register only through buttons labeled “Login” (`UX-MTB-006`).
- **No translated version:** the website has no translated version (`UX-MTB-005`, High). Adding one depends on a decision by NITA.

### 6. Publishing processes recreate issues (both websites)

Several issues return with every new page or file unless the publishing process changes:
- the CMS fills image alternative text from file names (`A11Y-NITA-035`, `SEO-NITA-017`);
- videos have only automatic captions (`A11Y-NITA-036`);
- PDFs are exported without tags or titles, or as scans (`A11Y-NITA-027`, `GEO-NITA-005`);
- links are copied from Outlook emails (`SEO-NITA-026`);
- past dates remain as current information (`SEO-NITA-027`).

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

## Priority Overview

Priorities follow the definitions in the project proposal: **Critical** for issues that need immediate attention, particularly accessibility and compliance risks; **High** for significant issues that affect usability, performance, or discoverability; **Medium** for improvements that meaningfully enhance the experience; **Low** for minor and longer-term enhancements.

| Section | Website | Critical | High | Medium | Low | Total |
| --- | --- | --- | --- | --- | --- | --- |
| Accessibility and ADA | nita.illinois.gov | 1 | 5 | 18 | 14 | 38 |
| Accessibility and ADA | mytransitbenefit.com | 0 | 0 | 5 | 9 | 14 |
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

The [roadmap](06-recommendations-and-roadmap.md) groups the 145 recommendations by timing: 63 Immediate, 71 Short-term, and 11 Long-term (`UX-NITA-004` has a short-term and a long-term part). Every Critical and High issue on nita.illinois.gov is Immediate. The only High issue on mytransitbenefit.com, the missing translated version, is Long-term, because it depends on a decision by NITA about scope.

Where two sections recommend the same change, the roadmap lists them together, so one change closes both. Examples include the tabbed sections (`A11Y-NITA-019` with `UX-NITA-010`) and the rider documents reissue (`AEO-NITA-002`, `A11Y-NITA-025`, `GEO-NITA-007`).

## Recommended Next Steps

1. **Before the board meeting of 2026-12-10:** correct the meeting day, times, and public-comment link, and the “Oak Park Meeting” image label on Meeting Materials (`AEO-NITA-003`, `AEO-NITA-009`).
2. **Rebuild the tabbed-section component** as accessible tabs or always-visible sections (`A11Y-NITA-019`, with `UX-NITA-010`). It is one shared component that corrects nine core pages.
3. **Ask NITA's counsel which ADA Title II compliance date applies.** Then plan the document work in one reissue:
   - the rider brochures and applications with the NITA name, tags, and the correct language (`A11Y-NITA-023`, `A11Y-NITA-025`, `AEO-NITA-002`, `GEO-NITA-007`);
   - a tagged budget book, and until then a note on the budget page on how to request an accessible format (`A11Y-NITA-024`);
   - a text version of the Title VI complaint form, with another way to file until then (`A11Y-NITA-038`).
4. **Make the quick technical and editorial corrections:**
   - the server-level HTTPS redirect (`SEO-NITA-003`);
   - the broken links, Outlook links, and outdated information on current pages (`SEO-NITA-008`, `SEO-NITA-026`, `SEO-NITA-027`);
   - the FOIA contact details (`AEO-NITA-007`).
5. **Fix the shared templates in one development cycle:**
   - the layout and translation issues listed as Immediate in the roadmap, such as the carousel, footer, tables, intro banner, logo, and right-to-left languages;
   - the accessibility template fixes that go with them, such as form labels, menus, the video lightbox, and contrast.
6. **Correct My Transit Benefit's calculator and program facts:**
   - the calculator's tax rates, labels, announcements, and input checks (`UX-MTB-003`, `A11Y-MTB-001`, `A11Y-MTB-010`, `A11Y-MTB-013`);
   - one statement of the 2026 limits on every page (`AEO-MTB-001`);
   - a request to CTA and Ventra to correct their pages (`GEO-MTB-002`).
7. **Add checks to the publishing process:**
   - an alternative-text field with a decorative option;
   - reviewed captions;
   - tagged PDFs with titles, and no scanned documents;
   - no links copied from email;
   - review dates for time-sensitive content.
8. **Take the decisions the roadmap depends on:**
   - the channel for accommodation requests;
   - live captions for meetings;
   - which translations should be discoverable by search engines;
   - whether My Transit Benefit should offer translations;
   - which audience the homepage should put first.

## Scope and Limitations

- **Sample:** the audit reviewed a representative sample of pages, templates, journeys, and documents, using public access only. It did not submit forms with valid data, sign in to any portal, or test with people with disabilities.
- **Screen reader testing:** one screen reader (VoiceOver) was tested, on a selection of steps. Whether the rider videos show information only visually was not assessed.
- **Search and AI results:** these are observations on the dates checked. The audit does not predict rankings, clicks, or AI citations, and none of the recommendations guarantees a particular result.
- **Details:** each section report states its own scope, methods, coverage, and limitations.
