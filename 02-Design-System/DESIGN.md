# Gall Companion --- Design System

**Version 2.0 · Updated 2026-12-28**

> **Design authority:** This document is the single source of truth for
> Gall Companion's product design language, visual tokens and experience
> constraints. The latest approved 390 × 844 Home screen SVG is the
> current visual reference. Component implementation guidance lives in
> `Component-Usage.md` and must remain consistent
> with this document.

------------------------------------------------------------------------

## 1. Product context

Gall Companion is a mobile-first product combining an app, a smart-scale
prototype and AI-assisted food recognition to help people with
gallstones understand and manage their actual food intake. The core
experience reduces the burden of manual nutrition logging: users capture
or weigh food, review AI recognition, confirm what they actually ate,
and view relevant nutrition information.

The current MVP focuses on gallstone-related dietary awareness. Future
disease-management scenarios may expand the nutrient model, but they
must not be presented as current MVP functionality.

### 1.1 Product surfaces

-   **Mobile app:** primary consumer product surface.
-   **Smart scale:** physical prototype exists, but app-side device
    behavior must be represented as Simulation Mode until real
    integration is implemented and verified.
-   **AI:** assists with food recognition and workflow efficiency. AI
    output remains provisional until user confirmation.
-   **Professional content/support:** doctors and nutritionists may
    contribute trusted content or support, but they are not the primary
    consumer users.
-   **Community:** a supporting product area for patient experience and
    shared learning, not a replacement for professional care.

### 1.2 Primary user needs

-   Understand which food and nutrition information is relevant to
    gallstones.
-   Reduce the effort of recording meals and portions.
-   Distinguish planned ingredients, measured ingredients, AI candidates
    and confirmed intake.
-   Receive clear, calm and actionable information without false
    certainty.
-   Use the product comfortably across different levels of digital
    familiarity.

------------------------------------------------------------------------

## 2. Design direction

### 2.1 Warm Editorial Health Tech

Gall Companion uses a **Warm Editorial Health Tech** visual language:
bright, warm, food-first, editorial, mature and friendly.

The interface should feel like a thoughtful food and wellbeing product
rather than a hospital dashboard, a generic fitness tracker or a playful
children's app. It should combine the clarity of structured information
design with the warmth of food photography, expressive editorial
typography and approachable interactions.

### 2.2 Visual reference hierarchy

1.  **Primary reference:** the latest user-approved Gall Companion Home
    screen SVG (390 × 844), dated 2026-12-28.
2.  **Design authority:** this `DESIGN.md`.
3.  **Component implementation reference:** `Component-Usage.md`.
4.  External products and websites are secondary inspiration only. They
    must not override the product's approved visual direction, tokens or
    interaction requirements.

Do not revert to the previous "Playful Swiss Design × Friendly Health
Tech" description as the current style definition. Do not interpret the
direction as cold Nordic minimalism or as a dark, clinical interface.

### 2.3 Core principles

-   **Warm clarity:** communicate health-related information with calm
    confidence and plain language.
-   **Food first:** food, ingredients and portions are the recognizable
    center of the experience.
-   **Editorial hierarchy:** use typography, scale, alignment and
    whitespace to create a strong reading order.
-   **Mature friendliness:** approachable, never childish; refined,
    never cold.
-   **Evidence-aware communication:** distinguish measured facts, AI
    candidates, user-confirmed records and informational suggestions.
-   **Purposeful simplicity:** remove visual noise, redundant labels and
    unnecessary containers without hiding important information.
-   **Accessible by default:** legibility, contrast, touch targets,
    keyboard support and non-color status cues are foundational.

------------------------------------------------------------------------

## 3. Brand color system

### 3.1 Existing color tokens

The established palette is retained. Do not add colors, expand the
palette or change token values without an explicit design-system
decision.

  ------------------------------------------------------------------------
  Token / role                                 Value Usage
  --------------------- ---------------------------- ---------------------
  Brand Yellow                             `#FED415` Primary brand
                                                     presence, hero
                                                     surfaces and selected
                                                     high-value emphasis

  Brand Teal                               `#6DACAA` Supporting accent,
                                                     scan/device-related
                                                     areas and secondary
                                                     emphasis

  Canvas                                   `#F7F9FC` Light neutral
                                                     page/background
                                                     surface

  White                                    `#FFFFFF` Primary content
                                                     surfaces and contrast

  Primary text                             `#272831` Main text, key
                                                     labels, icons and
                                                     restrained structural
                                                     contrast

  Secondary text                           `#626570` Supporting copy and
                                                     secondary information

  Hover Yellow                             `#F0C500` Yellow interactive
                                                     hover state

  Success                                  `#5FC756` Positive/confirmed
                                                     status when
                                                     semantically correct

  Warning                                  `#FDA014` Warning state when
                                                     semantically correct

  Error                                    `#E14535` Error state when
                                                     semantically correct

  Focus ring                               `#287B8A` Keyboard focus
                                                     indicator

  Brand Teal soft                          `#E2F0EF` Existing soft
                                                     supporting surface
                                                     token

  Brand Teal strong                        `#287B8A` Existing accessible
                                                     supporting accent
                                                     token
  ------------------------------------------------------------------------

Other existing semantic tokens such as text tertiary/disabled, borders,
scrim and decorative tokens remain defined in `design-system/tokens/tokens.css`. Their
values must be read from the implementation rather than guessed or
duplicated here.

### 3.2 Color hierarchy

The intended visual area relationship is:

**Yellow \> Teal \> black/gray.**

This means Yellow is the dominant brand color, Teal is the supporting
color, and black/gray should occupy the least visual area. It does not
mean every screen should be filled with Yellow.

-   Use Yellow to establish brand identity and focus attention on
    selected key areas.
-   Use Teal to support the hierarchy, particularly in scan, weighing
    and secondary information areas.
-   Use white and light neutrals to keep content readable and the
    interface bright.
-   Use charcoal and gray mainly for text, icons, dividers and limited
    structural contrast.
-   Avoid large dark backgrounds or dark panels as a default visual
    treatment.
-   Use semantic success/warning/error colors only for their intended
    meanings.

### 3.3 Color accessibility

-   Existing Teal (`#6DACAA`) has approximately 2.58:1 contrast on
    white; do not use it for small text or thin icons on white.
-   Use the existing accessible strong Teal/focus token where a
    higher-contrast accent is required.
-   Primary text on white has approximately 14.8:1 contrast; secondary
    text approximately 5.81:1.
-   Tertiary text at approximately 3.49:1 is not suitable for ordinary
    body copy.
-   Status colors must use their paired existing background/text tokens.
-   Never use color as the only signal for status, risk, selection,
    error or provenance.

------------------------------------------------------------------------

## 4. Typography

### 4.1 System typefaces

-   **English system type:** SF Pro Text, with `-apple-system`,
    `BlinkMacSystemFont`, Helvetica Neue and Arial fallbacks.
-   **Chinese system type:** PingFang SC, then Microsoft YaHei and Noto
    Sans SC fallbacks.
-   **Technical monospace:** JetBrains Mono, with `ui-monospace`, SF
    Mono, Menlo and Consolas fallbacks. Use only for code, token names
    and technical labels, not ordinary nutrition numbers.

SF Pro Text and PingFang SC are system fonts and must not be fetched
from Google Fonts or bundled into the project. Preview-only font loading
may provide JetBrains Mono and the Noto Sans SC fallback.

### 4.2 Editorial display typography

The approved Home screen uses a large expressive serif headline as a
distinctive editorial treatment.

-   Use the display serif selectively for the Home hero and other
    approved editorial/brand headlines.
-   The exact serif family must be defined by the approved
    implementation/token. Do not invent a font family or silently
    substitute one.
-   Do not use the display serif for buttons, form labels, navigation,
    dense body copy, nutrition values, units or operational data.
-   Preserve the contrast between expressive headline typography and
    highly legible system typography.

### 4.3 Type scale

The existing component type scale remains:

  Style              Size / line height
  ---------------- --------------------
  Display                       32 / 40
  Heading Large                 28 / 36
  Heading Medium                24 / 32
  Heading Small                 20 / 28
  Body Large                    18 / 27
  Body Medium                   16 / 24
  Body Small                    14 / 21
  Caption                       12 / 18

Weights: 400, 500, 600 and 700. Do not introduce weight 800 as a new
default.

### 4.4 Typography rules

-   Establish hierarchy through scale, weight, line length and spacing
    rather than excessive uppercase labels.
-   Keep nutrition figures, measurements and units clear and easy to
    compare.
-   Use sentence case for most interface labels.
-   Avoid overly dense text blocks and long lines on mobile.
-   Chinese and English layouts must preserve equivalent hierarchy and
    comfortable line wrapping.

------------------------------------------------------------------------

## 5. Layout, grid and spacing

### 5.1 Spacing foundation

Use a 4px base spacing system:

-   `--space-1`: 4px
-   Continue through `--space-16`: 64px

Existing layout tokens:

-   `--page-padding-x`: 20px
-   Compact page padding: 16px
-   Standard page padding: 20px
-   `--section-gap`: 32px
-   `--touch-target-min`: 44px
-   `--bottom-dock-height`: 72px

Do not create ad hoc spacing values when an existing token is suitable.

### 5.2 Layout principles

-   Use a clear grid and consistent alignment.
-   Maintain a readable single-column flow on mobile unless the content
    genuinely benefits from a multi-column composition.
-   Use whitespace to separate meaningful sections, not as decoration.
-   Keep section headings, content and actions in a predictable reading
    order.
-   Ensure that key nutrition data and confirmation state are visible
    without requiring unnecessary navigation.
-   Compact nutrition summaries may visually overlap or connect to a
    hero area when following the approved Home screen composition; do
    not generalize this into arbitrary card overlap across the app.

### 5.3 Responsive baseline

Design and review at 320px, 390px and 430px mobile widths. Content must
remain readable at 320px, with no clipped labels, hidden provenance or
inaccessible controls. Wider layouts may expand spacing and content
width but should preserve the mobile-first hierarchy.

------------------------------------------------------------------------

## 6. Shape, borders and elevation

### 6.1 Radius tokens

Existing radius tokens:

-   `--radius-xs`: 8px
-   `--radius-sm`: 12px
-   `--radius-md`: 16px
-   `--radius-lg`: 20px
-   `--radius-xl`: 24px
-   `--radius-pill`: 999px
-   `--radius-circle`: 50%

Semantic aliases:

-   `--radius-input`: 16px
-   `--radius-card`: 20px
-   `--radius-feature`: 24px
-   `--radius-sheet`: 24px

Use rounded geometry with restraint. Avoid making every surface a pill
or using exaggerated bubble-like shapes.

### 6.2 Borders

Existing border tokens:

-   `--color-border-default`: `#E3E8EF`
-   `--color-border-strong`: `#C8CED8`

Do not use the default border token as the sole boundary for interactive
components. Inputs and choice controls use the higher-contrast border
treatments defined in the component implementation and decision log.

### 6.3 Shadows

Existing shadow tokens:

-   `--shadow-card`: none
-   `--shadow-feature`: `0 2px 0 #272831`
-   `--shadow-button`: `0 4px 0 #272831`
-   `--shadow-overlay`: `0 8px 24px rgba(39,40,49,.12)`
-   `--shadow-dock`: `0 6px 24px rgba(39,40,49,.12)`

Flat surfaces are preferred. Use elevation only when it communicates a
meaningful hierarchy or overlay. Do not add a shadow to every card.

------------------------------------------------------------------------

## 7. Iconography

The product uses the existing `GCIcons` set: 47 hand-authored inline SVG
icons on a 24px grid, using `stroke="currentColor"`.

-   Icons are functional or supportive, not decorative filler.
-   Use a consistent stroke weight and align icons optically with text.
-   Decorative icons are hidden from assistive technology.
-   Icon-only controls require accessible names.
-   Icons inherit `currentColor`; the surrounding component controls
    their color.
-   Do not introduce a second icon library without an explicit decision.

------------------------------------------------------------------------

## 8. Component design principles

The component implementation and API contracts are documented in
`Component-Usage.md`. This section defines the design intent.

### 8.1 Buttons

-   Use one clear primary action within a local decision area whenever
    possible.
-   Secondary and tertiary actions should be visually quieter.
-   Destructive styling is reserved for destructive actions.
-   Preserve minimum 44px effective hit targets.
-   Do not use button size or color as decoration.

### 8.2 Inputs and form controls

-   Labels remain visible; placeholders do not replace labels.
-   Helper and error messages remain associated with their controls.
-   Focus states must be visible and high contrast.
-   Numeric inputs must communicate units where relevant.
-   Keep forms calm and easy to scan, especially for users with lower
    digital familiarity.

### 8.3 Cards and surfaces

-   Cards are used for meaningful content grouping, not as a universal
    wrapper.
-   Prefer open sections when spacing and typography are sufficient.
-   Use editorial cards for content-led storytelling, data cards for
    compact metrics, and interactive cards only when the entire surface
    represents one action.
-   Avoid excessive borders, shadows, badges and nested cards.

### 8.4 Badges, tags and chips

-   Use for meaningful status, provenance, taxonomy or selection.
-   Avoid decorative badge clusters.
-   Pair state colors with text and/or icons.
-   Do not repeat information already expressed in a nearby heading or
    label.
-   Risk labels remain neutral unless an approved, validated risk
    language and visual system is defined.

### 8.5 Navigation dock

The primary navigation contains five destinations:

**Home / Diary / Scan / Community / Profile**

-   Keep labels visible and readable.
-   The active destination must be identifiable without color alone.
-   Scan may receive central emphasis as the primary capture action, but
    it must not overwhelm the page's main content.
-   Respect safe-area spacing and minimum touch targets.
-   The dock is navigation infrastructure, not the dominant visual
    feature.

### 8.6 Nutrition data

-   Present the metric, value, unit and context together.
-   Use system typography for numbers and measurements.
-   Prioritize the user's confirmed actual intake.
-   Use progress bars only when a validated target is available.
-   If no validated target exists, show the measured value without a bar
    or implied goal.
-   Keep explanatory copy concise and understandable.

------------------------------------------------------------------------

## 9. Product patterns and business rules

### 9.1 Current gallstone MVP nutrition scope

The MVP prioritizes:

1.  Fat
2.  Saturated Fat
3.  Cholesterol
4.  Risk context

Do not imply that the full future multi-condition nutrition model is
already implemented.

Potential future extensions may include carbohydrates/sugar/fiber for
diabetes, saturated fat/cholesterol/fiber for high blood lipids, or
calories/protein/fat for weight management. These are future scope
directions, not current MVP commitments.

### 9.2 Actual intake versus planned ingredients

These concepts must remain distinct:

-   **CookingPlan:** planned ingredients and quantities before cooking.
-   **IngredientList:** actual weighed or user-edited ingredients.
-   Planned ingredients are not consumed intake.
-   A meal's confirmed portion represents actual intake and is the basis
    for confirmed nutrition totals.
-   Never add a planned ingredient quantity directly to actual intake
    totals.

### 9.3 AI recognition and confirmation

-   AI recognition output is a candidate, not a confirmed record.
-   Candidate food names, quantities and nutrition estimates must be
    visibly provisional.
-   AI estimates must not enter nutrition totals before explicit user
    confirmation.
-   The user must be able to correct the food name and weight/portion.
-   Only the confirmed user-approved record may be used as actual
    intake.

### 9.4 Nutrition Summary

-   The primary figure must represent user-confirmed actual intake.
-   Show a clear confirmation label or equivalent context.
-   Prioritize Fat, Saturated Fat and Cholesterol, with Risk context
    presented separately and neutrally.
-   Do not imply the product has calculated a validated medical risk
    score unless the underlying product logic is approved and
    documented.
-   The component does not calculate health values; the consumer
    supplies them.

### 9.5 Risk Indicator

-   Do not invent risk thresholds, grades, categories, recommendations
    or color semantics.
-   When information is insufficient, show a neutral "Not enough
    information" state.
-   Risk-related content is informational support, not a medical
    diagnosis.
-   Any future risk model requires validated product logic, documented
    data sources and an approved communication model before introducing
    visual levels or thresholds.

### 9.6 Smart Scale and Simulation Mode

-   The physical prototype and the app's integration status are separate
    facts.
-   Until real hardware integration is implemented and verified, the app
    must identify the device experience as **Simulation Mode**.
-   Simulated readings must be labelled as simulated and must never be
    described as real scale measurements.
-   Do not imply Bluetooth connectivity or live hardware status when no
    real connection is active.

### 9.7 Community and professional support

-   Community content should foreground useful patient experience and
    food context.
-   Engagement controls remain secondary to content.
-   Doctors and nutritionists are support/content stakeholders, not the
    primary consumer users.
-   Community information must not be presented as a substitute for
    professional medical advice.

------------------------------------------------------------------------

## 10. Content and language

-   Use plain, calm, respectful language.
-   Avoid alarmist or judgmental wording around food, weight or health.
-   Explain uncertainty directly; do not imply precision that the
    product does not have.
-   Distinguish "planned", "AI candidate", "measured", "edited" and
    "confirmed".
-   Keep action labels concise and specific.
-   The component library provides English defaults and showcase Chinese
    overrides. Product screens should provide complete localization
    through the available `copy` and label options.
-   Numerals and units must be passed consistently and must not be
    separated visually in ways that create ambiguity.

------------------------------------------------------------------------

## 11. Accessibility and interaction

Accessibility is a product requirement, not a polish phase.

-   Effective interactive target size: at least 44 × 44px.
-   Use native HTML controls whenever possible.
-   Support keyboard navigation and visible focus.
-   Use semantic landmarks, headings, labels and accessible names.
-   Pair color with text, icons or shape for state communication.
-   Maintain sufficient text and UI contrast.
-   Respect `prefers-reduced-motion`.
-   Use `aria-live`, `role="alert"`, `aria-busy`, `aria-pressed` and
    other ARIA semantics where appropriate.
-   Preserve focus when dialogs close, items are removed or validation
    fails.
-   Do not remove accessible labels or focus indicators to achieve a
    cleaner visual appearance.

Detailed component-level behavior and QA requirements remain in
`Component-Usage.md`.

------------------------------------------------------------------------

## 12. Motion

Existing motion tokens:

-   `--motion-fast`: 120ms
-   `--motion-base`: 180ms
-   `--motion-slow`: 240ms
-   `--motion-sheet`: 280ms
-   `--motion-emphasis`: 320ms

Existing easing:

-   `--ease-standard`: ease-in-out
-   `--ease-out`: ease-out
-   `--ease-sheet`: cubic-bezier(0.2, 0.8, 0.2, 1)

Motion should clarify state changes, feedback and spatial relationships.
Avoid decorative motion that distracts from food and health information.
All animated components must respect reduced-motion preferences.

------------------------------------------------------------------------

## 13. Layering and overlays

Existing layer tokens:

-   `--z-dock`: 20
-   `--z-toast`: 60

Dialogs and bottom sheets use the browser top layer through native
`<dialog>.showModal()` and therefore sit above the normal stacking
context. Do not create arbitrary z-index values when the existing tokens
and native top layer are sufficient.

------------------------------------------------------------------------

## 14. Design QA checklist

Before considering a screen or component visually complete, verify:

### Brand and visual hierarchy

-   Yellow is the dominant brand presence; Teal is supporting.
-   Black/gray is limited primarily to text, icons, dividers and
    restrained structure.
-   No new colors have been introduced.
-   The screen feels bright, warm, editorial, food-first and
    mature-friendly.
-   It does not drift into childish decoration, cold minimalism or
    clinical darkness.

### Typography and layout

-   The approved expressive serif is used only for selected
    editorial/hero headlines.
-   System typography is used for controls, data, numbers and dense
    information.
-   Alignment, spacing and content hierarchy are consistent.
-   320px, 390px and 430px mobile layouts remain readable.

### Components and data

-   Cards are used only where grouping is meaningful.
-   Badges, icons, borders and shadows are restrained.
-   Food names and quantities are easy to identify.
-   AI candidates are clearly provisional.
-   Planned ingredients are not counted as consumed.
-   Confirmed intake is visually distinct from estimates.
-   Progress bars appear only when a validated target exists.
-   Risk states remain neutral unless validated product logic is
    supplied.
-   Smart Scale is labelled Simulation Mode when simulated.

### Accessibility

-   All interactive targets meet the 44px effective minimum.
-   Focus indicators are visible.
-   Text and status contrast are sufficient.
-   State is not communicated by color alone.
-   Keyboard and reduced-motion behavior are preserved.

------------------------------------------------------------------------

## 15. Implementation governance

-   `DESIGN.md` is the visual and product-experience authority.
-   `Component-Usage.md` is the component API and usage guide.
-   `design-system/tokens/tokens.css` is the implementation source for exact token
    values.
-   `design-system/docs/decisions.md` records design decisions and rationale.
-   `design-system/docs/qa-report.md` records tested behavior and known gaps.

When documents disagree, do not silently change implementation. Resolve
the conflict, update the authority document and decision log, then
update component guidance and code.

### 15.1 Safe change policy

-   Make incremental changes; do not regenerate the entire product or
    component library for a local visual refinement.
-   Preserve existing component APIs unless a deliberate API change is
    approved.
-   Do not overwrite legacy demos, `component-library/`, `figma-export/`
    or backups.
-   Do not run destructive Git commands such as `git reset --hard` or
    `git clean`.
-   Do not auto-commit or push without explicit instruction.
-   After changes, verify the standalone showcase in Safari and test
    Figma import/editability where relevant.
-   Re-run the existing Showcase QA (42 checks) and Button Pilot QA (35
    checks) after changes that could affect behavior or layout. Do not
    claim a QA pass unless the suite was actually run.

------------------------------------------------------------------------

## 16. Version history

  -----------------------------------------------------------------------
  Version                 Date                    Summary
  ----------------------- ----------------------- -----------------------
  1.0                     Earlier baseline        Initial Gall Companion
                                                  design-system rules and
                                                  component foundations.

  2.0                     2026-12-28              Reframed the visual
                                                  direction as Warm
                                                  Editorial Health Tech;
                                                  aligned the Home screen
                                                  as the current visual
                                                  reference; clarified
                                                  color hierarchy,
                                                  editorial typography,
                                                  food-first composition,
                                                  intake provenance, risk
                                                  communication and
                                                  Simulation Mode
                                                  constraints.
  -----------------------------------------------------------------------
