# Accessibility Step 2 part D — keyboard traversal (2026-11-30)

Scripted keyboard traversal of the 28 sample pages (24 NITA, 4 My Transit Benefit) covering:
- keyboard reachability (2.1.1);
- traps (2.1.2);
- focus order (2.4.3);
- focus visibility (2.4.7);
- changes of context on focus (3.2.1) and on input (3.2.2).

Plan: [accessibility work plan, Step 2 part D](../../../../docs/audit/01-accessibility-ada/accessibility-audit-plan.md#step-2--automated-and-scripted-checks).

All checks ran on 2026-11-30 in Google Chrome 158.0.8127.88 through Playwright 1.65.1, at 1280×800. Keys are sent through browser automation, not a physical keyboard.

## Method

### Traversal: [`keyboard_traverse.cjs`](keyboard_traverse.cjs)

The script presses Tab from the top of each page until focus leaves the page or returns to an element already visited (at most 400 presses). For each focus stop it records:
- the element, its name inputs, and the page region;
- whether the element is hidden or zero-size;
- the URL, to catch changes of context on focus;
- the focused and unfocused styles: outline, box-shadow, border, background, color, and text decoration.

Two parts of the script were corrected and the run repeated:
- **Date fields and iframes:** Tab moves inside them without changing the focused element (the parts of a date or time field; the controls of a Vimeo or ArcGIS embed). Up to 60 consecutive presses on one element are now allowed before a possible trap is reported. Unfocused styles are not sampled for date and time fields, because blurring and refocusing them resets their internal position; this had stalled the first run in the trip planner date field.
- **CSS transitions:** a first run read some border and ring colors mid-transition and reported them unchanged. Transitions are now disabled before the traversal.

### Analysis: [`analyze_keyboard.py`](analyze_keyboard.py)

A stop has a visible focus indicator if it gains any of these when focused:
- a non-transparent outline (Chrome's default `auto` ring counts);
- a box-shadow with a non-transparent color;
- a change of border, background, text color, or text decoration.

An outline that only changes to a transparent color (the `focus:outline-none` pattern) does not count.

Outputs:
- [`focus-stops.csv`](focus-stops.csv): every stop;
- [`focus-indicator-missing.csv`](focus-indicator-missing.csv): stops without a visible change;
- [`keyboard-summary.csv`](keyboard-summary.csv): per page;
- [`pointer-only.csv`](pointer-only.csv): visible elements with `cursor: pointer` that cannot receive focus;
- `results/`: raw traversal data;
- `focus/`: screenshots of the first 60 stops for the homepage, Riders, and the My Transit Benefit homepage.

### Follow-up checks

- [`tabs_carousel_check.cjs`](tabs_carousel_check.cjs) ([`tabs-carousel.txt`](tabs-carousel.txt)) covers the tabbed sections (tab label markup, hidden panels, where Tab goes) and the homepage carousel (slides and indicators).
- [`select_change.cjs`](select_change.cjs) ([`select-change.txt`](select-change.txt)) chooses an option in each menu that acts on change and records what happens; the Contact form's state menu is a control case.
- [`date_trap.cjs`](date_trap.cjs) ([`date-field-test.txt`](date-field-test.txt)) tests Tab and Shift+Tab in the trip planner date field, empty and filled, and lists its event listeners.
- [`focus_shots.cjs`](focus_shots.cjs), [`submit_focus.cjs`](submit_focus.cjs), and [`search_focus.cjs`](search_focus.cjs) save focused and unfocused screenshots (`focus-shot-*.png`) and computed styles of the controls whose indicator was in doubt.

## Results

### Issues confirmed

| Topic | Result | Criteria |
| --- | --- | --- |
| Tabbed sections | On 9 of the 24 NITA pages, tab labels are `<div class="… cursor-pointer" data-target="…">` with no role, `tabindex`, or keyboard handler. Inactive panels are `display: none`. Tab skips the labels and goes into the first panel, so the content of every other tab cannot be reached. Affected content includes “How do I get Access?”, the Ride Free renewal and replacement steps, CTA Trains and Metra accessibility, and the Title VI and whistle-blower information on Contact. | 2.1.1, 4.1.2 |
| Homepage carousel | The four indicators are `<li>` elements without role, name, or focus. Slides 2–4 (“Weigh in on NITA's draft regional budget”, the People Over Parking Act assistance, and the holiday travel release) are hidden and never reached by Tab. | 2.1.1, 4.1.2 |
| Menus that act on change | Choosing an option navigates or opens a new tab immediately, with no Go button or warning: <br>• Quick Links goes to the chosen page. <br>• The How to ride map selectors open a PDF in a new tab. <br>• The blog and press-release year filters reload the page. <br>• The Meeting Materials category and year filters reload the page (the category filter goes to an `/about-rta/` path). <br>The Contact form's state menu does not act on change. | 3.2.2 |
| Search button and back-to-top button | The header search button (an arrow next to “Search”, named “Submit”, stop 12 on all 24 NITA pages) and the back-to-top button (`#myBtn`, 42×42 px, no text or accessible name; reached on 4 long pages) change only to a transparent outline when focused, which is not visible. The screenshots `focus-shot-search-button--*.png` are identical. | 2.4.7, 4.1.2, 2.4.4 |

### No issue observed (within the sample)

- **Keyboard traps (2.1.2):** none. Focus leaves the two Vimeo embeds on Ride Safe App (12 presses inside each) and the ArcGIS embed on My Transit Benefit Employers (6 presses) and the date field (three parts, then the time field). Shift+Tab also moves backward out of the date field.
- **Focus visibility (2.4.7), other controls:** links and menu buttons show Chrome's default focus ring. The form fields show a border or ring change: the footer and trip planner fields change from white or gray to light blue, and the map selectors from gray to light blue (`focus-shot-*.png`). The footer form's change is subtle (a light-blue border on a white field); WCAG 2.1 does not set a minimum for focus indicator contrast, so it is an observation, not a failure.
- **Focus order (2.4.3):** focus follows the reading order on every page. The blog listing goes image, category, and title per card, left to right and row by row. The hidden mega-menu and mobile-menu links are not in the tab order. Exceptions: the empty breadcrumb link (`A11Y-NITA-003`) and the double stops in the My Transit Benefit header (`A11Y-MTB-002`).
- **On focus (3.2.1):** no stop changed the URL, opened a window, or moved focus when reached with Tab.
- **My Transit Benefit:** every stop has a visible indicator, there are no pointer-only controls, and focus leaves the ArcGIS embed on Employers.

## Limits

- Desktop width only. The mobile menu and touch screen reader behavior are covered in Step 3.
- Menus, the language switcher, the video modal, and accordions were reached with Tab but not operated (Enter, Space, Escape, arrow keys); that is Step 3 part A.
- The pointer-only list relies on `cursor: pointer`; clickable elements styled without it would be missed.
- Focus positions were recorded relative to the viewport after each scroll, so focus order was judged by reading the sequence of stops, not computed.
