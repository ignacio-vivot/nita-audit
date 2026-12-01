# Generative Engine Optimization (GEO) — nita.illinois.gov

## Assessment Scope

- **Website:** [nita.illinois.gov](https://nita.illinois.gov/)
- **Review date:** 2026-11-26 to 2026-12-01 (in progress)
- **Pages, templates, or journeys reviewed:** 25 official facts for riders, the public, and local governments ([fact sheet](../../../evidence/geo/2026-11-26/fact-sheet.csv)); 29 approved prompts, 4 of them in Spanish or Polish ([prompt set](../../../evidence/geo/2026-11-26/prompt-set.csv)).
- **Methods and tools:** fact sheet built from evidence already checked in the SEO and AEO reviews; prompt set drafted from the AEO question inventory; platform availability check in the built-in browser ([Step 1 evidence](../../../evidence/geo/2026-11-26/README.md)); AI crawler access test with curl and 12 published crawler user agents, and a machine-readable inventory of `robots.txt`, sitemaps, feeds, JSON-LD, and linked PDFs ([Step 2 part A evidence](../../../evidence/geo/2026-11-30/step2a/README.md)); review of how 27 third-party sources, Wikipedia, and Wikidata describe NITA and the program ([Step 2 part B evidence](../../../evidence/geo/2026-11-30/step2b/README.md)); answers from ChatGPT (all prompts) and Perplexity (3 prompts) on 2026-11-30 and from Gemini and Google AI Mode (all prompts) on 2026-12-01, captured signed out in the built-in browser ([first pass](../../../evidence/geo/2026-11-30/step2c/README.md), [second pass](../../../evidence/geo/2026-12-01/step2c/README.md)), and a second run of 11 prompts on ChatGPT, Gemini, and Google AI Mode on 2026-12-01 ([third pass](../../../evidence/geo/2026-12-01/step2c-repeat/README.md)), scored against the fact sheet ([fourth pass](../../../evidence/geo/2026-12-01/step2c-scoring/README.md)); and all 40 prompts on Perplexity signed in to a free account on 2026-12-01, with a second run of the 11 marked prompts, scored separately ([fifth pass](../../../evidence/geo/2026-12-01/step2c-perplexity/README.md)). Assessment in Step 3 on 2026-12-01: crawler access rechecks, the fare portal and scanned PDFs ([part A](../../../evidence/geo/2026-12-01/step3a/README.md)); markup, feed, and PDF titles ([part B](../../../evidence/geo/2026-12-01/step3b/README.md)); 50 official documents and 18 cited posts ([part C](../../../evidence/geo/2026-12-01/step3c/README.md)); and causes traced for 63 answers, with 26 third-party pages rechecked ([part D](../../../evidence/geo/2026-12-01/step3d/README.md)). SEO and AEO evidence is reused as listed in the [work plan](geo-audit-plan.md#what-seo-already-collected-and-how-geo-reuses-it). The review is AI-assisted: Claude collects and analyzes the evidence, and the team reviews each part.
- **Control checklist:** [GEO review matrix](geo-review-matrix.md#review-controls-and-current-status)

## Summary

**Draft.** Steps 1 to 3 of the [GEO work plan](geo-audit-plan.md) are complete; Step 4 (closing controls and roadmap inputs) is in progress. The fact sheet lists 25 official facts about NITA, four of which carry a conflict already recorded in SEO or AEO: the ADA Paratransit call hours, the collar-county sales tax rate, the board meeting details, and the FOIA contact details. The team approved the prompt set and the platform plan on 2026-11-30. In the answer sample, `nita.illinois.gov` is cited in 27 of 29 ChatGPT answers about NITA, 23 Google AI Mode answers, and 19 Gemini answers; ChatGPT also cites former `rtachicago.org` URLs, and Gemini cites RTA-era municipal pages and confuses NITA with the National Institute for Trial Advocacy. A second run of 8 NITA prompts kept the same official-citation result in most cases. In that run, AI Mode answered the 2027 budget prompt about the federal NTIA. In both Gemini runs, most `nita.illinois.gov` citations are labeled “Regional Transportation Authority”. Scored against the fact sheet, 105 of 115 NITA answers are correct; 26 present the RTA as the current agency, mostly for the Reduced Fare, Ride Free, and ADA Paratransit programs, and 32 send riders to RTA-named portals or offices. Step 2 part A found no `robots.txt` rule or server response that treats AI crawlers differently on the website itself; the fare portal and the data hub refuse most non-browser requests, and the evidence on feeds and PDFs is recorded for Step 3. Step 2 part B found Wikipedia and the partner rider pages current, while the RTA Wikidata item and three municipal and ward pages still present the RTA as current ([matrix](geo-review-matrix.md)). Step 3 part A recorded three findings on access for AI systems: the fare portal is closed to crawlers and never linked by its own address (`GEO-NITA-001`), the data hub refuses most crawler user agents (`GEO-NITA-002`), and two linked PDFs are scans with no text (`GEO-NITA-003`). Step 3 part B found that page structure is not what limits accuracy, and recorded three machine-readable issues: the organization markup does not identify NITA or link its Wikidata and Wikipedia entries (`GEO-NITA-004`), PDF titles are missing or name the RTA (`GEO-NITA-005`), and the blog feed is titled “RTA” and undiscoverable (`GEO-NITA-006`). Step 3 part C traced most answers that present the RTA as current to NITA's own RTA-only documents: 20 of those 29 answers cite one. It recorded two findings. The Travel Assistance Digital Library offers 30 RTA-only PDFs, duplicates of the program forms, and an Access pilot that ended in 2025, under a note that calls them “still accurate” (`GEO-NITA-007`, Medium). RTA-era posts carry no note on the page that the RTA wrote them, and their markup names NITA as author (`GEO-NITA-008`, Low). Step 3 part D traced the cause of each of the 63 answers that are not correct, name the RTA, or mention another NITA. After NITA's own documents, the next cause of RTA-as-current answers is City, ward, and other third-party pages that still describe the RTA programs, led by a 2018 CHI 311 article (`GEO-NITA-009`, Medium). The remaining NITA errors trace to conflicts between NITA pages already recorded in SEO and AEO, a news report of a planned CTA fare increase, and name ambiguity. Step 3 is complete. Perplexity, run signed in on 2026-12-01 and scored separately, shows the same patterns: 32 of its 40 first-run answers are correct, and half of its answers that present the RTA as current cite NITA's RTA-only documents. Of the nine recommendations, six are technical and editorial and two are technical. One (`GEO-NITA-009`) depends on the owners of City, ward, and other third-party pages and on Wikidata editors. What to confirm before acting is listed in “Recommendation types and confirmations” below.

### Findings at a glance

| ID | Finding | Priority | Complexity |
| --- | --- | --- | --- |
| [`GEO-NITA-001`](#the-fare-portal-is-closed-to-crawlers-and-the-website-never-gives-its-current-address) | The fare portal is closed to crawlers and the website never gives its current address | Medium | Low |
| [`GEO-NITA-002`](#most-crawler-user-agents-are-refused-by-the-nita-data-hub-which-hosts-reports-linked-from-the-website) | Most crawler user agents are refused by the NITA Data Hub, which hosts reports linked from the website | Medium | Medium |
| [`GEO-NITA-007`](#the-travel-assistance-digital-library-offers-rta-only-rider-documents-including-an-expired-access-pilot-that-platforms-cite-for-current-guidance) | The Travel Assistance Digital Library offers RTA-only rider documents, including an expired Access pilot, that platforms cite for current guidance | Medium | Medium |
| [`GEO-NITA-009`](#city-ward-and-other-third-party-pages-that-answers-cite-still-present-the-rta-rider-programs-as-current) | City, ward, and other third-party pages that answers cite still present the RTA rider programs as current | Medium | Medium |
| [`GEO-NITA-004`](#nitas-organization-markup-does-not-say-what-nita-is-or-link-to-its-wikidata-and-wikipedia-entries) | NITA's organization markup does not say what NITA is or link to its Wikidata and Wikipedia entries | Low | Low |
| [`GEO-NITA-005`](#pdf-titles-stored-in-the-files-are-missing-or-name-the-rta-including-nita-board-decks-titled-as-a-2022-rta-meeting) | PDF titles stored in the files are missing or name the RTA, including NITA board decks titled as a 2022 RTA meeting | Low | Low |
| [`GEO-NITA-008`](#rta-era-posts-and-press-releases-do-not-say-on-the-page-that-the-rta-wrote-them-and-their-markup-credits-nita) | RTA-era posts and press releases do not say on the page that the RTA wrote them, and their markup credits NITA | Low | Low |
| [`GEO-NITA-003`](#the-board-by-laws-and-the-title-vi-complaint-form-are-scanned-images-with-no-text) | The board by-laws and the Title VI complaint form are scanned images with no text | Low | Low |
| [`GEO-NITA-006`](#the-blog-feed-is-titled-rta-and-no-page-links-to-it) | The blog feed is titled “RTA” and no page links to it | Low | Low |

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
  - **Publish the key figures on the main website:** consider publishing the key reports, or a summary page with the main figures, on `nita.illinois.gov`.
  - **Update the report links:** link the reports by their `datahub.nita.illinois.gov` address instead of `rtams.org`.
- **Implementation complexity:** Medium. It needs the data hub's hosting or security team, and confirmation of which crawlers are intended to be refused.

### The Travel Assistance Digital Library offers RTA-only rider documents, including an expired Access pilot, that platforms cite for current guidance

- **Finding ID:** GEO-NITA-007
- **Page or component:** [Travel Assistance Digital Library](https://nita.illinois.gov/riders/travel-assistance-digital-library) and its 30 linked PDFs. Also three earlier versions still served at their own URLs:
  - the [2025 fare programs flow chart](https://nita.illinois.gov/uploads/files/general/Riders/Digital-Library/RTA-Fare-Programs-Flow-Chart.pdf);
  - the [2019 Senior Permit application](https://nita.illinois.gov/uploads/files/general/Drupal-Old/2019-02/RTA%20Senior%20Permit%20Application%20012119%20V5.pdf);
  - the [May 2026 RTA system map](https://nita.illinois.gov/uploads/files/general/RTA-System-Map.pdf).
- **Priority:** Medium
- **Evidence:** The page and PDFs were checked with curl and poppler on 2026-12-01 ([Step 3 part C](../../../evidence/geo/2026-12-01/step3c/README.md); [`digital-library-check.txt`](../../../evidence/geo/2026-12-01/step3c/digital-library-check.txt), [`doc-check.csv`](../../../evidence/geo/2026-12-01/step3c/doc-check.csv)). They were linked to the scored answers in [`answer-sources.csv`](../../../evidence/geo/2026-12-01/step3c/answer-sources.csv).
  - **RTA-only documents:**
    - All 30 PDFs name the RTA and never name NITA.
    - 28 give an `rtachicago.org` address, and 6 give the RTA mailing address, PO Box 301150.
    - The page says “Please note that all documents below are still accurate and will be updated to reflect new NITA brand soon.” None of the documents carries that note. The page was last modified on 2026-09-02 (JSON-LD).
  - **Not all still accurate:**
    - The Access brochure, the Access application, and *Your Guide to Travel Independence* describe Access as a Metra-only pilot.
    - The brochure says: “This is a pilot program that runs through July 31, 2025. All permits expire on that date regardless of when you applied.”
    - The current [Access](https://nita.illinois.gov/riders/access) page offers reduced fares on CTA, Metra, and Pace to SNAP and IDHS FRESH households.
  - **Two copies of the same forms:**
    - The Reduced Fare and Ride Free applications and English brochures each exist at two URLs, with the same content. One copy is the Digital Library version; the other is linked from Discounted Fare and Ride Free Programs (`AEO-NITA-002`).
    - Platforms cite both copies.
  - **Earlier versions still served:**
    - The 2025-02-13 flow chart is linked from a 2025 blog post and cited in 4 ChatGPT answers.
    - The 2019 application, which describes an “RTA Senior Ride Free Permit”, is cited by Gemini for P-NITA-27.
    - The May 2026 RTA system map is cited by ChatGPT for P-NITA-17. The October 2026 NITA map is at another URL.
    - Neither the 2019 application nor the May 2026 map was found in the 2026-11-19 link discovery.
  - **What the answers do:**
    - 21 of the 157 scored answers cite a Digital Library document: ChatGPT 11, Gemini 6, and Google AI Mode 4.
    - All 21 are correct on the facts, but 14 present the RTA as the agency that runs the program.
    - Across the sample, 20 of the 29 answers that present the RTA as current cite an RTA-only official document. All 20 are answers about Reduced Fare, Ride Free, ADA Paratransit, or travel information.
    - The most cited documents are the Digital Library Reduced Fare brochure (10 answers) and ADA Paratransit brochure (8).
    - Google AI Mode labels the brochure “RTA Reduced Fare Brochure”, its stored title (`GEO-NITA-005`).
    - No answer repeated the expired Access pilot dates.
    - Perplexity, tested signed in and scored separately ([fifth pass](../../../evidence/geo/2026-12-01/step2c-perplexity/README.md)), cites Digital Library documents 17 times in 51 answers. Half of its 10 answers that present the RTA as current cite an RTA-only official document.
- **Impact:**
  - **Wrong agency in answers:** the note is on the web page, not in the PDFs. A platform that reads a PDF takes the agency name, web address, and mailing address from the PDF itself. Answers on the rider programs then send older adults and people with disabilities to “the RTA”, its website, and its portal, although the facts are otherwise right.
  - **Expired Access text:** the expired pilot could lead SNAP households to think that Access has ended or covers only Metra. The page calls these documents “still accurate”.
  - **Older versions stay in circulation:** duplicate and superseded files divide citations and keep earlier versions in use.

  This is a correlation in a sample, not proof of cause (see Limitations).
- **Recommendation:**
  - **Replace the expired Access documents first:** replace the three Access documents and the Access part of the flow chart. Until new versions exist, remove them and link the [Access](https://nita.illinois.gov/riders/access) page instead.
  - **One URL per document:**
    - Keep a single file for each Reduced Fare and Ride Free application and brochure, and redirect (301) the other URL to it.
    - Do the same for the earlier versions: the 2025 flow chart to the current flow chart, the 2019 application to Discounted Fare and Ride Free Programs, and `RTA-System-Map.pdf` to the current NITA map.
  - **Reissue with the NITA name:** follow the plan in `AEO-NITA-002`, starting with the most cited files: the Reduced Fare brochure, the ADA Paratransit brochure, and *Your Guide to Travel Independence*. Keep their URLs, or redirect them, so existing citations still resolve. Set the stored titles at the same time (`GEO-NITA-005`).
  - **Until then, rewrite the page note:** say that NITA replaced the RTA on 2026-09-01 and that RTA names in these documents now refer to NITA, and give the current portal and phone number. Do not describe expired documents as accurate.
- **Implementation complexity:** Medium overall, because the documents need redesign in two languages. Removing the expired Access documents and redirecting duplicate and earlier files is Low.

### City, ward, and other third-party pages that answers cite still present the RTA rider programs as current

- **Finding ID:** GEO-NITA-009
- **Page or component:** Third-party pages cited in the answer sample:
  - the City of Chicago's [CHI 311 article “Apply for Reduced Fare Program (RTA)”](https://311.chicago.gov/s/article/Apply-for-Reduced-Fare-Program-RTA?language=en_US) and its [MOPD “CTA/RTA Customer Service Center” page](https://www.chicago.gov/city/en/depts/mopd/supp_info/CTA_RTA_Customer_Service_Center_Information.html);
  - the [44th Ward](https://www.44thward.org/resources/seniors/senior-reduced-fare-regional-transportation-authority-rta/), [Kane County Clerk](https://clerk2.kanecountyil.gov/VitalRecords/Pages/RTA-Pass.aspx), [SWCCCASE](https://www.swcccase.org/programs/step-division-of-rehabilitation-services-drs/applying-for-ada-paratransit-service), and [City of St. Charles](https://www.stcharlesil.gov/Resources/Getting-Around/RTA-Ride-Free-and-Reduced-Fare-Programs) pages;
  - a [“How to Apply for an RTA Reduced Fare Permit” PDF](https://dodecahedron-chartreuse-7jej.squarespace.com/s/How-to-Apply-for-Reduced-Fare-Permits-1.pdf) whose owner could not be identified;
  - the [Wikidata item for the RTA](https://www.wikidata.org/wiki/Q3423544).
- **Priority:** Medium
- **Evidence:** The 63 answers that are not correct, name the RTA, or mention another NITA were traced to their sources ([`cause-review.tsv`](../../../evidence/geo/2026-12-01/step3d/cause-review.tsv)). The third-party pages were rechecked on 2026-12-01 ([Step 3 part D](../../../evidence/geo/2026-12-01/step3d/README.md#third-party-sources-rechecked); [`third-party-check.csv`](../../../evidence/geo/2026-12-01/step3d/third-party-check.csv), [`third-party-browser-check.txt`](../../../evidence/geo/2026-12-01/step3d/third-party-browser-check.txt)).
  - **In the answers:**
    - 11 answers cite a third-party page that presents the RTA programs or offices as current. 8 of them present the RTA as the current agency; all 8 are from Gemini or Google AI Mode.
    - The most cited are CHI 311 (4 answers), the 44th Ward (3), and the PDF guide (3).
    - Perplexity, signed in, cites CHI 311 in its first-run Spanish answer on the senior permit and repeats its RTA wording ([fifth pass](../../../evidence/geo/2026-12-01/step2c-perplexity/README.md)).
  - **CHI 311:** the article is dated 2018-12-12 and names only the RTA. It links the RTA website and describes an earlier process, with a separate “Senior Application” and permits in “3-4 weeks”. It does not mention the online portal. Its phone number, 312-913-3110, is still correct.
  - **Other pages:** the 44th Ward, MOPD, Kane County, SWCCCASE, and St. Charles pages name the RTA from 4 to 14 times and never name NITA. The PDF guide sends readers to `rtachicago.org` and `fares.rtachicago.org`.
  - **Wikidata:** the RTA item still describes the RTA in the present tense as “transit operator and planner in Northeastern Illinois”. It has no end date and still lists `rtachicago.org` as its official website, although it now says it was “replaced by” NITA.
  - **Partner pages are current:** CTA's reduced fare page and Pace's ADA, paratransit, and reduced fare pages name NITA.
- **Impact:**
  - **The RTA stays current in answers:** platforms treat City and ward pages as trusted local sources. While these pages describe the permit programs as RTA programs, answers will keep presenting the RTA as current, even after NITA's own documents are fixed (`GEO-NITA-007`).
  - **Outdated process:** the CHI 311 article also describes an older application process.
  - **Who is affected:** older adults and people with disabilities, who are likely to use City and ward resources.
- **Recommendation:** NITA cannot edit these pages, so the changes depend on their owners.
  - **Contact the owners:**
    - Ask the City of Chicago (MOPD, which owns the CHI 311 article and the MOPD page), the 44th Ward, Kane County, SWCCCASE, and St. Charles to update their pages.
    - Give them a short, ready-to-use text: the NITA program names, the NITA Fare Programs portal, `nita.illinois.gov` links, and a line that NITA replaced the RTA on 2026-09-01.
    - Start with CHI 311, the most cited page.
  - **Update the RTA Wikidata item:** follow Wikidata's conflict-of-interest guidance. Update the RTA item, or ask an independent editor to do so: an end date of 2026-09-01, a past-tense description, and its former website marked as no longer current.
  - **Repeat the check:** once the NITA documents in `GEO-NITA-007` are fixed, check again which third-party pages answers cite.
- **Implementation complexity:** Medium. Each change is small, but there are several page owners and each change depends on them.

### NITA's organization markup does not say what NITA is or link to its Wikidata and Wikipedia entries

- **Finding ID:** GEO-NITA-004
- **Page or component:** JSON-LD on every page (`WebSite` node and the `#identity` and `#creator` `GovernmentOrganization` nodes, set in the CMS SEO plugin).
- **Priority:** Low
- **Evidence:** Homepage JSON-LD read with curl on 2026-12-01 ([`machine-readable-check.txt`](../../../evidence/geo/2026-12-01/step3b/machine-readable-check.txt), [Step 3 part B evidence](../../../evidence/geo/2026-12-01/step3b/README.md#organization-markup-and-name-ambiguity)).
  - **Name:** the markup names NITA correctly (“Northern Illinois Transit Authority”, `alternateName: "NITA"`).
  - **Description:** all three nodes share the same `description`, “Committed to achieving a vision of safe, reliable, accessible public transportation that connects people to opportunity, advances equity, and combats climate change for the six counties of Northeastern Illinois.” It does not say that NITA is the regional transit authority, which services it oversees, or that it replaced the RTA on 2026-09-01.
  - **Missing properties:** there is no `sameAs`, `areaServed`, or `foundingDate`.
  - **Wikidata and Wikipedia:** NITA's Wikidata item ([Q139741961](https://www.wikidata.org/wiki/Q139741961), which records that NITA “replaces” the RTA) and its [English Wikipedia article](https://en.wikipedia.org/wiki/Northern_Illinois_Transit_Authority) exist but are not linked ([Step 2 part B](../../../evidence/geo/2026-11-30/step2b/README.md)).
  - **Answer sample:** 10 of 157 scored answers describe or mention another organization called NITA ([scores](../../../evidence/geo/2026-12-01/step2c-scoring/README.md)).
    - 9 Gemini and AI Mode answers mention the National Institute for Trial Advocacy. Gemini opens both of its answers to “What is NITA in Chicago?” with two meanings.
    - One AI Mode answer to the 2027 budget prompt is about the federal NTIA.
- **Impact:** “NITA” is a new name shared with other organizations, and its description in markup is a mission statement, not an identification.
  - **Ambiguity:** platforms that combine sources can confuse the agency with other organizations, or treat the RTA as a separate, current agency.
  - **Who is affected:** riders and the public who ask about NITA by its acronym may receive answers that mix in another organization.
  - Better markup does not guarantee that platforms will change their answers.
- **Recommendation:**
  - **Rewrite the description:** give the organization nodes a plain identifying `description`, for example: “The Northern Illinois Transit Authority (NITA) is the regional transit agency for Cook, DuPage, Kane, Lake, McHenry, and Will counties. It oversees CTA, Metra, and Pace, and replaced the Regional Transportation Authority (RTA) on September 1, 2026.” Keep the mission statement for the page text.
  - **Add links and properties:**
    - add the Wikidata and Wikipedia URLs to `sameAs`, together with the six social profiles that `SEO-NITA-016` lists;
    - add `areaServed` (the six counties) and `foundingDate` (2026-09-01).
  - **Check the Wikidata items** at the same time; the RTA item is covered in `GEO-NITA-009`.
- **Implementation complexity:** Low (SEO plugin configuration).
- **Related standard:** [schema.org/GovernmentOrganization](https://schema.org/GovernmentOrganization) and [Google Search Central: Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization).

### PDF titles stored in the files are missing or name the RTA, including NITA board decks titled as a 2022 RTA meeting

- **Finding ID:** GEO-NITA-005
- **Page or component:** PDFs linked from the test pages, in particular the board and committee slide decks on [Meeting Materials](https://nita.illinois.gov/about-nita/boards-and-committees/meeting-materials) and the rider brochures under `/uploads/files/general/Riders/`.
- **Priority:** Low
- **Evidence:** Stored metadata read with poppler `pdfinfo` on 2026-11-30 for the 91 PDFs linked from the 27 test pages ([Step 2 part A](../../../evidence/geo/2026-11-30/step2a/README.md#pdf-documents-linked-from-the-test-pages)), and rechecked for four files on 2026-12-01 ([`machine-readable-check.txt`](../../../evidence/geo/2026-12-01/step3b/machine-readable-check.txt)).
  - **Missing:** 63 of the 91 PDFs have no stored title.
  - **RTA names:** 20 have a stored title or author that names the RTA.
  - **Wrong meeting:** 10 slide decks linked as “Slides” are titled “Meeting of the RTA Board of Directors April 21, 2022”. Seven of them are NITA board or committee decks from 2026-09-10 to 2026-11-12, including the 2026-11-12 board deck. Six more decks carry another meeting's date.
  - **Platforms show these titles:** Google AI Mode cites a rider brochure for P-NITA-09 and P-NITA-29 as “RTA Reduced Fare Brochure”, which is the title stored in the file (author “Regional Transportation Authority (RTA)”).
- **Impact:** Search engines and AI systems often show a PDF's stored title as its name in results and citations.
  - **Wrong labels:** missing titles leave them to guess a label, and RTA titles label current NITA documents as RTA documents.
  - **Who is affected:** users who follow these citations, and anyone looking for a specific board meeting.
  - **Board decks:** the wrong titles make the 2026 board materials harder to identify and can attach the wrong agency and date to them.
- **Recommendation:**
  - **Set titles at export:** set a descriptive title in the document properties before exporting each PDF, such as “NITA Board of Directors meeting, November 12, 2026 — slides”, and set the author to NITA.
  - **Make it routine:** add this to the board-materials publishing checklist, starting with the 2026 decks.
  - **Fix rider PDFs:** correct the title and author of current rider PDFs when they are next revised (the branding inside them is `AEO-NITA-002`).
- **Implementation complexity:** Low for new files. Correcting existing files is Medium because it involves many documents.
- **Related standard:** [WCAG 2.1 success criterion 2.4.2 Page Titled](https://www.w3.org/WAI/WCAG21/Understanding/page-titled.html), technique [PDF18: Specifying the document title](https://www.w3.org/WAI/WCAG21/Techniques/pdf/PDF18)

### RTA-era posts and press releases do not say on the page that the RTA wrote them, and their markup credits NITA

- **Finding ID:** GEO-NITA-008
- **Page or component:** Blog post and press release templates. Examples:
  - [RTA launches Fare Programs Online 2.0](https://nita.illinois.gov/blog/2025/12/16/rta-launches-fare-programs-online-2-0-streamlining-rider-applications-for-reduced-fare-ride-free-access-pilot-programs) (2025-12-16);
  - [Regional Transportation Authority launches online portal for Reduced Fare and Ride Free permits](https://nita.illinois.gov/about-rta/press-releases/regional-transportation-authority-launches-online-portal-for-reduced-fare-and-ride-free-permits) (2022-01-18);
  - [Legislation expands Transit Benefit Program to workplaces across the Chicago region](https://nita.illinois.gov/blog/2023/07/25/legislation-expands-transit-benefit-program-to-workplaces-across-the-chicago-region) (2023-07-25).
- **Priority:** Low
- **Evidence:** The 18 posts and press releases cited in the answer sample were checked on 2026-12-01 ([`post-context.csv`](../../../evidence/geo/2026-12-01/step3c/post-context.csv); [Step 3 part C](../../../evidence/geo/2026-12-01/step3c/README.md#rta-era-posts-and-press-releases)).
  - **Dates are shown:**
    - Every page shows its publication date.
    - 13 of the 18 were published before 2026-09-01, and 7 of those never name NITA.
  - **The note is only on the index:**
    - The [Blog](https://nita.illinois.gov/blog) index says “Blog posts published prior to September 1, 2026 were written by the RTA and are maintained here for historical purposes.” None of the 18 pages carries that note.
    - The press releases index has no equivalent.
    - The 2013 press release on the transit benefit card still ends with a press contact for the RTA.
  - **Markup credits NITA:** the JSON-LD `author` of all 18 pages, RTA-era ones included, is NITA's organization node.
  - **Former RTA links:** four bodies link `fares.rtachicago.org`. One of them tells riders: “Visit Fares.RTAChicago.org to see the Fare Programs Online 2.0 improvements.”
  - **In the answers:**
    - 15 answers cite one of the 7 RTA-only posts.
    - 5 of them present the RTA as current, and all 5 also cite an RTA-only document (`GEO-NITA-007`).
    - RTA-era posts on the transit benefit program from 2019, 2023, and 2024 are cited for My Transit Benefit prompts; the 2023 post on the employer law is cited in 5 answers.
    - In Perplexity's signed-in answers ([fifth pass](../../../evidence/geo/2026-12-01/step2c-perplexity/README.md)), 4 program answers that cite these posts describe the “six-county RTA region”, point to “the RTA's interactive map”, or say “a RTA representative will follow up”.
- **Impact:**
  - **What a reader sees:** someone who reaches a post directly, from search or a citation, sees a date but no statement that another agency wrote it.
  - **What machines read:** the markup tells machines that NITA wrote it.
  - **Program posts:** posts that present RTA portals and program names as current can be read as current NITA guidance.
  - **Scale:** the effect in the sample is smaller than that of the documents in `GEO-NITA-007`.
- **Recommendation:**
  - **Add the note in the template:** show a note automatically on every post and press release dated before 2026-09-01, for example: “Published by the Regional Transportation Authority (RTA). NITA replaced the RTA on September 1, 2026.” This keeps the archive as a record without rewriting it.
  - **Fix the markup:** for those pages, name the RTA as author, or leave the author out, and keep `datePublished`. Article markup is covered in `SEO-NITA-016`.
  - **Link current information from the most cited posts:** on the most cited rider and program posts, add a short dated line that links the current page: Discounted Fare and Ride Free Programs, Access, or My Transit Benefit. `AEO-MTB-003` recommends the same for the 2013 press release.
- **Implementation complexity:** Low (a template change, and a line on a few posts).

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
- **Related standard:** [WCAG 2.1 success criterion 1.4.5 Images of Text](https://www.w3.org/WAI/WCAG21/Understanding/images-of-text.html)

### The blog feed is titled “RTA” and no page links to it

- **Finding ID:** GEO-NITA-006
- **Page or component:** [Blog RSS feed](https://nita.illinois.gov/blog/rss); the homepage, [Blog](https://nita.illinois.gov/blog), and [News](https://nita.illinois.gov/news).
- **Priority:** Low
- **Evidence:** Read with curl on 2026-11-30 ([`nita-blog-rss.xml`](../../../evidence/geo/2026-11-30/step2a/nita-blog-rss.xml)) and 2026-12-01 ([`machine-readable-check.txt`](../../../evidence/geo/2026-12-01/step3b/machine-readable-check.txt)).
  - **Title:** the feed's channel title is “RTA”.
  - **Content:** it lists the 24 most recent blog posts with shortened excerpts. It does not include press releases.
  - **Not discoverable:** no page tested links to the feed or declares it with an `<link rel="alternate" type="application/rss+xml">` tag. That covers the 27 test pages on 2026-11-30 and the homepage, Blog, and News on 2026-12-01.
- **Impact:** Feed readers, aggregators, and systems that follow feeds label NITA's news as “RTA”. Because no page declares the feed, few of them will find it. The effect is limited, but it adds another place where the former name appears as current.
- **Recommendation:**
  - **Fix the channel:** rename the channel title to “Northern Illinois Transit Authority (NITA) — Blog”, and give it a description that says what the feed contains.
  - **Make it discoverable:** declare it with an autodiscovery tag on the Blog and News pages.
  - **Decide on press releases:** consider a feed for press releases as well. If the team does not want a feed, remove it instead.
- **Implementation complexity:** Low (CMS template settings).
- **Related standard:** [RSS Advisory Board: RSS Autodiscovery](https://www.rssboard.org/rss-autodiscovery)

## Recommendation types and confirmations

Each recommendation is classified as **technical** (CMS, template, server, or document-property changes), **editorial** (content and wording changes made by editors), both, or **third-party outreach** (changes that only the owner of another website or record can make). The “Owner” column names who makes the change. The last column lists what NITA or another owner should confirm before acting. Wording that states a rule, fee, date, address, or contact detail needs the program owner's approval before it is published. Recommendations that remove or replace a document keep its URL working or redirect it (301). Changes to third-party pages and records depend on their owners and cannot be scheduled by NITA alone (Step 4 part C, 2026-12-01).

| Finding | Priority | Type | Owner | Confirm before acting |
| --- | --- | --- | --- | --- |
| `GEO-NITA-001` | Medium | Technical and editorial | NITA CMS team; portal and security owners for the optional rule change | Fare programs team: that `fares.nita.illinois.gov` is the address to publish, and one link text for every page. Portal and security owners: whether the public welcome page and `robots.txt` may be opened to search engines and user-requested AI fetchers (optional). The Safe Links URL needs no confirmation (`SEO-NITA-026`). |
| `GEO-NITA-002` | Medium | Technical and editorial | Data hub hosting or security team, which may be an outside vendor; NITA communications for a summary page | Data hub owners: whether the reports are meant to be public, and which crawlers the CloudFront rule is meant to refuse. NITA communications: whether to publish a summary of the key figures on `nita.illinois.gov`. |
| `GEO-NITA-007` | Medium | Technical and editorial | NITA communications and CMS team | Fare programs team: the current Access text for the replacement documents, which file stays as the single version of each form, and the current mailing address (`AEO-NITA-002`). NITA communications: the page note and the reissued documents in English and Spanish. CMS team: the redirects for the duplicate and earlier files. |
| `GEO-NITA-009` | Medium | Third-party outreach | City of Chicago (MOPD, which owns the CHI 311 article), 44th Ward, Kane County, SWCCCASE, City of St. Charles; Wikidata editors | NITA communications: the ready-to-use text, and who contacts each owner. NITA: how to handle Wikidata's conflict-of-interest guidance (disclose the affiliation or ask an independent editor). Each change depends on the page owner. |
| `GEO-NITA-004` | Low | Technical | NITA CMS team (SEO plugin) | NITA communications: the wording of the organization description. NITA: the Wikidata and Wikipedia URLs to list, and 2026-09-01 as the date to state in `foundingDate`. |
| `GEO-NITA-005` | Low | Technical and editorial | Board office and document authors | Board office: a title format for meeting materials, and adding it to the publishing checklist. Fare programs team: the titles of rider PDFs when they are next revised. |
| `GEO-NITA-008` | Low | Technical and editorial | NITA CMS team and communications | NITA communications: the wording of the archive note, and which posts get a line linking current information. CMS team: the template and markup change for posts dated before 2026-09-01. |
| `GEO-NITA-003` | Low | Technical and editorial | Board office; Title VI program staff; CMS team | Board office or general counsel: whether NITA has adopted its own by-laws, and which document applies until then. Title VI program staff: the current complaint form. |
| `GEO-NITA-006` | Low | Technical | NITA CMS team | NITA communications: whether to keep the feed, its title and description, and whether to add a feed for press releases. |

## Positive Observations

- **Website open to AI crawler user agents:** `nita.illinois.gov` serves the same content to all 12 AI and search crawler user agents tested as to a plain request, and its `robots.txt` has no AI crawler rules ([Step 2 part A](../../../evidence/geo/2026-11-30/step2a/README.md)).
- **Content in the raw HTML:** pages do not depend on JavaScript for their text. This includes the text inside tabbed sections, which crawlers that do not run scripts can read.
- **PDFs with text:** 89 of the 91 PDFs linked from the test pages have extractable text.
- **Dated archive:** every blog post and press release shows its publication date, and the Blog index states that posts published before 2026-09-01 were written by the RTA ([Step 3 part C](../../../evidence/geo/2026-12-01/step3c/README.md#rta-era-posts-and-press-releases)).
- **Correct facts from RTA documents:** the 21 answers that cite a Digital Library document are all correct on the facts; the issue is the agency name and addresses, not the program rules.

## Limitations

- Generative answers change with the platform, model, mode, date, location, and signed-in state. Tests on ChatGPT, Gemini, and Google AI Mode ran signed out through a US connection with a Chicago, Illinois IP address, in a new conversation for each prompt; the sample shows what the platforms answered on the test dates and does not measure visibility, share of answers, or traffic.
- Perplexity was tested signed in to a free account on 2026-12-01, and the other platforms signed out. Its 51 answers are scored separately and are not added to the 157 signed-out answers.
- Server logs and analytics are outside the agreed scope, so actual AI crawler visits and how often answers cite the website cannot be verified.
- Crawler access was tested with borrowed user agents from a single connection, not from the crawlers' own IP addresses: a block shows a rule that matches the request, but a success does not prove the real crawler is allowed.
- Links between answers and sources are correlations in a sample. An answer that cites an RTA-only document and names the RTA as current is consistent with the document being the source of that wording, but does not prove it; 9 of the 29 answers that present the RTA as current cite no such source, and two prompts use the RTA name themselves.
