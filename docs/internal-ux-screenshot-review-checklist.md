# UX audit — screenshot review checklist (not for client delivery)

Working checklist to verify every screenshot referenced as evidence in the two UX site reports actually shows what its finding claims, clearly enough that a reader doesn't need to take the finding's word for it. Not part of the client deliverable (same reasoning as `internal-ux-review-log.md`).

**How to use:** going one row at a time, together. For each image: open it, compare against "What it should show," agree on a Status (✅ good / ⚠️ unclear, needs recapture / ❌ wrong, contradicts the finding), fill it in, then move to the next row. Nothing is marked until we've actually looked at it together. Paths are relative to the repo root.

**Note:** `mobile-menu-overlay-gap-375px.png` (UX-NITA-007) was already recaptured on 2026-11-30 because the original was unusable — that's a fix already made, not a review result; it still gets reviewed like every other row below.

## nita-illinois-gov.md

| Finding | Image | What it should show | Status | Note |
| --- | --- | --- | --- | --- |
| UX-NITA-001 | [homepage-polish-slide2-cta-overlap.png](evidence/ux/nita-illinois-gov/2026-11-24/homepage-polish-slide2-cta-overlap.png) | Polish hero slide 2: translated text overlapping the CTA button/indicator dots | | |
| UX-NITA-001 | [homepage-spanish-slide2-text-overlap.png](evidence/ux/nita-illinois-gov/2026-11-24/homepage-spanish-slide2-text-overlap.png) | Same, in Spanish | | |
| UX-NITA-001 | [homepage-spanish-ipad-pro-1032x1376-text-overlap.png](evidence/ux/nita-illinois-gov/2026-11-24/homepage-spanish-ipad-pro-1032x1376-text-overlap.png) | Same defect reproduced at iPad Pro 13 viewport | | |
| UX-NITA-006 | [homepage-arabic-rtl-not-applied.jpg](evidence/ux/nita-illinois-gov/2026-11-24/homepage-arabic-rtl-not-applied.jpg) | Arabic text translated but layout still left-to-right | | |
| UX-NITA-006 | [homepage-urdu-rtl-not-applied.jpg](evidence/ux/nita-illinois-gov/2026-11-24/homepage-urdu-rtl-not-applied.jpg) | Same, in Urdu | | |
| UX-NITA-002 / UX-NITA-003 | [homepage-polish-slide1-untranslated.png](evidence/ux/nita-illinois-gov/2026-11-24/homepage-polish-slide1-untranslated.png) | Slide 1 heading/body still in English in Polish; nav shows "Kolarze" instead of "Riders" | | |
| UX-NITA-004 | [homepage-body-only-quick-links-dropdown.jpg](evidence/ux/nita-illinois-gov/2026-11-24/homepage-body-only-quick-links-dropdown.jpg) | Homepage body below hero: only a generic "Quick Links" dropdown, no task cards | | |
| UX-NITA-007 | [mobile-menu-overlay-gap-375px.png](evidence/ux/nita-illinois-gov/2026-11-24/mobile-menu-overlay-gap-375px.png) | Open mobile menu with page content visible in a gap below it | | |
| UX-NITA-008 | [how-to-ride-trip-planner-google-maps-redirect.jpg](evidence/ux/nita-illinois-gov/2026-11-24/how-to-ride-trip-planner-google-maps-redirect.jpg) | Trip Planner result landing on google.com/maps | | |
| UX-NITA-009 | [how-to-ride-neighborhood-maps-dropdown-unordered.jpg](evidence/ux/nita-illinois-gov/2026-11-24/how-to-ride-neighborhood-maps-dropdown-unordered.jpg) | "Neighborhood Maps" dropdown, 20+ options with no visible order | | |
| UX-NITA-010 | [riders-tablet-768px-tab-headers-scrolled-out.jpg](evidence/ux/nita-illinois-gov/2026-11-24/riders-tablet-768px-tab-headers-scrolled-out.jpg) | Tablet width, tab headers scrolled out of view | | |
| UX-NITA-010 | [riders-mobile-375px-tabs-before-click.jpg](evidence/ux/nita-illinois-gov/2026-11-26/riders-mobile-375px-tabs-before-click.jpg) | Mobile, tabs before clicking/scrolling | | |
| UX-NITA-010 | [riders-mobile-375px-tab-headers-scrolled-out.jpg](evidence/ux/nita-illinois-gov/2026-11-26/riders-mobile-375px-tab-headers-scrolled-out.jpg) | Mobile, after one scroll — headers gone | | |
| UX-NITA-010 | [contact-mobile-tab-click-no-visible-change.jpg](evidence/ux/nita-illinois-gov/2026-11-29/contact-mobile-tab-click-no-visible-change.jpg) | Contact page mobile, 2nd tab active but no visible content change in view | | |
| UX-NITA-011 | [riders-logo-tiny-1286px-chrome.webp](evidence/ux/nita-illinois-gov/2026-11-24/riders-logo-tiny-1286px-chrome.webp) | Logo reduced to a tiny mark at 1286px, Chrome | | |
| UX-NITA-011 | [riders-logo-tiny-tagalog-chrome.webp](evidence/ux/nita-illinois-gov/2026-11-24/riders-logo-tiny-tagalog-chrome.webp) | Same, Tagalog | | |
| UX-NITA-011 | [riders-logo-tiny-english-chrome-narrow.png](evidence/ux/nita-illinois-gov/2026-11-24/riders-logo-tiny-english-chrome-narrow.png) | Same, narrower Chrome window | | |
| UX-NITA-011 | [riders-logo-tiny-1066px-firefox-inspector.png](evidence/ux/nita-illinois-gov/2026-11-24/riders-logo-tiny-1066px-firefox-inspector.png) | Same, Firefox at 1066px with DOM inspector open | | |
| UX-NITA-011 | [homepage-logo-1250px-full-size.png](evidence/ux/nita-illinois-gov/2026-11-26/homepage-logo-1250px-full-size.png) | Close-up, logo full size at 1250px (reference/contrast) | | |
| UX-NITA-011 | [homepage-logo-1100px-shrinking.png](evidence/ux/nita-illinois-gov/2026-11-26/homepage-logo-1100px-shrinking.png) | Close-up, logo shrinking at 1100px | | |
| UX-NITA-011 | [homepage-logo-1050px-shrinking-more.png](evidence/ux/nita-illinois-gov/2026-11-26/homepage-logo-1050px-shrinking-more.png) | Close-up, logo smaller still at 1050px | | |
| UX-NITA-011 | [homepage-logo-1024px-nearly-invisible.png](evidence/ux/nita-illinois-gov/2026-11-26/homepage-logo-1024px-nearly-invisible.png) | Close-up, logo nearly invisible at 1024px | | |
| UX-NITA-011 | [homepage-logo-1000px-mobile-full-size-again.png](evidence/ux/nita-illinois-gov/2026-11-26/homepage-logo-1000px-mobile-full-size-again.png) | Close-up, logo back to full size at 1000px (mobile nav breakpoint) | | |
| UX-NITA-012 | [riders-logo-tiny-tagalog-chrome.webp](evidence/ux/nita-illinois-gov/2026-11-24/riders-logo-tiny-tagalog-chrome.webp) | Page auto-translated to Tagalog without selecting it | | Same file as UX-NITA-011's Tagalog shot |
| UX-NITA-014 | [riders-footer-english-full-974px.jpg](evidence/ux/nita-illinois-gov/2026-11-26/riders-footer-english-full-974px.jpg) | Full footer, English, 974px | | |
| UX-NITA-014 | [riders-footer-polish-full-974px.jpg](evidence/ux/nita-illinois-gov/2026-11-26/riders-footer-polish-full-974px.jpg) | Full footer, Polish, 974px | | |
| UX-NITA-014 | [riders-footer-icon-normal-24px-polish.png](evidence/ux/nita-illinois-gov/2026-11-26/riders-footer-icon-normal-24px-polish.png) | Close-up, 1-line entry icon at correct 24px | | |
| UX-NITA-014 | [riders-footer-icon-shrunk-polish.png](evidence/ux/nita-illinois-gov/2026-11-26/riders-footer-icon-shrunk-polish.png) | Close-up, 3-line entry icon visibly smaller | | |
| UX-NITA-015 | [riders-footer-spanish-duplicate-comma-linebreak.png](evidence/ux/nita-illinois-gov/2026-11-26/riders-footer-spanish-duplicate-comma-linebreak.png) | Spanish footer sentence with stray duplicate comma | | |
| UX-NITA-016 | [riders-footer-form-polish-768px-full.jpg](evidence/ux/nita-illinois-gov/2026-11-26/riders-footer-form-polish-768px-full.jpg) | Full footer form, Polish, 768px | | |
| UX-NITA-016 | [riders-footer-form-polish-768px-misaligned-closeup.png](evidence/ux/nita-illinois-gov/2026-11-26/riders-footer-form-polish-768px-misaligned-closeup.png) | Close-up, Email/Home Phone fields misaligned | | |
| UX-NITA-017 | [footer-english-850px-horizontal-scrollbar.jpg](evidence/ux/nita-illinois-gov/2026-11-26/footer-english-850px-horizontal-scrollbar.jpg) | English, 850px, horizontal scrollbar visible | | |
| UX-NITA-017 | [footer-english-768px-horizontal-overflow-cutoff.jpg](evidence/ux/nita-illinois-gov/2026-11-26/footer-english-768px-horizontal-overflow-cutoff.jpg) | English, 768px, footer heading cut off | | |
| UX-NITA-017 | [footer-tagalog-768px-horizontal-overflow-cutoff.jpg](evidence/ux/nita-illinois-gov/2026-11-26/footer-tagalog-768px-horizontal-overflow-cutoff.jpg) | Same, Tagalog | | |
| UX-NITA-018 | [fare-programs-hero-text-clipped-full.jpg](evidence/ux/nita-illinois-gov/2026-11-26/fare-programs-hero-text-clipped-full.jpg) | Intro banner, full page context, text clipped | | |
| UX-NITA-018 | [fare-programs-hero-text-clipped-closeup.png](evidence/ux/nita-illinois-gov/2026-11-26/fare-programs-hero-text-clipped-closeup.png) | Close-up of the same clip | | |
| UX-NITA-018 | [fare-programs-hero-text-clipped-spanish-worse.jpg](evidence/ux/nita-illinois-gov/2026-11-26/fare-programs-hero-text-clipped-spanish-worse.jpg) | Spanish version, entire final paragraph missing | | |
| UX-NITA-018 | [accessible-transit-hero-text-clipped-english.jpg](evidence/ux/nita-illinois-gov/2026-11-26/accessible-transit-hero-text-clipped-english.jpg) | Accessible transit, jump-link list clipped | | |
| UX-NITA-018 | [pension-committee-text-cutoff-live-confirmed.jpg](evidence/ux/nita-illinois-gov/2026-11-29/pension-committee-text-cutoff-live-confirmed.jpg) | Pension Committee page, worst-case 296px clipped | | |
| UX-NITA-018 | [transparency-hero-text-clipped-english.jpg](evidence/ux/nita-illinois-gov/2026-11-29/transparency-hero-text-clipped-english.jpg) | Transparency page, final sentence + link clipped | | |
| UX-NITA-019 | [paying-for-ride-fare-table-mobile-full.jpg](evidence/ux/nita-illinois-gov/2026-11-26/paying-for-ride-fare-table-mobile-full.jpg) | Fare table at mobile width, full page context | | |
| UX-NITA-019 | [paying-for-ride-fare-table-mobile-cutoff-closeup.png](evidence/ux/nita-illinois-gov/2026-11-26/paying-for-ride-fare-table-mobile-cutoff-closeup.png) | Close-up, 4th column entirely off-screen | | |
| UX-NITA-019 | [fare-programs-registration-sites-table-mobile-overflow.jpg](evidence/ux/nita-illinois-gov/2026-11-29/fare-programs-registration-sites-table-mobile-overflow.jpg) | Registration Sites table, same overflow pattern | | |
| UX-NITA-020 | [accessible-transit-metra-layout-gap-misalignment.jpg](evidence/ux/nita-illinois-gov/2026-11-26/accessible-transit-metra-layout-gap-misalignment.jpg) | Metra tab, empty gap + column misalignment | | |
| UX-NITA-021 | [community-planning-table-mobile-text-clipped.jpg](evidence/ux/nita-illinois-gov/2026-11-26/community-planning-table-mobile-text-clipped.jpg) | Projects table, mobile, text cut mid-word | | |
| UX-NITA-021 | [access-to-transit-table-mobile-clipped.jpg](evidence/ux/nita-illinois-gov/2026-11-26/access-to-transit-table-mobile-clipped.jpg) | Access to Transit table, columns pushed off-screen | | |
| UX-NITA-021 | [improving-the-system-capital-table-mobile-clipped.jpg](evidence/ux/nita-illinois-gov/2026-11-29/improving-the-system-capital-table-mobile-clipped.jpg) | Capital-investment table, only ~2 of 6 columns visible | | |
| UX-NITA-022 | [nav-dropdown-region-mislabeled-as-description.png](evidence/ux/nita-illinois-gov/2026-11-29/nav-dropdown-region-mislabeled-as-description.png) | Region panel — true description, for contrast | | |
| UX-NITA-022 | [nav-dropdown-communities-sublinks-styled-as-text.png](evidence/ux/nita-illinois-gov/2026-11-29/nav-dropdown-communities-sublinks-styled-as-text.png) | Communities panel, disguised sub-links | | |
| UX-NITA-022 | [nav-dropdown-riders-sublinks-styled-as-text.png](evidence/ux/nita-illinois-gov/2026-11-29/nav-dropdown-riders-sublinks-styled-as-text.png) | Riders panel, disguised sub-links | | |
| UX-NITA-022 | [nav-dropdown-about-nita-sublinks-styled-as-text.png](evidence/ux/nita-illinois-gov/2026-11-29/nav-dropdown-about-nita-sublinks-styled-as-text.png) | About NITA panel, disguised sub-links | | |
| UX-NITA-023 | [safety-app-hero-heading-clipped-360px.jpg](evidence/ux/nita-illinois-gov/2026-11-29/safety-app-hero-heading-clipped-360px.jpg) | Hero heading overflowing at 360px | | |
| UX-NITA-024 | [contact-no-intro-copy-before-form.jpg](evidence/ux/nita-illinois-gov/2026-11-29/contact-no-intro-copy-before-form.jpg) | Contact page, heading straight into form | | |
| UX-NITA-025 | [contact-were-here-to-help-blank-gap.jpg](evidence/ux/nita-illinois-gov/2026-11-29/contact-were-here-to-help-blank-gap.jpg) | "We're Here to Help," blank gap before content | | |
| UX-NITA-026 | [meeting-materials-mobile-filters-before.jpg](evidence/ux/nita-illinois-gov/2026-11-29/meeting-materials-mobile-filters-before.jpg) | Both filters visible, before selecting | | |
| UX-NITA-026 | [meeting-materials-mobile-scrolled-to-top-after-category-select.jpg](evidence/ux/nita-illinois-gov/2026-11-29/meeting-materials-mobile-scrolled-to-top-after-category-select.jpg) | Scrolled to top right after selecting Category | | |
| UX-NITA-026 | [meeting-materials-mobile-year-still-unselected.jpg](evidence/ux/nita-illinois-gov/2026-11-29/meeting-materials-mobile-year-still-unselected.jpg) | Scrolled back down, Year still unselected | | |
| UX-NITA-026 | [meeting-materials-desktop-filters-visible-after-select.jpg](evidence/ux/nita-illinois-gov/2026-11-29/meeting-materials-desktop-filters-visible-after-select.jpg) | Desktop, for contrast — both filters stay visible | | |
| UX-NITA-027 | [cta-tag-archive-no-heading-desktop.jpg](evidence/ux/nita-illinois-gov/2026-11-29/cta-tag-archive-no-heading-desktop.jpg) | CTA tag archive, desktop, stale "Connections Blog" heading | | |
| UX-NITA-027 | [cta-tag-archive-no-heading-mobile.jpg](evidence/ux/nita-illinois-gov/2026-11-29/cta-tag-archive-no-heading-mobile.jpg) | Same, mobile | | |
| UX-NITA-028 | [blog-article-empty-sidebar-desktop.jpg](evidence/ux/nita-illinois-gov/2026-11-29/blog-article-empty-sidebar-desktop.jpg) | Blog article, empty dark-blue sidebar block | | |
| UX-NITA-029 | [safety-app-text-button-tel-link.jpg](evidence/ux/nita-illinois-gov/2026-11-29/safety-app-text-button-tel-link.jpg) | "Text" button DOM showing `tel:` href | | |

## mytransitbenefit-com.md

| Finding | Image | What it should show | Status | Note |
| --- | --- | --- | --- | --- |
| UX-MTB-001 | [employers-map-widget-text-bleed-mobile-reviewer.png](evidence/ux/mytransitbenefit-com/2026-11-29/employers-map-widget-text-bleed-mobile-reviewer.png) | Reviewer's capture, map never loads, text bleeds into widget box | | |
| UX-MTB-001 | [employers-map-widget-text-bleed-mobile.jpg](evidence/ux/mytransitbenefit-com/2026-11-29/employers-map-widget-text-bleed-mobile.jpg) | Same, reproduced in this audit | | |
| UX-MTB-002 | [home-caption-visible-859px.webp](evidence/ux/mytransitbenefit-com/2026-11-29/home-caption-visible-859px.webp) | Caption readable at 859px (reference/contrast) | | |
| UX-MTB-002 | [home-caption-invisible-919px.webp](evidence/ux/mytransitbenefit-com/2026-11-29/home-caption-invisible-919px.webp) | Caption breaking at 919px | | |
| UX-MTB-002 | [home-caption-invisible-960px-reproduced.jpg](evidence/ux/mytransitbenefit-com/2026-11-29/home-caption-invisible-960px-reproduced.jpg) | Caption clearly washed out/illegible at 960px | | |
| UX-MTB-002 | [employers-caption-overlap-reviewer.png](evidence/ux/mytransitbenefit-com/2026-11-29/employers-caption-overlap-reviewer.png) | Employers page, caption breaking at its own range | | |
| UX-MTB-003 | [employee-calculator-lower-bracket-34pct.jpg](evidence/ux/mytransitbenefit-com/2026-11-29/employee-calculator-lower-bracket-34pct.jpg) | Lower income bracket, 34.65% tax rate shown | | |
| UX-MTB-003 | [employee-calculator-higher-bracket-30pct.jpg](evidence/ux/mytransitbenefit-com/2026-11-29/employee-calculator-higher-bracket-30pct.jpg) | Higher bracket, lower 30.45% tax rate shown | | |
| UX-MTB-004 | [behind-the-benefits-rta-card-name.jpg](evidence/ux/mytransitbenefit-com/2026-11-29/behind-the-benefits-rta-card-name.jpg) | Heading mixing "RTA/NITA" names | | |
| UX-MTB-004 | [behind-the-benefits-rta-nita-mixed-body-copy.jpg](evidence/ux/mytransitbenefit-com/2026-11-29/behind-the-benefits-rta-nita-mixed-body-copy.jpg) | Body copy switching names mid-paragraph | | |

Nothing below is reviewed yet — every Status cell starts blank and only gets filled in once we've both looked at that row.
