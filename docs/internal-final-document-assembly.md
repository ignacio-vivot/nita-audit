# Final document assembly (internal)

Team decision (2026-12-04): the final report is assembled in a Google Doc, written part by part from the reviewed Markdown. The team reviews the Google Doc, makes any final adjustments there, and exports it to PDF for delivery. No PDF generator script is used.

This file describes the process. It has not been run yet.

## Roles

- **The team:** creates the Google Doc, gives the URL and edit access, confirms the open points below, reviews the document, and exports the PDF.
- **Assembly (AI-assisted):** cleans each part and writes it into the Google Doc in the order below, then runs the checks.

## Before assembly: open points to confirm

| Point | Proposal |
| --- | --- |
| Google Docs access | The Google Docs and Google Drive connectors are connected (2026-12-04). Reading and writing both work (tested 2026-12-04; the test text was removed and the document is empty again). The document is titled “NITA Website Audit and Digital Optimization Assessment”, US Letter with 1-inch margins. Drive reports the file as not editable through its own connector; the Google Docs connector writes to it. |
| Screenshots | Tested 2026-12-04: the Google Docs connector inserts an image only from a public URL, so a private Drive file fails. A Drive file shared as “anyone with the link” for a few minutes works, and the image stays in the document after the Drive file is moved to the trash: Google Docs keeps its own copy. The connector can share a file but not remove the link sharing, so each file is moved to the trash right after it is inserted. Proposal: the team uploads the screenshot folder to Drive (112 images, 8.2 MB); passing them through the session one by one is too slow. |
| Finding links | Tested 2026-12-04: the connector links text to a heading in the document (`link.heading.id`). The heading's ID exists only after the heading is written, so finding links are added in the final pass. Check in the exported PDF that these links still work. |
| Report cover | Decided 2026-12-04 (see [Covers](#covers)): the report is addressed to DHD Marketing; Si Comunicaciones and Zebra Studio are its co-authors; the delivery date is 2026-12-04. Text only, no logos. |
| Section covers | One cover for each of the five audit sections, with no summary text (see [Covers](#covers)). |
| Where adjustments are made | Wording and layout adjustments can be made only in the Google Doc. Any change to a fact, figure, finding, priority, or roadmap period is also made in the Markdown, so the repository stays the reference version. |

## Before assembly: in the repository

1. Apply the finding-link rule to the 12 deliverables: every finding ID links to its finding ([authoring guide, section 7](audit/authoring-guide.md#7-language-and-formatting)).
2. Run the consistency checks: “Findings at a glance” tables, recommendation types, each finding in one roadmap period, all links and anchors resolve.
3. Run the internal-reference scan on the text that will remain: no work-plan steps, matrices or plans, internal status, model names, or people's names.
4. Commit and push. Record the commit used as the source in the [assembly log](#assembly-log).

## Document structure

| Order | Part | Source |
| --- | --- | --- |
| 1 | Report cover | Written for the document |
| 2 | Executive summary | `docs/audit/00-executive-summary.md` |
| 3 | Section 1 cover, then the nita.illinois.gov and mytransitbenefit.com reports | `docs/audit/01-accessibility-ada/` |
| 4 | Section 2 cover and reports | `docs/audit/02-seo/` |
| 5 | Section 3 cover and reports | `docs/audit/03-aeo/` |
| 6 | Section 4 cover and reports | `docs/audit/04-geo/` |
| 7 | Section 5 cover and reports | `docs/audit/05-ux/` |
| 8 | Recommendations and action roadmap | `docs/audit/06-recommendations-and-roadmap.md` |

The report has no table of contents (team decision).

Each cover, the executive summary, each report, and the roadmap start on a new page.

### Covers

- **Report cover:** a small “WEBSITE AUDIT REPORT” label; the title “NITA Website Audit and Digital Optimization Assessment” (Title style, 30 pt, bold, dark blue); the subtitle “nita.illinois.gov and mytransitbenefit.com” with a dark blue rule below; then, near the bottom, “Prepared for: DHD Marketing”, “Prepared by: Si Comunicaciones and Zebra Studio”, and “Date: 2026-12-04”, each as a small gray label above its value. The cover uses the Title and Subtitle styles, not headings.
- **Section covers:** the section number and title, and the two websites. Titles follow the reports:
  1. Accessibility & ADA
  2. Search Engine Optimization (SEO)
  3. Answer Engine Optimization (AEO)
  4. Generative Engine Optimization (GEO)
  5. User Experience (UX)

  Covers carry no summary or counts: the executive summary and each report's own summary already state them (see [One place for each piece of information](../README.md#one-place-for-each-piece-of-information)).

### Heading levels

| Markdown | Executive summary and roadmap | Section reports |
| --- | --- | --- |
| Section cover title | — | Heading 1 |
| `#` | Heading 1 | Heading 2 |
| `##` | Heading 2 | Heading 3 |
| `###` (findings) | Heading 3 | Heading 4 |

## Writing each part

Work on one part at a time, in the order above. For each part:

1. **Clean a working copy.** The Markdown in the repository is not changed. Apply the link rules in [Links in the final document](../README.md#links-in-the-final-document):
   - public `https://` links stay as links;
   - a parenthesis of evidence links at the end of a sentence is removed; a parenthesis that holds finding links, such as “(`029`, `030`, `031`)”, stays;
   - a repository link inside a sentence becomes plain text;
   - screenshots are embedded as images (below);
   - finding links are written as plain text in this pass and linked in the [final pass](#after-all-parts-are-written).
2. **Write the part** into the Google Doc with the heading levels above. Markdown tables become Google Docs tables with a bold header row; code spans use a monospace font; lists keep their nesting.
3. **Insert the screenshots** linked in the part, each after the paragraph or list item that links it, with its file name as the caption: share the part's images in Drive by link, insert them, then move those Drive files to the trash (see the open points above).
4. **Check the part** against its source: heading count, number of findings, tables, and images.
5. **Log the part** in the [assembly log](#assembly-log).

## After all parts are written

1. **Link the findings.** Link every finding ID to its finding heading in the Google Doc, including IDs that point to another report. Google Docs creates the heading link targets only once the headings exist, so this is done in one pass at the end.
2. **Check the whole document:**
   - 144 findings (111 on nita.illinois.gov, 33 on mytransitbenefit.com) and every finding link reaches its heading;
   - no text refers to repository paths (`evidence/`, `.md`), work-plan steps, matrices or plans, internal status, or model names;
   - every screenshot is present and captioned;
   - page breaks before each cover, the executive summary, each report, and the roadmap.
3. **Hand over to the team** for review.

## Review, adjustments, and export

1. The team reviews the Google Doc and makes adjustments there. Changes to a fact, figure, finding, priority, or roadmap period are also made in the Markdown (see the open points above).
2. Export with **File → Download → PDF document**. In the PDF, check that public links and finding links still work and that images and tables are not cut across pages in a way that hides content.
3. Save the PDF as `report/nita-website-audit.pdf`, and record the export date and the Google Doc URL in the [assembly log](#assembly-log).

## Assembly log

| Date | Step | Source commit | Notes |
| --- | --- | --- | --- |
| 2026-12-04 | Process documented | — | Not run yet. |
| 2026-12-04 | Connector test | — | Read and write work; a heading link works; test text removed. |
| 2026-12-04 | Image test | — | One screenshot uploaded to Drive, shared by link, inserted, then moved to the trash; the image stayed in the document. Test image removed; the document is empty. |
| 2026-12-04 | Screenshot folder | — | Drive folder “NITA Website Audit – Screenshots” created next to the Google Doc (https://drive.google.com/drive/folders/1NeUTXCMBFuI1raNn-3CtkdTc3EhmoyMA). The 112 screenshots linked in the reports have unique file names, so they are uploaded flat, without subfolders. |
| 2026-12-04 | Screenshots uploaded | — | The team uploaded the 112 screenshots; all 112 are in the Drive folder, with the same file names and sizes as the repository files. |
| 2026-12-04 | Report cover | — | Written in the Google Doc and checked in an exported PDF, followed by a page break. |
| 2026-12-04 | Finding links in the Markdown | `072844e` | Every finding ID in the 12 deliverables now links to its finding: 616 full IDs and 169 short forms; 9 three-digit values that are not IDs (HTTP status codes and a typed amount) stay as they are. All links resolve to the right heading. |
| 2026-12-04 | Screenshots changed | `072844e` | Commit `68ba06f` added three screenshots now linked in the reports (`arcgis-app-standalone-375x812.jpg`, `employers-map-embed-1280px.jpg`, `employers-map-embed-375px-description-panel.jpg`); the team uploaded them to the Drive folder the same day, and their sizes match the repository files. `employers-map-widget-text-bleed-mobile-reviewer.png` is in Drive but no longer linked, and is not inserted. |
| 2026-12-04 | WebP screenshots | — | The four WebP screenshots linked in the UX reports (`home-caption-visible-859px`, `home-caption-invisible-919px`, `riders-logo-tiny-1286px-chrome`, `riders-logo-tiny-tagalog-chrome`) were not among the 112 uploaded, and Google Docs does not insert WebP. They were converted to PNG next to the originals, with the same pixel size, and the reports now link the PNG files; the team uploads the four PNG files to the Drive folder. The reports now link 118 screenshots, all PNG or JPG. |
| 2026-12-04 | Source commit | `894accd` | Assembly of the Google Doc starts from this commit; the 12 deliverables are written from the Markdown at this commit. |
| 2026-12-04 | Method change | `894accd` | Writing about 1.6 MB of content into the existing Google Doc through the editing API was not practical, so the report was built as a new Google Doc imported from HTML generated from the 12 deliverables. The cover was recreated with the same text and styles. The earlier Google Doc (https://docs.google.com/document/d/1oj_5-f6gnOAW6wXYg9fufIi5dt7FvuE-D2nPS8opFLA) is no longer used; the team deletes it. |
| 2026-12-04 | Report imported | `894accd` | New Google Doc: https://docs.google.com/document/d/1ddx2kM0AzvDeDRJ7rtiTFHN8ExGbZfa71h8eoDjF394. All parts were written in one import, in order: cover, executive summary, five section covers each followed by the nita.illinois.gov and mytransitbenefit.com reports, then the roadmap. Links were cleaned as described in the README; finding IDs link to their finding headings as bookmark links. |
| 2026-12-04 | Screenshots | `894accd` | The 118 screenshots were inserted at full quality from the repository files: copies were uploaded to Drive, shared by link for the import, then moved to the trash. The images stayed in the document. The files in the team's screenshot folder were not used: the connector cannot change their sharing or move them to the trash, so sharing them by link would have left them public. Each image is captioned with its file name. `employers-map-widget-text-bleed-mobile-reviewer.png` is not inserted. |
| 2026-12-04 | Whole-document check | `894accd` | 144 finding headings (111 nita.illinois.gov, 33 mytransitbenefit.com); 926 finding links, all reaching one of the 144 findings; 595 public links; 119 images (118 screenshots, one used twice), all captioned; no text with `evidence/` or `.md`. Page breaks set before the table of contents, the executive summary, each section cover, each report, and the roadmap. A PDF layout check could not run, because Drive does not export a file this large; the team checks the layout when it exports. |
| 2026-12-04 | Table of contents | — | Not inserted: the editing API cannot add one. The text “[Table of contents]” marks its place on page 2. The team uses Insert → Table of contents there, then deletes the marker text. |
| 2026-12-04 | Handed over | `894accd` | Handed to the team for review. The PDF is not exported yet. |
| 2026-12-04 | Table of contents dropped | — | The team decided the report has no table of contents. The “[Table of contents]” marker and the page break left after it were removed, so the executive summary starts on page 2, right after the cover. |
| 2026-12-04 | Finding links relinked | `894accd` | The bookmark links created by the import did not work: imported headings carry no heading ID, so the links had no target. Each of the 144 finding headings was given a heading ID (its style reapplied, with no visible change), and the 926 finding links were relinked to their finding headings. |
| 2026-12-04 | Whole-document check (rerun) | `894accd` | 144 finding headings, each with a heading ID; 926 finding links, all heading links, each reaching the finding its text names (the 169 short forms such as “025” included); no bookmark links left; 595 public links; 119 images; 17 page breaks, before the executive summary, each section cover, each report, and the roadmap; no blank page after the cover. Finding heading text and styles are unchanged. |
| 2026-12-04 | Handed over again | `894accd` | Handed back to the team for review. The PDF is not exported yet. |
| 2026-12-04 | Heading colors | — | Layout change in the Google Doc only: Heading 1 dark blue (#122E54, as on the covers), Heading 2 blue (#1F4E8C) with a thin light-blue rule below (#9DC3E6), Heading 3 medium blue (#2E75B6). Heading 4 (finding titles) stays gray. Sizes and fonts unchanged. |
| 2026-12-04 | Heading hierarchy | — | Layout change in the Google Doc only, replacing the heading colors above: Heading 1 26 pt bold, blue #0F3D8A (cover title, “SECTION” labels and section-cover titles recolored to match, sizes unchanged); Heading 2 19 pt bold, #0B57D0, with a 1.5 pt light-blue rule below (#8AB4F8); Heading 3 15 pt bold, #1A73E8; Heading 4 (finding titles) 12.5 pt bold, #1565C0. Every heading color has at least 4.5:1 contrast on white. Fonts unchanged. The colors are set on the heading text, not in the named styles, so a heading added later takes the default style. Checked in a fresh read: 7 + 21 + 78 + 156 headings styled, 21 rules, the 926 finding links unchanged. |
