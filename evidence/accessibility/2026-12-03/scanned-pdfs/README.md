# Accessibility — scanned PDFs linked from About NITA and Contact (2026-12-03)

Machine checks of the two PDFs that the GEO review found to be scans with no text (formerly `GEO-NITA-003`), moved to the accessibility section by team decision on 2026-12-03. The Spanish Title VI complaint form, linked next to the English one, was checked for comparison. The method is the same as in [Step 2 part E](../../2026-11-30/step2e/README.md).

All checks ran on 2026-12-03 with curl 8.7.1, poppler `pdfinfo`, `pdffonts`, and `pdftotext` 24.11.0, and veraPDF 1.30.0 with its PDF/UA-1 profile ([`run-meta.txt`](pdf-checks/run-meta.txt)), through a US connection with a Chicago, Illinois IP address.

## Documents

| Document | Linked from (link text) | Link URL | Served from | Saved copy |
| --- | --- | --- | --- | --- |
| Board by-laws | [About NITA](https://nita.illinois.gov/about-nita) (“by-laws”) | `https://nita.illinois.gov/sites/default/files/documents/aboutus/16-RTA%20Board%20By-Laws.pdf` | `http://nita.illinois.gov/uploads/files/general/Drupal-Old/documents/aboutus/16-RTA%20Board%20By-Laws.pdf` | [`board-by-laws.pdf`](docs/board-by-laws.pdf) |
| Title VI complaint form (English) | [Contact](https://nita.illinois.gov/contact) (“NITA Title VI Complaint Form”) | `https://nita.illinois.gov/sites/default/files/documents/aboutus/Title%20VI%20Complaint%20Form.pdf` | `http://nita.illinois.gov/uploads/files/general/Drupal-Old/documents/aboutus/Title%20VI%20Complaint%20Form.pdf` | [`title-vi-complaint-form.pdf`](docs/title-vi-complaint-form.pdf) |
| Title VI complaint form (Spanish) | [Contact](https://nita.illinois.gov/contact) (“Formulario de queja del Titulo VI.”) | `https://nita.illinois.gov/sites/default/files/documents/aboutus/Spanish-Title-VI-Complaint-Form.pdf` | `http://nita.illinois.gov/uploads/files/general/Drupal-Old/documents/aboutus/Spanish-Title-VI-Complaint-Form.pdf` | [`title-vi-complaint-form-spanish.pdf`](docs/title-vi-complaint-form-spanish.pdf) |

Download status and redirects: [`download.txt`](pdf-checks/download.txt). Hashes: [`documents-sha256.txt`](documents-sha256.txt).

## Method

For each PDF, in `pdf-checks/`: `pdfinfo -isodates` (metadata, tagging, form fields), `pdfinfo -struct` (tag tree), `pdffonts` (fonts), `pdftotext` (character count of extractable text), and veraPDF with the PDF/UA-1 profile (JSON, every failed check listed). Page 1 of each scanned file was rendered with `pdftoppm` at 72 dpi (`pages/`).

## Results

| Document | Pages | Producer | Tagged | Fonts | Extractable text | Form fields | veraPDF failed rules (checks) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Board by-laws | 17 | Xerox WorkCentre 5645 | No | None | None (17 characters, one page break per page) | None | 6 (22) |
| Title VI complaint form (English) | 2 | KONICA MINOLTA bizhub C454e | No | None | None (2 characters, one page break per page) | None | 6 (7) |
| Title VI complaint form (Spanish) | 2 | Adobe PDF Library 11.0 (Acrobat PDFMaker 11 for Word) | Yes | 5 | 2,694 characters | None | 6 (34) |

- **Board by-laws and English Title VI form:** every page is a single scanned image, with no text layer, no fonts, and no tags. veraPDF reports the page content as neither tagged nor marked as an artifact (17 and 2 checks), no `MarkInfo`, no structure tree, and no `DisplayDocTitle`. The English form's only stored title is the copier's job name, “16th Floor Mailroom COLOR Copier-20170508154415” ([render](pages/title-vi-complaint-form-1.png)). The by-laws file has no stored title ([render](pages/board-by-laws-01.png)).
- **Spanish Title VI form:** a tagged Word export with real text. veraPDF reports 25 figure tags without alternative text, 3 links without a description, and one font not embedded. Its text names the RTA (“ayudar al RTA en procesar su queja”, “Regional Transportation Authority”) and asks for a printed or typed form sent by mail. These issues are recorded for context; the Spanish form is not part of the finding beyond the comparison.
- **Neither Title VI form has form fields,** so each must be printed and filled in by hand.

Machine checks cannot confirm reading order or the quality of alternative text in the tagged file.
