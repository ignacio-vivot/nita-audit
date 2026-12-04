# User Experience (UX) — mytransitbenefit.com

## Assessment scope

- **Website:** [mytransitbenefit.com](https://www.mytransitbenefit.com/)
- **Review date:** 2026-11-29 to 2026-12-03
- **Pages, templates, or journeys reviewed:** All 4 known pages, full heuristic pass (desktop, 360×740 mobile; selected widths 500 to 1024 px for the hero-caption defect) — Homepage (`/`), I'm an Employer (`/employers`), I'm an Employee (`/employees`), Behind the Benefits (`/behind-the-benefits`)
- **Methods and tools:** Manual heuristic walkthrough (Nielsen's 10 usability heuristics) in a desktop browser and at 360×740 mobile (Chrome DevTools device emulation); DOM/network inspection for the hero-caption and map-embed defects; live interaction testing of both savings calculators; a check of every navigation link and call to action, including the public landing pages of the two account portals (2026-12-03). Evidence collection and analysis were AI-assisted; the audit team reviewed each result and the final report.

## Summary

The review found six issues: one High, three Medium, and two Low; none is Critical. Both savings calculators update as values are entered, and the navigation, forms, and footer are consistent across the four pages. The issues:

- **No translated version ([`UX-MTB-005`](#website-has-no-language-switcher-at-all-unlike-nitaillinoisgov)):** the website has no language switcher, unlike nita.illinois.gov, which offers seven languages.
- **Layout at mobile and mid widths:** the Employers map is hidden behind its description panel at mobile width ([`UX-MTB-001`](#the-employers-map-is-hidden-behind-its-description-panel-at-mobile-width)), and the hero caption becomes unreadable at some widths on three pages ([`UX-MTB-002`](#homepage-hero-caption-becomes-unreadable-at-a-mid-width-range-861-to-1023-px)).
- **Content accuracy:** the Employee Savings Calculator shows a lower tax rate and smaller savings for a higher income bracket ([`UX-MTB-003`](#employee-savings-calculator-shows-a-lower-tax-rate-and-smaller-savings-for-a-higher-income-bracket)), and the prepaid card mixes the RTA and NITA names ([`UX-MTB-004`](#prepaid-card-product-mixes-rta-and-nita-branding-including-within-the-same-sentence)).
- **Path to enroll ([`UX-MTB-006`](#new-employers-and-employees-can-reach-registration-only-through-buttons-labeled-login)):** the homepage says “Enroll Now and Save”, but new employers and employees can register only through buttons labeled “Login”.

The layout fixes are technical; the calculator rates, the card wording, and the registration links need confirmation from the program team, and adding translation needs a decision by NITA. Recommendations are classified in “Recommendation types and confirmations” below and sequenced in the [roadmap](../06-recommendations-and-roadmap.md).

### Findings at a glance

Findings are listed in report order: by priority, then by user or business impact. IDs are stable references assigned when each finding was created, so they are not consecutive.

| ID | Finding | Priority | Complexity |
| --- | --- | --- | --- |
| [`UX-MTB-005`](#website-has-no-language-switcher-at-all-unlike-nitaillinoisgov) | Website has no language switcher at all, unlike nita.illinois.gov | High | High |
| [`UX-MTB-001`](#the-employers-map-is-hidden-behind-its-description-panel-at-mobile-width) | The Employers map is hidden behind its description panel at mobile width | Medium | Low |
| [`UX-MTB-002`](#homepage-hero-caption-becomes-unreadable-at-a-mid-width-range-861-to-1023-px) | Homepage hero caption becomes unreadable at a mid-width range (861 to 1023 px) | Medium | Low |
| [`UX-MTB-003`](#employee-savings-calculator-shows-a-lower-tax-rate-and-smaller-savings-for-a-higher-income-bracket) | Employee Savings Calculator shows a lower tax rate and smaller savings for a higher income bracket | Medium | Low |
| [`UX-MTB-006`](#new-employers-and-employees-can-reach-registration-only-through-buttons-labeled-login) | New employers and employees can reach registration only through buttons labeled “Login” | Low | Low |
| [`UX-MTB-004`](#prepaid-card-product-mixes-rta-and-nita-branding-including-within-the-same-sentence) | Prepaid card product mixes “RTA” and “NITA” branding, including within the same sentence | Low | Low |

## Coverage

**Pages and widths reviewed.** All four public pages (homepage, I'm an Employer, I'm an Employee, and Behind the Benefits) were reviewed against Nielsen's 10 usability heuristics at desktop width and at 360×740, with widths from 500 to 1024 px checked for the hero caption. Both savings calculators were tested with live input. On 2026-12-03, every navigation link and call to action was followed, including the public landing pages of the employer and employee portals.

**Areas checked.** All eight UX areas in the agreed scope were checked:

| Area | Result |
| --- | --- |
| Navigation structure and information architecture | No issue observed |
| Visual hierarchy and content presentation | [`UX-MTB-002`](#homepage-hero-caption-becomes-unreadable-at-a-mid-width-range-861-to-1023-px) |
| User journeys and clarity of key actions | [`UX-MTB-001`](#the-employers-map-is-hidden-behind-its-description-panel-at-mobile-width), [`003`](#employee-savings-calculator-shows-a-lower-tax-rate-and-smaller-savings-for-a-higher-income-bracket), [`006`](#new-employers-and-employees-can-reach-registration-only-through-buttons-labeled-login) |
| Mobile responsiveness and usability | [`UX-MTB-001`](#the-employers-map-is-hidden-behind-its-description-panel-at-mobile-width), [`002`](#homepage-hero-caption-becomes-unreadable-at-a-mid-width-range-861-to-1023-px) |
| Consistency across pages and interface elements | [`UX-MTB-004`](#prepaid-card-product-mixes-rta-and-nita-branding-including-within-the-same-sentence) |
| Calls to action and user engagement opportunities | [`UX-MTB-006`](#new-employers-and-employees-can-reach-registration-only-through-buttons-labeled-login) |
| Content readability and accessibility, including translated versions | [`UX-MTB-004`](#prepaid-card-product-mixes-rta-and-nita-branding-including-within-the-same-sentence), [`005`](#website-has-no-language-switcher-at-all-unlike-nitaillinoisgov) |
| Friction points and usability improvements | Every finding names the friction observed and a practical improvement |

**Not verifiable with public access.** Task completion and user sentiment require analytics or research with users, which are outside the agreed scope. Beyond their public landing pages, the employer and employee account portals require sign-in and were not reviewed.

## Findings

Ordered by priority, then by user or business impact.

### Website has no language switcher at all, unlike nita.illinois.gov

- **Finding ID:** UX-MTB-005
- **Page or component:** Website-wide (shared header component, all 4 known pages)
- **Priority:** High
- **Evidence:** Observed on 2026-11-29. Checked the DOM for any translation mechanism: no Weglot script (the tool nita.illinois.gov uses), no `[hreflang]` links, no visible language-selector element anywhere in the header, footer, or page content, and `<html lang="en">` with no alternate-language version at any URL. This is the same NITA agency's own benefits program, aimed at employers and employees across the same six-county region that nita.illinois.gov explicitly serves in 7 languages (Spanish, Polish, Arabic, Chinese Simplified, Tagalog, Urdu, Gujarati) — noted as a strength in the nita.illinois.gov UX report.
- **Impact:** An employee whose employer offers this pre-tax transit benefit, but who does not read English comfortably, has no way to learn what the program is, how much they could save, or how to ask their employer to enroll — the entire informational and sign-up website is a single-language barrier to a benefit that could meaningfully reduce their commuting costs. This is a larger gap than a translation-quality issue found elsewhere in this audit (for example [`UX-NITA-001`](nita-illinois-gov.md#hero-carousel-text-overlaps-itself-and-on-page-controls-in-translated-languages)-`006`): there, the content exists in multiple languages with defects; here, there is no non-English version at all.
- **Recommendation:** Evaluate adding the same translation mechanism nita.illinois.gov uses (or an equivalent) to mytransitbenefit.com, prioritized by the languages most common among the region's workforce. At minimum, confirm with NITA whether this is an intentional scope decision (for example, employer-facing content assumed English-fluent) or an oversight, since the employee-facing pages (`/employees`, the homepage) serve the same multilingual population as nita.illinois.gov.
- **Implementation complexity:** High (adding a sitewide translation layer, or integrating an existing one, to a second website)

### The Employers map is hidden behind its description panel at mobile width

- **Finding ID:** UX-MTB-001
- **Page or component:** [I'm an Employer](https://www.mytransitbenefit.com/employers), “Transit Benefit Fare Program” map embed, an ArcGIS Instant App below “New law requires employers to offer transit benefits”
- **Priority:** Medium
- **Evidence:** First observed on 2026-11-29 at 375×812 ([screenshot](../../../evidence/ux/mytransitbenefit-com/2026-11-29/employers-map-widget-text-bleed-mobile.jpg)), and rechecked on 2026-12-04 at 375×812 and 1280×800 ([recheck notes](../../../evidence/ux/mytransitbenefit-com/2026-12-04/README.md)):
  - The embed's height is set to 80% of its width, so at 375 px it measures 327×262 px.
  - At that size the map app loads, with its header and its “Find address or place” search box, but its description panel fills the whole embed and the map is not visible. The search box sits on top of the panel's text, and no close control is visible ([screenshot](../../../evidence/ux/mytransitbenefit-com/2026-12-04/employers-map-embed-375px-description-panel.jpg)).
  - The text in the panel is the app's own description, not the page's paragraph. It reads “inside the six-county RTA region will be required to offer employees this program. See if your employer qualifies using this map.”, while the page says “six-county NITA region”.
  - Opened on its own at 375×812, the same app shows the map, with the description in a panel at the bottom that has a close button ([screenshot](../../../evidence/ux/mytransitbenefit-com/2026-12-04/arcgis-app-standalone-375x812.jpg)).
  - At 1280×800 the embed measures 1217×974 px and the map is visible, with the description in a small box in a corner ([screenshot](../../../evidence/ux/mytransitbenefit-com/2026-12-04/employers-map-embed-1280px.jpg)).
- **Impact:** An employer who opens the page on a phone to check whether their business is covered by the law cannot see the map the page offers for that purpose (“See if your employer qualifies using this map”). They see only overlapping text and a search box, and the text still names the RTA.
- **Recommendation:** Give the map a taller embed at mobile widths, for example a minimum height of 480 px instead of a height set to 80% of the width, or show a static map image on small screens with an “Open the interactive map” link to the full-screen app. Test the result at 360 and 375 px. Ask the map's owner to update the app description, which still says “six-county RTA region”. A click-to-load preview also removes the map's weight from the initial page load ([`SEO-MTB-006`](../02-seo/mytransitbenefit-com.md#pages-load-slowly-on-mobile-because-images-are-oversized-and-not-cached)).
- **Implementation complexity:** Low

### Homepage hero caption becomes unreadable at a mid-width range (861 to 1023 px)

- **Finding ID:** UX-MTB-002
- **Page or component:** Shared hero-photo-caption component — confirmed on 3 of this website's 4 known pages: `https://www.mytransitbenefit.com/` (homepage, caption “Discover the Future of Commuting in Chicagoland!”), `https://www.mytransitbenefit.com/employers` (“Commuting Made Easy for Your Employees!”), and `https://www.mytransitbenefit.com/employees` (“Simplify Your Commute and Save Big!”); Behind the Benefits does not use this component
- **Priority:** Medium
- **Evidence:** Confirmed via DOM: the caption (white text, transparent background) is only readable inside the hero's dark band. The band's height grows at `md`/`lg` breakpoints, but the caption's vertical offset only has `mt-[150px] lg:mt-[275px]` — no `md:` value — so between those breakpoints the band has grown but the caption hasn't moved, pushing it below the band into the page's light background. On the homepage, this breaks between **862px and 1023px**. Screenshots: [`home-caption-visible-859px.webp`](../../../evidence/ux/mytransitbenefit-com/2026-11-29/home-caption-visible-859px.webp) (readable), [`home-caption-invisible-919px.webp`](../../../evidence/ux/mytransitbenefit-com/2026-11-29/home-caption-invisible-919px.webp), [`home-caption-invisible-960px-reproduced.jpg`](../../../evidence/ux/mytransitbenefit-com/2026-11-29/home-caption-invisible-960px-reproduced.jpg).

  **Also confirmed on `/employers`** (different range, **531 to 767 px**, because its longer two-line caption needs more space) and **also observed on `/employees`** (75px overflow at 650px) — confirming the defect is driven by caption length against the same missing breakpoint, not a one-page fluke. Screenshot: [`employers-caption-overlap-reviewer.png`](../../../evidence/ux/mytransitbenefit-com/2026-11-29/employers-caption-overlap-reviewer.png).
- **Impact:** A visitor browsing the homepage at a very common range of in-between window widths sees a caption that is present in the markup but effectively invisible — white text on a near-white background — directly below the website's main hero photo, the first thing most visitors see. It doesn't block any task, but it's a visible polish defect on the homepage, in a width range wide enough to affect a meaningful share of real desktop and tablet traffic.
- **Recommendation:** Add the missing `md:mt-[...]` value to the caption's offset so it tracks the same breakpoints as the photo container's height (for example `mt-[150px] md:mt-[220px] lg:mt-[275px]`, tuned to keep the caption inside the dark band at every breakpoint), or restructure the caption to be positioned relative to the bottom of the dark band (for example `bottom-0` within a `relative` wrapper) instead of a fixed top offset, so it can't drift outside the band regardless of breakpoint.
- **Implementation complexity:** Low

### Employee Savings Calculator shows a lower tax rate and smaller savings for a higher income bracket

- **Finding ID:** UX-MTB-003
- **Page or component:** `https://www.mytransitbenefit.com/employees`, “Employee Savings Calculator”
- **Priority:** Medium
- **Evidence:** Observed 2026-11-29. The “Average Annual Salary Range” dropdown's underlying values are not monotonically increasing: `$0-11,600`→10, `$11,601-47,150`→12, `$47,151-100,525`→**22**, `$100,526-191,950`→**17.8**, `$191,951-243,725`→25.8, `$243,726-609,350`→28.8, `$609,351+`→30.8 — the bracket immediately above `$47,151-100,525` drops from 22 to 17.8 instead of continuing to increase. This is not just a cosmetic data quirk: tested live with $200/month in transportation expenses, selecting `$47,151-100,525` (the lower bracket) shows “Estimated Total Tax Rate: 34.65%” and a savings estimate of $69.30/month; selecting `$100,526-191,950` (the next bracket up) shows “Estimated Total Tax Rate: 30.45%” and $60.90/month — a visitor who earns more sees a *lower* estimated tax rate and *smaller* savings than one who earns less. Screenshots: [`employee-calculator-lower-bracket-34pct.jpg`](../../../evidence/ux/mytransitbenefit-com/2026-11-29/employee-calculator-lower-bracket-34pct.jpg), [`employee-calculator-higher-bracket-30pct.jpg`](../../../evidence/ux/mytransitbenefit-com/2026-11-29/employee-calculator-higher-bracket-30pct.jpg).

  The bracket boundaries themselves ($11,600 / $47,150 / $100,525 / $191,950 / $243,725 / $609,350) match the 2024 federal income-tax brackets for single filers, while the program pages state 2026 limits. Every rate above $100,525 equals the matching federal bracket's rate minus 6.2 percentage points, the employee Social Security rate (24 → 17.8, 32 → 25.8, 35 → 28.8, 37 → 30.8), which points to the calculator dropping Social Security tax starting at $100,526 instead of above the Social Security wage base. This looks like a model choice (where Social Security stops applying) applied at the wrong threshold, not a single mistyped number.
- **Impact:** This is a self-service financial estimation tool whose entire purpose is to show a visitor what they'd save; for anyone in the `$100,526-$191,950` income bracket specifically, it understates their benefit relative to a lower-earning peer, which could make the program look less valuable than it actually is for exactly the employees a company might most want to enroll. It also undermines trust in the tool generally — a visitor who happens to compare two brackets (as this audit did) will notice the inconsistency and may question every other figure on the page.
- **Recommendation:** Ask the program team to confirm the tax year, filing status, and Social Security treatment the calculator's model should use, and update the brackets and rates to match — including the Social Security cutoff, which should sit above the wage base rather than at $100,526. Update the bracket boundaries and rates each year going forward, and spot-check the Employer Savings Calculator's own rate table for the same kind of error while making this fix.
- **Implementation complexity:** Low

### New employers and employees can reach registration only through buttons labeled “Login”

- **Finding ID:** UX-MTB-006
- **Page or component:** Enrollment calls to action on the [homepage](https://www.mytransitbenefit.com/), [I'm an Employer](https://www.mytransitbenefit.com/employers), and [I'm an Employee](https://www.mytransitbenefit.com/employees), and the “Login” menu in the header
- **Priority:** Low
- **Evidence:** Checked on 2026-12-03 at desktop width by following every link and button on the four pages and opening the two account portals they link to ([navigation and calls-to-action check](../../../evidence/ux/mytransitbenefit-com/2026-12-03/cta-and-navigation-check.md)):
  - The homepage heading reads “NITA Pre-Tax Transit Benefits Program. Enroll Now and Save.” with no button or link next to it, and the “Registration” card (“Employers can sign up to enroll and begin offering this benefit to employees.”) is not a link ([hero](../../../evidence/ux/mytransitbenefit-com/2026-12-03/home-hero-enroll-now-no-action.jpg), [Registration card](../../../evidence/ux/mytransitbenefit-com/2026-12-03/home-registration-card-no-link.jpg)).
  - On I'm an Employer, the only buttons are “Employer Login” and “Account Set Up Guide” ([screenshot](../../../evidence/ux/mytransitbenefit-com/2026-12-03/employers-ctas-login-and-guide.jpg)).
  - On I'm an Employee, the only button is “Employee Login”, under a “Login” heading that describes it as the way to “check your balance, order a new card, add more money, and more” ([screenshot](../../../evidence/ux/mytransitbenefit-com/2026-12-03/employees-cta-login-only.jpg)).
  - The portals these buttons open are where new accounts are created. The employer portal offers “New Employer”: “register your company and establish your NITA Transit Benefit account. Please allow up to 10 business days for account approval.” The employee portal offers “New Employee”: “register and set up your account” ([employer portal](../../../evidence/ux/mytransitbenefit-com/2026-12-03/employer-portal-new-employer-register.jpg), [employee portal](../../../evidence/ux/mytransitbenefit-com/2026-12-03/employee-portal-new-employee-register.jpg)). Both new-account pages have their own addresses.
  - The only other action labeled “Sign Up” is the “Sign Up to Start Saving” contact form at the foot of every page, which asks for a message rather than starting registration.
- **Impact:** An employer ready to offer the benefit, or an employee whose employer already takes part, sees only “Login”, which suggests an existing account. They may send a message through the contact form and wait for a reply, or leave, instead of registering. Users who click “Login” find the new-account option on the next screen, so the task can be completed; the cost is hesitation and an extra step at the point of enrolling.
- **Recommendation:** Add a clearly named registration action where the website invites people to enroll: next to “Enroll Now and Save” on the homepage, on the Registration card, and next to the login buttons on I'm an Employer (for example, “Register your company”) and I'm an Employee (for example, “Register as an employee”). Link each one to the portal's new-account page. Keep the login buttons for returning users, and say on the Employees page that employees can register only if their employer takes part.
- **Implementation complexity:** Low

### Prepaid card product mixes “RTA” and “NITA” branding, including within the same sentence

- **Finding ID:** UX-MTB-004
- **Page or component:** `https://www.mytransitbenefit.com/behind-the-benefits`, “The RTA/NITA Transit Benefit Prepaid Mastercard®” product section
- **Priority:** Low
- **Evidence:** Observed 2026-11-29. The visible `<h2>` heading itself reads “The RTA/NITA Transit Benefit Prepaid Mastercard®” (mixing both names with a slash), the card artwork shown twice on the page displays only the old “rta” logo, and the body copy switches names mid-paragraph: “The RTA Transit Benefit Prepaid Mastercard (RTA Transit Benefit Card) is a reloadable prepaid card... Employees can use the **NITA** Transit Benefit Card at a station sales window...” — the same physical card is called the “RTA” card and the “NITA” card within one paragraph. The page already carries an italic “Card Redesign Coming Soon” note directly under “Product Details,” so the team is aware a redesign is planned; this finding records the current state and the vague timing of that note. Screenshots: [`behind-the-benefits-rta-card-name.jpg`](../../../evidence/ux/mytransitbenefit-com/2026-11-29/behind-the-benefits-rta-card-name.jpg), [`behind-the-benefits-rta-nita-mixed-body-copy.jpg`](../../../evidence/ux/mytransitbenefit-com/2026-11-29/behind-the-benefits-rta-nita-mixed-body-copy.jpg).
- **Impact:** A visitor reading about the one physical card product in the program sees it referred to by two different organization names in the same breath, which can read as confusing or untrustworthy for a real financial product (a prepaid Mastercard), even though a fix is already planned. “Card Redesign Coming Soon” gives no indication of timeframe, so a visitor (or an internal stakeholder checking progress) has no way to know whether to expect it this month or next year.
- **Recommendation:** The page's own “Card Redesign Coming Soon” note shows a redesign is planned; use this finding as supporting documentation for that effort's scope (heading, card artwork, and body copy all need the name fixed, not just one of the three). Separately, consider whether “Coming Soon” should carry an approximate timeframe or be removed until the redesign is closer to shipping.
- **Implementation complexity:** Low (content/copy fix); the page's own note says a redesign is planned ("Card Redesign Coming Soon"), with no stated timeline

## Recommendation types and confirmations

Each recommendation is classified as **technical** (template, component, style, or CMS changes, usually made by the web developer), **editorial** (content and wording changes made by editors), or both. The last column lists what NITA, the web developer, or another owner should decide or confirm before acting. Changes to shared components should be tested in every language the switcher offers and at desktop, tablet, and mobile widths before they are published.

| Finding | Type | Confirm before acting |
| --- | --- | --- |
| [`UX-MTB-005`](#website-has-no-language-switcher-at-all-unlike-nitaillinoisgov) | Technical | NITA and the program team: whether English only is intentional; if not, which languages and which translation service to use. |
| [`UX-MTB-001`](#the-employers-map-is-hidden-behind-its-description-panel-at-mobile-width) | Technical and editorial | Web developer: a taller embed or a static preview on phones, decided together with [`SEO-MTB-006`](../02-seo/mytransitbenefit-com.md#pages-load-slowly-on-mobile-because-images-are-oversized-and-not-cached). Owner of the ArcGIS map: the RTA wording in the map's description. |
| [`UX-MTB-002`](#homepage-hero-caption-becomes-unreadable-at-a-mid-width-range-861-to-1023-px) | Technical | None. |
| [`UX-MTB-003`](#employee-savings-calculator-shows-a-lower-tax-rate-and-smaller-savings-for-a-higher-income-bracket) | Technical | Program team: the correct tax rate for the bracket, and a check of the Employer calculator's rates. |
| [`UX-MTB-006`](#new-employers-and-employees-can-reach-registration-only-through-buttons-labeled-login) | Technical and editorial | Program team, with the portal operator (Edenred): the button wording and whether the new-account pages can be linked directly. |
| [`UX-MTB-004`](#prepaid-card-product-mixes-rta-and-nita-branding-including-within-the-same-sentence) | Editorial | Program team: the NITA name on the card heading, artwork, and copy in the planned redesign, and whether to keep “Coming Soon” without a date. |

## Positive observations

- Both savings calculators (Employer and Employee) update their output live as values are entered, with no page reload — a responsive, low-friction interaction pattern.
- The mobile navigation menu covers the full viewport height with no gap, unlike the equivalent component on nita.illinois.gov ([`UX-NITA-007`](nita-illinois-gov.md#mobile-navigation-menu-does-not-cover-the-full-screen)).
- The “Recent News” links to rtachicago.org correctly redirect to the current nita.illinois.gov URLs; an extra redirect hop, but not a broken or dead link for the visitor.
- Navigation is simple and the same on every page: the header menu, the “Contact” link to the form, and the footer all lead to the three content pages, and each audience page is one click from anywhere on the website.
- Forms, footer, and partner-agency logos (NITA, CTA, Metra, Pace, Chicago Water Taxi, Amtrak) are consistent across all 4 pages.

## Limitations

- All four public pages were reviewed with the same heuristic method as nita.illinois.gov; this is not an exhaustive review of every element.
- Two outdated accessible names are not visible to sighted users and are covered in the accessibility section ([`A11Y-MTB-014`](../01-accessibility-ada/mytransitbenefit-com.md#images-and-icons-use-file-names-as-their-text-alternative-and-the-logos-name-the-former-agency)): the logo is named “Regional Transportation Authority”, and the footer social icons “RTA on Facebook” and similar.
- Beyond their public landing pages, the employer and employee account portals require sign-in and are outside the public-access scope.
