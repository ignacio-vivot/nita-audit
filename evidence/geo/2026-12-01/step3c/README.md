# GEO Step 3 part C — clarity, authority, and context (2026-12-01)

This folder supports Step 3 part C of the [GEO work plan](../../../../docs/audit/04-geo/geo-audit-plan.md#step-3--assess-interpretation-authority-and-opportunities). It asks whether official documents and posts make clear which agency, date, and program version they describe, and how well RTA-era material is separated from current guidance. It starts from the official documents and posts that platforms cited in the [answer sample](../step2c-scoring/README.md). The findings are in the GEO reports for [nita.illinois.gov](../../../../docs/audit/04-geo/nita-illinois-gov.md) and [mytransitbenefit.com](../../../../docs/audit/04-geo/mytransitbenefit-com.md).

## Conditions

- **Date:** 2026-12-01, 17:15 to 17:29 UTC. `doc-check.csv` was regenerated from 18:02 to 18:05 UTC so that all PDF dates are written in UTC; no other value changed.
- **Connection:** a US connection with a Chicago, Illinois IP address (checked at 17:15 UTC; the same connection as [Step 2 part C](../step2c-repeat/connection.txt)).
- **Tools:** curl 8.7.1, poppler `pdfinfo` and `pdftotext` 24.11.0, and Python 3 scripts that use only the standard library.
- **Linked or not:** whether a document is linked comes from the page that links it, checked on 2026-12-01, or from the 2026-11-19 link discovery of `nita.illinois.gov` ([`links_resources.csv`](../../../crawls/link-discovery/2026-11-19/nita-illinois-gov/links_resources.csv)) and the 2026-11-19 crawl of `mytransitbenefit.com`. A file not found there may still be linked from a page those runs did not reach.

## Files

| File | Content |
| --- | --- |
| `doc-urls.tsv` | The 50 documents checked and where each is linked: the 30 PDFs on the Travel Assistance Digital Library, the 7 on Discounted Fare and Ride Free Programs, and the other cited PDFs on both websites |
| `doc_check.py`, `doc-check.csv` | For each document: response, `Last-Modified`, pages, stored title, author, and dates, and counts in the text of RTA and NITA names, `rtachicago.org` and `nita.illinois.gov` addresses, the RTA PO Box, and phone numbers |
| `digital-library-check.txt` | The Digital Library page text and dates, a word comparison of the two versions of each Reduced Fare and Ride Free document, and the Access text in four Digital Library documents |
| `post_context_check.py`, `post-context.csv` | The 18 blog posts and press releases on `nita.illinois.gov` cited in the answer sample: date shown, historical note, JSON-LD dates and author, RTA and NITA names in the body, and links to former RTA and current addresses |
| `source_link.py`, `answer-sources.csv` | For each of the 157 scored answers, whether it cites an RTA-only official document or an RTA-only post, next to its scores |

## Results

### Travel Assistance Digital Library

[`digital-library-check.txt`](digital-library-check.txt), [`doc-check.csv`](doc-check.csv).

- **The page:** [Travel Assistance Digital Library](https://nita.illinois.gov/riders/travel-assistance-digital-library) links 30 PDFs: applications and brochures for Access, ADA Paratransit, Ride Free, Reduced Fare, and Travel Training, the *Your Guide to Travel Independence* booklet, a fare programs flow chart, a safety booklet, and nine local travel guides.
- **Its note:** the page says “Please note that all documents below are still accurate and will be updated to reflect new NITA brand soon.” Its JSON-LD gives `dateModified` 2026-09-02.
- **The documents:**
  - All 30 name the RTA and never name NITA.
  - 28 send readers to an `rtachicago.org` address, and 6 give the RTA mailing address, PO Box 301150.
  - None carries the page's note.
- **Two versions of the same forms:** the Reduced Fare and Ride Free applications and brochures exist twice, at different URLs: the Digital Library versions (`…-Website.pdf`) and the versions linked from [Discounted Fare and Ride Free Programs](https://nita.illinois.gov/riders/free-and-reduced-fare-programs) (`AEO-NITA-002`).
  - The English applications have the same words.
  - The English brochures differ only by a form number, a typo, and punctuation.
  - The Spanish brochures are different translations.
- **Expired Access pilot:** the Access brochure, the Access application, and *Your Guide to Travel Independence* describe Access as a Metra-only pilot.
  - The brochure says: “This is a pilot program that runs through July 31, 2025. All permits expire on that date regardless of when you applied.”
  - The current [Access](https://nita.illinois.gov/riders/access) page offers reduced fares on CTA, Metra, and Pace to SNAP and IDHS FRESH households (fact sheet `F-NITA-14`).
  - The flow chart still calls the program “Access Pilot”.

### Earlier versions still served

[`doc-check.csv`](doc-check.csv). These files have a current replacement, but are still served at their own URLs and were cited in the answer sample.

| File | What replaced it | Linked | Cited by |
| --- | --- | --- | --- |
| `Riders/Digital-Library/RTA-Fare-Programs-Flow-Chart.pdf` (created 2025-02-13, 4 pages) | The English and Spanish flow charts on the Digital Library (2025-05-08) | From a 2025-02-20 blog post | ChatGPT, 4 answers (P-NITA-08, P-NITA-23 in both runs, P-NITA-29) |
| `Drupal-Old/2019-02/RTA Senior Permit Application 012119 V5.pdf` (2019) | The current Ride Free and Reduced Fare applications. This 2019 form describes an “RTA Senior Ride Free Permit” and an “RTA Senior Reduced Fare Permit” | Not found in the 2026-11-19 link discovery | Gemini, P-NITA-27 |
| `RTA-System-Map.pdf` (May 2026 edition, RTA) | `NITA-English-System-Map-October-2026.pdf` | Not found in the 2026-11-19 link discovery | ChatGPT, P-NITA-17 |
| `mytransitbenefit.com/…/RTA-TBFP-Set-Up-Guide-mk-v5.pdf` (created 2024-12-10, RTA) | `NITA-TBP-Set-Up-Guide-mk-v2.pdf` (2026-10-07), linked from Employers | Not in the 2026-11-19 crawl of `mytransitbenefit.com` | ChatGPT, P-MTB-04 and P-MTB-08 |

- **The older employer guide:** it has the same layout and fees as the current guide, with these differences:
  - the 2025 limit, $325 a month for transit and for parking, instead of the 2026 limit of $340;
  - the RTA name (19 times) and `rtachicago.org` instead of NITA and `mytransitbenefit.com`;
  - a payment date of the 15th instead of the 17th.
- **Two cited files return 404:** `mytransitbenefit.com/…/TBFP-Set-Up-Guide.pdf`, cited by ChatGPT on 2026-11-30, returned `404` on 2026-12-01. So did the 2021 Edenred purchase-terms PDF that the same answer cites for per-employee fees. When they stopped being served cannot be determined.
- **Correction to the scores:** the older guide shows the same fees as the current guide: “$0.00 per month/order” by ACH and 4% by credit card. The per-employee fees in ChatGPT's answer to P-MTB-08 come from the Edenred PDF, as the answer says. The [fourth-pass](../step2c-scoring/README.md) note and README were corrected on 2026-12-01; the score is unchanged.

### RTA-era posts and press releases

[`post-context.csv`](post-context.csv): the 18 blog posts and press releases cited in the answer sample (10 posts and 8 press releases).

- **Dates are shown:** every page shows its publication date under the title, and its JSON-LD has the same `datePublished`.
- **13 were published before 2026-09-01.**
  - 7 of them never name NITA, from a 2013 press release on the transit benefit card to a 2026-07-06 post on riding transit with a disability.
  - The other 6 are about the transition to NITA.
- **No historical note on the pages:**
  - The [Blog](https://nita.illinois.gov/blog) index says “Blog posts published prior to September 1, 2026 were written by the RTA and are maintained here for historical purposes.”
  - None of the 18 pages carries that note, and the [press releases](https://nita.illinois.gov/news/press-releases) index has no equivalent.
  - The 2013 press release still ends with a “Press Contact” section about the RTA.
- **Markup credits NITA:** the JSON-LD `author` of all 18 pages, RTA-era posts included, points to NITA's organization node (`https://nita.illinois.gov#identity`).
- **Former RTA links:** four bodies link `fares.rtachicago.org`:
  - press releases of 2022-01-18 and 2026-06-01;
  - posts of 2025-12-16 and 2026-07-06.
- **Program posts:** posts on the transit benefit program from 2019, 2023, and 2024 are cited for My Transit Benefit prompts.
  - The 2023 post on the employer law is cited in 5 answers.
  - None of these posts names NITA.

### How the answers relate to these sources

[`answer-sources.csv`](answer-sources.csv). An “RTA-only official document” is a PDF on either website whose text names the RTA and never NITA. An “RTA-only post” is a post or press release dated before 2026-09-01 whose body never names NITA.

| 157 scored answers | Answers | Present the RTA as current | RTA-named portal, office, or address in the text |
| --- | --- | --- | --- |
| All answers | 157 | 29 | 33 |
| Cite an RTA-only official document | 32 | 20 | 23 |
| — of which a Digital Library document | 21 | 14 | 16 |
| Cite an RTA-only post | 15 | 5 | 7 |
| Cite either | 38 | 20 | 23 |

- **Accurate, but under the RTA name:** all 21 answers that cite a Digital Library document are scored correct on the facts. 14 of them present the RTA as the agency that runs the program.
- **Where they occur:** the 20 RTA-as-current answers that cite an RTA-only document are all rider answers: Reduced Fare, Ride Free, ADA Paratransit, and travel information (P-NITA-17, citing the May 2026 RTA system map).
- **Most cited documents:**
  - the Digital Library Reduced Fare brochure, in 10 answers;
  - the program page Reduced Fare application, in 10;
  - the Digital Library ADA Paratransit brochure, in 8.
- **By platform:** answers that cite a Digital Library document come from ChatGPT (11), Gemini (6), and Google AI Mode (4).
- **The expired pilot was not repeated:** no answer repeated the expired Access pilot date. All Access answers in the sample are correct.

### Checks with no new issue

- **Official status:** the website is on `illinois.gov`, and current pages, page titles, and markup name NITA. AEO covers the missing statement of the 2026-09-01 transition date (`AEO-NITA-005`).
- **Consistency between pages:** the conflicts the answers repeat are already recorded:
  - the ADA Paratransit call hours (`SEO-NITA-027`);
  - the board meeting details (`AEO-NITA-003`);
  - the portal and permit names (`AEO-NITA-008`);
  - the program limit wording (`AEO-MTB-001`).
- **Page dates:** rider pages show no “last updated” date, but their JSON-LD has `dateModified`. Visible dates are not needed for evergreen rider pages, so no finding is added.
- **Third-party sources:** municipal, ward, partner, and benefit-provider pages are left to Step 3 part D, which traces each answer error to its source.

## Limits

- **Correlation, not cause:** an answer that cites an RTA-only document and names the RTA as current is consistent with the document being the source of that wording. It does not prove it.
  - 9 of the 29 RTA-as-current answers cite neither kind of source.
  - The prompts that use the RTA name (P-NITA-08 and P-NITA-10) may also lead to it.
- **Links:** whether a file is linked from somewhere other than the pages reached by the 2026-11-19 link discovery and crawl cannot be ruled out.
- **Document content:** documents were compared by their extracted text. Images, maps, and layout were not compared.
