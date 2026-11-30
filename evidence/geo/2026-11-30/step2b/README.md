# GEO Step 2 part B — entity and source review (2026-11-30)

This folder holds the evidence for Step 2 part B of the [GEO work plan](../../../../docs/audit/04-geo/geo-audit-plan.md#step-2--collect-access-entity-and-answer-evidence). It records how NITA, the RTA, and the transit benefit program are described by sources that generative platforms can draw on. For each source it records:
- the name used;
- whether the RTA is presented as the current agency;
- the official URLs it links to;
- whether any fact conflicts with the [GEO fact sheet](../../2026-11-26/fact-sheet.csv).

It records evidence only. Findings are written in Step 3 part C (clarity, authority, and context) and Step 3 part D (visibility and accuracy). Results are summarized in the [GEO review matrix](../../../../docs/audit/04-geo/geo-review-matrix.md).

## Conditions

- **Date:** 2026-11-30, between 19:28 and 19:43 UTC.
- **Connection:** a US connection with a Chicago, Illinois IP address ([`connection.txt`](connection.txt)).
- **curl:** 8.7.1, default settings ([`fetch-status.tsv`](fetch-status.tsv)).
- **Built-in browser:** used, not signed in, for sources that refused curl (Metra, the Village of Schaumburg, WTTW) or that build their text with JavaScript (Illinois Department on Aging, Ventra, the City of Chicago, CHI 311, Cook County).
- **Wikidata and Wikipedia:** read through their public APIs.

## How the sources were chosen

The 27 sources ([`sources.tsv`](sources.tsv)) are pages that Google returned for the AEO questions on 2026-11-25 and 2026-11-26 ([AEO question inventory and captures](../../../aeo/2026-11-25/README.md)), plus Wikipedia and the two Wikidata items. Their exact URLs were found with `site:` searches on Google and recorded after the page opened. Pages from outside the Chicago region, and generic commuter benefit guides, were left out.

| Category | Sources |
| --- | --- |
| Reference | Wikipedia (NITA article), Wikidata (NITA item and RTA item) |
| State of Illinois | Office of the Governor, Department of Revenue, Department on Aging, Department of Central Management Services |
| Service boards | CTA (2), Metra (2), Pace (2), Ventra (2) |
| County and municipal | City of Chicago (2), Cook County, Village of Schaumburg, City of St. Charles, Chicago 44th Ward office |
| News and civic | WTTW News, McHenry County Blog, Metropolitan Planning Council |
| Employer and legal | Ogletree, Jackson Lewis, Surency |

Google limited further searches at 19:42 UTC by showing its “unusual traffic” page with a verification check. The check was not attempted, and no more searches were run. Google's knowledge panel for NITA was therefore not captured; see Limits.

## Method

- [`source_names.py`](source_names.py) counts the name variants in the visible text of each source. The variants are “Northern Illinois Transit Authority”, the incorrect “Northern Illinois Transportation Authority”, “NITA”, “Regional Transportation Authority”, “RTA”, and the program names. It also lists the links to official NITA, RTA, and program domains.
  - Results: [`source-names.csv`](source-names.csv), with the matching passages in [`contexts.txt`](contexts.txt).
  - Sources read in the browser are recorded in [`browser-captures.json`](browser-captures.json) with the same counts.
- [`source-review.csv`](source-review.csv) records the reviewer's reading of each source. The columns are the name used, whether the RTA is presented as current, the official links, any difference from the fact sheet, and notes.
- [`rta-link-redirects.txt`](rta-link-redirects.txt) follows every former `rtachicago.org` URL linked from the sources.
- [`employer-portal-check.txt`](employer-portal-check.txt) records the employer portal that CTA and Ventra link to.
- Entity data: [`wikidata-Q139741961.json`](wikidata-Q139741961.json) (NITA), [`wikidata-Q3423544.json`](wikidata-Q3423544.json) (RTA), and [`wikipedia-nita-parse.json`](wikipedia-nita-parse.json) (wikitext, external links, and categories of the Wikipedia article).

The third-party pages themselves are not stored. Only the counts, short passages, and links needed as evidence are kept.

## Results

### Summary by source

| Result | Sources |
| --- | --- |
| Name NITA as the current agency, with current links | Wikipedia, NITA Wikidata item, Governor, Department of Revenue, CTA reduced fares, Metra (2), Pace (2), Schaumburg, WTTW, Metropolitan Planning Council: 12 |
| Name NITA but also keep an RTA label or link | Ventra fare programs (“RTA Reduced Fare Programs” beside the NITA link), RTA Wikidata item (present-tense description, no end date): 2 |
| Present the RTA as the current agency | CHI 311, St. Charles, 44th Ward, Ogletree, Jackson Lewis: 5 |
| Describe the NITA transit benefit under another name, with an outdated monthly limit | CTA transit benefit, Ventra transit benefits: 2 |
| Describe NITA as a new name for the RTA | McHenry County Blog (2026-06-11): 1 |
| Do not name the agency or the program | Department on Aging, Central Management Services, City of Chicago commuter benefits, Cook County, Surency: 5 |

### Reference sources

- **Wikipedia** ([S01](source-review.csv)) is current.
  - The article is titled “Northern Illinois Transit Authority”, and the former title “Regional Transportation Authority (Illinois)” redirects to it.
  - The lead says the RTA transitioned into NITA beginning 2026-06-01 and that the NITA naming was fully adopted on 2026-09-01. This matches the NITA Act summary (effective date 2026-06-01; RTA board terms ended 2026-09-01) and fact `F-NITA-02`.
  - The infobox website is `nita.illinois.gov`. Three citations still use `rtachicago.org` URLs, which redirect to the matching NITA pages.
  - The infobox lists Jamie Rhee as chief executive. NITA's own [blog post of 2026-09-10](https://nita.illinois.gov/blog/2026/09/10/meet-nitas-first-board-chair-and-interim-executive-director) names her Interim Executive Director; the About and Board of Directors pages do not name the executive director.
- **Wikidata has two items:**
  - **NITA (Q139741961)** was created for the new agency. It has the official website `https://nita.illinois.gov`, replaces the RTA item, and lists CTA, Metra, and Pace as subsidiaries. It has no inception date, headquarters, social media identifiers, or Freebase ID.
  - **RTA (Q3423544)** still describes the RTA in the present tense, with the same description as the NITA item: “transit operator and planner in Northeastern Illinois”.
    - It has no end date. Its “replaced by” statement has no date.
    - Its official website is `http://www.rtachicago.org/`, which redirects to the NITA homepage.
    - It keeps the English Wikipedia sitelink “Regional Transportation Authority (Illinois)” (now a redirect to the NITA article) and the Freebase ID `/m/08654g`. Freebase machine IDs of this form are also used as Google Knowledge Graph entity IDs.

### State of Illinois

- **Governor** (S04): the release of 2025-12-16 names the NITA Act. **Department of Revenue** (S05): it calls the tax “the NITA (formerly the Regional Transportation Authority)” tax. Both are current.
- **Department on Aging** (S06): the Ride Free page explains the Benefit Access Application but does not say which agency issues the permit, and does not link to NITA.
- **Central Management Services** (S07): the page covers the State employees' own commuter program and does not mention the NITA program.

### Service boards and Ventra

- **Rider programs:**
  - The CTA, Metra, and Pace rider pages name NITA and link to current NITA pages (S08, S11 to S13).
  - Pace states that riders “must be certified by the Northern Illinois Transit Authority to use ADA Paratransit”.
  - Ventra's fare programs page (S14) lists both “NITA Discounted Fare and Ride Free Programs” and “RTA Reduced Fare Programs”. The second link goes to `www.rtachicago.org/riders/free-and-reduced-fare-programs`, which redirects to the matching NITA page.
- **Transit benefit:** the same program is named three ways.

  | Source | Name used | Monthly limit stated | Employer link |
  | --- | --- | --- | --- |
  | [Metra](https://metra.com/transit-benefits) (S10) | “the plan offered by NITA (formerly RTA)”, recommended as “a preferred regional provider” | — | `mytransitbenefit.com` |
  | [CTA](https://www.transitchicago.com/transitbenefit/) (S09) | “CTA / Ventra Transit Benefit Program” | $325 | `employer.mytransitbenefit.com` |
  | [Ventra](https://www.ventrachicago.com/transitbenefits/) (S15) | “Ventra Transit Benefits Program” | up to $270 | `employer.mytransitbenefit.com` (“Sign up here”) |

  - The employer portal both pages link to opens with “Welcome to the NITA Transit Benefit Program” ([`employer-portal-check.txt`](employer-portal-check.txt)).
  - My Transit Benefit states $340 a month for 2026 (fact `F-MTB-02`).
  - The CTA page also describes covered employers under the Transportation Benefits Program Act as businesses with “more than 50 full-time employees”. The fact sheet already records a conflict on the employer threshold (`F-MTB-07`).

### County, municipal, and ward pages

- **Current:** the [Village of Schaumburg](https://www.villageofschaumburg.com/government/transportation/senior-disabled-transportation/rta-passes-for-seniors-those-with-disabilities) page (S19) is titled “NITA Passes for Seniors and Persons with Disabilities” and uses NITA throughout. Its URL path still reads `rta-passes`, and one link still uses an `rtachicago.org` URL.
- **Presenting the RTA as current:** three pages describe the permit programs as RTA programs and give the phone number 312-913-3110, which is still correct (`F-NITA-11`):
  - [CHI 311](https://311.chicago.gov/s/article/Apply-for-Reduced-Fare-Program-RTA?language=en_US) (S17): “Apply for Reduced Fare Program (RTA)”, dated 2018-12-12: “You can visit the RTA website here” and “Call a RTA customer service representative”.
  - [City of St. Charles](https://www.stcharlesil.gov/Resources/Getting-Around/RTA-Ride-Free-and-Reduced-Fare-Programs) (S20): “Both programs are offered by the Regional Transportation Authority (RTA)”, linking `fares.rtachicago.org`, which redirects to the NITA portal.
  - [44th Ward office](https://www.44thward.org/resources/seniors/senior-reduced-fare-regional-transportation-authority-rta/) (S21): “Senior Reduced Fare – Regional Transportation Authority (RTA)”. It links two `rtachicago.org` pages, which redirect to the general Riders page, and five RTA application, brochure, and replacement-form PDFs. The five PDFs redirect to copies still served over HTTP from `nita.illinois.gov/uploads/files/general/Drupal-Old/` ([`rta-link-redirects.txt`](rta-link-redirects.txt); HTTP destinations are covered by `SEO-NITA-004`).
- **No program mentioned:** the City of Chicago (S16) and Cook County (S18) commuter benefit pages cover their own employees' programs and do not mention the NITA program.

### News, civic, employer, and legal sources

- **Current:**
  - WTTW (S22): “NITA, created last year to oversee CTA, Metra and Pace, officially replaced the Regional Transportation Authority on Sept. 1.”
  - The Metropolitan Planning Council report page (S24).
- **New name for the RTA:** the McHenry County Blog post of 2026-06-11 (S23) is headlined “NITA (New Name for RTA)”.
- **RTA presented as current:** the Ogletree and Jackson Lewis articles on the Transportation Benefits Program Act (S25, S26) were written before the transition and describe the covered area and programs through the RTA.
- **No agency named:** the Surency article (S27) names neither.

## Limits

- **Sample:** the sources are a sample of pages Google returned for the AEO questions, not every page that mentions NITA. Platforms may draw on other sources. Step 2 part C records which sources the platforms actually cite.
- **Point in time:** third-party pages change without notice; the results are as of 2026-11-30.
- **Knowledge panel not captured:** Google limited searches before its knowledge panel for NITA could be captured. The check was not attempted. The panel can be captured in a later session.
- **Wikidata and Wikipedia:** both are open to editing. NITA can propose corrections through their usual processes, but changes depend on those communities.
