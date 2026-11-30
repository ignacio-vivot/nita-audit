# User Experience (UX) — mytransitbenefit.com

## Assessment Scope

- **Website:** mytransitbenefit.com
- **Review date:** 2026-11-29 (one incidental finding only; full review not started)
- **Pages, templates, or journeys reviewed:** `https://www.mytransitbenefit.com/employers` (partial, mobile width only); `https://www.mytransitbenefit.com/` homepage (partial, hero caption only) — see each finding below for exact scope
- **Methods and tools:** Manual checks at 375×812 and at several widths between 768-1024px (Chrome DevTools device emulation), DOM/network inspection

## Summary

_Audit not started._ Two findings (`UX-MTB-001`, `UX-MTB-002`) were recorded incidentally while the reviewer was cross-checking NITA UX evidence and screenshots; neither reflects a full review of this site.

## Findings

Ordered by priority, then by user or business impact.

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
- **Impact:** A visitor browsing the homepage at a very common range of in-between window widths sees a caption that is present in the markup but effectively invisible — white text on a near-white background — directly below the site's main hero photo, the first thing most visitors see. It doesn't block any task, but it's a visible polish defect on the homepage, in a width range wide enough to affect a meaningful share of real desktop and tablet traffic.
- **Recommendation:** Add the missing `md:mt-[...]` value to the caption's offset so it tracks the same breakpoints as the photo container's height (e.g. `mt-[150px] md:mt-[220px] lg:mt-[275px]`, tuned to keep the caption inside the dark band at every breakpoint), or restructure the caption to be positioned relative to the bottom of the dark band (e.g. `bottom-0` within a `relative` wrapper) instead of a fixed top offset, so it can't drift outside the band regardless of breakpoint.
- **Implementation complexity:** Low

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

_To be recorded during the audit, if applicable._

## Limitations

_To be recorded during the audit._
