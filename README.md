# NITA Website Audit

Independent audit of NITA's public digital platforms for DHD Marketing. The audit covers **nita.illinois.gov** and **mytransitbenefit.com** across accessibility, SEO, AEO, GEO, and user experience.

> **Working language:** All project deliverables and generated files are written in English. Team discussion may be in Spanish.

## Project goals

- Identify and document evidence-based findings across both websites.
- Assess accessibility against WCAG 2.1 Level AA and identify potential ADA Title II risks. This audit is not a legal certification.
- Review SEO, answer-engine readiness (AEO), generative-engine readiness (GEO), and user experience (UX).
- Prioritize practical recommendations and prepare an action plan.
- Produce the final report after the Markdown audit content is complete and reviewed: assembled in a Google Doc and delivered as a PDF exported from it.

## Scope and method

The review combines automated checks with manual evaluation of representative pages, templates, and user journeys. The initial assessment uses publicly available pages and resources; CMS, source-code, and server access are outside the initial scope.

The five audit sections are:

1. Accessibility & ADA
2. Search Engine Optimization (SEO)
3. Answer Engine Optimization (AEO)
4. Generative Engine Optimization (GEO)
5. User Experience (UX)

Findings should include the affected website and page, supporting evidence, impact/severity, and a practical recommendation. Use the priorities **Critical**, **High**, **Medium**, and **Low**, and estimate implementation complexity as **Low**, **Medium**, or **High** where applicable.

## Recommended documentation structure

Organize the audit **by section, with a separate subsection or file for each website**. This keeps the evaluation criteria together, makes cross-site comparison easier, and supports later prioritization across both sites. Always label each finding with its website. Keep the executive summary and consolidated action plan cross-site.

```text
.
├── README.md
├── docs/
│   ├── project-overview.md
│   ├── internal-final-document-assembly.md
│   └── audit/
│       ├── 00-executive-summary.md
│       ├── 01-accessibility-ada/
│       │   ├── accessibility-audit-plan.md
│       │   ├── accessibility-review-matrix.md
│       │   ├── voiceover-session-script.md
│       │   ├── voiceover-session-script-short.md
│       │   ├── nita-illinois-gov.md
│       │   └── mytransitbenefit-com.md
│       ├── 02-seo/
│       │   ├── seo-audit-plan.md
│       │   ├── seo-review-matrix.md
│       │   ├── nita-illinois-gov.md
│       │   └── mytransitbenefit-com.md
│       ├── 03-aeo/
│       │   ├── aeo-audit-plan.md
│       │   ├── aeo-review-matrix.md
│       │   ├── nita-illinois-gov.md
│       │   └── mytransitbenefit-com.md
│       ├── 04-geo/
│       │   ├── geo-audit-plan.md
│       │   ├── geo-review-matrix.md
│       │   ├── nita-illinois-gov.md
│       │   └── mytransitbenefit-com.md
│       ├── 05-ux/
│       │   ├── ux-audit-plan.md
│       │   ├── ux-review-matrix.md
│       │   ├── nita-illinois-gov.md
│       │   └── mytransitbenefit-com.md
│       └── 06-recommendations-and-roadmap.md
└── report/
    └── nita-website-audit.pdf  (final deliverable, exported from the Google Doc, when ready)
```

## Finding template

Use a consistent format so findings can be reviewed, compared, and consolidated:

```markdown
### [Short finding title]

- **Website:**
- **Page or component:**
- **Priority:** Critical / High / Medium / Low
- **Evidence:**
- **Impact:**
- **Recommendation:**
- **Implementation complexity:** Low / Medium / High
```

For accessibility findings, include the relevant WCAG success criterion when it can be identified. Record the date and method for time-sensitive or automated observations.

## Workflow

1. Select representative pages, templates, and user journeys for each website.
2. Record observations and evidence in the relevant section and site file.
3. Review and deduplicate findings; assign priority and implementation complexity.
4. Write the cross-site executive summary and recommended action plan.
5. Assemble the reviewed Markdown into the final Google Doc, part by part, then export it to PDF (see [Final document assembly](docs/internal-final-document-assembly.md)).

## Final deliverable contents

Team decision (2026-12-03): the report delivered to the client contains only the following files, in this order:

1. `docs/audit/00-executive-summary.md`
2. The site reports of each section: `nita-illinois-gov.md` and `mytransitbenefit-com.md` in `01-accessibility-ada/`, `02-seo/`, `03-aeo/`, `04-geo/`, and `05-ux/`
3. `docs/audit/06-recommendations-and-roadmap.md`

Screenshots referenced in the reports are embedded in the final document.

Team decision (2026-12-04): the final document is assembled in a Google Doc, with a report cover, a table of contents, and a cover for each of the five sections; the team reviews it there and exports it to PDF. The process, open points, and checks are in [Final document assembly](docs/internal-final-document-assembly.md).

The following stay internal and are shared only if the client asks: the section work plans (`*-audit-plan.md`), the review matrices (`*-review-matrix.md`), the VoiceOver session scripts (full and short), `authoring-guide.md`, the `docs/internal-*` files, and everything under `evidence/` (crawls, CSVs, scripts, READMEs).

Because of this, the site reports must stand on their own:

- Each report states its own coverage (pages or sample reviewed, controls checked, and what could not be verified) instead of pointing to the review matrix.
- Links to repository files (evidence, matrices, plans) are kept in the Markdown: it is the internal, fully documented version, and every figure stays traceable to its evidence. They are removed only when the final document is assembled (see below).

### One place for each piece of information

Team decision (2026-12-04): a piece of information is written in one deliverable only; the others refer to it instead of repeating it.

| Information | Where it lives |
| --- | --- |
| A finding: page or component, priority, evidence, impact, recommendation, complexity, standard | The section's site report |
| Type of work, platform dependencies, and what to decide or confirm before acting | The site report, under “Recommendation types” (no priority column) |
| Timing (Immediate, Short-term, Long-term), the order of work, and which changes go together | The roadmap only. Each finding appears in one period; the roadmap has no table that repeats priority or complexity |
| Cross-site overview, priority counts, and the first steps that depend on NITA | The executive summary, without technical lists or finding-by-finding actions |

### Links in the final document

Team decision (2026-12-03). The Markdown keeps every evidence link; when the final document is assembled (Google Doc and the PDF exported from it), links are transformed as follows:

| Link in the Markdown | In the final document |
| --- | --- |
| Screenshot or image in the repository (`.png`, `.jpg`) | Embedded as an image, captioned with its file name. |
| Public URL (`https://…`): audited pages, partner websites, documentation | Kept as a clickable link. |
| Finding ID linked to its finding, in the same report or in another deliverable, for example ``[`A11Y-NITA-015`](../01-accessibility-ada/nita-illinois-gov.md#…)`` | Kept as a clickable link to the finding inside the document (team decision, 2026-12-04). This is the only repository link the final document keeps. |
| Repository file in parentheses at the end of a sentence, for example `… on 2026-11-20 ([step2a-live-checks.txt](../../../evidence/…))` | The whole parenthesis is removed. |
| Repository file inside the sentence | The link text is kept as plain text; the link is removed. |

For this to work, every sentence must read correctly without its evidence links: put the evidence link in parentheses at the end of the sentence, and keep the fact itself (figure, affected URL, quotation) in the text. Text that stays in the final document must not refer to internal steps; link text inside a removed parenthesis may keep an internal label.

If the client asks for the evidence, share the repository or a copy of `evidence/` separately; the Markdown links work there as they are.
- Reports do not refer to internal work-plan steps (“Step 2 part C”) or to the team's internal workflow. See the [authoring guide](docs/audit/authoring-guide.md#7-language-and-formatting).

## Project reference

See [`docs/project-overview.md`](docs/project-overview.md) for the full proposal, scope, methodology, deliverables, assumptions, and timeline.

See [`docs/transit-system-context.md`](docs/transit-system-context.md) for a short explanation of NITA, CTA, Metra, Pace, and the websites covered by the audit.

See [`docs/audit/authoring-guide.md`](docs/audit/authoring-guide.md) for the shared writing style, section structure, finding format, evidence standards, and review checklist.
