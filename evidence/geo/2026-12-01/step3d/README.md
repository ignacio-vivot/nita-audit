# GEO Step 3 part D — visibility and accuracy opportunities (2026-12-01)

This folder supports Step 3 part D of the [GEO work plan](../../../../docs/audit/04-geo/geo-audit-plan.md#step-3--assess-interpretation-authority-and-opportunities). It uses the 157 scored answers ([fourth pass](../step2c-scoring/README.md)) to ask two questions:
- on which topics platforms cite sources other than NITA and My Transit Benefit;
- what causes each answer that is not correct, presents the RTA as current, sends riders to RTA-named portals or offices, or confuses NITA with another organization.

Each cause is traced to the websites or to a third-party source, and the third-party pages involved were rechecked live. The findings are in the GEO reports for [nita.illinois.gov](../../../../docs/audit/04-geo/nita-illinois-gov.md) and [mytransitbenefit.com](../../../../docs/audit/04-geo/mytransitbenefit-com.md).

## Conditions

- **Date:** 2026-12-01, 17:57 to 18:07 UTC.
- **Connection:** a US connection with a Chicago, Illinois IP address (checked at 17:57 UTC).
- **Tools:** curl 8.7.1, poppler `pdftotext` and `pdftoppm` 24.11.0, Python 3 scripts that use only the standard library, and the built-in browser, not signed in, for pages that return no text to curl.
- **Pages not read:** one page showed a security check and was not read; the check was not bypassed.

## Files

| File | Content |
| --- | --- |
| `cause-review.tsv` | The reviewer's cause for each of the 63 traced answers, with the source and a note |
| `trace_table.py`, `answer-trace.csv` | All 157 answers: scores, cited source classes and non-official hosts, and the traced cause |
| `prompt-citations.csv` | For each of the 40 prompts: answers, answers citing an official website, correct answers, and the non-official hosts cited most often |
| `third-party-urls.tsv`, `third_party_check.py`, `third-party-check.csv` | 26 third-party pages cited by the traced answers, rechecked with curl. For each page: response, RTA and NITA names, RTA and NITA web addresses, monthly dollar amounts, the transit benefit limits named, and ADA certification hours. Rows with a `step2b_id` were also reviewed in [Step 2 part B](../../2026-11-30/step2b/README.md) |
| `third-party-browser-check.txt` | The three pages that returned no text to curl: CHI 311 (read in the browser), Access Living (security check, not read), and a scanned Lemont Township form (read by eye) |

### Cause categories

| Cause | Meaning |
| --- | --- |
| RTA-only official document | The answer cites a NITA or My Transit Benefit document or post that names only the RTA ([Step 3 part C](../step3c/README.md)) |
| Conflict between NITA pages | The answer follows one of two NITA pages that disagree |
| Third-party page names the RTA | A cited third-party page presents the RTA programs or offices as current |
| Third-party page with an outdated value | A cited third-party page gives a figure that is no longer current |
| No program answer on the website | No My Transit Benefit page answers the question, so the answer relies on other sources (`AEO-MTB-002`, `AEO-MTB-003`) |
| Another organization named NITA | The answer describes or mentions another organization with the same initials |
| Prompt uses the RTA name | The prompt itself names the RTA (P-NITA-02, 08, 10) |
| Recent change not yet reflected | The fact changed shortly before the test |
| Not traceable to a cited source | No cited source that could be read contains the claim, or no source is cited |

An answer can have more than one cause.

## Results

### Topics where platforms cite other sources

[`prompt-citations.csv`](prompt-citations.csv).

- **NITA prompts:** 92 of 115 answers cite `nita.illinois.gov`. The topics with the fewest official citations are the following.
  - **Fares (P-NITA-05 to 07):** 2 of 9 answers cite NITA. The others cite CTA, Metra, and an independent fare guide. The service boards set these fares, so citing them is expected. The one incorrect fare comes from a news report (see below).
  - **ADA Paratransit call line, travel information, and safety reporting (P-NITA-14, 17, 18):** 4 of 9 cite NITA; the rest cite Pace, Metra, and City pages.
- **My Transit Benefit prompts:** 15 of 42 answers cite `mytransitbenefit.com`.

  | Topic (prompts) | Answers | Cite the program website | Correct | Sources cited most often |
  | --- | --- | --- | --- | --- |
  | Employer law (P-MTB-07, 11) | 9 | 0 | 9 | `ilga.gov`, a benefits vendor's help center, the CTA page, a law firm |
  | 2026 limit (P-MTB-03) | 6 | 0 | 6 | `irs.gov`, benefit providers |
  | Tax savings (P-MTB-02, 09) | 6 | 1 | 6 | `irs.gov`, `ilga.gov`, benefit providers, the State benefits page |
  | Unused funds and using the card (P-MTB-05, 06) | 6 | 2 | 0 (all unverified) | Ventra, benefit providers, a DuPage County PDF |

- **The CTA transit benefit page:** `transitchicago.com/transitbenefit/` is cited in 10 program answers (Gemini 5, Google AI Mode 5), and 4 of them are not correct.
  - It gives “$325 per month” and calls the program the “CTA / Ventra Transit Benefit Program”.
  - The Ventra page, cited in 7 program answers, gives “up to $270 per month” and calls it the “Ventra Transit Benefits Program”.
  - Both were unchanged on 2026-12-01 ([`third-party-check.csv`](third-party-check.csv), T01 and T05).

### Causes of the traced answers

[`cause-review.tsv`](cause-review.tsv), [`answer-trace.csv`](answer-trace.csv). 63 answers were traced: every answer not scored correct (22), and every correct answer that presents the RTA as current, names an RTA portal or office, or mentions another organization called NITA (41).

| Cause | Answers (any) | Not correct (22) | RTA as current (29) | RTA-named portal or office (33) |
| --- | --- | --- | --- | --- |
| RTA-only official document | 23 | 0 | 20 | 23 |
| Third-party page names the RTA | 11 | 1 | 8 | 9 |
| No program answer on the website | 11 | 11 | 1 | 1 |
| Another organization named NITA | 10 | 2 | 0 | 0 |
| Prompt uses the RTA name | 10 | 2 | 10 | 8 |
| Not traceable to a cited source | 10 | 5 | 5 | 5 |
| Third-party page with an outdated value | 6 | 6 | 1 | 1 |
| Conflict between NITA pages | 4 | 4 | 1 | 1 |
| Recent change not yet reflected | 1 | 1 | 0 | 0 |

- **RTA presented as current:** the main cause is NITA's own RTA-only documents (`GEO-NITA-007`). Third-party pages that still describe the RTA programs come next, in 8 answers, all from Gemini or Google AI Mode.
- **Answers not correct:** almost all trace to the program website or to third-party pages. None comes from an RTA-only official document.
  - **No program answer on the website (11):** questions on unused funds, card use, and employer fees.
  - **Outdated third-party values (6):** the CTA page's $325 limit in 4 answers, a 2025 news report of a planned CTA fare increase, and a 2021 purchase-terms PDF.
  - **Conflicts between NITA pages (4):** the ADA Paratransit call hours and the “third Thursday” wording.
- **Another organization named NITA (10):** Gemini cites the National Institute for Trial Advocacy website in 3 answers. Six more mention it without citing it, and Google AI Mode answers P-NITA-19 (second run) about the federal NTIA (`GEO-NITA-004`).

### Third-party sources, rechecked

[`third-party-check.csv`](third-party-check.csv), [`third-party-browser-check.txt`](third-party-browser-check.txt).

| Source | Cited in | On 2026-12-01 |
| --- | --- | --- |
| [CHI 311, “Apply for Reduced Fare Program (RTA)”](https://311.chicago.gov/s/article/Apply-for-Reduced-Fare-Program-RTA?language=en_US) (City of Chicago, MOPD) | 4 answers (Gemini) | Dated 2018-12-12. Names only the RTA and links the RTA website. Describes an earlier process (separate “Senior Application”, permits in 3 to 4 weeks) and does not mention the online portal |
| [44th Ward, “Senior Reduced Fare – Regional Transportation Authority (RTA)”](https://www.44thward.org/resources/seniors/senior-reduced-fare-regional-transportation-authority-rta/) | 3 (Gemini) | RTA named 10 times, NITA never |
| [“How to Apply for an RTA Reduced Fare Permit”](https://dodecahedron-chartreuse-7jej.squarespace.com/s/How-to-Apply-for-Reduced-Fare-Permits-1.pdf) (PDF on a Squarespace host; owner not identified) | 3 (Gemini) | Sends readers to `rtachicago.org` and `fares.rtachicago.org` |
| [SWCCCASE, “Applying for ADA Paratransit service”](https://www.swcccase.org/programs/step-division-of-rehabilitation-services-drs/applying-for-ada-paratransit-service) | 2 (AI Mode) | Describes the RTA certification process |
| [City of Chicago MOPD, “CTA/RTA Customer Service Center Information”](https://www.chicago.gov/city/en/depts/mopd/supp_info/CTA_RTA_Customer_Service_Center_Information.html) and [Kane County Clerk, “RTA Pass”](https://clerk2.kanecountyil.gov/VitalRecords/Pages/RTA-Pass.aspx) | 1 each (Gemini, travel information) | RTA named 9 and 12 times, NITA never |
| travelinstruction.org, Lemont Township (scanned RTA form), DuPage County (“RTA Product Choices”), Ogletree | 1 each | Name only the RTA |
| [City of St. Charles](https://www.stcharlesil.gov/Resources/Getting-Around/RTA-Ride-Free-and-Reduced-Fare-Programs), [Jackson Lewis](https://www.jacksonlewis.com/insights/illinois-enacts-pre-tax-commuter-benefits-requirement) | Not cited in the traced answers (Step 2 part B) | Still name only the RTA |
| [Wikidata, Regional Transportation Authority (Q3423544)](https://www.wikidata.org/wiki/Q3423544) | Not cited | Description still “transit operator and planner in Northeastern Illinois”; no end time or dissolution date; official website still `rtachicago.org`. It does have “replaced by” NITA (Q139741961) |
| [CTA transit benefit page](https://www.transitchicago.com/transitbenefit/) and [Ventra transit benefits page](https://www.ventrachicago.com/transitbenefits/) | 10 and 7 program answers | $325 and $270 a month; “CTA / Ventra Transit Benefit Program” and “Ventra Transit Benefits Program” |
| CBS News Chicago, [“CTA announces fare, pass increases for 2026”](https://www.cbsnews.com/chicago/news/cta-announces-fare-pass-hike-2026/) (2025-10-13) | 1 (ChatGPT) | Reports a planned 2026 increase. The [CTA fares page](https://www.transitchicago.com/fares/) still shows $2.50 and $2.25 on 2026-12-01 |
| Edenred 2021 purchase-terms PDF | 1 (ChatGPT) | `404` |
| Pace: [paratransit](https://www.pacebus.com/paratransit), [ADA](https://www.pacebus.com/ada), [reduced fares](https://www.pacebus.com/reduced-and-ride-free-fares), [2026 ADA Paratransit Customer Guide](https://www.pacebus.com/sites/default/files/2026-10/2026%20ADA%20Paratransit%20Customer%20Guide%20-%20Revised%2010-27-26%20-%20ENGLISH.pdf), [NITA Travel Information Center](https://www.pacebus.com/directory/nita-travel-information-center) | 5, 3, 3, 3, and 1 | Name NITA, not the RTA. Give the NITA ADA Paratransit Certification line as 8:30 a.m. to 5 p.m. |
| [CTA reduced fare programs](https://www.transitchicago.com/reduced-fare-programs/) | 5 | Names NITA, not the RTA |

- **The partner rider pages are current:** Pace's ADA, paratransit, and reduced fare pages and CTA's reduced fare page name NITA.
  - Two Gemini answers in the second run cite only Pace pages, or Pace and an unrelated transit agency, and still use the RTA name: P-NITA-11 and P-NITA-13. Their wording could not be traced to a source.
- **ADA Paratransit call hours:**
  - Pace's page and its 2026 guide (revised 2026-10-27) give 8:30 a.m., the same as NITA's Riders page.
  - NITA's Accessible transit page gives 8:00 a.m. (`SEO-NITA-027`).
  - The three answers to P-NITA-14 split between the two NITA pages.
- **Ride Safe:** NITA launched it on 2026-11-19, 12 days before the Gemini test. One Gemini answer does not mention it.

### Checks with no new finding

- **Fares:** the CTA, Metra, and Pace fares on NITA's pages match the service boards (fact sheet). The one incorrect fare comes from a news report of a planned increase, and NITA's own page is correct. No GEO change is needed.
- **ADA call hours and board meeting wording:** covered by `SEO-NITA-027` and `AEO-NITA-003`. The Pace guide supports 8:30 a.m.; the team should confirm the correct hour.
- **Another organization named NITA:** covered by `GEO-NITA-004`.
- **Gemini's “Regional Transportation Authority” labels for `nita.illinois.gov`:** where they come from cannot be verified from public tests (Step 2 part C).

## Limits

- **One reviewer:** causes are the reviewer's reading of each answer and its cited sources, with the reason in a note. A cited source shows what the platform listed, not what it actually used.
- **Not traceable:** 10 answers have a cause that could not be traced: no source was cited, or the cited sources that could be read do not contain the claim.
- **Changing pages:** third-party pages were read on 2026-12-01. Some answers were captured on 2026-11-30, and the pages may have differed then.
- **Not read:** the Access Living page, cited in 3 answers, could not be read (security check).
