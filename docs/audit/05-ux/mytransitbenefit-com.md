# User Experience (UX) — mytransitbenefit.com

## Assessment Scope

- **Website:** mytransitbenefit.com
- **Review date:** 2026-11-29 (one incidental finding only; full review not started)
- **Pages, templates, or journeys reviewed:** All 4 known pages, full heuristic pass (desktop, 360×740 mobile; selected widths 500-1024px for the hero-caption defect) — Homepage (`/`), I'm an Employer (`/employers`), I'm an Employee (`/employees`), Behind the Benefits (`/behind-the-benefits`)
- **Methods and tools:** Manual heuristic walkthrough (Nielsen's 10 usability heuristics) in a desktop browser and at 360×740 mobile (Chrome DevTools device emulation); DOM/network inspection for the hero-caption and map-embed defects; live interaction testing of both savings calculators

## Summary

The first full pass of this site closed all 4 known pages. Two findings started this (`UX-MTB-001`, the Employers map embed; `UX-MTB-002`, the hero caption, found on 3 of 4 pages) came from the reviewer cross-checking earlier NITA evidence and screenshots; completing the pass surfaced two more: `UX-MTB-003`, a data error in the Employee Savings Calculator that shows a lower tax rate for a higher income bracket, and `UX-MTB-004`, mixed "RTA"/"NITA" branding on the one physical card product (a redesign is already noted as planned on the page itself). The reviewer then flagged a 5th, site-wide issue: `UX-MTB-005`, this site has no language switcher or translated version at all, unlike nita.illinois.gov. No page-verification table exists yet for this site in `docs/internal-ux-review-log.md`'s style — see that file for who found/confirmed each finding.

## Findings

Ordered by priority, then by user or business impact.

### Site has no language switcher at all, unlike nita.illinois.gov

- **Finding ID:** UX-MTB-005
- **Page or component:** Site-wide (shared header component, all 4 known pages)
- **Priority:** High
- **Evidence:** Flagged by the reviewer, confirmed 2026-11-29. Checked the DOM for any translation mechanism: no Weglot script (the tool nita.illinois.gov uses), no `[hreflang]` links, no visible language-selector element anywhere in the header, footer, or page content, and `<html lang="en">` with no alternate-language version at any URL. This is the same NITA agency's own benefits program, aimed at employers and employees across the same six-county region that nita.illinois.gov explicitly serves in 7 languages (Spanish, Polish, Arabic, Chinese Simplified, Tagalog, Urdu, Gujarati) — noted as a strength of that site in this same audit (see nita-illinois-gov.md Positive Observations).
- **Impact:** An employee whose employer offers this pre-tax transit benefit, but who does not read English comfortably, has no way to learn what the program is, how much they could save, or how to ask their employer to enroll — the entire informational and sign-up site is a single-language barrier to a benefit that could meaningfully reduce their commuting costs. This is a larger gap than a translation-quality issue found elsewhere in this audit (e.g. `UX-NITA-001`-`006`): there, the content exists in multiple languages with defects; here, there is no non-English version at all.
- **Recommendation:** Evaluate adding the same translation mechanism nita.illinois.gov uses (or an equivalent) to mytransitbenefit.com, prioritized by the languages most common among the region's workforce. At minimum, confirm with the client whether this is an intentional scope decision (e.g., employer-facing content assumed English-fluent) or an oversight, since the employee-facing pages (`/employees`, the homepage) serve the same multilingual population as nita.illinois.gov.
- **Implementation complexity:** High (adding a sitewide translation layer, or integrating an existing one, to a second site)

### Embedded ArcGIS map never loads at mobile width, leaving a text-filled empty box

- **Finding ID:** UX-MTB-001
- **Page or component:** `https://www.mytransitbenefit.com/employers`, "Transit Benefit Fare Program" map embed (below "New law requires employers to offer transit benefits")
- **Priority:** Medium
- **Evidence:** Flagged by the reviewer at 375×812; confirmed in this audit on 2026-11-29. The embed is an `<iframe>` pointing to an ArcGIS Instant App (`https://rtagis.maps.arcgis.com/apps/instant/basic/index.html?appid=...`) with a valid, correctly-sized bounding box (327×262px). However, a full network request log of the page load shows the iframe's request is never made at all — no request to `arcgis.com` appears, on first load or after scrolling the embed into view and waiting. With the map never rendering, the surrounding paragraph text ("...or part-time employees located within a mile of fixed-route transit service inside the six-county RTA region will be required to offer employees this program. See if your employer qualifies using this map...") visually shows through inside the empty widget box, overlapping the "Find address or place" search field — reproduced consistently across page reloads, not a one-time timing artifact. Confirmed working correctly at desktop width (~800px) in this same audit on 2026-11-26, so the failure is width- or breakpoint-specific, not a broken embed outright. Independently reconfirmed by the reviewer on 2026-11-29 with his own screenshot showing the identical text-bleed pattern. Screenshots: [`employers-map-widget-text-bleed-mobile-reviewer.png`](../../../evidence/ux/mytransitbenefit-com/2026-11-29/employers-map-widget-text-bleed-mobile-reviewer.png) (reviewer's capture), [`employers-map-widget-text-bleed-mobile.jpg`](../../../evidence/ux/mytransitbenefit-com/2026-11-29/employers-map-widget-text-bleed-mobile.jpg) (reproduced in this audit).
- **Impact:** A mobile visitor — plausibly the majority on this page, an employer checking "whether their company qualifies" under the new law — cannot see the eligibility map at all, only an unreadable overlap of search-box placeholder and body text. The page's own call to action ("See if your employer qualifies using this map") is unusable on mobile, for the one interactive tool the page offers.
- **Recommendation:** Confirm with the ArcGIS Instant App provider whether the embed has a minimum-width requirement or a lazy-load condition that fails to trigger inside this page's layout at mobile breakpoints; if so, either load the iframe unconditionally (remove the lazy-load gate) or switch to a static map image with a link to the full interactive version at narrow widths.
- **Implementation complexity:** Medium

### Homepage hero caption becomes unreadable at a mid-width range (~861-1023px)

- **Finding ID:** UX-MTB-002
- **Page or component:** Shared hero-photo-caption component — confirmed on 3 of this site's 4 known pages: `https://www.mytransitbenefit.com/` (homepage, caption "Discover the Future of Commuting in Chicagoland!"), `https://www.mytransitbenefit.com/employers` ("Commuting Made Easy for Your Employees!"), and `https://www.mytransitbenefit.com/employees` ("Simplify Your Commute and Save Big!"); the 4th page ("Behind the Benefits") not yet checked
- **Priority:** Medium
- **Evidence:** Flagged by the reviewer, who tested across several widths and pinned down where it breaks. Confirmed in this audit via the DOM: the caption is white text (`text-white`) with a transparent background of its own — it's only readable because it normally sits inside a dark-navy band that wraps the hero photo. The photo's wrapping container has a responsive fixed height (`h-[300px] md:h-[475px] lg:h-[600px]`), but the caption's vertical offset only has two breakpoint values (`mt-[150px] lg:mt-[275px]`, no `md:` value) — so between the `md` and `lg` breakpoints, the container has already grown to 475px but the caption's offset hasn't adjusted, and the caption is pushed below the dark band into the page's plain light background, where white text is nearly invisible. Measured precisely: fits at 768px and 860px (caption 3px inside the dark band), overflows by 26px at 919px, still broken at 960px (reviewer's screenshot), fits again at 1024px (the `lg` breakpoint, where `mt-[275px]` applies to the now-600px-tall container). The defect's exact range on the homepage is **862px to 1023px** — a common range for small laptops, tablets in landscape, and browser windows that aren't maximized. Screenshots: [`home-caption-visible-859px.webp`](../../../evidence/ux/mytransitbenefit-com/2026-11-29/home-caption-visible-859px.webp) (859px, readable), [`home-caption-invisible-919px.webp`](../../../evidence/ux/mytransitbenefit-com/2026-11-29/home-caption-invisible-919px.webp) (919px, reviewer's capture), [`home-caption-invisible-960px-reproduced.jpg`](../../../evidence/ux/mytransitbenefit-com/2026-11-29/home-caption-invisible-960px-reproduced.jpg) (960px, reproduced in this audit).

  **Also confirmed on `/employers` (2026-11-29)**, flagged by the reviewer and reproduced: same component and root cause, but a different affected range — **531px to 767px** — because this page's longer, two-line caption ("Commuting Made Easy for Your Employees!") needs more vertical space than the homepage's, so it already overflows the 300px mobile-height container below the `md` breakpoint, not only between `md` and `lg`. Measured: fits at 500px (0.4px to spare) and at 768px (-49px, comfortably inside), overflows at 531px (16px), 650px (75px), and 767px (133px, the worst point just before the `md` breakpoint fixes it). Screenshot: [`employers-caption-overlap-reviewer.png`](../../../evidence/ux/mytransitbenefit-com/2026-11-29/employers-caption-overlap-reviewer.png). This confirms the defect is driven by content length interacting with the same missing `md:` breakpoint, not a one-page fluke — any page using this component with a long enough caption is at risk, at whatever width range its specific caption length pushes it past the container's current-tier height.

  **Also confirmed, tallied only:** `/employees` ("Simplify Your Commute and Save Big!" — 75px overflow at 650px, same magnitude as `/employers` at the same width; flagged by the reviewer, 2026-11-29).

### Employee Savings Calculator shows a lower tax rate and smaller savings for a higher income bracket

- **Finding ID:** UX-MTB-003
- **Page or component:** `https://www.mytransitbenefit.com/employees`, "Employee Savings Calculator"
- **Priority:** Medium
- **Evidence:** Found 2026-11-29 while completing a full heuristic pass of this page (testing the calculator's interactivity). The "Average Annual Salary Range" dropdown's underlying values are not monotonically increasing: `$0-11,600`→10, `$11,601-47,150`→12, `$47,151-100,525`→**22**, `$100,526-191,950`→**17.8**, `$191,951-243,725`→25.8, `$243,726-609,350`→28.8, `$609,351+`→30.8 — the bracket immediately above `$47,151-100,525` drops from 22 to 17.8 instead of continuing to increase. This is not just a cosmetic data quirk: tested live with $200/month in transportation expenses, selecting `$47,151-100,525` (the lower bracket) shows "Estimated Total Tax Rate: 34.65%" and a savings estimate of $69.30/month; selecting `$100,526-191,950` (the next bracket up) shows "Estimated Total Tax Rate: 30.45%" and $60.90/month — a visitor who earns more sees a *lower* estimated tax rate and *smaller* savings than one who earns less. Screenshots: [`employee-calculator-lower-bracket-34pct.jpg`](../../../evidence/ux/mytransitbenefit-com/2026-11-29/employee-calculator-lower-bracket-34pct.jpg), [`employee-calculator-higher-bracket-30pct.jpg`](../../../evidence/ux/mytransitbenefit-com/2026-11-29/employee-calculator-higher-bracket-30pct.jpg).
- **Impact:** This is a self-service financial estimation tool whose entire purpose is to show a visitor what they'd save; for anyone in the `$100,526-$191,950` income bracket specifically, it understates their benefit relative to a lower-earning peer, which could make the program look less valuable than it actually is for exactly the employees a company might most want to enroll. It also undermines trust in the tool generally — a visitor who happens to compare two brackets (as this audit did) will notice the inconsistency and may question every other figure on the page.
- **Recommendation:** Correct the `$100,526-191,950` bracket's underlying tax-rate value so the sequence increases monotonically with income, consistent with the other six brackets (the value should sit between 22 and 25.8, not below the bracket beneath it). Spot-check the Employer Savings Calculator's own rate table for the same kind of error while making this fix.
- **Implementation complexity:** Low
- **Impact:** A visitor browsing the homepage at a very common range of in-between window widths sees a caption that is present in the markup but effectively invisible — white text on a near-white background — directly below the site's main hero photo, the first thing most visitors see. It doesn't block any task, but it's a visible polish defect on the homepage, in a width range wide enough to affect a meaningful share of real desktop and tablet traffic.
- **Recommendation:** Add the missing `md:mt-[...]` value to the caption's offset so it tracks the same breakpoints as the photo container's height (e.g. `mt-[150px] md:mt-[220px] lg:mt-[275px]`, tuned to keep the caption inside the dark band at every breakpoint), or restructure the caption to be positioned relative to the bottom of the dark band (e.g. `bottom-0` within a `relative` wrapper) instead of a fixed top offset, so it can't drift outside the band regardless of breakpoint.
- **Implementation complexity:** Low

### Prepaid card product mixes "RTA" and "NITA" branding, including within the same sentence

- **Finding ID:** UX-MTB-004
- **Page or component:** `https://www.mytransitbenefit.com/behind-the-benefits`, "The RTA/NITA Transit Benefit Prepaid Mastercard®" product section
- **Priority:** Low
- **Evidence:** Found 2026-11-29 during a full heuristic pass. The visible `<h2>` heading itself reads "The RTA/NITA Transit Benefit Prepaid Mastercard®" (mixing both names with a slash), the card artwork shown twice on the page displays only the old "rta" logo, and the body copy switches names mid-paragraph: "The RTA Transit Benefit Prepaid Mastercard (RTA Transit Benefit Card) is a reloadable prepaid card... Employees can use the **NITA** Transit Benefit Card at a station sales window..." — the same physical card is called the "RTA" card and the "NITA" card within one paragraph. The page already carries an italic "Card Redesign Coming Soon" note directly under "Product Details," so the team is aware a redesign is planned; this finding records the current state and the vague timing of that note. Screenshots: [`behind-the-benefits-rta-card-name.jpg`](../../../evidence/ux/mytransitbenefit-com/2026-11-29/behind-the-benefits-rta-card-name.jpg), [`behind-the-benefits-rta-nita-mixed-body-copy.jpg`](../../../evidence/ux/mytransitbenefit-com/2026-11-29/behind-the-benefits-rta-nita-mixed-body-copy.jpg).
- **Impact:** A visitor reading about the one physical card product in the program sees it referred to by two different organization names in the same breath, which can read as confusing or untrustworthy for a real financial product (a prepaid Mastercard), even though a fix is already planned. "Card Redesign Coming Soon" gives no indication of timeframe, so a visitor (or an internal stakeholder checking progress) has no way to know whether to expect it this month or next year.
- **Recommendation:** Since a redesign is already planned, use this as supporting documentation for that effort's scope (heading, card artwork, and body copy all need the name fixed, not just one of the three). Separately, consider whether "Coming Soon" should carry an approximate timeframe or be removed until the redesign is closer to shipping.
- **Implementation complexity:** Low (content/copy fix); redesign itself already in progress per the page's own note

Use this format for each new finding. Order findings by priority, then by user or business impact.

```markdown
### [Short finding title]

- **Finding ID:** UX-MTB-[NUMBER]
- **Page or component:** [Page name and URL, if available]
- **Priority:** Critical / High / Medium / Low
- **Evidence:** [What was observed, how it was checked, and a link or screenshot reference]
- **Impact:** [Who is affected and what task, understanding, or outcome is hindered]
- **Recommendation:** [A concrete action that addresses the observed issue]
- **Implementation complexity:** Low / Medium / High
- **Related standard:** [When applicable]
```

## Positive Observations

- Both savings calculators (Employer and Employee) update their output live as values are entered, with no page reload — a responsive, low-friction interaction pattern.
- The mobile navigation menu covers the full viewport height with no gap, unlike the equivalent component on nita.illinois.gov (`UX-NITA-007`).
- The "Recent News" links to rtachicago.org correctly redirect to the current nita.illinois.gov URLs; an extra redirect hop, but not a broken or dead link for the visitor.
- Forms, footer, and partner-agency logos (NITA, CTA, Metra, Pace, Chicago Water Taxi, Amtrak) are consistent across all 4 pages.

## Limitations

- This is a first pass across all 4 known pages of the site, not an exhaustive review — it follows the same heuristic walkthrough method used for nita.illinois.gov, but has not yet been cross-checked by a second reviewer the way the NITA findings were.
- Two stale `sr-only` (screen-reader-only) accessibility labels were noticed in passing — the site logo's accessible name reads "Regional Transportation Authority" and the footer social icons' accessible names read "RTA on Facebook" etc. — but these are not visible to sighted users and sit closer to the Accessibility section's scope (accurate accessible names) than a UX finding; not logged as a separate UX finding here.
- The Employer/Employee login flows (behind authentication) were not assessed — out of this audit's public-access scope. Language switching was assessed and is covered by `UX-MTB-005` (no switcher exists site-wide).
