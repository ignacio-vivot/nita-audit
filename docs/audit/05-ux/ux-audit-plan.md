# UX Audit Work Plan — NITA websites

## Purpose and governing scope

This work plan operationalizes the Design & User Experience (UX) scope in [`docs/project-overview.md`](../../project-overview.md#25-design--user-experience-ux). That proposal is the source of truth for what the client was told would be reviewed. The UX assessment covers both [nita.illinois.gov](https://nita.illinois.gov/) and [mytransitbenefit.com](https://www.mytransitbenefit.com/) and includes:

1. Navigation structure and information architecture.
2. Visual hierarchy and content presentation.
3. User journeys and clarity of key actions.
4. Mobile responsiveness and usability.
5. Consistency across pages and interface elements.
6. Calls to action and user engagement opportunities.
7. Content readability and accessibility.
8. Friction points and usability improvements.

The proposal calls for practical recommendations that can enhance the existing experience without necessarily requiring a complete redesign, based on manual review of representative pages, templates, and key user journeys — not an exhaustive page-by-page review.

## Audience and objectives (nita.illinois.gov)

Before expanding page coverage past the homepage, the site's audiences and purpose were confirmed from three independent sources rather than assumed: the project's own [transit system context note](../../transit-system-context.md), the SEO section's [review matrix](../02-seo/seo-review-matrix.md), and the AEO section's [question inventory](../03-aeo/aeo-audit-plan.md). All three converge on the same multi-audience map, which the homepage's own "Quick Links" dropdown (`UX-NITA-004`) independently reflects:

| Audience | Primary objective | Where it lives in the navigation |
| --- | --- | --- |
| Riders / general public (largest, most frequent) | Transactional: how to ride, pay fare, apply for reduced/free fare programs | Riders, Public Safety |
| Municipalities / local governments (partners, not end riders) | Planning support, zoning, funding programs | Communities |
| Public / civic engagement / press | Budget public comment, public meetings, news | News, Funding |
| Institutional / compliance (small, high-stakes) | Transparency, FOIA, investor relations, vendor/procurement, careers | About NITA |

This reframes navigation/IA observations: a department-style navigation is not inherently wrong for a public authority with legal obligations toward multiple constituencies (see `UX-NITA-005`), but Riders — the largest, most frequent audience — currently carries the same visual weight as much smaller, lower-frequency audiences. Page/journey selection (below) is chosen to cover all four audiences, not only the templates convenient to reuse from the SEO sample.

## Relationship to other sections

- **Accessibility & ADA** (section 01) owns WCAG success criteria: color contrast, keyboard operability, screen-reader semantics, alt text. If a UX observation is really a WCAG violation, record it in accessibility and cross-reference the ID here instead of duplicating it. Record it in UX only when the effect on usability extends beyond the WCAG criterion itself (e.g., a focus state is technically compliant but still confusing).
- **SEO** (section 02) already produced a confirmed, representative page sample for both websites (see [SEO review matrix](../02-seo/seo-review-matrix.md)). Reuse that sample as the UX page-level scope by default (see below) instead of renegotiating a new list, unless a UX-specific journey requires a page outside it.

## Method: heuristic evaluation, not subjective preference

This is a **heuristic evaluation**, a recognized UX audit method: each observation is checked against a named usability principle and tied to a user goal, not to personal visual taste. Use Jakob Nielsen's 10 usability heuristics as the evaluation lens:

1. Visibility of system status
2. Match between system and the real world
3. User control and freedom
4. Consistency and standards
5. Error prevention
6. Recognition rather than recall
7. Flexibility and efficiency of use
8. Aesthetic and minimalist design
9. Help users recognize, diagnose, and recover from errors
10. Help and documentation

Per the [authoring guide, section 6](../authoring-guide.md#6-section-specific-guidance): describe the user goal, the steps or friction observed, and the effect on task completion or confidence. Avoid subjective design judgments without a user-centered reason — "the heading is small" is not a finding; "the heading is visually subordinate to surrounding text, so the primary action on this page is easy to miss" is.

## Agreed access boundary

The audit is limited to publicly accessible pages, resources, and public testing tools, consistent with the project-wide decision already applied to SEO. No analytics, session recordings, heatmaps, or user research (surveys, interviews, usability testing with real users) are in scope. This means actual task-completion rates, drop-off points, and user sentiment cannot be measured directly — they are inferred from heuristic review of the public interface. Mark anything that would require analytics or user research **Not verifiable in public scope**.

## Site-wide vs. page-specific findings

Pages share components — header, primary navigation, footer, language switcher, button styles — so the same defect can surface on every page reviewed. Do not file a new finding per page for the same root issue. Each finding in a site report states a **Scope**:

- **Site-wide:** a shared component's defect, observed on one page but applying everywhere that component appears (e.g., the header logo, language switcher, mobile menu panel).
- **Component:** shared by some, not all, pages (e.g., a specific tabbed section reused on two of several pages).
- **Page:** unique to one page's own content or a component that exists only there (e.g., a page-specific tool or widget).

Before recording a finding on a newly-reviewed page, check the existing Site-wide findings first. If the same defect recurs, add that page as supporting evidence to the existing finding ID rather than creating a new one; only open a new ID when the page reveals a genuinely different issue.

**Decision, 2026-11-29 (evidence cap for repeat-pattern findings):** once a Site-wide or Component finding's evidence already proves the defect is driven by the shared component/condition rather than by any one page (in practice, once it has 2-3 solid examples), keep at most **3 examples written out in full** in the Evidence bullet, chosen for variety (first discovery, a qualitatively different consequence, and the worst case or most recent instance) rather than the first 3 found. Collapse every further confirmed page into a short tally line (page + magnitude/detail, no full narrative) and update the running "confirmed on N pages" count. Do not keep deliberately hunting for more instances of an already-proven pattern — that effort is better spent on pages or components not yet reviewed. The finding's own recommendation should already tell the implementation team to audit every page using the affected component, which is how full enumeration gets done after the fix, not something this audit needs to complete itself. This does not relax evidence quality for a *new* pattern — only for the 4th-and-later confirmation of one already established.

## How to record the audit

Use a UX review matrix (`ux-review-matrix.md`, to be created at the start of Step 1) as the control checklist for both websites, following the general [review controls and coverage method](../authoring-guide.md#3-review-controls-and-coverage). Give each of the 8 proposal areas, per website, a status, review date, method, and evidence reference. Findings are a separate, linked record in the site reports (`nita-illinois-gov.md`, `mytransitbenefit-com.md`), using IDs `UX-NITA-###` / `UX-MTB-###`.

## Tools and evidence

| Tool or source | Use | Evidence and limits |
| --- | --- | --- |
| Public browser, desktop + mobile viewport (devtools emulation and at least one real mobile device if available) | Walk each representative page and journey; observe navigation, hierarchy, CTAs, responsiveness. | Record date, viewport/device, and browser. A manual walkthrough is a sample, not a usability test with real users. |
| Screenshots | Capture the specific element or layout being discussed. | Save under `evidence/ux/<site>/` with a descriptive filename; link from the finding. |
| Existing SEO/accessibility crawl exports (`evidence/crawls/screaming-frog/**`) | Reuse for page inventory, template grouping, and broken-link context — do not re-crawl. Read-only. | Already dated and scoped in the SEO work; cite rather than duplicate. |
| PageSpeed Insights / Lighthouse (if not already cited from SEO) | Cross-reference only where a performance signal (e.g., slow interaction) plausibly affects perceived usability. | Cite the SEO section's results where they already exist rather than re-running tests. |

## Work sequence

### Step 1 — Confirm scope and representative pages/journeys

1. Adopt the SEO-confirmed page sample as the default UX page-level scope: the 4 My Transit Benefit URLs and the 15 NITA URLs/templates in the [SEO review matrix](../02-seo/seo-review-matrix.md). Record any addition needed to cover a distinct user journey or audience not represented there and the reason. **2026-11-24:** the SEO sample has no institutional/compliance-audience page (see audience map above); added `/about-nita` and `/about-nita/transparency` (FOIA/transparency hub) to the NITA scope for this reason.

   **Resulting full NITA scope: 17 pages** (the SEO section's 16 + these 2 additions) — comparable in scale to the SEO section's own total sample of 20 pages (16 NITA + 4 My Transit Benefit), not a smaller or separately-negotiated scope. Pages are worked through in small batches across multiple sessions (see Current work status below for which batch is active and which pages are done); a batch size (e.g. 6-7 pages at a time) is a *session-sized chunk of this plan*, never the plan's total page count. Read this file's Current work status section, not a batch mentioned in any one conversation, to know the real total and what remains.

   **Note, 2026-11-29:** this 17-page sample is not a small slice of a huge site — it is a representative sample of a small real structure. `UX-NITA-022` found that the global navigation itself exposes only 50 distinct pages across its 7 top-level menus (full inventory: [`mega-menu-link-inventory.md`](../../../evidence/ux/nita-illinois-gov/2026-11-29/mega-menu-link-inventory.md)); most of the site's 1,613 crawled URLs are repeated instances of two templates (blog posts, press releases) already covered by one journey each in this scope, not distinct structural pages.

   **Decision, 2026-11-26:** the SEO section's 4th targeted-template check — one press release (legacy `/about-rta/press-releases/...` path) — is deliberately **excluded** from the UX scope. Reasoning: a press release uses the same generic article template as an "On Track" blog post (heading, date, body, image, links); UX has a blog article in scope already and reading a press release is not a materially different user task. If something press-release-specific turns up while reviewing the blog, note it there rather than reopening this as a separate page.
2. Define the key user journeys to walk end-to-end rather than page-by-page, for example: a rider finding how to pay for a ride, a rider applying for a reduced-fare program, an employer/employee understanding My Transit Benefit, a community member finding a planning program.
3. Create the UX review matrix with one row per proposal area, per website, status `Not assessed`.

**Output:** confirmed page/journey scope, UX review matrix skeleton.

### Step 2 — Desktop heuristic walkthrough

1. For each representative page: evaluate navigation/information architecture, visual hierarchy, consistency of interface elements (buttons, links, spacing, typography) against the 10 heuristics.
2. For each key journey: walk it end-to-end, noting every point of friction, ambiguity, or dead end — not just the destination page.
3. Evaluate calls to action: are primary actions visually distinct, consistently labeled, and placed where the journey needs them?
4. Update the UX review matrix with status and evidence as each area is covered; do not wait until the end to record no-issue results.

**Output:** desktop findings, screenshots, updated matrix statuses.

### Step 3 — Mobile and responsive walkthrough

1. Repeat the representative pages and key journeys at common mobile and tablet viewports (or a real device).
2. Compare content and functionality parity with desktop; note anything hidden, reordered, or harder to reach.
3. Check touch-target sizing, tap-friendly spacing, and readability (text size, line length) on small screens.
4. Record mobile-specific findings distinctly from desktop findings, even when related, so each is independently actionable.

**Output:** mobile/responsive findings, updated matrix statuses.

### Step 4 — Consolidate, prioritize, and close

1. Deduplicate findings across pages that share a template (report once, naming the affected page/template, not once per instance).
2. Validate every finding against the [authoring guide](../authoring-guide.md#4-finding-format): user goal, evidence, impact, recommendation, priority, complexity, stable ID.
3. Cross-check against the accessibility section to avoid duplicate findings; link rather than repeat.
4. Order each site report's findings by priority and user/business impact.
5. Give every matrix row a final status and feed prioritized UX actions into the cross-site roadmap ([`06-recommendations-and-roadmap.md`](../06-recommendations-and-roadmap.md)).

**Output:** completed UX matrix, both site reports, prioritized recommendations.

## Completion criteria

The UX workstream is ready for consolidation when:

- All 8 proposal areas are represented in the matrix for both websites.
- Every control has an explicit final status and traceable evidence (screenshot, page/journey reference) or a documented limitation.
- Desktop and mobile are both covered for every representative page and key journey.
- Each finding is tied to a user goal and a named heuristic or observed effect, not a subjective preference.
- No duplicate findings with the accessibility section; cross-references are used instead.
- The site reports and roadmap inputs are consistent with the matrix and authoring guide.

## Current work status — 2026-12-03

- **Section complete (2026-12-03).** The team's close-out review of both UX site reports is finished; the UX section is final and ready for the PDF. NITA has 29 UX findings (11 High, 14 Medium, 4 Low) and My Transit Benefit six (1 High, 3 Medium, 2 Low). No existing finding, priority, or complexity changed. The close-out changes:
- **Close-out changes (2026-12-03).** Both UX site reports were adjusted to the structure of the client PDF, with the same criteria applied to SEO, AEO, and GEO ([final deliverable contents](../../../README.md#final-deliverable-contents)); no finding, priority, complexity, or status changed:
  - **Coverage:** a new section in each report states the pages, widths, and languages reviewed; the eight UX areas with their findings (each finding mapped to its main area, from the matrix and the finding content); what was not assessed (carousel in Chinese and Gujarati, homepage copy tone); and what cannot be verified publicly. My Transit Benefit navigation and calls to action show “No issue observed”, based on the homepage consistency row (cards, CTAs, forms, footer, mobile navigation) and the full page reviews.
  - **Findings at a glance (NITA):** the Scope column was replaced by Complexity and Timing from the roadmap, as in the other sections; three titles now match their headings (`UX-NITA-005`, `011`, `016`); the internal note on filing new findings was removed.
  - **Removed from the text that stays in the PDF:** the links to this plan and the matrix, references to the reviewer and to the internal review log, “tallied only”, “not yet” wording, and notes about the testing tool's discrepancies. “Flagged by the reviewer, confirmed …” became “Observed on …”. The SEO matrix and AEO plan links in `UX-NITA-005` were replaced by the audiences themselves.
  - **AI wording:** “Evidence collection and analysis were AI-assisted; the audit team reviewed each result and the final report.” added to Methods in both reports.
  - **Summaries:** NITA rewritten as three themes (translated versions, layout at tablet and mobile widths, finding tasks and acting on them) with the priority counts; My Transit Benefit rewritten with the counts and three themes.
  - **Limitations:** process notes removed; the real limits kept (audience assumption, forms not submitted, languages not checked, sign-in portals). The `sr-only` labels on My Transit Benefit now point to `A11Y-MTB-014`.
  - **Corrected:** `UX-MTB-002` said Behind the Benefits was “not yet checked”; the matrix records that the page does not use the hero-caption component, and the report now says so.
  - **Recommendation types and confirmations:** a new table in each report, as in SEO and AEO, classifies each recommendation as technical, editorial, or both and lists what NITA, the web developer, or the program team should decide or confirm before acting (for example, that the Ride Safe number accepts texts, the priority audience, automatic language detection, and the calculator tax rates). Each summary gained one sentence on the recommendation types and a pointer to the table and the roadmap.
  - **New finding after the close-out commit:** the My Transit Benefit Coverage showed “No issue observed” for navigation and for calls to action without a specific control behind either. A live check of every link and call to action on 2026-12-03 confirmed navigation and produced `UX-MTB-006`: new employers and employees can reach registration only through buttons labeled “Login” (Low, Low complexity, Short-term; priority set by the team). The report gained a “Findings at a glance” table because it now has more than five findings.
  - **Check:** 29 NITA findings (11 High, 14 Medium, 4 Low) and 6 My Transit Benefit findings (1 High, 3 Medium, 2 Low) match the summaries, “Findings at a glance” (order, titles, anchors, priorities), the recommendation types table (order and priorities), Coverage, and the roadmap priorities.

Read this section first in any new session before assuming a page count or next step; it is the authoritative status, not a number mentioned in any single conversation.

- **Full confirmed scope:** 23 NITA pages (the 17 described in Step 1 above, plus `/safety/app`, `/transit-funding/improving-the-system`, `/contact`, `/about-nita/boards-and-committees/meeting-materials`, `/about-nita/boards-and-committees/board-of-directors`, and `/about-nita/boards-and-committees/pension-committee` — all added 2026-11-29 via Fernando's page-by-page Figma classification pass, each producing either a confirmed finding (`UX-NITA-023`/`UX-NITA-029`; a 3rd-page confirmation of `UX-NITA-021` and a 6th-instance confirmation of `UX-NITA-010`; `UX-NITA-024`/`UX-NITA-025`/a 5th-instance confirmation of `UX-NITA-010`; `UX-NITA-026`; a 9th-page confirmation of `UX-NITA-018`) or a direct verified-no-issue result (Board of Directors)) + 4 My Transit Benefit pages = 27 pages total across both sites. The same Figma review also covered the 4 My Transit Benefit pages and found nothing new there. All 6 of these pages were subsequently given the same full heuristic/mobile/tablet walkthrough as the rest of the scope (2026-11-29), closing the depth gap the initial targeted-check-only approach had left open — see the internal review log's "Page verification status" table. See Step 1 above for how the original 17 were derived.
- **Closed so far (23 of 23 NITA pages — full NITA scope closed):** Homepage, Riders (`/riders`), How to ride (`/riders/how-to-ride`), Discounted Fare and Ride Free Programs (`/riders/free-and-reduced-fare-programs`), Access Program (`/riders/access`), Paying for your ride (`/riders/paying-for-your-ride`), Accessible transit (`/riders/accessible-transit`), Communities (`/communities`), Community Planning (`/communities/community-planning`), Access to Transit (`/communities/access-to-transit-program`), 2027 Regional Transit Budget (`/transit-funding/2027-regional-transit-budget`), Ride Safe App (`/safety/app`), Maintaining and improving the system (`/transit-funding/improving-the-system`), Contact (`/contact`), Meeting Materials (`/about-nita/boards-and-committees/meeting-materials`), Board of Directors (`/about-nita/boards-and-committees/board-of-directors`), and Pension Committee and Board of Trustees (`/about-nita/boards-and-committees/pension-committee`). Those six were closed via a targeted check only (the specific defect flagged in the reviewer's Figma board), not a full heuristic/mobile/tablet/language walkthrough — treat them as confirmed for the issue found, not as fully audited pages, if any is revisited later. The structured one-page-at-a-time process then resumed with a full walkthrough (desktop, 768px, 360px) for: How the system is working (`/region/how-system-working`, no new issues), the On Track blog listing (`/blog`, no new issues), a sample blog article (new finding `UX-NITA-028`, a large empty sidebar block on long articles at desktop — Fernando flagged it as uncertain, Claude confirmed it as a real, scoped defect), the CTA tag archive (`/blog/tags/cta`, new finding `UX-NITA-027`), About NITA overview (`/about-nita`, no issues, confirmed by both), and About NITA — Transparency and oversight (`/about-nita/transparency`, a 10th-page confirmation of `UX-NITA-018` that Claude's DOM check caught and Fernando's own look had not — expected, since this defect leaves no visible sign anything is missing). **This closes the full 23-page NITA scope.** Per-page verification status (Claude/Fernando) is tracked explicitly in `docs/internal-ux-review-log.md`, outside the client deliverable, so it's never ambiguous who checked what. Remaining work: mytransitbenefit.com (4 pages), not yet formally started (see below). Closing Riders also covered the global header/navigation and footer (shared components present on every page), surfacing several site-wide findings; some of those (`UX-NITA-010`, `UX-NITA-016`, `UX-NITA-017`) were confirmed to reproduce identically on later pages. A shared intro-banner component that silently hides page text (`UX-NITA-018`) was first noticed incidentally on Discounted Fare/Ride Free and confirmed on 4 pages so far (clips on 2, doesn't on 2, depending on each page's text length). Paying for your ride looked like a repeat of known components at a glance, but introduced a genuinely new content type (fare comparison tables) that overflow the viewport on mobile with no scroll cue (`UX-NITA-019`) — confirming that the lighter spot-check protocol still needs a full check of anything genuinely new on an otherwise-familiar page. 29 findings recorded (`UX-NITA-001`–`029`, no gaps in the sequence) in [nita-illinois-gov.md](nita-illinois-gov.md); see its "Findings at a glance" table. `UX-NITA-020` (a layout gap/misalignment in Accessible transit's Metra tab) was added after that page was already closed, flagged by Fernando on a later look — closing a page doesn't prevent adding a finding found afterward. Review matrix rows for all closed pages are complete in [ux-review-matrix.md](ux-review-matrix.md).
- **Review protocol for pages that reuse only already-audited components:** after closing a few pages, it became clear the site reuses a small set (~5-6) of shared content components (intro banner, diagonal CTA block, tabbed sections, FAQ/accordion blocks, related-posts list, header, footer) across many inner pages. For a page built entirely from components already audited elsewhere, a full from-scratch heuristic/mobile/tablet/language walkthrough is redundant (see [[feedback-ux-audit-pacing]] for why this came up and how it was agreed with Fernando). Instead: (a) check whether each known risky component's defect (`UX-NITA-010`, `UX-NITA-018`, footer findings) actually triggers given this page's specific content — fast, e.g. a DOM height check — and (b) scan the full page once for any content or component not already covered. Reserve the full walkthrough for pages with a genuinely new template or unique interactive component. Access Program was the first page closed this way.
- **Not started (remaining NITA pages):** none — full 23-page NITA scope is closed.
- **mytransitbenefit.com (4 of 4 pages closed, 2026-11-29; cross-confirmed by Fernando 2026-11-30):** Homepage, I'm an Employer, I'm an Employee, Behind the Benefits all given a full heuristic walkthrough (desktop + 360×740 mobile). 5 findings recorded (`UX-MTB-001`–`005`) in [mytransitbenefit-com.md](mytransitbenefit-com.md): a map embed that never loads at mobile width (`001`); a hero-caption contrast/positioning defect confirmed on 3 of the 4 pages, each breaking at a different width range depending on caption length (`002`); a data error in the Employee Savings Calculator producing a lower tax rate for a higher income bracket (`003`); mixed "RTA"/"NITA" branding on the prepaid card product, with a redesign already noted as planned (`004`); and no language switcher anywhere on the site, unlike nita.illinois.gov's 7 languages (`005`, High). Fernando reviewed the site independently on 2026-11-30 and confirmed his own findings matched this set — see `docs/internal-ux-review-log.md`.
- **Working agreement with the reviewer (Fernando):** go one page at a time, in one continuous conversation per page (see [[feedback-ux-audit-pacing]]); close and get explicit confirmation on a page before starting the next one. A "batch of N pages" discussed in any one session is that session's planned sequence through the scope above, not a redefinition of the scope itself. Findings never attribute who (Fernando vs. Claude) found them — that goes only in `docs/internal-ux-review-log.md`, outside the client deliverable. A defect spotted incidentally on a page outside the current scope (as happened with `UX-NITA-017` and `UX-NITA-018`) is verified and recorded immediately rather than deferred, since shared/site-wide components surface the same way regardless of page order.
- **2026-12-01 — formatting QA pass (both site reports), done, committed and pushed (`661bbd4`, merged with Ignacio's work in `6f6680e`):** Fernando asked for a final once-over of the two UX reports before considering UX fully closed. Found and fixed 5 issues, all formatting/consistency, no finding content changed: (1) `nita-illinois-gov.md`'s "Findings at a glance" table had two IDs out of priority order (`UX-NITA-029` sorted with the Medium group instead of High; `UX-NITA-024` sorted between High and Medium instead of with Low) — fixed the table order and reordered the `###` finding sections underneath it to match, since the authoring guide requires both to be in the same priority order and the body had drifted to roughly ID/creation order instead; (2) that file's Summary/Review date/Limitations still read "draft, audit in progress, homepage pass complete" from an early session — rewritten to reflect the closed 23-page scope; (3) its Assessment Scope page list was missing several closed pages (Meeting Materials, Board of Directors, Pension Committee, How the system is working, blog, blog article, tag archive, About NITA, Transparency) — completed; (4) `mytransitbenefit-com.md` had a leftover authoring-guide template block (the "Use this format for each new finding..." snippet) left inside the delivered file — removed; (5) its Review date line ("one incidental finding only; full review not started") contradicted its own Summary — fixed. Verified afterward that all 29 NITA finding IDs are still unique with no gaps, and the "Findings at a glance" table still has one row per `###` heading.
- **2026-12-01 — UX findings PDF generated for Fernando to print/share:** since this machine has no pandoc/Python/Node, built a one-off PowerShell Markdown→HTML converter (handles headings, bold, inline code, links, tables, and converts every `` [`screenshot.png`](path) `` reference into an actually-embedded `<img>`, captioned with the original filename for traceability back to `evidence/`), then rendered to PDF with Edge headless (`msedge --headless --print-to-pdf`). Output: a single 53-page PDF combining both site reports (NITA first, then MTB), saved as `docs/audit/05-ux/UX-Findings-Report.pdf` and sent to Fernando. This is a one-off for UX only, not yet applied to the other 4 sections — reuse the same method (the conversion logic, not a saved script — it was written inline in the shell and not persisted as a repo file) for the final full-report PDF once the other sections are all closed.
- **UX↔Accessibility cross-check (Step 4 item 3) is done** — not by this session, but already recorded in [`06-recommendations-and-roadmap.md`](../06-recommendations-and-roadmap.md): it names which UX and accessibility findings overlap (e.g. "the tabs (`UX-NITA-010`)", "the mobile menu (`UX-NITA-007`)", etc.), dated 2026-12-01. **UX's own Step 4 is therefore complete.**
- **What's left before the whole audit (not just UX) is delivery-ready, per Ignacio/the roadmap file, for context in case Fernando asks:** (1) Accessibility's VoiceOver screen-reader session (`docs/audit/01-accessibility-ada/voiceover-session-script.md`) — prepared, but the team postponed it on 2026-12-01, not yet run; (2) `docs/audit/00-executive-summary.md` — still a placeholder ("_To be completed_" throughout), not written; (3) `docs/audit/06-recommendations-and-roadmap.md` — all 5 sections have fed in their recommendations, but they're still listed side by side per section, not consolidated/re-sequenced into one cross-section plan; (4) the final full-report PDF (all 5 sections + executive summary + roadmap + cover), vs. today's UX-only PDF. None of these four are UX tasks specifically — they either belong to Ignacio's sections or to whoever assembles the final deliverable — but flag them if Fernando asks "what's left overall."
