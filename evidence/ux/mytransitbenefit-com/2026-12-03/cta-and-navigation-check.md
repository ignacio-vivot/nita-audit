# My Transit Benefit — navigation and calls to action check (2026-12-03)

Live check of the four public pages and the two account portals linked from them, at 1280×800 in the built-in browser and with link-status requests from the command line. Purpose: confirm the Coverage results for "Navigation structure and information architecture" and "Calls to action and user engagement opportunities".

## Navigation (same on all four pages)

- Header menu: Behind the Benefits, I'm an Employer, I'm an Employee, Login (drop-down: Employer, Employee). Mobile menu adds Employer Login and Employee Login.
- Top bar: social links and "Contact", which jumps to the contact form (`#footerform`) at the foot of every page.
- Footer: Behind the Benefits, I'm an Employer, I'm an Employee; partner logos (CTA, Metra, Pace, Chicago Water Taxi, Amtrak); social links.
- Each audience page is one click from the homepage and from every page. Result: no navigation issue observed.

## Link targets (HTTP status after redirects, 2026-12-03)

| Link | Status |
| --- | --- |
| https://employer.mytransitbenefit.com/ | 200 |
| https://employee.mytransitbenefit.com/ | 200 |
| Account Set Up Guide (PDF) | 200 |
| http://www.pacebus.com/vanpool | 200 |
| Two "Recent News" links to rtachicago.org | 200 after redirect to nita.illinois.gov |
| transitchicago.com, pacebus.com | 200 |
| metra.com, amtrak.com, chicagowatertaxi.com | 403 to the command-line client (bot protection); not a user-facing error |

## Calls to action for enrollment

- Homepage H1: "NITA Pre-Tax Transit Benefits Program. Enroll Now and Save." No button or link in the hero ([screenshot](home-hero-enroll-now-no-action.jpg)).
- Homepage "How the Program Works": the "Registration" card ("Employers can sign up to enroll and begin offering this benefit to employees.") has no link ([screenshot](home-registration-card-no-link.jpg)).
- Homepage audience cards: "Learn More" to /employers and /employees.
- Employers: the only buttons are "Employer Login" and "Account Set Up Guide" ([screenshot](employers-ctas-login-and-guide.jpg)).
- Employees: a "Login" heading, "Log into your Transit Fare Benefit account to check your balance, order a new card, add more money, and more.", and the "Employee Login" button ([screenshot](employees-cta-login-only.jpg)).
- Every page: "Sign Up to Start Saving" contact form ("Send us a message, and we'll guide you through the process.").
- Employer portal landing (operated by Edenred Commuter Benefits): "New Employer" and "Returning Employer"; "Click New Employer on the left to register your company and establish your NITA Transit Benefit account. Please allow up to 10 business days for account approval." ([screenshot](employer-portal-new-employer-register.jpg)).
- Employee portal landing: "New Employee: Click New Employee on the left to register and set up your account." ([screenshot](employee-portal-new-employee-register.jpg)).
- Portal link targets: "New Employer" → `https://employer.mytransitbenefit.com/Company/CompanyRegistration.aspx`; "Returning Employer" → `https://myadmin.edenredbenefits.com?tpa=RCD`; "New Employee" → `https://myaccount.edenredbenefits.com/employee-verification`; "Returning Employee" → `https://myaccount.edenredbenefits.com?tpa=RCD`. The new-account pages have their own URLs, so the website could link to them directly.

Result: registration for new employers and employees is reached only through buttons labeled "Login". Recorded as `UX-MTB-006`.

## Other observation (not a new finding)

The contact form's confirmation message, present in the page HTML but not seen on screen because the form was not submitted, reads "A RTA representative will be reaching out to you shortly. If you need immediate assistance, please contact us at 312-913-3200". The page itself lists 888-782-1008 for enrolled participants.
