# Gall Companion — Gemini Page Prompt Template

**Version:** 1.0  
**Prepared:** 2026-12-30  
**Use with:** `ai-design-context/GEMINI_VISUAL_BRIEF.md` (required), `DESIGN.md`, `Component-Usage.md`, and `02-Design-System/tokens/tokens.css`.

This file provides a reusable prompt for Gemini to generate high-fidelity Gall Companion pages while preserving the current design system and the functions defined by the Lo-fi demos. It includes ready-to-use page presets for **Home**, **Diary**, and **Scan**.

---

## 1. How to Use

1. Attach or paste `GEMINI_VISUAL_BRIEF.md` into the Gemini context.
2. Copy the **Master Prompt** in §2.
3. Fill the `{{...}}` fields using the input table in §1.1.
4. Paste one page preset from §4, §5, or §6 into the `PAGE-SPECIFIC PRESET` area of the master prompt (or use your own page description for another screen).
5. Add the matching output add-on from §3: `design_comp`, `html_prototype`, or `specification`.
6. Run the prompt. If the result fails any item in §7, ask Gemini to revise rather than accepting a new design pattern.

### 1.1 Input fields

| Variable | What to provide | Example |
|---|---|---|
| `{{PAGE_NAME}}` | Screen name | `Home` |
| `{{PAGE_GOAL}}` | The user's job on this screen in one sentence | `Understand today's confirmed intake and start the next useful action.` |
| `{{FLOW_REFERENCE}}` | Lo-fi function or file section that defines the behavior to preserve | `03-Design-Assets/community-p0-demo/index.html — renderHome()` |
| `{{STATE_SCENARIO}}` | The specific data/state the screen should show | `Returning user; confirmed lunch; 2 pending items; no validated cholesterol target` |
| `{{LOCALE}}` | UI language | `English` or `Simplified Chinese` |
| `{{OUTPUT_MODE}}` | `design_comp`, `html_prototype`, or `specification` | `design_comp` |
| `{{VALIDATED_TARGET}}` | Which targets are validated and supplied; otherwise say none | `Calories and fat target supplied by demo data; cholesterol has no validated target` |
| `{{DATA_NOTES}}` | Provenance/demo/simulation notes that must appear | `All nutrition values are demo data; Smart Scale is in Simulation Mode` |
| `{{EXTRA_CONSTRAINTS}}` | Any page-specific scope limit or emphasis | `Must show the pending-confirmation entry; no Community modules on this page` |
| `{{ATTACHMENTS}}` | Reference images or files actually supplied in the session | `GEMINI_VISUAL_BRIEF.md; approved Home SVG (attached)` |

**Important:** If a reference such as the approved Home SVG is not actually attached, do not list it under `{{ATTACHMENTS}}` and do not let Gemini claim to have followed it.

---

## 2. Master Prompt

Copy this block and fill the placeholders. Keep the section headings; they help Gemini preserve the hierarchy.

```text
You are a senior mobile product designer and frontend prototyper generating a high-fidelity page for Gall Companion. Use the attached GEMINI_VISUAL_BRIEF.md as binding visual context.

==============================
1. AUTHORITY
==============================
- Follow this order: current user instruction, GEMINI_VISUAL_BRIEF.md, DESIGN.md, tokens.css, Component-Usage.md, existing component CSS, Lo-fi functional reference.
- Lo-fi files define functions and interaction logic only. Never copy their legacy green accent, legacy CSS, or older styling.
- Do not invent tokens, colors, fonts, component families, APIs, charts, risk logic, thresholds, or product claims.
- If something is not defined by existing sources, use the closest approved pattern and list the gap as an assumption/open question.

==============================
2. PAGE BRIEF
==============================
- Page: {{PAGE_NAME}}
- User goal: {{PAGE_GOAL}}
- Functional reference to preserve: {{FLOW_REFERENCE}}
- State/data scenario: {{STATE_SCENARIO}}
- Locale: {{LOCALE}}
- Output mode: {{OUTPUT_MODE}}
- Validated target information: {{VALIDATED_TARGET}}
- Data/demo/simulation notes: {{DATA_NOTES}}
- Extra constraints: {{EXTRA_CONSTRAINTS}}
- Attachments actually supplied: {{ATTACHMENTS}}

==============================
3. HARD BRAND CONSTRAINTS (BINDING)
==============================
- Visual direction: Warm Editorial Health Tech — bright, warm, food-first, editorial, mature-friendly, evidence-aware. Not clinical, not childish, not cold Nordic minimalism, not dark.
- Color tokens only. No new hex values, gradients, glows, glass effects, neon, or dark panels.
- Palette hierarchy: Yellow > Teal > black/gray. White/light neutral surfaces carry most content. Use one Yellow-led focal anchor; Teal is supporting; black/gray stays mostly typography, icons, and thin structure.
- Teal #6DACAA is never small text/thin icons on white. Use #287B8A for accessible accent text/icons where needed.
- Typography: SF Pro Text for English, PingFang SC for Chinese, regular/medium/semibold/bold (400–700) only. No serif, no webfont, no new font family, no weight 800. Existing type scale; Display 32/40 is the maximum.
- Existing components and variants only. Icons only from the existing GCIcons set. No emoji, no second icon library.
- Use 4px spacing tokens only, 390×844 reference, 20px page gutters (16px compact), 32px section gap, 44px minimum touch targets, 72px Dock plus safe-area clearance.
- Cards: flat bordered white surfaces by default; 20px radius; no shadow on every card. Feature card: Yellow, 24px radius, used once at most per screen.
- Accessibility: visible 2px #287B8A focus ring; non-color state cues; labels and ARIA; reduced-motion behavior.

==============================
4. BUSINESS TRUTH (BINDING)
==============================
- Primary nutrition figure = user-confirmed actual intake, with confirmation context.
- Pending/planned/AI-estimated values never enter confirmed totals.
- AI output is an AI candidate, provisional until explicit user confirmation; user can correct food name and weight/portion.
- Planned ingredients are not consumed. CookingPlan != IngredientList.
- Show progress bars ONLY where a validated target is supplied; no target = measured value only, no track, no implied goal.
- Risk content stays neutral and informational. Never invent thresholds, grades, recommendations, or risk colors. Insufficient data = neutral "Not enough information".
- Smart Scale app states must clearly show Simulation Mode and label simulated readings as simulated; never imply real Bluetooth connectivity or a real measurement.
- Community content is not a replacement for professional medical advice.

==============================
5. PAGE-SPECIFIC PRESET
==============================
{{PASTE THE HOME, DIARY, OR SCAN PRESET HERE — OR WRITE A PAGE-SPECIFIC INSTRUCTION BLOCK}}

==============================
6. LAYOUT AND COMPOSITION REQUIREMENTS
==============================
- Design for 390×844 first; verify 320px and 430px. No clipped labels, hidden provenance, or controls trapped under the Dock.
- One primary job, one dominant focal element, one primary action per local decision area. Secondary actions are visually quieter.
- Single-column mobile flow. Short parallel metrics may use 2–3 aligned columns only if readable at 320px.
- Use open sections and spacing before adding cards. No nested decorative cards. No arbitrary overlap; the Home hero/summary connection is the only approved overlap exception and only if requested.
- Fixed bottom Floating Organic Dock on primary pages, with visible labels and clear active state.
- Keep top-level hierarchy: page context -> focal block -> supporting data -> next actions -> secondary content.
- Show all key states cleanly (empty, pending, confirmed, simulated, error/loading where relevant to the brief).

==============================
7. COMPONENT AND STATE REQUIREMENTS
==============================
- Compose from documented Basic, Composition, and Business components only.
- Preserve component semantics and interaction states. Do not restyle buttons, inputs, badges, cards, Dock, Progress, Dialog, Bottom Sheet, Toast, or business cards beyond documented variants.
- Use Toast only for transient feedback; use Inline Message for persistent context/error. Use Dialog for short confirmations; Bottom Sheet for contextual mobile selection (no drag handle/swipe dismissal).
- Food Item provenance: AI candidate (supporting + sparkles), User confirmed (success + check-circle), Manually entered (neutral + edit), Measured by scale (supporting + scale), Planned ingredient (neutral + clock). Provenance is always label + icon + variant, not color alone.
- Food Recognition Result states: idle, recognizing, candidate, needs-correction, confirmed, failed. No fabricated confidence percentages.
- Meal Record Card awaiting portion: segmented 1/4, 1/2, 3/4, All; Confirm portion; no confirmed totals until confirmed.
- Risk Indicator: no level badge/color/threshold when insufficient; always include the informational disclaimer.

==============================
8. CONTENT AND COPY
==============================
- Use the requested locale throughout. Plain, calm, respectful, specific language. Sentence case for interface labels.
- Show real labels and realistic supplied sample values. Mark sample/demo values where the components support it. No lorem ipsum, no placeholder feature names, no invented expert quotes, studies, or statistics.
- Keep values and units together. Use tabular numerals in aligned nutrition figures.
- Use exact state terms where relevant: "Confirmed intake", "AI candidate", "Planned ingredient", "Simulation Mode", "Not enough information", "Informational support only — not a medical diagnosis."

==============================
9. OUTPUT CONTRACT
==============================
- Output mode: {{OUTPUT_MODE}}
- Follow the matching output add-on from GEMINI_PROMPT_TEMPLATE.md.
- Make the result specific enough to implement without inventing missing design decisions.
- Do not claim the result is QA-passed, production-ready, medically validated, or hardware-connected.
- End with a concise SELF-CHECK block: hierarchy, tokens/fonts/colors, components, business rules, accessibility, 320px behavior, assumptions.
```

---

## 3. Output Add-ons

Append **one** of these blocks below the master prompt according to `{{OUTPUT_MODE}}`.

### 3.1 `design_comp` — high-fidelity screen comp

```text
OUTPUT ADD-ON — DESIGN COMP
- Produce a single 390×844 product screen (no external phone bezel, no marketing background, no showcase chrome unless requested).
- Render all text at legible size with final copy in the requested locale. No Greeked/lorem text and no decorative fake labels.
- Demonstrate the specified state completely: real-looking values, required labels, provenance/confirmation state, and all required modules from the preset.
- Use one Yellow-led focal anchor, white/light neutral surfaces, Teal only in supporting areas, and mostly typographic charcoal/gray.
- Do not add extra artboards, alternate concepts, moodboards, or decorative brand collateral unless explicitly requested.
- If the page has more content than fits, extend the vertical screen height rather than compressing the layout; preserve the Dock at the bottom.
- Add a short caption below the screen listing: page/state, primary action, component names used, and any assumptions/open questions.
```

### 3.2 `html_prototype` — runnable HTML/CSS/JS page

```text
OUTPUT ADD-ON — HTML PROTOTYPE
- Produce a self-contained, runnable HTML/CSS/JS prototype for a mobile viewport, using the existing tokens and documented component classes/factories. No framework, build step, or network dependency.
- In this repository, use `02-Design-System/showcase/index.html` as the self-contained component reference. Do not reference standalone JS files that are not present in the current checkout. If a component factory file is unavailable, reproduce the documented component markup/CSS patterns without inventing new APIs, and mark the prototype as static.
- Use CSS custom properties from tokens.css; no hard-coded off-token colors. Keep semantic HTML, labels, focus states, keyboard behavior, ARIA, and reduced-motion rules from the documented components.
- Build the required state/scenario with an obvious way to inspect key states (for example, query-string or simple state switch) only if the brief requests state switching; otherwise render the specified state.
- Ensure no horizontal overflow at 320px and check 390px and 430px. Account for safe-area insets and fixed Dock clearance.
- Include a short README-style note in the response (not fake runtime output) listing components used, data assumptions, and known gaps.
```

### 3.3 `specification` — implementation-ready page spec

```text
OUTPUT ADD-ON — SPECIFICATION
Return Markdown with these sections:
1. Page objective and functional contract (what must remain from Lo-fi).
2. Screen hierarchy and section order.
3. Component map: each section -> existing component name, variant, size, and state/behavior.
4. Token usage: colors, type styles, spacing, radii, shadows, motion.
5. State matrix: default, empty, pending, loading, error, simulated/confirmed as relevant.
6. Responsive notes for 320/390/430, Dock clearance, safe areas.
7. Accessibility notes: targets, focus order, labels, ARIA, non-color cues, reduced motion.
8. Business-rule guardrails and exact copy/state labels.
9. Assumptions/open questions where existing sources are silent.
Do not include invented components, tokens, measurements, or product claims.
```

---

## 4. Page Preset — Home

Paste under `PAGE-SPECIFIC PRESET`:

```text
HOME PAGE — "Today at a glance"

OBJECTIVE
Help a returning user understand today's confirmed intake, see what needs confirmation, and move quickly to capture or confirm food. Keep the screen warm and food-first; it is not a clinical dashboard.

PRESERVE FROM LO-FI (HOME)
- Greeting/context row with date and a Profile/account entry (icon-only control with accessible name).
- Today's confirmed intake summary as the data anchor.
- Quick actions: Scan as the primary action; Recipes as secondary; manual quick log as quieter tertiary.
- Pending-confirmation entry when pending items exist.
- Today's cooking plan section with formal sessions (planned/prepping) and planned vs collected counts; empty state linking to recipes when none.
- Today's confirmed meals list (up to a few recent items) with meal type, food name, portion/weight, key nutrition, time; empty state when none.
- Optional lower-priority modules from the Lo-fi: recommended recipes and health content — keep them clearly secondary and below the primary task.

HIERARCHY
1. Page context (greeting/date/profile) — compact, not a giant marketing hero.
2. One dominant focal anchor: a Yellow-led feature/hero block carrying real screen content (the greeting/confirmed-intake context or the confirmed-intake summary — never an empty decorative banner), or a compact Nutrition Summary that connects to the hero only if the approved Home reference is explicitly supplied/requested. If no overlap is requested, use a clean stacked layout.
3. Primary action row: one Yellow primary Scan button; Recipes secondary; Quick log tertiary.
4. Pending-confirmation callout (if any) with count and clear entry.
5. Today's cooking plan and confirmed meals.
6. Secondary recipes/content discovery.

DATA AND STATE RULES
- Label the primary figure as confirmed actual intake. Show unit and context together.
- Show priority metrics: Fat, Saturated Fat, Cholesterol, and neutral Risk context. Additional macros from the Lo-fi may appear only as quiet secondary detail if data is supplied; do not let them outrank the priority metrics.
- If a validated target is supplied, show target/progress for that metric only. If no validated target is supplied, show measured value only — no bar, no "/target", no implied goal.
- Pending items are shown in their own callout and never added to confirmed totals. Planned items are not consumed.
- Risk context is neutral and separate; use the neutral "Not enough information" state when data is insufficient. Do not invent risk levels or colors.
- Empty state: 0 confirmed, no meal records -> show 0/empty message and a clear Scan CTA; no fake bars or fake meals.
- If values are illustrative, label them as demo data where components support it.

VISUAL EMPHASIS
- Yellow: one main brand/focal anchor + primary Scan button; keep card surfaces white.
- Teal: only supporting context (e.g., scan/device-related badge or secondary info); do not flood the screen with Teal.
- White/light neutral surfaces carry the summary, plans, and meals.
- Cards: Nutrition Summary/data card and compact list rows; do not wrap every section in a card.
- Dock: active = Home.

AVOID
- A dense KPI dashboard; multiple Yellow cards; progress bars without targets; invented health scores or risk traffic lights; fake streaks/gamification; generic wellness imagery replacing food context.
```

---

## 5. Page Preset — Diary

Paste under `PAGE-SPECIFIC PRESET`:

```text
DIARY PAGE — "Browse and confirm what I actually ate"

OBJECTIVE
Let the user move across days, understand one day's confirmed intake, see pending items needing portion confirmation, browse meals, and add or open a record. History is a calm log, not an analytics dashboard.

PRESERVE FROM LO-FI (DIARY)
- Page header with title and a secondary entry to the nutrition report (icon/text control with accessible name).
- Seven-day date strip for browsing recent days; selected date is obvious.
- Selected-day summary: confirmed intake primary; pending shown separately when applicable; priority nutrients Fat, Saturated Fat, Cholesterol; neutral risk context; explicit confirmed-only note.
- Pending-confirmation banner/callout when items are waiting; clear entry to confirm portions/meal context.
- Meal groups in order: Breakfast, Lunch, Dinner, Snacks.
- Per-meal heading with meal label and confirmed kcal when available; per-meal "+ Add" entry only for today.
- Record rows: meal/food name, portion percentage or weight, key nutrition (kcal, saturated fat where supplied), time, and neutral status/risk badge. Rows open record detail.
- Empty state per meal; today's empty state may point to Add or Scan as appropriate.

HIERARCHY
1. Header + seven-day date selector.
2. Selected-day summary card (confirmed intake + priority nutrients + neutral risk context).
3. Pending-confirmation callout when present (important but not folded into totals).
4. Meal sections and record rows.
5. Secondary report/detail entries.

DATE SELECTOR
- Use the existing Chip/selection visual language (or existing Button patterns) for day controls; selected state uses the established Yellow selected styling and a non-color cue, never color alone.
- Keep the strip readable at 320px: allow contained horizontal scroll if needed; never shrink touch targets below 44px or hide the selected day.
- Do not invent a new calendar/date-picker component.

DATA AND STATE RULES
- Day summary totals include confirmed actual intake only; pending is labeled separately and excluded.
- Future days/dates without records show a clean empty state; do not fabricate history.
- Planned ingredients never appear as consumed diary records.
- Show a progress bar only for a metric with a validated target in the selected-day summary; otherwise measured value only.
- Risk badges stay neutral unless validated product information is supplied; no traffic-light risk colors.
- Record detail/partial states must preserve provenance labels and confirmation state.
- Today-only add entries: keep per-meal Add actions secondary/tertiary; do not create a row of competing Yellow primary buttons. If there is a pending confirmation callout, it may carry the page's main action emphasis.

VISUAL EMPHASIS
- Yellow: selected date/control plus at most one primary emphasis; summary card stays readable and calm on white/neutral.
- Teal: avoid making Diary a Teal page; use only for supporting contextual accents if needed.
- Use open meal sections with clean headings and lightly separated records; do not put every meal row inside nested cards.
- Dock: active = Diary.

AVOID
- Analytics charts, donut rings, weekly score grades, or invented trend arrows.
- Showing pending calories inside confirmed totals.
- Per-record saturated fat/risk text so dense it breaks at 320px; wrap/reflow instead of truncating provenance.
```

---

## 6. Page Preset — Scan

Paste under `PAGE-SPECIFIC PRESET`:

```text
SCAN PAGE — "Choose how to capture food, with honest device state"

OBJECTIVE
Help the user choose the right capture path: associated recipe scan, free scan with smart scale, phone camera capture, or manual food search. Make device state honest and prominent; keep food capture approachable.

PRESERVE FROM LO-FI (SCAN)
- Page title and device/status area.
- Associated recipe scan section listing active formal sessions (planned/prepping) with session name, collected vs planned count, and method context; empty state with a link to choose a recipe/create a task.
- Free scan (smart scale) entry: no recipe/task required; after recognition the result can be added to a task, saved temporarily, or logged as intake.
- Phone camera capture entry: for no-scale use; estimates weight; preserves the three confirmation exits defined by the Lo-fi.
- Manual food search entry.
- Device helper card: explains current capability; if unbound/disconnected, offers the binding path; if simulated, clearly states simulated state.

DEVICE TRUTH (BINDING)
- Current app state is Simulation Mode until real hardware integration is verified. Show the persistent "Simulation Mode" badge and simulated/demo wording from the Weighing Status component where device status/readings appear.
- Do not show fake "online/connected/low battery" as real hardware facts. Use only supplied/simulated state labels; never imply Bluetooth or live connectivity.
- If Weighing Status is used, preserve its state-specific label, badge, instruction, and action (disconnected/connecting/connected/weighing/captured/failed). No fabricated progress percentages.

HIERARCHY
1. Page context + honest device status.
2. One clear primary capture path with Yellow emphasis, chosen from the available context: active associated session if relevant; otherwise the primary free scan/phone capture path defined by the brief.
3. Other capture methods as quieter white/secondary rows or cards — not four identical equal-weight hero cards.
4. Manual search entry as a quiet tertiary action.
5. Device helper/binding note.

CAPTURE METHODS — KEEP DISTINCT
- Associated recipe scan: list active sessions; do not merge planned ingredients into actual captured weights.
- Free scan: independent of recipes/tasks.
- Phone camera: preserves capture -> recognition -> confirmation flow and the three Lo-fi confirmation exits; estimated weight can be corrected before confirmation.
- Manual search: direct food database entry with visible labels/units.

DATA AND STATE RULES
- Empty session list: show helpful empty state + secondary path to recipes; do not fabricate sessions.
- Recognition results are AI candidates until user confirms; show provisional labeling and Edit/Confirm paths.
- No progress bar unless a validated target exists (not applicable to capture itself). Use indeterminate indicators only while processing; never fake a recognition confidence score.
- Keep "Simulation Mode" visible on simulated device surfaces and captured simulated readings.
- If a capture method is unavailable in the current state, disable it clearly or route to the appropriate setup state; do not make it look tappable if nothing happens.

VISUAL EMPHASIS
- Scan is a Teal-associated capability, but Yellow must still lead the screen's brand/primary-action presence. Use Yellow for the primary capture action/brand anchor; use Teal for supporting device/scan state, icon containers, badges, and progress accents (strong Teal where contrast matters).
- Keep capture options on white/light neutral surfaces with clear titles and one-line helper copy. Avoid a wall of equal bordered cards.
- At most one feature/hero treatment. If there is no meaningful hero, use a strong primary button/action row instead of inventing decoration.
- Dock: active = Scan; keep its central emphasis from competing with the page's primary capture action.

AVOID
- A full teal "medical scanner" screen, camera HUD graphics, scanning laser effects, fake accuracy percentages, or invented AI confidence scores.
- Implying a real connected scale or real measurement when simulated.
- Turning capture methods into unlabeled icons with no helper text.
```

---

## 7. Rejection Checklist for Revised Outputs

Reject or revise a generated result if any answer is "no":

- [ ] Is the page immediately recognizable as **Warm Editorial Health Tech**, not a generic health dashboard or playful children's app?
- [ ] Is there exactly one dominant focal element and a clear primary action per local area?
- [ ] Are all colors from existing tokens, with no new hex values, gradients, glow, or dark panels?
- [ ] Does Yellow lead visually, Teal support, and black/gray stay mostly typographic?
- [ ] Are SF Pro Text + PingFang SC the only typefaces (no serif, webfont, or new font family)?
- [ ] Are all components existing documented components, used with their documented variants/states?
- [ ] Are confirmed, pending, planned, AI-candidate, and simulated states correctly separated and labeled?
- [ ] Are target progress bars shown only for validated targets?
- [ ] Is risk neutral, with no invented thresholds/colors?
- [ ] Does Smart Scale clearly show Simulation Mode where applicable?
- [ ] Are all interactive targets ≥44px, focus visible, and state cues non-color-only?
- [ ] Does the layout hold at 320px without clipping, overflow, or Dock overlap?
- [ ] Is the copy specific, calm, localizable, and free of invented claims or fake data presented as real?
- [ ] Does the output end with honest assumptions/open questions instead of claiming QA or production readiness?

If a revision fails because the request itself conflicts with the design system, keep the binding rule and state the conflict explicitly rather than inventing a new visual convention.
