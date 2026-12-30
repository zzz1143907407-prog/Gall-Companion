# Gall Companion Design System — Component Library

An isolated, dependency-free implementation of the Gall Companion design language
(Warm Editorial Health Tech) in plain HTML, CSS and JavaScript. It extends the
QA-passed Button Pilot into Foundations, Basic, Composition and Business components, with a
unified designer-inspection showcase and documentation.

This folder does not modify the legacy `component-library/`, demo or Figma export folders,
backups, or product strategy documents. `../DESIGN.md` is the sole visual and
product-experience authority; `../Component-Usage.md` is the sole component API and usage
guide. External references are secondary inspiration only and do not override them.

## Contents

| Path | Purpose |
|---|---|
| `../DESIGN.md` + `../DESIGN.html` | Formal visual specification: Markdown authority + self-contained HTML handbook (versioned source retained in `../DESIGN-v2.0.md`) |
| `../Component-Usage.md` + `../Component-Usage.html` | Formal component API and usage guide: Markdown authority + self-contained HTML handbook (versioned source retained in `../Component-Usage-v2.0.md`) |
| `tokens/tokens.css` | Shared tokens from `../DESIGN.md` §3–§6 plus 8 documented additions; exact values live in this file |
| `foundations/icons.js` | `GCIcons` — 47 inline SVG icons and hydration helper |
| `components/core.js` | `GCUI` DOM helpers shared by all component factories |
| `components/button/` | Preserved Button component (`button.css`, `button.js`, `README.md`) |
| `components/basic/` | Input/Field, Checkbox, RadioGroup, Switch, Badge, Tag, Chip, Removable chip |
| `components/composition/` | Card, Tabs, Segmented control, Progress, Dialog, Bottom sheet, Toast, Inline message |
| `components/business/` | Floating Organic Dock, Nutrition Summary, Nutrient Progress, Food Item, Recognition Result, Risk Indicator, Weighing Status, Meal Record, Community Content Card |
| `showcase/index.html` + `showcase.css/js` | Unified showcase: Foundations, Basic, Composition, Business, Responsive preview; EN/中文 toggle |
| `showcase/button-showcase.{html,css,js}` | Original Button Pilot showcase (preserved, 35-check QA) |
| `docs/decisions.md` | Decision log: new tokens, `--color-border-default` contrast evaluation, component and behavior decisions, open questions |
| `docs/qa-report.md` | QA report: Passed / Failed / Not tested, viewports, evidence, reproduction commands |
| `docs/qa/` | QA runners, result JSON files and final screenshots |
| `docs/archive/DESIGN-v1.1.md` | Archived v1.1 visual specification (historical reference only) |
| `docs/archive/components-v1.0.md` | Archived v1.0 component usage guide (historical reference only) |

There is no build step. Load `tokens.css`, the component stylesheets in layer order
(`button` → `basic` → `composition` → `business`), then `icons.js`, `core.js`, `button.js`,
`basic.js`, `composition.js`, `business.js`. Components are plain DOM factory functions attached
to `window` (`GCButton`, `GCBasic`, `GCComposition`, `GCBusiness`, `GCIcons`, `GCUI`). See
[`../Component-Usage.md`](../Component-Usage.md) (or its
[HTML handbook](../Component-Usage.html)) for the full API.

## Preview

From the repository root:

```bash
python3 -m http.server 4173 --bind 127.0.0.1 \
  --directory /Users/hazel/Projects/Gall-Companion/design-system
```

Then open:

- Unified showcase: <http://127.0.0.1:4173/showcase/index.html>
- Chinese showcase: <http://127.0.0.1:4173/showcase/index.html?lang=zh>
- Button Pilot showcase: <http://127.0.0.1:4173/showcase/button-showcase.html>

Or, if serving from the repository root with `python3 -m http.server 4173`, use
`http://localhost:4173/design-system/showcase/index.html` and
`http://localhost:4173/design-system/showcase/button-showcase.html`.

The preview loads only JetBrains Mono (code and technical labels) and Noto Sans SC (last-resort
Chinese fallback) from Google Fonts when online. English uses the system **SF Pro Text** stack and
Chinese uses the system **PingFang SC** stack (with `-apple-system`, Helvetica Neue, Arial and
Microsoft YaHei fallbacks as documented in `../DESIGN.md` §4.1), so neither is ever fetched as a
webfont and no local font files are bundled. The editorial display serif described in
`../DESIGN.md` §4.2 is not assigned a new font family or token until its family is approved. On platforms without those system fonts the fallback
stacks keep the preview usable. Offline, JetBrains Mono falls back to system monospace.

## QA

| Suite | Latest result | Evidence |
|---|---|---|
| Unified showcase (`qa-showcase.mjs`) | 42/42 passed | `docs/qa/qa-showcase-result.json` |
| Button Pilot (`qa-button.mjs`) | 35/35 passed | `docs/qa/qa-button-result.json` |

Both suites drive the live preview in headless Chrome via the Chrome DevTools Protocol. See
[`docs/qa-report.md`](docs/qa-report.md) for the check list, viewports, fixed defects and items
not tested (screen readers, other browsers, real devices/hardware, forced-colors, etc.).

Quick rerun (preview server must be running; adjust paths in the runners for other machines):

```bash
/opt/homebrew/Cellar/node/26.15.1_2/bin/node design-system/docs/qa/qa-showcase.mjs
/opt/homebrew/Cellar/node/26.15.1_2/bin/node design-system/docs/qa/qa-button.mjs
```

## Documentation

- [Visual design specification](../DESIGN.md) / [visual handbook](../DESIGN.html) — Warm
  Editorial Health Tech authority: color, typography, layout, shape, iconography, component
  principles, product rules, accessibility, motion, governance and QA checklist.
- [Component usage guide](../Component-Usage.md) / [component handbook](../Component-Usage.html) —
  load order, dependency relationships, reused tokens, APIs, behaviors, interactions and
  limitations.
- [Decision log](docs/decisions.md) — new tokens and why, `--color-border-default` low-contrast
  evaluation and recommendation (token intentionally unchanged), health-risk palette and risk
  boundaries, modal/toast/sheet behavior, unresolved visuals.
- [QA report](docs/qa-report.md) — final results, viewport matrix, defects fixed, not-tested items.
- [Archived v1.1 visual specification](docs/archive/DESIGN-v1.1.md) and
  [archived v1.0 component guide](docs/archive/components-v1.0.md) — historical reference only;
  superseded by the root documents above.
- [Button API](components/button/README.md) — original Button contract and visual QA surface.

## Read-only / out of scope

- Legacy `component-library/`, backups, `figma-export/` and strategy documents are untouched.
- No git commits or pushes were made for this work.
- Button Pilot CSS/JS and its 35-check QA baseline are preserved; the only Button Pilot changes
  were font references in `showcase/button-showcase.html` and `button-showcase.css` plus docs
  during the 2026-12-26 global font update, after which the suite was re-run at 35/35.
- Simulated scale readings are clearly labelled as Simulation Mode; no medical thresholds,
  risk grades, confidence percentages or recommendations are invented by any component.
  Risk Indicator deliberately shows only the neutral “Not enough information” state unless
  validated product content is supplied.
