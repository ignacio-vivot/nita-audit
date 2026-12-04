# Final document assembly (internal)

This file records how the final report was assembled as a Google Doc on 2026-12-04, with enough detail to build the same document again from the repository. Part 1 is the result, part 2 the specification, part 3 the steps to rebuild it, and part 4 the log of what was done.

Team decision (2026-12-04): the final report is a Google Doc built from the reviewed Markdown. The team reviews it, makes final adjustments there, and exports it to PDF for delivery. No PDF generator script is used.

## 1. Current state

| Item | Value |
| --- | --- |
| Google Doc | “NITA Website Audit and Digital Optimization Assessment”, https://docs.google.com/document/d/1ddx2kM0AzvDeDRJ7rtiTFHN8ExGbZfa71h8eoDjF394 |
| Source commit | `894accd`: the 12 deliverables were imported from the Markdown at this commit. |
| Status | Handed to the team for review. The PDF is not exported yet. |
| Counts (fresh read, 2026-12-04) | 144 finding headings (111 nita.illinois.gov, 33 mytransitbenefit.com); 927 heading links, all reaching an existing heading; 595 public links; 119 images (118 screenshots, one used twice), all captioned; 68 tables. |
| Not used | The earlier, empty Google Doc (https://docs.google.com/document/d/1oj_5-f6gnOAW6wXYg9fufIi5dt7FvuE-D2nPS8opFLA), to be deleted by the team, and the Drive folder “NITA Website Audit – Screenshots” (https://drive.google.com/drive/folders/1NeUTXCMBFuI1raNn-3CtkdTc3EhmoyMA), whose files were not inserted (see [3.3](#33-insert-the-screenshots)). |
| Scripts | [`tools/gdoc-assembly/`](../tools/gdoc-assembly/README.md) |

### Roles

- **The team:** creates or names the Google Doc and gives edit access, reviews the document, adds the table of contents, makes final adjustments, and exports the PDF.
- **Assembly (AI-assisted):** generates the content from the Markdown, imports it, applies the layout below, and runs the checks.

### Where adjustments are made

Wording and layout adjustments can be made only in the Google Doc. Any change to a fact, figure, finding, priority, or roadmap period is also made in the Markdown, so the repository stays the reference version. A rebuild from the repository therefore loses Google Doc-only wording changes made by the team; compare against the current Google Doc before replacing it.

## 2. Document specification

### 2.1 Page and fonts

US Letter, 1-inch margins (468 pt text width). Body text Arial 11 pt, line spacing 1.15. Code spans in a monospace font.

### 2.2 Structure

| Order | Part | Source | Starts on a new page |
| --- | --- | --- | --- |
| 1 | Report cover | Written for the document | — |
| 2 | Table of contents | Added by the team (Insert → Table of contents), two heading levels | yes |
| 3 | Executive summary | `docs/audit/00-executive-summary.md` | yes |
| 4 | Section 1 cover, then the nita.illinois.gov and mytransitbenefit.com reports | `docs/audit/01-accessibility-ada/` | each cover and each report |
| 5 | Section 2 cover and reports | `docs/audit/02-seo/` | each cover and each report |
| 6 | Section 3 cover and reports | `docs/audit/03-aeo/` | each cover and each report |
| 7 | Section 4 cover and reports | `docs/audit/04-geo/` | each cover and each report |
| 8 | Section 5 cover and reports | `docs/audit/05-ux/` | each cover and each report |
| 9 | Roadmap cover, then the recommendations and action roadmap | `docs/audit/06-recommendations-and-roadmap.md` | the cover and the roadmap |

Page breaks are set with “page break before” on the first paragraph of each part, so no blank page follows a cover. Each report's deliverable file is the one named `nita-illinois-gov.md` or `mytransitbenefit-com.md` in its section folder.

### 2.3 Covers

All covers are plain paragraphs, not headings, so they do not appear in the table of contents. Text only, no logos. Colors: dark blue #0F3D8A for labels and titles, gray #666666 for subtitles and small labels, rule #122E54.

- **Report cover:** a small “WEBSITE AUDIT REPORT” label; the title “NITA Website Audit and Digital Optimization Assessment” (Title style, 30 pt, bold, dark blue); the subtitle “nita.illinois.gov and mytransitbenefit.com” (Subtitle style) with a 1.5 pt dark blue rule below; then, near the bottom, “Prepared for: DHD Marketing”, “Prepared by: Si Comunicaciones and Zebra Studio”, and “Date: 2026-12-04”, each as a small gray label above its value.
- **Section and roadmap covers:** one paragraph with page break before, 150 pt space above and 10 pt below, holding a label line (10 pt, bold, dark blue), a line break, and the title (30 pt, bold, dark blue); then a paragraph “nita.illinois.gov and mytransitbenefit.com” (15 pt, gray) with a 1.5 pt rule (#122E54) 14 pt below it.

| Cover | Label | Title |
| --- | --- | --- |
| Section 1 | SECTION 1 | Accessibility & ADA |
| Section 2 | SECTION 2 | Search Engine Optimization (SEO) |
| Section 3 | SECTION 3 | Answer Engine Optimization (AEO) |
| Section 4 | SECTION 4 | Generative Engine Optimization (GEO) |
| Section 5 | SECTION 5 | User Experience (UX) |
| Roadmap | ROADMAP | Recommendations and Action Roadmap |

Covers carry no summary or counts: the executive summary and each report's own summary already state them (see [One place for each piece of information](../README.md#one-place-for-each-piece-of-information)).

### 2.4 Headings

| Markdown | Executive summary and roadmap | Section reports |
| --- | --- | --- |
| `#` | Heading 1 | Heading 2 |
| `##` | Heading 2 | Heading 3 |
| `###` (findings) | Heading 3 | Heading 4 |

| Level | Size and weight | Color | Extra |
| --- | --- | --- | --- |
| Heading 1 | 26 pt bold | #0F3D8A | — |
| Heading 2 | 19 pt bold | #0B57D0 | 1.5 pt rule below, #8AB4F8, 3 pt padding |
| Heading 3 | 15 pt bold | #1A73E8 | — |
| Heading 4 (finding titles) | 12.5 pt bold | #1565C0 | — |

Every heading color has at least 4.5:1 contrast on white. Fonts stay Arial. The sizes and colors are set on the heading text, not in the named styles, so a heading added later in the Google Doc takes the default style and must be formatted by hand.

### 2.5 Body content

- **Links:** the rules in [Links in the final document](../README.md#links-in-the-final-document). Public `https://` links stay as links. A parenthesis of evidence links at the end of a sentence is removed. A parenthesis that holds finding links, such as “(`029`, `030`, `031`)”, stays. A repository link inside a sentence becomes plain text. No text refers to repository paths (`evidence/`, `.md`), work-plan steps, matrices or plans, internal status, or model names.
- **Finding links:** every finding ID, full (“SEO-NITA-017”) or short (“025”), links to its finding heading as a heading link (`link.heading.id`), including IDs that point to another report. Three-digit values that are not IDs (HTTP status codes, a typed amount) stay plain.
- **Screenshots:** each screenshot linked in a part is embedded after the paragraph or list item that links it, at 75 % of its pixel size, scaled down further to fit 468 pt wide and 420 pt tall, with its file name as the caption. All screenshots are PNG or JPG; Google Docs does not insert WebP. `employers-map-widget-text-bleed-mobile-reviewer.png` is no longer linked and is not inserted.
- **Tables:** real Google Docs tables. The header row is bold on a gray background (#EFEFEF); every cell has 0.75 pt black borders, 4 pt padding, top alignment, and 4 pt space above and below its text. Column widths are fixed and add up to 468 pt, shared out by the length of each column's text, with each column at least as wide as its longest word (minimum 36 pt; this minimum is capped at 160 pt). The rule is `col_widths` in `emit.py`; check the result, because a column can come out too narrow or, once, negative. Cell text keeps the links and bold of the Markdown.
- **Lists:** nesting is kept. Level 1 items have the bullet at 12 pt and the text at 30 pt; level 2 items at 42 and 60 pt. When a table sits inside a list item (for example after “Evidence:”), the item keeps its bullet and the paragraphs, images and captions that continue that item around the table are indented 30 pt, in line with the table. The editing API cannot indent a table, so the table itself starts at the left margin of the list text.

## 3. How to rebuild the document

The steps below build the same document as a new Google Doc. They use the Google Docs and Google Drive connectors and the scripts in [`tools/gdoc-assembly/`](../tools/gdoc-assembly/README.md). Writing about 1.6 MB of content through the editing API, one request batch at a time, was tried first and was not practical; the import route below is the one that worked.

### 3.1 Prepare the repository

1. Apply the finding-link rule to the 12 deliverables: every finding ID links to its finding ([authoring guide, section 7](audit/authoring-guide.md#7-language-and-formatting)).
2. Run the consistency checks: “Findings at a glance” tables, recommendation types, each finding in one roadmap period, all links and anchors resolve.
3. Run the internal-reference scan on the text that will remain: no work-plan steps, matrices or plans, internal status, model names, or people's names.
4. Make sure every linked screenshot is PNG or JPG.
5. Commit and push, and record the commit as the source in the [log](#4-assembly-log).

### 3.2 Generate and import the HTML

1. Run `python3 tools/gdoc-assembly/tohtml.py OUT.html`. It writes all parts, in the order of [2.2](#22-structure), as one HTML file: links cleaned, finding IDs as internal links, tables with bold header rows, heading levels as in [2.4](#24-headings), and an `<img>` placeholder with a caption for each screenshot.
2. Upload the HTML to Google Drive with Drive `create_file`, converting it to a Google Doc. This gives the new document and its URL.
3. Recreate the report cover with the same text and styles as in [2.3](#23-covers); the import does not keep Title and Subtitle styles.

### 3.3 Insert the screenshots

The Google Docs connector inserts an image only from a public URL. Upload copies of the 118 screenshots from the repository to Drive, share each by link (“anyone with the link”), insert it at full quality, then move the copy to the trash. Google Docs keeps its own copy of an inserted image, so the image stays in the document. Do not use files the team uploaded: the connector cannot remove their link sharing or move them to the trash, so they would stay public.

### 3.4 Fix the layout after the import

Send every batch with `writeControl.requiredRevisionId` from a fresh `read_doc`, and keep each batch under about 27 KB. A full `read_doc` is about 9 MB and is saved to a file; work from that file.

1. **Covers and page breaks** (`post.py`): style the section covers as in [2.3](#23-covers), add the roadmap cover, and set “page break before” on the first paragraph of each part. Remove any blank page after the report cover.
2. **Finding links:** imported headings carry no heading ID, so the bookmark links from the import have no target. Give each finding heading an ID by reapplying its named style (no visible change), read again, and relink every finding ID to its heading as a heading link. Check with `vlinks.py`.
3. **Heading hierarchy** (`hier.py`): apply the sizes, colors and rule of [2.4](#24-headings), and recolor the cover labels and titles to #0F3D8A.
4. **Tables** (`itables.py`, `fixtables.py`, `nxt.sh`): the import leaves some Markdown tables as raw `|` text lines (39 of 68 in this document). For each, from the end of the document backwards: delete the `|` paragraphs, insert a table at the same place, delete the leftover empty paragraph, reset the cell paragraph and text styles, fill the cells from last to first with their bold and links, then set borders, padding, header background and fixed column widths as in [2.5](#25-body-content). If a table batch is over 27 KB, split it at an `insertText` request and send the second half after a fresh read.
5. **Lists around tables** (`fixind.py`, `ctx.py`): rebuilding a table removes the bullet of the list item before it and the indent of the text after it. Give the “Evidence:” line its bullet back (bullet at 12 pt, text at 30 pt), give a lost level-2 item its bullet back at 42/60 pt, and indent the paragraphs, images and captions that continue the item around the table 30 pt. Leave tables that are not inside a list as they are (“Areas checked”, recommendation types).

### 3.5 Check the whole document

- 144 finding headings (111 nita.illinois.gov, 33 mytransitbenefit.com), each with a heading ID, and every finding link reaching the finding its text names;
- 595 public links; no bookmark links left;
- 119 images, all captioned;
- 68 tables and no paragraph starting with “|”;
- no text with `evidence/` or `.md`, work-plan steps, matrices or plans, internal status, or model names;
- page breaks before each part in [2.2](#22-structure), and no blank page after the cover.

Drive cannot export a file this large to PDF, so the PDF layout is checked by the team when it exports.

### 3.6 Hand over, review and export

1. Hand the Google Doc to the team. The team adds the table of contents after the report cover (Insert → Table of contents, two heading levels), reviews the document, and makes adjustments there (see [Where adjustments are made](#where-adjustments-are-made)).
2. Export with **File → Download → PDF document**. In the PDF, check that public links and finding links still work and that images and tables are not cut across pages in a way that hides content.
3. Save the PDF as `report/nita-website-audit.pdf`, and record the export date in the [log](#4-assembly-log).

## 4. Assembly log

| Date | Step | Source commit | Notes |
| --- | --- | --- | --- |
| 2026-12-04 | Connector and image tests | — | Read and write through the Google Docs connector work, and a heading link works. An image inserted from a Drive file shared by link stays in the document after the file is moved to the trash. |
| 2026-12-04 | Report cover (first document) | — | Written in the first Google Doc and checked in an exported PDF. |
| 2026-12-04 | Finding links in the Markdown | `072844e` | Every finding ID in the 12 deliverables links to its finding: 616 full IDs and 169 short forms; 9 three-digit values that are not IDs stay plain. |
| 2026-12-04 | Screenshots in the repository | `072844e`, `894accd` | Commit `68ba06f` added three screenshots now linked in the reports. The four WebP screenshots linked in the UX reports were converted to PNG with the same pixel size, and the reports link the PNG files. The reports link 118 screenshots, all PNG or JPG. |
| 2026-12-04 | Method change | `894accd` | Writing the content batch by batch into the first Google Doc was not practical; the report was built as a new Google Doc imported from HTML. The first Google Doc is no longer used. |
| 2026-12-04 | Report imported | `894accd` | New Google Doc created from the HTML, with all parts in order. Cover recreated. 118 screenshots inserted from repository copies, then the copies moved to the trash. |
| 2026-12-04 | Covers and page breaks | `894accd` | Section covers styled, page breaks set, no blank page after the cover. |
| 2026-12-04 | Finding links relinked | `894accd` | The import's bookmark links had no target. The 144 finding headings were given heading IDs and the 926 finding links relinked to them. |
| 2026-12-04 | Table of contents | — | First left out (the API cannot insert one), then dropped by the team, then added back by the team with two heading levels. |
| 2026-12-04 | First hand-over | `894accd` | Handed to the team for review after a whole-document check. |
| 2026-12-04 | Heading hierarchy | — | Heading sizes, colors and the Heading 2 rule applied as in [2.4](#24-headings); this replaced a first, lighter set of heading colors. |
| 2026-12-04 | Tables rebuilt | — | 39 tables left as raw `|` lines by the import (including UX-NITA-019 and SEO-NITA-017) rebuilt as real tables. In one table a computed column width came out negative and was set by hand (85 / 110 / 110 / 118 / 45 pt). |
| 2026-12-04 | Lists around tables | — | In 30 findings the “Evidence:” item got its bullet back and the text around its tables was indented 30 pt; two level-2 items got their bullets back. |
| 2026-12-04 | Roadmap cover | — | Cover added before the roadmap, in the section-cover format. |
| 2026-12-04 | Final check | — | Fresh read: 144 finding headings, 927 heading links all reaching an existing heading, 119 images, 68 tables, no `|` paragraphs. Handed to the team; PDF not exported yet. |
