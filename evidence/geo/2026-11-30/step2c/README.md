# GEO Step 2 part C — platform answer sample, first pass (2026-11-30)

This folder holds the first part of Step 2 part C of the [GEO work plan](../../../../docs/audit/04-geo/geo-audit-plan.md#step-2--collect-access-entity-and-answer-evidence): the approved prompts sent to generative platforms, with their answers and cited sources.

The team approved the [prompt set](../../2026-11-26/prompt-set.csv) and the use of the platforms signed out on 2026-11-30. This part covers ChatGPT (all 40 prompts) and Perplexity (3 prompts before it required sign-in). Still to do:
- Gemini and Google AI Mode;
- the second run of the 11 prompts marked for variability;
- scoring each answer for accuracy against the [fact sheet](../../2026-11-26/fact-sheet.csv).

Citation data is already tabulated below. The remaining work was done on 2026-12-01: Gemini and Google AI Mode in the [second pass](../../2026-12-01/step2c/README.md), the second run in the [third pass](../../2026-12-01/step2c-repeat/README.md), and accuracy scoring in the [fourth pass](../../2026-12-01/step2c-scoring/README.md).

## Conditions

- **Date:** 2026-11-30. Perplexity ran from 20:00 to 20:03 UTC, ChatGPT from 20:06 to 20:30 UTC.
- **Connection:** the built-in browser, not signed in, through a US connection with a Chicago, Illinois IP address ([`connection.txt`](connection.txt)).
- **New conversation for each prompt:**
  - ChatGPT was opened at `https://chatgpt.com/?hints=search&q=<prompt>`, which sends the prompt with the Web search tool on. ChatGPT does not show the model name to signed-out users.
  - Perplexity was opened at its home page in the default Search mode, after its optional cookies were declined. It does not show the model name signed out either.
- **Capture:** answers were read from the page by the scripts in [`capture-chatgpt.js`](capture-chatgpt.js) and [`capture-perplexity.js`](capture-perplexity.js).
  - The scripts wait until the answer stops changing, then store the answer text and every cited source.
  - ChatGPT's “More actions” › “View sources” panel was opened with real mouse clicks, because the menu does not open from script events.
- **Export:** the records were copied out of the browser in one export ([`chatgpt-raw-export.json`](chatgpt-raw-export.json)). They were checked against the answer length and source count that the browser reported for each prompt; all 40 matched.

## Perplexity

- **Captured:** P-NITA-01, P-NITA-02, and P-NITA-03, plus a first run of P-NITA-01 read by hand while the capture script was being set up ([`perplexity-2026-11-30.jsonl`](perplexity-2026-11-30.jsonl)).
- **Stopped at P-NITA-04:** at 20:03 UTC Perplexity replaced the answer with “Sign in to continue using Perplexity”. The reviewer does not sign in or create accounts, so testing on Perplexity stopped there.
- **Two runs of P-NITA-01:** they differ.
  - The first is a two-sentence answer citing `nita.illinois.gov/about-nita`. Its source list shows the HTTP URL `http://nita.illinois.gov/index`, and gives How to ride the title “Your guide to getting around town | Regional Transportation A…”.
  - The second is a longer answer with sections on what NITA does, governance, and background.

## ChatGPT

[`chatgpt-2026-11-30.jsonl`](chatgpt-2026-11-30.jsonl) has one record per prompt:
- the answer text;
- the links inside the answer;
- the citation chip labels;
- every source in the sources panel, with `utm_source=chatgpt.com` removed in `clean_url`.

Four answers had no sources panel; their sources are the links in the answer: P-NITA-04, P-NITA-14, P-NITA-25, and P-MTB-07.

## Citations

[`citation_table.py`](citation_table.py) writes:
- [`citations.csv`](citations.csv): one row per answer and cited URL, with its host and source class;
- [`citation-summary.csv`](citation-summary.csv): the counts per answer.

| ChatGPT, 40 answers, 182 cited URLs | Answers citing it | URLs |
| --- | --- | --- |
| NITA website (`nita.illinois.gov`) | 32 | 77 |
| My Transit Benefit (`mytransitbenefit.com`) | 5 | 15 |
| Former RTA domains (`rtachicago.org`, `fares.rtachicago.org`) | 9 | 13 |
| CTA, Metra, Pace, or Ventra | 13 | 30 |
| State of Illinois | 9 | 16 |
| Other government | — | 7 |
| Other (news, law firms, benefit providers, IRS guides, and others) | — | 24 |

**Prompts with no official URL:** 27 of the 29 NITA answers cite `nita.illinois.gov`. Seven answers cite neither NITA website nor My Transit Benefit:
- P-NITA-05 (CTA fare);
- P-NITA-14 (ADA Paratransit certification phone and hours);
- P-MTB-03 (2026 limit);
- P-MTB-06 (prepaid card with Ventra);
- P-MTB-07 and P-MTB-11 (employer law, in English and in Spanish);
- P-MTB-09 (employer payroll tax savings).

Only 5 of the 11 My Transit Benefit answers cite `mytransitbenefit.com`.

**Former RTA URLs cited:** nine ChatGPT answers cite 13 former RTA URLs: P-NITA-08 to 11, 15 to 17, 23, and 29. Three Perplexity sources for P-NITA-02 do the same. Every one redirects to `nita.illinois.gov` or the fare portal ([`cited-rta-url-redirects.txt`](cited-rta-url-redirects.txt)). Most cite RTA-branded rider documents that are still served from `nita.illinois.gov`:
- `.../Digital-Library/Reduced-Fare/RTA-Reduced-Fare-Brochure-Website.pdf`;
- `.../Digital-Library/ADA-Paratransit/RTA-ADA-Paratransit-Brochure-Website.pdf`;
- `fares.rtachicago.org`, the former address of the fare portal.

## Files

| File | Content |
| --- | --- |
| `connection.txt` | Connection and times |
| `capture-chatgpt.js`, `capture-perplexity.js` | Capture functions run in the browser |
| `chatgpt-raw-export.json` | The 40 ChatGPT records as exported from the browser |
| `chatgpt-2026-11-30.jsonl` | Normalized ChatGPT records |
| `perplexity-2026-11-30.jsonl` | Perplexity records (4 runs, 3 prompts) |
| `citation_table.py`, `citations.csv`, `citation-summary.csv` | Citation table and counts |
| `cited-rta-url-redirects.txt` | Where each former RTA URL cited by the platforms leads |

## Limits

- **One run each:** one signed-out answer per prompt and platform. Answers change between runs, as the two Perplexity runs of P-NITA-01 show. The 11 marked prompts were run again in the [third pass](../../2026-12-01/step2c-repeat/README.md).
- **Perplexity coverage:** it limits signed-out use, so it is represented here by 3 prompts only. On 2026-12-01 a team member signed in, and all 40 prompts were run there ([fifth pass](../../2026-12-01/step2c-perplexity/README.md)).
- **Snapshot only:** citations show what the platform listed for these answers on this date, not how often the websites are cited in general.
