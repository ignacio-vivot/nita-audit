# Accessibility Step 2 part B — structure and semantics (2026-11-30)

Landmarks, skip link, page language, titles, headings, tables, form labels and input purpose, link text, accessible name versus visible label, and consistency of navigation on the 28 sample pages (24 NITA, 4 My Transit Benefit). Plan: [accessibility work plan, Step 2 part B](../../../../docs/audit/01-accessibility-ada/accessibility-audit-plan.md#step-2--automated-and-scripted-checks).

## Method

- **Accessibility tree:** [`structure_extract.cjs`](structure_extract.cjs) loads each page in Google Chrome 158.0.8127.88 (Playwright 1.65.1, desktop 1280×800, load event plus 3 seconds) and reads Chrome's computed accessibility tree (DevTools Protocol `Accessibility.getFullAXTree`), which holds the roles and names assistive technologies receive. It joins each node with DOM facts: page region, visibility, `href`, `target`, `autocomplete`, `lang`, header ancestry, and table markup. Output: one JSON file per page in `structure/`, gzipped after extraction (`<page>.json.gz`).
- **Analysis:** [`analyze_structure.py`](analyze_structure.py) writes [`landmarks.csv`](landmarks.csv), [`headings.csv`](headings.csv), [`tables.csv`](tables.csv), [`fields.csv`](fields.csv), [`links-generic.csv`](links-generic.csv), and [`nav-consistency.txt`](nav-consistency.txt).
- **Follow-up checks:**
  - [`aria_snapshots.cjs`](aria_snapshots.cjs) and [`aria_snapshots2.cjs`](aria_snapshots2.cjs) record Playwright `ariaSnapshot` output for the project tables, the budget page tables, the “Learn more” links, and the first Meeting Materials cards ([`aria-snapshots.txt`](aria-snapshots.txt), [`aria-snapshots-2.txt`](aria-snapshots-2.txt)).
  - [`fare_tables.cjs`](fare_tables.cjs) opens every accordion on Paying for your ride and Discounted Fare and Ride Free Programs. Their tables sit inside closed `<details>` elements, so they are absent from the accessibility tree until opened ([`accordion-tables.txt`](accordion-tables.txt)).
  - [`weglot_lang.cjs`](weglot_lang.cjs) switches the language with the Weglot switcher (Spanish on the homepage; Polish and Arabic on Riders) and records `<html lang>` and `dir` ([`weglot-lang.txt`](weglot-lang.txt), screenshots `weglot-*.png`).
  - The footer contact form and the Contact page form were read from the raw HTML with curl on 2026-11-30.

## Results

### Issues confirmed

| Topic | Result | Criteria |
| --- | --- | --- |
| Landmarks and skip link | NITA: on all 24 pages the first `<main>` is inside `<header>` and wraps only the page title and introduction; the rest of the content is outside any landmark. Six pages have more than one `<main>`: homepage 4 (one per carousel slide), Discounted Fare and Ride Free Programs 5, and Access Program, Accessible transit, How to ride, and Paying for your ride 2 each. No page has a skip link; the first focusable element is “Careers”, and 12–14 visible focus stops come before the first `<main>`. My Transit Benefit: no `<main>` on any page, no skip link. | 1.3.1; 2.4.1 (best practice) |
| Footer contact form (every NITA page with the footer form) and Contact page form | The newsletter checkbox has `aria-label="checkbox"` (“Checkbox” on Contact), which replaces its visible label “I would like to receive the NITA Newsletter”; that `<label>` points to `for="exampleCheck87"`, an id that does not exist. Field labels are written `<label>First Name<label>` (never closed), so each field sits inside two nested labels (axe “multiple labels”); the fields get their names from `aria-label`. | 4.1.2, 1.3.1, 2.5.3 |
| Data tables without header markup | Paying for your ride: the three Metra fare tables and the Regional Passes table use ordinary cells with bold text for the header row (the CTA and Pace, Children, and Students tables use `<th>`). Access to Transit (22 rows) and Community Planning (11 rows) project tables: same pattern. | 1.3.1 |
| Meeting Materials headings | 152 headings: 1 H1, 146 H2, 5 H3. The H2s are 29 meeting dates, 29 meeting types, and 84 link labels inside links (“Agenda” 29, “Minutes” 20, “Slides” 19, “Watch” 16), all at the same level. | 1.3.1, 2.4.6 |
| Heading structure on other pages | Secondary blocks as a second or third H1 on 8 NITA pages (for example “Recent Blog Posts”, “Related Articles”, “Newsletter”, “Disclaimer”, “Three ways to get involved today”); full sentences marked as headings (About NITA, Communities, Contact); empty H2 on Community Planning and How to ride; H2 to H5 on Contact. My Transit Benefit: slogan subtitles as H3 directly under the H1 on three pages; “Login” as a second H1 on Employees. | 1.3.1, 2.4.6 |
| Input purpose | No personal-data field on either website has an `autocomplete` attribute: NITA footer form (first name, last name, email, home phone) on every page, Contact page form (also address, city, state, ZIP), budget comment form (first name, last name, email, city), newsletter sign-up (email, first name, last name); My Transit Benefit contact form (first name, last name, email, phone, company). | 1.3.5 |
| Link text | My Transit Benefit homepage: four “Learn More” links to four destinations; the card text next to them is not in the same paragraph, list item, or heading, so the purpose is not programmatically tied to the link. NITA “Learn more” links follow an H2 that names the topic (heading context, WCAG technique H80); Meeting Materials link labels follow the meeting's date and type headings. | 2.4.4 |

### No issue observed (within the sample)

- **Page language (3.1.1):** `lang="en"` on all 28 pages. After a Weglot language change, `<html lang>` updates (`es`, `pl`, `ar`) and the switcher's name is translated. The language options carry their own `lang`. `dir` stays empty in Arabic (already `UX-NITA-006`), and the untranslated homepage slide stays in English inside a page marked `es` (`UX-NITA-002`); see the matrix for how these are treated.
- **Language of parts (3.1.2):** no unmarked passage in another language found by a word-pattern search of the page text; links to Spanish documents are English link text.
- **Consistent navigation (3.2.3):** the NITA global navigation has the same 95 links in the same order on all 24 pages; the footer is the same except that three pages without the footer form lack its two reCAPTCHA links. My Transit Benefit navigation and footer are identical on all four pages.
- **Label in name (2.5.3):** the only mismatches are the newsletter button (`A11Y-NITA-005`) and the footer checkbox (above).
- **Page titles (2.4.2):** every page has a title; descriptiveness is covered by `SEO-NITA-001`, `SEO-NITA-010`, and `SEO-NITA-011`.

## Limits

- Desktop width only; the mobile menu's structure is checked in Step 3 part A.
- The accessibility tree is Chrome's; other browsers and screen readers may expose the same markup differently (checked with VoiceOver in Step 3 part D).
- Language-of-parts detection is a word-pattern heuristic on visible text.
