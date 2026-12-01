# GEO Step 3 part B — semantic structure and machine-readable information (2026-12-01)

This folder supports Step 3 part B of the [GEO work plan](../../../../docs/audit/04-geo/geo-audit-plan.md#step-3--assess-interpretation-authority-and-opportunities). It covers two questions:
- whether page structure lets platforms find services, eligibility rules, and contacts as distinct facts;
- whether markup, feeds, and documents describe NITA and the program consistently, in a form machines can read.

It builds on the [Step 2 part A inventory](../../2026-11-30/step2a/README.md) and the [answer scores](../step2c-scoring/README.md). The findings are in the GEO reports for [nita.illinois.gov](../../../../docs/audit/04-geo/nita-illinois-gov.md) and [mytransitbenefit.com](../../../../docs/audit/04-geo/mytransitbenefit-com.md).

## Conditions

- **Date:** 2026-12-01, 15:45 to 15:55 UTC.
- **Connection:** a US connection with a Chicago, Illinois IP address.
- **Tools:** curl 8.7.1 and poppler `pdfinfo` 24.11.0.
- **Evidence file:** [`machine-readable-check.txt`](machine-readable-check.txt), the live check of the feed, the organization markup, and four PDF titles.

## Results

### Page structure and answer accuracy

- **Facts on NITA's pages are retrieved correctly:**
  - 105 of the 115 NITA answers are correct against the fact sheet ([scores](../step2c-scoring/README.md)).
  - Fares, the Regional Day Pass, tax rates, the board meeting, contacts, eligibility, and ADA Paratransit steps were mostly correct on all three platforms.
- **Errors trace to other causes:** the errors that remain come from conflicts on the pages, third-party sources, or naming (Step 3 parts C and D), not from facts that platforms failed to find.
- **Structure issues already recorded:** AEO already recorded the structure issues on these pages: no visible answer passage for some rider questions (`AEO-NITA-001`, `AEO-NITA-004`) and varying program names (`AEO-NITA-008`). The answer sample adds no new structure issue for NITA.
- **My Transit Benefit:** no page opens by saying what the program is and who runs it (`AEO-MTB-002`). The answer sample shows the effect: 3 of the 6 answers to “What is My Transit Benefit in Chicago?” do not name NITA as the operator.
  - Gemini calls it “the RTA / CTA / Ventra Transit Benefit Program”.
  - AI Mode says it is “managed via the Ventra Transit Benefit Program”.

  `AEO-MTB-002` covers the fix, so no GEO finding is added.

### Organization markup and name ambiguity

The homepage JSON-LD has three nodes that describe NITA.
- **Names are correct:** the `WebSite` node is named “Northern Illinois Transit Authority”, and both `GovernmentOrganization` nodes have the same name and `alternateName: "NITA"`.
- **What the markup lacks:**
  - **A plain statement of what NITA is:** the three nodes share one `description`, “Committed to achieving a vision of safe, reliable, accessible public transportation … for the six counties of Northeastern Illinois”. It does not say that NITA is the regional transit authority, or that it replaced the RTA.
  - **Links to other records:** there are no `sameAs` links. `SEO-NITA-016` already recommends adding the six social profiles. NITA's Wikidata item (Q139741961: “transit operator and planner in Northeastern Illinois”, “replaces” the RTA item) and its English Wikipedia article are not linked either ([Step 2 part B](../../2026-11-30/step2b/README.md)).
  - **Service area and start date:** there is no `areaServed` and no `foundingDate`.
- **Name ambiguity in the answers:** 10 of the 157 scored answers describe or mention another organization called NITA (Gemini 6, Google AI Mode 4):
  - 9 mention the National Institute for Trial Advocacy, in P-NITA-01, 20, 26, and 28;
  - 1 is about the federal NTIA instead of NITA (AI Mode, P-NITA-19, second run).
- **Gemini's labels:** in both of its runs, Gemini labels 78 of 88 single-source citations of `nita.illinois.gov` “Regional Transportation Authority”, although the page titles and `og:site_name` say NITA ([site-name check](../step2c-repeat/nita-site-name-check.txt)).

### PDF titles stored in the file

- **Linked PDFs ([Step 2 part A](../../2026-11-30/step2a/README.md#pdf-documents-linked-from-the-test-pages)):**
  - 63 of the 91 linked PDFs have no stored title.
  - 20 have a title or author that names the RTA.
  - 10 slide decks are titled “Meeting of the RTA Board of Directors April 21, 2022”. Seven of them are NITA decks from 2026-09-10 to 2026-11-12, and the November 12 board deck was rechecked on 2026-12-01.
- **Platforms show the stored title:** Google AI Mode cites `RTA-Reduced-Fare-Brochure-Website.pdf` for P-NITA-09 and P-NITA-29 with the label “RTA Reduced Fare Brochure”, which is the title stored in the file. Its stored author is “Regional Transportation Authority (RTA)”.
  - This PDF is a former RTA rider brochure that is still served from `nita.illinois.gov` but not linked from the current rider pages. Step 3 part C covers it.
- **Employer guide:** the My Transit Benefit employer guide (`NITA-TBP-Set-Up-Guide-mk-v2.pdf`) has no stored title.

### NITA blog feed

- **Feed content:**
  - `https://nita.illinois.gov/blog/rss` still has the channel title “RTA”. Its channel description is the same mission statement used in the markup.
  - It lists 24 blog posts with shortened excerpts, and no press releases.
- **Not discoverable:** no page tested links to the feed or declares it with an autodiscovery tag: the homepage, Blog, and News on 2026-12-01, and the 27 pages tested on 2026-11-30.

### Sitemaps and dates

- **Sitemaps:** the sitemaps list every page with a `lastmod` date, and no PDFs (Step 2 part A). Their issues are covered by `SEO-NITA-007` and `SEO-NITA-015`.
- **Dates:** pages have no date meta tags, but the JSON-LD holds `datePublished` and `dateModified`. `SEO-NITA-016` covers the page types that should carry them.
- No GEO finding is added for these.

## Limits

- **Signals, not outcomes:** markup, feeds, and PDF titles are signals that platforms may or may not use. No change is guaranteed to alter how a platform names or describes NITA.
- **Gemini's labels:** where they come from cannot be verified from public tests.
- **PDF sample:** PDF titles were checked for the 91 PDFs linked from the test pages, plus the four files in [`machine-readable-check.txt`](machine-readable-check.txt).
