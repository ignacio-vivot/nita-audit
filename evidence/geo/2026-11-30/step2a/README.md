# GEO Step 2 part A — AI crawler access and machine-readable inventory (2026-11-30)

This folder holds the evidence for Step 2 part A of the [GEO work plan](../../../../docs/audit/04-geo/geo-audit-plan.md#step-2--collect-access-entity-and-answer-evidence):
- whether AI crawlers can reach the two websites: `robots.txt` rules and server responses to the published AI crawler user agents;
- which machine-readable sources the websites offer: sitemaps, feeds, JSON-LD, emerging files such as `llms.txt`, and PDF documents, including whether their text can be extracted.

It records evidence only. Findings are written in Step 3 part A (content accessibility for AI systems) and Step 3 part B (machine-readable information). Results are summarized in the [GEO review matrix](../../../../docs/audit/04-geo/geo-review-matrix.md).

## Conditions

- **Date:** 2026-11-30, between 17:06 and 17:23 UTC.
- **Connection:** a US connection with a Chicago, Illinois IP address, for both curl and the built-in browser ([`connection.txt`](connection.txt)).
- **Tools:** curl 8.7.1, poppler `pdfinfo` and `pdftotext` 24.11.0, and Python 3 scripts that use only the standard library. The built-in browser was used only for the data hub's home page and `robots.txt`, and to read the Bing crawler documentation.
- **Pacing:** requests to the same host were spaced 0.3 to 2 seconds apart.

## Pages and user agents tested

[`test-urls.txt`](test-urls.txt) lists 32 URLs:
- the 20 SEO sample pages (16 NITA, 4 My Transit Benefit);
- the 7 further NITA pages cited as official sources in the [GEO fact sheet](../../2026-11-26/fact-sheet.csv): About NITA, Board of Directors, Meeting Materials, FOIA, People Over Parking Act, Contact, and the Ride Safe app;
- the employer set-up guide PDF on My Transit Benefit;
- the `robots.txt` file and sitemap index of each website.

[`user-agents.tsv`](user-agents.tsv) lists 12 crawler user agents and the documentation page each comes from. The pages were fetched on 2026-11-30 at 17:06 UTC; the Bing page was read in the built-in browser.

| Operator | User agents tested | String used |
| --- | --- | --- |
| OpenAI | `GPTBot`, `OAI-SearchBot`, `ChatGPT-User` | Published example strings |
| Perplexity | `PerplexityBot`, `Perplexity-User` | Published example strings |
| Anthropic | `ClaudeBot`, `Claude-User`, `Claude-SearchBot` | Built from the published tokens, because Anthropic's page lists tokens, not full strings |
| Google | `Googlebot` | Published string |
| Microsoft | `bingbot` | Published string without a browser version |
| Common Crawl | `CCBot` | Published string |
| Apple | `Applebot` | Published desktop string |

`Google-Extended` and `Applebot-Extended` are `robots.txt` control tokens, not user agents that send requests. They are checked only in the `robots.txt` evaluation.

**Limit of the method:** a request that borrows a crawler's user agent does not come from that crawler's published IP addresses. A block therefore shows that a rule matches the user agent or the request. A success does not prove that the real crawler is allowed. A service that verifies crawlers by IP address may also treat the real crawler differently from these tests.

## Results — the two websites

### `robots.txt`

[`robots-check.txt`](robots-check.txt):
- The live files of both websites are identical to the SEO copies of 2026-11-19 ([NITA](../../../public-technical/2026-11-19/nita-robots.txt), [My Transit Benefit](../../../public-technical/2026-11-19/mytransitbenefit-robots.txt)).
- Each file has one `User-agent: *` group that disallows `/cpresources/`, `/vendor/`, `/.env`, and `/cache/`, and declares its sitemap index. Neither file has a rule for any AI crawler.
- `http://nita.illinois.gov/robots.txt` is also served over HTTP without a redirect, as all NITA pages are (`SEO-NITA-003`). `www.nita.illinois.gov` redirects to `nita.illinois.gov`. Both My Transit Benefit variants redirect to `https://www.mytransitbenefit.com/robots.txt`.

[`robots_eval.py`](robots_eval.py) checked the live files with Python's `urllib.robotparser` for 14 tokens (the 12 user agents plus `Google-Extended` and `Applebot-Extended`) on the 30 test URLs of the two websites ([`robots-ai-tokens.csv`](robots-ai-tokens.csv)):
- All 420 combinations are allowed.
- The four disallowed directories of each website, added as control rows, are disallowed for every token.

### Server responses to AI crawler user agents

[`ua_access_test.py`](ua_access_test.py) requested each of the 32 URLs with the default curl user agent and with each of the 12 crawler user agents: 416 requests from 17:08:39 to 17:19:57 UTC ([`ua-access-results.csv`](ua-access-results.csv)). Results:
- **All 416 requests returned `200`** from `nginx`, with no redirect.
- **Every crawler user agent received the same content as the default request** on all 32 URLs.
  - For HTML, the comparison uses a hash of the visible text, because the CMS writes a new form token into every response. The title, H1, and canonical were also recorded.
  - For the PDF and the text and XML files, it uses a hash of the raw body.
- **No robots restrictions.** HTML pages return `X-Robots-Tag: all` and `<meta name="robots" content="all">`. The two sitemap indexes return `X-Robots-Tag: noindex`, which applies to the index file itself, not to the pages it lists. `robots.txt` and the PDF have no `X-Robots-Tag`.

Earlier SEO evidence also applies to crawlers that do not run JavaScript, as many AI crawlers do not:
- the raw and rendered HTML of the 20 sample pages match ([`rendered-review/`](../../../public-technical/2026-11-24/rendered-review/README.md));
- translations exist only in the browser (`SEO-NITA-021`).

### Emerging files and feeds

[`well-known-files.tsv`](well-known-files.tsv) records 13 common paths on each website:
- **No `llms.txt` or `llms-full.txt`** on either website, and no `ai.txt` at the root or in `/.well-known/`. All return `404`. This is recorded as an observation only: `llms.txt` is not an established standard, and the platforms tested have not confirmed that they use it.
- **NITA has an RSS feed at `https://nita.illinois.gov/blog/rss`** ([`nita-blog-rss.xml`](nita-blog-rss.xml), [headers](nita-blog-rss-headers.txt)). It is not linked from any of the 27 HTML test pages: none has a `<link rel="alternate" type="application/rss+xml">` element or any link to `/blog/rss` ([`pages-inventory.csv`](pages-inventory.csv)). No other feed path answered on either website. The feed:
  - has the channel title `RTA` and the channel description “Committed to achieving a vision of safe, reliable, accessible public transportation that connects people to opportunity, advances equity, and combats climate change for the six counties of Northeastern Illinois.”;
  - lists the 24 most recent blog posts, from 2026-06-01 (“RTA adopts Human Services Transportation Plan (HSTP) to improve transportation access for all”) to 2026-11-19 (“NITA launches Ride Safe, one safety incident reporting app and text number for CTA, Metra, and Pace riders”);
  - gives each post a title, link, date, author, and a shortened excerpt of about 400 characters that ends in “…”;
  - does not include press releases.
- **My Transit Benefit has no feed** at any of the paths checked.

### XML sitemaps

[`sitemaps-summary.txt`](sitemaps-summary.txt) compares the live sitemaps with the SEO copies of 2026-11-20:
- **NITA:** the index lists 5 sitemaps with 1,291 URLs in all.
  - 790 blog posts, in two files;
  - 421 press releases, one more than on 2026-11-20;
  - 75 pages;
  - 5 news categories.
- **My Transit Benefit:** 5 pages.
- Every URL has a `lastmod` date. No sitemap lists PDF files or `hreflang` alternates. The sitemaps' own issues are covered by `SEO-NITA-007` and `SEO-NITA-015`.

### JSON-LD and page signals

[`page_inventory.py`](page_inventory.py) read the 27 HTML test pages ([`pages-inventory.csv`](pages-inventory.csv)):
- **Same JSON-LD template as the SEO review found** on 2026-11-20 (`SEO-NITA-016`, `SEO-MTB-004`), now confirmed on the 7 fact-sheet pages as well:
  - **NITA:** one block per page, with a `WebSite` node, two `GovernmentOrganization` nodes named “Northern Illinois Transit Authority” (one with `website@nita.illinois.gov`), and a `BreadcrumbList`. There is no `sameAs`.
  - **My Transit Benefit:** two `LocalBusiness` nodes, one named “Northern Illinois Transportation Authority” and one named “Northern Illinois Transit Authority”, both with `webadmin@rtachicago.org`.
- **No date meta tags.** No page has `article:published_time` or `article:modified_time` meta tags, including the blog post and the press release.
- **Language:** every page declares `lang="en"`. There are no `hreflang` links (`SEO-NITA-021`).

### PDF documents linked from the test pages

[`pdf-links.csv`](pdf-links.csv) lists 99 PDF links (97 unique PDFs) on the 27 HTML test pages, with the raw `href` and link text. [`pdf-status.tsv`](pdf-status.tsv) records the response to each unique PDF.

**91 PDFs on the two websites returned `200`:** 90 on NITA and the employer guide on My Transit Benefit. They were downloaded between 17:17 and 17:21 UTC, 142 MB and 2,012 pages in all. The files are not kept in the repository; their SHA-256 prefixes are in [`pdf-text-check.csv`](pdf-text-check.csv).

**6 PDFs on other hosts returned `403` to curl:**
- 3 on `datahub.nita.illinois.gov`;
- 2 on `rtams.org` and `www.rtams.org`, which redirect to the data hub;
- the NITA Act on `ilga.gov`, a third-party website not tested further.

[`pdf_text_check.py`](pdf_text_check.py) ran `pdfinfo` and `pdftotext` on the 91 files ([`pdf-text-check.csv`](pdf-text-check.csv)). A page counts as without text when it yields fewer than 20 characters.

**89 of the 91 PDFs have extractable text.** Two are scanned images with no text layer and no fonts (`pdfimages` lists one page image per page):

| PDF | Linked from | Link text | Pages | Produced by (PDF metadata) |
| --- | --- | --- | --- | --- |
| [16-RTA Board By-Laws.pdf](https://nita.illinois.gov/sites/default/files/documents/aboutus/16-RTA%20Board%20By-Laws.pdf) | [About NITA](https://nita.illinois.gov/about-nita) | “by-laws” | 17 | Xerox WorkCentre 5645 |
| [Title VI Complaint Form.pdf](https://nita.illinois.gov/sites/default/files/documents/aboutus/Title%20VI%20Complaint%20Form.pdf) | [Contact](https://nita.illinois.gov/contact) | “NITA Title VI Complaint Form” | 2 | 16th Floor Mailroom COLOR Copier |

**20 more PDFs have some pages without text:**
- 18 board and committee slide decks, with between 3 and 31 such pages each. The July 16 and June 1, 2026 RTA board decks have 31 of 55 and 26 of 35 such pages.
- The 2016 customer satisfaction study (5 of 121 pages).
- The proposed 2027 budget book (3 of 300 pages, the cover and divider pages that the accessibility review also found).

**Document title stored in the file:**
- 63 of the 91 PDFs have no title in their metadata.
- 20 have a title or author naming the RTA: 16 board and committee slide decks, the permit replacement application, and three RTA customer satisfaction studies.

Ten slide decks on [Meeting Materials](https://nita.illinois.gov/about-nita/boards-and-committees/meeting-materials) carry the title “Meeting of the RTA Board of Directors April 21, 2022”. Seven of them are NITA board or committee decks presented from 2026-09-10 to 2026-11-12. Each is linked with the text “Slides”.

| PDF (linked as “Slides”) | Title stored in the file |
| --- | --- |
| [November-12-2026-NITA-Board-Slide-Deck2.pdf](https://nita.illinois.gov/uploads/files/meeting-materials/Board-Meetings/2026/November/November-12-2026-NITA-Board-Slide-Deck2.pdf) | Meeting of the RTA Board of Directors April 21, 2022 |
| [NITA-Safety-11-06-26-Slide-Deck.pdf](https://nita.illinois.gov/uploads/files/meeting-materials/Safety-Committee/11.06.26-Meeting/NITA-Safety-11-06-26-Slide-Deck.pdf) | Meeting of the RTA Board of Directors April 21, 2022 |
| [Finance-comm-presentation-20261103.pdf](https://nita.illinois.gov/uploads/files/meeting-materials/Finance-and-Audit-Committee/November-5-2026/Finance-comm-presentation-20261103.pdf) | Meeting of the RTA Board of Directors April 21, 2022 |
| [NITA-Committee-on-Governance-and-Bylaws-11-04-26.pdf](https://nita.illinois.gov/uploads/files/meeting-materials/Govenance-Committee/November-4/NITA-Committee-on-Governance-and-Bylaws-11-04-26.pdf) | Meeting of the RTA Board of Directors April 21, 2022 |
| [October-15-2026-NITA-Board-Slide-Deck.pdf](https://nita.illinois.gov/uploads/files/meeting-materials/Board-Meetings/2026/October/October-15-2026-NITA-Board-Slide-Deck.pdf) | Meeting of the RTA Board of Directors April 21, 2022 |
| [NITA-Governance-and-Bylaws-10-08-26-Slide-Deck.pdf](https://nita.illinois.gov/uploads/files/meeting-materials/Govenance-Committee/October-8/NITA-Governance-and-Bylaws-10-08-26-Slide-Deck.pdf) | Meeting of the RTA Board of Directors April 21, 2022 |
| [September-10-2026-NITA-Board-Slides.pdf](https://nita.illinois.gov/uploads/files/meeting-materials/Board-Meetings/2026/September/September-10-2026-NITA-Board-Slides.pdf) | Meeting of the RTA Board of Directors April 21, 2022 |
| [Ad-Hoc-Committee-Meeting-08.26.26-FINAL.pdf](https://nita.illinois.gov/uploads/files/meeting-materials/Ad-Hoc-Transition-Committee/082626-Ad-Hoc-Commitee-meeting/Ad-Hoc-Committee-Meeting-08.26.26-FINAL.pdf) | Meeting of the RTA Board of Directors April 21, 2022 |
| [February-19-2026-RTA-Board-Slide-Deck_1.pdf](https://nita.illinois.gov/uploads/files/meeting-materials/Board-Meetings/2026/February/February-19-2026-RTA-Board-Slide-Deck_1.pdf) | Meeting of the RTA Board of Directors April 21, 2022 |
| [January-15-2025-RTA-Board-Slide-Deck.pdf](https://nita.illinois.gov/uploads/files/meeting-materials/Board-Meetings/2026/January/January-15-2025-RTA-Board-Slide-Deck.pdf) | Meeting of the RTA Board of Directors April 21, 2022 |

Six more decks carry another meeting's date in their stored title:
- four (August 20, July 16, June 1, and May 21, 2026) carry “Meeting of the RTA Board of Directors May 21, 2026”;
- the April 16, 2026 deck carries “Meeting of the RTA Board of Directors March 19, 2026”;
- the March 19, 2026 deck carries “March 19 2026 RTA Board Slide Deck”.

The accessibility review checked tagging, language, and fonts for 12 key rider, budget, and employer PDFs ([accessibility Step 2 part E](../../../accessibility/2026-11-30/step2e/README.md)). This check adds text extraction and stored titles for every PDF linked from the GEO test pages. Branding inside the rider PDFs is covered by `AEO-NITA-002`.

## Results — NITA services on other hosts

Two NITA services that the websites link to are on other hosts. They were tested because NITA content depends on them. Each was checked with the same 13 user agents.

### NITA Fare Programs portal (`fares.nita.illinois.gov`)

[`fares-portal-results.csv`](fares-portal-results.csv) and [`fares-portal-gptbot-response.txt`](fares-portal-gptbot-response.txt), 2026-11-30, 17:09 UTC. The portal is served through Cloudflare.
- **Blocked outright:** `GPTBot`, `PerplexityBot`, `ClaudeBot`, and `CCBot` receive `403` with the 25-byte text body “Your request was blocked.”
- **Challenge page:** the other 8 crawler user agents and the default curl request receive `403` with Cloudflare's “Just a moment...” challenge page (`cf-mitigated: challenge`).
- **`robots.txt` is unreachable:** it also returns `403` to curl.
- **In a browser the portal works:** the AEO review opened it in the built-in browser on 2026-11-26 ([`rta-domains-check.txt`](../../../aeo/2026-11-26/step3a/rta-domains-check.txt)). It reads “The Northern Illinois Transit Authority, NITA, replaced the RTA as of September 1, 2026.” This is the only web page found to state that date in its text (fact `F-NITA-02`, `AEO-NITA-005`).

### NITA Data Hub (`datahub.nita.illinois.gov`)

The data hub is the former RTAMS website; `rtams.org` and `www.rtams.org` redirect to it. It is served through Amazon CloudFront. Evidence: [`datahub-results.csv`](datahub-results.csv) (home page, `robots.txt`, and one PDF, 17:15 to 17:16 UTC) and [`datahub-results-rerun.csv`](datahub-results-rerun.csv) (home page, 17:16 to 17:17 UTC, 2 seconds apart).
- **Most user agents are refused:** 11 of the 13 user agents receive a CloudFront `403` page reading “Request blocked.” on all three URLs. They are the default curl request, `Googlebot`, `bingbot`, `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Claude-User`, `CCBot`, and `Applebot`.
- **Two are allowed:** `Perplexity-User` and `Claude-SearchBot` receive `200` from the Apache server behind CloudFront on all three URLs. The repeat run gave the same result.
- **A browser is allowed:** the home page and `robots.txt` load in the built-in browser.
  - The home page is titled “Homepage | NITA” and describes the “NITA Data Hub (Northern Illinois Transit Authority Data Hub)”. Its About link points to `/about-rtams`.
  - Its `robots.txt` ([`datahub-robots.txt`](datahub-robots.txt)) is the default Drupal file. It has a single `User-agent: *` group and no AI crawler rules. It disallows `/search/`, which includes the “Digital Document Library” (`/search/type/resource`) and “Search and Download Data” (`/search/type/dataset`) listings in the main menu.
- **Linked from NITA:** [How the system is working](https://nita.illinois.gov/region/how-system-working) links 12 reports. Five of them are on the data hub or on `rtams.org`: the 2024 regional and modal peer reviews, the 2019–2024 regional and modal trends reports, and the customer satisfaction report linked as “2013”.

Because the WAF rule is not known, these results cannot show whether the real Googlebot, Bingbot, or AI crawlers, coming from their own IP addresses, are refused.

## Files

| File | Content |
| --- | --- |
| `connection.txt` | Connection and tool versions |
| `user-agents.tsv` | The 12 crawler user agents, the curl default, and their sources |
| `test-urls.txt` | The 32 URLs tested |
| `ua_access_test.py`, `ua-access-results.csv` | User-agent test script and the 416 results |
| `robots-check.txt`, `robots_eval.py`, `robots-ai-tokens.csv` | Live `robots.txt` checks and the token evaluation |
| `well-known-files.tsv` | `llms.txt`, `ai.txt`, feed, and sitemap path checks |
| `nita-blog-rss.xml`, `nita-blog-rss-headers.txt` | The NITA blog feed and its response headers |
| `sitemaps-summary.txt` | Live sitemap counts compared with 2026-11-20 |
| `page_inventory.py`, `pages-inventory.csv`, `pdf-links.csv` | Page-level JSON-LD, date, feed, and language signals; every PDF link with its text |
| `pdf-status.tsv`, `pdf_text_check.py`, `pdf-text-check.csv` | PDF responses, text extraction, and stored metadata |
| `fares-portal-results.csv`, `fares-portal-gptbot-response.txt` | Fare portal responses |
| `datahub-results.csv`, `datahub-results-rerun.csv`, `datahub-robots.txt` | Data hub responses and its `robots.txt` |

## Limits

- **Borrowed user agents:** see the limit of the method above.
- **No server logs:** which AI crawlers actually visit, how often, and what they receive is **Not verifiable in public scope**.
- **Sample:** the user-agent test covers 32 URLs, not the whole of either website. The PDF check covers the 91 PDFs linked from the 27 HTML test pages, not every document on the websites.
- **Text extraction:** extractable text shows that a document can be read as text, not that its reading order or tables are correct for every reader.
