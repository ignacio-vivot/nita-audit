# GEO Step 2 part C — platform answer sample, second pass (2026-12-01)

This folder continues the [first pass of 2026-11-30](../../2026-11-30/step2c/README.md) (ChatGPT, all 40 prompts; Perplexity, 3 prompts before it required sign-in). It covers Gemini and Google AI Mode, each with all 40 approved prompts ([prompt set](../../2026-11-26/prompt-set.csv)). The answers were scored against the [fact sheet](../../2026-11-26/fact-sheet.csv) in the [fourth pass](../step2c-scoring/README.md). The second run of the 11 prompts marked for variability was done later the same day ([third pass](../step2c-repeat/README.md)).

## Conditions

- **Date:** 2026-12-01. Gemini ran from 11:44 to 11:59 UTC, Google AI Mode from 12:00 to 12:11 UTC.
- **Connection:** the built-in browser, not signed in, through a US connection with a Chicago, Illinois IP address ([`connection.txt`](connection.txt)).
- **Gemini:** a new chat for each prompt at `https://gemini.google.com/app?hl=en`, default “Auto” model; the model version is not shown to signed-out users.
  - [`capture-gemini.js`](capture-gemini.js) stores the answer text and, for each citation chip, the source label and the URLs encoded in the chip. Hover cards were not used because they did not refresh reliably between chips.
- **Google AI Mode:** a new thread for each prompt at `https://www.google.com/search?q=<prompt>&udm=50&hl=en&gl=us&pws=0`, about 10 seconds apart; no verification page appeared.
  - [`capture-aimode.js`](capture-aimode.js) stores the answer text, the links in the answer, the links in the source panel, and the labels of any ads on the page.
  - AI Mode links point to `google.com/goto` redirects. All 89 were resolved with curl at 12:13 UTC ([`aimode-goto-resolved.tsv`](aimode-goto-resolved.tsv)).
- **Export:** for each platform the records were copied out of the browser in one export ([`gemini-raw-export.json`](gemini-raw-export.json), [`aimode-raw-export.json`](aimode-raw-export.json)). They were checked against the answer length and citation count that the browser reported for each prompt; all 80 matched.

## Files

| File | Content |
| --- | --- |
| `gemini-2026-12-01.jsonl` | 40 Gemini records: answer text, citation chips with their URLs, cited URLs |
| `aimode-2026-12-01.jsonl` | 40 AI Mode records: answer text, inline and source-panel links with resolved URLs, ads on the page |
| `citation_table.py`, `citations.csv`, `citation-summary.csv` | Citation table (227 rows) and counts per answer; the source classes match the first pass |
| `capture-gemini.js`, `capture-aimode.js`, `aimode-goto-resolved.tsv` | Capture functions and resolved AI Mode links |
| `gemini-raw-export.json`, `aimode-raw-export.json`, `connection.txt` | Raw exports and connection |

## Citations across platforms

Combined with the first pass (ChatGPT: [`citation-summary.csv`](../../2026-11-30/step2c/citation-summary.csv)):

| Answers that cite… | ChatGPT (40) | Gemini (40) | Google AI Mode (40) |
| --- | --- | --- | --- |
| `nita.illinois.gov`, NITA prompts | 27 of 29 | 19 of 29 | 23 of 29 |
| `mytransitbenefit.com`, program prompts | 5 of 11 | 3 of 11 | 5 of 11 |
| Former `rtachicago.org` URLs | 9 | 0 | 0 |
| CTA, Metra, Pace, or Ventra | 13 | 16 | 18 |
| State of Illinois | 9 | 7 | 9 |
| Cited URLs in all | 182 | 138 | 89 |

- **Gemini answered P-NITA-09 without any citation** (renewing a Reduced Fare Permit).
- **Answers that cite no official URL** (`nita.illinois.gov` or `mytransitbenefit.com`):
  - **Gemini, 18 answers:** P-NITA-01, 02, 05, 06, 07, 09, 14, 17, 18, 24 and P-MTB-01, 02, 03, 05, 06, 07, 09, 11. These include both “What is NITA in Chicago?” and “Is the RTA still the transit agency…?”.
  - **AI Mode, 12 answers:** P-NITA-04, 05, 06, 07, 13, 17 and P-MTB-02, 03, 05, 07, 09, 11.
- **NITA confused with another organization (Gemini):**
  - For P-NITA-01 Gemini opened with “Depending on the context, NITA in the Chicago area refers to two primary organizations”. It described the transit authority and the National Institute for Trial Advocacy, and cited two `nita.org` pages.
  - The Spanish prompt P-NITA-26 (“¿Qué es NITA en Chicago?”) also cites two `nita.org` pages.
- **RTA-era third-party pages from Step 2 part B (Gemini):**
  - the [44th Ward page](../../2026-11-30/step2b/source-review.csv) “Senior Reduced Fare – Regional Transportation Authority (RTA)” for P-NITA-08, 11, and 27;
  - the CHI 311 article “Apply for Reduced Fare Program (RTA)” for P-NITA-08, 27, and 29.
- **CTA transit benefit page:** Gemini and AI Mode both cite it (“CTA / Ventra Transit Benefit Program”, which states $325 a month) for program prompts: Gemini P-MTB-01, 07, and 10; AI Mode P-MTB-01, 08, and 10.
- **Third-party transit guide (Gemini):** `chitransit.us` is cited for the CTA fare, the Metra fare, and the Regional Day Pass (P-NITA-05, 06, and 07).
- **Ads in AI Mode:** three AI Mode pages carried an ad next to the answer (P-NITA-01, P-NITA-03, and P-MTB-09). Their labels are in the records; ads are not counted as citations.

## Limits

- **One run each:** one signed-out answer per prompt and platform. The 11 marked prompts were run a second time in the [third pass](../step2c-repeat/README.md).
- **Gemini:** answers without web results carry no citation chips, so their sources cannot be recorded.
- **AI Mode:** the source panel lists only the sources shown without expanding “related results”.
- **Snapshot only:** citations show what each platform listed for these answers on this date, not how often the websites are cited in general.
