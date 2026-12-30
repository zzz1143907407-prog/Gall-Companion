# Gall Companion — Gemini Visual Brief

**Version:** 1.0  
**Prepared:** 2026-12-30  
**Purpose:** Single visual-context brief for Gemini when generating high-fidelity Gall Companion mobile pages.  
**Scope:** Mobile product UI for Home, Diary, Scan, and related flows. This brief does not change the existing design system, component APIs, tokens, or Lo-fi interaction logic.

---

## Authority and Reading Key

### Source hierarchy

When instructions conflict, use this order:

1. **Current user instruction / page brief** (within the limits below).
2. **`DESIGN.md` v2.0 (2026-12-28)** — the single authority for visual direction, product constraints, and design principles.
3. **`02-Design-System/tokens/tokens.css`** — the implementation source for exact token values.
4. **`Component-Usage.md` at the repository root** — the current component API and usage guide.
5. **Existing component CSS and the self-contained HTML showcase** — evidence for exact rendered styles and states.
6. **Lo-fi demos in `03-Design-Assets/`** — functional and interaction reference only. Their legacy CSS, green accent color, and older layout styling are **not** visual references.
7. **External references** (`03-Design-Assets/reference/`) — secondary inspiration only; never override the sources above.

If a detail is not defined in these sources, do not invent a token, component, font, color, or business rule. Use the closest approved pattern and state the assumption.

### Constraint tags used in this brief

- **BINDING** — Non-negotiable without an explicit design-system decision. Gemini must preserve it.
- **DEFAULT** — Established project pattern. Follow it unless the page brief gives a clear reason to vary within the existing system.
- **EXPLORATORY** — Allowed variation limited to composition choices that do not alter tokens, fonts, components, brand hierarchy, accessibility, or product logic.

### Non-negotiable anchors

- **BINDING:** Existing colors only. No new hex values, gradients, color scales, or decorative hues.
- **BINDING:** Existing visual-area order: **Yellow > Teal > black/gray**, with white and light neutrals carrying most content area.
- **BINDING:** Typography is **SF Pro Text** for English/Latin and **PingFang SC** for Chinese, using the existing system font stack. Do not introduce a display serif, webfont, or new font family.
- **BINDING:** Use the existing components and variants documented in `Component-Usage.md`. Do not invent an AppBar, chart library, illustration system, or new component family.
- **BINDING:** Preserve the functions and interaction logic defined by the Lo-fi demos. High fidelity changes visual execution, not what the user can do or how states behave.
- **BINDING:** Preserve Gall-specific business truth about confirmed intake, planned ingredients, AI candidates, risk context, and Simulation Mode.

> **Known font conflict:** `DESIGN.md` §4.2 and `Component-Usage.md` §2.2 mention a possible editorial display serif, but no serif family is defined in `tokens.css`, and the approved Home SVG was not present in the repository at the time of this review. This brief follows the explicit requirement to keep **SF Pro Text + PingFang SC**. Do not add a serif without a future approved font token and reference.

---

## 1. Product and Brand Identity

### 1.1 What Gall Companion is

Gall Companion is a mobile-first product for people with gallstones to understand and manage their **actual food intake** with less manual logging effort. The core loop is:

**Capture or weigh food -> review AI recognition -> user confirms what was eaten -> see relevant nutrition information.**

The current MVP is focused on gallstone-related dietary awareness. It is not a hospital dashboard, not a general fitness tracker, not a weight-loss app, and not a diagnosis engine.

### 1.2 Brand attributes translated into behavior

| Attribute | What Gemini must make visible | What to avoid |
|---|---|---|
| **Warm** | Warm yellow brand anchors, natural food imagery, approachable plain language, generous but purposeful space | Cold clinical blue-gray screens, sterile hospital layouts, dark moody panels |
| **Food-first** | Food names, portions, ingredients, meals, and capture actions are immediately recognizable; imagery supports food context | Generic wellness icons replacing food, abstract dashboards that hide the meal |
| **Editorial** | Clear typographic contrast, strong reading order, intentional alignment, one focal block, calm pacing | Decorative clutter, equal-weight card walls, tiny uppercase labels everywhere |
| **Mature-friendly** | Confident spacing, restrained radius, composed color use, direct labels | Childish cartoons, bubbly shapes, emoji, oversized playful icons, gimmicky effects |
| **Evidence-aware** | Explicit labels for measured, planned, AI candidate, edited, and confirmed states; neutral uncertainty | False certainty, hidden provenance, implied clinical judgment |
| **Accessible by default** | Legible type, contrast-safe pairs, 44px targets, visible focus, non-color cues | Color-only status, low-contrast teal text, icon-only controls without names |

### 1.3 Product and business facts that must remain true

These are **BINDING** product truths, not visual preferences:

| Topic | Required truth in every generated page |
|---|---|
| **Current MVP nutrients** | Prioritize **Fat, Saturated Fat, Cholesterol, and Risk context**. Do not present future disease-specific nutrient models as current MVP features. |
| **Confirmed intake** | The primary nutrition figure is **user-confirmed actual intake**. Show confirmation context. Pending, planned, and AI-estimated values must not be added to it. |
| **CookingPlan vs IngredientList** | `CookingPlan` means planned ingredients and quantities before cooking. `IngredientList` means actually weighed or user-edited ingredients. Planned ingredients are **not** consumed intake. |
| **AI recognition** | AI output is a **candidate**, visibly provisional, and must not enter nutrition totals until the user explicitly confirms it. User can correct food name and weight/portion. |
| **Meal portions** | A meal's confirmed portion represents actual intake. Before portion confirmation, do not show confirmed totals for that meal. |
| **Progress bars** | Show a progress bar **only** when a validated target exists. With no validated target, show the measured value without a track or implied goal. |
| **Risk context** | Keep risk content neutral and informational. Do not invent thresholds, grades, risk palettes, or medical claims. Insufficient data uses a neutral "Not enough information" state. |
| **Smart Scale** | While real hardware integration is not verified, app states must explicitly show **Simulation Mode** and label readings as simulated. Never imply real Bluetooth connection or real measurement. |
| **Community** | Community supports patient experience and shared learning; it does not replace professional medical advice. Content is primary; engagement controls are secondary. |
| **Professional users** | Doctors and nutritionists are content/support stakeholders, not the primary consumer audience. Do not design the main app as a clinician console. |

### 1.4 Brand personality calibration

- **Do:** write like a calm, informed food companion. Use short, specific, non-judgmental labels such as "Confirmed intake", "AI candidate — review before confirming", "Planned ingredient — not counted as consumed", "Simulation Mode".
- **Do not:** use alarmist, moralizing, or diagnostic language such as "bad food", "danger", "you failed", "diagnosis", "safe to eat", or "treatment".
- **Do not:** use fake medical authority, invented doctor testimonials, invented studies, or invented numeric health thresholds.

---

## 2. Visual Direction

### 2.1 Direction name and definition

**Warm Editorial Health Tech** — bright, warm, food-first, editorial, mature-friendly, and evidence-aware.

The intended visual result is a thoughtful food and wellbeing product: clear structured information, warm food context, expressive hierarchy, approachable interactions, and enough restraint to feel trustworthy. It should be neither a cold clinical tool nor a playful children's app.

### 2.2 Executable visual signature

| Layer | Required treatment | Avoid |
|---|---|---|
| **Brand anchor** | One Yellow-led focal moment per primary screen: a feature/hero surface, a primary button, a selected control, or a compact brand block. The approved Home pattern may connect a compact nutrition summary to a hero; do not generalize that overlap elsewhere. | Yellow spread over every card; multiple competing Yellow blocks; Teal-led screens |
| **Content surfaces** | White `#FFFFFF` cards and open sections on a light `#F7F9FC` canvas. Light neutral separation first; borders second. | Large charcoal panels, dark mode, gray-on-gray cards, heavy shadows on every card |
| **Supporting accent** | Teal in scan, weighing, device, supporting-information, and secondary emphasis areas. Use accessible strong Teal for small accent text/icons and progress fills. | Using `#6DACAA` for small text or thin icons on white; turning the whole Scan page Teal |
| **Typography** | One clear top-level headline or primary value; section titles and labels step down in an obvious order; dense operational text stays in system UI type. | All text at the same weight/size; oversized marketing headlines; decorative serif; uppercase label noise |
| **Geometry** | Rounded but restrained: cards at 20px, feature/sheet at 24px, inputs at 16px, pills for chips/badges/buttons where defined. | Every element as a bubble; pill-shaped cards; mixed arbitrary radii |
| **Depth** | Flat bordered cards (`--shadow-card: none`). Hard offset shadows only on approved emphasis moments. Soft shadows only for floating overlay/Dock. | Drop shadows on all cards; glow; glassmorphism; gradient meshes |
| **Imagery** | Food photography or food-led content where supplied or approved; functional icons from `GCIcons` only. | Stock doctor imagery, anatomy drawings, emoji icons, invented mascots, fake medical charts |
| **Motion** | Short, functional transitions that clarify state or hierarchy; reduced-motion equivalent required. | Decorative bouncing, parallax, scroll-jacking, confetti, looping motion except loading indicators |

### 2.3 The screen should read in this order

1. **Where am I / what is this?** — page title, date, or food/device context.
2. **What matters most?** — one focal value, state, or action.
3. **What supports it?** — priority nutrients, provenance, explanation, or next steps.
4. **What can I do next?** — one clear primary action plus quieter secondary actions.
5. **What else is secondary?** — plans, recent records, recommended content, and supporting links below the primary task.

### 2.4 Allowed exploration

Exploration is limited to composition within the existing system:

- Choosing which approved component carries emphasis in a section.
- Using open sections versus a bordered card when grouping is still clear.
- Varying vertical spacing only between existing spacing tokens (4–64px) to create rhythm while preserving the 32px section-gap default.
- Deciding where a supplied food photograph appears in an editorial or content module.
- Ordering secondary modules below the primary task when the Lo-fi flow and page brief allow it.

Exploration never includes new tokens, colors, fonts, components, icon styles, nav items, or product logic.

---

## 3. UX Design Principles

### 3.1 Information hierarchy

- **BINDING:** Each screen has one primary job and one dominant focal element. The screen's main figure, state, or action must be identifiable within three seconds.
- Put the most decision-relevant content before secondary discovery content. On Home, confirmed intake and the next capture/confirm action outrank recipes and articles. On Diary, the selected day's confirmed summary and pending confirmations outrank meal history. On Scan, capture methods and honest device state outrank help copy.
- Use hierarchy tools in this order: **placement -> size/weight -> spacing -> surface color -> border**. Do not rely on badges or color alone to manufacture hierarchy.
- Keep the primary action visually singular in each local decision area. Secondary actions use secondary/tertiary styling.
- Never bury confirmation state, provenance, or Simulation Mode status below decoration or engagement controls.

### 3.2 Layout and flow

- **DEFAULT:** Mobile-first single-column flow. Multi-column layout is allowed only for short, parallel facts such as 2–3 nutrient metrics or paired actions, and must remain readable at 320px.
- Reading order, visual order, and keyboard/screen-reader order must match.
- Back behavior, tab state, scroll position, and form state should behave predictably and preserve user context, consistent with the Lo-fi reference.
- Use the existing Floating Organic Dock for primary navigation. Do not create a second navigation system or move primary destinations into a new menu.

### 3.3 Spacing and whitespace

- Use the 4px-based spacing tokens only. Do not create one-off gaps.
- Whitespace separates **meaningful groups**, not arbitrary slices of the screen. Section spacing (32px default) must be visibly larger than spacing inside a group (8–16px).
- Prefer removing a border, badge, or wrapper before reducing space that protects readability or touch targets.
- Use open space to make the primary block feel confident. Do not fill every gap with cards, tags, or explanatory text.
- Never compress spacing to fit more modules above the fold. Let secondary content scroll.

### 3.4 Content density

- Calm, scannable density: one primary block, a small number of supporting blocks, and clear section headings. Avoid dashboard density.
- Each card should carry one idea or one decision. If a card contains more than one primary action, split the hierarchy or use explicit secondary actions.
- In the first viewport at 390 × 844, show the core job and the primary action; do not force all secondary modules above the fold.
- Preserve clarity at 320px: no clipped labels, hidden provenance, truncated status text, or inaccessible controls.
- Use progressive disclosure for extra explanation (details disclosure, sheet, or secondary screen) instead of dense paragraphs on the main surface.

### 3.5 Component composition

- Compose from the documented Basic, Composition, and Business components. Do not restyle a component into a new visual species.
- Use cards only when content forms a meaningful group, needs separation, or represents one action. Prefer open sections and spacing for simple content.
- Avoid nested cards and decorative wrappers. Inside a card, use dividers, spacing, or flat rows instead of another bordered card unless the nested object is a real repeated item with its own semantics.
- Use Badge/Tag/Chip for real status, provenance, taxonomy, or selection only. Do not decorate headings with badge clusters.
- Inputs: visible label, associated helper/error text, numeric inputs with units. Placeholders never replace labels.
- Dialogs for short confirmations or focused tasks; Bottom Sheets for contextual mobile selection. Do not invent drag-to-dismiss, a drag handle, or stacked sheets.

### 3.6 Interaction clarity

- Every tappable element needs an immediate pressed state and a 44 × 44px effective target. Pressed states must not shift layout bounds.
- State must be clear before, during, and after an action:
  - **Loading:** spinner or indeterminate progress with `aria-busy`; never a fabricated percentage.
  - **Error:** inline, specific, recoverable; keep user data; provide retry or manual path.
  - **Success:** explicit confirmation label or toast; do not rely on color.
  - **Disabled:** visually inactive and non-interactive; not merely low contrast.
- Do not rely on hover for essential actions. Touch users must see all needed affordances.
- Preserve focus when dialogs close, items are removed, or validation fails. Restore focus to the trigger where applicable.
- Keep interaction feedback fast and functional. Use the existing motion tokens; respect `prefers-reduced-motion`.

### 3.7 Accessibility

- **BINDING:** Minimum effective target 44 × 44px for every interactive element, including small visual controls with expanded hit areas.
- Visible `:focus-visible` outline: 2px `--color-focus-ring` (#287B8A) with 2px offset.
- Text and status contrast must meet the documented ratios. Never use `#6DACAA` small teal text or thin icons on white. Never use tertiary text `#858995` for ordinary body copy.
- Pair every color-coded state with text, icon, or shape. Status badges include label + icon; selected states include more than fill color.
- Use semantic HTML and accessible names. Icon-only controls need `aria-label`; decorative icons are `aria-hidden`; live updates use appropriate live-region semantics.
- Do not remove labels, focus indicators, target size, or contrast to make a cleaner-looking screen.

### 3.8 Visual consistency

- Every screen should feel like the same product as the Home benchmark. Reuse the same typography, surface treatment, component shapes, icon stroke, and spacing rhythm.
- Use tokens, not hard-coded per-screen colors or spacing. Components must read from the shared token set.
- If a screen needs an element with no approved component, use the closest existing pattern and mark the gap as a proposal; do not silently add a new visual convention.
- Localization must preserve hierarchy in English and Chinese. Use provided labels/copy; do not invent translation that changes state meaning.

### 3.9 Functional source of truth for key pages

The Lo-fi demos define functions and interactions. The high-fidelity page must preserve them, including their entry points and state transitions.

| Page | Core job | Must preserve from Lo-fi flow | Primary data guardrails |
|---|---|---|---|
| **Home** | Understand today's confirmed intake and take the next quick action | Greeting/date/context; confirmed intake summary; quick scan, recipes, and quick log; pending-confirmation entry; today's cooking plans; today's confirmed meals; lower-priority recipes/content | Pending and planned values separated from confirmed totals; target bars only with validated target; risk neutral; food names/portions visible |
| **Diary** | Browse a day's intake, confirm pending items, edit/add records | 7-day date selector; selected-day confirmed summary; pending-confirmation banner; breakfast/lunch/dinner/snack groups; per-meal add entry for today; record detail entry | History lists confirmed records; pending shown separately; planned ingredients are not consumed records; record details include provenance and confirmation state |
| **Scan** | Choose a capture method and understand device status honestly | Device/status strip; associated-recipe scan list; free scan with smart scale; phone camera capture; manual food search; device helper/binding path | Smart Scale states display **Simulation Mode** until real hardware is verified; never imply a real connection or real reading; capture paths remain distinct |

---

## 4. Visual Design Principles

### 4.1 Composition and balance

- Give each screen or section **one dominant element**; everything else drops a clear step in size, contrast, or surface weight.
- Balance is achieved by alignment and grouping, not by centering everything. Keep a strong left reading edge on text and values inside cards.
- Prefer an open, airy content area with one anchored Yellow moment over many small colored accents competing for attention.
- Use asymmetry intentionally: a large editorial hero/feature block can sit beside or above quieter supporting blocks, but the page must still read as one composition.

### 4.2 Focal points

- A focal point must be earned by **task importance**, not decoration. It can be a confirmed-intake number, a hero/feature surface, a primary CTA, or a key scan state.
- Only one focal point per screen region. If two blocks look equally loud, reduce one by removing its fill, shadow, badge, or large type.
- The Dock's central Scan emphasis is navigation infrastructure, not the page's focal point. It must not overpower the main content.

### 4.3 Visual rhythm and whitespace

- Repeat a small set of spacing relationships: card padding (16/20/24px by size), intra-group gaps (8–16px), section gaps (32px), page gutters (20px; 16px compact).
- Alternate density: after a substantial data card, let a lighter open section or quiet heading create breathing room. Do not stack five similarly weighted cards with no change in pace.
- Empty space is part of the composition. Do not fill it with badges, dividers, decorative icons, or extra containers.
- Keep edges honest: align cards, inputs, and headings to the shared content column; do not use arbitrary offsets.

### 4.4 Color balance

- White/light neutral surfaces carry the majority of every screen. Within brand and ink coverage, maintain **Yellow > Teal > black/gray** as defined in §7.
- Color should concentrate at the identity/focal moment and at the primary action, then recede. Avoid scattering yellow/teal accents across every icon and badge.
- Semantic success/warning/error colors appear only when their meaning is true. They are never decorative accents.

### 4.5 Detail refinement

- Check the small alignments: icon optical center with text, label/value baselines, unit spacing, equal card insets, consistent radius, and border visibility.
- Use tabular numerals for aligned nutrition values, as existing components do. Keep values and units together; never wrap a number away from its unit.
- Do not truncate required labels or provenance. Wrap when the component supports wrapping; if space is insufficient, restructure the row rather than hiding meaning.
- Use icon sizes from the existing set (`16 / 20 / 24 / 32px` as defined by component context); do not mix filled and outline icons at the same hierarchy level or introduce a second icon library.
- Prefer fewer lines, fewer borders, and fewer badges. Every retained element must carry information or a clear action.

### 4.6 Premium visual quality

In this system, "premium" means **resolved, calm, and credible**, not luxurious decoration:

- Crisp typographic hierarchy and generous, consistent spacing.
- A single confident brand moment rather than many loud visual tricks.
- Real food/context content and specific labels, never lorem ipsum or generic placeholder copy.
- Flat surfaces and clean borders; elevation used only where it explains hierarchy or overlay.
- Every state (empty, loading, error, pending, confirmed, simulated) designed with the same care as the happy path.
- No visual noise added to make a screen feel "designed".

### 4.7 Motion

- Use only the existing durations: 120ms fast, 180ms base, 240ms slow, 280ms sheet, 320ms emphasis; use existing easing tokens.
- Motion must clarify state change, feedback, or spatial relationship. No decorative entrance animations, floating blobs, parallax, or continuous motion beyond loading indicators.
- Under `prefers-reduced-motion: reduce`, transitions/animations are removed or shortened immediately. Components already define this behavior; do not override it.

---

## 5. Layout and Composition Rules

### 5.1 Mobile frame and review widths

- **Reference viewport:** 390 × 844.
- **BINDING:** Review at **320px, 390px, and 430px** widths. Content must remain readable at 320px with no clipped labels, hidden provenance, or inaccessible controls.
- Do not generate a desktop dashboard for an MVP mobile page. Wider layouts may expand spacing and content width but keep the mobile-first hierarchy.
- When generating a product screen image, show the screen itself. Do not add an external phone bezel, marketing background, or showcase chrome unless the task explicitly asks for a presentation frame.

### 5.2 Page frame and safe zones

- Horizontal page padding: **20px** standard, **16px** compact.
- Top padding token: **16px**; then page title/context region. Keep the top safe area clear when shown in a device context.
- **Bottom Dock clearance:** reserve the 72px Dock height, its 12px bottom offset, safe-area inset, and at least 16px of breathing space. Scroll content must never disappear behind the Dock.
- Do not create arbitrary z-index values. Use `--z-dock: 20`, `--z-toast: 60`, and native `<dialog>` top layer.

### 5.3 Vertical rhythm

| Relationship | Token / value |
|---|---|
| Page horizontal padding | `--page-padding-x: 20px` (compact 16px) |
| Page top padding | `--page-padding-top: 16px` |
| Standard section gap | `--section-gap: 32px` |
| Related blocks / card interior gap | `16–24px` from `--space-4` / `--space-5` / `--space-6` |
| Tight metadata gap | `4–8px` from `--space-1` / `--space-2` |
| Dock height | `--bottom-dock-height: 72px` |
| Minimum touch target | `--touch-target-min: 44px` |
| Extra bottom padding | `--page-padding-bottom-extra: 16px` |

- Use 32px between major sections by default. Use 24px only when two sections are tightly related and still visibly distinct. Do not invent spacing tokens.
- Keep heading-to-content spacing consistent across similar sections; do not vary gaps randomly for visual effect.

### 5.4 Layout patterns

**Single-column flow (DEFAULT).** All primary content runs top-to-bottom in one column. Short metric groups may use 2–3 columns with equal alignment and sufficient width at 320px.

**Open section vs card:**

- Use an **open section** (heading + content on canvas) when spacing and typography alone create clear grouping.
- Use a **card** when content is a meaningful unit, a data summary, an editorial story, or a single interactive target.
- Reserve the **feature/hero card** (`gc-card--feature`: Yellow surface, 24px radius, optional approved emphasis border/shadow) for the one main brand/product moment. Do not stack multiple feature cards on one screen.

**No arbitrary overlap.** The only approved exception is the Home pattern where a compact nutrition summary may visually connect to or overlap a hero area, and only when following an approved Home reference. Do not generalize overlapping cards, floating badges, or negative-margin collages to other pages.

**Cards and lists:**

- Card padding: `16px` small, `20px` default, `24px` large.
- Use dividers or spacing for rows inside a card; avoid nested bordered cards.
- List row content: primary label first, supporting metadata second, action affordance last. Keep provenance visible even at 320px.
- Avoid grids of identical small cards; if several items are peers, a vertical list or a deliberate 2-column pattern for short metrics is clearer.

**Navigation and overlays:**

- Dock: fixed bottom pill, 72px high, five destinations, equal visual weight with central Scan emphasis. Keep labels visible.
- Bottom Sheet: anchored bottom, 24px top radius, internal scroll, no drag handle. Dialog: centered, constrained width, scrollable body, clear close action.
- Toasts sit above content as transient feedback; they never replace an inline error or confirmation that must persist.

### 5.5 Shape, border, and elevation reference

| Purpose | Token | Value / use |
|---|---|---|
| Input radius | `--radius-input` | 16px |
| Card radius | `--radius-card` | 20px |
| Feature / sheet radius | `--radius-feature` / `--radius-sheet` | 24px |
| Compact chip/badge radius | pill / component-defined | Use existing component; do not pill every card |
| Default card border | `--color-border-default` | `#E3E8EF`; not for interactive boundaries by itself |
| Stronger border | `--color-border-strong` | `#C8CED8` |
| Input border | `--color-text-tertiary` | `#858995` minimum for non-text contrast |
| Card elevation | `--shadow-card: none` | Flat standard cards |
| Feature emphasis | `--shadow-feature` | `0 2px 0 #272831` only on approved emphasis surfaces |
| Primary button emphasis | `--shadow-button` | `0 4px 0 #272831` only on high-emphasis primary buttons |
| Overlay | `--shadow-overlay` | `0 8px 24px rgba(39,40,49,.12)` for dialogs/sheets |
| Dock | `--shadow-dock` | `0 6px 24px rgba(39,40,49,.12)` |

Do not add shadows to cards by default. Do not use hard offset shadows as a repeatable decorative motif.

### 5.6 Responsive behavior

- At 430px: keep the same hierarchy; allow comfortable spacing and line lengths. Do not split a mobile flow into a desktop two-pane layout.
- At 320px: preserve labels; let rows wrap gracefully using component-supported wrapping; never truncate provenance, risk badges, units, or confirmation state.
- Horizontal scrolling is not a default layout tool. Tabs may scroll horizontally by component design; date strips may use the existing control behavior without hiding essential state.
- Verify Dock labels, buttons, and card meta rows at 320px with real copy.

---

## 6. Typography Rules

### 6.1 Font families

**BINDING:** Use the existing stacks only.

```css
--font-display: "SF Pro Text", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif;
--font-body:    "SF Pro Text", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif;
--font-mono:    "JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace;
```

- English/Latin: **SF Pro Text**; Chinese: **PingFang SC**. Do not load SF Pro Text or PingFang SC from a webfont service.
- `--font-mono` is only for code, token names, and technical identifiers — never for ordinary nutrition numbers, weights, units, or buttons.
- **No display serif in this generation context.** Do not substitute Georgia, Times, Playfair, or any decorative font.

### 6.2 Type scale and weights

| Style | Size / line height | Typical use |
|---|---|---|
| Display | 32 / 40 | One screen hero/primary figure; nutrition summary primary number; no larger marketing headline |
| Heading Large | 28 / 36 | Rare top-level editorial/page heading |
| Heading Medium | 24 / 32 | Page title or major section heading |
| Heading Small | 20 / 28 | Card title, section title, component headings |
| Body Large | 18 / 27 | Short lead paragraph or large-button label |
| Body Medium | 16 / 24 | Default body copy, inputs, standard buttons |
| Body Small | 14 / 21 | Card metadata, helper text, labels, compact buttons |
| Caption | 12 / 18 | Helper captions, status context, small metadata (existing component micro-labels follow their component CSS) |

Allowed weights: **400, 500, 600, 700** only. Do not add 800 or heavier.

### 6.3 Typographic roles

- **One dominant headline or number per screen.** It may use Display 32/40. Do not make a second element equally large.
- **Section and card headings:** use Heading Small 20/28 with weight 600 as the established card/section title style. Page-level headings may use Heading Medium 24/32.
- **Body copy:** 16/24 default; 14/21 for compact supporting copy. Keep paragraphs short.
- **Labels:** 14/21 weight 600 for field labels; sentence case for interface labels. Uppercase eyebrows only where an existing component defines them; do not add uppercase labels as a style motif.
- **Captions:** 12/18 for non-critical context and helper text. Do not use tertiary gray for essential body/status text.
- **Buttons:** follow component sizes — 14/21 (`sm`), 16/24 (`md`), 18/27 (`lg`); weight 500 established by the Button component.
- **Dock labels:** use the existing component; do not redesign their size or weight.

### 6.4 Numbers, units, and data

- Use system typography and tabular numerals for aligned nutrient values, matching the implemented components.
- Always keep the metric, value, unit, and context together: e.g., **"Fat 12 g"**, **"Cholesterol 140 mg"**, **"320 g"**, **"Confirmed intake"**.
- Do not split a value from its unit across lines or separate them visually in a way that creates ambiguity.
- Do not invent precision. Preserve the number of decimals supplied by the product. Do not show guessed percentages or synthetic scores.
- If no validated target exists, the text should say so plainly (component copy handles this); never display a slash-target or implied goal.

### 6.5 Language and wrapping

- Plain, calm, respectful, non-judgmental language. Short labels and specific actions.
- Sentence case for most interface labels. Chinese and English must preserve equivalent hierarchy and comfortable line wrapping.
- Avoid long lines on mobile: use page gutters and grouped short paragraphs, not edge-to-edge dense text.
- Keep status phrases intact where possible ("Simulation Mode", "AI candidate", "Not enough information", "Confirmed intake"). Do not abbreviate them into ambiguous words.
- Use the provided localization/copy overrides. Do not mix English and Chinese arbitrarily within one locale.

---

## 7. Color Usage Rules

### 7.1 Existing token palette — use only these values

| Role | Token | Value | Required use / guard |
|---|---|---|---|
| Brand primary | `--color-brand-primary` | `#FED415` | Lead brand color; Yellow hero/feature surfaces, primary actions, selected states, key emphasis |
| Brand secondary | `--color-brand-secondary` | `#6DACAA` | Supporting/decorative accent; scan/device/secondary areas; **not** small text or thin icons on white (2.58:1) |
| Brand Teal soft | `--color-brand-secondary-soft` | `#E2F0EF` | Existing soft supporting surface for badges/supporting areas |
| Brand Teal strong | `--color-brand-secondary-strong` | `#287B8A` | Accessible supporting accent, progress fills, accent text/icons where contrast is needed (≈4.89:1 on white) |
| Primary text | `--color-text-primary` | `#272831` | Main text, key labels, icons, limited structural contrast; do not create large dark panels |
| Secondary text | `--color-text-secondary` | `#626570` | Supporting copy, metadata (≈5.81:1 on white) |
| Tertiary text | `--color-text-tertiary` | `#858995` | Captions/large incidental text/input border minimum; **never** ordinary body copy (≈3.49:1) |
| Disabled text | `--color-text-disabled` | `#A8ABB2` | Disabled state only |
| Canvas | `--color-canvas` | `#F7F9FC` | Light page background |
| Primary surface | `--color-surface-primary` | `#FFFFFF` | Main content/card surface |
| Secondary surface | `--color-surface-secondary` | `#F0F4F8` | Subtle grouped areas, quiet fills, disabled/secondary context |
| Default border | `--color-border-default` | `#E3E8EF` | Non-interactive card/divider border; not sole interactive boundary |
| Strong border | `--color-border-strong` | `#C8CED8` | Stronger separation where needed |
| Success | `--color-success` / `-bg` / `-text` | `#5FC756` / `#EAF7E8` / `#287B28` | Confirmed/success states only; use paired text/background |
| Warning | `--color-warning` / `-bg` / `-text` | `#FDA014` / `#FFF3DC` / `#995600` | Warning/pending semantic states only; use paired text/background |
| Error | `--color-error` / `-bg` / `-text` | `#E14535` / `#FCE9E6` / `#B52D22` | Error/destructive states only; use paired text/background; error text `#B52D22` for accessible text on error bg |
| Focus ring | `--color-focus-ring` | `#287B8A` | Keyboard focus outline; 2px width, 2px offset |
| Scrim | `--color-scrim` | `rgba(39,40,49,0.52)` | Dialog/sheet backdrop only |
| Decorative fills | `--color-decor-*` | Defined in `tokens.css` | Existing restricted decoration only (e.g., community placeholder shapes); never for status, risk, data, or new illustration systems |

### 7.2 Visual-area hierarchy — BINDING

The brand's intended visual-area relationship is:

**Yellow > Teal > black/gray.**

- White and light neutral surfaces carry the majority of screen area. The hierarchy applies to brand/ink coverage, not a requirement to fill screens with Yellow.
- **Yellow** must be the largest brand color presence on a primary screen. Give it one clear anchor: a feature/hero surface, a primary button, or selected chips/dock highlight — not every card.
- **Teal** is the supporting color and must cover less area than Yellow. Use it for scan/device context, supporting badges, secondary accents, and progress fills (strong Teal where contrast matters).
- **Black/gray** must occupy the least visual area as a filled color. Use `#272831` and grays mainly for typography, icons, dividers, thin borders, and small structural contrast. Do not use large charcoal/gray panels as a default surface.
- If a screen has more filled Teal than Yellow, strengthen or add one Yellow focal anchor and remove nonessential Teal fills. If dark filled areas outmeasure Teal, convert them to white/light neutral surfaces.

### 7.3 Contrast and semantic rules

- Follow the documented contrast rules:
  - `#272831` on white: strong; `#626570` on white: acceptable for secondary text.
  - `#858995` is not for ordinary body copy.
  - `#6DACAA` on white is 2.58:1 — do not use it for small text or thin icons. Use `#287B8A` for accessible accent text/icons, or pair `#272831` text on Teal-soft surfaces.
  - Status text pairs: success `#287B28` on `#EAF7E8`; warning `#995600` on `#FFF3DC`; error `#B52D22` on `#FCE9E6`.
  - Focus ring `#287B8A` on white is ≈4.89:1.
- Semantic colors are **only** for their meaning. Never use success green for decoration, warning orange for generic emphasis, or error red for brand energy.
- Never use color alone to communicate selection, provenance, risk, or state. Pair with text, icon, or shape. `health-risk` is deliberately neutral charcoal outline.
- Risk content uses neutral surfaces and neutral badges unless a validated product-approved risk system supplies otherwise.

### 7.4 Surface application

- Page background: `--color-canvas`; main cards/sheets: `--color-surface-primary`; grouped/secondary areas: `--color-surface-secondary`.
- Standard cards: white + 1px default border, no shadow. Feature cards: Yellow surface, 24px radius, existing border/optional approved emphasis shadow.
- Primary button: Yellow fill with primary text. Do not add a second filled accent color.
- Teal supports, never replaces Yellow as the screen's lead brand anchor. Scan is a Teal-associated area, but the screen still needs one Yellow brand/primary-action anchor.
- Forbidden color effects: new gradients, glows, colored drop shadows, translucent glass panels, neon, duotone overlays, arbitrary dark-mode palettes.

---

## 8. Component Usage Rules

### 8.1 General rules

- Use only the documented component families below. Names and APIs refer to `Component-Usage.md`. Do not rename or restyle components into new species.
- `Button` is the pilot component. Do not alter its sizing, states, or loading behavior.
- All interactive components must keep existing keyboard behavior, focus behavior, ARIA semantics, and 44px minimum effective targets.
- Components own their states. If a page needs a state not documented for that component, use the closest documented state and mark it as an open question rather than inventing a new variant.
- Icons come only from `GCIcons` (47 hand-authored inline SVGs, 24px grid, `currentColor`, consistent stroke). No second icon library, emoji, or custom decorative icon set.

### 8.2 Basic components

| Component | Use it for | Required usage rules |
|---|---|---|
| **Button** | Actions, confirmations, navigation controls that are not the Dock | Variants: `primary`, `secondary`, `tertiary`, `destructive`; sizes `sm` 36px (44px hit area), `md` 44px, `lg` 52px. One primary action per local decision area. Primary Yellow with text-primary; secondary white/bordered; tertiary quiet; destructive only for destructive actions. Optional `emphasis` hard shadow only for a high-emphasis primary moment, not every button. Loading blocks duplicate activation and keeps focus. |
| **Input / Field** | Single-line text, multiline, search, numeric input | Visible label always; helper/error programmatically associated. Numeric inputs communicate units. Focus shows Teal ring; error state uses error text and `role="alert"`. Placeholder is never a label. |
| **Checkbox / Radio Group / Switch** | Binary and mutually exclusive choices | Use native controls underneath; whole label row is tappable; 44px target. Radio group uses fieldset/legend. Switch is not a substitute for a checkbox when the semantics are not on/off settings. |
| **Badge** | Short status, provenance, risk context | Non-interactive. Variants: `neutral`, `brand`, `supporting`, `success`, `warning`, `error`, `health-risk`. Use only meaningful state/provenance; no decorative clusters or repeating a heading. `health-risk` is neutral charcoal outline; do not invent risk colors. |
| **Tag** | Short taxonomy/keyword label | Non-interactive. Use only when a category helps scanning. Do not turn every metadata word into a tag. |
| **Chip / Removable Chip** | Toggle filters, selection, selected-date style controls, removable items | Chip is a real toggle button with `aria-pressed`; selected state uses Yellow fill/dark border and selected icon, not color alone. Removable chip includes a 44px remove button and accessible name; consumer manages focus after removal. |

### 8.3 Composition components

| Component | Use it for | Required usage rules |
|---|---|---|
| **Card** | Meaningful grouping, data summary, editorial unit, or a single interactive surface | Variants `standard`, `data`, `editorial`, `interactive`; optional `feature` treatment; padding `sm` 16 / default 20 / `lg` 24. Flat by default (`--shadow-card: none`). Interactive card uses a native button and must not contain nested buttons. Selected state includes a non-color indicator (existing dot/border). |
| **Tabs** | Switching between a small number of content panels in the same context | Real tablist semantics, roving focus, arrow/Home/End keys. Do not use Tabs for primary app navigation. |
| **Segmented Control** | 2–4 mutually exclusive views/filters or portion choices | Radio-group semantics, roving tabindex; not navigation. Use for compact choices such as `1/4`, `1/2`, `3/4`, `All`. |
| **Progress** | Showing progress only against a real, validated target, or indeterminate loading | **No target -> no track.** With no `max`/validated target, render measured value only. Over-target clamps the fill but keeps the real value and "above target" note. Indeterminate is for loading only; no fabricated percentages. Tones are semantic, not decorative. |
| **Dialog** | Short confirmation or focused task | Native `<dialog>` via `showModal()`. Clear title, description, close action. Max-height body scroll. Restore focus to trigger. Do not nest dialogs. |
| **Bottom Sheet** | Mobile contextual selection/context panel | Anchored bottom, 24px top radius, internal scroll. No drag handle and no swipe-to-dismiss gesture. Dismiss via close button, Escape, backdrop click, or action. |
| **Toast** | Transient confirmation/status with optional undo/retry action | Single item at a time; replaces previous toast. Charcoal surface with white text; tone is carried by message + icon, not color alone. Auto-dismiss default 5s; pause on hover/focus. Use inline messages for persistent errors. |
| **Inline Message** | Persistent contextual info, warning, error, or success | Variants `info`, `success`, `warning`, `error`; error uses `role="alert"`. Optional action/dismiss with accessible label and focus management. |

### 8.4 Business components

| Component | Use it for | Required usage rules |
|---|---|---|
| **Floating Organic Dock** | Primary app navigation | Five destinations: Home, Diary, Scan, Community, Profile. 72px high pill, white surface, soft dock shadow, safe-area offset. Active state uses primary text/weight + Yellow icon bubble + `aria-current="page"`; not color alone. Scan is emphasized in the center without enlarging its target or dominating the page. Labels stay visible at 320px. |
| **Nutrient Progress** | Nutrient value with optional target context | Name + measured value + unit + context first. With validated target: bar + value/target. Without target: measured value only + "No validated target — measured value only." No invented goals or thresholds. Status/context badges only when product supplies them. |
| **Nutrition Summary Card** | Primary confirmed-intake summary + priority nutrients | Primary figure is user-confirmed actual intake, with visible confirmation label. Prioritize Fat, Saturated Fat, Cholesterol; Risk context is presented separately and neutrally. Footer has one quiet secondary action + disclaimer/note. Demo/sample values must be labelled as demo where applicable. Do not let badges/graphics overpower the number. |
| **Food Item Card** | A food item row with name, quantity, provenance, nutrition | Food name and quantity first. Provenance is always label + icon + variant: `AI candidate` (supporting/sparkles), `User confirmed` (success/check-circle), `Manually entered` (neutral/edit), `Measured by scale` (supporting/scale), `Planned ingredient` (neutral/clock). Provenance badge/quantity sits on its own meta row so it never truncates beside Edit. AI nutrition is provisional; planned rows state "not counted as consumed". |
| **Food Recognition Result** | Stateful AI-candidate review and correction flow | States: `idle` (Start scan), `recognizing` (indeterminate progress, no fake percentage), `candidate` (provisional badge, estimated nutrition, Edit/Confirm), `needs-correction` (validated name/weight form), `confirmed` (Confirmed record, Done), `failed` (inline error + Retry/Enter manually). Confirmation is explicit; AI values never enter actual totals beforehand. Inline image placeholders/accessible labels; supplied images need alt. |
| **Risk Indicator** | Neutral risk context supplied by validated product logic | Render only product-supplied labels/levels. With no label or insufficient data: neutral "Not enough information" state, no level badge, no risk color, no numeric threshold. `health-risk` badge neutral; no traffic-light colors. Always include "Informational support only — not a medical diagnosis." |
| **Weighing Status** | Device/weighing state and action | States: `disconnected`, `connecting`, `connected`, `weighing`, `captured`, `failed`, each with label, badge, instruction. When `simulated: true`, always show **Simulation Mode** badge, "Simulated device · demo data" subtitle, and "Simulated value — not a real scale reading." on captured values. Never imply real hardware connection or real measurement. |
| **Meal Record Card** | Multi-food meal record, portion confirmation, sync states | When portion is awaiting: force "Awaiting portion", show Portion segmented control (`1/4`, `1/2`, `3/4`, `All`), Confirm portion action, and note that the record is excluded from confirmed totals until confirmed. Draft/awaiting never show confirmed totals. Syncing shows indeterminate row with `aria-busy`; sync-failed preserves data + Retry. Confirmed portion is actual intake. |
| **Community Content Card** | Community post content in a readable editorial card | Post text and food/context image are primary; author metadata and engagement controls are secondary. Topic tag optional. Like/bookmark are toggle buttons with `aria-pressed` and accessible names including count; states use icon + filled state, not color alone. Comment/share are callbacks only; no built-in comment drawer/share sheet. No extra social metrics or gamification. |

### 8.5 Pattern-to-component mapping

| Need | Use |
|---|---|
| One clear action | `Button` `primary` in local area; secondary actions `secondary`/`tertiary` |
| Status/provenance | `Badge` + optional `GCIcons` icon; label always present |
| Filter/selection or date choice | `Chip`; segmented for 2–4 mutually exclusive modes |
| Confirmed nutrition summary | `Nutrition Summary Card` containing `Nutrient Progress` rows |
| Single food item with source | `Food Item Card` |
| AI capture review | `Food Recognition Result` with all documented states |
| Pending portion confirmation | `Meal Record Card` awaiting state; pending banner `Inline Message` or standard card |
| Device/scale state | `Weighing Status`; always Simulation Mode when simulated |
| Risk context | `Risk Indicator` with neutral state; no custom traffic light |
| Persistent error/notice | `Inline Message`; transient feedback only via `Toast` |
| Contextual selection on mobile | `Bottom Sheet`; confirmation/focused task `Dialog` |
| Community post | `Community Content Card`; do not add invented metrics |

---

## 9. Image and Illustration Guidelines

### 9.1 Food imagery

- Food is the primary visual subject when imagery is used. Show recognizable meals, ingredients, or portions in warm, natural light with natural color and real texture.
- Prefer supplied, licensed, or approved food photography. When none exists, use the existing component's icon thumbnail or labelled editorial placeholder rather than fabricating a realistic food photo or a fake logo.
- Crop to keep the food/plate readable; do not let image treatment obscure food identity. Text must never sit on top of photography unless contrast is verified and a solid scrim/overlay is part of the approved pattern.
- Avoid cold blue clinical grading, hospital trays, anatomical imagery, pill bottles, weight-loss before/after photos, body-shaming imagery, or generic "wellness" stock unrelated to food.
- Do not use human faces or patient stories as invented testimonials. If a person appears, it must be supplied/approved content with proper permission and attribution.

### 9.2 Icons

- Use only the existing `GCIcons` inline stroke set: 24px grid, `currentColor`, consistent stroke weight. Sizes follow component/context tokens (`16 / 20 / 24 / 32px`).
- Icons are functional or supportive, never filler. If an icon does not clarify meaning or action, remove it.
- Do not mix filled and outline styles at the same hierarchy level. Do not use emoji as icons. Do not introduce Lucide, Phosphor, Heroicons, Material icons, or hand-drawn replacements.
- Icon-only controls need an accessible name; decorative icons are hidden from assistive technology. Icon color is controlled by the surrounding component/state; do not create multi-color decorative icons.
- Keep icon stroke consistent with the surrounding component. Do not redraw the product mark or invent a new brand logo.

### 9.3 Placeholders and empty media

- Use the components' built-in placeholders: Food Recognition Result image slot/placeholder, Community Content Card editorial placeholder, Food Item Card icon thumbnail.
- A placeholder must look intentional and be labelled when it carries meaning (`role="img"` + accessible label). Do not ship lorem ipsum, random gradient blobs, broken-image styling, or unlabeled gray boxes.
- If no image is required for a module, omit the image rather than adding decorative art. For example, a recipe card does not need a fake photo if none is supplied; the food name, context, and metadata can carry the card.

### 9.4 Illustration and decorative graphics

- The current system has **no separate illustration library**. Do not invent mascots, characters, 3D objects, blob scenes, or decorative illustration systems.
- Existing restricted decorative tokens (`--color-decor-*`) are only for existing component decoration (such as the Community Content Card placeholder shapes); never for risk/status, charts, or a new illustration palette.
- Do not create fake charts, donut gauges, radar charts, sparklines, trend arrows, or heatmaps. Data visualization is limited to existing components (Nutrient Progress bars where a validated target exists, status badges, summary values). No invented scores or gamified rings/streaks.
- No big colorful header illustrations that compete with food or data. If a visual accent is needed, use spacing/typography or an approved Yellow/Teal surface.

### 9.5 Accessibility for media

- Meaningful images need descriptive alt text; decorative images use empty alt or `aria-hidden` equivalent. Avoid repeating adjacent text in alt.
- Do not use images as the only carrier of provenance, state, or instructions.
- Images inside cards must clip to the existing card radius and layout; they must not cause horizontal overflow at 320px.

---

## 10. Do Not Rules

### Color and surfaces

- Do not add, mix, or hard-code new colors/hex values, gradients, glow, glass, neon, duotone, or color scales.
- Do not use semantic colors decoratively or invent a risk color system/traffic light.
- Do not use raw `#6DACAA` for small text or thin icons on white; do not use `#858995` for body copy.
- Do not use large black/charcoal/gray panels, dark mode, or dark feature cards as default.
- Do not fill every card/background with brand Yellow or shift to a Teal-dominant layout.
- Do not use `--color-decor-*` for status, data, or new illustration palettes.

### Typography

- Do not introduce a serif/display font, new font family, Google Font for SF/PingFang, weight 800, or type size above the existing scale (Display 32/40 is the maximum).
- Do not use JetBrains Mono for nutrition numbers, labels, or UI controls.
- Do not use all-caps labels as a pervasive style, long dense paragraphs, centered body copy, or clipped/truncated essential text.
- Do not split numbers from their units or invent precision/percentages.

### Layout and composition

- Do not compress below 44px targets or hide content behind the fixed Dock.
- Do not convert a mobile flow into a desktop dashboard, multi-pane layout, or dense grid.
- Do not stack multiple competing hero/feature blocks, equal-weight card walls, or cards inside cards without real semantic need.
- Do not generalize the Home hero/summary overlap to arbitrary sections.
- Do not use absolute-positioned text over other text/images, masonry, tilted cards, scroll-jacking, parallax, or decorative motion.
- Do not use arbitrary z-index, ad hoc spacing, or one-off radii.

### Components and data

- Do not invent new component families, APIs, variants, AppBar, tab bar, chart types, score cards, gauges, or icon libraries.
- Do not resize or restyle Button, Dock, or other component states beyond their documented options.
- Do not show a progress bar/track when no validated target exists.
- Do not add `health-risk` or other risk levels with invented thresholds, grades, colors, or recommendations.
- Do not use generic placeholder copy where specific state/data labels are required.

### Product logic and content

- Do not add pending, planned, or AI-estimated values into confirmed actual intake.
- Do not present planned ingredients as consumed; do not imply CookingPlan = IngredientList.
- Do not treat an AI recognition candidate as confirmed before explicit user confirmation.
- Do not show confirmed meal totals while portion is awaiting confirmation.
- Do not hide provenance, confirmation state, or simulation disclosure.
- Do not describe simulated scale readings as real measurements or imply real Bluetooth connectivity.
- Do not imply medical diagnosis, treatment, cure, or guaranteed safety. Do not invent studies, experts, testimonials, or thresholds.
- Do not make Community content or engagement controls replace professional medical advice.

### Accessibility

- Do not remove labels, focus indicators, target size, contrast, or ARIA semantics to look cleaner.
- Do not communicate state/selection/risk/provenance by color alone.
- Do not use hover-only interactions, keyboard traps, or motion without a reduced-motion equivalent.
- Do not use icons/emoji as structural controls without accessible names.

---

## 11. Gemini Prompt Instructions

### 11.1 How Gemini should treat this brief

- Treat this document as the visual system instruction for every Gall Companion generation. Follow it before generic UI patterns or external style references.
- When the page brief is silent, use the project **DEFAULT** pattern. When the page brief conflicts with this document, follow the higher source hierarchy and state the conflict; never invent a compromise that violates a **BINDING** rule.
- If a requested element is not covered by existing components/tokens, do not improvise a new visual language. Use the closest approved pattern, label the assumption, and list the missing component/token as an open question.
- Do not claim to have inspected the approved Home SVG or any other file unless it is actually supplied in the generation context.

### 11.2 Required generation sequence

1. **Identify the page and state:** page name, user scenario, data state (empty/pending/confirmed/simulated/error), locale, and output format.
2. **List the page's functional contract:** which Lo-fi modules/actions must remain; which are primary vs secondary.
3. **Choose the hierarchy:** one focal element; one primary action per local decision area; order of sections.
4. **Map to approved components:** use §8; list any placeholder needed for missing data.
5. **Apply layout tokens:** 390 × 844 reference, 320/430 checks, 20px gutters, 32px section gap, Dock safe zone.
6. **Apply visual direction:** Yellow > Teal > black/gray; flat bordered cards; SF Pro Text + PingFang SC.
7. **Apply business guards:** confirmed vs pending, target vs no-target, risk neutrality, Simulation Mode, provenance.
8. **Self-audit** against §11.4 before returning output.

### 11.3 Prompt skeleton for Gemini

Use or adapt this instruction block with the page-specific brief:

```text
You are generating a high-fidelity mobile UI page for Gall Companion, using the attached GEMINI_VISUAL_BRIEF.md as binding visual context.

AUTHORITY
- Follow GEMINI_VISUAL_BRIEF.md, DESIGN.md, tokens.css, and the documented existing components.
- Lo-fi screens define functions and interaction logic only; do not copy their legacy colors or styling.
- Do not invent tokens, colors, fonts, components, APIs, risk logic, or data.

PAGE
- Page: {{PAGE_NAME}}
- User goal: {{PAGE_GOAL}}
- Entry state / data state: {{STATE}}
- Locale: {{LANGUAGE}}
- Output: {{OUTPUT_FORMAT}}

MUST PRESERVE
- Core modules/actions: {{FUNCTIONAL_CONTRACT}}
- Business-rule checks: {{BUSINESS_GUARDS}}
- Required components: {{APPROVED_COMPONENTS}}
- Required content/data placeholders: {{CONTENT_DATA}}

VISUAL CONSTRAINTS
- Warm Editorial Health Tech; bright, warm, food-first, mature-friendly, evidence-aware.
- Yellow > Teal > black/gray visual-area hierarchy; white/light neutral surfaces dominate content.
- SF Pro Text + PingFang SC only; existing type scale and weights 400–700.
- Use 390x844 reference, page gutters 20px (16px compact), section gap 32px, 44px touch targets, 72px Dock + safe-area clearance.
- Use existing component styling; flat bordered cards; restrained radius; no gradients/glow/glass/dark panels.
- One dominant focal point and one primary action per local decision area.
- Accessibility: contrast-safe token pairs, non-color state cues, visible focus, reduced motion.

BUSINESS TRUTH
- Primary nutrition = user-confirmed actual intake.
- AI output = candidate until user confirms; planned ingredients are not consumed.
- No target -> no progress bar; no invented risk thresholds/colors.
- Smart Scale = Simulation Mode until real hardware integration is verified.

OUTPUT RULES
- {{OUTPUT_RULES}}
- Show all labels in the requested locale; no lorem ipsum, no fake metrics, no new UI patterns.
- End with a short self-check list covering hierarchy, tokens, components, business rules, accessibility, and 320px behavior.
```

### 11.4 Self-audit before returning a result

Confirm all of the following:

- [ ] The page has one clear focal element and one primary action per local decision area.
- [ ] All colors and fonts come from existing tokens/stacks; no serif, no new hex values, no new icon library.
- [ ] Yellow is the lead brand color; Teal supports; black/gray stays mostly typographic; no large dark panels.
- [ ] Page gutter, section spacing, radii, shadows, and Dock clearance use existing tokens.
- [ ] Every component is an existing documented component/variant; nothing is invented or restyled.
- [ ] Source/provenance and confirmation state are visible; AI candidates and planned items are not in confirmed totals.
- [ ] No progress bar appears without a validated target; no risk thresholds/colors are invented.
- [ ] Smart Scale surfaces show Simulation Mode when simulated.
- [ ] All interactive targets are ≥44px, focus states are visible, and state is not color-only.
- [ ] Layout holds at 320px, 390px, and 430px without clipped labels, hidden provenance, or Dock overlap.
- [ ] Copy is calm, specific, localizable, and free of medical overclaims or judgmental language.
- [ ] No placeholder filler, fake data claims, or claims of having read unavailable files.

### 11.5 When information is missing

- If data is missing, use a clearly labelled empty state or a component-provided placeholder. Do not fabricate numbers, thresholds, risk levels, or device connections.
- If a target is not validated, omit the progress bar and show the measured value only.
- If a data state is unspecified, choose the simplest representative state, state that assumption, and avoid inventing additional modules.
- If an interaction cannot be represented with existing components, mark it as an open product/design question rather than adding an unapproved control.

### 11.6 Output integrity

- **For design comps:** render the screen at the requested mobile size with legible real labels, consistent tokens, and no extra artboards/device frames unless requested.
- **For code:** use the existing stylesheet/factory structure where available; never reference component modules that do not exist in the current checkout; do not hard-code off-token values; preserve documented ARIA and state behavior.
- **For both:** never describe an unverified implementation as production-ready, QA-passed, medically validated, or hardware-connected.
