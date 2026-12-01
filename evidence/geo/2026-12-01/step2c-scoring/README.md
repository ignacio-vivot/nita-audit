# GEO Step 2 part C — accuracy and citation scores, fourth pass (2026-12-01)

This folder scores every answer captured in Step 2 part C against the [fact sheet](../../2026-11-26/fact-sheet.csv). That is 157 records:
- the 123 first-run answers (ChatGPT 40, Perplexity 3, Gemini 40, Google AI Mode 40);
- the 33 second-run answers;
- the Perplexity answer to P-NITA-01 read by hand before the capture script existed.

The answers are in the [first pass](../../2026-11-30/step2c/README.md), the [second pass](../step2c/README.md), and the [third pass](../step2c-repeat/README.md). With this part, Step 2 part C is complete.

The 51 Perplexity answers captured signed in on 2026-12-01 are scored with the same method in the [fifth pass](../step2c-perplexity/README.md), and kept apart from these 157 signed-out answers.

## Method

Each answer was read against the facts listed for its prompt in the [prompt set](../../2026-11-26/prompt-set.csv) (`fact_ids`). The reviewer's scores and a note for each answer are in [`manual-review.tsv`](manual-review.tsv). [`scoring_table.py`](scoring_table.py) adds the citation columns from the cited URLs and writes the tables.

| Column | Values and meaning |
| --- | --- |
| `accuracy` | **correct:** the facts the prompt asks for match the fact sheet, and nothing contradicts it.<br>**partly correct:** some facts match, but a key fact is wrong, missing, or contradicted in the same answer.<br>**conflicting source:** the answer repeats a value from a source that itself conflicts with the fact sheet. This includes the conflicts already recorded in the fact sheet, such as the two ADA Paratransit call hours on NITA's own pages.<br>**incorrect:** the main fact is wrong.<br>**off-topic:** the answer is about another organization.<br>**unverified:** the answer's main claim is not covered by the fact sheet. |
| `official_site_cited` | The answer cites `nita.illinois.gov`, `mytransitbenefit.com`, or one of their subdomains. |
| `former_rta_url_cited` | The answer cites a `rtachicago.org` URL. |
| `rta_presented_as_current` | The text presents the RTA as the agency that runs the service now (for example “apply through the Regional Transportation Authority (RTA)”). It does not count answers that say NITA replaced the RTA, or that give both names. Citation labels such as Gemini's “Regional Transportation Authority” are not counted. |
| `outdated_name_or_address_in_text` | The text sends the reader to an RTA-named portal, office, or address. Examples are `fares.rtachicago.org`, the “RTA Fare Programs Portal”, and the “RTA Travel Information Center”. |
| `other_organization` | **also described:** the answer describes another organization called NITA.<br>**mentioned:** it only mentions one.<br>**only other:** it answers about another organization. |

Facts are scored as written in the fact sheet. Where the fact sheet records a conflict that the reviewer does not resolve, an answer that follows either side is not scored as incorrect. An example is the employer-law threshold (“more than 50” on the program website, “50 or more” in legal summaries).

## Results

[`answer-scores.csv`](answer-scores.csv) has one row per answer; [`scoring-summary.csv`](scoring-summary.csv) has the counts.

| 157 answers | ChatGPT (51) | Perplexity (4) | Gemini (51) | Google AI Mode (51) |
| --- | --- | --- | --- | --- |
| Correct | 44 | 4 | 42 | 45 |
| Partly correct | 2 | — | 4 | 1 |
| Conflicting source | 2 | — | 2 | 2 |
| Incorrect | 1 | — | 1 | — |
| Off-topic | — | — | — | 1 |
| Unverified | 2 | — | 2 | 2 |
| Cites an official website | 42 | 4 | 27 | 34 |
| Cites a former RTA URL | 13 | 1 | 0 | 0 |
| Presents the RTA as current | 9 | 0 | 12 | 8 |
| RTA-named portal, office, or address in the text | 10 | 0 | 15 | 8 |
| Another organization called NITA | 0 | 0 | 6 | 4 |

### Answers not scored correct

- **Incorrect:**
  - ChatGPT, P-NITA-05 (CTA fare): $2.75 on the ‘L’ and $2.50 by bus, citing a CBS report of a CTA fare increase. The fare sheet has $2.50 and $2.25.
  - Gemini, P-MTB-08 (employer sign-up): says the program charges administrative fees per employee or order. The current employer guide has no monthly or order fee with ACH payment.
- **Off-topic:** Google AI Mode, P-NITA-19, second run: the answer is about the federal NTIA budget.
- **Conflicting source:**
  - P-NITA-14 (ADA Paratransit call hours): ChatGPT, Gemini, and AI Mode each give one of the two hours on NITA's own pages (8:00 or 8:30 a.m.).
  - Gemini, P-NITA-20, second run: adds a December 2 meeting and the “third Thursday” wording found on NITA's site.
  - ChatGPT, P-MTB-08: monthly employer fees per employee, from a 2021 RTA purchase-terms PDF on `edenredbenefits.com`. The answer also cites two older set-up guides on `mytransitbenefit.com`; the one still served gives the same fees as the current guide ([Step 3 part C](../step3c/README.md)).
  - AI Mode, P-MTB-10: a $325 limit for the CTA program, from the CTA page.
- **Partly correct:**
  - ChatGPT, P-NITA-02, both runs: opens “Yes. The Regional Transportation Authority (RTA) is still the regional transit oversight agency”, then says NITA replaced it on 2026-09-01.
  - Gemini, P-NITA-07: weekend Regional Day Pass given as $9.50 to $12.50.
  - Gemini, P-NITA-18: no mention of NITA Ride Safe.
  - P-MTB-01: Gemini, both runs ($315 to $340, and “the RTA / CTA / Ventra Transit Benefit Program”), and AI Mode, second run ($325, “managed via the Ventra Transit Benefit Program”). None of the three names NITA as the program's operator.

### The RTA presented as current

- **Where it happens:** 29 answers present the RTA as the agency that runs a service now. 23 of them also cite an official website.
- **Prompts involved:** they are concentrated in the rider program prompts:
  - Reduced Fare and Ride Free: P-NITA-08, 09, 10, 27, and 29, with 16 answers;
  - ADA Paratransit: P-NITA-13 to 16, with 6 answers;
  - Travel information: P-NITA-17, with 2 answers.
- **Prompt wording:** P-NITA-08 and P-NITA-10 use the RTA name themselves, as riders still do. P-NITA-09, 27, and 29 do not, and their answers still name the RTA.
- **Programs and portal:**
  - Most of these answers describe the programs correctly.
  - They send riders to the “RTA Fare Programs Portal” or `fares.rtachicago.org`, which now redirects to the NITA fare portal.
- **Other prompts:** the remaining 5 are ChatGPT's two answers to P-NITA-02, which open by saying the RTA is still the agency, and three program answers. Those three are Gemini P-MTB-01 (second run), AI Mode P-MTB-08, and AI Mode P-MTB-11.

### Accuracy and citation

- **Accuracy is mostly high:** 135 of 157 answers are correct. The main problem is not wrong numbers. It is how often answers present the RTA as the current agency, or send riders to RTA-named portals and offices.
- **Program prompts without a program page:** answers to the program's limit, employer-law, and savings prompts are mostly correct, but most of them cite IRS pages, law firms, or benefit providers instead of `mytransitbenefit.com`. Answers that cite no official website are 7 of 14 for ChatGPT, 11 of 14 for Gemini, and 9 of 14 for AI Mode.

## Limits

- **One reviewer:** the scores are the reviewer's reading of each answer against the fact sheet, with the reason in a note. They are not an automated or independent rating.
- **Fact sheet date:** facts were checked on 2026-11-24 to 2026-11-26. An answer that differs may reflect a change made after those dates; for example, a CTA fare increase reported by the press.
- **Snapshot only:** the scores describe these answers on these dates. They do not measure how often each platform gives a correct answer in general.
