# Gall Companion Design System — QA Report

Version 1.1 · Date: 2026-12-26 (global font-system update) · Original run: 2026-12-25

## 1. Verdict

| Suite | Result | Evidence |
|---|---|---|
| Unified component library showcase (42 checks) | **42 / 42 passed, 0 failed, 0 skipped** | `docs/qa/qa-showcase-result.json` |
| Button Pilot regression (35 checks) | **35 / 35 passed, 0 failed, 0 skipped** (60 buttons, 5 sections, 9 screenshots, 0 console/log errors) | `docs/qa/qa-button-result.json` |
| Browser console / log errors during QA | **0** | Recorded in both result files |

Both suites were re-run on 2026-12-26 after the font system changed to SF Pro Text / PingFang SC.
No known failures remain in the automated scope. Items that were not tested are listed in §6.

## 2. Environment and URLs

- **Platform:** macOS (darwin), local preview server
- **Browser:** Google Chrome 159 headless (`/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`), driven over the Chrome DevTools Protocol with a temporary profile
- **Runtime:** Node.js v26.15.1 (built-in `fetch` and `WebSocket`), no test framework
- **Preview command:**

  ```bash
  python3 -m http.server 4173 --bind 127.0.0.1 \
    --directory /Users/hazel/Projects/Gall-Companion/design-system
  ```

- **URLs:**
  - Unified showcase: `http://127.0.0.1:4173/showcase/index.html`
  - Chinese showcase: `http://127.0.0.1:4173/showcase/index.html?lang=zh`
  - Button Pilot: `http://127.0.0.1:4173/showcase/button-showcase.html`
  - Deep links: `#foundations`, `#basic`, `#composition`, `#business`, `#responsive`

## 3. Unified showcase QA — 42/42 passed

Runner: `docs/qa/qa-showcase.mjs` (uses debug port 9337). The runner navigates the live preview
page, resizes via CDP, sends real key events, reads layout/ARIA state from the DOM, and queries
actual rendered fonts through CDP `CSS.getPlatformFontsForNode`. It fails a check only when the
assertion is false; all 42 asserted true on the final 2026-12-26 run.

### Passed checks by area

**Load and console**

1. Unified showcase loads at 1440px with all five sections and zero console errors
2. No console errors were logged during the entire QA session

**Responsive overflow matrix** (`document.scrollWidth <= innerWidth` and no unclipped element
extends past the viewport; scrollable tracks and fixed elements excluded by design)

3. No horizontal page overflow at 1440px (English)
4. No horizontal page overflow at 1024px (English)
5. No horizontal page overflow at 768px (English)
6. No horizontal page overflow at 390px (English)
7. No horizontal page overflow at 320px (English)
8. No horizontal page overflow at 320px in Chinese (`?lang=zh`)

**Touch targets, names and truncation**

9. All interactive targets are at least 44×44px (desktop 1440px, English)
10. All controls have accessible names and ARIA references resolve (desktop, English)
11. No truncated labels in badges, tags, buttons, tabs, chips or dock (desktop)
12. No truncated labels at 320px viewport (English and Chinese)
13. All interactive targets are at least 44×44px at 320px (English and Chinese)
14. ARIA names and references resolve at 320px in Chinese

**Basic components**

15. Search input clear action empties value and returns focus
16. Filter chip toggles `aria-pressed` by mouse click and real Space / Enter keys
17. Removable chip removes and moves focus to next chip / reset action
18. Checkbox, radio and switch update native state and live status (switch asserts
    `role="switch"`, `type="checkbox"`, native `.checked`)
19. Selection controls expose error text with `role="alert"` and `aria-invalid`

**Composition components**

20. Interactive card toggles selected state via native button
21. Tabs use roving tabindex, arrow keys, Home/End and skip disabled tab
22. Segmented control switches checked option and status text
23. Progress range update clamps bar at 100% but exposes real value in text and `aria-valuetext`
24. Progress without target renders value and no track
25. Dialog opens top-layer, traps focus, closes on Escape and restores trigger focus
26. Bottom sheet opens, traps focus, closes via close action and restores trigger focus
27. Toast region is a polite live region, single-item, dismissible, and errors use tone class
28. Dismissible inline message removes itself and returns focus to Restore action

**Business components**

29. Dock has five fixed destinations, contained preview, 44px+ items, and updates `aria-current`
30. Nutrition Summary shows confirmed primary value, target contexts, no-target rule and demo disclaimer
31. Nutrient Progress handles normal, over-target and no-target states
32. Food Item cards show all five distinct source labels without truncation
33. Recognition correction form validates inline then saves edited food name and weight
34. Risk Indicator only shows allowed insufficient state with no risk thresholds or error colour
35. Weighing Status exposes all six states, persistent Simulation Mode badge and honest labels
36. Meal record enforces awaiting portion, confirms selected portion, and supports edit/sync-failure retry
37. Community card like, bookmark and comment actions update state, counts and accessible names

**Showcase features, fonts and accessibility preferences**

38. Responsive preview shows 320/390/430 frames with contained docks and interactive navigation
39. Language toggle re-renders to Chinese, updates URL and static text, then returns to English
40. Font system (new 2026-12-26): English headings, body, buttons, numbers and typography specimens
    render with **SF Pro Text**; Chinese specimens and Chinese UI render with **PingFang SC**; mixed
    Chinese/English body text reports both fonts; nutrition numbers use `tabular-nums`; technical
    labels use **JetBrains Mono**; Google Fonts requests contain only JetBrains Mono and Noto Sans SC
    (no Inter/Manrope; SF Pro Text and PingFang SC are system fonts)
41. Visible focus ring appears on keyboard Tab with 2px focus token (fresh page load, `:focus-visible`,
    solid 2px outline, 2px offset, skip link visible with ≥44px height)
42. Reduced-motion preference disables animations, transitions and smooth scrolling

### Font-system verification (2026-12-26)

Sources checked in Chrome 159 via `CSS.getPlatformFontsForNode` and computed styles (the QA runner
records the full detail in `docs/qa/qa-showcase-result.json`):

| Probe (English page) | Rendered platform font(s) | Computed `font-variant-numeric` |
|---|---|---|
| `.hero__title` (heading) | SF Pro Text (system, `customFont: false`) | normal |
| `.hero__lead` (body) | SF Pro Text (system) | normal |
| `#basic .gc-button--primary` label (button) | SF Pro Text (system) | normal |
| `#business .gc-summary__primary-number` (value “1,240”) | SF Pro Text (system), weight 700 | **tabular-nums** |
| Typography specimens (EN heading) | SF Pro Text (system) | normal |
| Typography specimens (ZH heading 平静呈现已确认摄入) | PingFang SC (system) | normal |
| `.hero__path` technical label | JetBrains Mono (webfont, `customFont: true`) | normal |

| Probe (Chinese page, `?lang=zh`) | Rendered platform font(s) |
|---|---|
| `.hero__title` (组件库) | PingFang SC (system) |
| `.hero__lead` (mixed Chinese + “Gall Companion” / “token”) | PingFang SC (51 glyphs) + SF Pro Text (30 glyphs) in the same element |
| `#basic .gc-button--primary` label (保存餐食) | PingFang SC (system) |
| `#business .gc-summary__primary-number` | SF Pro Text (system); `tabular-nums` |
| Typography specimens (EN / ZH) | SF Pro Text / PingFang SC respectively |

- Computed `font-family` on headings, body, buttons and numbers resolves to the documented stack
  `"SF Pro Text", -apple-system, "system-ui", "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif` (Chrome serializes the `BlinkMacSystemFont` keyword as `"system-ui"`).
  Both `--font-display` and `--font-body` share this stack; every computed stack starts with
  `"SF Pro Text"` and includes `"PingFang SC"`, with no Inter/Manrope.
- Google Fonts stylesheet requested: `https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Noto+Sans+SC:wght@400;500;600;700&display=swap`.
  The only font file requested during the run was JetBrains Mono (Noto Sans SC stayed unused because
  PingFang SC covered the Chinese glyphs). No request was made for SF Pro Text or PingFang SC.
- The old `document.fonts.check()` assertions for Inter/Manrope are gone; webfont status is still
  checked for JetBrains Mono, while system fonts are verified from the rendered platform fonts.

### Overflow and layout measurements

| Width × height | English `scrollWidth / innerWidth` | Chinese `scrollWidth / innerWidth` |
|---|---|---|
| 1440 × 1000 | 1425 / 1440 (vertical scrollbar accounted for) | 1440 / 1440 |
| 1024 × 900 | no overflow | not tested in matrix |
| 768 × 1024 | no overflow | not tested in matrix |
| 390 × 844 | 390 / 390 | 390 / 390 (spot probe) |
| 320 × 720 | 320 / 320 | 320 / 320 |

Additional layout spot-checks after the 2026-12-26 font update:

- Dock at 320px English: items 44 / 44 / 44 / 64 / 44 px wide, 56px tall, no clipped labels;
  at 320px Chinese: all 48px wide, 56px tall, no clipped labels; at 390px English:
  47.3 / 47.3 / 47.3 / 75 / 49px (Chinese: all 53.2px).
- At 1440px the contained dock items are 96.1 / 96.1 / 96.1 / 123.8 / 97.8px wide, 56px tall.
- Desktop full-page height ≈ 16,152px at 1440px (previous font system: 16,157px); 390px mobile
  ≈ 29,312px; Chinese desktop ≈ 15,528px (previous: 15,533px).
- A separate probe at 1440 / 390 (EN and ZH) / 320 (EN and ZH) returned zero truncated labels in the
  audited selectors, no page overflow, and only the visually hidden native checkbox/radio inputs
  (22×22px inside 44px+ labels) below 44px.

### Bugs found and fixed during QA

All were genuine issues in the new library code and were fixed before the final 42/42 and 35/35
runs. The 2026-12-26 font-system change introduced no new layout overflow, truncation, target-size
or interaction defects in either suite; the only failure during that run was the new font check
reading Chrome’s normalized `"system-ui"` serialization for `BlinkMacSystemFont` (a test assertion
correction, listed below).

| Finding | Fix |
|---|---|
| `setFieldState({ error })` could not show/announce an error on inputs created without an initial error (Recognition correction form) | Input now always renders a hidden `role="alert"` error node; `setFieldState` updates text, reveals it, hides the helper and recomputes `aria-describedby` (`components/basic/basic.js`) |
| Checkbox `error` message lacked `role="alert"` | `role="alert"` added for error messages only (`basic.js`) |
| Food Item provenance badges truncated beside the edit button (desktop and 320px) | Meta row (quantity + source badge) moved to a full-width row below the name/edit row (`business.js`) |
| Risk Indicator “Not enough information” badge truncated at 320px | `health-risk` badge allows wrapping and grows in height instead of ellipsizing (`basic.css`) |
| Dock items were 39.2px wide and the “Community” label was clipped at 320px | Dock item `min-width: 44px`, flexible widths, and a narrower 380px showcase dock override that lets the five items use the full stage width (`business.css`, `showcase.css`) |
| Dialog/sheet consumer cleanup (`onClose` → remove element) could be deferred indefinitely when the native `close` event was delayed; sheet close button also used the dialog class name | Modal close flow now notifies `onClose` exactly once from `finishClose()` and the native `close` event is idempotent; sheet close button uses `gc-sheet__close` with shared styles (`composition.js`, `composition.css`) |
| `createTabs` ignored `id` on its root element | Root receives `id: opts.id` (`composition.js`) |

### Test-harness corrections made during QA

These were problems in the QA script or headless environment, not product defects. They were
corrected in `docs/qa/qa-showcase.mjs` so the checks now assert the intended behavior:

- Added `--disable-background-timer-throttling --disable-renderer-backgrounding
  --disable-backgrounding-occluded-windows` to the headless Chrome launch; without them Chrome
  throttles timers (~1s) and modal close animations / toast timers behave differently from a
  foreground browser.
- Tabs selector changed to the stable `.gc-tabs [role="tab"]` (and the component now sets the
  root `id` anyway).
- Filter chip keyboard test now uses real CDP `Input.dispatchKeyEvent` Space/Enter events; the
  previous synthetic `KeyboardEvent` cannot trigger native button activation.
- Switch assertions check `role="switch"` + native `.checked` instead of a redundant
  `aria-checked`; the live status selector was corrected to `#basic .live-note`.
- Meal Record test reads the rendered `.gc-meal__totals-number` and count instead of a
  non-existent property.
- Inline message test focuses the dismiss button before clicking and measures the small
  Restore button’s effective height including its `::before` hit-area expansion.
- Visible-focus check reloads the page before pressing Tab so sequential focus starts at the skip
  link; it also accepts the computed transform matrix for the visible skip link.
- Food Item source label expected value corrected to the component’s documented label
  “User confirmed” (previously “Confirmed by you”).
- Modal close waits use a bounded `waitFor` that runs in-page timer ticks so queued native `close`
  events flush deterministically.
- Font verification (2026-12-26) replaces the old `document.fonts.check()` assertions for Inter and
  Manrope with CDP `CSS.getPlatformFontsForNode` checks on real elements, plus computed-style checks.
  Chrome serializes `font-family: ... BlinkMacSystemFont ...` as `"system-ui"` in computed styles, so
  the stack assertion accepts either token. The legacy Google Fonts assertions were removed because
  Inter and Manrope are no longer part of the system.

## 4. Button Pilot regression QA — 35/35 passed

Runner: `docs/qa/qa-button.mjs` (uses debug port 9333) against
`http://127.0.0.1:4173/showcase/button-showcase.html`.

Result summary (`docs/qa/qa-button-result.json`):

- 35 checks passed, 0 failed, 0 skipped
- 60 buttons on the page, sections `variants, states, content, playground, specs`
- Preview fonts (updated 2026-12-26): English labels use SF Pro Text and Chinese labels use
  PingFang SC via the shared `--font-body` stack (system fonts, not downloaded); the Google
  Fonts preview stylesheet requests only JetBrains Mono (technical labels) and Noto Sans SC
  (last-resort Chinese fallback), with no Inter/Manrope
- `hover: hover` media query active in the QA browser; native pointer hover check passed
- Screenshots captured at 1440px and 390px, plus 320px top/content views (9 PNGs in the temp
  evidence folder `gc-button-shots/`)
- 0 console errors, 0 log errors

The Button component's CSS/JS, layout, interaction logic and README contract were not modified
during the extension work or the font update. The regression was re-run on 2026-12-26 after all
component, showcase and font changes were finalized; the font check now verifies rendered platform
fonts (SF Pro Text for the English button, PingFang SC for the Chinese button) instead of checking
for Inter/Manrope webfonts.

## 5. Manual / visual evidence

Screenshots were reviewed at 1440px, 390px and 320px (English and Chinese) after the final
fixes. Copies are saved in `docs/qa/screenshots/`:

| File | What it shows |
|---|---|
| `desktop-top.png` | Unified showcase hero/navigation at 1440px |
| `desktop-zh-top.png` | Chinese showcase at 1440px |
| `mobile-390-top.png` | 390px mobile top bar and hero |
| `fx-320-top.png` | 320px mobile layout |
| `fx-320-dock.png` | Contained dock at 320px: all five labels visible, 44px+ targets |
| `fx-320-zh-dock.png` | Chinese dock at 320px |
| `fx-320-food.png` | Food Item provenance badges at 320px without truncation |
| `fx-390-food.png` | Food Item cards at 390px |
| `fx-1440-food.png` | Food Item cards at 1440px |
| `fx-320-risk.png` | Risk Indicator insufficient state with wrapped badge at 320px |
| `fx-1440-recognition-risk.png` | Recognition Result and Risk Indicator at 1440px |
| `fx-320-preview.png` | Responsive preview section at 320px |

The full screenshot set (including the Button Pilot captures) lives in the local temp evidence
folder `/private/var/folders/6f/qdzn9_390kb8glp7y8zq8tjh0000gn/T/opencode/gc-showcase-shots/`
and `.../gc-button-shots/`.

Contrast ratios in `docs/decisions.md` were computed from the token hex values using the WCAG
relative-luminance formula; rendered pixel sampling and an automated contrast scanner were not run.

## 6. Not tested / out of scope

| Area | Status |
|---|---|
| Real screen readers (VoiceOver, NVDA, JAWS) | **Not tested** — ARIA/name/focus behavior was verified via DOM assertions and CDP keyboard events only |
| Physical touch devices, iOS Safari, Android Chrome | **Not tested** — mobile layout tested by viewport emulation in desktop Chrome |
| Firefox, Safari, Edge | **Not tested** — final QA run was Chrome 159 only |
| Windows High Contrast / `forced-colors` mode | **Not tested** — components use real text, icons and native controls but no forced-colors stylesheet exists |
| Browser zoom 200% / text-only zoom / reflow beyond 320px CSS width | **Not tested** — 320px viewport reflow and no-overflow were tested |
| Stacked dialogs / dialogs containing forms | **Not tested** — not implemented in the showcase |
| Drag/swipe gestures on sheets, toasts or chips | **Not implemented / not applicable** — explicit dismissal only (see decisions) |
| Real scale hardware, Bluetooth pairing, sensor readings | **Not implemented** — Weighing Status is state-driven and simulated; all readings are labelled as simulated |
| Camera capture, image upload, real food recognition model, confidence scores | **Not implemented** — Recognition Result is state-driven with supplied data |
| Risk thresholds, risk grades, medical recommendations | **Intentionally not implemented** — no validated values exist in `DESIGN.md`; component renders supplied content or the neutral insufficient state |
| Backend persistence, diary sync, network failure handling | **Not applicable** — sync states are simulated callbacks in the showcase |
| Production font delivery / non-Apple font rendering | **Not verified** — SF Pro Text and PingFang SC are system fonts available on Apple platforms; Windows/Linux fall back through Helvetica Neue/Arial and Microsoft YaHei/Noto Sans SC as documented in `DESIGN.md` §4.1 and `docs/decisions.md` §7, but those renderings were not visually audited. The preview Google Fonts stylesheet loads only JetBrains Mono and the Noto Sans SC fallback |
| Automated unit tests / type checking / linting | **Not applicable** — no build system or test framework in scope; QA is CDP script-based |
| Lighthouse, axe-core or other automated a11y/performance audits | **Not run** |
| Print stylesheet | **Not implemented / not tested** |
| RTL / locales other than English and Chinese | **Not tested** |
| Legacy demos, `component-library/`, `figma-export/`, backups | **Untouched / not retested** — only the preserved Button Pilot showcase was re-run |

## 7. How to reproduce the QA runs

The runners are copies of the scripts used for the reported results. They currently reference
machine-specific absolute paths (`TMP` at the top of each file, the Chrome binary path, and debug
ports 9333 / 9337) and expect the preview server above to be running on `127.0.0.1:4173`.

```bash
# 1. Start the preview server in another terminal
python3 -m http.server 4173 --bind 127.0.0.1 \
  --directory /Users/hazel/Projects/Gall-Companion/design-system

# 2. Unified showcase QA (42 checks)
/opt/homebrew/Cellar/node/26.15.1_2/bin/node \
  /Users/hazel/Projects/Gall-Companion/design-system/docs/qa/qa-showcase.mjs
# → prints PASS/FAIL lines and "QA SUMMARY: 42/42 passed, 0 failed"
# → writes qa-showcase-result.json and screenshots under TMP (adjust TMP for another machine)

# 3. Button Pilot regression QA (35 checks)
/opt/homebrew/Cellar/node/26.15.1_2/bin/node \
  /Users/hazel/Projects/Gall-Companion/design-system/docs/qa/qa-button.mjs
# → prints a JSON summary with "passed": 35, "failed": 0 and screenshot paths
```

On another machine, update `TMP` (and Chrome path/ports if needed) at the top of each runner.
The runners save screenshots under `TMP/gc-showcase-shots` and `TMP/gc-button-shots`.

## 8. Residual limitations and follow-ups

- `--color-border-default` contrast is evaluated in `docs/decisions.md` §3 and left unchanged;
  the design owner should decide whether to repurpose a functional border token.
- Health-risk palette, thresholds, labels and recommendations need validated product/clinical
  input before they are added to `DESIGN.md` and the Risk Indicator.
- Screen-reader and cross-browser testing should be scheduled before production adoption.
- Production delivery of JetBrains Mono (technical labels) and the Noto Sans SC fallback remains an
  open decision, and Windows/Linux fallback rendering for SF Pro Text / PingFang SC should be
  visually audited before production rollout.
