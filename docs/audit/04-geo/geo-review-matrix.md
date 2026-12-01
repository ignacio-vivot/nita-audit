# GEO Review Matrix — NITA websites

Use this matrix to track every review area committed in the [project proposal](../../project-overview.md#24-generative-engine-optimization-geo). It records checks that pass as well as issues. A matrix status is not a finding; findings are created only for evidence-backed issues or opportunities that merit action. Status definitions follow the [authoring guide](../authoring-guide.md#3-review-controls-and-coverage). Method and sequence are in the [GEO work plan](geo-audit-plan.md).

This matrix is the single place for coverage detail and caveats; the site reports link here instead of repeating them.

## Fact sheet

Generative answers are scored against 33 official facts: 25 for nita.illinois.gov and 8 for mytransitbenefit.com ([`fact-sheet.csv`](../../../evidence/geo/2026-11-26/fact-sheet.csv); method in the [Step 1 README](../../../evidence/geo/2026-11-26/README.md)). Each fact cites the official URL that states it and the evidence it was checked against in the SEO and AEO reviews.

Eight facts carry a conflict found on the websites:
- the ADA Paratransit call hours;
- the collar-county sales tax rate;
- the board meeting pattern and location;
- the FOIA contact details;
- the transit benefit limit wording and the savings figures;
- the employer law name and threshold;
- the program support phone number.

These conflicts are recorded, not resolved by the reviewer, and an answer that repeats either side is scored as “conflicting source”. Six more facts are stated only in a PDF, only in an official source outside the website, or without key details on the website: the date NITA replaced the RTA, the paratransit trip-purpose rule, the Travel Information hours, and three program rules in the employer guide.

| Topic | NITA facts | My Transit Benefit facts |
| --- | --- | --- |
| Agency, NITA Act, and tax | 4 | — |
| Fares and passes | 5 | — |
| Reduced Fare, Ride Free, and Access | 5 | — |
| ADA Paratransit, trip planning, and safety | 5 | — |
| Budget, board, contact, FOIA, and People Over Parking Act | 6 | — |
| Program, limits, savings, products, funds, fees, employer law, and contact | — | 8 |

## Prompt set

**Status: approved by the team on 2026-11-30.** The prompts come from the AEO question inventory and are worded as people ask AI assistants ([`prompt-set.csv`](../../../evidence/geo/2026-11-26/prompt-set.csv)):

| Type | NITA | My Transit Benefit |
| --- | --- | --- |
| Entity | 3 | 1 |
| Task | 20 | 8 |
| Comparison | 2 | 1 |
| Spanish and Polish | 4 | 1 |
| **Total** | **29** | **11** |

Eleven prompts are marked to be run twice to show variability. Five keep the former name “RTA”, as people still search with it.

## Platform plan

**Status: confirmed by the team on 2026-11-30.** The platforms are ChatGPT (with web search), Perplexity (Search mode), Gemini, and Google AI Mode. Each is tested signed out in the built-in browser, through a US connection with a Chicago, Illinois IP address, in a new conversation for each prompt. All four were available signed out on 2026-11-26 ([`platform-access.txt`](../../../evidence/geo/2026-11-26/platform-access.txt)). Google AI Overviews are reused from the AEO captures. Using the platforms means accepting their terms of use; the team agreed on 2026-11-30. Perplexity required sign-in after three prompts on 2026-11-30, so it is represented by those three unless a team member signs in.

## Review controls and current status

| Proposal area / control | What to verify | Primary method and evidence | NITA status | My Transit Benefit status |
| --- | --- | --- | --- | --- |
| Content accessibility for AI-powered search systems | Whether AI crawlers and retrieval systems can reach the content: `robots.txt` rules for AI user agents, server or firewall responses, content only in PDFs or images, translations only in the browser. | Live `robots.txt`; curl with AI crawler user agents; SEO rendering and translation evidence (Step 2 part A). | **In progress.** Evidence collected on 2026-11-30 ([Step 2 part A](../../../evidence/geo/2026-11-30/step2a/README.md)):<br>• `robots.txt` has no AI crawler rules, and all 12 crawler user agents received the same content as a plain request on 23 pages, `robots.txt`, and the sitemap index (`200` in every case).<br>• Two NITA services on other hosts refuse most non-browser requests. The fare portal's Cloudflare blocks `GPTBot`, `PerplexityBot`, `ClaudeBot`, and `CCBot` and challenges the rest. The data hub's CloudFront refuses 11 of 13 user agents, including `Googlebot`; five reports linked from How the system is working are hosted there.<br>• Two linked PDFs are scans with no text: the board by-laws and the Title VI complaint form.<br>• Translations are visible only in the browser (`SEO-NITA-021`).<br>Assessment in Step 3 part A. | **In progress.** `robots.txt` has no AI crawler rules, and all 12 crawler user agents received the same content as a plain request on the 4 pages, the employer guide PDF, `robots.txt`, and the sitemap index (2026-11-30). Assessment in Step 3 part A. |
| Semantic structure and content organization | Whether page structure lets platforms identify services, eligibility rules, and contacts as distinct facts. | AEO structure inventory and answer map; platform answers (Step 3 part B). | **Not assessed.** AEO Step 3 part C assessed headings and names for answer extraction (`AEO-NITA-001`, `008`). | **Not assessed.** AEO recorded the missing opening passage and program names (`AEO-MTB-002`). |
| Structured data and machine-readable information | Whether markup, sitemaps, feeds, and documents describe NITA and the program consistently and in a form machines can read. | SEO JSON-LD; sitemaps; feeds; PDF text extraction; entity sources (Step 2 parts A and B). | **In progress.** Inventory collected on 2026-11-30 ([Step 2 part A](../../../evidence/geo/2026-11-30/step2a/README.md)):<br>• JSON-LD is unchanged since SEO (`SEO-NITA-016`).<br>• The sitemaps list 1,291 URLs, all with `lastmod`, and no PDFs.<br>• An RSS feed at `/blog/rss` is titled “RTA” and is not linked from any test page.<br>• There is no `llms.txt` (observation only).<br>• 89 of 91 linked PDFs have extractable text, but 63 have no stored title and 10 slide decks are titled “Meeting of the RTA Board of Directors April 21, 2022”, 7 of them NITA decks from 2026-09-10 to 2026-11-12.<br>Assessment in Step 3 part B. | **In progress.** JSON-LD is unchanged since SEO (`SEO-MTB-004`, two `LocalBusiness` nodes with an RTA email). The sitemap lists 5 pages. There is no feed and no `llms.txt`. The employer guide PDF has extractable text and no stored title (2026-11-30). Assessment in Step 3 part B. |
| Content clarity, authority, and contextual relevance | Official status, dates, sources, consistency between pages and with partner sources, and separation of RTA-era content from current guidance. | Fact sheet; entity and source review (Step 2 part B); AEO clarity findings. | **In progress.** Fact sheet built; 4 of its 25 NITA facts carry a conflict already recorded in SEO or AEO findings. Entity and source review on 2026-11-30 ([Step 2 part B](../../../evidence/geo/2026-11-30/step2b/README.md)), 27 third-party sources:<br>• Wikipedia, the partner rider pages, and the State sources name NITA as current.<br>• The RTA Wikidata item still has a present-tense description, no end date, and the Freebase ID.<br>• CHI 311, St. Charles, and the 44th Ward still describe the permit programs as RTA programs; the 44th Ward links RTA PDFs still served from `nita.illinois.gov`.<br>Assessment in Step 3 part C. | **In progress.** Fact sheet built; conflicts on the limit wording, savings figures, employer law, and support phone are recorded. Source review on 2026-11-30: Metra calls the program “the plan offered by NITA (formerly RTA)”, while CTA (“CTA / Ventra Transit Benefit Program”, $325) and Ventra (“Ventra Transit Benefits Program”, $270) send employers to the NITA Transit Benefit portal under other names and outdated limits; two law-firm articles describe the employer law through the RTA. Assessment in Step 3 part C. |
| Opportunities to improve content visibility in AI-generated answers | Topics where platforms cite other sources instead of NITA, or no source. | Platform answer sample (Step 2 part C). | **In progress.** Answers to the 29 NITA prompts that cite `nita.illinois.gov`: ChatGPT 27, Google AI Mode 23, Gemini 19 ([first pass](../../../evidence/geo/2026-11-30/step2c/README.md), [second pass](../../../evidence/geo/2026-12-01/step2c/README.md)).<br>• ChatGPT also cites former `rtachicago.org` URLs in 9 answers, mostly RTA-branded rider brochures still served from `nita.illinois.gov`.<br>• Gemini cites the RTA-era 44th Ward and CHI 311 pages for permit prompts, and for “What is NITA in Chicago?” also describes the National Institute for Trial Advocacy (`nita.org`).<br>• In the [second run of 11 prompts](../../../evidence/geo/2026-12-01/step2c-repeat/README.md), whether an official website is cited stayed the same in 30 of 33 pairs. AI Mode answered the 2027 budget prompt about the federal NTIA instead of NITA. | **In progress.** Answers to the 11 program prompts that cite `mytransitbenefit.com`: ChatGPT 5, Google AI Mode 5, Gemini 3. All three platforms leave the 2026 limit, employer law (English and Spanish), and payroll tax savings answers without a program page; Gemini and AI Mode cite the CTA transit benefit page, which states a $325 limit. |
| Accurate retrieval, summary, and reference by generative platforms | Whether answers are accurate against the fact sheet, cite current official URLs, and treat NITA, not the RTA, as the current agency. | Platform answer sample scored against the fact sheet (Step 2 part C, Step 3 part D). | **In progress.** 123 answers captured: ChatGPT 40 and Perplexity 3 (2026-11-30), Gemini 40 and Google AI Mode 40 (2026-12-01). Second run of the 11 marked prompts done on ChatGPT, Gemini, and AI Mode (33 answers, 2026-12-01). Gemini labels most `nita.illinois.gov` citations “Regional Transportation Authority”. Accuracy scoring against the fact sheet not yet done. | **In progress.** Same sample. In the second run, AI Mode gave a $325 limit for 2026 (the first run gave $340). Accuracy scoring not yet done. |
| AI crawler visits and citations over time | Which AI crawlers visit, how often, what they receive, and how often answers cite the websites. | Requires server logs and analytics ([access boundary](geo-audit-plan.md#agreed-access-boundary)). | **Not verifiable in public scope.** No server logs or analytics access; public tests show only what a borrowed user agent or a single session receives. | **Not verifiable in public scope.** Same reason. |

## Evidence and review log

| Date | Website | Control(s) reviewed | Method / evidence | Reviewer notes or follow-up |
| --- | --- | --- | --- | --- |
| 2026-11-26 | Both websites | Step 1: fact sheet, prompt set, and platform plan | [Step 1 evidence](../../../evidence/geo/2026-11-26/README.md) | Built a fact sheet of 33 official facts from evidence already checked in SEO and AEO, with 8 recorded conflicts. Drafted 40 prompts from the AEO question inventory, 5 of them in Spanish or Polish. Checked that ChatGPT, Perplexity, Gemini, and Google AI Mode open signed out through a US connection with a Chicago, Illinois IP address; no prompt was sent. Awaiting team approval of the prompt set and the platform plan. |
| 2026-11-30 | Both websites | Step 2 part A: AI crawler access and machine-readable inventory | [Step 2 part A evidence](../../../evidence/geo/2026-11-30/step2a/README.md) | Ran the following checks through a US connection with a Chicago, Illinois IP address:<br>• Checked the live `robots.txt` of both websites for 14 AI crawler tokens.<br>• Sent 416 requests (32 URLs, the default curl request, and 12 crawler user agents taken from the operators' documentation).<br>• Tested the fare portal and data hub with the same user agents.<br>• Checked well-known files, feeds, sitemaps, and JSON-LD on 27 pages.<br>• Ran text extraction and read the stored metadata of the 91 PDFs linked from those pages.<br>No findings yet; results are assessed in Step 3 parts A and B. |
| 2026-11-30 | Both websites | Step 2 part B: entity and source review | [Step 2 part B evidence](../../../evidence/geo/2026-11-30/step2b/README.md) | Reviewed 27 third-party sources that Google returned for the AEO questions, plus Wikipedia and the NITA and RTA Wikidata items: name used, RTA presented as current, official links, and differences from the fact sheet. Google limited searches at 19:42 UTC, so the knowledge panel was not captured. No findings yet; results are assessed in Step 3 parts C and D. |
| 2026-11-30 | Both websites | Step 2 part C, first pass: platform answer sample | [Step 2 part C evidence](../../../evidence/geo/2026-11-30/step2c/README.md) | The team approved the prompt set and the platform plan. Sent all 40 prompts to ChatGPT (Web search on, signed out) and captured the answers and every cited source; Perplexity answered 3 prompts and then required sign-in, so testing there stopped. Classified 222 cited URLs. Still to do: Gemini, Google AI Mode, the second run of the 11 marked prompts, and accuracy scoring against the fact sheet. |
| 2026-12-01 | Both websites | Step 2 part C, second pass: Gemini and Google AI Mode | [Step 2 part C second pass](../../../evidence/geo/2026-12-01/step2c/README.md) | Sent all 40 prompts to Gemini (default model) and to Google AI Mode, signed out, and captured the answers and cited sources (227 cited URLs; AI Mode redirect links resolved with curl). No sign-in or verification was required. Still to do: the second run of the 11 marked prompts and accuracy scoring against the fact sheet. |
| 2026-12-01 | Both websites | Step 2 part C, third pass: second run of the marked prompts | [Step 2 part C third pass](../../../evidence/geo/2026-12-01/step2c-repeat/README.md) | Ran the 11 marked prompts a second time on ChatGPT, Gemini, and Google AI Mode, signed out (33 answers), and compared them with the first runs. Perplexity was not repeated because it requires sign-in. Checked the site name signals on `nita.illinois.gov`. Still to do: accuracy scoring of all answers against the fact sheet. |

## Related reports

- [NITA GEO report](nita-illinois-gov.md)
- [My Transit Benefit GEO report](mytransitbenefit-com.md)
- [GEO work plan](geo-audit-plan.md)
