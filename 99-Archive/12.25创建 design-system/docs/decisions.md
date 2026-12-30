# Gall Companion Design System — Decision Log

Version 1.1 · Companion to `../../Component-Usage.md`, `../../DESIGN.md` and `qa-report.md`.

Authority order used for every decision below (current authority):

1. `../../DESIGN.md` — Warm Editorial Health Tech visual and product-experience authority
2. `../../Component-Usage.md` — component API, behavior and usage guide
3. `../../reference/SuperHi-Reference.md` and
   `../../reference/Marco-Component-Reference.md` — historical/secondary reference only; they
   must not override `../../DESIGN.md`
4. Installed UI/UX Pro Max skill — supplementary accessibility and interaction guidance
5. Taste Skill 2.6 (`design-taste-frontend`, installed 2026-12-26) — visual-design and
   browser-QA assistant only; never overrides `../../DESIGN.md`, tokens or business logic, and
   none of its templates/starter files are used (see §7)

Entries dated before the 2026-12-28 v2.0 migration keep their original rationale as decision
history. Where an older entry mentions the previous Playful Swiss direction or SuperHi as a
visual master, `../../DESIGN.md` v2.0 (Warm Editorial Health Tech) and
`../../Component-Usage.md` v2.0 take precedence. Section numbers cited in older entries refer
to the archived v1.1 specification unless stated otherwise.

Product strategy documents were not read. Legacy demos, backups, `component-library/` and
`figma-export/` were left untouched. Button Pilot component code (CSS/JS) was not modified;
its showcase HTML and docs only had font references updated for the 2026-12-26 font change,
and the Button Pilot QA baseline was re-run.

---

## 1. Architecture decisions

| # | Decision | Rationale |
|---|---|---|
| A1 | Dependency-free vanilla HTML/CSS/JS inside `design-system/`, namespace IIFEs on `window` (`GCUI`, `GCIcons`, `GCButton`, `GCBasic`, `GCComposition`, `GCBusiness`) | No new framework, build system or dependency was requested; the pilot already used this shape. Keeps the library copyable and previewable with any static server |
| A2 | One token stylesheet (`tokens/tokens.css`) shared by all layers; component CSS files are plain stylesheets without `@import` | Matches the pilot and guarantees the showcase and components read identical values; load order is explicit in docs |
| A3 | Separate layer files: `basic`, `composition`, `business` each pair one `.css` + one `.js` | Mirrors the required component taxonomy, keeps component logic out of the showcase, and makes the dependency direction one-way (business → composition → basic → button/core/tokens) |
| A4 | Showcase is a single JS-rendered page with a language toggle that re-renders sections | Avoids duplicating every demo in Chinese; a re-render (not class toggling) proves every component accepts localized copy and resets demo timers/state cleanly |
| A5 | Button Pilot kept byte-for-byte and re-verified (35/35) instead of being refactored into the new files | Preserves the 35-check baseline and the visual reference already accepted by QA. Update 2026-12-26: component CSS/JS, layout and interactions remain untouched; only the font reference in `showcase/button-showcase.css` and the Google Fonts link/copy in `showcase/button-showcase.html` changed for the global font-system update, and the suite still passes 35/35 (see §7) |
| A6 | No drag gestures or swipe dismissal on bottom sheets, toasts or chips | No motion/interaction token or requirement specified them; adding them introduces gesture accessibility and testing scope that was not validated. Dismissal is via explicit buttons, Escape, backdrop, or timer |

---

## 2. New tokens added to `tokens/tokens.css`

`../../DESIGN.md` §15 and §25 define the base palette, scale and component sizes. Eight values were
added because existing tokens could not meet a documented requirement. Each is documented in the
stylesheet next to its declaration.

| Token | Value | Why it was necessary | Where used |
|---|---|---|---|
| `--color-brand-secondary-soft` | `#E2F0EF` | `../../DESIGN.md` §20.5 requires a pale supportive surface for the “Supporting” badge variant; §15/§25 provide only `#6DACAA` | Badge/Tag `supporting`, supporting accent surfaces |
| `--color-brand-secondary-strong` | `#287B8A` | Brand teal `#6DACAA` is only 2.58:1 on white and 2.21:1 on the soft surface, so it cannot serve as a progress fill, inline-message accent, focus ring or icon with enough contrast | Progress fills, inline message accent, input focus frame, icons, focus ring |
| `--color-focus-ring` | `#287B8A` | Focus indicators need a dedicated semantic token distinct from brand decoration; passes 4.89:1 on white, 4.64:1 on canvas, 4.43:1 on `--color-surface-secondary` | All `:focus-visible` outlines |
| `--focus-ring-width` | `2px` | Removes magic numbers and keeps the 2px outline consistent (QA asserts it) | Focus outlines |
| `--focus-ring-offset` | `2px` | Same; offset keeps the ring visible on filled surfaces | Focus outlines |
| `--color-scrim` | `rgba(39, 40, 49, 0.52)` | Dialog and bottom sheet backdrop; derived from `--color-text-primary` (`#272831`) so the overlay shares the charcoal hue instead of inventing a neutral | `dialog::backdrop` |
| `--z-dock` | `20` | The dock is fixed above page content; needed a named layer token | Fixed dock |
| `--z-toast` | `60` | Toasts must sit above the fixed dock but below native top-layer dialogs | Toast region |

Additional non-token observations:

- Component sizing, radius, layout, shadow and motion tokens in `tokens/tokens.css` are the
  `../../DESIGN.md` §25/pilot set (e.g. `--radius-input/card/feature/sheet`, `--button-height-*`,
  `--input-height`, `--progress-height`, `--touch-target-min`, `--motion-*`, `--ease-*`) and were
  reused rather than duplicated. No component introduced a raw hex color; color values live in
  `tokens.css` only.
- Derived contrasts: `#287B8A` on `#E2F0EF` = 4.18:1 (used for badge text where the badge text is
  actually `--color-text-primary`; the strong teal is used for icons/fills), on white 4.89:1,
  on canvas 4.64:1.

---

## 3. `--color-border-default` low-contrast evaluation (explicit, unresolved)

**`--color-border-default: #E3E8EF` was NOT changed.** It is a `../../DESIGN.md` token and altering it
silently would change every dependent surface and invalidate the pilot baseline. This section
records the evaluation requested for the decision log.

### Measured contrast

| Pair | Ratio | Assessment |
|---|---:|---|
| `#E3E8EF` on `#FFFFFF` (`--color-surface-primary`) | **1.23:1** | Fails WCAG 2.2 SC 1.4.11 Non-text Contrast (3:1) if the border is the only thing identifying a control |
| `#E3E8EF` on `#F7F9FC` (`--color-canvas`) | **1.17:1** | Same |
| `#E3E8EF` on `#F0F4F8` (`--color-surface-secondary`) | **1.11:1** | Same |
| `#C8CED8` (`--color-border-strong`) on `#FFFFFF` / canvas | **1.58:1 / 1.50:1** | Also below 3:1 |
| `#858995` (`--color-text-tertiary`) on white / canvas / secondary | **3.49:1 / 3.31:1 / 3.16:1** | Passes 3:1 on all three light surfaces |
| `#626570` (`--color-text-secondary`) on white / canvas | **5.81:1 / 5.51:1** | Comfortably passes |

### How the library handles it today

- **Interactive controls do not rely on `--color-border-default`.** Input frames use
  `--color-text-tertiary` (`#858995`, 3.49:1 on white) and the measured QA confirms the input
  outline and focus ring are visible. Checkbox/radio boxes and switch tracks use
  `--color-text-secondary` (`#626570`, 5.81:1). Buttons: primary has a yellow fill with charcoal
  text; tertiary and destructive do not depend on the border; the secondary button uses
  `--color-border-default` per the preserved Button Pilot, but its white pill on the canvas is
  also distinguishable through its label and 44px shape — its boundary alone would not meet 3:1.
- **`--color-border-default` remains in use for non-essential structure:** card outlines
  (`.gc-card--standard/data/editorial`), card header/footer dividers, tab-list baseline, inline
  message outer border, dialog/sheet header separators, dock, community action separators and
  a few business card borders. In those roles it is a grouping/decoration line; removing it would
  not hide an operable control or the only cue for a component's presence.
- **`--color-border-strong`** is used for disabled control frames, hover borders and a few
  accent outlines; disabled states are also conveyed by `disabled`/`aria-disabled` semantics and
  reduced-emphasis text, not by border contrast alone.

### Recommendation (pending design-owner review)

1. Keep `--color-border-default` as a **decorative/grouping** token only; document in `../../DESIGN.md`
   that it must never be the sole indicator of an interactive control boundary.
2. Reserve `--color-border-strong` for functional boundaries instead of `#C8CED8`, or add a new
   `--color-border-control` token at **`#858995`** (3.49:1 on white, 3.31:1 on canvas, 3.16:1 on
   `--color-surface-secondary`). `#858995` already exists as `--color-text-tertiary`, so reusing
   the same neutral keeps the palette compact and harmonizes with the input frame.
3. Optionally raise `--color-border-default` for functional borders to `#858995` in a future
   minor version, but only together with a `../../DESIGN.md` update and a visual refresh of cards
   (flat cards would look noticeably heavier); this is why it was not done in this pass.
4. A stronger, lower-risk alternative is to keep card borders light but ensure every card has
   either a heading, icon or surface shift that identifies it without the border.

### Other contrast notes

- Brand yellow `#FED415` is 1.43:1 on white and is only used with charcoal `#272831` text
  (10.21:1) or as a large filled surface, never for text/icons on white.
- `--color-text-tertiary` (`#858995`, 3.49:1 on white) is used for helper-style labels, input
  frames and non-essential metadata; it is not used for body copy. If any tertiary text is later
  found conveying essential information, it should move to `--color-text-secondary` (5.81:1).
- Status text/bg pairs pass 4.5:1: success 4.80:1, warning 5.18:1, error 5.33:1.

---

## 4. Component-level decisions

### 4.1 Foundations

| Decision | Rationale |
|---|---|
| 47 stroke icons defined in `foundations/icons.js` as inline SVG strings, 24px grid, `currentColor`, `aria-hidden` by default | One dependency-free source for all components and the showcase; recolorable through tokens; decorative by default and opt-in labelled when needed |
| No icon font, sprite sheet or external icon dependency | Keeps offline preview working; avoids extra network requests |
| `GCIcons.svg` accepts both positional and options-object signatures | Ergonomic use in template-like code and avoids the earlier `[object Object]` sizing bug when options were passed positionally |
| Typography specimens show English and Chinese side by side with SF Pro Text for English and PingFang SC for Chinese (updated 2026-12-26; previously Manrope/Inter + Noto Sans SC) | `../../DESIGN.md` requires bilingual readability. Both are system fonts resolved from one shared stack; QA verifies rendered platform fonts with CDP `CSS.getPlatformFontsForNode` instead of relying only on `document.fonts.check` (see §7) |

### 4.2 Basic components

| Decision | Rationale |
|---|---|
| Input error paragraph is always present in the DOM (hidden until an error) and toggled by `setFieldState()` with `role="alert"`; `aria-describedby` is recomputed so hidden helper/error nodes are not referenced | Validation errors frequently appear after initial render (e.g. the Recognition Result correction form); without a pre-existing node `setFieldState({ error })` could not announce or display them. Verified by QA and regression-tested in the recognition flow |
| Checkbox/radio/switch errors use `role="alert"`; helper text does not | Errors need immediate announcement; helper text is static description and would be noise if announced as an alert |
| Input frames use `--color-text-tertiary`; choice boxes and switch tracks use `--color-text-secondary` | Meets 3:1 non-text contrast without changing `--color-border-default` (see §3) |
| Switch is a native `<input type="checkbox" role="switch">` with native `checked` state (no manual `aria-checked`) | Native state and keyboard behavior are reliable; a hand-maintained `aria-checked` would duplicate and could drift. QA verifies role, type and `.checked` |
| Checkbox indeterminate is a visual property (`input.indeterminate = true`) without a separate ARIA state | Native indeterminate is a presentation property; mixed state is announced by browsers based on the property |
| Chip is a native `<button type="button" aria-pressed>`; no custom keydown handler | Native buttons already activate on Enter/Space; adding synthetic key handlers caused double activation risk. QA uses real CDP key events |
| Removable chip uses a nested real button with `removeLabel`, and the showcase supplies focus management after removal | A chip that is itself a button cannot contain another button; the consumer owns focus placement in context |
| `forceState` exists only to render static disabled/selected/focus specimens in the showcase | Keeps inspection surfaces complete without faking real disabled semantics (`disabled` attribute is still used for actual disabled demos) |
| Badge and Tag share variant names; Tag adds `outline`; Badge adds `dot` and `health-risk` | Badges signal status (may include a dot/icon), tags classify content (outline variant for quieter taxonomy); both remain non-interactive |

### 4.3 Composition components

| Decision | Rationale |
|---|---|
| Interactive Card renders a native `<button>` and uses `aria-pressed` when `selected != null`; other cards render `<article>` by default | Real button semantics for the clickable case and keyboard activation for free; non-interactive cards avoid implied click affordance |
| Tabs: root gets `id` when `opts.id` is passed (also used for ARIA id prefix), panels get `tabindex="0"`, `selected` names the initial tab | Consumers need to target the root by id (QA selector); a focusable panel lets keyboard users scroll long tab content; API exposes `_gcTabs.select/getSelected` |
| Segmented control implements `radiogroup`/`radio` with roving tabindex and arrow keys rather than native radio inputs | Preserves a compact pill visual without restyling native radios; full keyboard pattern and `aria-checked` are implemented and QA-verified |
| Progress track is omitted when no target exists (`hasTarget: false` or no `max > 0`), and only the measured value is shown | A progress bar implies a goal; without a validated target it would fabricate one. This is the visual counterpart of the data rule “no invented thresholds” |
| Over-target values clamp the bar at 100% and clamp `aria-valuenow` to `max`, while visible text and `aria-valuetext` report the real value plus “above target” | The bar must not overflow its track, and screen-reader users must receive the same actual value as sighted users. QA checks the clamp and `aria-valuetext` |
| Indeterminate progress uses `aria-busy` and a moving segment, with motion stopped under reduced motion | Signals activity without a fake percentage |
| Dialog and Bottom Sheet use native `<dialog>` + `showModal()` | Provides focus trapping, inert background, Escape handling and top-layer stacking without custom trap code; matches accessibility expectations |
| Single modal implementation (`buildModal`) with `kind` styling differences; bottom sheet deliberately has no drag handle | Avoids duplicated behavior; a handle would imply a drag gesture that is not implemented |
| Close flow: `onClose` is invoked by `notifyClosed()` from `finishClose()` (idempotent, once per open) and also from the native `close` event | `dialog.close()` queues the `close` event asynchronously; headless/throttled environments and some browsers can defer that task, leaving consumer cleanup (element removal, focus management) pending. Calling `onClose` deterministically after closing and de-duplicating keeps behavior identical in normal browsers and reliable in automation. Re-opening resets `closedNotified` |
| Modal close animation is 190ms via `setTimeout` using existing motion rhythm and skipped under `prefers-reduced-motion`, then closes | Matches the motion tokens (between `--motion-base` 180ms and `--motion-slow` 240ms) without adding a token; reduced motion is instant |
| Backdrop click closes only when `event.target === dialog` and `dismissible !== false` | Clicks inside the dialog content must not dismiss; Escape and close buttons remain available |
| Toaster is single-item by design, always polite (`role="status"`), pauses on hover/focus, default 5000ms | Matches the non-blocking toast pattern; single-item avoids stacked announcements and visual clutter; pause-on-hover/focus is a WCAG 2.2.1 courtesy |
| Toast tones share the charcoal surface and differ by icon/class rather than hue | Toast text sits on charcoal for strong contrast on any page background; an error toast is not distinguished by color alone because the message and icon carry the tone |
| Error Inline Message defaults to `role="alert"`; other variants default to `role="status"` | Errors are assertive; informational messages are polite. Consumers can override with `role` if needed |
| Dismissible inline messages remove themselves; the showcase returns focus to a Restore action | Focus must not be lost when the focused dismiss control disappears; the component removes the node and consumers own focus target selection |

### 4.4 Business components

| Decision | Rationale |
|---|---|
| Health-risk badge uses a neutral charcoal outline (`--color-text-primary` on `--color-surface-primary`), not `--color-error` | `../../DESIGN.md` has no validated risk palette; borrowing error red would imply a severity the system has not validated and could alarm users. The neutral outline plus label and icon keeps it legible without assigning meaning. Any future risk palette must be validated in `../../DESIGN.md` first |
| Health-risk badge height is auto with wrapping label (`overflow-wrap: anywhere`) | Risk labels are required information (“Not enough information”); ellipsis truncated them at 320px. Wrapping preserves the complete label |
| Risk Indicator renders only the neutral “Not enough information” state in the showcase; no risk thresholds, grades or recommendations are computed | `../../DESIGN.md` safety rules: no invented medical thresholds, unapproved risk labels or recommendations. The API accepts validated `label`/`level`/`reason`/`nextStep` from product logic, but the component itself never derives them. QA asserts no level badge, no threshold copy and no error color in the insufficient state |
| Risk level badge stays `neutral` unless the consumer passes a product-approved `levelVariant` | No risk color mapping is invented by the component |
| Risk card always carries the informational note (“not a medical diagnosis”) | Keeps the boundary between informational support and medical advice visible |
| Nutrient Progress reuses Progress and suppresses the track when no validated target exists; over-target shows the actual value | Shares the Progress rules and tokens, and avoids implying a goal that has not been validated |
| Nutrition Summary primary figure is confirmed intake with a `success` “Confirmed intake” badge; priorities use Nutrient Progress; all numbers supplied by consumer | `../../DESIGN.md` requires confirmed values to be visually distinct from AI estimates and not to present estimates as confirmed facts. No sums are computed inside the component |
| Food Item provenance is shown as a Badge with label + icon + variant on a full-width meta row below the name/edit row | Source must be conveyed by text and icon, not color alone; the earlier layout placed the badge beside the edit button in a narrow column where labels truncated at 320–1440px. The full-width row removes truncation without hiding provenance |
| Food Item nutrition label defaults to “Estimated nutrition (provisional)” for `ai-candidate` and “Nutrition” otherwise; caller can override | Distinguishes provisional AI estimates from confirmed data at the point of display |
| Planned food items always show “Planned ingredient — not counted as consumed.” | `../../DESIGN.md` §11.1 / content rule: planned ingredients must never read as consumed records |
| Recognition Result is a state machine (`idle`, `recognizing`, `candidate`, `needs-correction`, `confirmed`, `failed`) with explicit Confirm and Edit/replace actions; candidate uses “AI candidate · provisional” | Confirmation is an explicit user act; no auto-confirm, no fabricated confidence percentage. Correction is inline and validated (name present, weight > 0) |
| Recognition correction form reuses `GCBasic.createInput` + `setFieldState` and focuses the first invalid field | Exercises the shared error-announcement path and keeps keyboard users on the error they must fix |
| Recognition root is an `aria-live="polite"` region and exposes `_gcRecognition` API (`setState`, `getState`, `getData`, `setData`) | State changes triggered by the user or demo controls are announced; consumers can drive the component from product logic |
| Weighing Status uses an explicit `simulated` flag; when true it always shows the “Simulation Mode” badge, “Simulated device · demo data” subtitle and, for captured readings, “Simulated value — not a real scale reading.” | `../../DESIGN.md` requires simulation data to be marked explicitly. Without a hardware connection the showcase never presents a simulated value as a real reading; no Bluetooth/hardware code is included |
| Weighing states and actions: disconnected→Reconnect, connecting→indeterminate Progress, connected→instruction, weighing→spinner, captured→value+unit+Use this weight, failed→error Inline Message+Retry | Every state has text, an icon/badge variant and an obvious next action; actions are callbacks (`onAction`) so the product owns transitions |
| Meal Record forces status “Awaiting portion” whenever `portionStatus === 'awaiting'`, hides confirmed totals and shows the confirmation Segmented control + Confirm portion button; draft also shows no totals | Pending-portion totals must never read as confirmed intake. Forcing the status prevents contradictory combinations such as `status: 'confirmed'` with an unconfirmed portion |
| Confirmed totals are supplied by the consumer after `onConfirmPortion`; the showcase maps each portion to sample values | No nutrition arithmetic or portion math is embedded in the component; sample values are fictional and labelled demo data |
| Meal Record sync states: `syncing` → indeterminate Progress with `aria-busy`; `sync-failed` → error Inline Message with Retry sync (data kept) and optional Edit | Honest feedback for an in-progress or failed save without discarding the user's record |
| Food rows inside Meal Record reuse the five provenance labels/icons | Consistent provenance language across food item, recognition and meal record surfaces |
| Community card like/bookmark toggle native buttons with `aria-pressed`; counts update locally unless callbacks own data; accessible names include action and count | Immediate, predictable state feedback; callbacks allow a backend to own counts. Comment/Share are callbacks only — comment composers and share sheets are out of scope |
| Editorial media placeholder is a labelled `role="img"` block; real images use `alt` (empty when decorative) | Avoids unlabelled imagery while keeping the editorial layout without external assets |
| Floating Dock: five destinations, each at least 44px wide, labels never ellipsized, `aria-current="page"` on the active item; central “Scan” item visually emphasized without changing target size | Navigation must remain operable at 320px; extra width is allocated to the longer “Community” label instead of truncating it. A contained preview variant exists for the showcase; production is fixed to the bottom edge |
| Dock layout at ≤380px: contained preview dock widens to `calc(100% - 8px)` and showcase page/card padding tightens at ≤360px | Gives the five items the 232px they need at 320px while keeping the page free of horizontal overflow (verified by the overflow, truncation and target checks at 320px EN/ZH) |

---

## 5. Showcase decisions

- The showcase is a QA and designer-inspection surface, not a product screen. Demo state is
  local and resets on reload or language re-render.
- Every state that affects comprehension (disabled, loading, error, awaiting, simulated, failed,
  no-information risk) has a live control or is present simultaneously so reviewers can inspect it
  without reading source.
- The language toggle re-renders and updates the URL with `?lang=zh` so Chinese views are
  shareable and QA can open them directly.
- The Responsive preview frames are visual/layout previews built with container queries, not
  iframes; interactive controls inside remain real (docks update `aria-current`, etc.).
- Reduced-motion QA emulates `prefers-reduced-motion: reduce` and asserts animations,
  transitions and smooth scrolling are disabled.
- Fixed production dock is shown in a stage (`contained` variant used inside preview frames) so
  it cannot cover showcase content or intercept taps in QA.

---

## 6. Unresolved visuals and open questions

| Item | Status / recommendation |
|---|---|
| `--color-border-default` contrast | Explicitly evaluated in §3; token left unchanged pending design-owner decision. Recommend restricting it to decorative use and introducing/using `#858995` for functional boundaries |
| Validated risk palette and labels | Not defined in `../../DESIGN.md`. The neutral `health-risk` outline and “Not enough information” state are placeholders for validated product content; a future palette must also encode severity with text/icon, not color alone |
| Risk thresholds, grades, recommendations | Intentionally absent. Product/clinical owners must supply validated content via options; the library must not invent them |
| Font delivery (updated 2026-12-26) | English and Chinese use system fonts (SF Pro Text / PingFang SC stacks), so no webfont request or bundled file is required for either. The preview-only Google Fonts stylesheet now loads only JetBrains Mono (technical labels) and Noto Sans SC (last-resort Chinese fallback); production delivery of those two remains open, and Windows/Linux fallback rendering has not been visually audited |
| Bottom-sheet drag gesture | Not implemented (no handle, explicit dismissal only). If added later, it needs pointer/touch support, keyboard parity and reduced-motion behavior |
| Brand teal usage | `#6DACAA` remains available for large decorative brand shapes; it cannot be used for small text, thin icons or progress fills. `--color-brand-secondary-strong` is the accessible companion |
| Button secondary border | Preserved from the pilot (`--color-border-default`) to keep the 35-check baseline. If §3's recommendation is adopted, the secondary button border should move to the functional border token in the same update |
| Stacked modal sheets | Only one modal at a time is implemented/verified; stacking behavior is untested |
| RTL/bidirectional support | Components use standard CSS but no RTL mirroring or logical-property audit has been done; not required for current zh/en scope |
| High-contrast / forced-colors mode | Not specifically designed or tested; native `<dialog>`, real text and icons should mostly survive but Windows High Contrast Mode is listed as not tested in the QA report |

---

## 7. Addendum — global font system update (2026-12-26)

**Taste Skill role.** Taste Skill 2.6 (`design-taste-frontend`) was installed with
`npx skills add Leonxlnx/taste-skill --skill design-taste-frontend` into
`.agents/skills/design-taste-frontend` and is used as a visual-design assistant and
browser-QA guide only. At the time of this addendum SuperHi was the sole visual master and
`../../DESIGN.md` was the authority. Superseded 2026-12-28: `../../DESIGN.md` v2.0 (Warm
Editorial Health Tech) is the current authority; external references are secondary
inspiration only. No Taste Skill template, `starter.html` or `system.css` was copied into the
project, and none of its checks overrode product UX, business logic or existing component
styles. Only font-related declarations, showcase font specimens/copy and documentation were
changed; component CSS/JS logic and legacy files were left untouched.

### Typography decision

| Before | After |
|---|---|
| Manrope for display, Inter for body, JetBrains Mono for numbers/technical labels, Noto Sans SC for Chinese; Manrope + Inter + JetBrains Mono + Noto Sans SC requested from Google Fonts | **SF Pro Text** for English headings, body, buttons and labels; **PingFang SC** for Chinese headings, body, buttons and labels; JetBrains Mono kept only for code/technical identifiers; Noto Sans SC kept only as the last-resort Chinese fallback |
| `--font-display` and `--font-body` had different stacks | Both tokens share one bilingual system stack: `"SF Pro Text", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif` |
| `--font-mono: "JetBrains Mono", monospace` | `--font-mono: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace` |
| Google Fonts stylesheet requested Inter, Manrope, JetBrains Mono and Noto Sans SC | Google Fonts stylesheet requests **only** JetBrains Mono and Noto Sans SC; no Google Fonts request is made for SF Pro Text or PingFang SC |
| Showcase hero title used font-weight 800 (outside the 400–700 token scale) | Normalized to token weight 700 (`--font-weight-bold`); no weight 800 remains in the library |

**Why:**

- SF Pro Text supplies Latin and numeric glyphs and PingFang SC supplies Chinese glyphs from
  the same CSS stack, so mixed Chinese/English text switches scripts automatically with no
  extra language classes or conditional loading.
- Both are operating-system fonts on Apple platforms; they are not Google Fonts and are not
  bundled in this project. This removes the Manrope/Inter webfont dependency and its network
  cost while keeping the documented cross-platform fallbacks.
- JetBrains Mono stays for token names, code and technical labels where monospace carries
  meaning. Ordinary nutrition numbers use the SF Pro Text stack with
  `font-variant-numeric: tabular-nums` and are no longer monospaced.
- Semantic token names (`--font-display`, `--font-body`) are preserved so existing component
  CSS inherits the new families without per-component restyling; Button Pilot layout,
  interactions and size tokens were not changed.

**Verification** (Chrome 159 headless on macOS, CDP `CSS.getPlatformFontsForNode` plus the
existing layout/ARIA regression suites):

- English headings, body, buttons and numeric values report **SF Pro Text**; Chinese
  headings, body and buttons report **PingFang SC**; mixed Chinese/English text reports both
  fonts in the same element.
- Computed `font-family` for both `--font-display` and `--font-body` consumers begins with
  `"SF Pro Text"` and includes `"PingFang SC"`; Google Fonts stylesheet/resource URLs contain
  neither `Inter` nor `Manrope`.
- Tabular nutrition numerals keep `font-variant-numeric: tabular-nums` on the SF Pro Text
  stack.
- Layout overflow checks still pass at 1440/1024/768/390/320px (English) and 320px (Chinese);
  full results, fixed issues and remaining caveats are in `docs/qa-report.md`.

**Caveats:** SF Pro Text and PingFang SC exist only on Apple platforms. Windows and Linux
users receive the documented fallbacks (Helvetica Neue/Arial for English; Microsoft YaHei or
Noto Sans SC for Chinese); those non-Apple renderings were not visually audited in this
pass and should be checked before production rollout.

---

## 8. Documentation migration addendum (2026-12-28)

- `../../DESIGN.md` and `../../Component-Usage.md` at the project root are the single formal
  authorities, based on the retained `../../DESIGN-v2.0.md` and
  `../../Component-Usage-v2.0.md` source files. `../../DESIGN.html` and
  `../../Component-Usage.html` are visual handbooks generated from the Markdown authorities;
  the Markdown files remain the source of truth.
- The previous baseline documents were preserved unchanged under
  `archive/DESIGN-v1.1.md` and `archive/components-v1.0.md`.
- No token values, component CSS/JS behavior or showcase visuals were changed in this
  migration. Comments and documentation references were updated to point at the root
  authority files.
- The editorial display serif from `../../DESIGN.md` §4.2 is not yet assigned a font family or
  token; no serif token was added until the font is approved.
- Open items: approve the editorial serif family/token, obtain the approved 390 × 844 Home
  SVG reference, and run the Showcase (42 checks) and Button Pilot (35 checks) QA after the
  next visual component change.
