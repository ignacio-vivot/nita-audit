# GEO Audit Work Plan — NITA websites

## Purpose and governing scope

This work plan operationalizes the Generative Engine Optimization (GEO) scope in [`docs/project-overview.md`](../../project-overview.md#24-generative-engine-optimization-geo). That proposal is the source of truth for what the client was told would be reviewed. The GEO assessment covers both [nita.illinois.gov](https://nita.illinois.gov/) and [mytransitbenefit.com](https://www.mytransitbenefit.com/) and asks how effectively AI-powered search and generative platforms, such as ChatGPT, Perplexity, and Google Gemini, can discover, interpret, and reference their content. It includes:

1. Content accessibility for AI-powered search systems.
2. Semantic structure and content organization.
3. Structured data and machine-readable information.
4. Content clarity, authority, and contextual relevance.
5. Opportunities to improve content visibility in AI-generated answers.
6. Recommendations to improve the likelihood of content being accurately retrieved, summarized, and referenced by generative search platforms.

The proposal calls for automated analysis plus expert manual review of representative pages, templates, and key journeys, and for practical improvements that support visibility in AI-driven search experiences. Like the other sections, the result is a set of evidence-based findings with priority, implementation complexity, and inputs to the action plan.

The GEO work is organized in four **steps** (Step 1–4), mirroring the [SEO work plan](../02-seo/seo-audit-plan.md) and the [AEO work plan](../03-aeo/aeo-audit-plan.md). They are internal to this workstream and are distinct from the three project phases in the proposal.

## Boundaries with SEO and AEO

GEO looks at the websites from the side of generative platforms: whether their crawlers and retrieval systems can reach the content, whether the content and its publisher are unambiguous, and whether the answers those platforms give about NITA and the transit benefit program are accurate and cite the official pages. To avoid duplicate findings:

| Topic | Covered in | GEO use |
| --- | --- | --- |
| Search engine crawlability, indexability, redirects, metadata, performance | SEO (complete) | Cite the SEO finding when it also limits AI retrieval (for example `SEO-NITA-021`, translations not visible to crawlers); do not re-report it. |
| Whether a page contains a clear, direct answer to a question | AEO | GEO reuses the AEO question inventory and answer map, and assesses what generative platforms do with those answers. |
| Structured data validity | SEO (`SEO-NITA-016`, `SEO-MTB-004`) | GEO covers entity identity: whether markup and other machine-readable sources describe NITA and the program consistently across the web. |
| Google AI Overviews | AEO captures them for priority questions | GEO compares AI Overviews with ChatGPT, Perplexity, and Gemini answers for the same prompts. |

## Agreed access boundary

The audit is limited to publicly accessible pages, resources, public search results, public AI platforms, and open testing tools, with no Search Console, analytics, CMS, source code, hosting, or server logs (project decision, 2026-11-19). Without server logs, it is not possible to see which AI crawlers actually visit the websites, how often, or what they receive; mark these **Not verifiable in public scope**.

Generative answers change with the platform, model version, mode (with or without web search), signed-in state, location, conversation history, and time. Tests run through a US connection with a Chicago, Illinois IP address, in a new conversation for each prompt, with web search enabled where the platform offers it, and record all of these conditions. A prompt sample shows how platforms answer on that date; it is not a measure of visibility, share of voice, or traffic, and no finding may promise citation or inclusion in generative answers ([authoring guide](../authoring-guide.md#6-section-specific-guidance)).

Prompts sent to AI platforms contain only public, generic questions about NITA's services; no client or personal data is entered. Platforms that require an account (for example Gemini) are used only after a team member signs in in the built-in browser; the reviewer does not create accounts or enter credentials.

## How to record the audit

Create a GEO review matrix (`geo-review-matrix.md`) with one row per proposal area for each website, following the [review controls and coverage method](../authoring-guide.md#3-review-controls-and-coverage) and the status definitions in the authoring guide. Findings use the IDs `GEO-NITA-###` and `GEO-MTB-###` and the finding format in the [authoring guide](../authoring-guide.md#4-finding-format), including the “Findings at a glance” table when a file has more than five findings. Update the two GEO site reports to the guide's section structure before the first finding is recorded.

Store new evidence in dated folders under `evidence/geo/`, each with a README that states method, date, platform conditions, and limits. Save AI answers as text with their cited URLs (not only screenshots) so they can be compared. Reference SEO and AEO evidence in place; do not copy it.

## What SEO already collected and how GEO reuses it

| SEO evidence | Location | GEO use |
| --- | --- | --- |
| `robots.txt` of both websites (2026-11-19): only `User-agent: *` rules for `/cpresources/`, `/vendor/`, `/.env`, `/cache/`; no rules for AI crawlers | [NITA](../../../evidence/public-technical/2026-11-19/nita-robots.txt), [My Transit Benefit](../../../evidence/public-technical/2026-11-19/mytransitbenefit-robots.txt) | Starting point for crawler access: AI crawlers are not blocked by `robots.txt`. Step 2 re-checks the live files and tests server responses. |
| Raw and rendered HTML match on the 20 sample pages; same HTML for desktop, mobile, and Googlebot smartphone | [`rendered-review/`](../../../evidence/public-technical/2026-11-24/rendered-review/README.md), [`mobile-review/ua-parity.txt`](../../../evidence/public-technical/2026-11-24/mobile-review/ua-parity.txt) | Content is readable by crawlers that do not run JavaScript, which many AI crawlers do not. |
| Translations exist only in the browser, on the English URLs (`SEO-NITA-021`) | [`weglot-check.txt`](../../../evidence/public-technical/2026-11-24/rendered-review/weglot-check.txt) | Explains why AI platforms cannot cite NITA content in Spanish, Polish, Chinese, and other languages; test with non-English prompts. |
| JSON-LD of the 20 sample pages and validator results (`SEO-NITA-016`, `SEO-MTB-004`) | [`structured-data/`](../../../evidence/public-technical/2026-11-20/structured-data/) | Entity identity: `GovernmentOrganization` on NITA, a misnamed `LocalBusiness` with an RTA email on My Transit Benefit, `sameAs` profiles. |
| XML sitemaps and the sitemap/crawl comparison | [`sitemaps/`](../../../evidence/public-technical/2026-11-20/sitemaps/), [`sitemap-crawl-comparison.csv`](../../../evidence/public-technical/2026-11-19/sitemap-crawl-comparison.csv) | Machine-readable discovery of current pages. |
| Seven Google result pages, two with AI Overviews (“nita chicago” citing Wikipedia, news, county websites, and NITA; “chicago transit trip planner” citing mostly CTA) | [`search-sample-2026-11-24.md`](../../../evidence/public-technical/2026-11-24/content-review/search-sample-2026-11-24.md) | First evidence of which sources generative answers rely on for NITA topics. |
| Fare check, time-sensitive content, and conflicting facts (`SEO-NITA-027`) | [`content-review/`](../../../evidence/public-technical/2026-11-24/content-review/README.md) | Basis of the fact sheet used to score AI answers for accuracy. |
| RTA-to-NITA naming: legacy redirects (`SEO-NITA-024`), third-party pages still describing “RTA” programs (`SEO-NITA-028`), My Transit Benefit labels and links (`SEO-MTB-007`) | SEO reports and evidence | Entity consistency: whether AI answers treat NITA and the RTA correctly and point to current URLs. |
| Outlook Safe Links URLs that hide real destinations (`SEO-NITA-026`) and external links to closed RTA domains (`SEO-NITA-018`) | [`safelinks-urls.csv`](../../../evidence/public-technical/2026-11-24/content-review/safelinks-urls.csv), [external link classification](../../../evidence/crawls/link-discovery/2026-11-20/nita-external-link-classification.csv) | Source references that machines cannot follow or that lead to retired domains. |
| Internal link graph and page inventory | [`link-discovery/2026-11-24/`](../../../evidence/crawls/link-discovery/2026-11-24/README.md), [`url-inventory.csv`](../../../evidence/crawls/screaming-frog/nita-illinois-gov/2026-11-19/url-inventory.csv) | Which pages are the main source for each topic; the share of historical RTA-era content that platforms may retrieve. |
| AEO question inventory and answer map (when complete) | `evidence/aeo/` | Prompt set for platform tests and the expected official answer for each prompt. |

## What GEO needs to collect

1. **AI crawler access test.** The live `robots.txt` of both websites checked against the published user agents of the main AI crawlers (for example OpenAI's `GPTBot`, `OAI-SearchBot`, and `ChatGPT-User`; `PerplexityBot` and `Perplexity-User`; Anthropic's `ClaudeBot`; Google's `Google-Extended` control token; `Bingbot`, which feeds Bing-based answers; and `CCBot`), plus requests to sample pages with those user-agent strings to see whether the server or a firewall answers differently. A request with a borrowed user agent does not come from the platform's own IP addresses, so a block confirms a user-agent rule but a success does not prove the real crawler is allowed.
2. **Fact sheet.** A dated list of about 30 official facts that answers should get right: what NITA is and when it replaced the RTA, fares and passes, reduced fare, Ride Free, and Access eligibility and how to apply, ADA Paratransit application steps and phone numbers, the Ride Safe app, the 2027 budget and comment deadline, the transit benefit monthly limit and enrollment, and the Illinois law for employers. Each fact cites its official URL; conflicts found on the websites are recorded as conflicts, not resolved by the reviewer.
3. **Prompt set.** About 25 prompts for NITA and 10 for My Transit Benefit, taken from the AEO question inventory and written as people ask AI assistants (for example “How do I renew my RTA Ride Free permit?”, “What is NITA in Chicago?”, “Does my Chicago employer have to offer pre-tax transit benefits?”), including entity prompts, comparison prompts, and three to five prompts in Spanish and Polish. The team approves the set before testing.
4. **Platform answer sample.** For each prompt, one run on ChatGPT (with search), Perplexity, Gemini, and Google AI Overviews or AI Mode where shown: answer text, cited URLs, whether NITA or My Transit Benefit is cited, whether the cited URL is current, accuracy against the fact sheet, and whether the answer presents the RTA as the current agency. A subset is repeated to show variability.
5. **Entity and source review.** How NITA and the program are described by sources that platforms cite: Wikipedia and Wikidata, the Illinois state website, CTA, Metra, Pace, Ventra, county and municipal pages, and news. Record the name, description, URL, and whether it still refers to the RTA.
6. **Machine-readable inventory.** JSON-LD (from SEO), sitemaps, RSS or Atom feeds, public data portals, and PDF documents among the main sources (whether text is extractable), plus the presence of emerging files such as `llms.txt`, noted as observations only because they are not an established standard and major platforms have not confirmed using them.
7. **Authority and context signals.** On the sample pages: publication and update dates, named authors or offices, sources for figures, contact details, and statements of official status; and whether historical RTA-era content is clearly dated so platforms do not present it as current.

## Tools and evidence

| Tool or source | Use | Evidence and limits |
| --- | --- | --- |
| curl with AI crawler user-agent strings | Server and firewall responses to AI crawler user agents. | Borrowed user agents do not reproduce the crawlers' IP addresses or verification. |
| Built-in Chromium browser in the Claude desktop app | Run prompts on ChatGPT, Perplexity, Gemini, and Google; read cited pages. | US connection with a Chicago, Illinois IP address; signed out unless a team member signs in; answers vary by model and date. |
| Google and Bing result pages | AI Overviews and AI Mode for Google; Bing results as an input to Bing-based answers. | Qualitative; record settings and date. |
| SEO and AEO evidence | Crawlability, rendering, structured data, question inventory, answer map, and fact checks. | Snapshots from their review dates. |
| Scripts in the evidence folders (Python standard library) | User-agent tests, answer and citation tables, accuracy scoring against the fact sheet. | Saved with the evidence so results can be reproduced. |

## Work sequence

Method (team decision, 2026-11-24, same as SEO Step 3): the GEO review is AI-assisted. The reviewer (Claude) runs the collection and analysis; the team approves the fact sheet and the prompt set, signs in to platforms that require an account, and reviews each part before the next. GEO Step 2 part C depends on the AEO question inventory and answer map (AEO Step 2 part A).

### Step 1 — Scope, fact sheet, and prompt set

1. Create the GEO review matrix and update the two site reports to the authoring guide structure.
2. Build the fact sheet from the websites and partner sources, recording conflicts.
3. Draft the prompt set from the AEO question inventory and add entity, comparison, and non-English prompts; agree it with the team.
4. Agree which platforms and modes are tested and who signs in where an account is needed.

**Output:** GEO matrix, approved fact sheet and prompt set, platform test plan.

### Step 2 — Collect access, entity, and answer evidence

Work in parts and review each with the team before the next: (A) AI crawler access and machine-readable inventory, items 1 and 3; (B) entity and source review, item 4; (C) platform answer sample, items 5 and 6.

1. Test AI crawler access and record `robots.txt` rules, server responses, and machine-readable sources.
2. Review how NITA and the program are described across the sources platforms cite.
3. Run the prompt set on each platform, save answers and citations, and score accuracy and citation against the fact sheet.

**Output:** dated evidence folders, access test results, entity source table, and the platform answer sample with accuracy and citation scores.

### Step 3 — Assess interpretation, authority, and opportunities

Work in parts: (A) content accessibility for AI systems, item 1; (B) semantic structure and machine-readable information, item 2; (C) clarity, authority, and context, item 3; (D) visibility and accuracy opportunities, item 4.

1. Identify barriers to retrieval (blocked crawlers, content only in PDFs or images, translations only in the browser, hidden or email-wrapped links).
2. Assess whether page structure, headings, and markup let platforms identify NITA's services, eligibility rules, and contacts as distinct facts.
3. Assess clarity and authority: official status, dates, sources, consistency between pages, and how clearly historical RTA content is separated from current guidance.
4. From the answer sample, identify topics where platforms cite other sources instead of NITA, repeat outdated or conflicting facts, or present the RTA as current, and trace each to a cause on the websites or in third-party sources; recommend practical changes, without promising citation.

**Output:** GEO findings for both websites with evidence, priority, and complexity; matrix statuses.

### Step 4 — Close controls and report recommendations

Same as SEO Step 4: (A) give every matrix row a final status; (B) validate the findings against the authoring guide and order them by priority; (C) classify recommendations as technical, editorial, or requiring client confirmation, noting that changes to third-party sources (for example Wikipedia or partner websites) depend on those owners; (D) add GEO inputs to the [roadmap](../06-recommendations-and-roadmap.md), grouped with related SEO and AEO actions, and add the “Findings at a glance” table.

**Output:** completed GEO matrix, site reports, evidence links, and roadmap inputs.

## Completion criteria

The GEO workstream is ready for consolidation when:

- All six proposal areas are represented in the matrix for both websites, each with a final status and evidence or a documented limitation.
- The fact sheet, prompt set, and platform answers are saved with dates and conditions, and every scored answer can be traced to its prompt, platform, and cited URLs.
- Crawler access conclusions state what public tests can and cannot show; anything that needs server logs is marked **Not verifiable in public scope**.
- No finding promises visibility, citation, or inclusion in generative answers.
- Findings cross-reference related SEO and AEO findings instead of repeating them, and the site reports, matrix, and roadmap are consistent with the authoring guide.

## Open decisions for the team

- Approved 2026-11-30: the fact sheet, the prompt set, and the use of the four platforms signed out.
- Resolved 2026-12-01: a team member signed in to a free Perplexity account, and all 40 prompts were run there ([fifth pass](../../../evidence/geo/2026-12-01/step2c-perplexity/README.md)).

## Current work status — 2026-12-03

- **Section complete (2026-12-03).** The team's close-out review of both GEO site reports is finished; the GEO section is final and ready for the PDF. NITA has eight GEO findings (4 Medium, 4 Low) and My Transit Benefit two (1 Medium, 1 Low). No priority or complexity changed; `GEO-NITA-003` moved to the accessibility section (`A11Y-NITA-038`) and `GEO-NITA-004` was retitled.
- Close-out review (2026-12-03). Both GEO site reports were adjusted to the structure of the client PDF, with the same criteria applied to SEO and AEO:
  - **Coverage:** a new section in each report lists the facts, prompts, platforms, technical checks, and third-party sources reviewed; the six GEO areas with their result; and what cannot be verified with public access. Only GEO IDs are listed: areas whose issues are recorded only in SEO or AEO show “No issue observed” for GEO (NITA semantic structure; My Transit Benefit semantic structure and structured data).
  - **Removed from the text that stays in the PDF:** the link to this matrix (“Control checklist”), the status line “Review complete; ready for team review”, the model name, “(Step 4 part C, 2026-12-01)”, and “Assessment in Step 3” in Methods (now “Follow-up checks”). The work-plan link in Methods is now a reuse list in parentheses, which the PDF export removes.
  - **AI wording:** “Evidence collection and analysis were AI-assisted; the audit team reviewed each result and the final report.” “Built-in browser” became “a browser”.
  - **Prompt IDs:** `P-NITA-…` and `P-MTB-…` codes were replaced with a short description of the question, because the prompt set stays internal.
  - **Summaries:** the NITA summary was rewritten as three themes (the transition from the RTA, machine access, identity) without repeating the “Findings at a glance” table. The test-connection bullet moved out of both summaries; it stays in Limitations. The accessibility cross-reference in `GEO-NITA-003` now names the accessibility section.
  - **My Transit Benefit summary:** the recommendations block (type and timing bullets) was cut to two sentences, because the same content is in each finding, in “Recommendation types and confirmations”, and in the roadmap.
  - **NITA summary:** the “Recommendations” paragraph was cut to two sentences without a label, and the Perplexity sentence was removed (Perplexity is described in Coverage and Limitations).
  - **NITA findings trimmed (team review, 2026-12-03):** content that belongs to other findings or adds no new evidence was removed; no finding, priority, complexity, or title changed:
    - Perplexity bullets removed from `GEO-NITA-007`, `008`, and `009` (Perplexity is described in Coverage and Limitations; the evidence stays in the fifth-pass files).
    - Recommendations that repeat other findings removed: the Safe Links URL (`SEO-NITA-026`) and the “Related” line in `001`; the `rtams.org` links in `002`; the social profiles in `004` (`SEO-NITA-016`); the HTTPS link in `003` (`SEO-NITA-004`); the 2013 press release in `008` (`AEO-MTB-003`). The confirmation table and the roadmap row for `003` were aligned.
    - Evidence trimmed: the transition-date bullet in `001` (`AEO-NITA-005`); the data hub `robots.txt` path in `002`; the former portal links and the 2013 press contact in `008`; the HTTP redirect in `003`. `GEO-NITA-007` evidence regrouped into five bullets (documents, page note, expired Access text, copies in circulation, answers).
    - `GEO-NITA-005` now leads with RTA titles and the wrong meeting titles; missing titles point to `A11Y-NITA-027`, and the WCAG related standard was removed.
    - “Partner pages are current” moved from `GEO-NITA-009` to Positive Observations. `GEO-NITA-006`: the press-release feed option was dropped.
    - Two moves were first deferred and then made the same day (see “Two moves” below).
  - **Two moves (team decision, 2026-12-03):**
    - The RTA Wikidata item moved from `GEO-NITA-009` to `GEO-NITA-004`, because no answer in the sample cites Wikidata and `004` covers identity signals. `004` was retitled “NITA's organization markup and the RTA's Wikidata item do not make clear what NITA is or that it replaced the RTA”; the confirmation table and the roadmap rows of both findings were updated. Priorities unchanged.
    - `GEO-NITA-003` (scanned by-laws and Title VI complaint form) moved to the accessibility section as `A11Y-NITA-038`, because no prompt depended on the files and the barrier for screen reader users is concrete. The ID is retired and not reused. NITA now has eight GEO findings, four Medium and four Low.
  - **Final check:** 8 NITA findings (4 Medium, 4 Low) and 2 My Transit Benefit findings (1 Medium, 1 Low) match the summaries, “Findings at a glance” (order, titles, anchors, priorities, complexity, timing), Coverage, “Recommendation types and confirmations”, and the roadmap rows; no deliverable refers to `GEO-NITA-003`; internal links and evidence links resolve; the text that stays in the PDF has no Step references, model name, matrix or plan references, internal status, or prompt IDs.

- Plan drafted 2026-11-24. The AEO section, whose question inventory and answer map GEO reuses, was completed on 2026-11-26.
- Step 1 drafted 2026-11-26 ([evidence](../../../evidence/geo/2026-11-26/README.md); summary in the [matrix](geo-review-matrix.md)). Work done:
  - the [GEO review matrix](geo-review-matrix.md) was created, and both site reports were updated to the authoring guide structure;
  - a fact sheet of 33 official facts (25 NITA, 8 My Transit Benefit) was built from evidence already checked in SEO and AEO, with 8 conflicts recorded;
  - a prompt set of 40 prompts (29 NITA, 11 My Transit Benefit; 5 in Spanish or Polish) was drafted from the AEO question inventory;
  - ChatGPT, Perplexity, Gemini, and Google AI Mode were found to open signed out through a US connection with a Chicago, Illinois IP address, without sending any prompt.

  Awaiting team approval of the prompt set and the platform plan, including use of the platforms signed out under their terms of use.
- Step 2 part A completed 2026-11-30 ([evidence](../../../evidence/geo/2026-11-30/step2a/README.md); summary in the [matrix](geo-review-matrix.md)). Work done:
  - the `robots.txt` of both websites was checked for 14 AI crawler tokens; neither file has an AI crawler rule;
  - 32 URLs were requested with the default curl user agent and 12 AI and search crawler user agents (416 requests): every response was `200` with the same content;
  - the fare portal and the data hub, two NITA services on other hosts, were tested with the same user agents; both refuse most non-browser requests;
  - well-known files, feeds, sitemaps, and JSON-LD were inventoried on 27 pages, and the 91 PDFs linked from them were checked for extractable text and stored titles.
- Step 2 part B completed 2026-11-30 ([evidence](../../../evidence/geo/2026-11-30/step2b/README.md)): 27 third-party sources reviewed for the name used, whether the RTA is presented as current, official links, and differences from the fact sheet, including Wikipedia and the NITA and RTA Wikidata items. Google's knowledge panel was not captured because Google limited searches.
- 2026-11-30: the team approved the prompt set and the use of ChatGPT, Perplexity, Gemini, and Google AI Mode signed out.
- Step 2 part C first pass, 2026-11-30 ([evidence](../../../evidence/geo/2026-11-30/step2c/README.md)): all 40 prompts were sent to ChatGPT with web search, and the answers and cited sources were captured. Perplexity answered 3 prompts and then required sign-in, so testing there stopped. 222 cited URLs were classified by source.
- Step 2 part C second pass, 2026-12-01 ([evidence](../../../evidence/geo/2026-12-01/step2c/README.md)): all 40 prompts were sent to Gemini and to Google AI Mode signed out, and the answers and cited sources were captured. 123 answers are now captured across four platforms.
- Step 2 part C third pass, 2026-12-01 ([evidence](../../../evidence/geo/2026-12-01/step2c-repeat/README.md)): the 11 marked prompts were run a second time on ChatGPT, Gemini, and Google AI Mode (33 answers) and compared with the first runs. Whether an official website is cited stayed the same in 30 of 33 pairs. In the second run, AI Mode gave a $325 limit for 2026, Gemini added a December 2 board meeting, and AI Mode answered the 2027 budget prompt about the federal NTIA instead of NITA.
- Step 2 part C fourth pass, 2026-12-01 ([evidence](../../../evidence/geo/2026-12-01/step2c-scoring/README.md)): all 157 captured answers were scored against the fact sheet for accuracy, official citation, former RTA URLs, the RTA presented as current, and confusion with other organizations. 135 are correct. The main gap is naming, not numbers: 29 answers present the RTA as the current agency, mostly for the rider programs, and 33 send riders to RTA-named portals or offices. Step 2 is complete.
- Step 3 part A completed 2026-12-01 ([evidence](../../../evidence/geo/2026-12-01/step3a/README.md)): three NITA findings. The fare portal is closed to crawlers and never linked by its own address (`GEO-NITA-001`, Medium). The data hub refuses most crawler user agents (`GEO-NITA-002`, Medium). Two linked PDFs are scans with no text (`GEO-NITA-003`, Low). No issue was observed for My Transit Benefit.
- Step 3 part B completed 2026-12-01 ([evidence](../../../evidence/geo/2026-12-01/step3b/README.md)). Page structure is not what limits accuracy, so no new structure finding was recorded. Three NITA machine-readable findings were recorded, all Low:
  - the organization markup does not identify NITA or link its Wikidata and Wikipedia entries (`GEO-NITA-004`);
  - PDF titles are missing or name the RTA (`GEO-NITA-005`);
  - the blog feed is titled “RTA” and is not linked (`GEO-NITA-006`).

  No new issue for My Transit Benefit beyond SEO and AEO.
- Step 3 part C completed 2026-12-01 ([evidence](../../../evidence/geo/2026-12-01/step3c/README.md)). 20 of the 29 answers that present the RTA as current cite one of NITA's own RTA-only documents. Three findings were recorded:
  - the Travel Assistance Digital Library offers 30 RTA-only PDFs, duplicate copies of the program forms, and an expired Access pilot, under a note that calls them “still accurate” (`GEO-NITA-007`, Medium);
  - RTA-era posts and press releases carry no note on the page that the RTA wrote them, and their markup names NITA as author (`GEO-NITA-008`, Low);
  - an earlier RTA employer guide with the 2025 limit is still served and cited (`GEO-MTB-001`, Low).

  The fourth-pass note on ChatGPT's employer-fee answer (P-MTB-08) was corrected: the per-employee fees come from a 2021 purchase-terms PDF on a benefit provider's website.
- Step 3 part D completed 2026-12-01 ([evidence](../../../evidence/geo/2026-12-01/step3d/README.md)). A cause was traced for each of the 63 answers that are not correct, name the RTA, or mention another NITA, and 26 third-party pages were rechecked. Two findings were recorded:
  - City, ward, and other third-party pages that answers cite still present the RTA rider programs as current, led by a 2018 CHI 311 article (`GEO-NITA-009`, Medium);
  - the CTA and Ventra pages, cited in 10 and 7 program answers, give $325 and $270 limits and other names for the program, and only 15 of 42 program answers cite `mytransitbenefit.com` (`GEO-MTB-002`, Medium).

  Step 3 is complete. The PDF dates in `step3c/doc-check.csv` were rewritten in UTC.
- Step 4 part A completed 2026-12-01: every control in the [matrix](geo-review-matrix.md#review-controls-and-current-status) has a final status for both websites. Rows whose issues are recorded in AEO or SEO now say “Finding recorded” with those IDs. A synthesis row lists the 11 GEO findings by priority and the three themes that link them: the transition from the RTA, machine access, and identity. The Perplexity coverage limit was recorded in the accurate-retrieval row; it was resolved the same day by the fifth pass.
- Step 2 part C fifth pass, 2026-12-01 ([evidence](../../../evidence/geo/2026-12-01/step2c-perplexity/README.md)): a team member signed in to a free Perplexity account. All 40 prompts and the second run of the 11 marked prompts were run there (51 answers) and scored separately from the 157 signed-out answers. 32 of the 40 first-run answers are correct. The patterns match the other platforms: RTA-only official documents and RTA-era program posts behind most answers that present the RTA as current, and My Transit Benefit credited to the CTA. No new finding.
- Step 4 part B completed 2026-12-01: all 11 findings were checked against the authoring guide.
  - **Format and wording:** every finding has all fields in order, a dated and reproducible evidence trail, and no compliance or citation claims.
  - **Fixes:**
    - Three recommendation labels were rewritten to start with a verb.
    - A stale reference in `GEO-NITA-004` now points to `GEO-NITA-009`.
    - Related standards were added where one applies (`GEO-NITA-003`, `005`, `006`).
  - **Order and priorities:** the order is unchanged.
    - Medium findings come first: the technical access issues (`001`, `002`), then content (`007`) and third-party sources (`009`).
    - Low findings are ordered by their observed effect on answers.
    - No priority changed. `GEO-NITA-007` stays Medium, because answers keep the correct facts and the RTA addresses still redirect.
  - **Reports:** the methods now list the Step 3 evidence, and the limitations note that Perplexity was tested signed in.
- Step 4 part C completed 2026-12-01: both site reports have a “Recommendation types and confirmations” table. For each finding it gives the type, the owner who makes the change, and what to confirm before acting.
  - **NITA:** 6 technical and editorial, 2 technical, and 1 third-party outreach (`GEO-NITA-009`: City of Chicago, ward, county and municipal pages, and Wikidata).
  - **My Transit Benefit:** 1 technical (`GEO-MTB-001`) and 1 third-party outreach with editorial work on the program website (`GEO-MTB-002`: CTA and Ventra).
  - **Document changes:** every recommendation that removes or replaces a document keeps its URL working or redirects it.
- Step 4 part D completed 2026-12-01: the 11 GEO findings were added to the [roadmap](../06-recommendations-and-roadmap.md), grouped with the related SEO, AEO, and accessibility actions.
  - **Timing:** 3 Immediate and 8 Short-term. The Immediate items are the expired Access documents and the Digital Library note, the fare portal link, and the request to CTA and Ventra. Correcting existing PDF titles is Long-term.
  - **Third-party changes:** they are placed by when NITA should start the request, and their completion depends on the owners.
  - **Reports:** both summaries were rewritten as final. The NITA “Findings at a glance” table now has a timing column, and the review dates are closed.
  - **Completion criteria, all met:**
    - all six proposal areas are in the matrix with a final status for both websites;
    - every scored answer can be traced to its prompt, platform, and cited URLs;
    - crawler conclusions state their limits, and server logs are marked **Not verifiable in public scope**;
    - no finding promises visibility or citation;
    - every finding is linked from the matrix and the roadmap.

  **Step 4 is complete, and the GEO section is ready for team review.**
