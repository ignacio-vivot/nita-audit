# User Experience (UX) — nita.illinois.gov

## Assessment Scope

- **Website:** [nita.illinois.gov](https://nita.illinois.gov/)
- **Review date:** 2026-11-24 to 2026-11-30
- **Pages, templates, or journeys reviewed:** All 23 pages in the agreed NITA sample, reviewed with a full heuristic, mobile (375×812/360×740), and tablet (768px/iPad Pro 13) walkthrough: Homepage, Riders (`/riders`), How to ride (`/riders/how-to-ride`), Discounted Fare and Ride Free Programs (`/riders/free-and-reduced-fare-programs`), Access Program (`/riders/access`), Paying for your ride (`/riders/paying-for-your-ride`), Accessible transit (`/riders/accessible-transit`), Communities (`/communities`), Community Planning (`/communities/community-planning`), Access to Transit (`/communities/access-to-transit-program`), 2027 Regional Transit Budget (`/transit-funding/2027-regional-transit-budget`), How the system is working (`/region/how-system-working`), the On Track blog listing (`/blog`), a sample blog article, the CTA tag archive (`/blog/tags/cta`), About NITA overview (`/about-nita`), About NITA — Transparency and oversight (`/about-nita/transparency`), Ride Safe App (`/safety/app`), Maintaining and improving the system (`/transit-funding/improving-the-system`), Contact (`/contact`), Meeting Materials (`/about-nita/boards-and-committees/meeting-materials`), Board of Directors (`/about-nita/boards-and-committees/board-of-directors`), and Pension Committee and Board of Trustees (`/about-nita/boards-and-committees/pension-committee`).
- **Methods and tools:** Manual heuristic walkthrough (Nielsen's 10 usability heuristics) in a desktop browser, at the iPad Pro 13 viewport (1032×1376), and at 375×812 and 360×740 mobile viewports (Chrome DevTools device emulation); manual language-switcher testing across English, Spanish, Polish, Arabic, and Urdu, including an `document.documentElement.dir`/`lang` console check; manual hover-state check on primary navigation and buttons; footer contact form reviewed for field labeling only (not submitted — see Limitations); manual visual review of the global mega-menu dropdown panels for link affordance, followed by a full DOM link extraction of all 7 top-level panels (Region, Communities, Riders, Public Safety, Funding, News, About NITA) to quantify the affected panels precisely rather than by sample. Evidence collection and analysis were AI-assisted; the audit team reviewed each result and the final report.

## Summary

The review found 29 issues: 11 High, 14 Medium, and 4 Low; none is Critical. Header, typography, and button styling are consistent across the pages, and Riders already has a task-oriented tabbed section that can serve as a model for other entry points. The issues fall into three themes:

- **Translated versions:** the website offers seven languages through automatic translation, but the homepage carousel overlaps itself once translated, its first slide is not translated, a navigation term is mistranslated in Polish, Arabic and Urdu are not mirrored right to left, and the website changes language on its own based on the browser.
- **Layout at tablet and mobile widths:** shared components break at common widths. The footer and the fare and project tables overflow or clip, the intro banner hides text, the logo shrinks to a very small size between about 1024 and 1250 px, tabbed sections need repeated scrolling, the mobile menu does not cover the screen, and the Ride Safe App heading is cut off.
- **Finding tasks and acting on them:** the homepage body offers no visible path to key tasks, mega-menu links look like plain text, Riders has no more visual weight than smaller audiences, and map lists are in no clear order. Some actions behave unexpectedly: the Ride Safe App's “Text” button places a phone call, and the Trip Planner opens Google Maps without warning.

Most recommendations are template and component changes for the web developer; several depend on the Weglot translation service or on a decision by NITA. Recommendations are classified in “Recommendation types and confirmations” below and sequenced in the [roadmap](../06-recommendations-and-roadmap.md).

### Findings at a glance

Findings are listed in report order: by priority, then by user or business impact. IDs are stable references assigned when each finding was created, so they are not consecutive. Timing follows the [roadmap](../06-recommendations-and-roadmap.md); for `UX-NITA-004`, the optional guided eligibility tool is High complexity and Long-term.

| ID | Finding | Priority | Complexity | Timing |
| --- | --- | --- | --- | --- |
| [`UX-NITA-001`](#hero-carousel-text-overlaps-itself-and-on-page-controls-in-translated-languages) | Hero carousel text overlaps itself and on-page controls in translated languages | High | Medium | Immediate |
| [`UX-NITA-006`](#right-to-left-languages-arabic-urdu-are-translated-but-the-layout-is-not-mirrored) | Right-to-left languages (Arabic, Urdu) are translated but the layout is not mirrored | High | Medium | Immediate |
| [`UX-NITA-011`](#logo-renders-at-a-tiny-size-across-a-wide-range-of-intermediate-viewport-widths) | Logo renders at a tiny size across a wide range of intermediate viewport widths | High | Low | Immediate |
| [`UX-NITA-010`](#tabbed-sections-are-hard-to-use-at-tablet-and-mobile-widths-because-switching-tabs-requires-repeated-scrolling) | Tabbed sections are hard to use at tablet and mobile widths because switching tabs requires repeated scrolling | High | Medium | Immediate |
| [`UX-NITA-017`](#footers-three-column-layout-overflows-the-viewport-at-tablet-widths-768-950px-causing-page-wide-horizontal-scroll) | Footer's three-column layout overflows the viewport at tablet widths (~768-950px), causing page-wide horizontal scroll | High | Medium | Immediate |
| [`UX-NITA-018`](#intro-banner-component-silently-hides-page-text-when-it-is-longer-than-the-adjacent-photo-is-tall) | Intro banner component silently hides page text when it is longer than the adjacent photo is tall | High | Medium | Immediate |
| [`UX-NITA-019`](#fare-comparison-tables-overflow-the-viewport-at-mobile-width-hiding-columns-with-no-scroll-affordance) | Fare comparison tables overflow the viewport at mobile width, hiding columns with no scroll affordance | High | Medium | Immediate |
| [`UX-NITA-021`](#projects-table-is-silently-clipped-at-mobile-width-with-no-scroll-or-indicator-that-content-is-missing) | Projects table is silently clipped at mobile width, with no scroll or indicator that content is missing | High | Medium | Immediate |
| [`UX-NITA-022`](#mega-menu-sub-pages-are-styled-as-plain-description-text-with-no-visible-link-affordance) | Mega-menu sub-pages are styled as plain description text, with no visible link affordance | High | Low | Immediate |
| [`UX-NITA-023`](#ride-safe-app-hero-heading-is-clipped-off-screen-at-mobile-and-tablet-widths) | Ride Safe App hero heading is clipped off-screen at mobile and tablet widths | High | Low | Immediate |
| [`UX-NITA-029`](#ride-safe-apps-text-button-is-a-phone-call-link-not-a-text-message-link) | Ride Safe App's "Text" button is a phone-call link, not a text-message link | High | Low | Immediate |
| [`UX-NITA-025`](#were-here-to-help-section-on-contact-has-an-unexplained-280-330px-blank-gap-before-its-content) | "We're Here to Help" section on Contact has an unexplained 280-330px blank gap before its content | Medium | Low | Immediate |
| [`UX-NITA-026`](#selecting-a-meeting-materials-filter-reloads-the-page-and-scrolls-to-top-losing-context-on-mobile) | Selecting a Meeting Materials filter reloads the page and scrolls to top, losing context on mobile | Medium | Medium | Short-term |
| [`UX-NITA-027`](#blog-tag-archive-pages-give-no-visible-indication-of-which-tag-is-being-viewed) | Blog tag archive pages give no visible indication of which tag is being viewed | Medium | Low | Immediate |
| [`UX-NITA-028`](#blog-article-newsletter-sidebar-leaves-a-large-empty-colored-block-on-long-articles-at-desktop) | Blog article newsletter sidebar leaves a large empty colored block on long articles, at desktop | Medium | Low | Immediate |
| [`UX-NITA-002`](#first-hero-slide-is-not-translated-by-the-sites-translation-tool) | First hero slide is not translated by the site's translation tool | Medium | Medium | Short-term |
| [`UX-NITA-003`](#automated-translation-mistranslates-riders-in-polish-navigation) | Automated translation mistranslates "Riders" in Polish navigation | Medium | Low | Immediate |
| [`UX-NITA-004`](#homepage-body-offers-no-visible-path-to-key-tasks-below-the-hero) | Homepage body offers no visible path to key tasks below the hero | Medium | Low to Medium | Short-term |
| [`UX-NITA-007`](#mobile-navigation-menu-does-not-cover-the-full-screen) | Mobile navigation menu does not cover the full screen | Medium | Low | Immediate |
| [`UX-NITA-008`](#trip-planner-silently-redirects-to-google-maps-with-no-warning) | Trip Planner silently redirects to Google Maps with no warning | Medium | Low | Immediate |
| [`UX-NITA-009`](#neighborhood-maps-and-bus-connection-maps-dropdowns-list-20-options-in-no-discernible-order) | "Neighborhood Maps" and "Bus Connection Maps" dropdowns list 20+ options in no discernible order | Medium | Low | Immediate |
| [`UX-NITA-013`](#buttons-give-no-visible-hover-feedback-on-desktop-unlike-navigation-links) | Buttons give no visible hover feedback on desktop, unlike navigation links | Medium | Low | Immediate |
| [`UX-NITA-020`](#transit-mode-sections-have-an-oversized-gap-and-misaligned-columns-between-the-photo-row-and-the-text-row-below-it) | "Transit mode" sections have an oversized gap and misaligned columns between the photo row and the text row below it | Medium | Low | Immediate |
| [`UX-NITA-014`](#footer-contact-icons-shrink-when-their-adjacent-text-wraps-to-more-lines) | Footer contact icons shrink when their adjacent text wraps to more lines | Medium | Low | Immediate |
| [`UX-NITA-016`](#footer-contact-forms-email-and-home-phone-fields-misalign-when-one-label-wraps-to-more-lines-than-the-other) | Footer contact form's "Email" and "Home Phone" fields misalign when one label wraps to more lines than the other | Medium | Low | Immediate |
| [`UX-NITA-024`](#contact-page-goes-directly-from-heading-to-form-with-no-introductory-copy) | Contact page goes directly from heading to form, with no introductory copy | Low | Low | Short-term |
| [`UX-NITA-005`](#riders-the-largest-and-most-frequent-audience-has-no-more-visual-weight-than-smaller-institutional-audiences) | Riders, the largest and most frequent audience, has no more visual weight than smaller institutional audiences | Low | Medium | Long-term |
| [`UX-NITA-012`](#site-auto-translates-based-on-browser-language-without-the-visitor-choosing-it) | Site auto-translates based on browser language without the visitor choosing it | Low | Low | Short-term |
| [`UX-NITA-015`](#footer-nearest-customer-service-location-sentence-renders-a-stray-duplicate-comma-in-spanish) | Footer "nearest customer service location" sentence renders a stray duplicate comma in Spanish | Low | Low | Short-term |

## Coverage

**Pages, widths, and languages reviewed.** All 23 pages in the agreed sample were reviewed against Nielsen's 10 usability heuristics at desktop width, at tablet width (768 px and the iPad Pro 13 viewport, 1032×1376), and at mobile width (375×812 and 360×740). The sample covers the website's four audiences: riders, local governments, the public and press, and institutional users. The shared header, menus, footer, and language switcher were reviewed on every page. Translated versions were checked in Spanish, Polish, Arabic, and Urdu, and the homepage carousel also in Tagalog.

**Areas checked.** All eight UX areas in the agreed scope were checked:

| Area | Result |
| --- | --- |
| Navigation structure and information architecture | `UX-NITA-004`, `005`, `009`, `022`, `027` |
| Visual hierarchy and content presentation | `UX-NITA-001`, `011`, `018`, `020`, `025`, `028` |
| User journeys and clarity of key actions | `UX-NITA-004`, `008`, `026`, `029` |
| Mobile responsiveness and usability | `UX-NITA-007`, `010`, `017`, `019`, `021`, `023` |
| Consistency across pages and interface elements | `UX-NITA-013`, `014`, `016`, `020` |
| Calls to action and user engagement opportunities | `UX-NITA-024`, `029` |
| Content readability and accessibility, including translated versions | `UX-NITA-002`, `003`, `006`, `012`, `015` |
| Friction points and usability improvements | Every finding names the friction observed and a practical improvement |

**Not assessed.** The homepage carousel in Chinese (Simplified) and Gujarati, and the tone and use of jargon in the homepage copy.

**Not verifiable with public access.** Task completion, drop-off points, and user sentiment require analytics or research with users, which are outside the agreed scope; the findings describe friction observed in the interface. The contact forms were not submitted, so their validation and confirmation messages were not seen.

## Findings

### Hero carousel text overlaps itself and on-page controls in translated languages

- **Finding ID:** UX-NITA-001
- **Page or component:** Homepage (`https://nita.illinois.gov/`) hero carousel component, slide 2 ("Weigh in on NITA's draft regional budget")
- **Priority:** High
- **Evidence:** Observed 2026-11-24 with the language switcher set to Spanish and Polish. In both languages, the translated heading/body text is longer than the English source and overlaps itself within the slide; the "Learn more"/"Dowiedz się więcej" button and the slide-position indicator dots overlap below the text. Reproduced at desktop width and at the iPad Pro 13 viewport (1032×1376, Chrome DevTools device emulation), so it is not limited to one breakpoint. Screenshots: [`homepage-polish-slide2-cta-overlap.png`](../../../evidence/ux/nita-illinois-gov/2026-11-24/homepage-polish-slide2-cta-overlap.png), [`homepage-spanish-slide2-text-overlap.png`](../../../evidence/ux/nita-illinois-gov/2026-11-24/homepage-spanish-slide2-text-overlap.png), [`homepage-spanish-ipad-pro-1032x1376-text-overlap.png`](../../../evidence/ux/nita-illinois-gov/2026-11-24/homepage-spanish-ipad-pro-1032x1376-text-overlap.png).
  **Also observed:** Tagalog (live), same slide 2 overlap pattern.
- **Impact:** Spanish- and Polish-speaking visitors — plausibly also speakers of the site's other five supported languages, given this is a shared, fixed-dimension carousel component — see a visibly broken, hard-to-read homepage hero immediately after selecting their language, including the page's most prominent call to action. This undermines usability and trust precisely for the audience the multilingual option exists to serve, and it affects the first content block every homepage visitor in these languages encounters.
- **Recommendation:** Rebuild the carousel slide layout to size itself to its content (flexible height, no fixed/absolute-positioned text block) so translated strings can wrap without overlapping the heading, body, button, or the slide-position indicator. Test the fix in every language offered by the switcher and at common breakpoints, including tablet, before publishing.
- **Implementation complexity:** Medium

### Right-to-left languages (Arabic, Urdu) are translated but the layout is not mirrored

- **Finding ID:** UX-NITA-006
- **Page or component:** Homepage (`https://nita.illinois.gov/`) and, by inference, every page (language switcher is global)
- **Priority:** High
- **Evidence:** Observed 2026-11-24. Selecting Arabic or Urdu translates the visible text (`<html lang="ar">` / `lang="ur"` confirmed via console check), but `document.documentElement.dir` is empty in both cases, and the rendered layout stays left-to-right: hero image on the right, text block on the left, "Quick Links" label and carousel indicator dots left-aligned, utility links (Careers/Contact) right-aligned only because that was already their English position. Screenshots: [`homepage-arabic-rtl-not-applied.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-24/homepage-arabic-rtl-not-applied.jpg), [`homepage-urdu-rtl-not-applied.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-24/homepage-urdu-rtl-not-applied.jpg).
- **Impact:** Arabic and Urdu readers get translated words arranged in a left-to-right structure built for English, which is disorienting to read and scan (reading order, image/text relationship, and control positions all fight the script's natural direction). This affects the entire page, not one component, for two of the seven languages the site offers.
- **Recommendation:** Set `dir="rtl"` on `<html>` (and apply the site's existing RTL stylesheet support, or add one) when Arabic or Urdu is active, so layout direction, text alignment, and element order mirror correctly, not just the words.
- **Implementation complexity:** Medium

### Logo renders at a tiny size across a wide range of intermediate viewport widths

- **Finding ID:** UX-NITA-011
- **Page or component:** Global header logo, all pages (observed on `https://nita.illinois.gov/riders` and `https://nita.illinois.gov/`)
- **Priority:** High
- **Evidence:** Confirmed manually in real browser windows at ~830-1286px: the logo renders as a tiny icon-sized mark instead of its normal wordmark size, while desktop nav is already showing. Mapped the exact range in device emulation: full size at 1250px, shrinking through 1100px/1050px, nearly invisible at 1024px, back to full size at 1000px (mobile breakpoint takes over). DOM shows Tailwind utility classes (`lg:block`), consistent with the project's stack. Screenshots: [`riders-logo-tiny-1286px-chrome.webp`](../../../evidence/ux/nita-illinois-gov/2026-11-24/riders-logo-tiny-1286px-chrome.webp), [`riders-logo-tiny-1066px-firefox-inspector.png`](../../../evidence/ux/nita-illinois-gov/2026-11-24/riders-logo-tiny-1066px-firefox-inspector.png) (Firefox DOM inspector), and a close-up sequence showing the shrink/recovery across the affected range: [`homepage-logo-1250px-full-size.png`](../../../evidence/ux/nita-illinois-gov/2026-11-30/homepage-logo-1250px-full-size.png), [`homepage-logo-1100px-shrinking.png`](../../../evidence/ux/nita-illinois-gov/2026-11-30/homepage-logo-1100px-shrinking.png), [`homepage-logo-1050px-shrinking-more.png`](../../../evidence/ux/nita-illinois-gov/2026-11-30/homepage-logo-1050px-shrinking-more.png), [`homepage-logo-1024px-nearly-invisible.png`](../../../evidence/ux/nita-illinois-gov/2026-11-30/homepage-logo-1024px-nearly-invisible.png), [`homepage-logo-1000px-mobile-full-size-again.png`](../../../evidence/ux/nita-illinois-gov/2026-11-30/homepage-logo-1000px-mobile-full-size-again.png).
- **Impact:** Across a wide, real-world range of laptop/desktop window widths (roughly 1024-1250px), the NITA brand mark is not just undersized but, near 1024px, effectively invisible — the header appears to carry no logo at all. This affects the one component present on every page of the site and undermines brand presence and visual hierarchy precisely where a visitor expects to identify the site.
- **Recommendation:** Developers should compare the responsive breakpoint controlling the logo's size classes against the breakpoint controlling the mobile-to-desktop navigation switch; they are likely misaligned (the nav switches to desktop form at a narrower width than the logo switches to full size), producing an intermediate range with a full nav bar and an undersized logo. Align both to the same breakpoint.
- **Implementation complexity:** Low

### Tabbed sections are hard to use at tablet and mobile widths because switching tabs requires repeated scrolling

- **Finding ID:** UX-NITA-010
- **Page or component:** `https://nita.illinois.gov/riders` ("How to ride transit" tabs: Plan your trip / Pay for your ride / Free and discounted fare programs), `https://nita.illinois.gov/riders/how-to-ride` (CTA Buses / CTA Trains / Metra Trains / Pace Buses), `https://nita.illinois.gov/riders/free-and-reduced-fare-programs` (How to apply / renew / replace a Ride Free Permit), `https://nita.illinois.gov/communities` (Community Planning / Access to Transit), and `https://nita.illinois.gov/contact` (Individuals Needing Reasonable Accommodation / NITA Whistleblower Hotline / Office of Executive Inspector General / Title VI Program and Complaint Form / Data Feedback) — same underlying tab component reused across pages
- **Priority:** High
- **Evidence:** Observed 2026-11-24 at 768×851 (tablet width) and confirmed again at 375×812 (mobile) on 2026-11-26, both on `/riders`; the same tab component on `/riders/how-to-ride`, `/riders/free-and-reduced-fare-programs`, and `/communities` was confirmed to share the defect at 768px on 2026-11-26. At both breakpoints, the layout under each tab stacks a tall image above its text/CTA (unlike the desktop side-by-side layout), making each tab panel much taller than the viewport. Clicking a different tab works correctly, but after scrolling down to read that tab's content, the tab headers scroll out of view; switching tabs again requires scrolling back up first. At mobile width the problem is worse than at tablet: the tab headers scroll out of view after a single scroll gesture, before the tab's own content (image, heading, paragraph) is even fully read. Screenshots: [`riders-tablet-768px-tab-headers-scrolled-out.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-24/riders-tablet-768px-tab-headers-scrolled-out.jpg) (tablet), [`riders-mobile-375px-tabs-before-click.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-26/riders-mobile-375px-tabs-before-click.jpg) and [`riders-mobile-375px-tab-headers-scrolled-out.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-26/riders-mobile-375px-tab-headers-scrolled-out.jpg) (mobile, before/after one scroll).

  **Confirmed on a 5th instance, `/contact`:** at 375×812, the 5 tab headers stack vertically above a single shared content panel; clicking a tab changes its active state but produces no visible change in the current viewport, since the content panel is off-screen below all 5 headers. Screenshot: [`contact-mobile-tab-click-no-visible-change.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-29/contact-mobile-tab-click-no-visible-change.jpg).

**Also observed:** `/transit-funding/improving-the-system` ("Where does capital funding come from? / How is capital funding spent?" — same side-by-side-at-768px, stacked-at-375px tab pattern).
- **Impact:** Tablet and mobile visitors comparing the three rider options (Plan your trip / Pay for your ride / Free and discounted fare programs) cannot see the tab headers and the content at the same time, and must repeatedly scroll up and down to explore more than one tab. This is especially significant because mobile is plausibly the dominant context for this exact component — a rider looking up "how do I pay" or "how do I plan a trip" while already out and about.
- **Recommendation:** At tablet and mobile widths, either keep the tab headers sticky/visible while their content scrolls, or switch to a true accordion pattern (each panel expands in place, below its own header, instead of jumping to a shared content area below all three headers) so switching requires no scrolling at all.
- **Implementation complexity:** Medium

### Footer's three-column layout overflows the viewport at tablet widths (~768-950px), causing page-wide horizontal scroll

- **Finding ID:** UX-NITA-017
- **Page or component:** Global footer, all pages (observed on `https://nita.illinois.gov/riders/free-and-reduced-fare-programs`, and confirmed to reproduce identically on `https://nita.illinois.gov/riders/how-to-ride`)
- **Priority:** High
- **Evidence:** First noticed on a page outside the current batch, confirmed and range-mapped 2026-11-26: `document.body.scrollWidth` overflows the viewport between ~768-950px (e.g. 74px of overflow at 768px), with no overflow below 700px or above 1000px. Happens in English too, not just Tagalog/Polish — easier to notice there because the footer's contact column wraps more. Result: page-wide horizontal scrollbar, footer heading partly off-screen. Re-verified live at 768px: `scrollWidth` exceeds `innerWidth` by ~60px; scrolling the page to its right edge reveals a blank white gap past the footer's dark background, the clearest sign of the overflow. Screenshot: [`footer-english-768px-scrolled-right-blank-gap.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-26/footer-english-768px-scrolled-right-blank-gap.jpg) (scrolled to the right edge, blank gap visible).
- **Impact:** At common tablet widths, every page on the site gains an unexpected horizontal scrollbar and the footer's own heading is partly hidden off-screen — a page-wide layout defect, not confined to one component's internal content, that a visitor would read as the site being broken rather than a cosmetic nitpick.
- **Also observed:** `/region/how-system-working` (768px), `/blog` (768px), `/contact` (768px), `/about-nita/boards-and-committees/meeting-materials` (768px).
- **Recommendation:** The footer's three-column grid (contact info / navigation / contact form) needs either a narrower minimum width per column, an earlier breakpoint to collapse to one or two columns, or `min-width: 0` on the grid items (a common cause of this exact symptom with CSS Grid) so its content can shrink below its own intrinsic minimum width instead of forcing the whole page wider than the viewport.
- **Implementation complexity:** Medium

### Intro banner component silently hides page text when it is longer than the adjacent photo is tall

- **Finding ID:** UX-NITA-018
- **Page or component:** Shared "intro banner" component (page heading + body text on a colored background, beside a photo, used at the top of inner content pages) — confirmed clipping text on 10 pages (see Evidence); the same component exists on `/riders` and `/communities` without clipping, because their text is short enough to fit
- **Priority:** High
- **Evidence:** **Confirmed clipping on 10 pages** (does **not** clip on `/riders` or `/communities` EN, where intro text is short enough to fit). Root cause, confirmed via DOM on `/riders/free-and-reduced-fare-programs`: the intro banner's text column sits inside a fixed-height, `overflow-hidden` wrapper matched to the adjacent photo's height (600px); when the text is taller, the excess is silently clipped — no scroll, no visual cue, not reproduced at mobile width (375px), where the layout stacks instead. Worst case, `/about-nita/boards-and-committees/pension-committee` (EN): 296px hidden, cutting the page's final two sentences and a cross-link to Meeting Materials entirely. Screenshot: [`pension-committee-text-cutoff-live-confirmed.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-29/pension-committee-text-cutoff-live-confirmed.jpg).

  **Also confirmed:** `/riders/free-and-reduced-fare-programs` itself (74px EN / 296px ES, the English example above), `/riders/accessible-transit` (60px EN — clips part of an in-page link list, not just body text), `/riders/access` (100px EN / 260px ES), `/communities` (56px ES), `/communities/access-to-transit-program` (100px EN), `/transit-funding/2027-regional-transit-budget` (12px EN), `/about-nita/transparency` (172px EN — final sentence and its Data Transparency Portal link disappear). Clipping is purely content-length-dependent, not page- or language-specific. Screenshots: [`fare-programs-hero-text-clipped-full.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-26/fare-programs-hero-text-clipped-full.jpg), close-up [`fare-programs-hero-text-clipped-closeup.png`](../../../evidence/ux/nita-illinois-gov/2026-11-26/fare-programs-hero-text-clipped-closeup.png) (English, text cut mid-word at the banner's visible edge).
- **Impact:** This is not a cosmetic layout glitch but actual content loss: a visitor on `/riders/free-and-reduced-fare-programs` never sees that the Travel Assistance Digital Library exists, because the sentence introducing it (and presumably its link) is invisible, with no visual cue (no scrollbar, no "read more," no overflow indicator) that anything is missing. Because the clipping only happens when a given page's intro text is longer than its photo is tall, this is a latent risk on every page using this component — a future content edit that adds one extra line of text could silently hide it on any page, with nothing in the page's own rendering to reveal the mistake.
- **Recommendation:** Remove the fixed height / `overflow: hidden` combination from this component (let the text column grow to fit its content, with the photo column sized independently, e.g. via CSS Grid without a shared fixed row height), or at minimum add a visible affordance (a "read more" expansion, or a scrollbar) so overflow is never silent. Then audit this component on other pages in the audit's scope for the same undetected clipping, since the page's own rendering gives no indication a defect exists.
- **Implementation complexity:** Medium

### Fare comparison tables overflow the viewport at mobile width, hiding columns with no scroll affordance

- **Finding ID:** UX-NITA-019
- **Page or component:** `https://nita.illinois.gov/riders/paying-for-your-ride`, fare comparison tables (CTA and Pace; Metra; and others under "How much will my ride cost?"); also confirmed on `https://nita.illinois.gov/riders/free-and-reduced-fare-programs`'s Registration Site Alerts address table
- **Priority:** High
- **Evidence:** Observed 2026-11-26 at 375×812: the CTA/Pace fare table has 4 columns plus a row-label column, overflows to 425px wide with no horizontal-scroll wrapper, and forces the whole page wider instead — hiding the "Cash Reduced" column almost entirely with no scroll cue. Several other fare tables on the page show the same pattern. Re-verified live 2026-11-30 via `getBoundingClientRect()`. **Note:** automated mobile-emulation screenshots are misleading here — the capture tool renders the page at its expanded width rather than clipping to the nominal viewport, so it looks like nothing overflows. Real-device screenshots instead: [`paying-for-ride-fare-table-iphone16promax-spanish-full.png`](../../../evidence/ux/nita-illinois-gov/2026-11-30/paying-for-ride-fare-table-iphone16promax-spanish-full.png), [`paying-for-ride-fare-table-iphone16promax-spanish-scrolled-cutoff.png`](../../../evidence/ux/nita-illinois-gov/2026-11-30/paying-for-ride-fare-table-iphone16promax-spanish-scrolled-cutoff.png).

  **Confirmed worse at 360×740** — the single most common Android width, so not an edge case. Screenshots: [`paying-for-ride-fare-table-iphone-360-cutoff.png`](../../../evidence/ux/nita-illinois-gov/2026-11-30/paying-for-ride-fare-table-iphone-360-cutoff.png), [`paying-for-ride-fare-table-iphone-360-scrolled-full.png`](../../../evidence/ux/nita-illinois-gov/2026-11-30/paying-for-ride-fare-table-iphone-360-scrolled-full.png).
- **Impact:** A mobile visitor — plausibly the majority of traffic for a page about how much a ride costs — cannot see the reduced-cash-fare prices at all without discovering, with no visual hint, that they need to scroll the entire page horizontally. For riders relying on the reduced/cash fare specifically (a population this page and the Access/Reduced Fare programs exist to serve), this hides exactly the information most relevant to them.
- **Also confirmed on a 2nd page, `/riders/free-and-reduced-fare-programs`**: inside the "Registration Site Alerts" accordion, the 4-column registration-site address table (City Hall, Southwest Center, Southeast Center, Northeast/Levy Center) measures 368px wide at 360×740, forcing the whole page to 408px — the "Northeast (Levy) Senior Center" column is pushed off-screen with no visible scroll cue, same root cause as the fare tables (no `overflow-x` wrapper). Screenshot: [`fare-programs-registration-sites-table-mobile-overflow.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-29/fare-programs-registration-sites-table-mobile-overflow.jpg).
- **All affected tables, measured at 375×812 with every accordion open** (from the SEO mobile review, [`mobile-results.csv`](../../../evidence/public-technical/2026-11-24/mobile-review/mobile-results.csv)). With the accordions closed, neither page is wider than the screen; once a fare accordion is opened, each table below extends past the right edge and widens the whole page. “Right edge” is where the table ends: the CTA and Pace table is 425px wide and starts 40px from the left edge, so it ends at 465px.

  | Page | Accordion | Table (columns) | Right edge on a 375px screen | Page width |
  | --- | --- | --- | --- | --- |
  | Paying for your ride | CTA and Pace | Ventra Full Fare, Ventra Reduced Fare, Cash Fare, Cash Reduced (5) | 465px; “Cash Reduced” starts off-screen | 465px |
  | Paying for your ride | Regional Passes | Metra Zones, RDP Weekday, RDP Saturday/Sunday/Holidays (3) | 457px | 465px |
  | Paying for your ride | Metra | Monthly Passes by zone (5) | 427px | 465px |
  | Paying for your ride | Metra | Day Passes by zone (5) | 410px | 465px |
  | Discounted Fare and Ride Free Programs | Registration Site Alerts | Four senior-center registration sites (4) | 408px; the Northeast (Levy) Senior Center column starts off-screen | 409px |

  Root cause: the tables have `overflow-x: auto` set on the `<table>` element itself, which does not create a scrolling area, and their parent `<details>` element has no scrolling wrapper.
- **Recommendation:** Wrap each fare table in its own horizontally-scrollable container (`overflow-x: auto` with a fixed-width or `min-width` table inside), independent of the page's own width, and add a visible scroll affordance (e.g., a subtle shadow/fade at the clipped edge) so mobile visitors know more columns exist. This is the standard fix for wide data tables on narrow viewports and would not require restructuring the table content itself. Apply the same fix to the Registration Site Alerts address table. Setting `overflow-x: auto` on the `<table>` itself, as the template does today, has no effect; it must be on a wrapping element. As an alternative for the fare tables, restack them on small screens (for example, one card per fare type), then re-test the accordions at 360–390px widths.
- **Implementation complexity:** Medium

### Projects table is silently clipped at mobile width, with no scroll or indicator that content is missing

- **Finding ID:** UX-NITA-021
- **Page or component:** `https://nita.illinois.gov/communities/community-planning`, "2026 Community Planning Program of Projects" table (Applicant / Project Type / Project Description); also confirmed on `https://nita.illinois.gov/communities/access-to-transit-program`'s "2026 NITA Access to Transit Program of Projects" table (Applicant / County / Project Type / Project Description); and on `https://nita.illinois.gov/transit-funding/improving-the-system`'s capital-investment-by-year tables (one per agency: NITA, CTA, Metra, Pace, System — columns 2027/2028/2029/2030/2031/Total)
- **Priority:** High
- **Evidence:** Observed 2026-11-26 at 375×812: tables on Community Planning and Access to Transit overflow (395-522px wide) but, unlike `UX-NITA-019`, a shared ancestor (`overflow-hidden`) clips the excess outright with no internal scroll either (`scrollLeft` confirmed to have no effect). On Community Planning, column headers and row text are cut mid-word with no ellipsis; on Access to Transit, the first two columns are pushed off-screen with no way to reach them. Reproduced in Tagalog and Spanish, and again at 360×740. Screenshots: [`community-planning-table-mobile-text-clipped.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-26/community-planning-table-mobile-text-clipped.jpg), [`access-to-transit-table-mobile-clipped.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-26/access-to-transit-table-mobile-clipped.jpg).

  **Confirmed on a 3rd page**, `/transit-funding/improving-the-system`: same root cause (`div.overflow-hidden.max-w-screen-2xl`, shared with `UX-NITA-018`) — only the first of 5 year columns is visible, even though the page's intro text says the table covers all 5 years. This page has at least 5 such tables, likely sharing the defect. Screenshot: [`improving-the-system-capital-table-mobile-clipped.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-30/improving-the-system-capital-table-mobile-clipped.jpg).
- **Impact:** This is a more severe variant of `UX-NITA-019`: there, scrolling the whole page sideways (undiscoverable but at least possible) reveals the hidden column; here, the content is genuinely inaccessible to a mobile visitor by any means. A mobile visitor cannot read any project's full description on Community Planning's 10 funded 2026 projects, nor see which applicant or county each of Access to Transit's projects belongs to, nor see the capital-investment figures broken down by year and agency on Maintaining and improving the system. Confirmed on three separate pages and at least 7 distinct tables, this is a systemic risk for any table on the remaining pages, not a one-off.
- **Recommendation:** Same fix as `UX-NITA-019` — wrap the table in its own `overflow-x: auto` container, sized independently of the page's or a parent section's `overflow-hidden`, so the table can scroll on its own rather than being clipped by an ancestor meant to contain unrelated content (e.g. the page's intro banner, see `UX-NITA-018`). Audit other `overflow-hidden` ancestors on remaining pages for the same risk with any table or wide content.
- **Implementation complexity:** Medium

### Mega-menu sub-pages are styled as plain description text, with no visible link affordance

- **Finding ID:** UX-NITA-022
- **Page or component:** Global primary navigation, mega-menu dropdown panels under every top-level item (observed on Region, Communities, Riders, and About NITA; the component is shared, so Public Safety, Funding, and News are presumed to share the same pattern)
- **Priority:** High
- **Evidence:** Observed on 2026-11-29: when reading the menus, some of this text could not be recognized as links. Each mega-menu card has a bold heading and a line of blue text under it. Usually that line is a plain description (e.g., "The Northern Illinois Transit Authority (NITA) coordinates the Chicago region's transit system."). But on several cards — e.g. "About NITA" → "Boards and Committees," which lists "Meeting Materials," "Board of Directors," etc. — that same line is actually a stack of separate clickable sub-page links, styled almost identically to a plain description (same position, no underline; DOM computed styles show only a faint color/weight difference, `rgb(239,249,254)`/400 vs `rgb(109,207,246)`/500, too subtle to register as "clickable"). This same pattern recurs across Region, Communities, and Riders menus too (full list: [`mega-menu-link-inventory.md`](../../../evidence/ux/nita-illinois-gov/2026-11-29/mega-menu-link-inventory.md)).

  Quantified from the homepage's DOM: of **50 distinct destination pages** across all 7 top-level mega-menus, **15 (30%)** are disguised this way — confirmed in 4 of 7 menus (Region, Communities, Riders, About NITA); Public Safety, Funding, and News show no disguised links.

  Screenshots: [`nav-dropdown-region-mislabeled-as-description.png`](../../../evidence/ux/nita-illinois-gov/2026-11-29/nav-dropdown-region-mislabeled-as-description.png) (Region panel, for contrast — blue text here is a true description, not links), [`nav-dropdown-communities-sublinks-styled-as-text.png`](../../../evidence/ux/nita-illinois-gov/2026-11-29/nav-dropdown-communities-sublinks-styled-as-text.png) (Communities panel, "Toolkits and education" links), [`nav-dropdown-riders-sublinks-styled-as-text.png`](../../../evidence/ux/nita-illinois-gov/2026-11-29/nav-dropdown-riders-sublinks-styled-as-text.png) (Riders panel, "Registration Sites" and Obama Presidential Center links), [`nav-dropdown-about-nita-sublinks-styled-as-text.png`](../../../evidence/ux/nita-illinois-gov/2026-11-29/nav-dropdown-about-nita-sublinks-styled-as-text.png) (About NITA panel, "Boards and Committees" and "Transparency and oversight" links).
- **Impact:** Because the two text roles — plain description and sub-page link — use a color/weight difference too subtle to read as a clickability signal, with no underline, icon, or other distinguishing treatment, across every mega-menu panel site-wide, visitors, even those reading the menus closely, cannot tell by looking which blue lines are clickable without trial-and-error hovering or clicking. This hides real, and in some cases significant, content behind an indistinguishable label: board and committee meeting materials, oversight audits, Ethics & OEIG, and FOIA (public-transparency content for a government authority), plus planning toolkits and fare-registration links — 15 of the site's 50 real navigable pages, or roughly 3 in 10. A visitor who does not happen to click on one of these lines may never discover the page exists, even though it is "in the menu."
- **Recommendation:** Give sub-page links a clearly perceptible affordance wherever they appear inside a mega-menu card — the existing color/weight difference from plain descriptions is too subtle to register as "clickable" on its own, so add an underline (or underline-on-hover), increase the color contrast further, or render them as a visible bulleted/indented list rather than a single run of body text. Keep plain descriptions visually and structurally separate (e.g., always as a single sentence immediately under the heading, never mixed into the same text block as a list of links) so the two roles are unmistakable at a glance, not just technically distinguishable in the CSS. Public Safety, Funding, and News do not need this fix themselves (confirmed above), but any new mega-menu card added to any section in the future should follow the same distinct-affordance rule.
- **Implementation complexity:** Low

### Ride Safe App hero heading is clipped off-screen at mobile and tablet widths

- **Finding ID:** UX-NITA-023
- **Page or component:** `https://nita.illinois.gov/safety/app` (Ride Safe App), hero heading "See something unsafe? Report it discreetly."
- **Priority:** High
- **Evidence:** Observed on 2026-11-29. The hero `<h1>` uses a fixed `text-7xl` class (72px) with no responsive breakpoints, unlike the homepage hero, which scales down at mobile. The word "something" overflows past its container rather than wrapping. **Cutoff confirmed at 391px** (fits above, cuts off at 369px/360px — confirmed by DOM measurement and fixed-width tests). Also broken at 768px (tablet), where the layout re-narrows the text column despite the wider viewport; fits again only at 1024px+. Screenshots at 360×740: [`safety-app-hero-heading-clipped-360px.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-29/safety-app-hero-heading-clipped-360px.jpg); captures at 391, 369, and 360 px confirm the exact cutoff.
- **Impact:** This is the hero heading of the page NITA uses to promote its safety-incident-reporting app — the one page in the entire site whose job is to get a rider to download or use a safety tool quickly. At every mobile and tablet width tested (360, 375, 768px) — almost certainly the majority of real-world visits to a page reached from a "Report a safety issue" link — the heading's own words run off the edge of the screen, which reads as a broken page on first load, before a visitor even reaches the "Get it on Google Play" / "Download on the App Store" buttons below it.
- **Recommendation:** Replace the fixed `text-7xl` class with responsive Tailwind breakpoints (e.g. `text-4xl md:text-5xl lg:text-7xl`, matching the pattern already used correctly on the homepage hero) so the heading's font size scales down at narrower widths instead of overflowing. Verify the fix at least at 360px (below the 391px cutoff) and at 768px (the separate tablet-width break), since both are confirmed broken for different layout reasons.
- **Implementation complexity:** Low

### Ride Safe App's "Text" button is a phone-call link, not a text-message link

- **Finding ID:** UX-NITA-029
- **Page or component:** `https://nita.illinois.gov/safety/app`, both "Text 312.313.9015" buttons (hero and the "Download NITA Ride Safe" diagonal CTA block)
- **Priority:** High
- **Evidence:** Found 2026-11-29 while completing a full heuristic walkthrough of the page (checking every section, link, and CTA, not only the hero-heading clipping already recorded as `UX-NITA-023`). Both buttons labeled "Text 312.313.9015" / "Or text 312.313.9015" use `href="tel:3123139015"` — confirmed via the DOM, with no JavaScript `onclick` override intercepting the click. A `tel:` link opens the device's phone dialer to place a voice call; the correct protocol for pre-filling a text message is `sms:`. The page's own FAQ directly contradicts what this button actually does: "Will people around me know I'm reporting? No. You can report by app or text without making a call." Screenshot: [`safety-app-text-button-tel-link.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-29/safety-app-text-button-tel-link.jpg).
- **Impact:** A rider who taps "Text 312.313.9015," expecting to discreetly send a text message as the page promises, instead has their phone's dialer open with that number ready to call — on a page whose entire value proposition is reporting a safety concern *without* making a call, in situations (nearby threat, needing to stay quiet) where a sudden phone call is exactly what the visitor was trying to avoid. This is a functional defect, not a cosmetic one, on the one page most likely to be used in an actual safety-sensitive moment.
- **Recommendation:** Change both links' `href` from `tel:3123139015` to `sms:3123139015` (optionally with a pre-filled message body via `sms:3123139015?body=...` where supported) so tapping the button opens the messaging app instead of the dialer. Test on both iOS and Android, since `sms:` URI support for a pre-filled body differs slightly between platforms.
- **Implementation complexity:** Low

### "We're Here to Help" section on Contact has an unexplained 280-330px blank gap before its content

- **Finding ID:** UX-NITA-025
- **Page or component:** `https://nita.illinois.gov/contact`, "We're Here to Help" section (second section on the page, below the contact form)
- **Priority:** Medium
- **Evidence:** Observed on 2026-11-29 at desktop and at 375×812. The heading's own subtitle paragraph (`<p class="mt-4 max-w-prose text-xl lg:mx-auto">`) is present in the markup but empty — no text was ever filled in for it. Separately, and contributing most of the visible gap, the office/phone listing below it ("NITA Administrative Offices," "NITA Customer Service," etc.) is marked up as an HTML `<table>` wrapped in `<figure class="table">`, rather than as a text block or definition list; the first cell's content, measured via the DOM, starts 281px (at 375px width) to 329px (at desktop width) below the heading, with no visible content filling that space. Screenshots: [`contact-were-here-to-help-blank-gap.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-29/contact-were-here-to-help-blank-gap.jpg) (desktop).
- **Impact:** A visitor on the Contact page's "We're Here to Help" section sees a heading followed by a large, unexplained blank area before reaching the actual phone numbers and office address — the exact information this section exists to provide. This reads as a broken or unfinished section rather than a design choice, on the one page whose entire purpose is to reassure a visitor they can get help, and it pushes the contact details further down the page (and further down the screen on mobile, where every scroll matters more) than necessary.
- **Recommendation:** Fill in the empty subtitle paragraph with a short sentence (or remove the empty `<p>` if no subtitle is intended), and replace the table-based markup for the office/contact listing with a simple two-column layout (e.g., a definition list or flex/grid of label-value pairs) sized to its content, removing whatever default table/cell spacing is producing the gap.
- **Implementation complexity:** Low

### Selecting a Meeting Materials filter reloads the page and scrolls to top, losing context on mobile

- **Finding ID:** UX-NITA-026
- **Page or component:** `https://nita.illinois.gov/about-nita/boards-and-committees/meeting-materials`, "Category" and "Year" filter selectors
- **Priority:** Medium
- **Evidence:** Observed on 2026-11-29 at desktop and 375×812. Selecting a "Category" value triggers a full page navigation (not in-place) to a filtered URL (still using the legacy `/about-rta/` path), landing scrolled to the top with "Year" still unset. At 375×812, scroll-to-top lands above both selectors, so reaching them again means scrolling back down — at desktop width they stay visible after reload, so the empty "Year" field is easy to notice right away. Screenshots: [`meeting-materials-mobile-filters-before.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-29/meeting-materials-mobile-filters-before.jpg), [`meeting-materials-mobile-year-still-unselected.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-29/meeting-materials-mobile-year-still-unselected.jpg) (category select also truncated to "Boa" at this width), [`meeting-materials-desktop-filters-visible-after-select.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-29/meeting-materials-desktop-filters-visible-after-select.jpg) (desktop, for contrast).
- **Impact:** A mobile visitor narrowing down board or committee meeting materials by category loses their place after a single selection and may not realize a second filter (Year) exists or still needs a value, since the page reload hides the filter row off-screen above. This adds friction and a real risk of confusion (not knowing why results look incomplete, or not discovering the Year filter at all) to a page whose purpose is public transparency around board governance — exactly the content a member of the public is most likely to need on short notice before a meeting.
- **Recommendation:** Update the filter in place via JavaScript (re-fetch and swap the results list) instead of a full page navigation, or, if a full navigation is kept, preserve scroll position / scroll to the filter row (not the top of the page) after reload so both selectors stay in view. Separately, fix the select element's width or the status so the chosen category ("Board Meeting") isn't truncated to "Boa" at mobile widths.
- **Implementation complexity:** Medium

### Blog tag archive pages give no visible indication of which tag is being viewed

- **Finding ID:** UX-NITA-027
- **Page or component:** `https://nita.illinois.gov/blog/tags/cta` (CTA tag archive), part of the shared tag-archive template; the same template presumably serves the site's other ~77 tag archives (see the SEO section's crawl baseline)
- **Priority:** Medium
- **Evidence:** Checked 2026-11-29 while reviewing the sample page named in the SEO section's representative sample (also noted there: `SEO-NITA-001`, the page's `<title>` — "NITA | Northern Illinois Transit Authority" — does not identify the topic). Confirmed the same gap is visible on the page itself, not just in the title tag: the page's own `<h1>` reads "Connections Blog" — a name that does not match the blog's actual current name, "On Track: A blog from NITA," used as the heading on `/blog` itself — and nothing else on the page (no subheading, no filter label, no "Tagged: CTA") tells a visitor which tag they're viewing. The page simply shows three post thumbnails (a Santa Express holiday photo, a fall-foliage aerial photo, a museums photo) with no visible connection to "CTA" other than the URL itself. Reproduced identically at 360×740.

  **How a visitor reaches this page:** confirmed via the SEO crawl that this URL is reachable only through on-site links (not the sitemap) — specifically, the tag chips at the bottom of blog posts. It appears in no menu or other visible navigation. Screenshots: [`cta-tag-archive-no-heading-desktop.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-29/cta-tag-archive-no-heading-desktop.jpg), [`cta-tag-archive-no-heading-mobile.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-29/cta-tag-archive-no-heading-mobile.jpg).
- **Impact:** A visitor who reaches a tag archive — by clicking one of the tag chips at the very bottom of a blog post (the only path in, besides a search result or shared link) — lands on a page that never confirms what they're looking at or why these specific posts were selected. Combined with the stale "Connections Blog" heading (a name that doesn't match the blog's current branding anywhere else on the site), this reads as an orphaned or half-migrated template rather than a deliberate filtered view, undermining confidence that the content shown is actually relevant to what the visitor was looking for.
- **Recommendation:** Add a visible heading or subheading that names the tag being viewed (e.g., "Posts tagged: CTA"), and update "Connections Blog" to the blog's current name, "On Track: A blog from NITA," for consistency. Since this is a shared template, apply the fix once and confirm it propagates to the site's other tag archives.
- **Implementation complexity:** Low

### Blog article newsletter sidebar leaves a large empty colored block on long articles, at desktop

- **Finding ID:** UX-NITA-028
- **Page or component:** Shared blog article template, "Subscribe to our Newsletter" sidebar card — confirmed on `https://nita.illinois.gov/blog/2026/10/01/nita-expanding-access-pilot-program-to-cta-and-pace-starting-october-1-offering-income-based-reduced-fare-transit-regionwide`
- **Priority:** Medium
- **Evidence:** Observed on 2026-11-29. The article body and newsletter sidebar sit in a flex row that stretches children to match height — so the sidebar's dark background is forced to the article's full height, leaving ~73% of it as empty color below the form content (not sticky, so it doesn't scroll with the visitor either). Confirmed desktop-only (≥1024px); at 768px the sidebar moves below the article at its own content height. Screenshot: [`blog-article-empty-sidebar-desktop.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-29/blog-article-empty-sidebar-desktop.jpg).
- **Impact:** On any sufficiently long article — and the blog/press-release template is reused across roughly 1,560 posts — a desktop visitor scrolls past a large, featureless block of color with nothing in it, next to the article they're reading. Nothing is hidden or broken functionally, but it reads as an unfinished or malfunctioning layout rather than a deliberate design choice, on one of the site's most-used templates.
- **Recommendation:** Either make the newsletter card `position: sticky` within the sidebar column (so it stays in view near the top as the visitor scrolls the article, a common and user-friendly pattern for this exact layout), or remove the shared-height stretch (e.g., `items-start` instead of the default `stretch` on the flex row) so the sidebar's dark background wraps only its own content instead of matching the article's full height.
- **Implementation complexity:** Low

### First hero slide is not translated by the site's translation tool

- **Finding ID:** UX-NITA-002
- **Page or component:** Homepage (`https://nita.illinois.gov/`) hero carousel, slide 1 ("NITA Ride Safe App Launches")
- **Priority:** Medium
- **Evidence:** Observed 2026-11-24 with the language switcher set to Polish (and reproduced in Arabic and Urdu). Global navigation and the slide's own button are translated, but the slide heading ("NITA Ride Safe App Launches") and body copy ("See something unsafe? Report it discreetly...") remain in English in every language tested. Screenshot: [`homepage-polish-slide1-untranslated.png`](../../../evidence/ux/nita-illinois-gov/2026-11-24/homepage-polish-slide1-untranslated.png). The site's translation layer is Weglot, a client-side DOM scan with no per-language URLs or hreflang (see [`weglot-check.txt`](../../../evidence/public-technical/2026-11-24/rendered-review/weglot-check.txt)); slide 1's content is likely rendered in a way Weglot's scan does not reach.
- **Impact:** Non-English-speaking visitors land on a page where the single most prominent message contradicts the language they just chose, forcing them to parse English for the page's lead content and signaling the translation is incomplete or unmaintained.
- **Recommendation:** Confirm why slide 1's heading/body are excluded from the Weglot translation pass (timing of render, markup structure, or explicit exclusion) and bring it into the same translation pipeline as the rest of the homepage and the other carousel slides.
- **Implementation complexity:** Medium

### Automated translation mistranslates "Riders" in Polish navigation

- **Finding ID:** UX-NITA-003
- **Page or component:** Global navigation, all pages (observed on homepage, `https://nita.illinois.gov/`)
- **Priority:** Medium
- **Evidence:** Observed 2026-11-24 with the language switcher set to Polish: the "Riders" navigation item is rendered as "Kolarze", which translates to "cyclists"/"racers" in Polish, not transit riders. Screenshot: [`homepage-polish-slide1-untranslated.png`](../../../evidence/ux/nita-illinois-gov/2026-11-24/homepage-polish-slide1-untranslated.png) (top navigation).
- **Impact:** Polish-speaking visitors see a top-level navigation label that describes a different audience (cyclists) than the intended one (transit riders), which can cause them to skip the section most relevant to them. It also demonstrates that core navigation terms are not being reviewed after automatic machine translation, which may affect other terms or languages not spot-checked.
- **Recommendation:** Add a manual translation override in Weglot (or the applicable glossary/exception mechanism) for "Riders" in Polish, and spot-check other top-level navigation labels across all seven supported languages for similar mistranslations.
- **Implementation complexity:** Low

### Homepage body offers no visible path to key tasks below the hero

- **Finding ID:** UX-NITA-004
- **Page or component:** Homepage (`https://nita.illinois.gov/`), body content below the hero carousel
- **Priority:** Medium
- **Evidence:** Observed 2026-11-24, desktop viewport. Below the hero carousel, the only body content before the footer is a single generic "Quick Links" control (label: "I would like to get more information about:" / a "Select an option" dropdown with four destinations). There are no visible cards, sections, or shortcuts surfacing the site's core tasks (e.g., how to ride, pay for a ride, apply for a fare program); those paths exist only inside the collapsed hamburger menu. By contrast, `/riders` already has a "How to ride transit" tabbed section (Plan your trip / Pay for your ride / Free and discounted fare programs) that is exactly this kind of task-oriented entry point — it simply is not surfaced on the homepage. Screenshot: [`homepage-body-only-quick-links-dropdown.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-24/homepage-body-only-quick-links-dropdown.jpg).
- **Impact:** First-time visitors arriving at the homepage have to open and explore the main menu to discover any of the site's primary tasks — nothing on the visible page itself orients them toward "how to ride," "pay for a ride," or similar high-frequency rider needs. This adds an avoidable step (recognition vs. recall) for exactly the audience the homepage should orient fastest.
- **Recommendation:** Add a homepage section with a small number of task- or audience-oriented entry points (for example: Riders, Communities, Pay for your ride) visible without opening the menu. The `/riders` "How to ride transit" tabbed section is a ready-made pattern that could be reused or adapted for the homepage, lowering the effort versus a new design. Separately, for the site's more complex, multi-step eligibility journeys specifically (for example the Access fare program or ADA Paratransit certification, where `SEO-NITA` findings already note confusion between "Access" and "Access to Transit"), consider a guided step-by-step tool (a short wizard asking a few qualifying questions and routing to the right program/next step) as a higher-effort, longer-term option rather than a general homepage feature.
- **Implementation complexity:** Low to Medium (reusing the existing `/riders` pattern); High (guided eligibility tool, if pursued)

### Mobile navigation menu does not cover the full screen

- **Finding ID:** UX-NITA-007
- **Page or component:** Homepage (`https://nita.illinois.gov/`) mobile navigation (hamburger menu), 375×812 viewport
- **Priority:** Medium
- **Evidence:** Observed 2026-11-24 at 375×812 (Chrome DevTools mobile emulation). Opening the hamburger menu shows a full navigation panel, but it stops short of the viewport's bottom: the homepage content behind it (carousel indicator dots and the start of "Quick Links") is visible in the gap below the "Careers / Contact" utility links. Screenshot: [`mobile-menu-overlay-gap-375px.png`](../../../evidence/ux/nita-illinois-gov/2026-11-24/mobile-menu-overlay-gap-375px.png).
- **Impact:** Mobile visitors opening the main menu see page content bleeding in underneath it, which reads as a layout bug and can make the menu feel incomplete or broken, even though every menu item is actually present and reachable.
- **Recommendation:** Make the mobile menu panel cover the full viewport height (or extend its background to the bottom of the screen) regardless of how much menu content it contains.
- **Implementation complexity:** Low

### Trip Planner silently redirects to Google Maps with no warning

- **Finding ID:** UX-NITA-008
- **Page or component:** `https://nita.illinois.gov/riders/how-to-ride`, "Trip Planner" tool
- **Priority:** Medium
- **Evidence:** Observed 2026-11-24. Filled Starting Location and Destination and clicked "Submit"; the page navigated, in the same tab, entirely away from nita.illinois.gov to `google.com/maps` with the entered addresses as query parameters. Confirmed via the page's own markup that the form's `action` is `https://www.google.com/maps` (GET). Nothing near the form or the "Submit" button indicates beforehand that this leaves the NITA site. Screenshots: [`how-to-ride-trip-planner-form-before-submit.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-24/how-to-ride-trip-planner-form-before-submit.jpg) (the Trip Planner form on nita.illinois.gov, before submitting — the page has several selectors, so this identifies which one), [`how-to-ride-trip-planner-google-maps-redirect.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-24/how-to-ride-trip-planner-google-maps-redirect.jpg) (the result, after submitting, on google.com/maps).
- **Impact:** Visitors performing the single most essential rider task (planning a trip) are taken off the NITA site without warning and without the result opening in a new tab, losing on-page context (fare information, Day Pass purchase links, accessibility notes) and having no obvious way back except the browser's back button.
- **Recommendation:** Open the Google Maps result in a new tab, and/or add a brief note or icon near the Trip Planner indicating it will use Google Maps for directions.
- **Implementation complexity:** Low

### "Neighborhood Maps" and "Bus Connection Maps" dropdowns list 20+ options in no discernible order

- **Finding ID:** UX-NITA-009
- **Page or component:** `https://nita.illinois.gov/riders/how-to-ride`, "Neighborhood Maps" and "Bus Connection Maps" selectors
- **Priority:** Medium
- **Evidence:** Observed 2026-11-24 (Neighborhood Maps), confirmed again 2026-11-26 on the adjacent "Bus Connection Maps" dropdown. Both list 20+ options with no visible alphabetical or geographic order (e.g. Neighborhood Maps: "35th Lou Jones," "Cicero," "Western Avenue," "Wheaton"... — a mix with no pattern; Bus Connection Maps shares the same defect, confirmed after an earlier draft incorrectly cited it as a correctly-ordered counter-example). Screenshot: [`how-to-ride-neighborhood-maps-dropdown-unordered.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-24/how-to-ride-neighborhood-maps-dropdown-unordered.jpg).
- **Impact:** A rider looking for their own neighborhood's map, or the bus connections at a specific hub, has to read through the entire unsorted list rather than jumping to it, adding unnecessary effort to what should be a quick lookup. The lack of order in both dropdowns suggests a shared root cause (e.g., both pull from an unordered CMS field or upload order) rather than two independent oversights.
- **Recommendation:** Sort both lists alphabetically (or group them geographically, e.g., by county or direction from the city).
- **Implementation complexity:** Low

### Buttons give no visible hover feedback on desktop, unlike navigation links

- **Finding ID:** UX-NITA-013
- **Page or component:** Buttons site-wide (e.g., "Learn more," "Submit," "Apply now"), observed on the homepage and `/riders`
- **Priority:** Medium
- **Evidence:** Confirmed manually in a real desktop browser, 2026-11-24: primary navigation links show a clear color change on hover, but buttons show no visible hover state at all.
- **Impact:** On desktop, where hover is a meaningful signal, a visitor gets no visual confirmation that a button is interactive until they click it, while nearby nav links do give that signal — an inconsistent, if minor, cue about what responds to the mouse. Not applicable to mobile/touch, which has no true hover state.
- **Recommendation:** Add a hover state to buttons (e.g., a background or border color shift) consistent with the existing link hover treatment, scoped to desktop/pointer input.
- **Implementation complexity:** Low

### "Transit mode" sections have an oversized gap and misaligned columns between the photo row and the text row below it

- **Finding ID:** UX-NITA-020
- **Page or component:** Shared "transit mode" tabbed component (photo + intro paragraph, followed by a second row of two plain-text paragraphs) — confirmed on `https://nita.illinois.gov/riders/accessible-transit` ("Metra" tab) and `https://nita.illinois.gov/riders/how-to-ride` ("CTA Trains" tab)
- **Priority:** Medium
- **Scope:** Component (shared by at least two pages using the same tabbed transit-mode layout, not site-wide)
- **Evidence:** Observed 2026-11-26 at default desktop width and confirmed again at 1024px on Accessible transit. Each transit-mode tab has a photo (left) beside a heading/intro paragraph (right), followed by a second row of two plain-text paragraphs. Measuring via the DOM: the photo's bottom edge sits at y=316 (default width) / y=1036 (1024px), but the second-row left paragraph only starts at y=600 / y=1320 — an empty gap of 284px on the left column at both widths, because the photo and the first row's right-column text are different heights and the next row waits for the taller of the two. Separately, the right column is not vertically aligned with itself: the first row's heading/paragraph starts at x=569, but the second row's right paragraph starts at x=521 — a consistent 48px misalignment at both widths tested. Screenshot: [`accessible-transit-metra-layout-gap-misalignment.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-26/accessible-transit-metra-layout-gap-misalignment.jpg).

  **Confirmed on a 2nd page, `/riders/how-to-ride` ("CTA Trains" tab)**, at 1440px width: the same pattern, with different measurements — the photo's bottom edge sits at y=2011, but the second paragraph ("Aboard trains, maps are displayed above doorways...") only starts at y=2199, a 188px empty gap; the first paragraph starts at x=793, the second at x=729, a 64px misalignment. This confirms the defect is driven by the shared tabbed component, not specific to Accessible transit's content. Screenshot: [`how-to-ride-cta-trains-gap-misalignment.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-30/how-to-ride-cta-trains-gap-misalignment.jpg).
- **Impact:** The page reads as unbalanced and loosely assembled around this point — a large, unexplained blank area on one side, and the second row's columns not lining up with the first row's, drawing the eye to the misalignment rather than the content. This is a legibility/visual-hierarchy issue rather than a functional one, and now confirmed on two different pages that reuse this tabbed component, so it is a risk anywhere else the same component appears (e.g. the "Pace Buses" and "Metra Trains" tabs on How to ride, not individually measured).
- **Recommendation:** Give the first row (photo + intro) and the second row (two text columns) a shared grid so columns align consistently, and remove the dependency that makes the second row wait for the taller of the photo/intro-text before starting — for example by giving the second row its own top margin relative to the shorter of the two first-row columns, or using a CSS grid with explicit column tracks shared by both rows. Since this is a shared component, apply the fix once and audit every tab (CTA Buses, CTA Trains, Metra Trains, Pace Buses, and the Accessible transit tabs) for the same gap/misalignment.
- **Implementation complexity:** Low

### Footer contact icons shrink when their adjacent text wraps to more lines

- **Finding ID:** UX-NITA-014
- **Page or component:** Global footer, "Contact Information" phone-contact list, all pages (observed on `https://nita.illinois.gov/riders`)
- **Priority:** Medium
- **Evidence:** Confirmed and measured 2026-11-26, re-verified live at 768px: footer phone-icon size shrinks as its adjacent text wraps to more lines, instead of staying a fixed 24×24px. Not reproducible in English at this width (labels stay short enough to fit one line), but clearly reproducible in Polish, where longer translated labels wrap: a 1-line entry's icon renders at 24px, a 2-line entry's shrinks to 18px. Screenshots: [`riders-footer-polish-768px-full-context.png`](../../../evidence/ux/nita-illinois-gov/2026-11-26/riders-footer-polish-768px-full-context.png) (full footer, Polish, 768px), close-up [`riders-footer-polish-768px-icon-size-contrast.png`](../../../evidence/ux/nita-illinois-gov/2026-11-26/riders-footer-polish-768px-icon-size-contrast.png) (the top icon is visibly larger than the one below it).
- **Impact:** The footer's contact icons look inconsistent in size next to each other on every page, which is a small but visible polish issue in English and a more noticeable one in the site's other six languages, where it affects most or all of the four footer phone entries at once.
- **Recommendation:** Give the icon a fixed width and height (e.g., `width: 24px; height: 24px; flex-shrink: 0;`) independent of its container's height, so it no longer shrinks as the adjacent text wraps to more lines.
- **Implementation complexity:** Low

### Footer contact form's "Email" and "Home Phone" fields misalign when one label wraps to more lines than the other

- **Finding ID:** UX-NITA-016
- **Page or component:** Global footer, "We'd love to hear from you" contact form, "Email" / "Home Phone" field pair, all pages (observed on `https://nita.illinois.gov/riders`)
- **Priority:** Medium
- **Evidence:** Observed at 768px in a real browser, Polish and Tagalog; confirmed and measured 2026-11-26. "Email"/"Home Phone" labels have no fixed height, so one can wrap to more lines than the other — in Polish at 768px, "Telefon stacjonarny" wraps to 2 lines while "E-mail" stays on 1, pushing that input 24px lower and breaking the row's alignment. Not reproduced at widths where both labels happen to wrap the same way. Screenshots: [`riders-footer-form-polish-768px-full.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-26/riders-footer-form-polish-768px-full.jpg), close-up [`riders-footer-form-polish-768px-misaligned-closeup.png`](../../../evidence/ux/nita-illinois-gov/2026-11-26/riders-footer-form-polish-768px-misaligned-closeup.png).
- **Impact:** At specific viewport widths, in languages whose "Home Phone" label translates to more characters than "Email" (or vice versa), the two input fields visibly fall out of alignment with each other, reading as a layout bug in the site's own contact form, on every page.
- **Recommendation:** Give both label containers in the pair a shared fixed or minimum height (sized to the taller of the two across all supported languages, or using `align-items: end` on the row so both inputs align to the same baseline regardless of label line count) instead of letting each wrap independently.
- **Implementation complexity:** Low

### Contact page goes directly from heading to form, with no introductory copy

- **Finding ID:** UX-NITA-024
- **Page or component:** `https://nita.illinois.gov/contact`, page top (heading + form)
- **Priority:** Low
- **Evidence:** Observed on 2026-11-29 at desktop and at 375×812 (identical on both). Immediately below the "Contact" heading, the page presents the contact form (First Name / Last Name / Email / Home Phone / Address / City / State / Zip Code / Message) with no introductory sentence explaining what the form is for, who will respond, or when — unlike, for example, the My Transit Benefit "Sign Up to Start Saving" form seen elsewhere in this audit, which opens with "Want to know more about how our program can benefit you? Send us a message, and we'll guide you through the process." Screenshot: [`contact-no-intro-copy-before-form.jpg`](../../../evidence/ux/nita-illinois-gov/2026-11-29/contact-no-intro-copy-before-form.jpg).
- **Impact:** A visitor landing on the page NITA names specifically for contacting the agency is handed a long form with no framing — no sense of what submitting it does, who reads it, or how quickly they'll hear back. This is a minor but real gap in tone and clarity on a page whose whole purpose is to invite contact.
- **Recommendation:** Add one or two sentences above the form stating its purpose and what to expect (e.g., response time, which team handles general inquiries), consistent with the friendlier framing used on other NITA forms.
- **Implementation complexity:** Low

### Riders, the largest and most frequent audience, has no more visual weight than smaller institutional audiences

- **Finding ID:** UX-NITA-005
- **Page or component:** Global primary navigation and homepage, all pages (observed on homepage, `https://nita.illinois.gov/`)
- **Priority:** Low
- **Evidence:** NITA's site intentionally serves several distinct audiences, not one: riders, local governments, the public and press, and institutional users. The homepage's own "Quick Links" dropdown (`UX-NITA-004`) mixes institutional, employment, rider, and civic-governance destinations ([transit system context](../../transit-system-context.md)). Given this, a department-style navigation is defensible for a public authority with obligations to multiple constituencies — it's not simply disorganized. All seven categories carry equal visual weight. **To verify with the client:** this audit assumes Riders is the largest/most frequent audience (the one transactional, recurring-need one), but no traffic data was available in this audit's public-access scope to confirm it.
- **Impact:** If Riders is in fact the site's priority audience, as assumed above, a rider looking for fare or trip-planning information has no stronger visual cue to start at "Riders" than at any of the other six, equally weighted categories — adding friction to what would be the site's highest-priority task. If the client identifies a different priority audience, this finding's recommendation should be redirected to that audience's section instead.
- **Recommendation:** Confirm with the client which audience(s) the site should prioritize. If Riders is confirmed as the priority, keep the multi-audience navigation structure (it reflects real, distinct constituencies NITA is obligated to serve) but give Riders more visual prominence — for example through placement, a distinct style, or a dedicated homepage entry point (see `UX-NITA-004`) — without restructuring the full navigation or deprioritizing the institutional/compliance sections.
- **Implementation complexity:** Medium

### Site auto-translates based on browser language without the visitor choosing it

- **Finding ID:** UX-NITA-012
- **Page or component:** Global translation behavior, all pages (observed on `https://nita.illinois.gov/riders`)
- **Priority:** Low
- **Evidence:** Observed 2026-11-24: visiting the site in a browser configured for Tagalog loaded the page automatically translated to Tagalog ("Mga Rider," "Rehiyon," "Mga Komunidad") without the visitor selecting a language from the switcher. Screenshot: [`riders-logo-tiny-tagalog-chrome.webp`](../../../evidence/ux/nita-illinois-gov/2026-11-24/riders-logo-tiny-tagalog-chrome.webp).
- **Impact:** A visitor whose browser is configured for a non-English language is switched away from English automatically. Combined with the untranslated-content and layout gaps already found in `UX-NITA-001`, `002`, and `006`, an automatic switch into an incompletely-translated experience may be more disorienting than if the visitor had opted in deliberately via the visible language switcher.
- **Recommendation:** Confirm whether automatic language detection is an intended feature; if kept, ensure the automatically-selected language gets the same translation coverage as a manually-selected one (see `UX-NITA-002`), and consider showing a dismissible notice ("We've translated this page to Tagalog — switch back to English") so the change is not silent.
- **Implementation complexity:** Low

### Footer "nearest customer service location" sentence renders a stray duplicate comma in Spanish

- **Finding ID:** UX-NITA-015
- **Page or component:** Global footer, "Contact Information" block, all pages (observed on `https://nita.illinois.gov/riders`, Spanish)
- **Priority:** Low
- **Evidence:** Observed on 2026-11-26. In the site's source markup, the sentence "For the nearest customer service location, please call 312-913-3110." is split by a `<br>` tag in the middle ("For the nearest customer service location,<br>please call 312-913-3110."), which Weglot translates as two separate text segments. In Spanish this produces a visibly broken line: "Para conocer el centro de atención al cliente más cercano," on one line, then a new line starting with a stray, duplicated comma before "llame al 312-913-3110." Not present in Polish, where the same split renders correctly ("Aby znaleźć najbliższy punkt obsługi klienta, zadzwoń pod numer 312-913-3110."); other languages were not individually checked. Screenshot: [`riders-footer-spanish-duplicate-comma-linebreak.png`](../../../evidence/ux/nita-illinois-gov/2026-11-26/riders-footer-spanish-duplicate-comma-linebreak.png).
- **Impact:** Spanish-speaking visitors reading the footer's contact information see a sentence that visibly breaks mid-translation, undermining the polish and trustworthiness of the contact block on every page.
- **Recommendation:** Remove the mid-sentence `<br>` split (or restructure the source text so Weglot translates it as one continuous sentence) and spot-check the other five supported languages for the same artifact.
- **Implementation complexity:** Low

## Recommendation types and confirmations

Each recommendation is classified as **technical** (template, component, style, or CMS changes, usually made by the web developer), **editorial** (content and wording changes made by editors), or both. The last column lists what NITA, the web developer, or another owner should decide or confirm before acting. Changes to shared components should be tested in every language the switcher offers and at desktop, tablet, and mobile widths before they are published.

| Finding | Priority | Type | Confirm before acting |
| --- | --- | --- | --- |
| `UX-NITA-001` | High | Technical | None. Test the fix in every language offered and at tablet width. |
| `UX-NITA-006` | High | Technical | None. |
| `UX-NITA-011` | High | Technical | None. |
| `UX-NITA-010` | High | Technical | NITA communications and web developer: sticky tab headers or an accordion at tablet and mobile widths. Same component as `A11Y-NITA-019`. |
| `UX-NITA-017` | High | Technical | None. |
| `UX-NITA-018` | High | Technical | None. |
| `UX-NITA-019` | High | Technical | NITA communications: scrolling tables or restacked cards for the fare tables on small screens. |
| `UX-NITA-021` | High | Technical | None. |
| `UX-NITA-022` | High | Technical | NITA communications: the style of sub-page links in the menus. |
| `UX-NITA-023` | High | Technical | None. |
| `UX-NITA-029` | High | Technical | Safety program team: that the number accepts text messages. |
| `UX-NITA-025` | Medium | Technical and editorial | NITA communications: the subtitle text, or its removal. |
| `UX-NITA-026` | Medium | Technical | None. |
| `UX-NITA-027` | Medium | Technical and editorial | None. |
| `UX-NITA-028` | Medium | Technical | None. |
| `UX-NITA-002` | Medium | Technical | None. |
| `UX-NITA-003` | Medium | Editorial | NITA communications: the Polish term for “Riders”, ideally from a Polish speaker, and who reviews navigation terms in each language. |
| `UX-NITA-004` | Medium | Technical and editorial | NITA communications: the homepage entry points. NITA: whether to pursue a guided eligibility tool later. |
| `UX-NITA-007` | Medium | Technical | None. Make the change with the mobile menu fix in `A11Y-NITA-030`. |
| `UX-NITA-008` | Medium | Technical and editorial | NITA communications: the note that the Trip Planner uses Google Maps. |
| `UX-NITA-009` | Medium | Editorial | NITA: alphabetical order or a geographic grouping. |
| `UX-NITA-013` | Medium | Technical | NITA communications: the button hover style, consistent with links. |
| `UX-NITA-020` | Medium | Technical | None. |
| `UX-NITA-014` | Medium | Technical | None. |
| `UX-NITA-016` | Medium | Technical | None. |
| `UX-NITA-024` | Low | Editorial | NITA communications: the purpose of the form, who answers, and the expected response time. |
| `UX-NITA-005` | Low | Technical and editorial | NITA: which audience the website should prioritize, before any change. |
| `UX-NITA-012` | Low | Technical | NITA: whether automatic language detection is intended and, if it is kept, the wording of the notice. |
| `UX-NITA-015` | Low | Editorial | None. |

## Positive Observations

- The language switcher offers seven real, distinct languages (Spanish, Polish, Arabic, Chinese (Simplified), Tagalog, Urdu, Gujarati) in addition to English — a strong fit for the Chicago region's rider demographics. This makes the defects in `UX-NITA-001`, `002`, `003`, and `006` more consequential: the intent to serve these audiences is right, but execution gaps undermine it.
- Header, typography, color palette, and button styling are consistent between the homepage and the two inner pages spot-checked (`/riders`, `/riders/paying-for-your-ride`); hovering primary navigation links produces clear visual feedback (link color change).
- `/riders` already has a task-oriented "How to ride transit" tabbed section that models the kind of homepage entry point recommended in `UX-NITA-004` — a reusable pattern, not something to design from scratch.
- The hero carousel does not autoplay (confirmed by waiting 8 seconds with no change) and advances correctly via manual click on the indicator dots, so it does not create a "can't stop it" control problem.
- `/riders` is a strong model of task-oriented design: a tabbed "How to ride transit" section (Plan your trip / Pay for your ride / Free and discounted fare programs) with clear CTAs ("Find the cost of your trip"), consistent heading/body/image pattern per section, and a closing cross-link to My Transit Benefit. It adapts cleanly to Spanish (tab labels wrap to two lines without breaking layout), confirming the carousel overlap bug (`UX-NITA-001`) is isolated to the homepage hero component rather than a site-wide pattern. Its mobile layout is a vertical list rather than side-by-side tabs, but shares the tablet breakpoint's scrolling problem — see `UX-NITA-010`.

## Limitations

- `UX-NITA-005` assumes that riders are the website's priority audience, based on the nature of their needs (transactional and recurring), not on traffic data, which is outside the public-access scope. NITA should confirm which audience the website should prioritize before acting on it.
- The review applies heuristic evaluation to the agreed sample of 23 pages. It does not guarantee that every component on every page was checked against every heuristic.
- The footer contact form and the Contact page form were reviewed for labels and layout only. Submitting them would send a real message to NITA, so their validation and confirmation behavior was not seen.
- Observations first seen in screenshots were confirmed live, at the affected width, before being recorded.
- Some effects showed up in only one testing method at first: button hover states could be confirmed only in a real browser, and the undersized logo was seen in a real browser before it was reproduced in device emulation. The review used both methods.
- Chinese (Simplified) and Gujarati were not checked for the carousel overlap (`UX-NITA-001`), and Chinese, Tagalog, and Gujarati were not checked for the Polish mistranslation pattern (`UX-NITA-003`). Given the shared translation mechanism, similar issues are plausible there but not confirmed.
