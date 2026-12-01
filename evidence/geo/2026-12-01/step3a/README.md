# GEO Step 3 part A — content accessibility for AI systems (2026-12-01)

This folder supports Step 3 part A of the [GEO work plan](../../../../docs/audit/04-geo/geo-audit-plan.md#step-3--assess-interpretation-authority-and-opportunities): barriers that may keep AI crawlers and retrieval systems from reading NITA and My Transit Benefit content. It rechecks the barriers found in [Step 2 part A](../../2026-11-30/step2a/README.md) and links them to the [platform answer sample](../step2c-scoring/README.md). The findings are in the GEO reports for [nita.illinois.gov](../../../../docs/audit/04-geo/nita-illinois-gov.md) and [mytransitbenefit.com](../../../../docs/audit/04-geo/mytransitbenefit-com.md).

## Conditions

- **Date:** 2026-12-01, 15:24 to 15:30 UTC.
- **Connection:** a US connection with a Chicago, Illinois IP address; the same connection as [Step 2 part C](../step2c-repeat/connection.txt).
- **Tools:** curl 8.7.1, poppler `pdfinfo` and `pdftotext` 24.11.0, and Python 3 scripts that use only the standard library.

## Files

| File | Content |
| --- | --- |
| `recheck.py`, `recheck-results.csv` | 65 requests: 5 URLs, each with the default curl request and the 12 crawler user agents of Step 2 part A |
| `portal-links-check.txt` | How three NITA rider pages link the fare portal, and where each portal address leads |
| `portal_names.py`, `portal-names.csv` | How the 157 scored answers name the fare portal |
| `scanned-pdfs-check.txt` | The two scanned PDFs: response, redirect, pages, extractable text, and the links to them |

## Results

### Services on other hosts (recheck)

[`recheck-results.csv`](recheck-results.csv), 15:24 to 15:26 UTC. The results match Step 2 part A.

- **NITA Fare Programs portal (`fares.nita.illinois.gov`):**
  - `GPTBot`, `PerplexityBot`, `ClaudeBot`, and `CCBot` receive Cloudflare's `403` “Your request was blocked.”
  - The other 8 user agents and the default curl request receive the `403` challenge page “Just a moment...”.
- **NITA Data Hub (`datahub.nita.illinois.gov`), home page and `robots.txt`:**
  - 11 of 13 user agents receive CloudFront's `403` “ERROR: The request could not be satisfied”, including `Googlebot` and `bingbot`.
  - `Perplexity-User` and `Claude-SearchBot` receive `200`.
- **My Transit Benefit account portals:** `employer.mytransitbenefit.com` and `employee.mytransitbenefit.com` return `200` to all 13 user agents. Platform answers cite both portals.

### How NITA pages link the fare portal

[`portal-links-check.txt`](portal-links-check.txt):
- **Discounted Fare and Ride Free Programs:** 8 links to the portal, all with the address `http://getaccess.org/`. Six use the text “NITA Fare Programs Portal”, one “Apply now”, and one “new online portal”. The portal's own host name, `fares.nita.illinois.gov`, does not appear anywhere in the page's HTML.
- **Access Program:** 3 links, with the text and address “GetAccess.org”.
- **Accessible transit:** one link whose visible text is “https://fares.RTAChicago.org”. Its address is an Outlook Safe Links URL that wraps `fares.rtachicago.org` (`SEO-NITA-026`).
- **Redirects:** `getaccess.org` (HTTP and HTTPS) and `fares.rtachicago.org` each redirect with a `302` to `fares.nita.illinois.gov`. That host returns `403` to curl.

AEO already recorded these names as a consistency issue (`AEO-NITA-008`). This check adds what a machine reader sees: the website never gives the portal's current address in text or in a direct link, and the portal itself cannot be fetched without a browser.

### How the answers name the fare portal

[`portal-names.csv`](portal-names.csv): 25 of the 157 scored answers name the online portal.
- **16 use only a former RTA name or address**, such as `fares.rtachicago.org`, “RTA Fare Programs Portal”, or “portal oficial de la RTA”: ChatGPT 5, Gemini 6, and Google AI Mode 5.
- **8 use only a NITA name**, such as “NITA Fare Programs Portal” or `fares.nita.illinois.gov`.
- **1 uses both.**

Citations of the portal:
- ChatGPT cites `fares.rtachicago.org` as a source in 6 answers (P-NITA-09, 10, 11 twice, and 23 twice).
- Perplexity cites `fares.nita.illinois.gov/rta/welcome` once.
- Gemini and AI Mode cite neither address.

### Scanned PDFs

[`scanned-pdfs-check.txt`](scanned-pdfs-check.txt), 15:27 UTC.
- **Still served:** both files found in Step 2 part A are still linked and served.
- **Redirect:** each link redirects once to an HTTP address under `/uploads/files/general/Drupal-Old/` (`SEO-NITA-004`).
- **No text:** both have no extractable text.

| PDF | Linked from | Pages | Extractable text | Producer |
| --- | --- | --- | --- | --- |
| `16-RTA Board By-Laws.pdf` | [About NITA](https://nita.illinois.gov/about-nita) (“by-laws”) | 17 | none | Xerox WorkCentre 5645 |
| `Title VI Complaint Form.pdf` | [Contact](https://nita.illinois.gov/contact) (“NITA Title VI Complaint Form”) | 2 | none | KONICA MINOLTA bizhub C454e |

### Checks with no new issue

- **The two main websites:**
  - Crawler user agents receive the same content as a plain request.
  - `robots.txt` has no AI crawler rules.
  - Raw and rendered HTML match (Step 2 part A). Text inside tabbed sections is in the raw HTML, even though keyboard users cannot open the tabs (`A11Y-NITA-019`).
- **Translations:** they exist only in the browser (`SEO-NITA-021`). The Spanish and Polish prompts were answered from English pages, and the answers were correct. No GEO finding is added; `SEO-NITA-021` covers the fix.
- **Safe Links URLs:** these hide the destination from machine readers as well as from users (`SEO-NITA-026`). The fare portal link on Accessible transit is one of them; it is covered in `GEO-NITA-001`.

## Limits

- **Borrowed user agents:** requests that borrow a crawler's user agent do not come from that crawler's IP addresses. A block shows that a rule matches the request. It does not prove that the real crawler is refused, and a success does not prove it is allowed.
- **No server or firewall logs:** which crawlers actually reach the fare portal and the data hub is **Not verifiable in public scope**.
- **Correlation, not cause:** platforms naming the portal by its former address is consistent with the portal being closed to crawlers and unnamed on the website. It does not prove that this is the cause.
