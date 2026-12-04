# Employers map recheck (2026-12-04)

Recheck made to reconcile `SEO-MTB-006` and `UX-MTB-001` (final review item `FR-03`). AI-assisted browser review in a Chromium-based browser with device emulation; the audit team reviews the results.

Page: <https://www.mytransitbenefit.com/employers>. Embedded app: `https://rtagis.maps.arcgis.com/apps/instant/basic/index.html?appid=b18cff481dfa491a86ddfb9af7eae3ad` (ArcGIS Instant App, “Basic”).

## Markup

The iframe has no `loading` attribute (`iframe.loading` is `auto`), so the browser loads it with the page. It sits in an `.embed-container` with `padding-bottom: 80%`, so its height is 80% of its width. The same markup was saved on 2026-11-24 (`evidence/public-technical/2026-11-24/rendered-review/raw-html/www-mytransitbenefit-com-employers.html`, line 404).

## Results

| Viewport | Embed size | What is shown | Screenshot |
| --- | --- | --- | --- |
| 375×812 | 327×262 px | The app loads: its header (“Transit Benefit Fare Program”) and the “Find address or place” search box appear inside the embed. The app's description panel fills the whole embed, the search box sits on top of its text, and the map is not visible. No close control was visible inside the embed. | [`employers-map-embed-375px-description-panel.jpg`](employers-map-embed-375px-description-panel.jpg) |
| 375×812, app opened on its own | full screen | The map renders; the description is a panel at the bottom with a close button (×). | [`arcgis-app-standalone-375x812.jpg`](arcgis-app-standalone-375x812.jpg) |
| 1280×800 | 1217×974 px | The map renders; the description is a small box in the lower-right corner. | [`employers-map-embed-1280px.jpg`](employers-map-embed-1280px.jpg) |

The text in the panel comes from the app, not from the page: it reads “inside the six-county **RTA** region will be required to offer employees this program. See if your employer qualifies using this map.”, while the page paragraph reads “in the six-county **NITA** region”.

The parent page's Resource Timing records the iframe request to `rtagis.maps.arcgis.com` at 375 px. The app's own requests are made inside the cross-origin frame and are not listed by the parent page.

## Conclusion

- `SEO-MTB-006` is consistent with this check: the map is loaded with the page, at every width.
- In `UX-MTB-001`, the observation (no usable map at mobile width, text under the search box) is confirmed, but the cause is different: the app loads, and at the embed's mobile height (262 px) its description panel covers the map. The text is not the page's paragraph showing through, and there is no lazy-load condition to remove.
