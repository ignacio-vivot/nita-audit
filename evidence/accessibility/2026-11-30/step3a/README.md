# Accessibility Step 3 part A — interactive components (2026-11-30)

Each shared interactive component was operated with the keyboard, and its role, name, and state were read from the accessibility tree.

Plan: [accessibility work plan, Step 3 part A](../../../../docs/audit/01-accessibility-ada/accessibility-audit-plan.md#step-3--manual-and-assistive-technology-review).

All checks ran on 2026-11-30 in Google Chrome 158.0.8127.88 through Playwright 1.65.1. Keys are sent through browser automation, not a physical keyboard. Desktop components were tested at 1280×800.

Mobile menus were tested at 375×812 in a desktop browser. This is the same layout a keyboard user gets on a narrow window or at high zoom. Touch screen reader behavior is left to the VoiceOver session (Step 3 part D).

## Method

- **Markup and listeners:** each component's markup was recorded first, with its event listeners read through the Chrome DevTools Protocol. This shows, for example, that the NITA header has click listeners but no keyboard handler.
- **Keys:** the scripts then pressed Enter, Space, the arrow keys, Escape, Tab, and Shift+Tab, recording after each key:
  - `aria-expanded`;
  - whether the panel is visible;
  - where focus is.
- **Hidden focus:** where focus might be hidden, the scripts checked which element is on top at the center of the focused element (`elementFromPoint`) and saved a screenshot.

| Component | Scripts | Output |
| --- | --- | --- |
| NITA desktop mega-menus | [`inspect_header.cjs`](inspect_header.cjs), [`nita_menus.cjs`](nita_menus.cjs), [`nita_menu_followup.cjs`](nita_menu_followup.cjs), [`nita_menu_cover_shots.cjs`](nita_menu_cover_shots.cjs) | [`header-inspect.txt`](header-inspect.txt), [`nita-menus.txt`](nita-menus.txt), [`nita-menu-followup.txt`](nita-menu-followup.txt), [`menu-cover-shots.txt`](menu-cover-shots.txt), `menu-*.png` |
| NITA mobile menu | [`nita_mobile_menu.cjs`](nita_mobile_menu.cjs), [`nita_mobile_menu2.cjs`](nita_mobile_menu2.cjs), [`nita_mobile_back.cjs`](nita_mobile_back.cjs) | [`nita-mobile-menu.txt`](nita-mobile-menu.txt), [`nita-mobile-menu-2.txt`](nita-mobile-menu-2.txt), [`nita-mobile-back.txt`](nita-mobile-back.txt), `mobile-menu-*.png` |
| Weglot language switcher | [`weglot.cjs`](weglot.cjs), [`weglot_ids.cjs`](weglot_ids.cjs) | [`weglot.txt`](weglot.txt), [`weglot-ids.txt`](weglot-ids.txt), `weglot-open.png` |
| Accordions | [`accordions_video.cjs`](accordions_video.cjs) | [`accordions-video.txt`](accordions-video.txt) (accordion part; see the note below) |
| Video lightbox on Accessible transit | [`video_modal.cjs`](video_modal.cjs), [`video_modal_reach.cjs`](video_modal_reach.cjs) | [`video-modal.txt`](video-modal.txt), [`video-modal-reach.txt`](video-modal-reach.txt), `video-modal-open.png` |
| Blog pagination and related posts | [`blog_lists.cjs`](blog_lists.cjs) | [`blog-lists.txt`](blog-lists.txt) |
| My Transit Benefit mobile menu, calculators, and Login drop-down | [`mtb_components.cjs`](mtb_components.cjs), [`mtb_followup.cjs`](mtb_followup.cjs) | [`mtb-components.txt`](mtb-components.txt), [`mtb-followup.txt`](mtb-followup.txt), `mtb-*.png` |

Three first runs were corrected:
- **Video part of `accordions_video.cjs`:** its dialog detector matched `<html>`, so that part of `accordions-video.txt` is not used. The lightbox was retested with `video_modal.cjs`, which reads `.fslightbox-container`.
- **`blog_lists.cjs`:** the first version matched mega-menu links such as “Section 5310”. It now excludes the header, footer, and menu panels.
- **Menu timing:** an early check reported that clicking a second menu showed nothing. That was the 500 ms fade; with a longer wait, the second menu opens and the first closes (`nita-menu-followup.txt`).

## Results

### Issues confirmed

| Component | Result | Finding |
| --- | --- | --- |
| NITA desktop mega-menus | The menu buttons work correctly: they are native buttons with `aria-expanded`, Enter and Space open them, and hovering alone opens nothing. However, Escape does nothing, and an open panel stays under the sticky header while Tab continues. With Riders open, 15 page and footer stops in 40 Tab presses were covered, including the carousel “Learn more” link and the footer First Name field (`menu-covers-focus--riders-tab18.png`, `-tab37.png`). The Tab 4 case in `menu-cover-shots.txt` is inside the panel itself and is not counted. | `A11Y-NITA-029` |
| NITA mobile menu | “Open menu” is named and exposes `aria-expanded`. <br>• **Section items:** they are `<a href="#">` with no expanded state, named “Icon region rv Region” and similar. <br>• **Back:** the sub-panel's “Back” is a `div` with only a click listener (`tabindex=-1`), skipped by Tab and Shift+Tab. <br>• **Covered focus:** Tab moves to section items hidden under the sub-panel, and from the menu into page content covered by it. <br>• **Close and Escape:** “Close menu” leaves focus on `body`; Escape does nothing. <br>• **Search:** the mobile search button has no accessible name. | `A11Y-NITA-030`; search button added to `A11Y-NITA-022` |
| NITA video lightbox (fslightbox) | • **Trigger:** named only by the photo's alternative text. <br>• **Overlay:** no `role="dialog"`, name, or `aria-modal`. <br>• **Controls:** Close and Enter fullscreen are `div`s with `tabindex=-1`. <br>• **Player:** the YouTube iframe has no `title`. <br>• **Focus:** focus stays behind the overlay and reaches the player after 55 Tab presses (19 Shift+Tab). <br>Escape closes it. The video is “How to Use Accessibility Features – RTA Mobility Management Video Series”. | `A11Y-NITA-031` |
| Weglot language switcher | It works with Tab and Enter; choosing Español sets `lang="es"`. However: <br>• it is a `combobox` nested in a `combobox`; <br>• `aria-controls` points to `language-list` and `weglot-listbox`, which do not exist, whether the list is open or closed; <br>• arrow keys do nothing; <br>• Escape leaves focus on `body`. | `A11Y-NITA-032` |
| My Transit Benefit mobile menu | Named, with `aria-expanded`, and its links come in order. However: <br>• after the last link, Tab moves to page content covered by the menu; <br>• Escape and a second Enter do not close it; <br>• “Close menu” leaves focus on `body`. | `A11Y-MTB-009` |
| My Transit Benefit calculators | Typing values updates the estimate without a button, for example $18.98 monthly and $227.76 yearly on Employees. The calculators have no live region, so nothing is announced. | `A11Y-MTB-010` |
| My Transit Benefit Login drop-down | • **Button:** no `aria-expanded`. <br>• **Roles:** `role="menu"` and `menuitem`, but the arrow keys do nothing. <br>• **Label:** `aria-labelledby="options-menu"` points to a missing id. <br>• **Closing:** Escape does not close it; a click outside does. <br>• **New tab:** both items open the portals in a new tab. <br>Enter opens the drop-down, and Tab reaches the items. | `A11Y-MTB-011` |

### No issue observed

- **Content on hover or focus (1.4.13):** no component shows content on hover or focus alone. The NITA menus and the My Transit Benefit Login drop-down open on click or Enter.
- **Accordions:** native `<details>`/`<summary>` elements: 9 on Discounted Fare and Ride Free Programs, 3 on Accessible transit, 6 on Paying for your ride, and 3 on Access. Enter and Space toggle them, and the browser exposes their state.
- **Blog pagination:** plain “Previous Page” and “Next Page” text links. The sample article has no separate related-posts list. Its text contains two `<a>` elements without `href` (“15 percent of CTA riders and 20…” and “$650 a year”); these are passed to Step 3 part C (link purpose).
- **Switching menus:** opening a second NITA menu closes the first, with the keyboard or the pointer.

## Limits

- **Keyboard and accessibility tree only:** what VoiceOver actually announces is checked in Step 3 part D.
- **Third-party widgets:** the Weglot switcher, the fslightbox lightbox, and the YouTube player are third-party code. The findings describe what is on the NITA pages; fixes may depend on configuration or replacement.
- **Not covered here:** form errors and status messages after submission are Step 3 part B. The trip planner, search, and the contact and comment forms were reached with the keyboard in Step 2 part D but are not operated here.
