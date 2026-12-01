# Accessibility Step 4 part D — Title II rule status (2026-12-01)

The work plan asks for a re-check of the Department of Justice's ADA Title II web rule at Step 4, because the 2026 extension of the compliance dates was open to public comment ([work plan, Title II context](../../../../docs/audit/01-accessibility-ada/accessibility-audit-plan.md#ada-title-ii-context-and-how-the-audit-frames-it)). This folder records that check. The Title II risk summaries and the roadmap inputs written in this step are in the site reports and the [roadmap](../../../../docs/audit/06-recommendations-and-roadmap.md).

Nothing here is a legal determination. Which compliance date applies to NITA, and whether a rule exception applies to any content, are for NITA's counsel.

## Method

Primary sources were queried on 2026-12-01:

| Source | Query | Saved response |
| --- | --- | --- |
| Federal Register API | Documents published since 2026-01-01 that contain the rule's title, “Accessibility of Web Information and Services of State and Local Government Entities” | [`federal-register-search.json`](federal-register-search.json) |
| eCFR versioner API | Version history of 28 CFR part 35, subpart H | [`ecfr-part35-subpartH-versions.json`](ecfr-part35-subpartH-versions.json) |
| eCFR versioner API | Text of 28 CFR 35.200 and 35.201 on 2026-11-27, the latest issue date of Title 28 | [`ecfr-35.200-2026-11-27.xml`](ecfr-35.200-2026-11-27.xml), [`ecfr-35.201-2026-11-27.xml`](ecfr-35.201-2026-11-27.xml) |

A web search was also run, for news of a proposed rule or a final version of the extension. Most results came from vendors and law firms, so they were used only to know what to look for in the primary sources.

## Results

- **Federal Register:** two documents match in 2026:
  - the interim final rule of 2026-04-20 that extended the compliance dates ([2026-07663](https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web));
  - the Department of Justice's semiannual regulatory agenda of 2026-08-14 ([2026-16606](https://www.federalregister.gov/documents/2026/08/14/2026-16606/regulatory-agenda)). The printed notice is a general introduction; its individual entries were not read.

  No proposed rule, final rule, or further extension had been published.
- **eCFR:** § 35.200 was last amended on 2026-04-20; the other sections of subpart H are unchanged since 2024-06-24.
- **Current text of § 35.200(b):**
  - **Date for larger entities:** “Beginning April 26, 2027”, a public entity, other than a special district government, with a total population of 50,000 or more must make its web content and mobile apps conform to WCAG 2.1 Level A and AA. This covers content it provides or makes available “directly or through contractual, licensing, or other arrangements”.
  - **Date for other entities:** from April 26, 2028 for entities with a total population under 50,000 and for special district governments.
- **Current text of § 35.201:** the exceptions are unchanged:
  - archived web content;
  - preexisting conventional electronic documents, “unless such documents are currently used to apply for, gain access to, or participate in” the entity's services, programs, or activities;
  - content posted by a third party, unless it posts under contractual, licensing, or other arrangements with the entity;
  - individualized, password-protected documents;
  - preexisting social media posts.

**Conclusion for the audit:** the technical standard is still WCAG 2.1 Level A and AA, and the dates recorded in the work plan are still current. Seen from 2026-12-01, the earlier date, 2027-04-26, is less than five months away.

## Limits

- **Pending rulemaking:** the interim final rule invited public comments. Secondary sources report that the Department plans further rulemaking on the rule's requirements; the interim rule's own text was not read again in this step. A later notice could change the dates or the requirements, so the status should be checked again before the final report is delivered.
- **Agenda entries:** the semiannual agenda's individual entries (on reginfo.gov) were not read.
