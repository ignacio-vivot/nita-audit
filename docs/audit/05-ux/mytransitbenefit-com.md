# User Experience (UX) — mytransitbenefit.com

## Assessment Scope

- **Website:** mytransitbenefit.com
- **Review date:** 2026-11-29 (one incidental finding only; full review not started)
- **Pages, templates, or journeys reviewed:** `https://www.mytransitbenefit.com/employers` (partial, mobile width only — the specific issue below)
- **Methods and tools:** Manual check at 375×812 (Chrome DevTools device emulation), DOM/network inspection

## Summary

_Audit not started._ One finding (`UX-MTB-001`) was recorded incidentally while the reviewer was cross-checking NITA UX evidence that referenced this page; it does not reflect a full review of this site.

## Findings

Ordered by priority, then by user or business impact.

### Embedded ArcGIS map never loads at mobile width, leaving a text-filled empty box

- **Finding ID:** UX-MTB-001
- **Page or component:** `https://www.mytransitbenefit.com/employers`, "Transit Benefit Fare Program" map embed (below "New law requires employers to offer transit benefits")
- **Priority:** Medium
- **Evidence:** Flagged by the reviewer at 375×812; confirmed in this audit on 2026-11-29. The embed is an `<iframe>` pointing to an ArcGIS Instant App (`https://rtagis.maps.arcgis.com/apps/instant/basic/index.html?appid=...`) with a valid, correctly-sized bounding box (327×262px). However, a full network request log of the page load shows the iframe's request is never made at all — no request to `arcgis.com` appears, on first load or after scrolling the embed into view and waiting. With the map never rendering, the surrounding paragraph text ("...or part-time employees located within a mile of fixed-route transit service inside the six-county RTA region will be required to offer employees this program. See if your employer qualifies using this map...") visually shows through inside the empty widget box, overlapping the "Find address or place" search field — reproduced consistently across page reloads, not a one-time timing artifact. Confirmed working correctly at desktop width (~800px) in this same audit on 2026-11-26, so the failure is width- or breakpoint-specific, not a broken embed outright. Screenshots: [`employers-map-widget-text-bleed-mobile-reviewer.png`](../../../evidence/ux/mytransitbenefit-com/2026-11-29/employers-map-widget-text-bleed-mobile-reviewer.png) (reviewer's capture), [`employers-map-widget-text-bleed-mobile.jpg`](../../../evidence/ux/mytransitbenefit-com/2026-11-29/employers-map-widget-text-bleed-mobile.jpg) (reproduced in this audit).
- **Impact:** A mobile visitor — plausibly the majority on this page, an employer checking "whether their company qualifies" under the new law — cannot see the eligibility map at all, only an unreadable overlap of search-box placeholder and body text. The page's own call to action ("See if your employer qualifies using this map") is unusable on mobile, for the one interactive tool the page offers.
- **Recommendation:** Confirm with the ArcGIS Instant App provider whether the embed has a minimum-width requirement or a lazy-load condition that fails to trigger inside this page's layout at mobile breakpoints; if so, either load the iframe unconditionally (remove the lazy-load gate) or switch to a static map image with a link to the full interactive version at narrow widths.
- **Implementation complexity:** Medium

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
