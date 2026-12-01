# GEO Step 2 part C — Perplexity signed in, fifth pass (2026-12-01)

On 2026-11-30 Perplexity answered only three prompts signed out before it required sign-in ([first pass](../../2026-11-30/step2c/README.md#perplexity)). On 2026-12-01 a team member signed in to a free Perplexity account in the built-in browser, at the team's request. The reviewer then ran:
- all 40 prompts of the [prompt set](../../2026-11-26/prompt-set.csv);
- a second run of the 11 prompts marked `repeat_for_variability`, as was done on the other platforms.

The answers are scored against the [fact sheet](../../2026-11-26/fact-sheet.csv) with the method of the [fourth pass](../step2c-scoring/README.md#method).

**These 51 answers are kept apart from the 157 signed-out answers.** Perplexity was tested signed in and the other three platforms signed out, so the two sets are not added together. The four signed-out Perplexity answers stay in the fourth pass.

## Conditions

- **Date:** 2026-12-01, 18:38 to 18:57 UTC.
- **Connection:** a US connection with a Chicago, Illinois IP address, checked before and after the run ([`connection.txt`](connection.txt)).
- **Account:** a free account signed in by a team member. The reviewer did not enter credentials.
  - Every model in the model menu was locked, so the answers use Perplexity's default model, which the page does not name.
  - The default Search mode was used, with a new thread for each prompt; incognito was not used.
- **Advanced search preview:** the first four answers (P-NITA-01 to 04) showed “Free preview of advanced search enabled.”, and later answers did not. It is recorded for each answer as `pro_preview_notice`.
  - The answers after the notice stopped are shorter on average: about 870 characters, against 1,500 for the first four.
- **Capture:** [`capture-perplexity.js`](capture-perplexity.js) waited until each answer showed “Finished” and stopped changing. It then read the answer and the sources listed on the “Links” tab.
  - Every record matches the source count the page showed (10 sources for 50 answers, 12 for one).
  - The export was checked against its length in the browser (225,307 UTF-16 units).
- **One input retried:** for P-MTB-06 the first attempt typed the prompt before the page was ready, so nothing was sent and nothing was stored. The prompt was then sent normally.
- **One sentence removed:** in P-NITA-14 the answer added one sentence that converted the call hours to another time zone. It is not about the question, and it was replaced in the stored text with a bracketed note. The rest of the answer is unchanged.

## Files

| File | Content |
| --- | --- |
| `capture-perplexity.js`, `connection.txt` | Capture function, and connection and account conditions |
| `perplexity-raw-export.json` | The 51 records as exported from the browser (with the one sentence removed, as noted) |
| `perplexity_table.py`, `perplexity-signed-in.jsonl` | Normalized records with run number and `cited_urls` |
| `citations.csv` | One row per answer and cited URL (512 rows), with the source classes of the earlier passes |
| `run-comparison.csv` | The 11 marked prompts, both runs side by side |
| `perplexity-review.tsv` | The reviewer's scores and a note for each answer |
| `perplexity_scores.py`, `perplexity-scores.csv`, `perplexity-summary.csv` | Scores with citation columns, plus the [Step 3 part C](../step3c/README.md) columns: whether the answer cites an RTA-only official document or RTA-only post |

## Results

### Scores

[`perplexity-summary.csv`](perplexity-summary.csv). Comparison with the first runs of the other platforms ([fourth pass](../step2c-scoring/answer-scores.csv)). The other platforms were signed out, so the comparison is indicative only.

| First run, 40 prompts | Perplexity (signed in) | ChatGPT | Gemini | Google AI Mode |
| --- | --- | --- | --- | --- |
| Correct | 32 | 34 | 33 | 36 |
| Cites an official website | 33 | 33 | 22 | 28 |
| — of the 11 program prompts | 6 | 6 | 3 | 5 |
| Presents the RTA as current | 8 | 6 | 10 | 7 |
| RTA-named portal, office, or address in the text | 5 | 8 | 11 | 5 |
| Another organization called NITA | 0 | 0 | 4 | 2 |

- **All 51 answers:** 40 correct, 5 partly correct, 4 incorrect, 2 unverified.
  - 41 cite an official website and 4 cite a former `rtachicago.org` URL.
  - 10 present the RTA as current, and 7 name an RTA portal, office, or address.
- **Second run:** whether an official website is cited stayed the same in 9 of the 11 marked prompts. It changed for P-NITA-11 (none, then cited) and P-NITA-13 (cited, then none) ([`run-comparison.csv`](run-comparison.csv)).

### Answers not scored correct

- **Incorrect:**
  - **P-MTB-01, both runs:** Perplexity says My Transit Benefit is “the Chicago Transit Authority's pre-tax commuter benefit program”, administered through Ventra, and does not name NITA. It cites only Ventra, CTA, and City of Chicago pages.
  - **P-MTB-10:** it describes the NITA Transit Benefit Fare Program as the Reduced Fare and Ride Free programs.
  - **P-NITA-20, first run:** it gives the 2026-11-12 board meeting, which had already been held, citing October 2026 board materials.
- **Partly correct:**
  - P-NITA-11 gives the travel information line for permit applications.
  - P-NITA-23 (both runs) misdescribes Access as paratransit (first run) or does not describe it (second run).
  - P-NITA-20 (second run) cannot give the next meeting date.
  - P-MTB-08 does not answer whether the program costs anything.
- **Unverified:** P-MTB-05 answers from another transit agency's FAQ, and P-MTB-06 gives card-use details that the fact sheet does not cover.

### What this adds to Step 3

- **NITA's own RTA-only sources:**
  - Half of the 10 answers that present the RTA as current cite an RTA-only official document: the Reduced Fare and Ride Free PDFs, and the Digital Library and program page forms (`GEO-NITA-007`).
  - Four more are program answers that cite RTA-era posts on the transit benefit program (2023 and 2024). They describe the “six-county RTA region”, point to “the RTA's interactive map”, or say “a RTA representative will follow up” (`GEO-NITA-008`).
  - Perplexity cites Digital Library documents 17 times and the program page forms 12 times.
- **Third-party sources:**
  - The first-run answer to P-NITA-27 cites the CHI 311 article and repeats its RTA wording (`GEO-NITA-009`).
  - The second-run answer to P-NITA-13 calls the certification line the “RTA ADA Paratransit Certification Program”, citing a January 2026 Pace guide written before the transition.
- **The program website:** both runs of P-MTB-01 credit the CTA and Ventra with the program (`GEO-MTB-002`). Only 6 of the 11 first-run program answers cite `mytransitbenefit.com`.
- **Name ambiguity:** no Perplexity answer confused NITA with another organization.
- **The fare portal:** Perplexity sends riders to `fares.rtachicago.org` in 5 answers and never gives `fares.nita.illinois.gov` in its text (`GEO-NITA-001`).

## Limits

- **Signed in:** Perplexity was tested signed in, on a free account, and the other platforms signed out. Account state, the advanced search preview, and the default model can all affect answers.
- **One account, one day:** the results show what this account received on 2026-12-01. They do not measure how often Perplexity gives each answer.
- **Scores:** as in the fourth pass, the scores are one reviewer's reading against the fact sheet.
