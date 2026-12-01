# GEO Step 2 part C — second run of the marked prompts, third pass (2026-12-01)

This folder holds the second run of the 11 prompts marked for variability in the [prompt set](../../2026-11-26/prompt-set.csv) (`repeat_for_variability` = yes), on ChatGPT, Gemini, and Google AI Mode. The first runs are in the [first pass](../../2026-11-30/step2c/README.md) (ChatGPT) and the [second pass](../step2c/README.md) (Gemini and Google AI Mode). Perplexity was not repeated, because it requires sign-in after a few prompts.

The 11 prompts are P-NITA-01, 02, 08, 11, 13, 19, 20, 23 and P-MTB-01, 03, 07.

All answers were scored against the [fact sheet](../../2026-11-26/fact-sheet.csv) in the [fourth pass](../step2c-scoring/README.md).

## Conditions

- **Date:** 2026-12-01. Gemini ran from 13:48 to 13:52 UTC, Google AI Mode from 13:53 to 13:56 UTC, and ChatGPT from 13:57 to 14:03 UTC.
- **Connection:** the built-in browser, not signed in, through a US connection with a Chicago, Illinois IP address ([`connection.txt`](connection.txt)).
- **Method:** the same as the first runs, with a new conversation for each prompt; the capture functions are in [`capture-chatgpt.js`](capture-chatgpt.js), [`capture-gemini.js`](capture-gemini.js), and [`capture-aimode.js`](capture-aimode.js).
  - The 22 AI Mode redirect links were resolved with curl at 13:56 UTC ([`aimode-goto-resolved.tsv`](aimode-goto-resolved.tsv)).
  - The records were checked against the answer length and source count that the browser reported for each prompt; all 33 matched.
- **ChatGPT prompts:**
  - P-MTB-03 and P-MTB-07 had no “View sources” panel, so their sources are the links in the answer.
  - During P-NITA-13 ChatGPT showed an optional “Log in or sign up” box after the answer was complete. It was closed without signing in.

## Files

| File | Content |
| --- | --- |
| `chatgpt-run2.jsonl`, `gemini-run2.jsonl`, `aimode-run2.jsonl` | Normalized second-run records, one per prompt, with `cited_urls` |
| `chatgpt-raw-export.json`, `gemini-raw-export.json`, `aimode-raw-export.json` | The records as exported from the browser |
| `repeat_table.py` | Normalizes the records and compares the two runs |
| `citations.csv` | One row per second-run answer and cited URL (107 rows), with the same source classes as the earlier passes |
| `run-comparison.csv` | For each platform and prompt, both runs side by side: sources, NITA and My Transit Benefit URLs, former RTA URLs, and the URLs and hosts the two runs share |
| `nita-site-name-check.txt` | Site name signals on `nita.illinois.gov` and the labels Gemini gave its citations |

## Results

### Whether an official website is cited

“Official” means `nita.illinois.gov` or `mytransitbenefit.com`.

| Platform | Same result in both runs | Changed between runs |
| --- | --- | --- |
| ChatGPT | 11 of 11 | — |
| Gemini | 10 of 11 | P-NITA-11 (seniors riding free or at a reduced fare): cites `nita.illinois.gov` in the first run, only one non-official source in the second |
| Google AI Mode | 9 of 11 | P-NITA-19 (2027 budget) and P-MTB-01 (What is My Transit Benefit): an official URL in the first run, none in the second |

- **Not cited in either run:**
  - ChatGPT: P-MTB-03 and P-MTB-07.
  - Gemini: P-NITA-01, P-NITA-02, P-MTB-01, P-MTB-03, and P-MTB-07.
  - AI Mode: P-NITA-13, P-MTB-03, and P-MTB-07.
- **No URL in common:** the two runs cite no URL in common for four answers: ChatGPT P-MTB-07, Gemini P-NITA-02 and P-NITA-13, and AI Mode P-NITA-19.
  - For most other answers the runs share between one and four URLs.

### Former RTA URLs

ChatGPT cited former `rtachicago.org` URLs in both runs:
- P-NITA-08: the Reduced Fare application and brochure PDFs, in both runs.
- P-NITA-11 and P-NITA-23: `fares.rtachicago.org`, in both runs.
- P-NITA-13: in the second run only, the RTA ADA Paratransit brochure and *Your Guide to Travel Independence* PDFs.

Gemini and AI Mode cited no former RTA URL in either run.

### NITA confused with another organization

- **Gemini, P-NITA-01:** both runs open with two meanings of NITA. The second is the National Institute for Trial Advocacy.
- **P-NITA-20 (next board meeting):** in both runs, Gemini and AI Mode add a note about the National Institute for Trial Advocacy after giving the NITA meeting.
- **AI Mode, P-NITA-19, second run:** the answer to “What is in NITA's proposed 2027 budget, and how can I comment on it?” is about the federal NTIA (National Telecommunications and Information Administration). It does not mention the Northern Illinois Transit Authority, and cites five federal and trade sources. The first run answered about NITA and cited `nita.illinois.gov`.

### Changes in facts between runs (to be scored)

- **2026 transit benefit limit (P-MTB-01):**
  - AI Mode's second run gives “$325 per month”, citing the CTA transit benefit page; its first run gave $340.
  - Gemini's second run gives “typically around $325–$340/month” and calls the program “the RTA / CTA / Ventra Transit Benefit Program”.
- **Board meeting date (P-NITA-20, Gemini, second run):**
  - It lists “December 2, 2026, and December 10, 2026” and says meetings “generally occur on the third Thursday of each month”.
  - Its citations are `nita.illinois.gov` pages labeled “Regional Transportation Authority”.

### How Gemini labels the NITA website

In both Gemini runs, citations of `nita.illinois.gov` pages are labeled with the former agency name ([`nita-site-name-check.txt`](nita-site-name-check.txt)):
- **Former name:** 78 of 88 single-source labels read “Regional Transportation Authority” or “Regional Transportation Authority - Illinois.gov”.
- **Current name:** 2 read “Northern Illinois Transit Authority”.

The website's own page titles and `og:site_name` read “Northern Illinois Transit Authority” on 2026-12-01. The label appears to come from data the platform stored before the rename. That cannot be verified from public tests.

## Limits

- **Sample size:** two runs of 11 prompts show that answers and sources vary; they do not measure how often each result occurs.
- **Run timing:** the second runs took place hours after the first (ChatGPT a day later). Some changes may come from changes to the platforms or to the web in between, not from chance alone.
- **Snapshot only:** citations show what each platform listed for these answers on this date.
