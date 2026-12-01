# Accessibility Step 4 part B — finding validation and priorities (2026-12-01)

Review of the 51 accessibility findings (37 NITA, 14 My Transit Benefit). The review checked each finding against the [authoring guide](../../../../docs/audit/authoring-guide.md). It looked for findings with one root cause in a shared component, and reviewed each priority and the order within each priority.

Plan: [accessibility work plan, Step 4](../../../../docs/audit/01-accessibility-ada/accessibility-audit-plan.md#step-4--close-controls-and-report-recommendations).

This step changes the reports, not the evidence. No page was retested. Every fact in the findings still comes from the Step 2, Step 3, and Step 4 part A evidence they link to.

## Method

| Check | How | Output |
| --- | --- | --- |
| Format | [`check_findings.py`](check_findings.py) reads both site reports and checks each finding:<br>• the eight fields of guide section 4, in order;<br>• a valid, unique ID with no gaps in the numbering;<br>• a priority and complexity from guide section 5;<br>• a WCAG 2.1 criterion;<br>• a date and a link in the evidence;<br>• a recommendation that starts with a verb;<br>• no legal-compliance wording;<br>• cross-references to IDs that exist in `docs/audit/`;<br>• findings ordered by priority;<br>• a “Findings at a glance” table that matches the findings in order, title, priority, complexity, and anchor. | [`check-findings.txt`](check-findings.txt) |
| Content | Each finding was read against guide sections 1, 4, 6, and 7:<br>• one underlying issue per finding;<br>• observed facts kept apart from interpretation;<br>• impact and recommendation understandable without specialist knowledge;<br>• related SEO, AEO, and UX findings cited instead of repeated. | This README |
| Root causes | Findings on the same component, template, or document were compared to see whether they share one root cause. | [Root causes and overlaps](#root-causes-and-overlaps) |
| Priorities | Each priority was compared with the definitions in guide section 5, and with the plan's rule for Critical: a barrier that blocks an essential task, with the basis stated. | [Priority review](#priority-review) |

The first run of the script flagged eight recommendations as not starting with a capital letter. They were false positives: those recommendations are lists, and the script read the empty first line. The script now reads the first list item. The final run reports no problems.

## Results

### Corrections

- **Contradiction:** `A11Y-NITA-031` said, citing the UX review, that the accessible-features video “has captions”, while `A11Y-NITA-036` shows they are automatic only. The text now says that its captions are automatic only and points to `A11Y-NITA-036`. The NITA Positive Observations bullet that repeated the UX note was removed; the Step 3 part C bullet already says that every video offers captions, “even if automatic”.
- **References to audit steps in recommendations:** `A11Y-NITA-019` asked for confirmation “with VoiceOver in Step 3”. A recommendation is for NITA, so it now says “with the keyboard and a screen reader”. In `A11Y-NITA-023` and `A11Y-MTB-002`, the notes about what VoiceOver will confirm now say that the session was postponed.
- **Review dates:** both reports said “2026-11-30 (in progress)”. They now say “2026-11-30 to 2026-12-01 (screen reader session pending)”.
- **Summaries:** both were rewritten in report order. The My Transit Benefit summary is now split into lists, like the NITA one, and states that no issue blocks a task on that website.

No other problem was found:
- every finding identifies its website and its page or component;
- every finding cites WCAG 2.1;
- every finding frames ADA Title II only as potential risk;
- the complexity estimates that depend on an assumption already state it (`A11Y-NITA-011`, `015`, `019`, `024`, `031`, `032`, `035`, `036`).

### Root causes and overlaps

**Overlaps removed.** Two pieces of evidence were counted in two findings each:

| Evidence | Was in | Now in | Reason |
| --- | --- | --- | --- |
| The light-blue “News” breadcrumb on the tag archives, `#6dcff6` on white, 1.76:1 | `A11Y-NITA-002` (link color) | `A11Y-NITA-013` (tag archives) | It has the same cause as the white text: the template's colors are made for a dark banner that it no longer shows. One fix restores both. `A11Y-NITA-002` now covers only the link color `#0a7fae` and the pasted press-release color. |
| The mobile menu's section items named with icon file names (“Icon region rv Region”) | `A11Y-NITA-030` (mobile menu) and `A11Y-NITA-035` (alternative text) | `A11Y-NITA-035` | It is the CMS pattern of filling `alt` from the asset title. `A11Y-NITA-030` keeps the observation but points to `A11Y-NITA-035` for the fix, and no longer cites 1.1.1. |

**No findings merged.** The guide asks for one underlying issue per finding. The candidates below share a component but not a root cause: each needs a different change and falls under a different criterion. They stay separate, and each now names the others, so that one change can fix them together:

| Shared component | Findings | Different root causes |
| --- | --- | --- |
| NITA Freeform form template (footer, Contact, budget comment) | `A11Y-NITA-033`, `007`, `012` | Required state and validation; broken `<label>` markup and the checkbox `aria-label`; missing `autocomplete` |
| NITA newsletter sign-up (Mailchimp embed) | `A11Y-NITA-014`, `005` | Field text color; button `aria-label` |
| NITA breadcrumb | `A11Y-NITA-004`, `003` | Loose text in the list; an empty link at the end of one breadcrumb |
| NITA rider documents | `A11Y-NITA-023`, `025` | No tags and the Arabic language value; tags without headings, and no form fields |
| My Transit Benefit savings calculator | `A11Y-MTB-001`, `010`, `013` | No labels; no live region; no input check |
| The same color pair on both websites | `A11Y-NITA-002`, `A11Y-MTB-003` | Same root cause, but IDs are per website (guide section 4); each names the other |

Other pairs were already linked when they were written: the trip planner's labels and its error message (`A11Y-NITA-001`, `034`), and the Meeting Materials headings and other heading levels (`A11Y-NITA-009`, `010`). `A11Y-NITA-010` now names `034` for the trip planner's empty error heading.

### Priority review

**Critical.** Only `A11Y-NITA-019` (tabbed sections) is Critical. Its basis is stated in the finding: keyboard users cannot open any tab after the first on 9 core pages, which blocks how to apply for Access, how to renew or replace a Ride Free permit, and how to file a Title VI complaint. If the VoiceOver session shows that VoiceOver can open the tabs, the finding stays Critical for keyboard users.

These findings also touch essential tasks and were considered for Critical. They stay below it because the task can still be completed or the information found another way:

| Finding | Priority | Why not Critical |
| --- | --- | --- |
| `A11Y-NITA-024` budget book | High | The text is real text and can be read in order. The two tagged executive summaries give the highlights, and comments can be sent through the budget page's form. |
| `A11Y-NITA-001` trip planner, map selectors, year filters | High | The fields can be reached and used. Their order (start, destination, date, time) lets users guess which is which, but they have no names. |
| `A11Y-NITA-013` tag archives | High | Everything is invisible to sighted users, but the same posts are listed, readable, on the blog listing. |
| `A11Y-NITA-023` Spanish brochures | High | The program information is also on the web page, which Weglot translates into Spanish, and in the tagged English brochures. |
| `A11Y-NITA-025` rider applications | Medium | The text can be read. Page 1 of the Ride Free application points to an online application, which was not tested. |
| `A11Y-NITA-030` mobile menu | Medium | A keyboard user can close and reopen the menu to choose another section. Touch users are not affected. |
| `A11Y-NITA-037` accommodation instructions | Medium | The contact form exists at the top of the page; the text points to the wrong place and leaves the channel unclear. |

**One priority changed.** `A11Y-NITA-037` was raised from Low to Medium. The WCAG issue (1.3.3) is narrow, but the task is how people with disabilities ask NITA for an accommodation, and the text leaves the channel unclear. The basis is now stated in the finding's Impact.

**Consistency between the websites.** Where the same kind of issue has a different priority on each website, the reach differs:
- `A11Y-NITA-002` (Medium) and `A11Y-MTB-003` (Low) use the same color pair. On NITA it affects links and breadcrumbs on most pages; on My Transit Benefit, one header link.
- `A11Y-NITA-035` (Medium) and `A11Y-MTB-014` (Low) share the alternative-text pattern. NITA has 174 images, 18 image-only links, and information graphics without a description; My Transit Benefit has 30 images and no image-only links.
- `A11Y-NITA-030` (Medium) and `A11Y-MTB-009` (Low) are both mobile menus. NITA's Back control cannot be used with a keyboard; My Transit Benefit's menu can be used throughout, and only its focus handling is affected.
- `A11Y-NITA-033` and `A11Y-MTB-012` (both Medium) share the same Freeform pattern of not exposing required fields.

**Order within each priority.** The guide orders findings by priority, then by user or business impact. Before this step, findings within a priority were in the order they were created. They are now ordered by three criteria:
1. how essential the task is (applying for a rider program, navigating, contacting NITA, or commenting on the budget, before secondary content);
2. how many pages or users are affected (template issues on every page before single pages);
3. whether another path exists.

IDs did not change (team decision, 2026-11-24).

| Website | Priority | Report order |
| --- | --- | --- |
| NITA | Critical | `019` |
| NITA | High | `024`, `001`, `013`, `023` |
| NITA | Medium | `035`, `030`, `029`, `033`, `007`, `025`, `037`, `036`, `015`, `008`, `002`, `031`, `020`, `009`, `021`, `014`, `017`, `018` |
| NITA | Low | `022`, `011`, `016`, `004`, `012`, `010`, `003`, `034`, `027`, `026`, `028`, `032`, `005`, `006` |
| My Transit Benefit | Medium | `001`, `010`, `002`, `008`, `012` |
| My Transit Benefit | Low | `009`, `014`, `006`, `011`, `005`, `013`, `003`, `007`, `004` |

Totals:
- **NITA:** 1 Critical, 4 High, 18 Medium, and 14 Low.
- **My Transit Benefit:** 5 Medium and 9 Low.

## Limits

- **Judgment:** the order within each priority is a judgment based on the evidence, not a measured ranking. No analytics or user research was available to weigh how many people use each page.
- **Screen reader confirmation:** priorities may change after the VoiceOver session. The results most likely to matter are listed in the [session script](../../../../docs/audit/01-accessibility-ada/voiceover-session-script.md).
- **Format check:** the script checks form, not truth. Whether each statement is correct rests on the evidence linked from the finding.
