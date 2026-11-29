# Global mega-menu link inventory — nita.illinois.gov

Captured 2026-11-29 by extracting every `<a href>` present in the homepage DOM (the mega-menu panels for all 7 top-level nav items are present in the DOM at page load, not injected on hover/click, so this is a complete read, not a partial one from manually opening a few panels). Used to quantify `UX-NITA-022` and to answer, separately from the SEO crawl's raw URL count, how many distinct real pages the global navigation itself exposes.

Legend: **D** = disguised sub-link (rendered in the same style as non-interactive description text — see `UX-NITA-022`).

## Region (6 destinations, 1 disguised)

- `/region` — Region — Overview
- `/region/how-system-working` — How the system is working
- `/region/regional-transit-data` — NITA Data Portal
- `/region/section-5310` — Section 5310
- `/region/nita-engagement` — A Stronger Region Moves Together
- `/region/nita-engagement/public-meetings` — Upcoming public meetings on transit service **(D)**

## Communities (10 destinations, 5 disguised)

- `/communities` — Communities — Overview
- `/communities/community-planning` — Community Planning
- `/communities/access-to-transit-program` — Access to Transit
- `/communities/toolkits-and-education` — Toolkits and education
- `/communities/toolkits-and-education/parking-guide` — Parking Strategies for TOD **(D)**
- `/communities/toolkits-and-education/funding-guide` — Funding guide **(D)**
- `/communities/toolkits-and-education/zoning-guide` — Zoning Guide **(D)**
- `/communities/toolkits-and-education/what-are-mobility-hubs` — What are mobility hubs? **(D)**
- `/communities/toolkits-and-education/transit-friendly-communities-guide` — Transit-Friendly Communities Guide **(D)**
- `/communities/people-over-parking-act` — People Over Parking Act

## Riders (11 destinations, 2 disguised)

- `/riders` — Riders — Overview
- `/riders/access` — Access Program
- `/riders/accessible-transit` — Accessible transit
- `/riders/free-and-reduced-fare-programs` — Discounted Fare and Ride Free Programs
- `/riders/free-and-reduced-fare-programs/registration-sites` — Registration Sites **(D)**
- `/riders/how-to-ride` — How to ride
- `/riders/how-to-ride/getting-to-the-obama-presidential-center` — Getting to the Obama Presidential Center **(D)**
- `/riders/paying-for-your-ride` — Paying for your ride
- `/riders/travel-assistance-digital-library` — Travel Assistance Digital Library
- `/riders/transit-education` — Transit Education
- `/riders/transit-benefit-fare-program` — Transit Benefit Fare Program

## Public Safety (2 destinations, 0 disguised)

- `/safety` — Public Safety — Overview
- `/safety/app` — Ride Safe App

## Funding (5 destinations, 0 disguised)

- `/transit-funding` — Funding — Overview
- `/transit-funding/moving-the-system` — Moving the system
- `/transit-funding/improving-the-system` — Maintaining and improving the system
- `/transit-funding/2027-regional-transit-budget` — 2027 NITA Regional Budget
- `/transit-funding/financial-documents` — Financial Documents

## News (4 destinations, 0 disguised)

- `/news` — News — Overview
- `/blog` — On Track: A blog from NITA (index to ~1,105 posts — counted once here as a menu destination, not per-post)
- `/news/press-releases` — Press Releases (index to ~458 releases across the current and legacy `/about-rta/press-releases` paths — counted once here)
- `/news/sign-up-for-our-newsletter` — Sign up for our newsletter

## About NITA (12 destinations, 7 disguised)

- `/about-nita` — About NITA — Overview
- `/about-nita/boards-and-committees` — Boards and Committees
- `/about-nita/boards-and-committees/meeting-materials` — Meeting Materials **(D)**
- `/about-nita/boards-and-committees/board-of-directors` — Board of Directors **(D)**
- `/about-nita/boards-and-committees/nita-committees` — NITA Committees **(D)**
- `/about-nita/boards-and-committees/pension-committee` — Pension Committee and Board of Trustees **(D)**
- `/about-nita/transparency` — Transparency and oversight
- `/about-nita/transparency/audit` — Oversight audits **(D)**
- `/about-nita/transparency/ethics-oeig` — Ethics & OEIG **(D)**
- `/about-nita/transparency/foia` — FOIA **(D)**
- `/about-nita/doing-business` — Doing Business
- `/about-nita/investor-relations` — Investor relations

## Totals

- **50 distinct real pages** reachable from the 7 top-level mega-menus (Region, Communities, Riders, Public Safety, Funding, News, About NITA), not counting `/careers` and `/contact` (2 more utility links in the header, outside the mega-menu pattern) or the individual posts inside the `/blog` and `/news/press-releases` indexes.
- **15 of those 50 (30%)** are rendered as disguised sub-links (`UX-NITA-022`): Region 1, Communities 5, Riders 2, About NITA 7. Public Safety, Funding, and News show no disguised links — every link in those three panels is already a bold heading-style link.
- Cross-check against the SEO crawl baseline (`evidence/crawls/screaming-frog/nita-illinois-gov/2026-11-19/url-inventory.csv`, 1,736 rows): 1,105 are `/blog/...` posts and 423 + 35 = 458 are press releases (current + legacy path) — 1,563 of the ~1,736 crawled URLs are repeated instances of the same two templates, not distinct structural pages. The ~50 pages above, plus a small number of standalone/legacy/utility URLs outside the current menu, account for the rest.
