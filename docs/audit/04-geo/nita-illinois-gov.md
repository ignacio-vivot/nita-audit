# Generative Engine Optimization (GEO) — nita.illinois.gov

## Assessment scope

- **Website:** [nita.illinois.gov](https://nita.illinois.gov/)
- **Review date:** 2026-11-26 to 2026-12-01
- **Pages, templates, or journeys reviewed:** 25 official facts for riders, the public, and local governments ([fact sheet](../../../evidence/geo/2026-11-26/fact-sheet.csv)); 29 approved prompts, 4 of them in Spanish or Polish ([prompt set](../../../evidence/geo/2026-11-26/prompt-set.csv)).
- **Methods and tools:** fact sheet built from evidence already checked in the SEO and AEO reviews; prompt set drafted from the AEO question inventory; platform availability check in a browser ([Step 1 evidence](../../../evidence/geo/2026-11-26/README.md)); AI crawler access test with curl and 12 published crawler user agents, and a machine-readable inventory of `robots.txt`, sitemaps, feeds, JSON-LD, and linked PDFs ([Step 2 part A evidence](../../../evidence/geo/2026-11-30/step2a/README.md)); review of how 27 third-party sources, Wikipedia, and Wikidata describe NITA and the program ([Step 2 part B evidence](../../../evidence/geo/2026-11-30/step2b/README.md)); answers from ChatGPT (all prompts) and Perplexity (3 prompts) on 2026-11-30 and from Gemini and Google AI Mode (all prompts) on 2026-12-01, captured signed out in a browser ([first pass](../../../evidence/geo/2026-11-30/step2c/README.md), [second pass](../../../evidence/geo/2026-12-01/step2c/README.md)), and a second run of 11 prompts on ChatGPT, Gemini, and Google AI Mode on 2026-12-01 ([third pass](../../../evidence/geo/2026-12-01/step2c-repeat/README.md)), scored against the fact sheet ([fourth pass](../../../evidence/geo/2026-12-01/step2c-scoring/README.md)); and all 40 prompts on Perplexity signed in to a free account on 2026-12-01, with a second run of the 11 marked prompts, scored separately ([fifth pass](../../../evidence/geo/2026-12-01/step2c-perplexity/README.md)). Follow-up checks on 2026-12-01: crawler access rechecks, the fare portal and scanned PDFs ([part A](../../../evidence/geo/2026-12-01/step3a/README.md)); markup, feed, and PDF titles ([part B](../../../evidence/geo/2026-12-01/step3b/README.md)); 50 official documents and 18 cited posts ([part C](../../../evidence/geo/2026-12-01/step3c/README.md)); and causes traced for 63 answers, with 26 third-party pages rechecked ([part D](../../../evidence/geo/2026-12-01/step3d/README.md)). Evidence already collected in the SEO and AEO reviews (`robots.txt`, rendered HTML, structured data, sitemaps, the fact and content checks, and the AEO question inventory) was reused where it applied ([reuse list](geo-audit-plan.md#what-seo-already-collected-and-how-geo-reuses-it)). Evidence collection and analysis were AI-assisted; the audit team reviewed each result and the final report.

## Summary

The review found eight issues, four Medium and four Low; none is High. Platforms get most facts about NITA right: in 105 of the 115 signed-out answers about NITA, the facts asked about match the official facts, and `nita.illinois.gov` is the source they cite most. The website is open to AI crawlers, and its page structure is not what limits accuracy. The issues fall into three themes:

- **The transition from the RTA:** this is the main gap. 26 answers about NITA present the RTA as the current agency (23 of them while giving the facts asked about correctly), mostly for Reduced Fare, Ride Free, and ADA Paratransit, and 32 send riders to RTA-named portals or offices. Most of these answers cite NITA's own documents that name only the RTA: rider PDFs offered as “still accurate”, RTA-era posts, and stored PDF titles. Others rely on city, ward, and other third-party pages that still describe the RTA programs.
- **Machine access:** two NITA services on other hosts, the fare portal and the data hub, refuse crawlers.
- **Identity:** the organization markup and the blog feed do not clearly identify NITA, the RTA's Wikidata item still describes the RTA as current, and 10 answers mention another organization called NITA.

Most recommendations are technical or editorial changes that NITA can make; the third-party pages depend on their owners.

### Findings at a glance

Findings are listed in report order: by priority, then technical access issues first, then by their observed effect on answers. IDs are stable references assigned when each finding was created, so they are not consecutive.

| ID | Finding | Priority | Complexity |
| --- | --- | --- | --- |
| [`GEO-NITA-001`](#the-fare-portal-is-closed-to-crawlers-and-the-website-never-gives-its-current-address) | The fare portal is closed to crawlers and the website never gives its current address | Medium | Low |
| [`GEO-NITA-002`](#most-crawler-user-agents-are-refused-by-the-nita-data-hub-which-hosts-reports-linked-from-the-website) | Most crawler user agents are refused by the NITA Data Hub, which hosts reports linked from the website | Medium | Medium |
| [`GEO-NITA-007`](#the-travel-assistance-digital-library-offers-rta-only-rider-documents-including-an-expired-access-pilot-that-platforms-cite-for-current-guidance) | The Travel Assistance Digital Library offers RTA-only rider documents, including an expired Access pilot, that platforms cite for current guidance | Medium | Medium |
| [`GEO-NITA-009`](#city-ward-and-other-third-party-pages-that-answers-cite-still-present-the-rta-rider-programs-as-current) | City, ward, and other third-party pages that answers cite still present the RTA rider programs as current | Medium | Medium |
| [`GEO-NITA-004`](#nitas-organization-markup-and-the-rtas-wikidata-item-do-not-make-clear-what-nita-is-or-that-it-replaced-the-rta) | NITA's organization markup and the RTA's Wikidata item do not make clear what NITA is or that it replaced the RTA | Low | Low |
| [`GEO-NITA-005`](#pdf-titles-stored-in-the-files-are-missing-or-name-the-rta-including-nita-board-decks-titled-as-a-2022-rta-meeting) | PDF titles stored in the files are missing or name the RTA, including NITA board decks titled as a 2022 RTA meeting | Low | Low |
| [`GEO-NITA-008`](#rta-era-posts-and-press-releases-do-not-say-on-the-page-that-the-rta-wrote-them-and-their-markup-credits-nita) | RTA-era posts and press releases do not say on the page that the RTA wrote them, and their markup credits NITA | Low | Low |
| [`GEO-NITA-006`](#the-blog-feed-is-titled-rta-and-no-page-links-to-it) | The blog feed is titled “RTA” and no page links to it | Low | Low |

## Coverage

**Facts, prompts, and sources reviewed.**

- **Official facts:** 25 facts about NITA, taken from its website and documents: the agency, the NITA Act, and its tax; fares and passes; Reduced Fare, Ride Free, and Access; ADA Paratransit, trip planning, and safety; and the budget, board, contact, FOIA, and the People Over Parking Act.
- **Prompts:** 29 questions worded as people ask AI assistants, built from the questions reviewed in the AEO section: 3 about NITA itself, 20 about rider and public tasks, 2 comparisons, and 4 in Spanish or Polish.
- **Answers:** ChatGPT (with web search), Gemini, and Google AI Mode answered every prompt signed out, and some prompts were run twice to show variability: 115 answers about NITA, each scored against the facts and traced to its cited sources. Perplexity answered every prompt signed in, and its answers are scored separately.
- **Technical checks:** access for 12 published AI and search crawler user agents to `nita.illinois.gov`, the fare portal, and the data hub; `robots.txt`, sitemaps, feeds, and organization markup; the 91 PDFs linked from 27 test pages, for text and stored titles; 50 official documents and 18 posts and press releases that answers cite.
- **Third-party sources:** 27 sources that describe NITA or the transit benefit program, plus Wikipedia and Wikidata, and a recheck of the third-party pages that answers cite.

**Areas checked.** All six GEO areas in the agreed scope were checked:

| Area | Result |
| --- | --- |
| Content accessibility for AI-powered search systems | [`GEO-NITA-001`](#the-fare-portal-is-closed-to-crawlers-and-the-website-never-gives-its-current-address), [`002`](#most-crawler-user-agents-are-refused-by-the-nita-data-hub-which-hosts-reports-linked-from-the-website) |
| Semantic structure and content organization | No issue observed |
| Structured data and machine-readable information | [`GEO-NITA-004`](#nitas-organization-markup-and-the-rtas-wikidata-item-do-not-make-clear-what-nita-is-or-that-it-replaced-the-rta)–[`006`](#the-blog-feed-is-titled-rta-and-no-page-links-to-it) |
| Content clarity, authority, and contextual relevance | [`GEO-NITA-007`](#the-travel-assistance-digital-library-offers-rta-only-rider-documents-including-an-expired-access-pilot-that-platforms-cite-for-current-guidance), [`008`](#rta-era-posts-and-press-releases-do-not-say-on-the-page-that-the-rta-wrote-them-and-their-markup-credits-nita) |
| Opportunities to improve content visibility in AI-generated answers | [`GEO-NITA-007`](#the-travel-assistance-digital-library-offers-rta-only-rider-documents-including-an-expired-access-pilot-that-platforms-cite-for-current-guidance), [`009`](#city-ward-and-other-third-party-pages-that-answers-cite-still-present-the-rta-rider-programs-as-current) |
| Accurate retrieval, summary, and reference by generative platforms | [`GEO-NITA-004`](#nitas-organization-markup-and-the-rtas-wikidata-item-do-not-make-clear-what-nita-is-or-that-it-replaced-the-rta), [`007`](#the-travel-assistance-digital-library-offers-rta-only-rider-documents-including-an-expired-access-pilot-that-platforms-cite-for-current-guidance), [`009`](#city-ward-and-other-third-party-pages-that-answers-cite-still-present-the-rta-rider-programs-as-current) |

**Not verifiable with public access.** Which AI crawlers actually visit the website, what they receive, and how often answers cite it over time require server logs and analytics, which are outside the agreed scope. The crawler tests and answers show what one connection received on the test dates.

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
  - **Platform answers use the former name and address** ([`portal-names.csv`](../../../evidence/geo/2026-12-01/step3a/portal-names.csv)). Of 157 scored answers, 25 name the online portal:
    - 16 use only a former RTA name or address, such as `fares.rtachicago.org`, “RTA Fare Programs Portal”, or “portal oficial de la RTA”;
    - 8 use only the NITA name;
    - 1 uses both.
  - **Citations:** ChatGPT cites `fares.rtachicago.org` as a source in 6 answers. Gemini and Google AI Mode never cite the portal.
- **Impact:** Riders who ask AI systems how to apply for or renew a Reduced Fare, Ride Free, or Access permit are often sent to the former RTA portal name or address.
  - **The address still works:** the old address redirects, so riders reach the portal.
  - **The RTA looks current:** the RTA name in the answers suggests the RTA still runs the programs. This is the most common accuracy problem in the answer sample: 29 answers present the RTA as current ([scores](../../../evidence/geo/2026-12-01/step2c-scoring/README.md)).
  - **Machine readers cannot correct the address:** because the portal cannot be read without a browser and the website never states its address, a crawler has no page that gives it. This pattern is consistent with the answers. It does not prove their cause.
- **Recommendation:**
  - **Link the portal by its own address:** link it as `https://fares.nita.illinois.gov/` on the three rider pages. Use the same link text everywhere, such as “NITA Fare Programs Portal”.
  - **Name it in the text:** state its address in one sentence, such as “Apply online at fares.nita.illinois.gov (formerly fares.rtachicago.org)”.
  - **Optional, with the security team:** keep bot protection on the account pages, but consider letting search engines and user-requested AI fetchers read the portal's public welcome page and `robots.txt`. This needs confirmation from NITA's portal and security owners.
- **Implementation complexity:** Low for the link and text changes. A change to the portal's bot rules would be Medium and depends on the portal's owners.

### Most crawler user agents are refused by the NITA Data Hub, which hosts reports linked from the website

- **Finding ID:** GEO-NITA-002
- **Page or component:** NITA Data Hub (`datahub.nita.illinois.gov`, formerly RTAMS) and [How the system is working](https://nita.illinois.gov/region/how-system-working).
- **Priority:** Medium
- **Evidence:** Checked with curl on 2026-11-30 and again on 2026-12-01 ([Step 2 part A](../../../evidence/geo/2026-11-30/step2a/README.md#nita-data-hub-datahubnitaillinoisgov), [Step 3 part A recheck](../../../evidence/geo/2026-12-01/step3a/recheck-results.csv)).
  - **Refused:** CloudFront returns `403` (“Request blocked.”, “The request could not be satisfied”) to 11 of 13 user agents. This covers the home page, `robots.txt`, and a report PDF, for the user agents of `Googlebot`, `bingbot`, `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Claude-User`, `CCBot`, `Applebot`, and a plain request.
  - **Allowed:** only `Perplexity-User` and `Claude-SearchBot` receive `200`. A browser loads the pages.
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
- **Implementation complexity:** Medium. It needs the data hub's hosting or security team, and confirmation of which crawlers are intended to be refused.

### The Travel Assistance Digital Library offers RTA-only rider documents, including an expired Access pilot, that platforms cite for current guidance

- **Finding ID:** GEO-NITA-007
- **Page or component:** [Travel Assistance Digital Library](https://nita.illinois.gov/riders/travel-assistance-digital-library) and its 30 linked PDFs. Also three earlier versions still served at their own URLs:
  - the [2025 fare programs flow chart](https://nita.illinois.gov/uploads/files/general/Riders/Digital-Library/RTA-Fare-Programs-Flow-Chart.pdf);
  - the [2019 Senior Permit application](https://nita.illinois.gov/uploads/files/general/Drupal-Old/2019-02/RTA%20Senior%20Permit%20Application%20012119%20V5.pdf);
  - the [May 2026 RTA system map](https://nita.illinois.gov/uploads/files/general/RTA-System-Map.pdf).
- **Priority:** Medium
- **Evidence:** The page and PDFs were checked with curl and poppler on 2026-12-01 ([Step 3 part C](../../../evidence/geo/2026-12-01/step3c/README.md); [`digital-library-check.txt`](../../../evidence/geo/2026-12-01/step3c/digital-library-check.txt), [`doc-check.csv`](../../../evidence/geo/2026-12-01/step3c/doc-check.csv)). They were linked to the scored answers ([`answer-sources.csv`](../../../evidence/geo/2026-12-01/step3c/answer-sources.csv)).
  - **RTA-only documents:** all 30 PDFs name the RTA and never name NITA. 28 give an `rtachicago.org` address, and 6 give the RTA mailing address, PO Box 301150.
  - **A page note that calls them accurate:** the page says “Please note that all documents below are still accurate and will be updated to reflect new NITA brand soon.” None of the documents carries that note.
  - **Not all still accurate:**
    - The Access brochure, the Access application, and *Your Guide to Travel Independence* describe Access as a Metra-only pilot. The brochure says: “This is a pilot program that runs through July 31, 2025. All permits expire on that date regardless of when you applied.”
    - The current [Access](https://nita.illinois.gov/riders/access) page offers reduced fares on CTA, Metra, and Pace to SNAP and IDHS FRESH households.
  - **Several copies in circulation:** the Reduced Fare and Ride Free applications and English brochures each exist at two URLs with the same content: the Digital Library copy and the one linked from Discounted Fare and Ride Free Programs ([`AEO-NITA-002`](../03-aeo/nita-illinois-gov.md#rider-application-forms-and-brochures-still-carry-the-rta-name-and-mailing-address)). The three earlier versions listed above are still served and cited: the 2025 flow chart in 4 ChatGPT answers, and the 2019 application and the May 2026 map in one answer each.
  - **What the answers do:**
    - 21 of the 157 scored answers cite a Digital Library document, most often the Reduced Fare brochure (10 answers) and the ADA Paratransit brochure (8). All 21 are correct on the facts, but 14 present the RTA as the agency that runs the program. No answer repeated the expired Access pilot dates.
    - Across the sample, 20 of the 29 answers that present the RTA as current cite an RTA-only official document, all of them on Reduced Fare, Ride Free, ADA Paratransit, or travel information.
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
  - **Reissue with the NITA name:** follow the plan in [`AEO-NITA-002`](../03-aeo/nita-illinois-gov.md#rider-application-forms-and-brochures-still-carry-the-rta-name-and-mailing-address), starting with the most cited files: the Reduced Fare brochure, the ADA Paratransit brochure, and *Your Guide to Travel Independence*. Keep their URLs, or redirect them, so existing citations still resolve.
  - **Until then, rewrite the page note:** say that NITA replaced the RTA on 2026-09-01 and that RTA names in these documents now refer to NITA, and give the current portal and phone number. Do not describe expired documents as accurate.
- **Implementation complexity:** Medium overall, because the documents need redesign in two languages. Removing the expired Access documents and redirecting duplicate and earlier files is Low.

### City, ward, and other third-party pages that answers cite still present the RTA rider programs as current

- **Finding ID:** GEO-NITA-009
- **Page or component:** Third-party pages cited in the answer sample:
  - the City of Chicago's [CHI 311 article “Apply for Reduced Fare Program (RTA)”](https://311.chicago.gov/s/article/Apply-for-Reduced-Fare-Program-RTA?language=en_US) and its [MOPD “CTA/RTA Customer Service Center” page](https://www.chicago.gov/city/en/depts/mopd/supp_info/CTA_RTA_Customer_Service_Center_Information.html);
  - the [44th Ward](https://www.44thward.org/resources/seniors/senior-reduced-fare-regional-transportation-authority-rta/), [Kane County Clerk](https://clerk2.kanecountyil.gov/VitalRecords/Pages/RTA-Pass.aspx), [SWCCCASE](https://www.swcccase.org/programs/step-division-of-rehabilitation-services-drs/applying-for-ada-paratransit-service), and [City of St. Charles](https://www.stcharlesil.gov/Resources/Getting-Around/RTA-Ride-Free-and-Reduced-Fare-Programs) pages;
  - a [“How to Apply for an RTA Reduced Fare Permit” PDF](https://dodecahedron-chartreuse-7jej.squarespace.com/s/How-to-Apply-for-Reduced-Fare-Permits-1.pdf) whose owner could not be identified.
- **Priority:** Medium
- **Evidence:** The 63 answers that are not correct, name the RTA, or mention another NITA were traced to their sources ([`cause-review.tsv`](../../../evidence/geo/2026-12-01/step3d/cause-review.tsv)). The third-party pages were rechecked on 2026-12-01 ([Step 3 part D](../../../evidence/geo/2026-12-01/step3d/README.md#third-party-sources-rechecked); [`third-party-check.csv`](../../../evidence/geo/2026-12-01/step3d/third-party-check.csv), [`third-party-browser-check.txt`](../../../evidence/geo/2026-12-01/step3d/third-party-browser-check.txt)).
  - **In the answers:**
    - 11 answers cite a third-party page that presents the RTA programs or offices as current. 8 of them present the RTA as the current agency; all 8 are from Gemini or Google AI Mode.
    - The most cited are CHI 311 (4 answers), the 44th Ward (3), and the PDF guide (3).
  - **CHI 311:** the article is dated 2018-12-12 and names only the RTA. It links the RTA website and describes an earlier process, with a separate “Senior Application” and permits in “3-4 weeks”. It does not mention the online portal. Its phone number, 312-913-3110, is still correct.
  - **Other pages:** the 44th Ward, MOPD, Kane County, SWCCCASE, and St. Charles pages name the RTA from 4 to 14 times and never name NITA. The PDF guide sends readers to `rtachicago.org` and `fares.rtachicago.org`.
- **Impact:**
  - **The RTA stays current in answers:** platforms treat City and ward pages as trusted local sources. While these pages describe the permit programs as RTA programs, answers will keep presenting the RTA as current, even after NITA's own documents are fixed ([`GEO-NITA-007`](#the-travel-assistance-digital-library-offers-rta-only-rider-documents-including-an-expired-access-pilot-that-platforms-cite-for-current-guidance)).
  - **Outdated process:** the CHI 311 article also describes an older application process.
  - **Who is affected:** older adults and people with disabilities, who are likely to use City and ward resources.
- **Recommendation:** NITA cannot edit these pages, so the changes depend on their owners.
  - **Contact the owners:**
    - Ask the City of Chicago (MOPD, which owns the CHI 311 article and the MOPD page), the 44th Ward, Kane County, SWCCCASE, and St. Charles to update their pages.
    - Give them a short, ready-to-use text: the NITA program names, the NITA Fare Programs portal, `nita.illinois.gov` links, and a line that NITA replaced the RTA on 2026-09-01.
    - Start with CHI 311, the most cited page.
  - **Repeat the check:** once the NITA documents in [`GEO-NITA-007`](#the-travel-assistance-digital-library-offers-rta-only-rider-documents-including-an-expired-access-pilot-that-platforms-cite-for-current-guidance) are fixed, check again which third-party pages answers cite.
- **Implementation complexity:** Medium. Each change is small, but there are several page owners and each change depends on them.

### NITA's organization markup and the RTA's Wikidata item do not make clear what NITA is or that it replaced the RTA

- **Finding ID:** GEO-NITA-004
- **Page or component:** JSON-LD on every page (`WebSite` node and the `#identity` and `#creator` `GovernmentOrganization` nodes, set in the CMS SEO plugin), and the [Wikidata item for the RTA](https://www.wikidata.org/wiki/Q3423544).
- **Priority:** Low
- **Evidence:** Homepage JSON-LD read with curl on 2026-12-01 ([`machine-readable-check.txt`](../../../evidence/geo/2026-12-01/step3b/machine-readable-check.txt), [Step 3 part B evidence](../../../evidence/geo/2026-12-01/step3b/README.md#organization-markup-and-name-ambiguity)).
  - **Name:** the markup names NITA correctly (“Northern Illinois Transit Authority”, `alternateName: "NITA"`).
  - **Description:** all three nodes share the same `description`, “Committed to achieving a vision of safe, reliable, accessible public transportation that connects people to opportunity, advances equity, and combats climate change for the six counties of Northeastern Illinois.” It does not say that NITA is the regional transit authority, which services it oversees, or that it replaced the RTA on 2026-09-01.
  - **Missing properties:** there is no `sameAs`, `areaServed`, or `foundingDate`.
  - **Wikidata and Wikipedia:** NITA's Wikidata item ([Q139741961](https://www.wikidata.org/wiki/Q139741961), which records that NITA “replaces” the RTA) and its [English Wikipedia article](https://en.wikipedia.org/wiki/Northern_Illinois_Transit_Authority) exist but are not linked ([Step 2 part B](../../../evidence/geo/2026-11-30/step2b/README.md)).
  - **The RTA's Wikidata item,** rechecked on 2026-12-01 ([`third-party-check.csv`](../../../evidence/geo/2026-12-01/step3d/third-party-check.csv)), still describes the RTA in the present tense as “transit operator and planner in Northeastern Illinois”. It has no end date and still lists `rtachicago.org` as its official website, although it now says it was “replaced by” NITA. No answer in the sample cites Wikidata directly.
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
    - add the Wikidata and Wikipedia URLs to `sameAs`;
    - add `areaServed` (the six counties) and `foundingDate` (2026-09-01).
  - **Update the RTA Wikidata item:** follow Wikidata's conflict-of-interest guidance. Update the RTA item, or ask an independent editor to do so: an end date of 2026-09-01, a past-tense description, and its former website marked as no longer current.
- **Implementation complexity:** Low (SEO plugin configuration and a Wikidata edit).
- **Related standard:** [schema.org/GovernmentOrganization](https://schema.org/GovernmentOrganization) and [Google Search Central: Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization).

### PDF titles stored in the files are missing or name the RTA, including NITA board decks titled as a 2022 RTA meeting

- **Finding ID:** GEO-NITA-005
- **Page or component:** PDFs linked from the test pages, in particular the board and committee slide decks on [Meeting Materials](https://nita.illinois.gov/about-nita/boards-and-committees/meeting-materials) and the rider brochures under `/uploads/files/general/Riders/`.
- **Priority:** Low
- **Evidence:** Stored metadata read with poppler `pdfinfo` on 2026-11-30 for the 91 PDFs linked from the 27 test pages ([Step 2 part A](../../../evidence/geo/2026-11-30/step2a/README.md#pdf-documents-linked-from-the-test-pages)), and rechecked for four files on 2026-12-01 ([`machine-readable-check.txt`](../../../evidence/geo/2026-12-01/step3b/machine-readable-check.txt)).
  - **RTA names:** 20 of the 91 PDFs have a stored title or author that names the RTA.
  - **Wrong meeting:** 10 slide decks linked as “Slides” are titled “Meeting of the RTA Board of Directors April 21, 2022”. Seven of them are NITA board or committee decks from 2026-09-10 to 2026-11-12, including the 2026-11-12 board deck. Six more decks carry another meeting's date.
  - **Platforms show these titles:** Google AI Mode cites a rider brochure, for questions on renewing and on applying for a Reduced Fare Permit (the second asked in Polish), as “RTA Reduced Fare Brochure”, which is the title stored in the file (author “Regional Transportation Authority (RTA)”).
  - **Missing:** 63 of the 91 PDFs have no stored title. How PDF viewers display the title is covered in the accessibility section ([`A11Y-NITA-027`](../01-accessibility-ada/nita-illinois-gov.md#the-checked-documents-show-a-file-name-instead-of-a-title)).
- **Impact:** Search engines and AI systems often show a PDF's stored title as its name in results and citations.
  - **Wrong labels:** missing titles leave them to guess a label, and RTA titles label current NITA documents as RTA documents.
  - **Who is affected:** users who follow these citations, and anyone looking for a specific board meeting.
  - **Board decks:** the wrong titles make the 2026 board materials harder to identify and can attach the wrong agency and date to them.
- **Recommendation:**
  - **Set titles at export:** set a descriptive title in the document properties before exporting each PDF, such as “NITA Board of Directors meeting, November 12, 2026 — slides”, and set the author to NITA.
  - **Make it routine:** add this to the board-materials publishing checklist, starting with the 2026 decks.
  - **Fix rider PDFs:** correct the title and author of current rider PDFs when they are next revised (the branding inside them is [`AEO-NITA-002`](../03-aeo/nita-illinois-gov.md#rider-application-forms-and-brochures-still-carry-the-rta-name-and-mailing-address)).
- **Implementation complexity:** Low for new files. Correcting existing files is Medium because it involves many documents.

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
  - **Markup credits NITA:** the JSON-LD `author` of all 18 pages, RTA-era ones included, is NITA's organization node.
  - **In the answers:**
    - 15 answers cite one of the 7 RTA-only posts.
    - 5 of them present the RTA as current, and all 5 also cite an RTA-only document ([`GEO-NITA-007`](#the-travel-assistance-digital-library-offers-rta-only-rider-documents-including-an-expired-access-pilot-that-platforms-cite-for-current-guidance)).
    - RTA-era posts on the transit benefit program from 2019, 2023, and 2024 are cited for My Transit Benefit prompts; the 2023 post on the employer law is cited in 5 answers.
- **Impact:**
  - **What a reader sees:** someone who reaches a post directly, from search or a citation, sees a date but no statement that another agency wrote it.
  - **What machines read:** the markup tells machines that NITA wrote it.
  - **Program posts:** posts that present RTA portals and program names as current can be read as current NITA guidance.
  - **Scale:** the effect in the sample is smaller than that of the documents in [`GEO-NITA-007`](#the-travel-assistance-digital-library-offers-rta-only-rider-documents-including-an-expired-access-pilot-that-platforms-cite-for-current-guidance).
- **Recommendation:**
  - **Add the note in the template:** show a note automatically on every post and press release dated before 2026-09-01, for example: “Published by the Regional Transportation Authority (RTA). NITA replaced the RTA on September 1, 2026.” This keeps the archive as a record without rewriting it.
  - **Fix the markup:** for those pages, name the RTA as author, or leave the author out, and keep `datePublished`. Article markup is covered in [`SEO-NITA-016`](../02-seo/nita-illinois-gov.md#structured-data-labels-every-page-as-a-website-and-omits-article-markup).
  - **Link current information from the most cited posts:** on the most cited rider and program posts, add a short dated line that links the current page: Discounted Fare and Ride Free Programs, Access, or My Transit Benefit.
- **Implementation complexity:** Low (a template change, and a line on a few posts).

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
  - **Or remove it:** if NITA does not want to keep a feed, remove it.
- **Implementation complexity:** Low (CMS template settings).
- **Related standard:** [RSS Advisory Board: RSS Autodiscovery](https://www.rssboard.org/rss-autodiscovery)

## Recommendation types and confirmations

Each recommendation is classified as **technical** (CMS, template, server, or document-property changes), **editorial** (content and wording changes made by editors), both, or **third-party outreach** (changes that only the owner of another website or record can make). The “Owner” column names who makes the change. The last column lists what NITA or another owner should confirm before acting. Wording that states a rule, fee, date, address, or contact detail needs the program owner's approval before it is published. Recommendations that remove or replace a document keep its URL working or redirect it (301). Changes to third-party pages and records depend on their owners and cannot be scheduled by NITA alone.

| Finding | Type | Owner | Confirm before acting |
| --- | --- | --- | --- |
| [`GEO-NITA-001`](#the-fare-portal-is-closed-to-crawlers-and-the-website-never-gives-its-current-address) | Technical and editorial | NITA CMS team; portal and security owners for the optional rule change | Fare programs team: that `fares.nita.illinois.gov` is the address to publish, and one link text for every page. Portal and security owners: whether the public welcome page and `robots.txt` may be opened to search engines and user-requested AI fetchers (optional). |
| [`GEO-NITA-002`](#most-crawler-user-agents-are-refused-by-the-nita-data-hub-which-hosts-reports-linked-from-the-website) | Technical and editorial | Data hub hosting or security team, which may be an outside vendor; NITA communications for a summary page | Data hub owners: whether the reports are meant to be public, and which crawlers the CloudFront rule is meant to refuse. NITA communications: whether to publish a summary of the key figures on `nita.illinois.gov`. |
| [`GEO-NITA-007`](#the-travel-assistance-digital-library-offers-rta-only-rider-documents-including-an-expired-access-pilot-that-platforms-cite-for-current-guidance) | Technical and editorial | NITA communications and CMS team | Fare programs team: the current Access text for the replacement documents, which file stays as the single version of each form, and the current mailing address ([`AEO-NITA-002`](../03-aeo/nita-illinois-gov.md#rider-application-forms-and-brochures-still-carry-the-rta-name-and-mailing-address)). NITA communications: the page note and the reissued documents in English and Spanish. CMS team: the redirects for the duplicate and earlier files. |
| [`GEO-NITA-009`](#city-ward-and-other-third-party-pages-that-answers-cite-still-present-the-rta-rider-programs-as-current) | Third-party outreach | City of Chicago (MOPD, which owns the CHI 311 article), 44th Ward, Kane County, SWCCCASE, City of St. Charles | NITA communications: the ready-to-use text, and who contacts each owner. Each change depends on the page owner. |
| [`GEO-NITA-004`](#nitas-organization-markup-and-the-rtas-wikidata-item-do-not-make-clear-what-nita-is-or-that-it-replaced-the-rta) | Technical, and an edit to a third-party record | NITA CMS team (SEO plugin); NITA communications or an independent Wikidata editor | NITA communications: the wording of the organization description. NITA: the Wikidata and Wikipedia URLs to list, 2026-09-01 as the date to state in `foundingDate`, and how to handle Wikidata's conflict-of-interest guidance (disclose the affiliation or ask an independent editor). |
| [`GEO-NITA-005`](#pdf-titles-stored-in-the-files-are-missing-or-name-the-rta-including-nita-board-decks-titled-as-a-2022-rta-meeting) | Technical and editorial | Board office and document authors | Board office: a title format for meeting materials, and adding it to the publishing checklist. Fare programs team: the titles of rider PDFs when they are next revised. |
| [`GEO-NITA-008`](#rta-era-posts-and-press-releases-do-not-say-on-the-page-that-the-rta-wrote-them-and-their-markup-credits-nita) | Technical and editorial | NITA CMS team and communications | NITA communications: the wording of the archive note, and which posts get a line linking current information. CMS team: the template and markup change for posts dated before 2026-09-01. |
| [`GEO-NITA-006`](#the-blog-feed-is-titled-rta-and-no-page-links-to-it) | Technical | NITA CMS team | NITA communications: whether to keep the feed, and its title and description. |

## Positive observations

- **Website open to AI crawler user agents:** `nita.illinois.gov` serves the same content to all 12 AI and search crawler user agents tested as to a plain request, and its `robots.txt` has no AI crawler rules ([Step 2 part A](../../../evidence/geo/2026-11-30/step2a/README.md)).
- **Content in the raw HTML:** pages do not depend on JavaScript for their text. This includes the text inside tabbed sections, which crawlers that do not run scripts can read.
- **PDFs with text:** 89 of the 91 PDFs linked from the test pages have extractable text. The other two are scans, reported in the accessibility section.
- **Dated archive:** every blog post and press release shows its publication date, and the Blog index states that posts published before 2026-09-01 were written by the RTA ([Step 3 part C](../../../evidence/geo/2026-12-01/step3c/README.md#rta-era-posts-and-press-releases)).
- **Partner pages up to date:** CTA's reduced fare page and Pace's ADA, paratransit, and reduced fare pages name NITA.
- **Correct facts from RTA documents:** the 21 answers that cite a Digital Library document are all correct on the facts; the issue is the agency name and addresses, not the program rules.

## Limitations

- Generative answers change with the platform, model, mode, date, location, and signed-in state. Tests on ChatGPT, Gemini, and Google AI Mode ran signed out through a US connection with a Chicago, Illinois IP address, in a new conversation for each prompt; the sample shows what the platforms answered on the test dates and does not measure visibility, share of answers, or traffic.
- Perplexity was tested signed in to a free account on 2026-12-01, and the other platforms signed out. Its 51 answers are scored separately and are not added to the 157 signed-out answers.
- Server logs and analytics are outside the agreed scope, so actual AI crawler visits and how often answers cite the website cannot be verified.
- Crawler access was tested with borrowed user agents from a single connection, not from the crawlers' own IP addresses: a block shows a rule that matches the request, but a success does not prove the real crawler is allowed.
- Links between answers and sources are correlations in a sample. An answer that cites an RTA-only document and names the RTA as current is consistent with the document being the source of that wording, but does not prove it; 9 of the 29 answers that present the RTA as current cite no such source, and two prompts use the RTA name themselves.
