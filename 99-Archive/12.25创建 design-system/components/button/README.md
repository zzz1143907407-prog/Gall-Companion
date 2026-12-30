# Gall Companion — Button

Reusable Button component for the Gall Companion Design System, implemented from
`../../../DESIGN.md` §8.1 (Buttons), §3.1 (color usage), §6 (shape, borders and elevation),
§11 (accessibility), §12 (motion), and §15 (implementation governance). The component API
contract is in `../../../Component-Usage.md` §3.1.

- **Stack:** dependency-free HTML, CSS, and vanilla JS
- **Visual reference:** Warm Editorial Health Tech direction in `../../../DESIGN.md`; the
  Button Pilot visual and behavior remain preserved for the 35-check QA baseline
- **External references:** secondary inspiration only; they do not override `DESIGN.md`
- **Skill support:** UI/UX Pro Max guidance used for focus, touch targets, loading,
  color-independence, and reduced-motion review

## Files

| File | Purpose |
|---|---|
| `../../tokens/tokens.css` | Shared design tokens from `../../../DESIGN.md` |
| `button.css` | Reusable Button styles, variants, sizes, states |
| `button.js` | Small `GCButton` helper for DOM creation and loading state |
| `../../showcase/button-showcase.html` | Interactive visual QA showcase |
| `../../showcase/button-showcase.css` | Showcase-only layout and chrome |
| `../../showcase/button-showcase.js` | Showcase interactions and demo data |

## Anatomy

```html
<button class="gc-button gc-button--primary gc-button--md" type="button">
  <span class="gc-button__icon" aria-hidden="true"><!-- optional leading SVG --></span>
  <span class="gc-button__label">Save meal</span>
  <span class="gc-button__icon" aria-hidden="true"><!-- optional trailing SVG --></span>
</button>
```

Slots: optional leading icon, label, optional trailing icon. Icon-only buttons omit
the label slot and **must** provide an accessible name with `aria-label`.

## Variants

| Variant | Class | Surface / text | Usage |
|---|---|---|---|
| Primary | `gc-button--primary` | Brand yellow `#FED415` + charcoal `#272831` | Main action in a view |
| Secondary | `gc-button--secondary` | White + charcoal + 1px `--color-border-default` | Supporting action |
| Tertiary | `gc-button--tertiary` | Transparent + charcoal | Low-emphasis inline action |
| Destructive | `gc-button--destructive` | `--color-error-bg` + `--color-error-text` + `--color-error` border | Irreversible actions only |

- Exactly one primary action should dominate a typical screen section.
- Primary buttons are flat by default. Add `gc-button--emphasis` **only** for a
  high-emphasis brand moment to use `--shadow-button` (`0 4px 0 #272831`).
- Destructive uses explicit labels such as “Delete entry”; it is not a generic cancel style.

## Sizes

| Size | Class | Visual height | Horizontal padding | Label | Icon slot | Target |
|---|---|---:|---:|---:|---:|---|
| Small | `gc-button--sm` | 36px | 12px | 14 / 21px | 16px | 44×44px via extended hit area |
| Medium | `gc-button--md` | 44px | 16px | 16 / 24px | 20px | 44×44px |
| Large | `gc-button--lg` | 52px | 20px | 18 / 27px | 24px | 44×52px |

- Radius: `--radius-pill` (999px).
- Label weight: 500; family: `--font-body` (SF Pro Text for English, PingFang SC for Chinese; updated 2026-12-26).
- All sizes have `min-width: 44px`.
- Small uses a transparent `::before` inset of `-5px` (measured from the 34px padding
  box inside its 1px borders) to extend 4px beyond its outer edge, giving a 44×44px
  interactive target while keeping the 36px visual pill. Keep at least 8px spacing
  between adjacent controls.

## States

| State | Class / trigger | Behavior |
|---|---|---|
| Default | base | Variant surface and label |
| Hover | native `:hover` on hover-capable devices | Surface darkens or border strengthens; 180ms ease-in-out |
| Pressed | native `:active` / `data-force-state="pressed"` in showcase | Immediate darker surface, 120ms ease-out; no layout shift |
| Focus-visible | native `:focus-visible` / `data-force-state="focus"` in showcase | 2px `--color-focus-ring` outline, 2px offset (4px on emphasis) |
| Loading | `.is-loading` + `aria-busy="true"` + `aria-disabled="true"` | Variant surface stays visible; spinner replaces icon; label remains; duplicate activation blocked |
| Disabled | native `disabled` (or `aria-disabled="true"`) | Neutral `--color-surface-secondary`, `--color-text-disabled`, no hover/shadow/lift |
| Success | `.is-success` temporarily | `--color-success-bg` + `--color-success-text`; text/icon must communicate the meaning, not color alone |

`data-force-state="hover|pressed|focus"` is a showcase/QA-only hook. Production UI
should use native interaction states.

## Usage

Include the token, component, and behavior files:

```html
<link rel="stylesheet" href="../tokens/tokens.css">
<link rel="stylesheet" href="../components/button/button.css">
```

### Text button

```html
<button class="gc-button gc-button--primary gc-button--md" type="button">
  <span class="gc-button__label">Save meal</span>
</button>
```

### Leading icon

```html
<button class="gc-button gc-button--primary gc-button--md" type="button">
  <span class="gc-button__icon" aria-hidden="true"><!-- rounded 1.8px SVG --></span>
  <span class="gc-button__label">Add meal</span>
</button>
```

### Trailing icon

```html
<button class="gc-button gc-button--secondary gc-button--md" type="button">
  <span class="gc-button__label">Continue</span>
  <span class="gc-button__icon" aria-hidden="true"><!-- rounded 1.8px SVG --></span>
</button>
```

### Icon only

```html
<button
  class="gc-button gc-button--primary gc-button--md gc-button--icon-only"
  type="button"
  aria-label="More options"
>
  <span class="gc-button__icon" aria-hidden="true"><!-- rounded 1.8px SVG --></span>
</button>
```

For small icon-only buttons, add `gc-button--sm`; the hit area still expands to 44×44px.

### Optional brand emphasis

```html
<button class="gc-button gc-button--primary gc-button--emphasis gc-button--lg" type="button">
  <span class="gc-button__label">Start scan</span>
</button>
```

### JavaScript helper

```html
<script src="../components/button/button.js"></script>
<script>
  const button = GCButton.create({
    variant: 'primary',
    size: 'md',
    label: 'Save meal',
    leadingIcon: '<svg …>…</svg>', // trusted SVG markup or a DOM Node
    onClick: async () => {
      GCButton.setLoading(button, true);
      try {
        await saveMeal();
        button.classList.add('is-success');
        // Update the visible label and pair with an aria-live status message.
      } finally {
        GCButton.setLoading(button, false);
      }
    }
  });
  document.querySelector('#actions').appendChild(button);
</script>
```

`GCButton.create(options)` supports:
- `variant`: `primary | secondary | tertiary | destructive`
- `size`: `sm | md | lg`
- `label`: visible label text, also used as fallback accessible name
- `ariaLabel`: accessible name (required in practice for icon-only)
- `leadingIcon`, `trailingIcon`: trusted SVG string or DOM Node
- `iconOnly`: boolean
- `emphasis`: boolean (adds `gc-button--emphasis`)
- `disabled`, `loading`: booleans
- `type`, `id`, `name`, `value`, `title`, `className`, `onClick`, `forceState`

`GCButton.setLoading(button, true | false)`:
- keeps keyboard focus on the button (uses `aria-disabled`, not native `disabled`)
- blocks duplicate activation with a capture-phase click guard
- sets `aria-busy="true"` and `aria-disabled="true"` while loading
- keeps the label and measured width to avoid layout jump
- restores prior attributes/state when called with `false`

Icon SVG strings passed to the helper are treated as trusted markup.

## Interaction specification

**Format:** Component + Trigger + Behavior + State + Motion + Fallback.

| Component | Trigger | Behavior | State | Motion | Fallback |
|---|---|---|---|---|---|
| Button | Pointer click | Invoke action once; immediate visual press feedback | Pressed → Default / Loading / Success | Surface 180ms `motion.base` ease-in-out; pressed 120ms `motion.fast` ease-out | Native `<button>` works without JS |
| Button | Keyboard Enter / Space | Invoke the focused button; focus remains | Focus-visible → Pressed | Same pressed feedback; motion is not the only cue | Native button semantics and tab order |
| Button | Loading (`setLoading(true)`) | Prevent duplicate submission; keep label, focus, and width; set `aria-busy` + `aria-disabled` | Loading | Spinner `calc(motion.emphasis * 2)` linear; transitions 180ms base | Reduced motion: static ring; label, busy state, and status text remain |
| Button | Disabled | Prevent activation; native `disabled` removes from tab order | Disabled | No hover, shadow, or lift | Native disabled semantics; readable token treatment |
| Button | Success | Temporary confirmation via `.is-success`; pair with live-region message | Success | Surface 180ms `motion.base` | Text/icon carries meaning; never color alone |
| Button | Focus-visible | Persistent 2px outline, 2px offset until focus moves | Focus-visible | Immediate | Forced-colors mode uses `Highlight` |
| Button | Hover | Darken surface or strengthen border on hover-capable devices | Hover | 180ms `motion.base` ease-in-out | Skipped on touch / `hover: none` |
| Button | `prefers-reduced-motion: reduce` | Remove transitions; stop spinner rotation | Any | None | Label, icon, state color, and live-region text remain |

## Reduced motion

`button.css` includes:

```css
@media (prefers-reduced-motion: reduce) {
  .gc-button { transition: none; }
  .gc-button__spinner { animation: none; }
}
```

The loading label and `aria-busy` state remain, so loading is still perceivable without
rotation.

## Accessibility notes

- Minimum target: 44×44px; Small visually stays 36px high but expands its hit area.
- Focus ring uses `--color-focus-ring: #287B8A` with 2px outline; checked on white and
  canvas. Do not remove focus outlines.
- Primary uses charcoal on yellow (`10.21:1`), never white on yellow.
- Supporting brand teal uses charcoal (`5.67:1`), never small white text
  (`2.58:1` against teal).
- Destructive text on error background is `5.33:1`; success text on success background
  is `4.80:1`.
- Disabled uses the confirmed `--color-text-disabled` token; disabled controls are
  exempt from WCAG text contrast but remain visually distinct from enabled controls.
- Loading is not color-only: spinner + `aria-busy` + optional status text.
- Success is not color-only: label/icon + optional live-region confirmation.
- Icons are decorative (`aria-hidden="true"`) or the button has an accessible name.

## Implementation notes / unresolved design decisions

- **Secondary border contrast:** `--color-border-default` (`#E3E8EF`) on white is
  `1.23:1` and on canvas `1.17:1`. `../../../DESIGN.md` §6.2 and the decision log flag
  this as too low for a control's sole boundary, while the preserved Button Pilot keeps
  the subtle 1px border for Secondary to protect the 35-check baseline (see
  `../../docs/decisions.md` §3). This remains a design-system decision if stronger
  non-text contrast is required.
- **Fonts:** the family comes from `--font-body`: SF Pro Text for English and PingFang SC for
  Chinese (system fonts, updated 2026-12-26). The showcase loads only JetBrains Mono
  (technical labels) and Noto Sans SC (last-resort Chinese fallback) from Google Fonts for
  previews; SF Pro Text and PingFang SC are never fetched from Google Fonts.
- **Dark mode:** not specified; showcase sets `color-scheme: light`.
- **Health risk semantics:** not used by Button and not invented here.

## Showcase

Open `../../showcase/button-showcase.html` through a local static server. It includes:
- variants × sizes matrix
- forced-state rack for all variants
- live loading → success demo
- icon combinations and icon-only sizes
- English and Chinese labels
- interactive playground with generated markup
- interaction contract table
