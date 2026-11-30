# Accessibility Step 2 part A — rule-based scan (2026-11-30)

Automated WCAG 2.1 Level A and AA rule scan of the accessibility page sample and the agreed sweep, with live confirmation of every grouped violation. Plan: [accessibility work plan, Step 2 part A](../../../../docs/audit/01-accessibility-ada/accessibility-audit-plan.md#step-2--automated-and-scripted-checks).

## Method

- **Tools:** axe-core 4.14.1 through @axe-core/playwright 4.14.1 and Playwright 1.65.1, driving Google Chrome 158.0.8127.88 headless ([`tools/accessibility/axe-scan.mjs`](../../../../tools/accessibility/axe-scan.mjs)). Rule tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`. Each set's `run-meta--<mode>.json` records date, versions, and viewport.
- **Widths:** desktop 1280×800; mobile 375×812 (device emulation, touch, scale 2).
- **Load:** each page loaded until network idle (60 s limit), about one page per second. Three sweep URLs never reached network idle (`/saveada`, `/take-action`, `/take-action/`); they were rescanned the same day after the load event plus 5 seconds (`sweep-retry/`). `/take-action/` and `/take-action` return the same page and share one result file.
- **Sets** (URL lists built by [`select_urls.py`](select_urls.py) from the 2026-11-19 [`url-inventory.csv`](../../../crawls/screaming-frog/nita-illinois-gov/2026-11-19/url-inventory.csv)):

| Set | URLs | Widths | Folder |
| --- | --- | --- | --- |
| NITA sample (23-page UX scope plus one press release) | 24 ([`sample-nita.txt`](sample-nita.txt)) | desktop, mobile | `sample-nita/` |
| My Transit Benefit (whole website) | 4 ([`sample-mtb.txt`](sample-mtb.txt)) | desktop, mobile | `sample-mtb/` |
| NITA sweep: 53 core pages not in the sample, 10 blog posts (one per year from 2015, the 1970 placeholder post excluded), 10 press releases spread through the alphabetical list | 73 ([`sweep-nita.txt`](sweep-nita.txt)); 72 distinct pages | desktop | `sweep-nita/`, `sweep-retry/` |

- **Raw results:** the full axe result for each page and width is kept gzipped as `<set>/<page>--<mode>.json.gz` (compressed after the scan to keep the repository small; the per-set `axe-summary--<mode>.csv` files are the scan's own summaries).
- **Grouping:** [`group_results.py`](group_results.py) reads the gzipped results and writes [`nodes.csv`](nodes.csv) (one row per affected element) and [`rule-summary.csv`](rule-summary.csv) (pages and elements per rule and set; a target that repeats on many pages points to a shared component).
- **Live confirmation:** [`confirm_live.cjs`](confirm_live.cjs) reopened one page per violation group on 2026-11-30, recorded the element's HTML, computed colors and contrast, and accessible-name inputs, and saved element screenshots in [`live-confirmation/`](live-confirmation/) ([`confirmation.txt`](live-confirmation/confirmation.txt)). [`context_check.cjs`](context_check.cjs) recorded the visible text next to each unlabeled field and whether empty links are visible and focusable ([`context-check.txt`](live-confirmation/context-check.txt)).

## Results

Pages with at least one violation: NITA sample 21 of 24 (desktop and mobile); My Transit Benefit 4 of 4 (desktop) and 2 of 4 (mobile); NITA sweep 63 of 72.

### Violations, confirmed on live pages

| Group | Rule (WCAG) | Where | Live confirmation |
| --- | --- | --- | --- |
| Link and emphasis blue `#0a7fae` on the light-blue section background `#eff9fe`: 4.22:1, below 4.5:1 for text under 24 px (18.66 px bold) | `color-contrast` (1.4.3) | NITA: 18 of 24 sample pages, 59 of 72 sweep pages (breadcrumbs, links, bold text). My Transit Benefit: the current-page link in the header on 3 pages | `nita-breadcrumb`, `nita-bold-in-light-section`, `mtb-nav-link`. The same blue reaches 4.51:1 on white, so it fails only in the light-blue sections; `#0979a7` (about 5% darker) gives 4.57:1 there and 4.88:1 on white. |
| Other contrast failures | `color-contrast` (1.4.3) | NITA: `#0a7fae` on the dark-blue band `#00293a` on Ride Safe App, 3.38:1 (`nita-link-in-dark-section`); “News” breadcrumb `#6dcff6` on white on the CTA tag archive, 1.76:1 (`nita-tag-archive-news-link`); an inline `#3397ff` link pasted into one press release, 2.91:1 | Confirmed. `#6dcff6` on `#00293a` gives 8.64:1. |
| Breadcrumb list with a text node directly inside `<ul>` (“/ Access Program”) | `list` (1.3.1) | NITA: 18 of 24 sample pages, 54 of 72 sweep pages | `nita-breadcrumb`: `<ul class="text-lg lg:text-xl p-6 pt-10"> <li class="inline …"><a …>Riders</a></li> / Access Program </ul>` |
| Form fields with a visible label that is not programmatically associated | `label`, `select-name` (1.3.1, 4.1.2) | NITA: trip planner on How to ride and Getting to the Obama Presidential Center (“Starting Location” `<label for="saddr">` points to the field's `name`, not its `id="start"`; “Destination”, “Date”, and “Time” are `<span>` elements); four map selectors on How to ride with headings but no label; year filter on the blog, blog category, and press-release listings (“Filter news by year:” is a `<span>`). My Transit Benefit: savings calculator on Employees and Employers, labeled visually by H3 headings | `nita-trip-planner`, `nita-map-selects`, `nita-year-filter`, `mtb-calculator`; context in `context-check.txt` |
| Empty links in the tab order | `link-name` (2.4.4, 4.1.2) | NITA: `<a href="#">` inside the breadcrumb on How to ride (invisible, focusable); three empty, invisible document-card links on Section 5310 (`<!-- Document Footer start -->`); `<a><br></a>` pasted links on Grant support letters and the 2025 budget page | `nita-empty-link`, `nita-empty-document-link`; visibility and `tabIndex` in `context-check.txt` |
| Newsletter button: visible text “Subscribe”, accessible name “Submit” | `label-content-name-mismatch` (2.5.3) | NITA: blog article sidebar and the news and press-release listings (14 pages scanned) | `nita-newsletter-button` |
| Embedded Vimeo players without a title | `frame-title` (4.1.2) | NITA: Ride Safe App (2), Save ADA and Take action pages | `nita-vimeo-iframe` |
| Links inside a `<button>` in the header menu | `nested-interactive` (4.1.2) | My Transit Benefit: all 4 pages (3 menu items) | `mtb-menu-trigger`: `<button class="droptrigger" aria-expanded="false"> <a href=".../behind-the-benefits">Behind the Benefits</a> </button>`. Keyboard behavior checked in Step 2 part D. |

### Third-party content (recorded, not attributed to the websites' templates)

- **YouTube player internals** on four NITA pages (`button-name`, `aria-allowed-attr`, `aria-prohibited-attr` inside the embedded player). The embedding pages can set the iframe title, which they do; the player's internal markup belongs to YouTube.
- **ArcGIS Instant App** embedded on My Transit Benefit Employers: an image link with empty `alt` in the app header, an unfocusable scrolling panel at mobile width, and ARIA warnings. The map's text alternative and the mobile loading problem (`UX-MTB-001`) are assessed in Step 3.

### “Needs review” items (not violations; assessed in later parts)

| Item | Where | Assessed in |
| --- | --- | --- |
| Weglot language switcher: `aria-controls="language-list"` refers to a list that exists only when open | Every NITA page | Step 3 part A |
| Footer contact form fields have more than one label | 22 of 24 sample pages, 54 sweep pages | Step 3 part B |
| Contrast that axe cannot compute (text over images, gradients, or overlapping elements), including the Quick Links dropdown and hero headings | 13 sample pages (desktop), 26 sweep pages | Step 2 part C |
| Links distinguished from text only by color | 2 sample and 5 sweep pages | Step 2 part C |
| DataTables table on the Funding guide (cloned header and footer tables) | 1 sweep page | Step 3 part A |

## Limits

- Axe reports only what its rules cover; pages without violations are not considered accessible on that basis.
- Mobile results come from Chromium device emulation.
- One scan per page on 2026-11-30; content that changes (homepage announcements) may differ on another date.
