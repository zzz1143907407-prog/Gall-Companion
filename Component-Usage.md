# Gall Companion Design System --- Component Usage

**Version 2.0 · Updated 2026-12-28 · Vanilla HTML, CSS and JavaScript ·
No framework, no build step, no runtime dependencies.**

This library extends the QA-passed Button Pilot into a reusable
component kit for the Gall Companion product surface. It follows the
root `DESIGN.md` as the single design authority. The current product
visual reference is the latest approved 390 × 844 Gall Companion Home
screen SVG.

**Visual direction: Warm Editorial Health Tech.** The interface is
bright, warm, food-first, editorial and mature-friendly. Yellow leads
the visual hierarchy; Teal supports it; white and light neutral surfaces
carry most content. Expressive display typography is reserved for
selected editorial/hero moments, while system typography remains
responsible for controls, data and dense information. The result should
feel confident and welcoming rather than childish, clinical,
cold-minimal or visually heavy.

External references are inspiration only. They do not override the
product's approved Home screen or `DESIGN.md`. This document describes
component implementation and usage; it does not authorize changes to
existing component APIs, business logic, tokens or QA behavior unless
explicitly stated.

Nothing here modifies the legacy demos, `component-library/`,
`figma-export/`, or backups.

Unless explicitly rooted, implementation paths (`tokens/...`,
`foundations/...`, `components/...`, `showcase/...`, `docs/...`) are relative
to `design-system/`. The authority documents live at the project root:
`DESIGN.md`, `Component-Usage.md`, `DESIGN.html` and `Component-Usage.html`.

-   **Unified showcase:** `design-system/showcase/index.html` (also opens
    with `?lang=zh`)
-   **Button Pilot showcase (preserved):**
    `design-system/showcase/button-showcase.html`
-   **Decision log:** `design-system/docs/decisions.md`
-   **QA report:** `design-system/docs/qa-report.md`
-   **Button-specific API:**
    `design-system/components/button/README.md`

------------------------------------------------------------------------

## 0. Version 2.0 visual update

Version 2.0 updates the design language and component-use guidance while
preserving the existing vanilla implementation, component factories,
options, callbacks, state models, accessibility contracts and QA
baselines.

### 0.1 Visual principles

1.  **Warm editorial clarity:** use strong hierarchy, generous but
    purposeful whitespace, clear alignment and carefully paced content.
    Avoid visual noise and excessive decoration.
2.  **Food-first communication:** food names, portions, ingredients and
    meal context should be immediately recognizable. Nutrition data
    supports the food story; it should not overwhelm it.
3.  **Yellow-led identity:** the established brand Yellow is the primary
    expressive surface and focal accent. Teal is a supporting color for
    scan/device-related areas and secondary emphasis. White and light
    neutrals provide readable content surfaces.
4.  **Mature friendliness:** use approachable language, considered
    typography and restrained rounded geometry. Avoid childish
    illustrations, excessive pills, bubbly shapes, oversized decorative
    icons or playful effects that reduce trust.
5.  **Editorial typography:** a display serif may be used for selected
    hero or editorial headlines when the approved screen calls for it.
    Do not apply display typography to form labels, buttons, nutrition
    values, navigation labels or dense operational UI.
6.  **Quiet components:** components should establish hierarchy through
    spacing, typography, alignment and surface contrast before adding
    borders, shadows, badges or icons.
7.  **Functional emphasis:** color, weight and size must communicate
    real hierarchy or state. Never add visual emphasis solely to make a
    component look more decorative.
8.  **Consistent product language:** the Home screen is the current
    visual benchmark. Other screens should feel like the same product,
    not separate design experiments.

### 0.2 Color hierarchy and restrictions

-   Preserve the existing token values. Do not introduce new colors or
    expand the palette without an explicit design-system decision.
-   Visual area hierarchy: **Yellow \> Teal \> black/gray**.
-   Use Yellow for the primary brand presence and selected high-value
    moments; do not turn every component into a yellow block.
-   Use Teal as a supporting accent, especially for scan, weighing and
    secondary information. The existing Teal is not suitable for small
    text or thin icons on white at its documented contrast ratio.
-   Use white and existing light neutral surfaces for readable cards and
    content regions.
-   Use charcoal/gray primarily for typography, icons, dividers and
    limited structural contrast. Do not use large dark panels as a
    default surface.
-   Status colors retain their semantic meaning. Do not repurpose
    success, warning or error colors as decoration.
-   Never communicate state by color alone; pair color with text,
    iconography or another non-color cue.

### 0.3 Component styling rules

-   **Cards:** do not wrap every piece of content in a card. Use cards
    when content forms a meaningful group, needs separation, or has a
    distinct interaction. Prefer open sections and clear spacing for
    simple content.
-   **Feature/hero surfaces:** reserve strong Yellow surfaces and
    expressive typography for key product moments. Avoid stacking
    multiple competing hero surfaces on one screen.
-   **Data surfaces:** prioritize the metric, unit, context and
    confirmation state. Keep decorative borders and icons secondary.
-   **Badges and tags:** use sparingly for status, provenance or
    taxonomy. Do not use them as decoration or repeat information
    already clear from nearby text.
-   **Food items:** show the food name and actual portion/quantity
    before secondary metadata. Provenance must remain explicit,
    especially for AI candidates and planned ingredients.
-   **Buttons:** one clear primary action per local decision area where
    possible. Secondary actions should remain visually quieter. Preserve
    the Button Pilot variants and behavior.
-   **Dock/navigation:** navigation is functional infrastructure, not a
    decorative centerpiece. Keep labels readable, active state clear and
    the central Scan action recognizable without making it visually
    overpower the page.
-   **Risk information:** use neutral, calm presentation unless a
    validated product-approved risk system is supplied. Never invent
    thresholds, grades or medical claims.
-   **Shadows and borders:** use the existing tokens. Avoid adding
    elevation to every card; prefer flat surfaces and subtle separation.

### 0.4 Product rules that components must preserve

-   Nutrition Summary prioritizes **Fat, Saturated Fat, Cholesterol and
    Risk** for the current gallstone MVP.
-   Nutrition totals and risk context must be based on user-confirmed
    actual intake, not unconfirmed AI estimates or planned ingredients.
-   `CookingPlan` means planned pre-cook ingredients and quantities.
    `IngredientList` means actual weighed/edited ingredients. They are
    not interchangeable.
-   AI recognition output is a candidate only. It must not contribute to
    nutrition totals until the user explicitly confirms it.
-   Planned ingredients must never be presented as consumed intake.
-   Risk Indicator renders only validated product-provided information.
    Insufficient information remains neutral.
-   Smart Scale app states must clearly say **Simulation Mode** while
    hardware integration is not implemented. Never imply real Bluetooth
    connectivity or a real measurement in the current app.
-   Doctors and nutritionists are support/content stakeholders, not the
    primary consumer audience for the app.

------------------------------------------------------------------------

## 1. Quick start

The component modules attach to `window` (`GCUI`, `GCIcons`, `GCButton`,
`GCBasic`, `GCComposition`, `GCBusiness`) and share one token
stylesheet. Load order matters.

``` html
<link rel="stylesheet" href="tokens/tokens.css">
<link rel="stylesheet" href="components/button/button.css">
<link rel="stylesheet" href="components/basic/basic.css">
<link rel="stylesheet" href="components/composition/composition.css">
<link rel="stylesheet" href="components/business/business.css">

<script src="foundations/icons.js"></script>
<script src="components/core.js"></script>
<script src="components/button/button.js"></script>
<script src="components/basic/basic.js"></script>
<script src="components/composition/composition.js"></script>
<script src="components/business/business.js"></script>
```

``` js
const field = GCBasic.createInput({
  label: 'Food name',
  placeholder: 'e.g. Greek yogurt',
  helper: 'Used on your saved meal record.',
  required: true
});
document.querySelector('#form').appendChild(field);

const card = GCComposition.createCard({
  eyebrow: 'Lunch',
  title: 'Confirmed intake',
  description: '260 kcal from the portion you confirmed.',
  content: GCBasic.createBadge({ label: 'Confirmed', variant: 'success', icon: 'check-circle' }),
  footer: GCButton.create({ label: 'View details', variant: 'secondary', size: 'sm' })
});
```

All factories return real DOM nodes (`HTMLElement`), not framework
wrappers. Most roots also expose a small API property (`_gcInput`,
`_gcDock`, `_gcMeal`, `_gcRecognition`, ...) documented below. Each
component is styled with `gc-` prefixed classes and reads only tokens
from `tokens/tokens.css`.

### File map

  -----------------------------------------------------------------------------------
  Path                                            Role
  ----------------------------------------------- -----------------------------------
  `tokens/tokens.css`                             Color, typography, spacing, radius,
                                                  shadows, motion, layout and
                                                  component sizing tokens

  `foundations/icons.js`                          `GCIcons` --- 47 inline stroke
                                                  icons (24px grid, `currentColor`,
                                                  `aria-hidden` by default)

  `components/core.js`                            `GCUI` --- `el`, `append`, `icon`,
                                                  `nextId`, `replace`, `escapeHTML`

  `components/button/button.{css,js}`             Button (preserved from the pilot)

  `components/basic/basic.{css,js}`               Input/Field, Checkbox, RadioGroup,
                                                  Switch, Badge, Tag, Chip,
                                                  RemovableChip

  `components/composition/composition.{css,js}`   Card, Tabs, Segmented, Progress,
                                                  Dialog, Bottom Sheet, Toaster,
                                                  Inline Message

  `components/business/business.{css,js}`         Floating Organic Dock, Nutrient
                                                  Progress, Nutrition Summary, Food
                                                  Item, Recognition Result, Risk
                                                  Indicator, Weighing Status, Meal
                                                  Record, Community Content Card

  `showcase/showcase.{css,js}` + `index.html`     Unified showcase (JS-rendered,
                                                  EN/中文, responsive preview)

  `showcase/button-showcase.{html,css,js}`        Original Button Pilot showcase
                                                  (component CSS/JS unchanged; font
                                                  references/link updated 2026-12-26)

  `docs/`                                         This guide, decision log, QA
                                                  report, QA runner evidence
  -----------------------------------------------------------------------------------

### Dependency graph

``` text
tokens.css
   └─ foundations/icons.js
        └─ components/core.js
             ├─ button.js ──────────────┐
             ├─ basic.js ───────────────┤
             ├─ composition.js ─────────┤ (uses button.js + icons.js + core.js)
             └─ business.js ────────────┘ (uses button.js, basic.js, composition.js, icons.js, core.js)
```

  -----------------------------------------------------------------------
  Layer                               Reuses
  ----------------------------------- -----------------------------------
  Button                              tokens, optional icon SVG markup
                                      passed by caller

  Basic                               tokens, `GCIcons` via `GCUI.icon`,
                                      `GCUI` helpers

  Composition                         tokens, `GCButton`, `GCIcons`,
                                      native `<dialog>`

  Business                            tokens, `GCButton`, `GCBasic`
                                      (Badge, Tag, Input,
                                      `setFieldState`), `GCComposition`
                                      (Card, Progress, Segmented,
                                      InlineMessage), `GCIcons`
  -----------------------------------------------------------------------

`business.js` never imports `basic.js` or `composition.js` directly ---
consumers must load the scripts in the order shown above.

------------------------------------------------------------------------

## 2. Foundations

The Foundations section of the showcase renders every token group with
live computed values, type specimens in English and Chinese,
spacing/radius demos, elevation samples, motion previews and the full
icon set.

### 2.1 Color

  --------------------------------------------------------------------------------------
  Group                   Tokens                             Notes
  ----------------------- ---------------------------------- ---------------------------
  Brand                   `--color-brand-primary`            Yellow is the lead brand
                          (`#FED415`),                       color. Teal is a
                          `--color-brand-secondary`          supporting/decorative color
                          (`#6DACAA`)                        only; at 2.58:1 on white it
                                                             is not used for text or
                                                             thin icons.

  Derived brand           `--color-brand-secondary-soft`     Existing derived tokens for
                          (`#E2F0EF`),                       supporting badge surfaces
                          `--color-brand-secondary-strong`   and accessible progress
                          (`#287B8A`)                        fills/accent icons. Do not
                                                             add further colors. See
                                                             `decisions.md`.

  Text                    `--color-text-primary`,            Primary `#272831` on white
                          `-secondary`, `-tertiary`,         14.8:1; secondary 5.81:1;
                          `-disabled`                        tertiary 3.49:1 (large
                                                             text/decorative/input frame
                                                             only, never body copy).

  Surface                 `--color-canvas`,                  Use existing white/light
                          `--color-surface-primary`,         neutral surfaces to carry
                          `--color-surface-secondary`        content.

  Border                  `--color-border-default`           **Do not use for
                          (`#E3E8EF`),                       interactive component
                          `--color-border-strong`            boundaries.** Inputs use
                          (`#C8CED8`)                        `--color-text-tertiary`
                                                             (3.49:1) and choice boxes
                                                             use
                                                             `--color-text-secondary`.
                                                             See decision log for
                                                             contrast analysis.

  Feedback                `--color-success*`,                Paired `-bg` and `-text`
                          `--color-warning*`,                tokens pass 4.5:1: success
                          `--color-error*`                   4.80:1, warning 5.18:1,
                                                             error 5.33:1. Use
                                                             semantically, not
                                                             decoratively.

  Decorative              `--color-decor-*`                  Decoration only; do not
                                                             introduce new decorative
                                                             hues.

  Focus                   `--color-focus-ring` (`#287B8A`),  4.89:1 on white, 4.64:1 on
                          `--focus-ring-width` (2px),        canvas.
                          `--focus-ring-offset` (2px)        

  Overlay                 `--color-scrim`                    Dialog and bottom-sheet
                          (`rgba(39,40,49,.52)`)             backdrop.
  --------------------------------------------------------------------------------------

**Color application:** maintain the visual area order Yellow \> Teal \>
black/gray. This is a hierarchy, not a requirement to fill every screen
with Yellow. Charcoal and gray are for text, icons, dividers and
restrained structural contrast; avoid large dark backgrounds. Do not
create new color tokens or change established token values without an
explicit decision recorded in `decisions.md` and `DESIGN.md`.

### 2.2 Typography

-   Families (updated 2026-12-26): `--font-display` and `--font-body`
    share one bilingual system stack --- **SF Pro Text** for English
    headings, body, buttons and labels, falling back to **PingFang SC**
    for Chinese, then Microsoft YaHei / Noto Sans SC. English fallbacks:
    `-apple-system`, `BlinkMacSystemFont`, Helvetica Neue, Arial.
    `--font-mono` is JetBrains Mono (fallbacks `ui-monospace`, SF Mono,
    Menlo, Consolas) and is used only for code, token names and
    technical labels --- not for ordinary nutrition numbers.
-   **Editorial display exception:** the approved Home screen uses a
    large expressive serif headline as a specific brand/editorial
    treatment. The exact serif family must be taken from the approved
    `DESIGN.md`/implementation token; do not invent a font name or
    silently replace the system stack. Use this treatment selectively
    for hero/editorial headlines only.
-   SF Pro Text and PingFang SC are never loaded from Google Fonts or
    bundled; only JetBrains Mono and the Noto Sans SC Chinese fallback
    come from the preview Google Fonts stylesheet.
-   Weights: 400 / 500 / 600 / 700 (the showcase hero now uses 700; no
    weight 800 remains).
-   Scale: `display` 32/40, `heading-lg` 28/36, `heading-md` 24/32,
    `heading-sm` 20/28, `body-lg` 18/27, `body-md` 16/24, `body-sm`
    14/21, `caption` 12/18.
-   Nutrition values should use highly legible system typography and
    clear units. Do not use decorative serif typography for numeric
    data, measurements, labels or controls.

### 2.3 Spacing and layout

-   4px base: `--space-1` 4px through `--space-16` 64px.
-   Layout tokens: `--page-padding-x` 20px, compact 16px, standard 20px,
    `--section-gap` 32px, `--touch-target-min` 44px,
    `--bottom-dock-height` 72px.
-   Use a clear content grid and consistent left alignment. Whitespace
    should separate meaningful sections, not create oversized empty
    gaps.
-   On mobile, prioritize a readable single-column flow. Compact
    nutrition summaries may overlap or visually connect to a hero only
    where the approved screen demonstrates that pattern.
-   Do not compress touch targets or critical nutrition information to
    achieve a denser layout.

### 2.4 Radius

`--radius-xs` 8 / `sm` 12 / `md` 16 / `lg` 20 / `xl` 24 / `pill` 999 /
`circle` 50%. Semantic aliases: `--radius-input` 16, `--radius-card` 20,
`--radius-feature` 24, `--radius-sheet` 24.

Use rounded geometry consistently but with restraint. Avoid turning
every control, card and container into a pill. Pill radius is for
compact chips/badges or explicitly tokenized controls.

### 2.5 Shadows

`--shadow-card` none (flat cards rely on borders), `--shadow-feature`
`0 2px 0 #272831`, `--shadow-button` `0 4px 0 #272831`,
`--shadow-overlay` `0 8px 24px rgba(39,40,49,.12)`, `--shadow-dock`
`0 6px 24px rgba(39,40,49,.12)`.

Use shadows only where they clarify hierarchy, elevation or interaction.
Do not apply shadows to all cards by default. The approved Home screen's
restrained depth is the benchmark.

### 2.6 Motion

`--motion-fast` 120ms, `--motion-base` 180ms, `--motion-slow` 240ms,
`--motion-sheet` 280ms, `--motion-emphasis` 320ms; `--ease-standard`
ease-in-out, `--ease-out` ease-out, `--ease-sheet` cubic-bezier(0.2,
0.8, 0.2, 1). Component transitions only use these tokens, and every
animated component has a `prefers-reduced-motion: reduce` branch that
shortens or removes movement (dialog/sheet close timers resolve
immediately; toast dismissal is instant).

### 2.7 Layering

`--z-dock: 20`, `--z-toast: 60`. Dialog and bottom sheet use the browser
top layer via `<dialog>.showModal()`, so they sit above both.

### 2.8 Iconography --- `GCIcons`

47 hand-authored inline SVG icons on a 24px grid with
`stroke="currentColor"` and `stroke-width` configurable. Names:

``` text
home diary scan community profile user flame droplet activity leaf wheat scale camera
image bluetooth battery refresh check check-circle x x-circle alert-circle info plus minus
chevron-left chevron-right arrow-right more heart message bookmark share search edit
sparkles clock filter trash lock mail settings bell help food utensils bowl
```

``` js
GCIcons.svg('check', { size: 20 });            // → trusted SVG markup string (decorative)
GCIcons.create('check', { size: 20 });          // → SVGSVGElement (aria-hidden="true" unless labelled)
GCIcons.hydrate(root);                          // replaces <span data-gc-icon="check" data-gc-icon-size="20">
GCIcons.has('check'); GCIcons.names;            // introspection
```

`svg()` accepts `(name, size, strokeWidth, className)` or
`(name, { size, strokeWidth, className })`. Decorative icons are hidden
from assistive tech; icon-only controls always carry `aria-label`. Icons
inherit `currentColor`, so color is controlled by the surrounding
component state.

------------------------------------------------------------------------

## 3. Basic components --- `GCBasic`

`basic.js` loads after `core.js` and `icons.js`. All interactive targets
are at least 44×44px effective; small controls expand their hit area
with a pseudo-element rather than shrinking the target.

### 3.1 Button --- `GCButton` (preserved pilot)

`GCButton.create(options)` → `HTMLButtonElement`;
`GCButton.setLoading(button, isLoading)`.

  -----------------------------------------------------------------------
  Option                              Values
  ----------------------------------- -----------------------------------
  `variant`                           `primary` (default), `secondary`,
                                      `tertiary`, `destructive`

  `size`                              `sm` (36px + 44px hit area), `md`
                                      (44px), `lg` (52px)

  `label`, `ariaLabel`, `iconOnly`,   
  `leadingIcon`, `trailingIcon`,      
  `emphasis`, `className`,            
  `disabled`, `loading`, `type`,      
  `id`, `name`, `value`, `title`,     
  `onClick`, `forceState`             
  -----------------------------------------------------------------------

Behavior: loading blocks duplicate activation, keeps focus, exposes
`aria-busy` and `aria-disabled`; icons are wrapped `aria-hidden`. Full
contract in `components/button/README.md`. The Button Pilot component
CSS/JS and its 35-check QA baseline are unchanged; the suite was re-run
at 35/35 after the 2026-12-26 font-system update, which only touched
font references in its showcase HTML/CSS and docs (see `DESIGN.md` and
`docs/decisions.md`).

**Visual use:** primary buttons carry the clearest action in a local
area. Use secondary and tertiary variants for supporting actions. Do not
place multiple equally dominant primary buttons together unless the task
genuinely presents equal choices. Preserve the pilot's existing styling
and API.

### 3.2 Input / Field --- `createInput(options)`, `setFieldState(field, state)`

Variants: default text, `variant: 'multiline'` (or `tag: 'textarea'`),
`variant: 'search'`, `variant: 'numeric'` (`inputmode="decimal"`).

  ------------------------------------------------------------------------------------
  Option                                           Notes
  ------------------------------------------------ -----------------------------------
  `label`, `optional`, `helper`, `error`,          IDs are generated (`gc-input-N`)
  `placeholder`, `value`, `name`, `id`             when omitted; label `for` and
                                                   `aria-describedby` are wired
                                                   automatically

  `leadingIcon`, `suffix`, `loading`,              Loading sets `aria-busy` and a
  `trailingAction: { icon, ariaLabel, onClick }`   spinner; trailing action is a 44px
                                                   icon button (search clear, password
                                                   reveal, etc.)

  `type`, `inputMode`, `autocomplete`,             Forwarded to the native
  `enterKeyHint`, `min`, `max`, `step`,            input/textarea
  `maxLength`, `minLength`, `pattern`, `rows`,     
  `required`, `disabled`, `readOnly`, `spellcheck` 
  ------------------------------------------------------------------------------------

**States:** default, hover, focus-within (teal frame + 2px outline),
filled, error, disabled, read-only, loading. The error paragraph
(`role="alert"`, `id="<id>-error"`) always exists and is hidden until an
error is present, so validation can be applied after render:

``` js
const field = GCBasic.createInput({ label: 'Weight', variant: 'numeric', helper: 'Grams' });
GCBasic.setFieldState(field, { error: 'Enter a weight greater than 0.' });
// → reveals the alert message, sets aria-invalid="true", points aria-describedby at the error,
//   hides the helper; pass { error: false } to clear and restore the helper.
GCBasic.setFieldState(field, { helper: 'Updated helper text' });
```

`field._gcInput` references the native input.

### 3.3 Checkbox --- `createCheckbox(options)`

Options: `label`, `checked`, `indeterminate`, `disabled`, `required`,
`name`, `value`, `id`, `helper`, `error`, `onChange`. Native
`<input type="checkbox">` underneath a custom 22px box (the visual box
is `aria-hidden`); the whole label row is the clickable target. Error
state adds `aria-invalid`, `aria-describedby` and a `role="alert"`
message. The indeterminate state is set through the native
`input.indeterminate` property.

### 3.4 Radio Group --- `createRadioGroup(options)`

Options: `legend`, `name`,
`options: [{ value, label, helper?, checked?, disabled? }]`, `value`,
`horizontal`, `idPrefix`, `error`, `onChange(value, event)`. Renders a
`<fieldset>` with a `<legend>` and native radio inputs sharing one
`name`; the error message is `role="alert"` and referenced by every
radio in the group. Arrow-key navigation is native browser behavior.

### 3.5 Switch --- `createSwitch(options)`

Options: `label`, `helper`, `checked`, `disabled`, `name`, `id`,
`onChange`. Implemented as a native
`<input type="checkbox" role="switch">` (native `checked` state, no
hand-maintained `aria-checked`), 48×28px track with a 24px thumb,
wrapped in a label. The label row provides the 44px minimum target.

### 3.6 Badge --- `createBadge(options)`

Non-interactive status label. Options: `label`, `variant` (`neutral`,
`brand`, `supporting`, `success`, `warning`, `error`, `health-risk`),
`size` (`sm` 24px, `md` 28px, `lg` 32px), `icon`, `dot`.

-   `health-risk` is deliberately a neutral charcoal outline --- no
    validated risk palette exists in `DESIGN.md` (see `decisions.md`).
    It wraps instead of truncating because risk labels are full
    statements.
-   All other badge labels ellipsize at extreme widths, but the QA suite
    verifies no truncation at 320px with the shipped copy.
-   Use badges only for meaningful state, provenance or classification.
    Avoid decorative badge clusters and do not repeat nearby headings or
    labels.

### 3.7 Tag --- `createTag(options)`

Same variants plus `outline`: `neutral`, `brand`, `supporting`,
`outline`, `success`, `warning`, `error`; sizes `sm`, `md`, `lg`;
optional `icon`. Non-interactive taxonomy/keyword label. Use only when a
topic or category label improves scanning.

### 3.8 Chip --- `createChip(options)`

Toggle button (`<button type="button" aria-pressed>`). Options: `label`,
`pressed`, `size` (`sm` / `md`), `icon`, `showSelectedIcon` (default
true), `disabled`, `forceState` (static specimen showcase),
`onChange(nextPressed, event, chip)`. Native click, Space and Enter
activation; disabled chips ignore activation.

### 3.9 Removable chip --- `createRemovableChip(options)`

Options: `label`, `size`, `removeLabel` (accessible name, defaults to
"Remove ..."), `onRemove(chip, event)`. Renders a static label with a
nested 44px icon button; if no `onRemove` is supplied the chip removes
itself. Consumers manage focus after removal (the showcase moves focus
to the next chip or to the reset action).

------------------------------------------------------------------------

## 4. Composition components --- `GCComposition`

### 4.1 Card --- `createCard(options)`

Presents a grouped surface for content, data, or editorial units.

  -----------------------------------------------------------------------
  Option                              Notes
  ----------------------------------- -----------------------------------
  `variant`                           `standard`, `data`, `editorial`,
                                      `interactive`

  `padding`                           `sm`, `md`, `lg`

  `tag`, `id`, `className`,           `interactive` defaults to a native
  `ariaLabel`                         `<button>`

  `eyebrow`, `title`, `description`,  Content slots accept nodes, arrays
  `header`, `headerAction`,           or text
  `content`, `footer`                 

  `elevated`, `selected`, `disabled`, Interactive cards expose
  `forceState`, `onClick`             `aria-pressed` when
                                      `selected != null`, use native
                                      `disabled`, and toggle selected
                                      state through the consumer callback
  -----------------------------------------------------------------------

`interactive` cards are real buttons (Enter/Space work natively). Do not
nest other buttons inside an interactive card --- use the standard
variant with explicit actions instead.

**Visual guidance:** a Card is a grouping tool, not the default wrapper
for every section. Prefer open layout when hierarchy can be established
with spacing and typography. Use `editorial` for content-led
storytelling, `data` for compact metrics, and `interactive` only when
the whole surface is one action. Keep the card's title and content
hierarchy stronger than decorative chrome.

### 4.2 Tabs --- `createTabs(options)`

Options: `id` (used for the root `id` and ARIA id prefix),
`tabs: [{ id, label, panel, disabled? }]`, `label` (tablist accessible
name), `selected` (tab id; otherwise the first enabled tab is used),
`className`, `onChange(id, tab)`.

-   Roving `tabindex`; activates on click, `Enter`/`Space`,
    `ArrowLeft`/`ArrowRight` (wrapping), `Home`/`End`; disabled tabs are
    skipped.
-   Each tab has `role="tab"`, `aria-controls`, `aria-selected`; each
    panel has `role="tabpanel"`, `aria-labelledby`, `hidden` when
    inactive.
-   The active panel is focusable (`tabindex="0"`) so keyboard users can
    scroll its contents.
-   API: `root._gcTabs = { select(id), getSelected() }`.

### 4.3 Segmented Control --- `createSegmented(options)`

Options: `label`, `options: [{ value, label, disabled? }]`, `value`,
`className`, `onChange(value, option)`. Implements `role="radiogroup"`
with `role="radio"` buttons and `aria-checked`; roving tabindex; arrow
keys, `Home`/`End` move selection; disabled options are skipped. Use for
2--4 mutually exclusive view/filter options, not navigation. API:
`root._gcSegmented = { select(value), getValue() }`.

### 4.4 Progress --- `createProgress(options)`, `updateProgress(root, nextState)`

Options: `label`, `value`, `max`, `hasTarget` (default `true` when
`max > 0`), `unit`, `valueText`, `tone` (`brand`, `success`, `warning`,
`error`), `size` (`default` 8px, `compact` 6px), `indeterminate`,
`hideTrack`, `loadingText`, `helper`, `overText`, `ariaLabel`.

Rules:

-   **No target → no track.** If `max` is absent or `hasTarget: false`,
    only the measured value is shown in a `role="group"`; no bar is
    drawn (a bar without a target implies a threshold that does not
    exist).
-   **Indeterminate** renders an animated segment and sets
    `aria-busy="true"` on the track; motion is suppressed under reduced
    motion.
-   **Over-target** clamps the visual fill at 100% and keeps
    `aria-valuenow` within `[0, max]`, but the visible value and
    `aria-valuetext` report the real value plus "above target"; the
    helper line also states the actual value is shown.
-   `updateProgress()` replaces the node with an updated copy (and
    returns the new root); the showcase prefers rebuilding nutrient rows
    with fresh data.

Visual guidance: progress is an information encoding, not decoration.
Use a bar only when a meaningful target exists and is supplied by
validated product logic.

### 4.5 Dialog --- `createDialog(options)` and Bottom Sheet --- `createBottomSheet(options)`

Both use the native `<dialog>` element opened with `showModal()`, so
focus trapping, inert background and Escape handling come from the
browser.

  ----------------------------------------------------------------------------------------------------------------------------------------------
  Option                                                                                                     Notes
  ---------------------------------------------------------------------------------------------------------- -----------------------------------
  `id`, `title`, `description`, `body`, `actions`, `className`                                               `title` → `aria-labelledby`,
                                                                                                             `description` → `aria-describedby`

  `actions: [{ label, variant?, size?, icon?, value?, dismiss?, keepOpen?, onClick?(event, controller) }]`   Clicking an action runs `onClick`
                                                                                                             then closes with `value` unless
                                                                                                             `dismiss: false` or `keepOpen`

  `dismissible` (default true), `closeLabel`, `initialFocus`, `onOpen(controller)`,                          `mount: false` leaves the element
  `onClose(controller, returnValue)`, `mount`                                                                detached for custom placement
  ----------------------------------------------------------------------------------------------------------------------------------------------

Controller API: `{ element, open(), close(returnValue), isOpen() }`.

-   **Dialog:** centered card on a scrim, max-width constrained,
    scrollable body. Intended for confirmations and short focused tasks.
-   **Bottom Sheet:** anchored to the bottom edge, rounded top corners
    (`--radius-sheet`), max height with internal scroll. Intended for
    mobile selection/context panels. It intentionally has **no drag
    handle** and no swipe-to-dismiss gesture; dismissal is via the close
    button, Escape, backdrop click, or an action.
-   Opening locks nothing manually (native modal behavior); closing
    plays a 190ms exit using existing motion tokens unless
    `prefers-reduced-motion: reduce`, in which case it closes
    immediately.
-   `onClose` is invoked exactly once per close, even if the browser
    defers the native `close` event; consumers use it to remove the
    dialog element and restore focus to the trigger. The showcase
    demonstrates focus return to the invoking button.
-   Backdrop click (target is the dialog itself) closes when
    `dismissible !== false`; Escape fires `cancel` → close. Form
    submission inside dialogs is not implemented by the component
    itself.

### 4.6 Toast --- `createToaster(options)`

Creates a single polite live region (`role="status"`,
`aria-live="polite"`, `aria-atomic="true"`) appended to
`options.container` or `document.body`. Returns
`{ region, show(message, options), hide() }`.

`show(message, { tone, icon, duration, actionLabel, onAction, closeLabel })`:

-   **Single item:** a new toast replaces the current one (no stacking).
    All tones share the same charcoal surface with white text; `tone`
    (`info` default, `success`, `warning`, `error`) sets a
    `gc-toast--<tone>` class and chooses the leading icon, so meaning is
    carried by the message and icon, not color.
-   Default duration 5000ms (`duration: 0` keeps it until dismissed);
    hovering or focusing the toast pauses the timer, leaving resumes it.
-   The dismiss button is icon-only with an accessible name
    (`closeLabel`); the optional action button (shown when both
    `actionLabel` and `onAction` are given) supports undo/retry and
    dismisses the toast after firing.
-   The live region is always polite; `show()` returns the toast
    element.

### 4.7 Inline Message --- `createInlineMessage(options)`

Options: `variant` (`info`, `success`, `warning`, `error`), `title`,
`message`, `icon`, `actionLabel`, `actionIcon`, `onAction`,
`dismissible`, `dismissLabel`, `role`, `className`. Error messages use
`role="alert"`; other variants default to `role="status"`. Dismissible
messages include a 44px icon button; the consumer is responsible for
focus placement after removal (the showcase returns focus to a Restore
button). Use for persistent contextual feedback; use Toast for transient
confirmation.

------------------------------------------------------------------------

## 5. Business components --- `GCBusiness`

Business components encode Gall-specific composition rules from
`DESIGN.md` and are built entirely from lower-level components above.
All data is supplied by the consumer; nothing computes medical
thresholds, risk grades, confidence percentages or recommendations.

  ----------------------------------------------------------------------------------------------------
  \#                Component         Factory                        Built from
  ----------------- ----------------- ------------------------------ ---------------------------------
  1                 Floating Organic  `createDock`                   tokens, `GCIcons`
                    Dock                                             

  2                 Nutrient Progress `createNutrientProgress`       `GCComposition.createProgress`,
                                                                     `GCBasic.createBadge`

  3                 Nutrition Summary `createNutritionSummary`       `GCComposition.createCard`,
                    Card                                             `GCBasic.createBadge`, Button,
                                                                     Nutrient Progress

  4                 Food Item Card    `createFoodItem`               `GCComposition.createCard`,
                                                                     `GCBasic.createBadge`, Button,
                                                                     `GCIcons`

  5                 Food Recognition  `createRecognitionResult`      `GCComposition.createCard` +
                    Result                                           `createProgress` +
                                                                     `createInlineMessage`,
                                                                     `GCBasic.createInput` +
                                                                     `setFieldState`, Button, Badge

  6                 Risk Indicator    `createRiskIndicator`          `GCComposition.createCard`,
                                                                     `GCBasic.createBadge`
                                                                     (`health-risk`), `GCIcons`

  7                 Weighing Status   `createWeighingStatus`         `GCComposition.createCard` +
                                                                     `createProgress` +
                                                                     `createInlineMessage`,
                                                                     `GCBasic.createBadge`, Button,
                                                                     spinner

  8                 Meal Record Card  `createMealRecord`             `GCComposition.createCard` +
                                                                     `createSegmented` +
                                                                     `createInlineMessage`,
                                                                     `GCBasic.createBadge`, Button,
                                                                     `GCIcons`

  9                 Community Content `createCommunityContentCard`   `GCComposition.createCard`
                    Card                                             (`editorial`),
                                                                     `GCBasic.createTag`, Button,
                                                                     `GCIcons`
  ----------------------------------------------------------------------------------------------------

### 5.1 Floating Organic Dock --- `createDock(options)`

Options: `items` (defaults to Home, Diary, Scan, Community, Profile with
`id`, `label`, `labelZh`, `icon`), `active` (default first item), `lang`
(`'zh'` selects `labelZh` and `lang="zh-Hans"`), `contained` (preview
mode without fixed positioning), `ariaLabel`, `className`,
`onChange(id, item)`.

-   Renders `<nav aria-label="Primary navigation">` with five `<button>`
    destinations. The active item gets `aria-current="page"`.
-   All five destinations share equal width (`flex: 1 1 0`) while keeping
    a minimum 44px width even at 320px. Labels are never ellipsized, so
    long labels such as "Community" remain fully visible within their
    equal-width cell.
-   Production usage is fixed to the bottom edge over the safe area with
    `--shadow-dock`; the showcase adds `contained` for framed previews.
    A fifth ("Scan") item is visually emphasised as the central brand
    action without changing its target size.
-   API: `nav._gcDock = { setActive(id), getActive() }`.

Visual guidance: keep the dock compact and legible. Its central Scan
emphasis should be clear but not compete with the screen's main content
or hero. Avoid adding extra decoration, oversized ornaments or a heavy
dark dock surface unless explicitly approved by the product design.

### 5.2 Nutrient Progress --- `createNutrientProgress(options)`

Wraps Progress with nutrient context. Options: `name`, `value`,
`target`, `hasTarget`, `unit`, `valueText`, `tone`, `size`, `helper`,
`overText`, `ariaLabel`, `loadingText`, plus `contextLabel` /
`contextVariant` / `contextIcon` and `status: { label, variant, icon }`
badges.

-   With a target: bar + `value / target unit` text; over-target keeps
    the real value and adds the "Above target --- actual value shown."
    note (`copy.aboveTarget`).
-   Without a validated target (`target` missing or `hasTarget: false`):
    **no bar and no invented goal**; shows the measured value and the
    copy "No validated target --- measured value only."
-   Status/context badges are optional and supplied by the product (for
    example "Demo data").

Visual guidance: make the nutrient name, value and unit easy to scan.
Keep progress tracks secondary to the measured value and never imply a
clinical threshold when no validated target exists.

### 5.3 Nutrition Summary Card --- `createNutritionSummary(options)`

Options: `primary: { label, value, unit, note }`,
`priorities: [nutrientProgressOptions]`, `note`, `actionLabel`,
`actionIcon`, `onAction`, `confirmedLabel` (string or `false` to hide),
`copy`, `id`, `className`.

-   The primary figure is the **user-confirmed** intake
    (`Confirmed intake` badge); it is never the sum of AI estimates. The
    showcase supplies confirmed values and a demo-only note when values
    are illustrative.
-   Priority nutrient rows reuse Nutrient Progress, so the no-target
    rule applies per row.
-   Footer contains one secondary action and the disclaimer/note.
-   Current gallstone MVP priority metrics are Fat, Saturated Fat,
    Cholesterol and Risk. Do not imply that other disease-specific
    metrics are already part of the MVP.
-   Visual hierarchy: show the primary confirmed value first, then the
    priority nutrient details. Confirmation context must remain visible
    and understandable; do not let badges or decorative graphics
    overpower the number and its unit.

### 5.4 Food Item Card --- `createFoodItem(options)`

Options: `name`, `quantity`, `unit`, `source`, `sourceLabel`,
`sourceVariant`, `sourceIcon`, `thumbnailIcon`, `showThumbnail`,
`nutrition`, `nutritionLabel`, `onEdit` (pass `false` to omit the edit
button), `editLabel`, `editAriaLabel`, `plannedNote`, `copy`, `id`,
`className`.

-   `source` is one of five provenance types with fixed labels, variants
    and icons:

  `source`           Label                Badge variant   Icon
  ------------------ -------------------- --------------- --------------
  `ai-candidate`     AI candidate         supporting      sparkles
  `user-confirmed`   User confirmed       success         check-circle
  `manual`           Manually entered     neutral         edit
  `scale`            Measured by scale    supporting      scale
  `planned`          Planned ingredient   neutral         clock

-   Source is never conveyed by color alone (label + icon + variant).
-   The source badge and quantity sit on a full-width meta row below the
    name/edit row so provenance labels do not truncate next to the edit
    control, including at 320px.
-   `ai-candidate` nutrition defaults to "Estimated nutrition
    (provisional)"; `planned` rows append the note "Planned ingredient
    --- not counted as consumed." so planned items are never mistaken
    for consumed records. Pass an explicit `nutritionLabel` to override.
-   Visual hierarchy: food name and quantity come first. Thumbnail
    imagery/icons are supportive, not mandatory decoration. Avoid using
    a generic icon as a substitute for a food image when a real food
    image is available in the product experience.

### 5.5 Food Recognition Result --- `createRecognitionResult(options)`

A stateful card covering the boundary between an AI candidate and a
user-confirmed record.

Options: `state` (`idle`, `recognizing`, `candidate`,
`needs-correction`, `confirmed`, `failed`; default `candidate`),
`foodName`, `weight`, `unit`, `nutrition: [{ label, value }]`,
`uncertainty` (rendered as a note), `weightEdited` (flags a
user-recorded weight), `imageSrc`, `imageAlt`, and callbacks `onStart`,
`onCorrect`, `onConfirm`, `onRetry`, `onManual`,
`onStateChange(state, api, prevState)`; `copy` overrides any label.

-   **States:** idle (Start scan), recognizing (indeterminate progress,
    no fabricated percentage), candidate ("AI candidate · provisional"
    badge, provisional estimated nutrition, Edit/Confirm),
    needs-correction (inline form with validated food name and weight \>
    0), confirmed ("Confirmed record", confirmed nutrition, Done),
    failed (inline error message with Retry and Enter manually).
-   Inline correction uses `GCBasic.createInput` + `setFieldState`;
    validation errors render in `role="alert"` nodes, focus moves to the
    first invalid field, and saving sets `edited` and returns to
    candidate state with the user's values.
-   Confirmation is an explicit action; nothing is presented as
    confirmed until the user confirms.
-   AI candidate nutrition is provisional and must not be added to
    actual intake totals before explicit user confirmation.
-   The result root exposes
    `root._gcRecognition = { element, setState(state), getState(), getData(), setData(patch) }`.
    `setState` fires `onStateChange(state, api)` when provided.
-   Image placeholders use `role="img"` + accessible label; supplied
    images get `alt`.

### 5.6 Risk Indicator --- `createRiskIndicator(options)`

Options: `label`, `level`, `levelVariant`, `badgeIcon`, `icon`,
`reason`, `affected`, `affectedLabel`, `nextStep`, `nextStepLabel`,
`learnMore: { label, content }`, `note`, `copy`.

-   **No invented risk logic.** The component renders only what
    validated product logic supplies. With no `label` (or
    `insufficient: true`), it renders the neutral "Not enough
    information" state, explains that no explanation is available yet,
    and shows **no level badge**, no risk colour and no numeric
    threshold.
-   When a validated label and optional `level` are passed, they render
    as supplied; the level badge uses a neutral variant unless the
    caller supplies a product-approved `levelVariant`.
-   `health-risk` badge uses a neutral charcoal outline (see
    `decisions.md`); it wraps rather than truncates.
-   Optional facts list (`Affected`, `Suggested next step`) and a native
    `<details>` "Learn more" disclosure are rendered only when supplied.
-   Bottom note always states "Informational support only --- not a
    medical diagnosis."
-   Sets `data-insufficient="true" | "false"` on the root.
-   Visual guidance: keep the component calm, explanatory and neutral.
    Do not use red/green traffic-light semantics or imply a validated
    medical risk grade unless the product has approved and documented
    the underlying logic.

### 5.7 Weighing Status --- `createWeighingStatus(options)`

Options: `state` (`disconnected`, `connecting`, `connected`, `weighing`,
`captured`, `failed`), `deviceName`, `simulated`, `weight`, `unit`,
`instruction`, `reason`, and callbacks `onAction(state, api)`,
`onRetry`. Root exposes `card._gcWeighing = { getState() }`.

-   Each state has a distinct label, badge and instruction: Disconnected
    (Reconnect button), Connecting (indeterminate progress,
    "Connecting..."), Connected (ready instruction), Weighing (spinner +
    measuring instruction), Weight captured (value + unit + Use this
    weight), Failed (inline error message + Retry).
-   **Simulation is explicit.** When `simulated: true`, the card always
    shows a persistent "Simulation Mode" badge, a "Simulated device ·
    demo data" subtitle, and on captured readings the note "Simulated
    value --- not a real scale reading." The showcase only renders
    simulated data; it never claims hardware connectivity or records a
    real measurement.
-   Actions call `onAction` so the product controls state transitions;
    the showcase wires them to local state transitions and a toast
    stating no hardware connection is attempted.
-   `data-state` and `data-simulated` attributes mirror state for
    styling/tests.
-   Current product/app assumptions remain Simulation Mode until a real
    hardware integration is implemented and verified. Never remove the
    simulation disclosure merely to make a screen look production-ready.

### 5.8 Meal Record Card --- `createMealRecord(options)`

Options: `foods: [{ name, quantity, unit, source, icon }]`, `status`
(`draft`, `confirmed`, `edited`, `syncing`, `sync-failed`),
`portionStatus`, `portion`, `portionLabelText`, `selectedPortion`
(`quarter`, `half`, `three-quarter`, `all`),
`nutrition: { value, unit, detail }`, `syncMessage`, `syncError`,
callbacks `onConfirmPortion(user, portion)`, `onEdit`, `onDetail`,
`onRetrySync`; `copy`, `id`, `className`. Root exposes
`card._gcMeal = { getSelectedPortion(), getStatus() }`.

-   **Awaiting portion rule:** when `portionStatus === 'awaiting'`, the
    status is forced to "Awaiting portion" regardless of `opts.status`,
    and no confirmed nutrition totals are shown. The card presents a
    Segmented control (`1/4`, `1/2`, `3/4`, `All`), a Confirm portion
    action, and a note stating the record is excluded from confirmed
    intake totals until confirmed.
-   Confirming calls `onConfirmPortion(user, portion)`; the consumer
    supplies the confirmed totals (value + detail such as macros) ---
    the card does not calculate nutrition. `draft` and `awaiting` never
    display totals; `confirmed` / `edited` display them when `nutrition`
    is passed.
-   **Syncing** shows an indeterminate progress row with `aria-busy`;
    **sync-failed** shows an inline error message preserving the data
    with a Retry sync action (and optional Edit).
-   Food rows reuse provenance labels/icons from the five-source list;
    status badges use badge variants + icons + text (never color alone).
-   Demo caveat: all values in the showcase are fictional sample data.
-   The confirmed portion represents actual intake. A pre-cook plan or
    planned ingredient quantity is not a consumed portion and must not
    be included in confirmed nutrition totals.

### 5.9 Community Content Card --- `createCommunityContentCard(options)`

Options: `author`, `initials`, `avatar` (image URL), `time`, `topic`
(string or `{ label, variant?, icon? }`), `text` (post body; string or
nodes), `image` (`{ src?, alt?, icon?, placeholder? }` --- omit to
render no media; pass `{}` or `{ placeholder: true }` for the labelled
editorial placeholder), `likes`, `comments`, `liked`, `bookmarked`,
callbacks `onLike({ liked }, api, event)`,
`onBookmark({ bookmarked }, api, event)`,
`onComment({ count }, api, event)`, `onShare({ author }, api, event)`;
`copy` (UI label overrides), `className`, `id`. Root exposes
`card._gcCommunity = { element, toggleLike(), toggleBookmark(), getState() }`.

-   Like and bookmark are toggle buttons with `aria-pressed`; counts
    update when toggled unless a callback owns the data. Accessible
    names include action + count ("Like post, 24 likes" / "Liked, 25
    likes"). Like uses a filled heart state; color is not the only
    signal.
-   Comment and Share are secondary/tertiary actions that invoke
    callbacks (the showcase shows a toast; no comment drawer or share
    sheet is built in).
-   The editorial card shows an author avatar (decorative when initials
    or empty alt), image slot (`role="img"` placeholder when no source),
    caption, optional topic tag, and an action row.
-   Visual guidance: treat post text and food/context imagery as the
    main content. Keep author metadata and engagement controls
    secondary; avoid social-media chrome that competes with the content.

------------------------------------------------------------------------

## 6. Showcase guide

`showcase/index.html` is a single page rendered by `showcase.js`:

  -----------------------------------------------------------------------
  Section (`id`)                      Contents
  ----------------------------------- -----------------------------------
  `#foundations`                      Color swatches (live
                                      `getComputedStyle` values), type
                                      specimens EN + 中文, spacing ruler,
                                      radius tiles, elevation samples,
                                      motion demos, 47-icon grid

  `#basic`                            Button (links to pilot),
                                      Inputs/Field states,
                                      Checkbox/Radio/Switch states,
                                      Badge, Tag, Chip filters, removable
                                      chips

  `#composition`                      Card variants, Tabs with disabled
                                      tab, Segmented control, Progress
                                      demos, Dialog/Bottom Sheet
                                      triggers, Toast triggers, Inline
                                      Message variants + dismiss/restore

  `#business`                         Dock (contained + stage), Nutrient
                                      Progress, Nutrition Summary, five
                                      Food Item provenance rows,
                                      Recognition Result state controls,
                                      Risk Indicator, Weighing Status
                                      state switcher, Meal Record
                                      controls, Community card

  `#responsive`                       320 / 390 / 430 px preview frames
                                      containing live Basic/Business
                                      components, including a contained
                                      dock that stays interactive
  -----------------------------------------------------------------------

Features:

-   **Designer inspection:** every demo sits in a labelled card with
    variant/state chips; tokens are shown with their variable names and
    computed hex values; disabled/loading/error states are reachable
    through the on-page controls, not only static specimens.
-   **Interactive controls:** state switchers for recognition, weighing,
    meal status/portion, language toggle, dialog/sheet/toast triggers,
    filter chips, search clear action, etc.
-   **Language toggle:** `EN / 中文` re-renders the page, updates
    `<html lang>`, static chrome `data-i18n-*` attributes and the URL
    (`?lang=zh`). Deep links with `?lang=zh` render Chinese.
-   **Navigation:** sticky sidebar with scroll-spy at desktop widths
    (\>1100px); top navigation and horizontally scrollable section links
    at narrower widths; skip link to `#showcase-content`.
-   **URLs:** `showcase/index.html`, `showcase/index.html?lang=zh`,
    `showcase/index.html#business`, `showcase/button-showcase.html`.
-   **No persistence:** refreshing resets all demo state; no network
    requests are made except the Google Fonts preview stylesheet for
    JetBrains Mono and the Noto Sans SC fallback (and optional remote
    images if a consumer supplies them). SF Pro Text and PingFang SC are
    system fonts and are not fetched over the network.

**Visual review checklist for the showcase:**

-   Yellow remains the dominant brand presence without turning every
    component into a yellow block.
-   Teal supports rather than competes with the main hierarchy.
-   White/light neutral surfaces keep component content readable.
-   Typography hierarchy is clear; display serif appears only in
    approved editorial/hero contexts.
-   Cards are used for meaningful grouping, not as a universal wrapper.
-   Nutrition values, units, confirmation states and food names are
    immediately scannable.
-   Badges, icons, borders and shadows remain restrained.
-   At 320px, the content remains readable and all interactions remain
    usable.

To add a component to the showcase, add a render function in
`showcase/showcase.js` that pushes a demo card into the relevant
section, using the shared `demoCard()`, `sampleRow` and `L()`
translation helpers, and add any new interactive handlers with cleanup
so state resets on language toggle.

------------------------------------------------------------------------

## 7. Accessibility baseline

Applied across all components and verified by `docs/qa/qa-showcase.mjs`
(42 checks) and the Button Pilot suite (35 checks):

-   **Target size:** every interactive control has an effective target
    of at least 44×44px. Small visual sizes (36px buttons, 24px chip
    remove icons, etc.) extend their hit area with pseudo-elements or
    wrapper labels; the QA runner measures both the box and the
    pseudo-element.
-   **Keyboard:** native controls are used wherever possible (`button`,
    `input`, `label`, `fieldset`, `dialog`, `details`). Custom composite
    widgets implement roving tabindex and standard arrow/Home/End keys
    (Tabs, Segmented). Dialogs trap focus natively and restore focus to
    the trigger via native `<dialog>` behavior (`showModal`).
-   **Visible focus:** `:focus-visible` shows a 2px `--color-focus-ring`
    outline with 2px offset (dark-on-light contrast 4.89:1). Native
    controls are not stripped of outlines without a replacement.
-   **Semantic HTML and names:** landmarks (`header`, `nav`, `main`,
    `aside`), headings in order, labels tied to inputs,
    `aria-describedby` for helper/error text, accessible names on
    icon-only buttons, `aria-pressed` on toggles, `aria-current="page"`
    in the dock, `aria-busy` for loading, `role="alert"` for errors,
    polite live region for toasts and status notes.
-   **Color independence:** badges/tags/statuses pair color with text
    and an icon; the risk badge uses text + icon only; focus uses an
    outline, not color alone.
-   **Reduced motion:** all transitions/animations are disabled or
    shortened under `prefers-reduced-motion: reduce`; modal/toast timers
    resolve immediately.
-   **Disabled/loading semantics:** native `disabled` wherever possible;
    loading buttons use `aria-busy` + `aria-disabled` and block
    duplicate events; loading fields use `aria-busy`.
-   **Contrast:** body text and status text pairs meet 4.5:1;
    interactive boundaries use `--color-text-tertiary` or darker
    (≥3.49:1); see `decisions.md` for the `--color-border-default`
    analysis.
-   **Visual restraint is not a reason to reduce accessibility:** never
    remove labels, focus indicators, status text, target size or
    contrast to achieve a cleaner appearance.

------------------------------------------------------------------------

## 8. Interactions summary

  -----------------------------------------------------------------------
  Component                           Interaction
  ----------------------------------- -----------------------------------
  Button                              Click/Enter/Space; loading blocks
                                      re-activation and keeps focus

  Input                               Type; trailing action (search clear
                                      returns focus); focus-within ring;
                                      error announced via `role="alert"`

  Checkbox / Radio / Switch           Native toggle/selection with
                                      `onChange`; label row click

  Chip                                Click / Space / Enter toggles
                                      `aria-pressed`; disabled ignored

  Removable chip                      Nested remove button; consumer
                                      handles focus after removal

  Card (interactive)                  Native button activation toggles
                                      `aria-pressed` via callback

  Tabs                                Click, Enter/Space, arrows,
                                      Home/End; disabled skipped

  Segmented                           Click, arrows, Home/End; disabled
                                      skipped

  Progress                            State updates via rebuild; no
                                      interaction

  Dialog / Sheet                      `showModal`; close button, Escape,
                                      backdrop click, actions; focus
                                      returns to trigger; `onClose` once

  Toast                               Auto-dismiss with pause on
                                      hover/focus, manual dismiss,
                                      optional action

  Inline message                      Optional action and dismiss

  Dock                                Buttons update `aria-current` and
                                      call `onChange`

  Recogn. result                      Start → recognizing → candidate →
                                      edit/confirm → confirmed; failure
                                      retry/manual; form validation

  Weighing                            State-driven actions (`Reconnect`,
                                      `Use this weight`, `Retry`) call
                                      `onAction`

  Meal record                         Choose portion → Confirm portion;
                                      retry sync; edit/detail

  Community card                      Like/bookmark toggles with counts
                                      and accessible names; comment/share
                                      callbacks
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 9. Limitations and notes

-   **No build step, no module system:** scripts are IIFEs on `window`;
    integrate by loading the assets or copying the folders. There is no
    tree-shaking, TypeScript typings or automated unit test runner
    beyond the CDP QA scripts in `docs/qa/`.
-   **Fonts:** English uses the system SF Pro Text stack and Chinese
    uses the system PingFang SC stack, with cross-platform fallbacks
    specified in `DESIGN.md`. Google Fonts is loaded for previews only,
    and only for JetBrains Mono (technical labels) and Noto Sans SC (the
    last-resort Chinese fallback); SF Pro Text and PingFang SC are never
    requested from Google Fonts. The editorial display serif must follow
    the approved font token and is not assigned a new family in this
    guide. On platforms without the system fonts, English falls back to
    Arial/Helvetica Neue and Chinese to Microsoft YaHei/Noto Sans SC;
    those fallback renderings were not visually audited cross-platform.
-   **Dialog / sheet gestures:** no drag-to-dismiss on the bottom sheet;
    no nested dialogs are demonstrated. Multiple stacked dialogs are not
    tested.
-   **Toast:** single-item by design; no queue, no swipe gesture. Timer
    uses `setTimeout`; assistive-tech announcement depends on the
    browser's handling of `role="status"` content replacement.
-   **Recognition Result:** image display supports a supplied URL or an
    icon placeholder; no camera capture, file upload, real inference or
    confidence percentage is implemented. The "needs-correction" form is
    intentionally limited to food name and weight (grams).
-   **Risk Indicator:** product risk logic, labels, thresholds and any
    risk palette are not defined here; the component intentionally
    renders only the neutral insufficient state in the showcase. It must
    not be treated as medical advice or a validated risk model.
-   **Weighing Status:** hardware Bluetooth scale integration is out of
    scope; showcased readings are simulated and labelled as such.
-   **Meal Record & Nutrition Summary:** nutrition totals and
    percentages are supplied by the consumer; no health calculations,
    targets or recommendations are computed here. All showcase numbers
    are fictional samples, marked as demo data where shown.
-   **Community card:** comment composer, share sheet, report/hide and
    moderation flows are out of scope; actions are callback-driven.
-   **Language:** built-in copy is English with Chinese overrides in the
    showcase; components expose `copy` / label options so product
    localization can pass translated strings. Numerals and units are
    passed through verbatim.
-   **Browser support:** built for evergreen browsers supporting
    `<dialog>`, `:focus-visible`, container queries (showcase dock
    label), CSS logical properties used in components, and `matchMedia`.
    Automated QA ran in Chrome 159 only; real device/Safari/Firefox
    testing is listed as not tested in the QA report.
-   **Legacy assets:** Button Pilot and legacy demos were left
    untouched; no git commits or pushes were made as part of this work.
-   **Implementation boundary:** this guide documents intended usage and
    existing reported behavior. It does not prove that source code has
    already been updated to every visual recommendation. After applying
    visual changes, re-run the existing showcase and Button Pilot QA
    suites and verify Safari + Figma import behavior.

------------------------------------------------------------------------

## 10. Version history

  -----------------------------------------------------------------------
  Version                 Date                    Summary
  ----------------------- ----------------------- -----------------------
  1.0                     2026-12-26              Initial reusable
                                                  component usage guide
                                                  and QA-passed component
                                                  inventory.

  2.0                     2026-12-28              Updated visual
                                                  direction to Warm
                                                  Editorial Health Tech;
                                                  aligned with the
                                                  approved Home screen;
                                                  clarified color
                                                  hierarchy, editorial
                                                  typography, restrained
                                                  component styling and
                                                  Gall-specific
                                                  intake/device rules.
                                                  Existing APIs and
                                                  accessibility contracts
                                                  retained.
  -----------------------------------------------------------------------
