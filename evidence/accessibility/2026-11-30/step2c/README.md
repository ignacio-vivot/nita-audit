# Accessibility Step 2 part C — visual adaptation (2026-11-30)

Reflow, resize, text spacing, orientation, contrast of text over images and gradients, non-text contrast, use of color for links, and images of text, on the 28 sample pages (24 NITA, 4 My Transit Benefit), plus a contrast check of every blog tag archive. Plan: [accessibility work plan, Step 2 part C](../../../../docs/audit/01-accessibility-ada/accessibility-audit-plan.md#step-2--automated-and-scripted-checks).

All checks ran on 2026-11-30 in Google Chrome 158.0.8127.88 through Playwright 1.65.1.

## Method

### Visual adaptation: [`visual_check.cjs`](visual_check.cjs), summarized by [`summarize_visual.py`](summarize_visual.py) into [`visual-summary.csv`](visual-summary.csv)

Each page is loaded in five conditions:

| Condition | Setup | Criterion |
| --- | --- | --- |
| `base` | 1280×800 | Reference |
| `zoom200` | 640×400 at device scale 2, the CSS equivalent of 200% browser zoom on a 1280×800 window | 1.4.4 |
| `reflow320` | 320×640 desktop browser, the equivalent of 400% zoom on a 1280 px window | 1.4.10 |
| `spacing` | 1280×800 with the WCAG text-spacing values injected (line height 1.5, paragraph spacing 2em, letter spacing 0.12em, word spacing 0.16em) | 1.4.12 |
| `landscape` | 812×375 phone emulation | 1.3.4 |

What the script records in each condition:
- the rendered page width, measured against the configured width;
- the elements that extend past the right edge, and whether they sit in a scrollable container or are cut off by an `overflow: hidden` container;
- text containers whose content is hidden by `overflow: hidden`;
- CSS rules that depend on orientation.

The first run measured overflow against `window.innerWidth`. Chrome's phone emulation widens that value to the content width (336 at 320), which hid the overflow, so the measurement was corrected and the run repeated. Results are in `results/` (one JSON file per page).

Screenshots:
- Full-page screenshots are kept in `screenshots/` (downscaled) for each page and condition with a problem other than the site-wide footer row.
- Targeted crops (`screenshots/crop-*.png`, from [`crops.cjs`](crops.cjs)) show each confirmed problem.

### Contrast over images, gradients, and overlapping elements

- [`contrast_capture.cjs`](contrast_capture.cjs) takes the 162 contrast cases axe-core could not decide in Step 2 part A, plus two added cases: the My Transit Benefit hero caption at 900 px (`UX-MTB-002`) and the NITA homepage carousel heading.
- For each case it screenshots the element as shown, then again with its text made transparent (`contrast/<id>-fg.png`, `-bg.png`; cases in [`contrast-cases.json`](contrast-cases.json)).
- [`contrast_pixels.py`](contrast_pixels.py) decodes the background screenshot and computes the contrast between the text color and every background pixel ([`contrast-results.csv`](contrast-results.csv)). For each case it reports the ratio at the 5th percentile (where the text is hardest to read) and the median.
- Text shadows are not modeled.
- Select menus come out as “partial” because their border and arrow pixels are inside the element box. Their median ratio passes, and they are treated as passing.

### Other checks

- **Tag archives:** [`tag_archives_check.cjs`](tag_archives_check.cjs) measured the H1 color and its background on all 78 tag archives in the 2026-11-19 baseline ([`tag-archives.txt`](tag-archives.txt), [`tag-archives.csv`](tag-archives.csv)). Axe-core was also run on three more archives (Metra, Pace, Accessibility; `tag-archive-axe/`). [`tag_archive_view.cjs`](tag_archive_view.cjs) saved what the CTA archive shows (`screenshots/tag-archive-cta--*.jpg`).
- **Typed text:** [`input_text_check.cjs`](input_text_check.cjs) typed sample text into the blog newsletter fields, without submitting, and screenshotted the Ride Safe App hero ([`input-text-check.txt`](input-text-check.txt), `screenshots/newsletter-typed.png`, `screenshots/ride-safe-hero--desktop.jpg`).
- **Non-text contrast and links:** [`nontext_links.cjs`](nontext_links.cjs) recorded the following ([`nontext.csv`](nontext.csv), [`links-in-text.csv`](links-in-text.csv)):
  - form control borders against their background (1.4.11);
  - for links inside paragraphs and list items, whether they are underlined and their contrast with the surrounding text (1.4.1).
- **Carousel controls:** [`carousel_dots.cjs`](carousel_dots.cjs) and the raw HTML show that the homepage carousel controls are `<li>` elements in `#dot-navigation` with no role, name, or keyboard focus. Their operation is tested in Step 2 part D.
- **Images of text:** [`images_sheet.cjs`](images_sheet.cjs) collected the 131 unique content images on the sample pages into contact sheets for visual review ([`images.csv`](images.csv), `images-sheet-1.png` to `-6.png`).

## Results

### Issues confirmed

| Topic | Result | Criteria |
| --- | --- | --- |
| Tag archives: text invisible | The H1 “Connections Blog” is white (`#ffffff`) on the white page background (1:1) on all 78 tag archives. On the CTA, Metra, Pace, and Accessibility archives, axe-core finds 40 text elements at 1:1 on each page: the breadcrumb, including the tag name, the H1, and every post title, excerpt, and date, and “Next Page”. Only the post photos are visible. | 1.4.3 |
| Newsletter fields: typed text invisible | In the newsletter sign-up on blog articles and the news and press-release listings, the email, first-name, and last-name fields have white text on a white field (1:1); text typed into them cannot be seen. | 1.4.3 |
| Content cut off at 320 px or 200% zoom | Containers with `overflow: hidden` cut off content with no way to scroll to it: <br>• Maintaining and improving the system: capital program tables lose the 2030, 2031, and Total columns at 200% zoom (383 px hidden) and more at 320 px (703 px). <br>• Access to Transit: the Project Description column of the projects table (226 px at 320). <br>• Community Planning: 99 px. <br>• Contact: 190 px. <br>• 2027 budget: highlights layout table and steps, 14–28 px. <br>• Accessible transit: 18 px. <br>Ride Safe App: the 72 px H1 is cut off at 320 px (“somethin”, “discreetl”; `crop-ride-safe-hero--reflow320.png`, `UX-NITA-023`), and report-type lists in a layout table widen the page to 391 px. Fare tables on Paying for your ride widen the page instead of scrolling inside a container; they are data tables, which the reflow criterion exempts (`SEO-NITA-022`, `UX-NITA-019`). | 1.4.10, 1.4.4 |
| Footer social links | The row of social-media icons in the footer is wider than the screen. Every NITA page scrolls sideways at 320 px (page 336 px wide) and at 812 px landscape (867 px, together with the language switcher); the TikTok icon is cut off at the right edge. | 1.4.10 |
| Intro banner with text spacing | With the WCAG text-spacing values, the fixed-height intro banner hides 48–316 px of text on 10 of the 24 NITA pages, including How to ride, the 2027 budget, and Maintaining and improving the system, where nothing is hidden at default spacing; on the other 7 it already hides text at default spacing (`UX-NITA-018`). | 1.4.12 |
| Ride Safe App hero gradient | Text over the lighter part of the hero's dark-to-light gradient: “One free app and one text number…” 4.36:1 (median, desktop); “Text 312.313.9015” button label 3.41:1; “Public Safety” breadcrumb link (`#0a7fae`) 2.77–3.05:1. Minimum 4.5:1. | 1.4.3 |
| My Transit Benefit hero caption | At 900 px the white caption loses its dark band: 31.6% of the background behind it is below 4.5:1, and the worst 5% is 1.07:1 (`UX-MTB-002`). | 1.4.3 |

### No issue observed (within the sample)

- **Orientation (1.3.4):** no orientation-dependent CSS and no “rotate your device” message; pages work in landscape apart from the footer overflow above.
- **Resize text (1.4.4):** at 200% zoom only the capital program tables lose content (above); no other clipping or overlap was detected.
- **Contrast over images:** of the remaining cases, 49 pass, including the homepage carousel heading (14.26:1), the Ride Safe heading, and the board member cards. The 4.5:1 failures on solid backgrounds are in Step 2 part A (`A11Y-NITA-002`).
- **Non-text contrast (1.4.11):** every form field boundary reaches at least 3:1 against its background (footer fields 15.24:1, trip planner 14.26:1, My Transit Benefit fields 5.94:1, calculator fields via a black ring). Focus indicators are checked in Step 2 part D.
- **Use of color for links (1.4.1):** NITA links in body text are bold and 3.38:1 against the body text. A few links are styled exactly like the text around them (the reCAPTCHA notice links, the Ride Safe app-store links, the “investor relations” link on About NITA). That is not a use of color, so it is recorded as an observation, not a 1.4.1 failure.
- **Images of text (1.4.5):** the only images containing text are logos, photos of the program cards, and the Ride Safe phone graphic, whose message is repeated in the page heading. Several alternative texts are file names or surnames only (for example “Atkins 2”, “Williams preferred”, “22 RTA 1234”); they are assessed under 1.1.1 in Step 3 part C with `SEO-NITA-017`.
- **My Transit Benefit reflow:** pages are 325 px wide at 320 because of one unbroken string in the dark section (“Employers/Employees”); no content is cut off. Negligible; no finding.

## Limits

- Browser zoom is reproduced by changing the viewport and device scale, which matches how Chrome lays out a zoomed page but not every browser.
- Clipping and overflow detection looks for `overflow: hidden` containers and elements past the viewport. It misses text that overflows its own element when the element itself fits (the Ride Safe H1 at 320 px was found in the screenshots, not by the script), and overlapping text that is not clipped. Targeted crops of every confirmed problem were reviewed, but the full-page screenshots were not reviewed line by line, so other cases of this kind may remain; the keyboard and screen reader parts will look at these pages again.
- The pixel method treats every background pixel equally and ignores text shadows; results near the threshold were checked visually.
