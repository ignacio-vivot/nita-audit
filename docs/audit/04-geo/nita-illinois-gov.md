# Generative Engine Optimization (GEO) — nita.illinois.gov

## Assessment Scope

- **Website:** [nita.illinois.gov](https://nita.illinois.gov/)
- **Review date:** 2026-11-26 to 2026-12-01 (in progress)
- **Pages, templates, or journeys reviewed:** 25 official facts for riders, the public, and local governments ([fact sheet](../../../evidence/geo/2026-11-26/fact-sheet.csv)); 29 approved prompts, 4 of them in Spanish or Polish ([prompt set](../../../evidence/geo/2026-11-26/prompt-set.csv)).
- **Methods and tools:** fact sheet built from evidence already checked in the SEO and AEO reviews; prompt set drafted from the AEO question inventory; platform availability check in the built-in browser ([Step 1 evidence](../../../evidence/geo/2026-11-26/README.md)); AI crawler access test with curl and 12 published crawler user agents, and a machine-readable inventory of `robots.txt`, sitemaps, feeds, JSON-LD, and linked PDFs ([Step 2 part A evidence](../../../evidence/geo/2026-11-30/step2a/README.md)); review of how 27 third-party sources, Wikipedia, and Wikidata describe NITA and the program ([Step 2 part B evidence](../../../evidence/geo/2026-11-30/step2b/README.md)); answers from ChatGPT (all prompts) and Perplexity (3 prompts) on 2026-11-30 and from Gemini and Google AI Mode (all prompts) on 2026-12-01, captured signed out in the built-in browser ([first pass](../../../evidence/geo/2026-11-30/step2c/README.md), [second pass](../../../evidence/geo/2026-12-01/step2c/README.md)), and a second run of 11 prompts on ChatGPT, Gemini, and Google AI Mode on 2026-12-01 ([third pass](../../../evidence/geo/2026-12-01/step2c-repeat/README.md)), scored against the fact sheet ([fourth pass](../../../evidence/geo/2026-12-01/step2c-scoring/README.md)). SEO and AEO evidence is reused as listed in the [work plan](geo-audit-plan.md#what-seo-already-collected-and-how-geo-reuses-it). The review is AI-assisted: Claude collects and analyzes the evidence, and the team reviews each part.
- **Control checklist:** [GEO review matrix](geo-review-matrix.md#review-controls-and-current-status)

## Summary

**Draft.** Steps 1 and 2 of the [GEO work plan](geo-audit-plan.md) are complete, and Step 3 is in progress. The fact sheet lists 25 official facts about NITA, four of which carry a conflict already recorded in SEO or AEO: the ADA Paratransit call hours, the collar-county sales tax rate, the board meeting details, and the FOIA contact details. The team approved the prompt set and the platform plan on 2026-11-30. In the answer sample, `nita.illinois.gov` is cited in 27 of 29 ChatGPT answers about NITA, 23 Google AI Mode answers, and 19 Gemini answers; ChatGPT also cites former `rtachicago.org` URLs, and Gemini cites RTA-era municipal pages and confuses NITA with the National Institute for Trial Advocacy. A second run of 8 NITA prompts kept the same official-citation result in most cases. In that run, AI Mode answered the 2027 budget prompt about the federal NTIA. In both Gemini runs, most `nita.illinois.gov` citations are labeled “Regional Transportation Authority”. Scored against the fact sheet, 105 of 115 NITA answers are correct; 26 present the RTA as the current agency, mostly for the Reduced Fare, Ride Free, and ADA Paratransit programs, and 32 send riders to RTA-named portals or offices. Step 2 part A found no `robots.txt` rule or server response that treats AI crawlers differently on the website itself; the fare portal and the data hub refuse most non-browser requests, and the evidence on feeds and PDFs is recorded for Step 3. Step 2 part B found Wikipedia and the partner rider pages current, while the RTA Wikidata item and three municipal and ward pages still present the RTA as current ([matrix](geo-review-matrix.md)). Step 3 part A recorded three findings on access for AI systems: the fare portal is closed to crawlers and never linked by its own address (`GEO-NITA-001`), the data hub refuses most crawler user agents (`GEO-NITA-002`), and two linked PDFs are scans with no text (`GEO-NITA-003`).

## Findings

### The fare portal is closed to crawlers and the website never gives its current address

- **Finding ID:** GEO-NITA-001
- **Page or component:** the NITA Fare Programs portal (`fares.nita.illinois.gov`) and the rider pages that link to it: [Discounted Fare and Ride Free Programs](https://nita.illinois.gov/riders/free-and-reduced-fare-programs), [Access Program](https://nita.illinois.gov/riders/access), and [Accessible transit](https://nita.illinois.gov/riders/accessible-transit).
- **Priority:** Medium
- **Evidence:** Checked with curl on 2026-11-30 and again on 2026-12-01 ([Step 3 part A evidence](../../../evidence/geo/2026-12-01/step3a/README.md)).
  - **The portal refuses every request without a browser.** Cloudflare returns `403` “Your request was blocked.” to `GPTBot`, `PerplexityBot`, `ClaudeBot`, and `CCBot`, and a `403` challenge page to the other 8 crawler user agents and to a plain request. Its `robots.txt` also returns `403` ([`recheck-results.csv`](../../../evidence/geo/2026-12-01/step3a/recheck-results.csv)).
  - **The website links the portal only through other addresses** ([`portal-links-check.txt`](../../../evidence/geo/2026-12-01/step3a/portal-links-check.txt)):
    - Discounted Fare and Ride Free Programs links it 8 times as `http://getaccess.org/`, 6 of them with the text “NITA Fare Programs Portal”. The host `fares.nita.illinois.gov` does not appear anywhere in the page.
    - The Access page links it 3 times as “GetAccess.org”.
    - Accessible transit shows the text “https://fares.RTAChicago.org”, behind an Outlook Safe Links URL.
    - All three addresses redirect to `fares.nita.illinois.gov`.
  - **The portal is the only page found to state the transition date.** It reads “The Northern Illinois Transit Authority, NITA, replaced the RTA as of September 1, 2026.” (`AEO-NITA-005`).
  - **Platform answers use the former name and address** ([`portal-names.csv`](../../../evidence/geo/2026-12-01/step3a/portal-names.csv)). Of 157 scored answers, 25 name the online portal:
    - 16 use only a former RTA name or address, such as `fares.rtachicago.org`, “RTA Fare Programs Portal”, or “portal oficial de la RTA”;
    - 8 use only the NITA name;
    - 1 uses both.
  - **Citations:** ChatGPT cites `fares.rtachicago.org` as a source in 6 answers. Gemini and Google AI Mode never cite the portal.
- **Impact:** Riders who ask AI systems how to apply for or renew a Reduced Fare, Ride Free, or Access permit are often sent to the former RTA portal name or address.
  - **The address still works:** the old address redirects, so riders reach the portal.
  - **The RTA looks current:** the RTA name in the answers suggests the RTA still runs the programs. This is the most common accuracy problem in the answer sample (29 answers present the RTA as current, [scores](../../../evidence/geo/2026-12-01/step2c-scoring/README.md)).
  - **Machine readers cannot correct the address:** because the portal cannot be read without a browser and the website never states its address, a crawler has no page that gives it. This pattern is consistent with the answers. It does not prove their cause.
- **Recommendation:**
  - **Link the portal by its own address:** link it as `https://fares.nita.illinois.gov/` on the three rider pages. Use the same link text everywhere, such as “NITA Fare Programs Portal”.
  - **Name it in the text:** state its address in one sentence, such as “Apply online at fares.nita.illinois.gov (formerly fares.rtachicago.org)”.
  - **Replace the Safe Links URL** on Accessible transit; the full list of such links is in `SEO-NITA-026`.
  - **Optional, with the security team:** keep bot protection on the account pages, but consider letting search engines and user-requested AI fetchers read the portal's public welcome page and `robots.txt`. This needs confirmation from NITA's portal and security owners.
  - Related: `AEO-NITA-008` covers the varying portal names, and `AEO-NITA-005` the transition date.
- **Implementation complexity:** Low for the link and text changes. A change to the portal's bot rules would be Medium and depends on the portal's owners.

### Most crawler user agents are refused by the NITA Data Hub, which hosts reports linked from the website

- **Finding ID:** GEO-NITA-002
- **Page or component:** NITA Data Hub (`datahub.nita.illinois.gov`, formerly RTAMS) and [How the system is working](https://nita.illinois.gov/region/how-system-working).
- **Priority:** Medium
- **Evidence:** Checked with curl on 2026-11-30 and again on 2026-12-01 ([Step 2 part A](../../../evidence/geo/2026-11-30/step2a/README.md#nita-data-hub-datahubnitaillinoisgov), [Step 3 part A recheck](../../../evidence/geo/2026-12-01/step3a/recheck-results.csv)).
  - **Refused:** CloudFront returns `403` (“Request blocked.”, “The request could not be satisfied”) to 11 of 13 user agents. This covers the home page, `robots.txt`, and a report PDF, for the user agents of `Googlebot`, `bingbot`, `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Claude-User`, `CCBot`, `Applebot`, and a plain request.
  - **Allowed:** only `Perplexity-User` and `Claude-SearchBot` receive `200`. A browser loads the pages.
  - **`robots.txt`:** the data hub's file, read in a browser, disallows `/search/`. That path holds the “Digital Document Library” and “Search and Download Data” listings in its main menu.
  - **Reports linked from NITA:** How the system is working links 5 of its 12 reports to the data hub or to `rtams.org`, which redirects there. They are the 2024 regional and modal peer reviews, the 2019–2024 regional and modal trends reports, and the customer satisfaction report.
  - **Citations:** in the answer sample, only Perplexity cited the data hub (its home page, once). The prompt set had no question about system performance.
- **Impact:** Regional performance reports and transit data that NITA publishes may be unavailable to search engines and AI systems.
  - **What a refusal means:** if the real crawlers are refused, platforms cannot cite these reports. Answers about how the system performs would then rely on news and third-party summaries.
  - **Who is affected:** riders, journalists, and local officials who ask about performance or data.
  - **Users with a browser** can still open the reports.
- **Recommendation:**
  - **Review the CloudFront rule** with the data hub's hosting team. Confirm whether verified search engine crawlers and user-requested AI fetchers are meant to be refused.
  - **If the reports are meant to be public,** allow those crawlers and let `robots.txt` be fetched.
  - **Also consider:**
    - publishing the key reports, or a summary page with the main figures, on `nita.illinois.gov`;
    - linking the reports by their `datahub.nita.illinois.gov` address instead of `rtams.org`.
- **Implementation complexity:** Medium. It needs the data hub's hosting or security team, and confirmation of which crawlers are intended to be refused.

### The board by-laws and the Title VI complaint form are scanned images with no text

- **Finding ID:** GEO-NITA-003
- **Page or component:** `16-RTA Board By-Laws.pdf`, linked as “by-laws” from [About NITA](https://nita.illinois.gov/about-nita), and `Title VI Complaint Form.pdf`, linked as “NITA Title VI Complaint Form” from [Contact](https://nita.illinois.gov/contact).
- **Priority:** Low
- **Evidence:** Text extraction with poppler `pdftotext` on 2026-11-30 ([Step 2 part A](../../../evidence/geo/2026-11-30/step2a/README.md#pdf-documents-linked-from-the-test-pages)) and 2026-12-01 ([`scanned-pdfs-check.txt`](../../../evidence/geo/2026-12-01/step3a/scanned-pdfs-check.txt)).
  - **No text:** both files are page images made on office copiers (17 and 2 pages) with no text layer. They yield no extractable text.
  - **Old address:** each link redirects to an HTTP address under `/Drupal-Old/` (`SEO-NITA-004`).
  - **Other PDFs:** 89 of the 91 PDFs linked from the test pages have text. Eighteen board and committee slide decks have some pages that are images only.
- **Impact:** Search engines and AI systems cannot read how the NITA board is governed or how to file a Title VI complaint from these documents. Answers on these topics will rely on other pages or sources. The same files cannot be read by screen readers; the accessibility review did not include these two files in its PDF sample.
- **Recommendation:**
  - **Replace both files** with text-based, tagged PDFs, or publish their content as web pages.
  - **Check the by-laws document:** the file is named for the RTA. If NITA has adopted its own by-laws, publish them in its place; if not, say which document applies.
  - **Link the HTTPS address directly.**
- **Implementation complexity:** Low.

## Positive Observations

- **Website open to AI crawler user agents:** `nita.illinois.gov` serves the same content to all 12 AI and search crawler user agents tested as to a plain request, and its `robots.txt` has no AI crawler rules ([Step 2 part A](../../../evidence/geo/2026-11-30/step2a/README.md)).
- **Content in the raw HTML:** pages do not depend on JavaScript for their text. This includes the text inside tabbed sections, which crawlers that do not run scripts can read.
- **PDFs with text:** 89 of the 91 PDFs linked from the test pages have extractable text.

## Limitations

- Generative answers change with the platform, model, mode, date, location, and signed-in state. Tests run signed out through a US connection with a Chicago, Illinois IP address, in a new conversation for each prompt; the sample shows what the platforms answered on the test dates and does not measure visibility, share of answers, or traffic.
- Server logs and analytics are outside the agreed scope, so actual AI crawler visits and how often answers cite the website cannot be verified.
- Crawler access was tested with borrowed user agents from a single connection, not from the crawlers' own IP addresses: a block shows a rule that matches the request, but a success does not prove the real crawler is allowed.
