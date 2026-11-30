# Accessibility Step 3 part B — forms and errors (2026-11-30)

The forms on both websites were tested with empty and clearly invalid values, with nothing sent. The tests cover:
- labels and instructions;
- required fields;
- error identification and suggestions;
- status messages.

Plan: [accessibility work plan, Step 3 part B](../../../../docs/audit/01-accessibility-ada/accessibility-audit-plan.md#step-3--manual-and-assistive-technology-review).

All checks ran on 2026-11-30 in Google Chrome 158.0.8127.88 through Playwright 1.65.1, at 1280×800.

## Safety: nothing was sent

The audit's access boundary rules out submitting any form with valid data. In addition, the scripts aborted requests in the browser (`page.route`) before they left it:
- **Aborted:** every request that was not a GET, and every top-level navigation to a host other than the two audited websites.
- **Logged:** each aborted request was recorded by method, host, path, and the names of the posted fields only.
- **Allowed exception:** requests to `google.com/recaptcha/*` were allowed. reCAPTCHA must issue its token before the Freeform forms attempt to submit, and these requests carry no form data.

A first run also blocked reCAPTCHA. The forms then stayed at “Processing...” without attempting to submit, so that run was discarded and the tests repeated with reCAPTCHA allowed. The analytics beacons in the logs (Google Analytics, DoubleClick) were also aborted; they are not part of the forms.

## Forms

| Form | Page tested | Technology |
| --- | --- | --- |
| Footer contact form | [NITA homepage](https://nita.illinois.gov/) (on every page with the footer form) | Freeform (Craft CMS), reCAPTCHA |
| Contact form | [Contact](https://nita.illinois.gov/contact) | Freeform, reCAPTCHA |
| Public comment form | [2027 regional transit budget](https://nita.illinois.gov/transit-funding/2027-regional-transit-budget) | Freeform, reCAPTCHA |
| Newsletter sign-up | [Blog article](https://nita.illinois.gov/blog/2026/10/01/nita-expanding-access-pilot-program-to-cta-and-pace-starting-october-1-offering-income-based-reduced-fare-transit-regionwide) | Mailchimp embed |
| Trip planner | [How to ride](https://nita.illinois.gov/riders/how-to-ride) | Form sending a GET to Google Maps |
| Search | Header of every NITA page | `/search`, results from Google Programmable Search |
| Contact form | [My Transit Benefit Employers](https://www.mytransitbenefit.com/employers) (on all four pages) | Freeform, reCAPTCHA |
| Savings calculator | [My Transit Benefit Employees](https://www.mytransitbenefit.com/employees) | Script on the page, no submission |

## Method

| Script | What it does | Output |
| --- | --- | --- |
| [`forms_inventory.cjs`](forms_inventory.cjs) | Records each form's action and method, and for each field: type, `required` and `aria-required`, pattern, label, `aria-describedby`, instruction text, and live regions. Nothing is typed. | [`forms-inventory.txt`](forms-inventory.txt) |
| [`form_errors.cjs`](form_errors.cjs) | Submits each form with the keyboard (focus on Submit, Enter), empty and then with invalid values (for example “not-an-email”, “abc” as a phone number or ZIP code). Records the aborted requests, the browser's native validation, new text, `aria-invalid`, and focus. | [`form-errors.txt`](form-errors.txt), `form-*.png` |
| [`form_details.cjs`](form_details.cjs) | Reads the CSS that draws the required asterisks, the accessibility tree's `required` property, the trip planner message's markup and contrast, search with an empty query, “fare”, and a nonsense word, and the calculator with “abc”, “-50”, and “1e3”. | [`form-details.txt`](form-details.txt), [`mtb-contact-form-labels.png`](mtb-contact-form-labels.png), [`mtb-calculator-abc.png`](mtb-calculator-abc.png) |
| [`tripplanner_shot.cjs`](tripplanner_shot.cjs) | Captures the trip planner block after an empty submit and the message's position. | [`tripplanner-empty-block.png`](tripplanner-empty-block.png), [`tripplanner-position.txt`](tripplanner-position.txt) |
| [`search_contrast.cjs`](search_contrast.cjs) | Reads the search results page (result count, field names) and measures the contrast of the required asterisks. | [`search-contrast.txt`](search-contrast.txt), [`search-fare.png`](search-fare.png) |

The Freeform success and error messages (“Form has been submitted successfully!”, “Sorry, there was an error submitting the form. Please try again.”) were read from the forms' `data-` attributes with curl on 2026-11-30.

## Results

### Issues confirmed

| Form | Result | Finding |
| --- | --- | --- |
| NITA footer, Contact, and budget comment forms | No field has `required` or `aria-required`, and no form says which fields are required. On the budget form, only Email shows a CSS asterisk (class `required` on the label, 8.64:1); the footer and Contact forms mark nothing. The footer and Contact email fields are `type="text"`. Submitted empty, all three forms tried to send at once; with “not-an-email”, the footer and Contact forms also tried to send. All these requests were aborted. | `A11Y-NITA-033` |
| Trip planner | Empty, or with only the start filled in, the form shows “*Please add a Starting Location and Destination” below Submit (14.26:1). The message is an `<h2 id="error">`, outside any live region and not referenced by the fields. Neither field gets `aria-invalid`, and focus stays on Submit. | `A11Y-NITA-034` |
| My Transit Benefit contact form | Six of seven fields have a red CSS asterisk (`#dd0000` on `#00293a`, 2.96:1) with no explanation. No input has `required` or `aria-required`; the accessibility tree names First Name “First Name*” with `required=false`. Submitted empty, the form tried to send at once. | `A11Y-MTB-012` |
| My Transit Benefit calculator | “abc” gives “$NaN Monthly $NaN Yearly”, “-50” gives negative savings, and “1e3” is read as 1,000. No message is shown. | `A11Y-MTB-013` |

### No issue observed

- **Native validation:** where a field is `type="email"` or `required`, the browser blocks the submission, shows its own message (for example “Please include an '@' in the email address”), and moves focus to the field. This applies to the budget comment form's email field, the Mailchimp newsletter (whose email field is labeled “Email Address *” and is `required`), and the My Transit Benefit contact form's email field.
- **Search:** the results page lists results with a count (“About 1,320 results” for “fare”) and Google's own search field, which is named. The page title stays “NITA | Northern Illinois Transit Authority” for every query; that is a page-title matter already covered by the SEO review, and is recorded here as an observation.
- **Error prevention (3.3.4):** not applicable. No form creates a legal commitment or a financial transaction, or changes user data held by NITA.

## Limits

- **Server responses:** server-side validation, error messages, success messages, and what happens to focus after them are **not verifiable in public scope**, because they need a real submission. In the tests, focus moved to the page body after the aborted Freeform submissions; that may be caused by the aborted request, so it is not reported as a finding.
- **Third-party submissions:** the Mailchimp sign-up's own error pages and the Google Maps handoff from the trip planner were not reached.
- **No assistive technology:** no screen reader was used here. What VoiceOver announces for the browser's validation messages and the required asterisks is checked in Step 3 part D.
