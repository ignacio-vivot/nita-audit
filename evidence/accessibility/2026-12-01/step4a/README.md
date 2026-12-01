# Accessibility Step 4 part A — remaining criteria (2026-12-01)

Evidence for the WCAG 2.1 Level A and AA criteria that were still open after Step 3, so that every criterion has a final status for both websites. The VoiceOver session (Step 3 part D) was postponed by the team on 2026-12-01; nothing here depends on it.

Plan: [accessibility work plan, Step 4](../../../../docs/audit/01-accessibility-ada/accessibility-audit-plan.md#step-4--close-controls-and-report-recommendations).

All checks ran on 2026-12-01 in Google Chrome 158.0.8127.88 through Playwright 1.65.1 (Node.js 24.22.2), at 1280×800, on the 28 sample pages (24 NITA, 4 My Transit Benefit). A first run of `remaining_criteria.cjs` on 2026-11-30 gave the same results; it was repeated on 2026-12-01 so the evidence carries the date of this step.

## Method

| Script | What it does | Output |
| --- | --- | --- |
| [`remaining_criteria.cjs`](remaining_criteria.cjs) | Loads each page and waits 6 seconds, then records: <br>• `<video>`/`<audio>` and autoplaying embeds, animated images, and CSS or Web animations still running; <br>• `meta refresh`, and whether the URL changes on its own within 15 seconds; <br>• key listeners on `window`, `document`, and `body`; <br>• `mousedown`/`pointerdown`/`touchstart` and `touchmove`/`pointermove` listeners on page elements; <br>• `devicemotion`/`deviceorientation` listeners; <br>• elements reordered with CSS (`order`, reversed flex direction, dense grid). | [`remaining-criteria.json`](remaining-criteria.json) |
| [`key_shortcuts.cjs`](key_shortcuts.cjs) | On one page per website: traces each key listener to the script that registered it. Then, with focus on the page and not in a field, presses `s f m h j k n p / ? 1 g c` and Space, and records any change of URL, focus, scroll, open panel, or text. | [`key-shortcuts.txt`](key-shortcuts.txt) |
| [`states_ways.cjs`](states_ways.cjs) | Measures the footer field's focus ring, the homepage carousel indicators, and the selected and unselected tab labels on Riders (CSS transitions disabled). Also lists the links to each My Transit Benefit page and NITA's search, menus, footer, and breadcrumb. | [`states-ways.txt`](states-ways.txt), [`carousel-dots.png`](carousel-dots.png), [`footer-field-focused.png`](footer-field-focused.png), [`riders-tabs.png`](riders-tabs.png) |

## Results

| Criterion | NITA | My Transit Benefit |
| --- | --- | --- |
| 1.3.2 Meaningful Sequence | No issue. The only CSS reordering swaps a photo and a text block in two-column layouts (`order: 2` on the photo or `order: -9999` on the text); the order of the text itself does not change. | No issue (same pattern on three pages). |
| 1.4.2 Audio Control | No issue: no `<video>` or `<audio>`, no autoplaying embeds. | No issue: no audio or video. |
| 1.4.11 Non-text Contrast | **Issue:** the carousel's active indicator is `#6dcff6` on `#eff9fe`, 1.65:1. The inactive ones are `#00293a`, 14.26:1. Added to `A11Y-NITA-020`. <br>Passes: <br>• the footer fields' focus ring (1 px border plus 1 px ring, `#6dcff6`) is 8.64:1 against the footer, although only 1.76:1 against the white field; <br>• the selected tab is marked by color, a larger size, and a 2 px top border. | No issue (Steps 2C and 2D). |
| 2.1.4 Character Key Shortcuts | No issue. The only key listeners are reCAPTCHA's (`recaptcha__en.js`, on `body`). None of the 13 keys changed anything; Space scrolled, as browsers do. | No issue (same reCAPTCHA listeners and result). |
| 2.2.1 Timing Adjustable | No issue: no `meta refresh`, no automatic redirect within 15 seconds, no user-facing time limit. | No issue. |
| 2.2.2 Pause, Stop, Hide | No issue: no animation still running after 6 seconds, no animated images, no autoplaying media; the carousel does not advance on its own (UX review). | No issue. |
| 2.3.1 Three Flashes | No issue on the pages. The third-party videos were not reviewed frame by frame. | No issue. |
| 2.4.5 Multiple Ways | No issue: main navigation, search, footer navigation, and breadcrumbs. | No issue: all four pages are linked from the footer of every page and from the homepage. |
| 2.5.1 Pointer Gestures | No issue: no path or multipoint gesture handlers. | No issue on the pages; the embedded ArcGIS map (third party) also has zoom buttons. |
| 2.5.2 Pointer Cancellation | No issue: no down-event handlers on page elements. | No issue. |
| 2.5.4 Motion Actuation | No issue: no motion or orientation listeners. | No issue. |

In the matrix, 3.3.1 and 3.3.3 received their final status from the Step 3 part B evidence: verified on the client side, with server-side behavior not verifiable in public scope.

1.2.3 and 1.2.5 (audio description) need someone to watch the three rider videos with sound. This was added to the [VoiceOver session script](../../../../docs/audit/01-accessibility-ada/voiceover-session-script.md#q-rider-videos-with-sound) as section Q (steps V01 to V03).

## Limits

- **Listeners:** they were read through the DevTools Protocol from the elements most likely to carry them (links, buttons, `div`, `li`, `span`, images, fields, `canvas`, `iframe`). A handler attached elsewhere and delegated, or added only after an interaction, would not appear.
- **Timing and motion:** were observed for 15 seconds per page.
- **Single keys:** were tested on two pages only. Every page loads the same scripts, and only reCAPTCHA registers key listeners.
- **Third-party widgets:** the content inside YouTube, Vimeo, and ArcGIS was not examined.
