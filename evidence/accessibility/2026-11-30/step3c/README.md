# Accessibility Step 3 part C — content (2026-11-30)

Content checks on the 28 sample pages (24 NITA, 4 My Transit Benefit):
- text alternatives for images;
- captions for video;
- instructions that rely on position, shape, or color;
- link text;
- four observations passed on by the UX review;
- the facts relevant to the exceptions in the ADA Title II rule.

Plan: [accessibility work plan, Step 3 part C](../../../../docs/audit/01-accessibility-ada/accessibility-audit-plan.md#step-3--manual-and-assistive-technology-review).

All browser checks ran on 2026-11-30 in Google Chrome 158.0.8127.88 through Playwright 1.65.1, at 1280×800 unless stated.

## Method

| Check | Scripts | Output |
| --- | --- | --- |
| Image inventory | [`alt_inventory.cjs`](alt_inventory.cjs) records every `<img>`, `<svg>`, and `role="img"` on the 28 pages: alternative, computed name, size, region, and the link it sits in with that link's other text. | [`alt-inventory.csv`](alt-inventory.csv) |
| Classification | [`analyze_alt.py`](analyze_alt.py) groups unique images and classifies their alternatives: missing, empty, file name or camera code, icon file name, URL, wrong brand, photo-library caption, correctly named partner logo, or written description. It also counts affected pages and image-only links. | [`alt-review.csv`](alt-review.csv), [`alt-summary.txt`](alt-summary.txt) |
| Captions | [`captions_check.py`](captions_check.py) reads caption tracks from the public YouTube player data; `kind: asr` means automatic, and correcting automatic captions creates an uploaded track. [`vimeo_captions.cjs`](vimeo_captions.cjs) reads the Vimeo players' tracks from inside the page, because the public config is domain-restricted. | [`captions.csv`](captions.csv), [`vimeo-captions.txt`](vimeo-captions.txt) |
| Media, position wording, link text | [`content_checks.cjs`](content_checks.cjs) lists embedded media, sentences with position, shape, or color words, generic link texts with their context, links to documents (format stated, new tab), and `<a>` elements without `href`. | [`media.csv`](media.csv), [`sensory.txt`](sensory.txt), [`generic-links.csv`](generic-links.csv), [`file-links.csv`](file-links.csv), [`a-without-href.txt`](a-without-href.txt) |
| Follow-ups | [`contact_position.cjs`](contact_position.cjs) checks where the Contact page's “form to the right” is, at 1280 and 375 px. [`mtb_icon_context.cjs`](mtb_icon_context.cjs) records the text next to the My Transit Benefit feature icons. [`incoming_checks.cjs`](incoming_checks.cjs) covers the incoming UX observations. [`archive_check.cjs`](archive_check.cjs) checks the blog archive. | [`contact-position.txt`](contact-position.txt), [`mtb-icon-context.txt`](mtb-icon-context.txt), [`incoming-checks.txt`](incoming-checks.txt), [`archive-check.txt`](archive-check.txt), `archive-listing.png` |

The first classification rules flagged some good descriptions as file names; the “95th” in “95th Howard Red Line” matched a file-name pattern. They also flagged correctly named agency logos (“CTA”, “Metra”). The rules were refined and the results reviewed against the Step 2 part C contact sheets ([`images-sheet-1.png`](../step2c/images-sheet-1.png) to `-6.png`), which show every content image with its alternative.

A draft statement that the My Transit Benefit icons repeat nearby headings was checked with `mtb_icon_context.cjs` and found wrong, so it was corrected before the finding was written: the icons' names contradict their items.

## Results

### Issues confirmed

| Topic | Result | Finding |
| --- | --- | --- |
| NITA images | 174 unique images on the 24 pages: <br>• **None marked decorative:** no image has `alt=""`. <br>• **File names and codes:** 54 content images, for example “People2”, “22 RTA 1234”, and “E Mlz Yh5 XYAAAB9 K”. <br>• **Icons:** 32 named from their file. <br>• **Other:** 7 photo-library captions in capitals, 1 URL, and the logo named “RTA” on all 24 pages. <br>• **Image-only links:** 18 blog-card photos are separate links named only by these codes. <br>• **Good descriptions:** 75 images have written descriptions, most of them good. <br>All 24 pages have at least one problem. | `A11Y-NITA-035` |
| My Transit Benefit images | 30 unique images: <br>• **None marked decorative.** <br>• **File names:** 10 icons and 9 content images. <br>• **Feature icons:** named “Apply”, “Doing Business”, “Fare Integration”, and “Transit Funding” next to items titled “Registration”, “Support”, “Benefits”, and “Flexibility”. <br>• **Logos:** the footer logo is named “RTA”; the header logo link combines “Northern Illinois Transit Authority Logo” with hidden text “Regional Transportation Authority”. | `A11Y-MTB-014` |
| Video captions | 17 videos with a valid link: “How to Use Accessibility Features” (YouTube, 553 s), “NITA Ride Safe General” and “NITA Ride Safe Tutorial” (Vimeo, 35 s and 55 s), and 14 board and committee recordings (YouTube live streams, 4,450 to 19,311 s). All have only automatic captions. One “Watch” link (March 19, 2026 Board Meeting) points to `http://bBYSGRLeg4Y`. | `A11Y-NITA-036` |
| Position wording | “Persons requiring assistance are requested to notify NITA by completing the form to the right…” in the Contact page's “Individuals Needing Reasonable Accommodation” tab. The only form is the general contact form at the top of the page, about 2,700 px above the text at 1280 px. | `A11Y-NITA-037` |

### No issue observed

- **Other position words:** the other 31 of the 32 phrases found on the sample pages (`sensory.txt`) refer to content that follows or precedes in reading order and name it. Examples are “the table below”, “the comment box below”, and “the map below”. Phrases like “the sign above the bus windshield” describe the physical world.
- **Link text:** “Learn more” and “here” links have their purpose in the heading or sentence just before them (`generic-links.csv`). The My Transit Benefit “Learn More” links are already `A11Y-MTB-005`.
- **Correct names:** agency and partner logos linking to CTA, Metra, Pace, Amtrak, and Chicago Water Taxi are named correctly.
- **No audio or video on My Transit Benefit:** apart from the ArcGIS map. The map is supplementary, because the text before it states the rule it illustrates.

### Observations (not findings)

- **Document links:** 102 of 103 links to documents do not say they are PDFs, and 93 open a new tab without notice (`file-links.csv`). These are advisory techniques (H83, G201), not Level A or AA requirements.
- **Fake links:** in the blog article “NITA expanding Access pilot…”, two phrases (“15 percent of CTA riders and 20” and “$650 a year”) are `<a>` elements without `href`, styled like links (`#0a7fae`, bold). They cannot be clicked or reached with the keyboard, probably because source links were lost. The footer's “please call” is also an `<a>` without `href`, but it looks like plain text.
- **Incoming UX observations:**
  - `UX-NITA-022`: the menu sub-links sit on their own lines, so WCAG 1.4.1 does not apply.
  - `UX-NITA-029`: “Text 312.313.9015” is a `tel:` link. Its name matches its label, but it starts a call, which matters most to deaf and hard-of-hearing riders who want to text.
  - `UX-MTB-001`: no 1.1.1 issue with the map.
  - The My Transit Benefit logo name is included in `A11Y-MTB-014`.

## Facts relevant to Title II exceptions

The rule's exceptions (28 CFR 35.201) are a legal matter for NITA's counsel. These facts are recorded without a conclusion:
- **Archived web content:** the 2026-11-19 crawl ([link discovery](../../../crawls/link-discovery/2026-11-19/README.md)) lists about 771 blog posts from 2015 to 2025 and 423 press releases from before NITA. They use the same kinds of address as current content. <br>The blog listing runs back to 2020 on its 28 pages, and page 28 links to an “Archive” listing (`/blog/archive`, 37 pages). That listing's page title is “Archive” and its breadcrumb “News / Connections Blog / Archive”, but its H1 is “Connections Blog” (`archive-check.txt`, `archive-listing.png`). <br>A 2016 post carries no archive notice, and the press-release listing mentions no archive.
- **Documents in use:** the rider applications and brochures are linked as the way to apply for the programs; the 2027 budget documents are posted for public comment; the FOIA form is the request form ([Step 2 part E](../step2e/README.md)).
- **Third-party services used for NITA's own content:** YouTube and Vimeo, Weglot, Google Programmable Search, reCAPTCHA, Mailchimp, ArcGIS, and Google Maps.
- **Password-protected services:** the transit benefit account portals were not audited.

## Limits

- **Image judgment:** whether an image is meaningful or decorative was judged from the contact sheets and page context, not by the content owners.
- **Caption quality:** the accuracy of the automatic captions was not measured, because that requires listening to the audio. Whether the videos need audio description was not assessed.
- **Live captions:** captions during past live streams cannot be checked afterwards.
- **Position wording:** the search used a word-pattern list, so phrasing outside it may have been missed.
