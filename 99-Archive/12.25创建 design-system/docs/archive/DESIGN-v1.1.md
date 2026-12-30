# Gall Companion — Design System

> **Version:** 1.1  
> **Status:** Expanded design baseline — component and page-pattern specifications added  
> **Product:** Mobile-first AI dietary management companion  
> **Primary reference:** SuperHi (the only visual master reference)  
> **Design direction:** Playful Swiss Design × Friendly Health Tech  
> **Last updated:** 2026-12-25

---

## 0. Purpose & How to Use This Document

This document is the single source of truth for Gall Companion's visual language, interface principles, design tokens, and shared component behavior.

It is intended for:
- AI coding agents generating or modifying UI.
- Figma design work and component libraries.
- Front-end implementation and visual QA.
- Future contributors who need to understand the product's design decisions.

### Priority order

When instructions conflict, follow this order:

1. Product behavior and confirmed product decisions.
2. This `DESIGN.md`.
3. Detailed files under `tokens/` and `components/`, when created.
4. Existing implementation, only when it does not conflict with the rules above.
5. Generic framework or AI-agent defaults.

Do not invent a new visual direction, introduce another reference website, or redesign established product flows without an explicit request.

### Scope

This is a mobile-first App design system. Web-specific dimensions and conventions from SuperHi must not be copied directly. The smart scale has a related but distinct interface context; reuse the same brand language while prioritizing glanceability, large touch targets, and clear device feedback.

---

# 1. Brand & Visual Direction

## 1.1 Design statement

**Playful Swiss Design × Friendly Health Tech**

Gall Companion should feel like a friendly, lively, and reliable health companion. It should make dietary management feel approachable and integrated into everyday cooking, rather than like a medical dashboard or a burdensome tracking tool.

## 1.2 Reference roles

### SuperHi — sole visual master

Use SuperHi as the only visual reference for:
- Bright, confident brand color.
- Playful geometric shapes and paper-cut-like visual accents.
- Rounded, friendly forms.
- Clear visual personality and expressive compositions.

Do not copy its desktop layouts, website navigation, section dimensions, or web component behavior.

### Swiss Design — information structure

Use Swiss Design principles for:
- Grid and alignment.
- Strong information hierarchy.
- Consistent spacing.
- Clear grouping and readable data.
- Restraint in decoration.

Swiss Design is a structural influence, not a second visual reference library.

### Friendly Health Tech — product adaptation

Use this product lens for:
- Warm and approachable interactions.
- Calm, legible health information.
- Transparent AI feedback.
- Non-alarming risk communication.
- Accessible controls and predictable behavior.

## 1.3 Core principle

> **Brand brings energy. Interface brings order. Data brings clarity.**

The interface should be lively without becoming noisy, and informative without becoming clinical or intimidating.

## 1.4 Overall visual characteristics

**Do**
- Use a light, fresh canvas with generous breathing room.
- Use yellow as the primary brand accent.
- Use teal as a supporting brand color.
- Use rounded components and soft organic icon shapes.
- Use geometric decorations selectively in brand or editorial areas.
- Keep important data aligned and easy to scan.
- Prefer clear borders and spacing over excessive shadows.

**Do not**
- Make every section colorful.
- Put decorative shapes behind important data or controls.
- Use a full-width rectangular bottom navigation bar.
- Use sharp, mechanical iconography.
- Use color alone to communicate health risk or device status.
- Make the product look like a hospital administration system.
- Add recording steps that do not support the user's real dietary workflow.

---

# 2. Design Principles

## 2.1 Low-friction by default

The product should reduce the effort of dietary recording, not create more tasks. Keep the primary action obvious and avoid unnecessary confirmation steps. Confirmation is required where it protects data accuracy, especially after AI food recognition.

## 2.2 Trust through transparency

Show what the AI detected, what the scale measured, what the user confirmed, and what the system calculated. Do not present an AI estimate as a confirmed fact.

## 2.3 Calm health communication

Health-related information should be understandable and supportive. Avoid alarmist colors, unexplained scores, or language that implies medical diagnosis.

## 2.4 Consistency over novelty

Use shared tokens and reusable components. New visual treatments should solve a real communication or interaction problem, not merely add variety.

## 2.5 Progressive disclosure

Prioritize the information needed for the current task. Put secondary explanations, detailed nutrient breakdowns, and advanced settings behind clear details or expansion patterns.

---

# 3. Color Tokens

## 3.1 Brand colors

| Token | Value | Role |
|---|---|---|
| `color.brand.primary` | `#FED415` | Primary brand accent, primary CTA, selected navigation background |
| `color.brand.secondary` | `#6DACAA` | Supporting brand accent, secondary emphasis, selected data visualization accents |

Use dark text on the primary yellow. Do not use white text on yellow.

Use dark text on teal for ordinary text. Teal with white text does not provide sufficient contrast for normal-size text.

## 3.2 Neutral colors

| Token | Value | Role |
|---|---|---|
| `color.text.primary` | `#272831` | Main text, headings, key values |
| `color.text.secondary` | `#626570` | Supporting text |
| `color.text.tertiary` | `#858995` | Metadata and low-priority labels |
| `color.text.disabled` | `#A8ABB2` | Disabled text only |
| `color.surface.canvas` | `#F7F9FC` | Main page background |
| `color.surface.primary` | `#FFFFFF` | Cards, sheets, dialogs |
| `color.surface.secondary` | `#F0F4F8` | Input backgrounds and secondary sections |
| `color.border.default` | `#E3E8EF` | Default borders and dividers |
| `color.border.strong` | `#C8CED8` | Stronger boundaries and emphasized separators |

## 3.3 System feedback colors

| Token | Base | Soft background | Foreground |
|---|---|---|---|
| `color.status.success` | `#5FC756` | `#EAF7E8` | `#287B28` |
| `color.status.warning` | `#FDA014` | `#FFF3DC` | `#995600` |
| `color.status.error` | `#E14535` | `#FCE9E6` | `#B52D22` |

These colors communicate **system and interaction states**:
- Success: completed action, successful save, healthy device connection.
- Warning: attention needed, incomplete setup, recoverable issue.
- Error: failed operation, recognition failure, invalid input.

They must not automatically represent dietary or clinical risk.

## 3.4 Health risk is a separate semantic layer

Do not equate:
- Nutrient intake above a personal target with a system error.
- A health risk level with an app operation failure.
- A yellow brand accent with a clinical warning.

Health risk components must include a clear label and explanatory text. The exact risk palette and thresholds must be validated against the product's nutrition rules and qualified professional guidance. Do not invent clinical thresholds or imply diagnosis.

## 3.5 Decorative colors

SuperHi-inspired red, pink, sky blue, green, and sun-yellow may be used for:
- Brand illustrations and geometric shapes.
- Empty states.
- Editorial or community content accents.
- Small decorative areas on the home screen.

Decorative colors must not be used as arbitrary small-text colors, data borders, or health-risk indicators.

## 3.6 Color usage rules

| Context | Preferred treatment |
|---|---|
| Primary button | Yellow surface + charcoal text |
| Secondary button | White surface + charcoal text + subtle border |
| Supporting emphasis | Teal surface or accent + dark text |
| Page background | Pale blue-white canvas |
| Standard card | White surface |
| Success feedback | Soft green background + dark green text |
| System warning | Soft orange background + dark orange text |
| System error | Soft red background + dark red text |
| Selected bottom navigation item | Yellow circular or softly organic highlight + dark icon |

---

# 4. Typography Tokens

## 4.1 Font families

Use system-first fonts with explicit cross-platform fallbacks. English headings, body text, buttons and labels use **SF Pro Text**; Chinese text uses **PingFang SC**. Both are system fonts supplied by the operating system: never load SF Pro Text or PingFang SC from Google Fonts or bundle font files in this project.

| Role | Font |
|---|---|
| English display, headings, body, buttons and labels | SF Pro Text |
| Chinese display, headings, body, buttons and labels | PingFang SC |
| Technical labels, code and identifiers | JetBrains Mono (preview webfont allowed) |

Recommended CSS stacks:

```css
--font-display: "SF Pro Text", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif;
--font-body: "SF Pro Text", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif;
--font-mono: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace;
```

For mixed Chinese and English text, one stack serves both scripts: Latin characters render in SF Pro Text (or the platform fallback) and Chinese characters fall back to PingFang SC (then Microsoft YaHei / Noto Sans SC). On platforms without SF Pro Text, English falls back through `-apple-system`, `BlinkMacSystemFont`, Helvetica Neue and Arial. Do not force monospace on ordinary nutrition values: nutrition numbers use the display/body stack (SF Pro Text) with `font-variant-numeric: tabular-nums`; reserve JetBrains Mono for code, token names and technical identifiers.

## 4.2 Font weights

| Weight | Usage |
|---|---|
| 400 Regular | Body text, helper text |
| 500 Medium | Buttons, navigation labels, metadata |
| 600 Semibold | Page headings, card headings, key values |
| 700 Bold | Rare brand display moments only |

## 4.3 Type scale

| Token | Size / line height | Usage |
|---|---|---|
| `type.display` | 32 / 40 px | Brand title or prominent daily value |
| `type.heading.lg` | 28 / 36 px | Page title |
| `type.heading.md` | 24 / 32 px | Main section heading |
| `type.heading.sm` | 20 / 28 px | Card heading |
| `type.body.lg` | 18 / 27 px | Important supporting copy |
| `type.body.md` | 16 / 24 px | Default body and UI text |
| `type.body.sm` | 14 / 21 px | Secondary explanation |
| `type.caption` | 12 / 18 px | Timestamps and low-priority metadata |

Do not use 12px text for essential health information, instructions, or primary actions.

## 4.4 Nutrition numbers

- Set nutrition numbers in SF Pro Text (the display/body stack) with tabular numerals for aligned values: `font-variant-numeric: tabular-nums`. Do not use JetBrains Mono for ordinary nutrition values.
- Keep the value and unit visually distinguishable.
- Use 24–32px for primary nutrition values when space permits.
- Keep comparable values aligned consistently.
- Do not assign a different arbitrary color to every nutrient.
- Always show units where omission could cause ambiguity.

---

# 5. Iconography

## 5.1 Direction

**Soft Rounded Organic Icons**

The icon system is updated from generic linear icons to a softer, more natural, rounded visual language.

Icons should feel:
- Rounded and friendly.
- Simple and immediately recognizable.
- Calm rather than mechanical.
- Consistent in stroke, scale, and visual weight.

## 5.2 Icon specifications

| Token | Value |
|---|---|
| `icon.style` | Rounded / Organic outline |
| `icon.stroke` | 1.8–2px |
| `icon.size.sm` | 16px |
| `icon.size.md` | 20px |
| `icon.size.lg` | 22–24px |
| `icon.size.xl` | 28–32px |
| `icon.color.default` | `#272831` |
| `icon.color.selected` | `#272831` |

Prefer rounded line caps and joins. Use simple circular or softly organic containers for selected states.

## 5.3 Icon consistency

- Use one coherent icon family wherever possible.
- Do not mix thin outline icons, heavy filled icons, emoji, and unrelated illustration styles in the same functional navigation.
- A selected state may use a colored container; it does not require replacing the icon with a different style.
- Keep brand illustrations separate from functional icons.
- Risk and device states require both an icon and readable text.

Lucide may be used as an implementation fallback only when the chosen icon has a sufficiently rounded appearance. If an icon looks too sharp or mechanical, use a more suitable rounded equivalent or create a consistent custom icon.

## 5.4 Main navigation icon direction

| Destination | Icon concept |
|---|---|
| Home | Rounded house |
| Diary | Rounded notebook or calendar |
| Scan | Rounded scan frame or camera |
| Community | Rounded users or message circle |
| Profile | Rounded user |

---

# 6. Shape & Geometry

## 6.1 Radius tokens

| Token | Value | Usage |
|---|---:|---|
| `radius.xs` | 8px | Small tags |
| `radius.sm` | 12px | Compact modules |
| `radius.md` | 16px | Inputs and small cards |
| `radius.lg` | 20px | Standard cards |
| `radius.xl` | 24px | Feature cards and sheets |
| `radius.pill` | 999px | Capsule buttons and navigation |
| `radius.circle` | 50% | Circular icon containers |

Do not use the largest radius on every component. Small controls should remain compact and legible.

## 6.2 Decorative geometry

Allowed visual motifs:
- Circles and semicircles.
- Triangles.
- Stars and simple abstract shapes.
- Paper-cut-like color blocks.
- Simple arcs and irregular organic shapes.

Rules:
1. Concentrate decorative geometry in brand, onboarding, empty-state, and editorial areas.
2. Keep the number of shapes per module limited.
3. Never obscure text, controls, food imagery, or data.
4. Avoid placing decorative geometry inside dense nutrition charts.
5. Layout may be playfully asymmetric, but alignment and spacing must remain systematic.

---

# 7. Spacing & Layout

## 7.1 Spacing scale

Base unit: **4px**.

| Token | Value |
|---|---:|
| `space.1` | 4px |
| `space.2` | 8px |
| `space.3` | 12px |
| `space.4` | 16px |
| `space.5` | 20px |
| `space.6` | 24px |
| `space.8` | 32px |
| `space.10` | 40px |
| `space.12` | 48px |
| `space.16` | 64px |

## 7.2 Mobile layout tokens

| Token | Value |
|---|---|
| `page.padding.horizontal` | 20px |
| `page.padding.top` | 16px |
| `section.gap` | 28–32px |
| `card.padding` | 16–20px |
| `card.gap` | 12–16px |
| `element.gap` | 8–12px |
| `touch.target.min` | 44 × 44px |

Treat safe areas as device insets, not as fixed design spacing. Bottom navigation and scroll content must both account for the device safe area.

## 7.3 Density

Use **Comfortable Density**:
- Prioritize the key information for the current task.
- Use whitespace to separate sections instead of adding many dividers.
- Avoid putting every piece of information inside a card.
- Place secondary information in detail views, disclosures, or expandable sections.
- Keep primary actions easy to find.
- Prevent floating controls from covering scrollable content.

The SuperHi desktop maximum width and website section gaps are not mobile App layout rules.

---

# 8. Elevation & Shadow

| Token | Style | Usage |
|---|---|---|
| `shadow.none` | `none` | Flat page sections |
| `shadow.card` | `none` + 1px border | Standard cards |
| `shadow.feature` | `0 2px 0 #272831` | Selected brand feature cards |
| `shadow.button` | `0 4px 0 #272831` | Primary brand buttons, where appropriate |
| `shadow.overlay` | `0 8px 24px rgba(39,40,49,.12)` | Sheets, dialogs, floating surfaces |
| `shadow.dock` | `0 6px 24px rgba(39,40,49,.12)` | Floating bottom navigation |

Rules:
- Prefer borders for standard content cards.
- Reserve hard-offset shadows for selected brand moments.
- Use a softer shadow for floating overlays and the bottom dock.
- Do not give every card a shadow.
- Maintain clear separation between floating controls and page content.

---

# 9. Navigation

## 9.1 Information architecture

The five primary destinations are fixed:

1. Home
2. Diary
3. Scan
4. Community
5. Profile

Do not rename, reorder, or add a sixth primary destination without an explicit product decision.

## 9.2 Floating Organic Dock

The bottom navigation must use a **floating capsule** treatment.

It is an independent control floating above the page content, not a full-width rectangular bar attached to the screen edge.

### Geometry

| Property | Specification |
|---|---|
| Shape | Floating capsule |
| Background | White |
| Radius | 999px |
| Horizontal inset | 16–20px |
| Bottom inset | 12–16px + device safe area |
| Height | 68–76px, excluding safe-area inset |
| Border | 1px subtle neutral border |
| Shadow | Soft floating shadow |
| Destinations | Five |

### Visual states

**Default**
- Dark charcoal icon.
- Secondary neutral label.
- White dock surface.

**Selected**
- Yellow circular or softly organic highlight behind the icon.
- Charcoal icon and label.
- Do not turn the entire dock yellow.
- Do not give every destination a separate card.

**Pressed**
- Brief, subtle scale or surface transition.
- Keep the touch target at least 44 × 44px.

### Behavior

- Dock stays fixed while page content scrolls.
- It must not cover the last content item or primary page actions.
- Add sufficient bottom padding to scrollable page content.
- Respect iOS and Android safe-area insets.
- Selected state must be communicated by more than color alone (for example, icon container plus label weight or selected indicator).
- Scan may receive slightly stronger emphasis, but must remain visually coherent with the other destinations.

### Prohibited pattern

Do not implement a full-width rectangular bottom navigation background attached to the viewport edge.

---

# 10. Interaction States

## 10.1 General component states

| State | Visual behavior | Feedback |
|---|---|---|
| Default | Normal surface and text | Ready |
| Hover | Web prototype only | Subtle surface change |
| Pressed | Small surface or shadow change | Immediate response |
| Focus | Visible focus ring | Keyboard or accessibility focus |
| Disabled | Reduced emphasis | Not available |
| Loading | Progress indicator | Processing |
| Success | Success icon + text | Completed |
| Error | Error icon + explanation | Problem and recovery path |

Mobile priority: Pressed, Focus, Disabled, Loading, Success, Error. Hover is not a primary mobile state.

## 10.2 AI Scan states

| State | Meaning | Required UI feedback |
|---|---|---|
| Waiting for Food | Waiting for food to be placed on the scale | Clear placement instruction |
| Measuring | Reading weight | Measurement progress |
| Recognizing | AI is identifying food | Recognition progress |
| Recognition Complete | Candidate result is ready | Show candidate and request user review |
| Recognition Failed | Recognition could not complete | Retry and manual entry |
| User Confirmed | User accepted or edited the result | Explicit confirmed state |
| Syncing | Saving to the Diary | Sync progress |
| Synced | Record saved successfully | Confirmation and next step |

**Critical product rule: AI recognition complete is not the same as user confirmation.**

AI output is a candidate result. It must not silently become a confirmed dietary record. Only user-confirmed food identity and actual measured or edited quantity can become the confirmed record source.

## 10.3 Smart scale connection states

| State | UI treatment |
|---|---|
| Connected | Green status icon + “Connected” |
| Connecting | Progress indicator + “Connecting” |
| Disconnected | Neutral icon + “Disconnected” |
| Connection Failed | Error icon + retry action |
| Simulation Mode | Explicit “Simulation Mode” label |

Never communicate connection state through color alone.

---

# 11. Product-specific UI Rules

These rules connect the visual system to Gall Companion's established product behavior.

## 11.1 Planned ingredients vs actual ingredients

Keep these concepts distinct:
- **CookingPlan:** planned ingredients and quantities before cooking.
- **IngredientList:** actual measured ingredients, user edits, and plan-versus-actual comparison.

Do not display planned quantities as if they were actual measured quantities.

## 11.2 Confirmed intake is the source of truth

Nutrition and risk summaries must use confirmed consumption, not merely planned or prepared food.

- AI recognition is provisional until reviewed.
- Actual measured ingredient quantity is the source for ingredient records after confirmation.
- Consumption portion is confirmed after the meal, not forced during eating.
- Diary statistics use confirmed Consumption records.
- Risk is calculated from the user's actual confirmed consumed portion.

## 11.3 Free Scan entry and exit

A Free Scan does not have to be forced into a CookingSession. It may resolve to:
- An existing CookingSession.
- A staged or pending state.
- Direct consumption with food, weight, and meal occasion.

The UI must preserve the user's context and avoid creating unnecessary cooking steps.

## 11.4 Nutrition dimensions

Do not hard-code one nutrient-color mapping. The product may support different nutrition priorities, such as:
- Gallstone dietary management: fat, saturated fat, cholesterol.
- Diabetes-oriented management: carbohydrates, sugar, fiber.
- Blood lipid management: saturated fat, cholesterol, fiber.
- Weight management: calories, protein, fat.

Use labels, units, target comparisons, and explanatory text to identify nutrients. Color should express brand hierarchy or status, not permanently encode a nutrient category.

## 11.5 Health information disclaimer

Risk and nutrition feedback are informational support, not a medical diagnosis. Do not use copy that promises prevention, treatment, or guaranteed safety. Thresholds and rules must be supported by the product's validated nutrition logic and appropriate professional review.

---

# 12. Nutrition Data Visualization

| Data type | Preferred pattern |
|---|---|
| Calories | Prominent value + progress indicator |
| Fat | Value + unit + personal target comparison |
| Saturated fat | Value + target comparison |
| Cholesterol | Value + target comparison |
| Nutrition trend | Line chart with labels and readable values |
| Nutrient composition | Bar chart or grouped values |

Rules:
- Always provide a numeric value or text equivalent for important chart information.
- Use labels and units; do not rely on color alone.
- Keep chart legends clear and consistent.
- Do not overload a chart with decorative colors.
- Do not imply clinical risk from a simple progress bar.
- Explain whether a value represents planned, prepared, measured, or consumed quantity.

---

# 13. Accessibility

Target **WCAG 2.2 AA** as the baseline.

| Element | Minimum contrast |
|---|---:|
| Normal text | 4.5:1 |
| Large text | 3:1 |
| Non-text UI components | 3:1 |

Implementation rules:
- Never use white text on the primary yellow.
- Do not use white small text on the supporting teal.
- Do not use light gray for essential values or instructions.
- Pair status colors with text and/or icons.
- Maintain a minimum 44 × 44px touch target.
- Ensure focus states are visible.
- Support text scaling without clipping essential information.
- Keep labels explicit; do not rely on icon-only controls for unfamiliar actions.
- Check contrast for actual foreground/background pairs, not isolated palette values.

Contrast figures in earlier explorations are estimates and must be rechecked against final rendered combinations before release.

---

# 14. Component Specification Roadmap

The component inventory and implementation-level guidance are expanded in Sections 18–23 below. Treat those sections as the current specification for the first component-library pass. Components still marked **Validate in Showcase** are deliberate validation items, not permission to invent a new visual direction.

The first implementation pass should prioritize:
1. Foundations: Button, Input, Checkbox, Badge, Card, Tabs, Progress.
2. Overlays and feedback: Dialog, Bottom Sheet, Toast, Inline Message.
3. Gall Companion business components: Nutrition Summary, Nutrient Progress, Food Item, AI Recognition Result, Risk Indicator, Weighing Status, Meal Record.
4. Navigation and page patterns: Floating Organic Dock and the five primary App page templates.

Use the dimensions and states in Sections 18–23. If a property is not specified, reuse the nearest existing token and record the unresolved decision rather than creating an arbitrary variant.

---

# 15. Implementation Tokens — CSS Starter

```css
:root {
  /* Brand */
  --color-brand-primary: #FED415;
  --color-brand-secondary: #6DACAA;

  /* Text */
  --color-text-primary: #272831;
  --color-text-secondary: #626570;
  --color-text-tertiary: #858995;
  --color-text-disabled: #A8ABB2;

  /* Surface */
  --color-canvas: #F7F9FC;
  --color-surface-primary: #FFFFFF;
  --color-surface-secondary: #F0F4F8;

  /* Border */
  --color-border-default: #E3E8EF;
  --color-border-strong: #C8CED8;

  /* System feedback */
  --color-success: #5FC756;
  --color-success-bg: #EAF7E8;
  --color-success-text: #287B28;
  --color-warning: #FDA014;
  --color-warning-bg: #FFF3DC;
  --color-warning-text: #995600;
  --color-error: #E14535;
  --color-error-bg: #FCE9E6;
  --color-error-text: #B52D22;

  /* Typography */
  --font-display: "SF Pro Text", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif;
  --font-body: "SF Pro Text", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace;

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;

  /* Radius */
  --radius-xs: 8px;
  --radius-sm: 12px;
  --radius-md: 16px;
  --radius-lg: 20px;
  --radius-xl: 24px;
  --radius-pill: 999px;

  /* Shadows */
  --shadow-card: none;
  --shadow-feature: 0 2px 0 #272831;
  --shadow-button: 0 4px 0 #272831;
  --shadow-overlay: 0 8px 24px rgba(39, 40, 49, .12);
  --shadow-dock: 0 6px 24px rgba(39, 40, 49, .12);

  /* Layout */
  --page-padding-x: 20px;
  --page-padding-top: 16px;
  --section-gap: 32px;
  --touch-target-min: 44px;
  --bottom-dock-height: 72px;
}
```

This CSS is a starter implementation, not a substitute for the semantic rules and component behavior described above.

---

# 16. AI Agent Instructions

When generating or editing Gall Companion UI:

1. Read this `DESIGN.md` before making visual changes.
2. Preserve the existing product information architecture and confirmed product behavior.
3. Use the specified tokens; do not create arbitrary colors, spacing values, radii, or shadows without a clear reason.
4. Use SuperHi as the sole visual master reference. Do not blend in unrelated reference-site styles.
5. Keep the App mobile-first.
6. Use soft rounded organic icons and the floating capsule bottom navigation.
7. Never replace the floating dock with a full-width rectangular bottom bar.
8. Keep health risk semantics separate from system success, warning, and error states.
9. Distinguish AI candidates from user-confirmed records.
10. Distinguish planned, measured, and consumed quantities.
11. Ensure the floating dock does not cover page content or actions.
12. Preserve accessibility: contrast, touch targets, labels, focus, and non-color status cues.
13. Reuse existing components before creating new ones.
14. Do not modify unrelated screens or business logic while implementing a visual task.
15. If an implementation requirement conflicts with this document or a confirmed product decision, explain the conflict instead of silently choosing.

## Visual QA checklist

- [ ] The page uses the pale canvas and restrained brand palette.
- [ ] Yellow is used as an accent, not as a large default background.
- [ ] Text hierarchy and numeric alignment are clear.
- [ ] Icons share a rounded, consistent visual language.
- [ ] The bottom navigation is a floating capsule with safe-area spacing.
- [ ] The dock does not obscure scrollable content.
- [ ] Cards use borders and spacing before unnecessary shadows.
- [ ] Health risk is not presented as a system error.
- [ ] AI recognition is visibly provisional until user confirmation.
- [ ] Planned, measured, and consumed quantities are not conflated.
- [ ] Important information does not rely on color alone.
- [ ] Touch targets and text contrast meet the stated baseline.

---

# 17. Version Notes

## v1.0 — 2026-12-25

Established:
- SuperHi as the sole visual master reference.
- Playful Swiss Design × Friendly Health Tech as the product direction.
- Brand, neutral, and system feedback color tokens.
- Typography, spacing, radius, elevation, and layout foundations.
- Soft Rounded Organic Icons.
- Floating Organic Dock replacing the conventional full-width rectangular bottom bar.
- AI recognition, user confirmation, device connection, and nutrition data presentation rules.
- Accessibility baseline and AI-agent implementation instructions.

**Validation status:** This is an executable design baseline. Font rendering, component-level contrast, device safe areas, and real-device layout behavior still require validation during component and screen implementation.


---

# 18. Visual Language — SuperHi Translation for Gall Companion

This section translates SuperHi's visual signature into Gall Companion's own product language. It does **not** import SuperHi's website layout, violet action color, typography, or desktop dimensions.

## 18.1 Visual hierarchy

Gall Companion uses three visual layers:

1. **Functional layer** — data, controls, labels, nutrition values, device feedback. This layer is always the clearest and most restrained.
2. **Surface layer** — white cards, pale secondary surfaces, sheets, and the floating dock. This layer creates grouping and depth.
3. **Brand expression layer** — flat paper-cut geometric shapes, small playful accents, and selected feature surfaces. This layer adds personality but never carries essential information.

The functional layer must remain readable if all decorative shapes are hidden.

## 18.2 Decorative shape library

Build reusable decorative primitives. Use CSS/SVG shapes or authored vector assets; do not approximate every shape with emoji.

| Shape token | Form | Recommended mobile size | Best use |
|---|---|---:|---|
| `shape.circle` | Flat circle | 28–72px | Small brand punctuation, empty states |
| `shape.half-circle` | Flat semicircle | 36–88px | Cropped edge decoration, hero accents |
| `shape.soft-triangle` | Soft-corner triangle | 36–76px | Small directional accent, onboarding |
| `shape.organic-blob` | Irregular rounded blob | 48–112px | Friendly background accent, community/editorial |
| `shape.rounded-star` | Rounded five-point star | 28–64px | Celebration, saved/completed moments |
| `shape.pentagon` | Simple five-sided cutout | 36–80px | Brand compositions and empty states |

Sizes are mobile-first starting ranges, not rigid asset dimensions. Scale proportionally on larger screens. Do not use SuperHi's 200–600px desktop shapes as default App dimensions.

### Shape construction

- Use flat solid fills; no gradients, bevels, textures, or drop shadows.
- Keep each shape visually simple and recognizable at small sizes.
- Shape edges may be crisp for circle/semicircle/pentagon and gently softened for soft-triangle, organic-blob, and rounded-star.
- Rotation range: normally -12° to +12°. Use intentional authored rotation rather than random runtime rotation.
- Shapes may be partially cropped by a section boundary, but must not be cropped in a way that resembles a broken icon.
- Decorative shapes are non-interactive and must be hidden from assistive technology.

### Decorative color tokens

These are **decorative fills only**, adapted from the SuperHi reference palette. They do not replace Gall Companion's brand colors.

| Token | Value | Usage |
|---|---|---|
| `color.decor.yellow` | `#FFDA00` | Sunny geometric accent |
| `color.decor.red` | `#FF4141` | Sparse high-energy accent |
| `color.decor.pink` | `#FFBAC4` | Warm, friendly accent |
| `color.decor.sky` | `#91D8EC` | Cool supporting shape |
| `color.decor.green` | `#16AB59` | Sparse organic accent |
| `color.decor.sunbeam` | `#FFE54D` | Secondary yellow layer |

Do not replace `color.brand.primary: #FED415` or `color.brand.secondary: #6DACAA` with these decorative colors. Do not use decorative colors for small text, nutrient values, borders around important data, clinical risk levels, or device status.

## 18.3 Where the visual language belongs

| App area | Decorative intensity | Rules |
|---|---|---|
| Home hero / greeting | Low–medium | One small shape cluster near the greeting or feature card; keep today's status and key nutrition values unobstructed |
| Diary | Very low | Prefer clean chronology and data grouping; shapes only in empty states |
| Scan | Near zero | Food photo, weight, recognition result, and confirmation controls take priority |
| Community | Medium | Shapes may support editorial cards, community campaigns, and empty states |
| Profile | Low | Use small accents in profile header or empty states, not around settings rows |
| Onboarding / empty state | Medium–high | Most expressive use; shapes support the message without competing with the action |
| Risk / nutrition detail | Zero | No decorative shapes inside charts, risk indicators, or dense nutrient comparisons |

## 18.4 Color composition

- Yellow is the primary brand accent and primary CTA surface with charcoal text.
- Teal is a supporting accent for secondary emphasis and selected data visualization accents.
- Decorative colors should normally appear as one small cluster, not as a rainbow of simultaneous accents.
- A single module should generally use one dominant decorative fill plus at most two supporting fills.
- Do not place yellow and teal on every card. Preserve neutral surfaces for scanning and trust.
- Keep semantic success, warning, error, and health-risk palettes separate from decorative colors.

## 18.5 Image and food-photo treatment

- Food imagery is content, not decoration. Show it clearly and use consistent crops.
- Prefer a 12–16px image radius inside cards; use the parent card's radius only when the image intentionally bleeds to its edges.
- Never place a decorative shape over the food itself.
- Avoid filters, color overlays, or heavy shadows that alter perceived food color.
- Keep image placeholders neutral and clearly marked; never substitute a decorative illustration for a real recognition result unless the UI explicitly indicates an illustration/placeholder.

---

# 19. Iconography — Asset Rules and Inventory

## 19.1 Icon drawing rules

The established direction remains **Soft Rounded Organic Icons**.

- Stroke: 1.8–2px at a 24px base icon.
- Caps and joins: round.
- Default functional size: 24px; compact 16px; secondary 20px; prominent 28px or 32px.
- Keep optical weight consistent; do not mix filled icons with thin outlines within one navigation group.
- Use filled icons only when the selected state or a status requires a clearly differentiated silhouette.
- Functional icons use charcoal or semantic foreground tokens. Brand yellow/teal may appear in a container, not as a reason to recolor every icon.
- Do not use emoji as substitutes for navigation or functional icons.

## 19.2 Required icon inventory

Use one coherent rounded icon family where possible. The names below describe the intended concept; the exact asset name may vary by library. If using Lucide, select the closest rounded equivalent and verify its silhouette at 20–24px.

| Category | Required icon concepts |
|---|---|
| Primary navigation | Home, Diary/Calendar, Scan/Camera, Community/Users, Profile/User |
| Food and meals | Food/Apple, Meal/Utensils, Recipe/Book, Ingredient/Carrot, Portion/Pie-chart |
| Nutrition | Calories/Flame, Fat/Droplet, Saturated fat/Droplet, Cholesterol/Activity or Circle, Protein/Beef, Carbs/Wheat, Fiber/Leaf, Water/Glass |
| Device | Scale, Camera, Bluetooth, Battery, Wifi, Refresh/Sync, Check connection |
| AI and recognition | Sparkles/AI, Scan frame, Search, Edit, Confirm/Check, Retry/Refresh, Manual entry/Pencil |
| Community | Message, Comment, Heart, Bookmark, Share, Image, More |
| Common actions | Add/Plus, Close/X, Back/Chevron, Forward/Chevron, More, Filter, Sort, Calendar, Clock, Settings, Help |
| Feedback | Success/Check-circle, Warning/Alert-circle, Error/X-circle, Info/Info |

### Navigation icon mapping

| Destination | Icon concept | Selected treatment |
|---|---|---|
| Home | Rounded house | Yellow organic/circular backing |
| Diary | Rounded calendar or notebook | Yellow organic/circular backing |
| Scan | Rounded scan frame or camera | Slightly stronger emphasis; same icon family |
| Community | Rounded users or message | Yellow organic/circular backing |
| Profile | Rounded user | Yellow organic/circular backing |

Do not invent a separate icon style for Scan. Emphasis may come from container size or placement, not a different visual language.

## 19.3 Icon states

- **Default:** charcoal stroke.
- **Selected:** same icon, with a yellow or softly organic background container.
- **Disabled:** neutral disabled token plus disabled control semantics.
- **Status:** pair the icon with readable text; do not rely on the icon alone.
- **Decorative illustration:** may use filled shapes and color, but must not be reused as a functional icon.

---

# 20. Component Library — Foundations

The component library should be implemented as reusable components with documented variants, props, and states. Marco is a **component-organization and composition reference only**. Do not copy Marco's colors, gradients, fonts, shadow recipes, compact desktop layout, or two-column website structure.

## 20.1 Component anatomy convention

Every component should document:
- Name and purpose.
- Anatomy / internal slots.
- Variants and sizes.
- States.
- Token references.
- Interaction and accessibility behavior.
- Responsive behavior where relevant.

Use semantic HTML and accessible labels. Component names below are conceptual; implementation names may follow the project's framework conventions.

## 20.2 Button

**Anatomy:** optional leading icon, label, optional trailing icon.

| Variant | Appearance | Use |
|---|---|---|
| Primary | Brand yellow `#FED415`, charcoal label, pill radius | Main action in a view |
| Secondary | White surface, charcoal label, 1px default border | Supporting action |
| Tertiary / Text | Transparent surface, charcoal label | Low-emphasis inline action |
| Destructive | Error semantic treatment, explicit label | Destructive action only |

| Size | Minimum height | Horizontal padding | Label |
|---|---:|---:|---|
| Small | 36px | 12px | 14px |
| Medium | 44px | 16px | 16px |
| Large | 52px | 20px | 16–18px |

- Radius: pill.
- Primary button may use the existing hard-offset feature shadow only in high-emphasis brand moments; do not apply it to every button.
- Exactly one primary action should dominate a typical screen section.
- A button with an icon still needs a clear accessible name.

**States:** Default, Pressed, Focus-visible, Disabled, Loading, Success (temporary confirmation only). Loading must prevent duplicate submission and preserve the label where possible.

## 20.3 Input

**Anatomy:** label, input surface, optional leading/trailing icon, helper text, error text.

| Property | Specification |
|---|---|
| Height | 48–52px standard |
| Radius | 16px |
| Surface | White or secondary surface |
| Border | 1px default border |
| Horizontal padding | 16px |
| Text | 16px minimum |
| Focus | 2px visible focus ring using a sufficiently contrasting focus token |
| Error | Error border + error icon/text; not color alone |

Support text, search, numeric, and multiline variants. Numeric inputs must specify the expected unit (e.g. g, ml, kcal) and use an appropriate input mode. Do not silently append or infer a unit.

**States:** Default, Focus, Filled, Error, Disabled, Read-only, Loading (only when a real asynchronous lookup is happening).

## 20.4 Checkbox and Selection Controls

- Checkbox visual size: 20–24px; full interactive target at least 44 × 44px.
- Use a rounded square with a clear check mark.
- Selected state uses brand yellow or a neutral selected surface with a charcoal check.
- Include a visible label and support a helper/error line.
- Radio controls should be used for mutually exclusive choices; checkboxes for independent choices.
- Switches are reserved for immediate on/off settings, not for selecting a value in a form.

**States:** Unchecked, Checked, Indeterminate (only when meaningful), Focus-visible, Disabled, Error.

## 20.5 Badge / Tag / Chip

| Variant | Purpose | Treatment |
|---|---|---|
| Neutral | Category, metadata | Secondary surface + charcoal text |
| Brand | Selected filter or key category | Pale yellow or yellow fill + charcoal text |
| Supporting | Supporting category | Pale teal surface + dark text |
| Success / Warning / Error | System state | Semantic soft background + semantic foreground |
| Health risk | Dietary risk level | Dedicated risk token + explicit text and explanation |

- Radius: pill.
- Height: 24–32px depending on density.
- Horizontal padding: 8–12px.
- Text: normally 12–14px; essential meaning must not depend on a tiny label.
- Do not use a rainbow of category colors for nutrients.

## 20.6 Card

| Variant | Surface | Border / elevation | Use |
|---|---|---|---|
| Standard | White | 1px neutral border, no shadow | Default content grouping |
| Interactive | White | Border + subtle pressed response | Clickable card |
| Feature | Brand/soft accent surface | Optional hard-offset shadow | One key highlight per screen at most |
| Data | White | Border, aligned data slots | Nutrition values and trends |
| Editorial | White or approved decorative wash | Minimal elevation | Community / recipe content |

- Standard radius: 20px; feature radius: 24px.
- Standard padding: 16–20px; feature padding: 20–24px.
- Do not wrap every text group in a card.
- Cards should not nest more than one level without a clear information hierarchy.
- Interactive cards must expose a clear action and focus state.

## 20.7 Tabs and Segmented Control

- Use a compact horizontal control for sibling views or filters.
- Minimum interactive height: 40px; target area at least 44px.
- Selected state uses a clear filled or underlined treatment; do not rely on text color alone.
- Tabs change content panels; segmented controls change a local mode/value.
- On narrow screens, allow horizontal scrolling rather than compressing labels until they become unreadable.
- Preserve selection when switching away and back only when product behavior requires it.

## 20.8 Progress

- Use for a measurable quantity against a defined target or a finite process.
- Track: neutral secondary surface; fill: brand or semantic token appropriate to the meaning.
- Height: 8px standard; 4px compact.
- Always pair with a numeric value and label when the value matters.
- Do not imply clinical danger from a progress bar alone.
- Do not use decorative colors as nutrient category encodings.
- For values above target, show the actual value and explain the comparison; do not truncate the bar without a textual equivalent.

## 20.9 Dialog, Bottom Sheet, Toast and Inline Message

**Dialog**
- Use for consequential confirmation, destructive action, or a decision that cannot be handled inline.
- Title, concise explanation, clear primary action, secondary cancel/close.
- Avoid dialogs for routine, low-risk steps.

**Bottom Sheet**
- Use for contextual selection, editing, filters, and short supporting details.
- Top radius: 24px; white surface; drag handle only when drag-to-dismiss is supported.
- Respect safe areas and keyboard insets.
- Provide a visible close/cancel affordance when the sheet is not trivially dismissible.
- Do not hide primary confirmation actions behind the keyboard.

**Toast**
- Use for brief, non-blocking outcomes such as “Saved”.
- Do not use a toast as the only explanation for a failure that requires recovery.
- Keep visible long enough to read; do not stack multiple toasts.

**Inline Message**
- Use beside the affected content for validation, device, or recognition feedback.
- Include what happened and the next useful action.

---

# 21. Gall Companion Business Components

These components encode product-specific information and should be treated as first-class reusable design assets.

## 21.1 Floating Organic Dock

The existing Section 9 specification remains authoritative.

Additional implementation rules:
- Five equal navigation destinations in the fixed order: Home, Diary, Scan, Community, Profile.
- Icon size: 22–24px; label: 10–12px where space permits, with adequate contrast.
- Each destination has a minimum 44 × 44px hit area.
- The dock must remain visually separate from the page canvas and must not become a full-width bottom bar.
- If labels cannot fit at the target viewport, solve the layout before removing labels or reducing touch targets.
- Reserve bottom content padding equal to dock height + bottom inset + at least 16px breathing room.

## 21.2 Nutrition Summary Card

**Purpose:** Present the user's confirmed daily nutrition status at a glance.

**Anatomy:**
1. Context label (e.g. Today).
2. One primary summary value or concise status.
3. Selected priority nutrients with value and unit.
4. Target comparison or progress where a target exists.
5. Link/action to detailed nutrition.

**Rules:**
- Distinguish consumed values from planned or prepared values.
- Use only the user's active nutrition priorities.
- For the gallstone-oriented default, prioritize fat, saturated fat, and cholesterol as defined by the product logic.
- Do not invent a universal “healthy score”.
- Use tabular numerals and consistent unit formatting.
- Do not show risk as a large alarm banner without context.

## 21.3 Nutrient Progress

**Anatomy:** nutrient name, consumed value, unit, target/context label, progress track, optional explanatory text.

- Use a consistent layout across nutrients.
- Nutrient color must not be hard-coded as a unique color family.
- Show the numeric value even when a progress visualization is present.
- Clarify whether the target is a personal goal, recommended reference, or product-defined threshold.
- If no validated target exists, show the measured value without a misleading progress bar.

## 21.4 Food Item Card

**Anatomy:** food thumbnail (optional), food name, quantity + unit, source/status label, optional nutrition summary, edit action.

**Source/status labels must distinguish:**
- AI candidate.
- User confirmed.
- Manually entered.
- Measured by scale.
- Planned ingredient.

Do not present a planned ingredient as an actual consumed record. Provide edit affordances without making the entire card ambiguously clickable.

## 21.5 Food Recognition Result

**Anatomy:**
1. Food image.
2. Candidate food identity.
3. Recognition confidence or uncertainty language only if the model supplies a meaningful, calibrated confidence.
4. Measured weight and unit.
5. Estimated nutrition summary.
6. Edit/replace food action.
7. Confirm action.

**States:** Recognizing, Candidate ready, Needs correction, Confirmed, Failed.

- Candidate results must be explicitly provisional.
- Do not display fabricated confidence percentages.
- The user must be able to correct the food identity and quantity.
- Confirmation is the boundary between AI estimate and confirmed record.
- If recognition fails, provide retry and manual entry without blocking the user.

## 21.6 Risk Indicator

**Anatomy:** risk label, level (only if supported by validated product logic), reason, affected nutrient/food, suggested next step, optional learn-more link.

- Never use system error red as an automatic health-risk color.
- Never label a food “safe” or “dangerous” as a medical certainty.
- Do not invent thresholds, diagnoses, or medical claims.
- Explain the basis in plain language and identify the relevant intake/portion.
- If the risk engine has insufficient information, show “Not enough information” rather than a false low-risk state.
- Always provide a text label; color and icon are supplemental.

## 21.7 Weighing Status

**Anatomy:** device icon, connection state, latest weight (if available), short instruction, recovery action.

**States:**
- Connecting — progress + “Connecting to scale”.
- Connected — status text + ready indication.
- Disconnected — neutral status + reconnect action.
- Connection failed — concise reason if known + retry.
- Weighing — live/stable measurement state; do not imply stability before the device reports it.
- Weight captured — value + unit + next action.
- Simulation Mode — persistent, explicit simulation label.

Never show a simulated measurement as a real device reading.

## 21.8 Meal Record Card

**Anatomy:** meal occasion/time, food list, confirmed consumed portion, nutrition summary, record status, edit/detail action.

- A meal record may include multiple food items.
- Portion confirmation occurs after the meal; do not force an eating-time interruption.
- Supported portion options may include 1/4, 1/2, 3/4, all, and custom when implemented.
- Diary totals and risk calculations use confirmed consumption, not merely measured ingredients or prepared quantity.
- If portion is pending, show “Awaiting portion confirmation” and exclude it from confirmed intake totals until the product rule says otherwise.

## 21.9 Community Content Card

**Anatomy:** author/avatar, time, content text, optional image, interaction counts/actions, optional topic tag.

- Prioritize readable content and author context.
- Use the same card and typography foundations as the rest of the App.
- Decorative shapes may appear in featured/editorial variants, not behind user-generated text.
- Do not make engagement metrics visually stronger than the content itself.
- Ensure like, comment, bookmark, and share controls have explicit labels or accessible names.

---

# 22. Page Layout Patterns — Five Primary App Destinations

These are reusable layout patterns, not pixel-perfect screen mockups. Use the established 20px horizontal page inset, 16px top inset, 4px spacing scale, and 28–32px section rhythm as the baseline. Adapt to actual device width and safe areas.

## 22.1 Shared App shell

Every primary page uses:
- Safe-area-aware top region.
- Consistent page title/header pattern.
- Scrollable content region.
- Floating Organic Dock.
- Bottom scroll padding so the final item and any sticky action remain accessible.

Do not create a separate visual shell for each destination. Page identity comes from content hierarchy, not unrelated styling.

## 22.2 Home — Today overview

**Primary user question:** “How am I doing today, and what should I do next?”

Recommended order:
1. Greeting/date and concise page title.
2. Today's nutrition summary.
3. Priority nutrient progress (only active priorities).
4. Recent meal/food records.
5. One helpful next action or contextual suggestion.
6. Optional professional/community content entry point.

Rules:
- The most important daily status appears near the top.
- Use a feature card sparingly; avoid stacking multiple brightly colored cards.
- Do not place large decorative shapes behind nutrition values.
- Avoid turning the Home page into a dashboard with too many metrics.
- If no records exist, show a friendly empty state and a clear first action.

## 22.3 Diary — Food and nutrition history

**Primary user question:** “What have I recorded, and what is included in my confirmed intake?”

Recommended order:
1. Page title and date selector.
2. Daily confirmed nutrition summary.
3. Meal timeline grouped by meal occasion/time.
4. Food/meal record cards with quantity and confirmation status.
5. Expandable nutrition details or date-level trends.

Rules:
- Make date navigation easy to understand.
- Separate pending portion confirmation from confirmed intake.
- Planned and measured ingredients must not be silently included in consumed totals.
- Use restrained surfaces and minimal decoration; chronology and comparison are the visual priority.
- Empty state should explain how to add a record without forcing a multi-step cooking workflow.

## 22.4 Scan — AI recognition and weighing

**Primary user question:** “What food is this, how much is it, and can I confirm the record?”

Recommended order:
1. Device connection / simulation status.
2. Camera or food-placement instruction.
3. Food image / scan frame.
4. Live or captured weight with unit.
5. AI recognition candidate and nutrition estimate.
6. Edit/replace and confirm actions.
7. Recovery path: retry or manual entry.

Rules:
- Keep the screen visually quiet. Do not use decorative geometry in the recognition/work area.
- Recognition and weighing states must be distinguishable.
- Show “Simulation Mode” persistently when hardware is not connected.
- Make the confirmation boundary explicit.
- Do not force Free Scan into a CookingSession; preserve the selected product context.

## 22.5 Community — Peer support and content

**Primary user question:** “What useful experiences or guidance can I learn from other people?”

Recommended order:
1. Page title and clear create-post action.
2. Optional topic filters.
3. Feed of Community Content Cards.
4. Loading, empty, and error states.

Rules:
- Content readability is more important than decorative styling.
- Use color and shapes in small editorial accents, not behind post text.
- Keep author, timestamp, content, and actions visually distinct.
- Avoid medical authority implications for peer-generated content; distinguish professional content when verified by the product.

## 22.6 Profile — Personal settings and device management

**Primary user question:** “How is my account and dietary setup configured?”

Recommended order:
1. Profile identity.
2. Active dietary focus / nutrition priorities.
3. Health profile and preferences.
4. Device management and connection status.
5. Notification, privacy, help, and account settings.

Rules:
- Use a clear list-row pattern with consistent icons and separators.
- Keep high-impact account actions separated from routine preferences.
- Device status must use the same Weighing Status language as Scan.
- Do not bury active nutrition priorities inside unrelated settings.

---

# 23. Interaction States and Motion

## 23.1 State matrix

| Component | Required states |
|---|---|
| Button | Default, Pressed, Focus-visible, Disabled, Loading, Success |
| Input | Default, Focus, Filled, Error, Disabled, Read-only |
| Checkbox / Radio | Unselected, Selected, Focus-visible, Disabled, Error |
| Card | Default, Pressed, Focus-visible, Selected (only when selectable), Disabled |
| Badge | Neutral, Brand, Success, Warning, Error, Health-risk (separate semantic variant) |
| Tabs | Default, Selected, Focus-visible, Disabled |
| Dialog / Bottom Sheet | Closed, Opening, Open, Closing; dragging only if drag interaction exists |
| AI Recognition | Idle, Recognizing, Candidate ready, Needs correction, Confirmed, Failed |
| Smart Scale | Disconnected, Connecting, Connected, Weighing, Weight captured, Connection failed, Simulation Mode |
| Meal Record | Draft/Pending, Awaiting portion, Confirmed, Edited, Syncing, Sync failed |

## 23.2 Motion principles

Motion should clarify state changes, hierarchy, and cause/effect. It must not make dietary tasks slower or distract from health information.

- Prefer short, purposeful transitions.
- Avoid perpetual motion, parallax, bouncing, and decorative loops in core task flows.
- Respect `prefers-reduced-motion`; provide an immediate/static equivalent.
- Never animate nutrition values in a way that delays access to the final number.
- Do not use motion as the only indicator of loading, selection, success, or error.

## 23.3 Motion tokens

| Token | Duration | Easing | Use |
|---|---:|---|---|
| `motion.fast` | 120ms | ease-out | Pressed feedback, icon toggle |
| `motion.base` | 180ms | ease-in-out | Surface, border, selected-state changes |
| `motion.slow` | 240ms | ease-in-out | Small panel or content transition |
| `motion.sheet` | 280ms | cubic-bezier(0.2, 0.8, 0.2, 1) | Bottom sheet entrance/exit |
| `motion.emphasis` | 320ms | ease-out | One-time success emphasis, if useful |

These are starting tokens. Validate on target devices and avoid long animation chains.

## 23.4 Interaction behavior

- **Pressed:** immediate surface/scale feedback; do not cause layout shift.
- **Focus-visible:** persistent visible outline until focus moves.
- **Disabled:** communicate unavailable state and preserve readable contrast; do not make it indistinguishable from body text.
- **Loading:** show progress and prevent duplicate actions; preserve user-entered data.
- **Success:** confirm completion without blocking the next step.
- **Error:** state what failed and provide a recovery action when possible.
- **Bottom Sheet:** support close affordance, safe-area inset, keyboard inset, and predictable dismissal.
- **AI Recognition:** progress → candidate → user review → confirmation; never skip the review boundary.
- **Smart Scale:** connection, weighing, and stable/captured measurement are distinct states; do not infer a state from elapsed time alone.

---

# 24. Component Showcase and Validation Requirements

The component showcase is the visual QA surface for this design system. It should be a standalone page in the development environment, not a new App destination.

## 24.1 Showcase sections

1. Foundations: color swatches, typography, spacing, radius, shadows, icon samples.
2. Basic controls: Button, Input, Checkbox, Badge/Tag, Tabs, Progress.
3. Containers and overlays: Card, Dialog, Bottom Sheet, Toast, Inline Message.
4. Navigation: Floating Organic Dock and page header.
5. Business components: Nutrition Summary, Nutrient Progress, Food Item, Recognition Result, Risk Indicator, Weighing Status, Meal Record, Community Content.
6. States: each interactive component shown in default, pressed/selected, disabled, loading, success, and error states where applicable.
7. Responsive preview: narrow phone, standard phone, and wider phone widths.

## 24.2 Showcase behavior

- Controls should be interactive where interaction is meaningful.
- Provide a way to switch component variants and states for inspection.
- Use representative but clearly fictional sample data.
- Mark simulation data and AI candidate data explicitly.
- Do not present sample health values as real medical recommendations.
- Include both English and Chinese text samples to validate font fallback and wrapping.

## 24.3 Acceptance checklist

- [ ] All components use shared tokens rather than one-off styling.
- [ ] Variants are visibly distinct but remain part of one visual family.
- [ ] All required states are represented.
- [ ] Buttons, tabs, inputs, and sheets can be interacted with in the showcase.
- [ ] Mobile touch targets are at least 44 × 44px.
- [ ] No decorative shape overlaps food imagery, data, risk explanations, or controls.
- [ ] The Floating Organic Dock remains a floating capsule.
- [ ] No Marco-specific colors, gradients, fonts, or desktop layout patterns have leaked into the UI.
- [ ] AI candidate and confirmed data are visually distinguishable.
- [ ] Planned, measured, and consumed quantities remain distinct.
- [ ] Text remains readable with increased font size and long Chinese labels.
- [ ] Reduced-motion behavior is supported.

---

# 25. Expanded CSS Tokens — Additions to Section 15

Keep the original Section 15 tokens. Add the following tokens to the same `:root` block. These additions do not replace existing brand, neutral, or system tokens.

```css
:root {
  /* SuperHi-inspired decorative fills — decoration only */
  --color-decor-yellow: #FFDA00;
  --color-decor-red: #FF4141;
  --color-decor-pink: #FFBAC4;
  --color-decor-sky: #91D8EC;
  --color-decor-green: #16AB59;
  --color-decor-sunbeam: #FFE54D;

  /* Focus */
  --color-focus-ring: #287B8A;

  /* Component sizing */
  --button-height-sm: 36px;
  --button-height-md: 44px;
  --button-height-lg: 52px;
  --input-height: 50px;
  --checkbox-size: 22px;
  --progress-height: 8px;
  --icon-size-sm: 16px;
  --icon-size-md: 20px;
  --icon-size-lg: 24px;
  --icon-size-xl: 32px;

  /* Motion */
  --motion-fast: 120ms;
  --motion-base: 180ms;
  --motion-slow: 240ms;
  --motion-sheet: 280ms;
  --motion-emphasis: 320ms;
  --ease-standard: ease-in-out;
  --ease-out: ease-out;
  --ease-sheet: cubic-bezier(0.2, 0.8, 0.2, 1);

  /* Component radii */
  --radius-input: 16px;
  --radius-card: 20px;
  --radius-feature: 24px;
  --radius-sheet: 24px;

  /* Layout */
  --page-padding-x-compact: 16px;
  --page-padding-x-standard: 20px;
  --page-padding-bottom-extra: 16px;
}
```

The focus-ring token above is a proposed implementation token and must be contrast-checked against each actual surface before release. Do not assume that a token is accessible merely because it is named “focus”.

---

# 26. AI Agent Implementation Contract

Before implementing a component or page:

1. Read this `DESIGN.md` from top to bottom once; then consult the relevant component and page sections.
2. Inspect the existing codebase and reuse its framework, routing, state, and styling conventions.
3. Do not install a new UI library or replace the project's component architecture without an explicit request.
4. Implement shared tokens first; component styles must reference tokens.
5. Build and validate foundations before business components.
6. Build business components from foundations; do not duplicate button, card, badge, or typography styles inside each business component.
7. Keep component behavior separate from visual styling where the framework supports it.
8. Do not fabricate AI confidence, device readings, nutrition thresholds, risk labels, or professional verification.
9. Do not change product data models or business logic as part of a visual-only task.
10. Do not silently alter the five-tab information architecture or the Floating Organic Dock.
11. For unspecified details, choose the nearest existing token, document the assumption, and avoid creating a new global token unless repeated use justifies it.
12. After implementation, run the project's existing checks and inspect the actual rendered UI at mobile widths.
13. Report: files changed, components added, states covered, checks run, unresolved decisions, and any deviations from this specification.

## Required implementation order

**Pass 1 — Foundations**
- Tokens and CSS variables.
- Typography and icon wrapper.
- Button, Input, Checkbox, Badge/Tag, Card, Tabs, Progress.

**Pass 2 — Composition**
- Dialog, Bottom Sheet, Toast, Inline Message.
- Page header and Floating Organic Dock.

**Pass 3 — Gall Companion business components**
- Nutrition Summary Card.
- Nutrient Progress.
- Food Item Card.
- Food Recognition Result.
- Risk Indicator.
- Weighing Status.
- Meal Record Card.
- Community Content Card.

**Pass 4 — Showcase**
- Render all components and variants.
- Add state preview controls.
- Check responsive widths, Chinese/English typography, long labels, and reduced motion.

**Pass 5 — Page patterns**
- Apply the shared components to Home, Diary, Scan, Community, and Profile.
- Do not redesign all five pages independently; compose them from the same component system.

---

# 27. Version Notes

## v1.1 — 2026-12-25

Added:
- SuperHi decorative language translated into a mobile-safe Gall Companion shape system.
- Explicit separation between brand colors and decorative shape fills.
- Icon inventory across navigation, food, nutrition, device, AI, community, and common actions.
- Foundation component anatomy, variants, dimensions, and states.
- Gall Companion business component specifications.
- Five primary App page layout patterns.
- Interaction state matrix and motion tokens.
- Component Showcase requirements and acceptance checklist.
- Expanded CSS tokens and a staged AI-agent implementation contract.

Reference governance:
- SuperHi remains the sole visual master.
- Marco is used only as a component organization/composition reference.
- Gall Companion's existing brand palette, typography, product logic, and Floating Organic Dock remain authoritative.

**Validation status:** v1.1 is a more actionable implementation specification, but it is not a claim that components have already been coded, visually tested, or accessibility-audited. Those checks happen in the Component Showcase and real-device implementation.
