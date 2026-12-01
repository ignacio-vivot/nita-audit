# Generative Engine Optimization (GEO) — mytransitbenefit.com

## Assessment Scope

- **Website:** [mytransitbenefit.com](https://www.mytransitbenefit.com/)
- **Review date:** 2026-11-26 to 2026-12-01 (in progress)
- **Pages, templates, or journeys reviewed:** 8 official facts for employees and employers ([fact sheet](../../../evidence/geo/2026-11-26/fact-sheet.csv)); 11 approved prompts, 1 of them in Spanish ([prompt set](../../../evidence/geo/2026-11-26/prompt-set.csv)).
- **Methods and tools:** fact sheet built from evidence already checked in the SEO and AEO reviews; prompt set drafted from the AEO question inventory; platform availability check in the built-in browser ([Step 1 evidence](../../../evidence/geo/2026-11-26/README.md)); AI crawler access test with curl and 12 published crawler user agents, and a machine-readable inventory of `robots.txt`, sitemaps, feeds, JSON-LD, and linked PDFs ([Step 2 part A evidence](../../../evidence/geo/2026-11-30/step2a/README.md)); review of how 27 third-party sources, Wikipedia, and Wikidata describe NITA and the program ([Step 2 part B evidence](../../../evidence/geo/2026-11-30/step2b/README.md)); answers from ChatGPT (all prompts) and Perplexity (3 prompts) on 2026-11-30 and from Gemini and Google AI Mode (all prompts) on 2026-12-01, captured signed out in the built-in browser ([first pass](../../../evidence/geo/2026-11-30/step2c/README.md), [second pass](../../../evidence/geo/2026-12-01/step2c/README.md)), and a second run of 11 prompts on ChatGPT, Gemini, and Google AI Mode on 2026-12-01 ([third pass](../../../evidence/geo/2026-12-01/step2c-repeat/README.md)), scored against the fact sheet ([fourth pass](../../../evidence/geo/2026-12-01/step2c-scoring/README.md)). SEO and AEO evidence is reused as listed in the [work plan](geo-audit-plan.md#what-seo-already-collected-and-how-geo-reuses-it). The review is AI-assisted: Claude collects and analyzes the evidence, and the team reviews each part.
- **Control checklist:** [GEO review matrix](geo-review-matrix.md#review-controls-and-current-status)

## Summary

**Draft.** Steps 1 and 2 of the [GEO work plan](geo-audit-plan.md) are complete, and Step 3 is in progress. The fact sheet lists 8 official facts about the program, four of which carry a conflict already recorded in SEO or AEO: the limit wording, the savings figures, the employer law, and the support phone number. Three of the program rules are stated only in the employer Account Setup Guide (PDF). The team approved the prompt set and the platform plan on 2026-11-30. In the answer sample, `mytransitbenefit.com` is cited in 5 of 11 ChatGPT answers about the program, 5 Google AI Mode answers, and 3 Gemini answers; Gemini and AI Mode also cite the CTA transit benefit page with its $325 limit. In a second run of 3 program prompts, AI Mode stated $325 as the monthly limit, citing that page. Scored against the fact sheet, 30 of 42 program answers are correct; the $325 limits trace to the CTA page, and one of the two answers on employer fees traces to a 2021 RTA purchase-terms PDF on a benefit provider's website. Most program answers cite no program page. Step 2 part A found no `robots.txt` rule or server response that treats AI crawlers differently. Step 2 part B found the program named three ways by Metra, CTA, and Ventra, two of them with outdated monthly limits ([matrix](geo-review-matrix.md)). Step 3 part A found no barrier to AI systems reading the website or its employer guide PDF; the program rules that exist only in that PDF are already covered by `AEO-MTB-003`. Step 3 part B found no new structure or markup issue beyond SEO and AEO: answers that do not name NITA as the program operator reflect `AEO-MTB-002`, and the organization markup issues are `SEO-MTB-004`. Step 3 part C found an earlier RTA employer guide with the 2025 limit still served and cited by ChatGPT (`GEO-MTB-001`, Low); RTA-era posts about the program on `nita.illinois.gov` are covered by `GEO-NITA-008`.

## Findings

### An earlier RTA employer guide with the 2025 limit is still served and cited

- **Finding ID:** GEO-MTB-001
- **Page or component:** [`RTA-TBFP-Set-Up-Guide-mk-v5.pdf`](https://www.mytransitbenefit.com/uploads/files/general/RTA-TBFP-Set-Up-Guide-mk-v5.pdf). It was replaced by the [Account Setup Guide](https://www.mytransitbenefit.com/uploads/files/general/NITA-TBP-Set-Up-Guide-mk-v2.pdf), which is linked from [Employers](https://www.mytransitbenefit.com/employers).
- **Priority:** Low
- **Evidence:** Both guides were fetched and compared on 2026-12-01 ([`doc-check.csv`](../../../evidence/geo/2026-12-01/step3c/doc-check.csv); [Step 3 part C](../../../evidence/geo/2026-12-01/step3c/README.md#earlier-versions-still-served)).
  - **Still served:** the earlier guide returns `200`. It was not reached in the 2026-11-19 crawl of the website, which suggests that no page links it.
  - **What differs:** it has the same layout and fees as the current guide, but gives:
    - the 2025 limit, “$325” a month for transit and for parking, instead of $340;
    - the RTA name (19 times) and `rtachicago.org`, instead of NITA and `mytransitbenefit.com`;
    - a payment date of the 15th instead of the 17th.
  - **Cited:** ChatGPT cites it for P-MTB-04 and P-MTB-08 (2026-11-30). Neither answer repeats its limit or dates. The $325 limits in other answers come from the CTA page.
  - **Another earlier guide:** `TBFP-Set-Up-Guide.pdf`, also cited by ChatGPT for P-MTB-05 and P-MTB-08, returned `404` on 2026-12-01.
- **Impact:** The employer guide is the only place where several program rules are written (`AEO-MTB-003`). That makes it a likely source for answers. A second, earlier version under the RTA name, with last year's limit and another payment date, gives platforms a conflicting source for the same rules. The effect in the sample is small, but the risk grows each year if earlier guides stay online.
- **Recommendation:**
  - **Redirect the old guide:** redirect (301) `RTA-TBFP-Set-Up-Guide-mk-v5.pdf` to the current guide.
  - **Keep one guide online:** when the guide is updated each year, either publish it at a stable URL or redirect the previous file, so that only one version is online.
  - **Earlier copies:** redirect `TBFP-Set-Up-Guide.pdf` in the same way if it is served again.
- **Implementation complexity:** Low.

## Positive Observations

- **Website open to AI crawler user agents:** `mytransitbenefit.com` and the employer guide PDF are served the same way to all 12 AI and search crawler user agents tested as to a plain request, and its `robots.txt` has no AI crawler rules ([Step 2 part A](../../../evidence/geo/2026-11-30/step2a/README.md)).
- **Account portals open:** the employer and employee account portals (`employer.mytransitbenefit.com`, `employee.mytransitbenefit.com`), which platform answers cite, return `200` to all 13 user agents tested on 2026-12-01 ([Step 3 part A](../../../evidence/geo/2026-12-01/step3a/README.md)).
- **Current guide up to date:** the Account Setup Guide linked from Employers names NITA throughout and gives the 2026 limit of $340 ([Step 3 part C](../../../evidence/geo/2026-12-01/step3c/README.md#earlier-versions-still-served)).
- **Readable employer guide:** the employer guide PDF has extractable text, so the program rules it holds can be read by machines (their placement only in a PDF is covered by `AEO-MTB-003`).

## Limitations

- Generative answers change with the platform, model, mode, date, location, and signed-in state. Tests run signed out through a US connection with a Chicago, Illinois IP address, in a new conversation for each prompt; the sample shows what the platforms answered on the test dates and does not measure visibility, share of answers, or traffic.
- Server logs and analytics are outside the agreed scope, so actual AI crawler visits and how often answers cite the website cannot be verified.
- Crawler access was tested with borrowed user agents from a single connection, not from the crawlers' own IP addresses: a block shows a rule that matches the request, but a success does not prove the real crawler is allowed.
