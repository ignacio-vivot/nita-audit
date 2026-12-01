# Generative Engine Optimization (GEO) — nita.illinois.gov

## Assessment Scope

- **Website:** [nita.illinois.gov](https://nita.illinois.gov/)
- **Review date:** 2026-11-26 to 2026-12-01 (in progress)
- **Pages, templates, or journeys reviewed:** 25 official facts for riders, the public, and local governments ([fact sheet](../../../evidence/geo/2026-11-26/fact-sheet.csv)); 29 approved prompts, 4 of them in Spanish or Polish ([prompt set](../../../evidence/geo/2026-11-26/prompt-set.csv)).
- **Methods and tools:** fact sheet built from evidence already checked in the SEO and AEO reviews; prompt set drafted from the AEO question inventory; platform availability check in the built-in browser ([Step 1 evidence](../../../evidence/geo/2026-11-26/README.md)); AI crawler access test with curl and 12 published crawler user agents, and a machine-readable inventory of `robots.txt`, sitemaps, feeds, JSON-LD, and linked PDFs ([Step 2 part A evidence](../../../evidence/geo/2026-11-30/step2a/README.md)); review of how 27 third-party sources, Wikipedia, and Wikidata describe NITA and the program ([Step 2 part B evidence](../../../evidence/geo/2026-11-30/step2b/README.md)); answers from ChatGPT (all prompts) and Perplexity (3 prompts) on 2026-11-30 and from Gemini and Google AI Mode (all prompts) on 2026-12-01, captured signed out in the built-in browser ([first pass](../../../evidence/geo/2026-11-30/step2c/README.md), [second pass](../../../evidence/geo/2026-12-01/step2c/README.md)), and a second run of 11 prompts on ChatGPT, Gemini, and Google AI Mode on 2026-12-01 ([third pass](../../../evidence/geo/2026-12-01/step2c-repeat/README.md)), scored against the fact sheet ([fourth pass](../../../evidence/geo/2026-12-01/step2c-scoring/README.md)). SEO and AEO evidence is reused as listed in the [work plan](geo-audit-plan.md#what-seo-already-collected-and-how-geo-reuses-it). The review is AI-assisted: Claude collects and analyzes the evidence, and the team reviews each part.
- **Control checklist:** [GEO review matrix](geo-review-matrix.md#review-controls-and-current-status)

## Summary

**Draft.** Step 1 of the [GEO work plan](geo-audit-plan.md) is in review. The fact sheet lists 25 official facts about NITA, four of which carry a conflict already recorded in SEO or AEO: the ADA Paratransit call hours, the collar-county sales tax rate, the board meeting details, and the FOIA contact details. The team approved the prompt set and the platform plan on 2026-11-30. In the answer sample, `nita.illinois.gov` is cited in 27 of 29 ChatGPT answers about NITA, 23 Google AI Mode answers, and 19 Gemini answers; ChatGPT also cites former `rtachicago.org` URLs, and Gemini cites RTA-era municipal pages and confuses NITA with the National Institute for Trial Advocacy. A second run of 8 NITA prompts kept the same official-citation result in most cases. In that run, AI Mode answered the 2027 budget prompt about the federal NTIA. In both Gemini runs, most `nita.illinois.gov` citations are labeled “Regional Transportation Authority”. Scored against the fact sheet, 105 of 115 NITA answers are correct; 26 present the RTA as the current agency, mostly for the Reduced Fare, Ride Free, and ADA Paratransit programs, and 32 send riders to RTA-named portals or offices. Step 2 part A found no `robots.txt` rule or server response that treats AI crawlers differently on the website itself; the fare portal and the data hub refuse most non-browser requests, and the evidence on feeds and PDFs is recorded for Step 3. Step 2 part B found Wikipedia and the partner rider pages current, while the RTA Wikidata item and three municipal and ward pages still present the RTA as current ([matrix](geo-review-matrix.md)). No findings yet.

## Findings

_No findings documented yet._

## Positive Observations

_To be recorded._

## Limitations

- Generative answers change with the platform, model, mode, date, location, and signed-in state. Tests run signed out through a US connection with a Chicago, Illinois IP address, in a new conversation for each prompt; the sample shows what the platforms answered on the test dates and does not measure visibility, share of answers, or traffic.
- Server logs and analytics are outside the agreed scope, so actual AI crawler visits and how often answers cite the website cannot be verified.
- Crawler access was tested with borrowed user agents from a single connection, not from the crawlers' own IP addresses: a block shows a rule that matches the request, but a success does not prove the real crawler is allowed.
