# Generative Engine Optimization (GEO) — mytransitbenefit.com

## Assessment scope

- **Website:** [mytransitbenefit.com](https://www.mytransitbenefit.com/)
- **Review date:** 2026-11-26 to 2026-12-01
- **Pages, templates, or journeys reviewed:** 8 official facts for employees and employers ([fact sheet](../../../evidence/geo/2026-11-26/fact-sheet.csv)); 11 approved prompts, 1 of them in Spanish ([prompt set](../../../evidence/geo/2026-11-26/prompt-set.csv)).
- **Methods and tools:** fact sheet built from evidence already checked in the SEO and AEO reviews; prompt set drafted from the AEO question inventory; platform availability check in a browser ([Step 1 evidence](../../../evidence/geo/2026-11-26/README.md)); AI crawler access test with curl and 12 published crawler user agents, and a machine-readable inventory of `robots.txt`, sitemaps, feeds, JSON-LD, and linked PDFs ([Step 2 part A evidence](../../../evidence/geo/2026-11-30/step2a/README.md)); review of how 27 third-party sources, Wikipedia, and Wikidata describe NITA and the program ([Step 2 part B evidence](../../../evidence/geo/2026-11-30/step2b/README.md)); answers from ChatGPT (all prompts) and Perplexity (3 prompts) on 2026-11-30 and from Gemini and Google AI Mode (all prompts) on 2026-12-01, captured signed out in a browser ([first pass](../../../evidence/geo/2026-11-30/step2c/README.md), [second pass](../../../evidence/geo/2026-12-01/step2c/README.md)), and a second run of 11 prompts on ChatGPT, Gemini, and Google AI Mode on 2026-12-01 ([third pass](../../../evidence/geo/2026-12-01/step2c-repeat/README.md)), scored against the fact sheet ([fourth pass](../../../evidence/geo/2026-12-01/step2c-scoring/README.md)); and all 40 prompts on Perplexity signed in to a free account on 2026-12-01, with a second run of the 11 marked prompts, scored separately ([fifth pass](../../../evidence/geo/2026-12-01/step2c-perplexity/README.md)). Follow-up checks on 2026-12-01: crawler access rechecks, the fare portal and scanned PDFs ([part A](../../../evidence/geo/2026-12-01/step3a/README.md)); markup, feed, and PDF titles ([part B](../../../evidence/geo/2026-12-01/step3b/README.md)); 50 official documents and 18 cited posts ([part C](../../../evidence/geo/2026-12-01/step3c/README.md)); and causes traced for 63 answers, with 26 third-party pages rechecked ([part D](../../../evidence/geo/2026-12-01/step3d/README.md)). Evidence already collected in the SEO and AEO reviews (`robots.txt`, rendered HTML, structured data, sitemaps, the fact and content checks, and the AEO question inventory) was reused where it applied ([reuse list](geo-audit-plan.md#what-seo-already-collected-and-how-geo-reuses-it)). Evidence collection and analysis were AI-assisted; the audit team reviewed each result and the final report.

## Summary

The review found two issues, one Medium and one Low; none is High. There is no access barrier: the website, the employer guide PDF, and the account portals are served to every AI crawler user agent tested. The gap is that platforms rarely use the program website:
- **Citations:** 30 of the 42 signed-out program answers are correct, but only 15 cite `mytransitbenefit.com`. The others rely on IRS, state law, benefit providers, and the CTA and Ventra pages.
- **Partner pages ([`GEO-MTB-002`](#partner-pages-that-program-answers-cite-give-outdated-limits-and-other-names-for-the-program)):**
  - The CTA page, cited in 10 answers, gives a $325 limit and calls the program the “CTA / Ventra Transit Benefit Program”.
  - The Ventra page, cited in 7, gives $270.
  - Answers repeat these figures and names. Perplexity says in both runs that the program belongs to the CTA.
- **Rules missing from the website:** 11 of the 12 program answers not scored correct concern rules that no program page states, such as unused funds, card use, and fees ([`AEO-MTB-003`](../03-aeo/mytransitbenefit-com.md#enrollment-card-unused-fund-and-fee-questions-are-answered-only-in-an-employer-pdf-or-not-at-all)).
- **An earlier guide:** an earlier RTA employer guide with the 2025 limit is still served and cited ([`GEO-MTB-001`](#an-earlier-rta-employer-guide-with-the-2025-limit-is-still-served-and-cited)).

The structure and markup issues are already recorded in AEO and SEO ([`AEO-MTB-002`](../03-aeo/mytransitbenefit-com.md#no-page-opens-by-saying-what-the-program-is-and-who-runs-it), [`SEO-MTB-004`](../02-seo/mytransitbenefit-com.md#structured-data-describes-nita-as-a-business-with-the-wrong-name-and-an-rta-email)).

Redirecting the earlier guide is technical; correcting the partner pages depends on CTA and Ventra.

## Coverage

**Facts, prompts, and sources reviewed.**

- **Official facts:** 8 facts for employees and employers, taken from the program website and the current employer guide: what the program is, the limits and savings, the products, unused funds, fees, the employer law, and the support contact.
- **Prompts:** 11 questions worded as people ask AI assistants, built from the questions reviewed in the AEO section: 1 about the program itself, 8 about employee and employer tasks, 1 comparison, and 1 in Spanish.
- **Answers:** ChatGPT (with web search), Gemini, and Google AI Mode answered every prompt signed out, and some prompts were run twice to show variability: 42 program answers, each scored against the facts and traced to its cited sources. Perplexity answered every prompt signed in, and its answers are scored separately.
- **Technical checks:** access for 12 published AI and search crawler user agents to the four pages, the employer guide PDF, `robots.txt`, the sitemap, and the employer and employee account portals; organization markup; the current and earlier employer guides.
- **Third-party sources:** the CTA and Ventra pages and the other partner and provider pages that answers cite.

**Areas checked.** All six GEO areas in the agreed scope were checked:

| Area | Result |
| --- | --- |
| Content accessibility for AI-powered search systems | No issue observed |
| Semantic structure and content organization | No issue observed |
| Structured data and machine-readable information | No issue observed |
| Content clarity, authority, and contextual relevance | [`GEO-MTB-001`](#an-earlier-rta-employer-guide-with-the-2025-limit-is-still-served-and-cited), [`002`](#partner-pages-that-program-answers-cite-give-outdated-limits-and-other-names-for-the-program) |
| Opportunities to improve content visibility in AI-generated answers | [`GEO-MTB-002`](#partner-pages-that-program-answers-cite-give-outdated-limits-and-other-names-for-the-program) |
| Accurate retrieval, summary, and reference by generative platforms | [`GEO-MTB-001`](#an-earlier-rta-employer-guide-with-the-2025-limit-is-still-served-and-cited), [`002`](#partner-pages-that-program-answers-cite-give-outdated-limits-and-other-names-for-the-program) |

**Not verifiable with public access.** Which AI crawlers actually visit the website, what they receive, and how often answers cite it over time require server logs and analytics, which are outside the agreed scope. The crawler tests and answers show what one connection received on the test dates.

## Findings

### Partner pages that program answers cite give outdated limits and other names for the program

- **Finding ID:** GEO-MTB-002
- **Page or component:** The CTA's [pre-tax transit benefits page](https://www.transitchicago.com/transitbenefit/) and Ventra's [Transit Benefits page](https://www.ventrachicago.com/transitbenefits/). Also the program pages that do not answer the questions these partner pages are cited for: [Behind the Benefits](https://www.mytransitbenefit.com/behind-the-benefits), [Employees](https://www.mytransitbenefit.com/employees), and [Employers](https://www.mytransitbenefit.com/employers).
- **Priority:** Medium
- **Evidence:** 42 program answers were traced to their sources ([Step 3 part D](../../../evidence/geo/2026-12-01/step3d/README.md); [`prompt-citations.csv`](../../../evidence/geo/2026-12-01/step3d/prompt-citations.csv), [`cause-review.tsv`](../../../evidence/geo/2026-12-01/step3d/cause-review.tsv)). The partner pages were rechecked on 2026-12-01 ([`third-party-check.csv`](../../../evidence/geo/2026-12-01/step3d/third-party-check.csv), rows T01 and T05).
  - **Program website rarely cited:** only 15 of the 42 program answers cite `mytransitbenefit.com`.
    - None of the 9 answers on the employer law cites it, nor do the 6 answers on the 2026 limit.
    - 2 of the 6 answers on unused funds and on using the card cite it. None of these 6 could be scored against the fact sheet, because no program page states those rules.
  - **The CTA page:**
    - It is cited in 10 program answers (Gemini 5, Google AI Mode 5), and 4 of them are not correct.
    - It says employers can offer “up to $325 per month” and calls the program the “CTA / Ventra Transit Benefit Program”.
    - Answers repeat both. For example, AI Mode said “up to $325 per month”, “managed via the Ventra Transit Benefit Program”, and Gemini said “the RTA / CTA / Ventra Transit Benefit Program”. Neither answer names NITA.
    - Perplexity, signed in ([fifth pass](../../../evidence/geo/2026-12-01/step2c-perplexity/README.md)), says in both runs that My Transit Benefit is the CTA's program, administered through Ventra. It cites only Ventra, CTA, and City of Chicago pages.
  - **The Ventra page:** it is cited in 7 program answers. It says “up to $270 per month” and calls the program the “Ventra Transit Benefits Program”.
  - **The current limit:** the 2026 limit on My Transit Benefit, and in the current employer guide, is $340.
  - **Other answer errors:** the other errors in program answers trace to rules that appear on no program page: unused funds, card use, and employer fees ([`AEO-MTB-003`](../03-aeo/mytransitbenefit-com.md#enrollment-card-unused-fund-and-fee-questions-are-answered-only-in-an-employer-pdf-or-not-at-all)). One also traces to a 2021 purchase-terms PDF, now removed.
- **Impact:**
  - **Wrong limit for employers and employees:** employers and employees who ask an AI assistant about the program get a limit that is $15 to $70 too low.
  - **Wrong program name:** they get the program under a CTA or Ventra name, without NITA. That makes it harder to find the program's own website and support.
  - **Why these pages are cited:** the CTA and Ventra pages are what platforms cite when the program website does not answer the question.
- **Recommendation:**
  - **Ask CTA and Ventra to update their pages:**
    - Correct the limit to $340 for 2026, or link to the program's limit instead of stating a figure.
    - Name the program as NITA's Transit Benefit Program (My Transit Benefit) and link `mytransitbenefit.com`.
    - Agree on a yearly date for updating the limit.
  - **Fix the program website first:** make it the clearest source for these questions:
    - one limit statement ([`AEO-MTB-001`](../03-aeo/mytransitbenefit-com.md#the-monthly-limit-and-the-savings-figures-are-stated-differently-across-pages));
    - an opening passage that says what the program is and that NITA runs it ([`AEO-MTB-002`](../03-aeo/mytransitbenefit-com.md#no-page-opens-by-saying-what-the-program-is-and-who-runs-it));
    - short answers on enrollment, card use, unused funds, and fees ([`AEO-MTB-003`](../03-aeo/mytransitbenefit-com.md#enrollment-card-unused-fund-and-fee-questions-are-answered-only-in-an-employer-pdf-or-not-at-all));
    - the correct name and current status of the employer law ([`SEO-MTB-008`](../02-seo/mytransitbenefit-com.md#the-employers-page-names-the-illinois-commuter-benefit-law-incorrectly-and-describes-it-as-upcoming)).

  These changes may make the program website more useful to platforms, but they do not guarantee that platforms will cite it.
- **Implementation complexity:** Low for the partner pages, which are short text edits that depend on CTA and Ventra. The on-site changes are estimated in the AEO and SEO findings.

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
  - **Cited:** ChatGPT cites it for questions on how employees enroll and how employers sign up (2026-11-30). Neither answer repeats its limit or dates. The $325 limits in other answers come from the CTA page.
  - **Another earlier guide:** `TBFP-Set-Up-Guide.pdf`, also cited by ChatGPT for questions on unused funds and on employer sign-up, returned `404` on 2026-12-01.
- **Impact:** The employer guide is the only place where several program rules are written ([`AEO-MTB-003`](../03-aeo/mytransitbenefit-com.md#enrollment-card-unused-fund-and-fee-questions-are-answered-only-in-an-employer-pdf-or-not-at-all)). That makes it a likely source for answers. A second, earlier version under the RTA name, with last year's limit and another payment date, gives platforms a conflicting source for the same rules. The effect in the sample is small, but the risk grows each year if earlier guides stay online.
- **Recommendation:**
  - **Redirect the old guide:** redirect (301) `RTA-TBFP-Set-Up-Guide-mk-v5.pdf` to the current guide.
  - **Keep one guide online:** when the guide is updated each year, either publish it at a stable URL or redirect the previous file, so that only one version is online.
  - **Redirect earlier copies:** redirect `TBFP-Set-Up-Guide.pdf` in the same way if it is served again.
- **Implementation complexity:** Low.

## Recommendation types and confirmations

Each recommendation is classified as **technical** (CMS, template, server, or document-property changes), **editorial** (content and wording changes made by editors), both, or **third-party outreach** (changes that only the owner of another website or record can make). The “Owner” column names who makes the change. The last column lists what NITA or another owner should confirm before acting. Wording that states a rule, fee, date, address, or contact detail needs the program owner's approval before it is published. Recommendations that remove or replace a document keep its URL working or redirect it (301). Changes to third-party pages and records depend on their owners and cannot be scheduled by NITA alone.

| Finding | Type | Owner | Confirm before acting |
| --- | --- | --- | --- |
| [`GEO-MTB-002`](#partner-pages-that-program-answers-cite-give-outdated-limits-and-other-names-for-the-program) | Third-party outreach, and editorial on the program website | CTA and Ventra for their pages; program team for `mytransitbenefit.com` | Program team: the 2026 limit wording and the program name that partners should use, who asks CTA and Ventra, and a yearly date for updating the limit. The on-site wording follows [`AEO-MTB-001`](../03-aeo/mytransitbenefit-com.md#the-monthly-limit-and-the-savings-figures-are-stated-differently-across-pages) to [`AEO-MTB-003`](../03-aeo/mytransitbenefit-com.md#enrollment-card-unused-fund-and-fee-questions-are-answered-only-in-an-employer-pdf-or-not-at-all) and [`SEO-MTB-008`](../02-seo/mytransitbenefit-com.md#the-employers-page-names-the-illinois-commuter-benefit-law-incorrectly-and-describes-it-as-upcoming). The partner changes depend on CTA and Ventra. |
| [`GEO-MTB-001`](#an-earlier-rta-employer-guide-with-the-2025-limit-is-still-served-and-cited) | Technical | Website host or CMS team | Program team: that the October 2026 Account Setup Guide is the only current version. Then redirect the earlier file. |

## Positive observations

- **Website open to AI crawler user agents:** `mytransitbenefit.com` and the employer guide PDF are served the same way to all 12 AI and search crawler user agents tested as to a plain request, and its `robots.txt` has no AI crawler rules ([Step 2 part A](../../../evidence/geo/2026-11-30/step2a/README.md)).
- **Account portals open:** the employer and employee account portals (`employer.mytransitbenefit.com`, `employee.mytransitbenefit.com`), which platform answers cite, return `200` to all 13 user agents tested on 2026-12-01 ([Step 3 part A](../../../evidence/geo/2026-12-01/step3a/README.md)).
- **Current guide up to date:** the Account Setup Guide linked from Employers names NITA throughout and gives the 2026 limit of $340 ([Step 3 part C](../../../evidence/geo/2026-12-01/step3c/README.md#earlier-versions-still-served)).
- **Readable employer guide:** the employer guide PDF has extractable text, so the program rules it holds can be read by machines (their placement only in a PDF is covered by [`AEO-MTB-003`](../03-aeo/mytransitbenefit-com.md#enrollment-card-unused-fund-and-fee-questions-are-answered-only-in-an-employer-pdf-or-not-at-all)).

## Limitations

- Generative answers change with the platform, model, mode, date, location, and signed-in state. Tests on ChatGPT, Gemini, and Google AI Mode ran signed out through a US connection with a Chicago, Illinois IP address, in a new conversation for each prompt; the sample shows what the platforms answered on the test dates and does not measure visibility, share of answers, or traffic.
- Perplexity was tested signed in to a free account on 2026-12-01, and the other platforms signed out. Its 51 answers are scored separately and are not added to the 157 signed-out answers.
- Server logs and analytics are outside the agreed scope, so actual AI crawler visits and how often answers cite the website cannot be verified.
- Crawler access was tested with borrowed user agents from a single connection, not from the crawlers' own IP addresses: a block shows a rule that matches the request, but a success does not prove the real crawler is allowed.
