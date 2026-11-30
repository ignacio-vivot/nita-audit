# Accessibility Step 2 part E — documents (2026-11-30)

Machine checks of the key rider, program, budget, and employer documents: 12 PDFs and one DOCX form. The team chose machine checks only, without a manual document review (decision 2026-11-30).

Plan: [accessibility work plan, Step 2 part E](../../../../docs/audit/01-accessibility-ada/accessibility-audit-plan.md#step-2--automated-and-scripted-checks).

All checks ran on 2026-11-30 with poppler `pdfinfo`, `pdffonts`, and `pdftotext` 24.11.0 and veraPDF 1.30.0 (Homebrew package 1.30.4), using its PDF/UA-1 profile.

## Documents

The list, with source URLs and saved copies, is in [`documents.tsv`](documents.tsv). Every document was downloaded again on 2026-11-30. The ten files already saved by the AEO review were identical to the live files (same SHA-256), so they are read in place; the hashes are in [`documents-sha256.txt`](documents-sha256.txt). The three budget PDFs were new and are saved in `docs/`.

| Document | Website | Linked from | Pages |
| --- | --- | --- | --- |
| Ride Free application | NITA | [Discounted Fare and Ride Free Programs](https://nita.illinois.gov/riders/free-and-reduced-fare-programs) | 2 |
| Reduced Fare application | NITA | Same page | 4 |
| Permit replacement application | NITA | Same page | 1 |
| Reduced Fare brochure, English and Spanish | NITA | Same page | 2 each |
| Ride Free brochure, English and Spanish | NITA | Same page | 2 each |
| FOIA request form (DOCX) | NITA | [FOIA](https://nita.illinois.gov/about-nita/transparency/foia) | 1 |
| NITA Act summary and timeline | NITA | [Moving the system](https://nita.illinois.gov/transit-funding/moving-the-system) | 41 |
| 2027 budget executive summary, English and Spanish | NITA | [2027 regional transit budget](https://nita.illinois.gov/transit-funding/2027-regional-transit-budget) | 7 each |
| Proposed 2027 budget book | NITA | Same page (“Download the Proposed 2027 NITA Regional Budget”) | 300 |
| Transit benefit set-up guide | My Transit Benefit | [Employers](https://www.mytransitbenefit.com/employers) | 6 |

## Method

- [`run_pdf_checks.sh`](run_pdf_checks.sh) runs these tools on each PDF and writes the output to `pdf-checks/`:
  - `pdfinfo`: metadata, tagged or not, form fields;
  - `pdfinfo -struct`: the tag tree;
  - `pdffonts`: font embedding;
  - veraPDF with the PDF/UA-1 profile, listing every failed check. The budget book report is gzipped.
- [`analyze_documents.py`](analyze_documents.py) writes [`documents-summary.csv`](documents-summary.csv) (one row per PDF) and [`verapdf-rules.csv`](verapdf-rules.csv) (one row per failed rule per PDF). It also reads:
  - the declared language (`/Lang`), from the raw file and its compressed streams;
  - the text that can be extracted from each page, to tell real text from images of text;
  - the number of bookmarks (`/Outlines`);
  - counts of headings, figures, tables, lists, and links in the tag tree.
- [`docx_check.py`](docx_check.py) reads the FOIA form's XML ([`docx-check.txt`](docx-check.txt)):
  - title and language;
  - paragraph styles, including whether headings are used;
  - tables and header rows;
  - images and their alternative text;
  - text boxes and form fields;
  - the text in reading order.
- `pages/` holds low-resolution renders of the pages cited below, for context.

## Results

| Document | Tagged | Language declared | Title shown | Headings in tags | Figures without alternative text | veraPDF failed rules (checks) |
| --- | --- | --- | --- | --- | --- | --- |
| Ride Free application | Yes | `en-US` | No | 0 | 2 of 2 | 5 (21) |
| Reduced Fare application | Yes | `en-US` | No | 0 | 3 of 3 | 5 (40) |
| Permit replacement application | **No** | **None** | No (file code in metadata) | — | — | 8 (273) |
| Reduced Fare brochure (English) | Yes | `en-US` | No | 0 | 1 of 1 | 5 (8) |
| Reduced Fare brochure (Spanish) | **No** | **`ar-SA` (Arabic)** | No | — | — | 6 (465) |
| Ride Free brochure (English) | Yes | `en-US` | No | 0 | 1 of 1 | 5 (8) |
| Ride Free brochure (Spanish) | **No** | **`ar-SA` (Arabic)** | No | — | — | 6 (471) |
| NITA Act summary and timeline | Yes | `EN-US` | No | 39 | — (no figures) | 9 (86) |
| 2027 budget executive summary (English) | Yes | `en-US` | No | 4 | 11 of 15 | 6 (89) |
| 2027 budget executive summary (Spanish) | Yes | `es-ES` | No | 0 | 12 of 15 | 5 (88) |
| Proposed 2027 budget book | **No** (damaged tag tree) | **None** | No | — | — | 11 (123,844) |
| Transit benefit set-up guide | **No** | `en-US` | No | — | — | 6 (693) |

### Issues confirmed

- **Spanish rider brochures declare Arabic.** The Spanish Reduced Fare and Ride Free brochures are untagged, and their catalog sets the document language to Arabic: `/Lang(ar-SA)` in the catalog object of `Reduced-Fare-Brochure-Spanish_v1.pdf`, and the same value in the Ride Free brochure. Both were made with Adobe InDesign 19.1 for Windows; the English versions (InDesign 19.2 for Mac) are tagged and declare `en-US`.
- **Permit replacement application.** The application is untagged (Adobe Illustrator 26.5) and declares no language; veraPDF reports 104 text items whose language cannot be determined. Its only title is the file code “RTA-FP-0056 Permit Replacement Application Pad 24_v4”.
- **Rider applications and English brochures.** These are tagged, but their tags are flat. Every block is a paragraph (`P`) or span, with no headings. The tags hold 1 to 5 lists, and every figure lacks alternative text (7 figures across the four files).
- **No fillable fields.** None of the three applications has form fields (`Form: none`), so they can only be printed and filled in by hand. The Ride Free application says on page 1 that applications for new, renewal, and replacement permits can be made online at fares.rtachicago.org; that portal is outside this audit and was not tested.
- **Proposed 2027 budget book.** The 300-page PDF is not marked as tagged, declares no language, and has no title.
  - Its tag tree is damaged: `pdfinfo -struct` stops with “Nums object is wrong type”.
  - veraPDF reports 81,041 content items that are neither tagged nor marked as artifacts, 42,617 text items with no language, and 38 links without a tag or description.
  - It has no bookmarks (no `/Outlines` entry), so the 300 pages cannot be navigated by section in a PDF viewer either.
  - The producer is “macOS Version 26.7 Quartz PDFContext”, which suggests that the file was combined or saved through macOS, a route that does not keep tags.
  - The text itself is real, except on 3 pages that are images only: the cover, the “Appendix E: Debt Management” divider (page 250), and the back cover.
  - Page 20 of the book states that the budget is open for public comment from November 3 through December 4.
- **Budget executive summaries.** Both are tagged, but most figures have no alternative text (11 of 15 in English, 12 of 15 in Spanish): icons, illustrations, the CTA, Metra, and Pace logos, and a QR code whose address also appears as text. The English version tags 4 headings; the Spanish version tags none, although it shows the same large headings as the English version.
- **Transit benefit set-up guide (My Transit Benefit).** The guide is untagged. Its visible headings (“Introduction”, “Setup Options”, “Decision 1: …”) and lists are therefore not available to assistive technology. The language (`en-US`) is declared, and all text is real text.
- **FOIA request form (DOCX).**
  - Every paragraph uses the Normal style, including the title “Freedom of Information Request”.
  - The space for describing the requested records is an empty floating text box with no name.
  - The two checkboxes (commercial and non-commercial purpose) are legacy form fields, both named `Check2`, with no help text.
  - The form says that a letter or email with the request is also accepted.
- **Document title.** No PDF sets `DisplayDocTitle`. Ten of the 12 have no `dc:title` in their metadata; the NITA Act summary's is empty, and the permit replacement application's is its file code. A PDF viewer therefore shows the file name, for example `Ride-Free-Brochure-Spanish_v1.pdf`, instead of a title. The DOCX has no title either.

### No issue observed

- **Real text:** every document is real text, not scanned images, apart from the three budget book pages above. All fonts are embedded.
- **NITA Act summary and timeline:** the most complete structure in the set. It was made with Acrobat PDFMaker for Word and has 39 headings, 114 list elements, one table, 33 bookmarks, and a declared language. veraPDF reports two heading-nesting errors, two list-structure errors, one link without a description, and the missing title.
- **Saved copies:** all ten saved copies match the live files.

## Limits

- Machine checks cover only part of PDF/UA and of the WCAG criteria that apply to documents. They cannot judge reading order, whether alternative text is accurate, whether the tags match the visual content, or whether a table is read correctly. No document was opened with a screen reader in this part.
- veraPDF's “content not marked as artifact” failures include decorative content. Their count shows how much of a file is untagged, not how many barriers it contains.
- The language value in the Spanish brochures was read from the file. How each screen reader handles it (for example, switching to an Arabic voice) was not tested; it is added to the VoiceOver session in Step 3 part D.
- Only the 13 documents above were checked. The website links about 836 other PDFs and 16 DOCX files; the Travel Assistance Digital Library links further versions of the Spanish brochures, which were not checked.
