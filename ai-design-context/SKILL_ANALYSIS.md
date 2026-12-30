# Skill Analysis for Gall Companion

**Prepared:** 2026-12-30  
**Purpose:** Record which principles were taken from UI UX Pro Max and Taste Skill, how they were reconciled with Gall Companion's existing design system, and what was deliberately not adopted.

---

## 1. Skill Status

| Skill | Status | Location reviewed | Evidence used |
|---|---|---|---|
| **UI UX Pro Max** (`ui-ux-pro-max`) | **Available — loaded and read** | `.cursor/skills/ui-ux-pro-max/` | `SKILL.md`; `data/ux-guidelines.csv`; `data/app-interface.csv`; catalog/data files present |
| **Taste Skill** (`design-taste-frontend`, Taste Skill 2.6) | **Available — loaded and read** | `.cursor/skills/design-taste-frontend/` | `SKILL.md`; `references/compose.md`; `references/craft.md`; `references/system.md`; reference library present |

Neither Skill was unavailable. Neither Skill was treated as an authority over the Gall Companion design system. They were used as thinking tools, then filtered through `DESIGN.md` and the existing component implementation.

---

## 2. Project Authority and Reconciliation Rules

### 2.1 Source precedence used

1. User's current task constraints.
2. `DESIGN.md` v2.0 (2026-12-28) — visual and product-experience authority.
3. `02-Design-System/tokens/tokens.css` — exact token values and implementation source.
4. Root `Component-Usage.md` — current component APIs, variants, and accessibility contracts.
5. Current component CSS and the self-contained showcase (`02-Design-System/showcase/index.html`) — rendered evidence.
6. Lo-fi demos in `03-Design-Assets/` — functional and interaction reference only.
7. External references (`SuperHi`, `Marco`) — secondary inspiration only.

### 2.2 Key constraints from the project that override Skill advice

- **No new colors.** The existing Yellow, Teal, Neutral, Semantic, Focus, and restricted decorative tokens are the entire palette.
- **Visual-area order:** Yellow > Teal > black/gray, with white/light neutrals carrying most content area.
- **Typography locked to SF Pro Text + PingFang SC** for this generation context. No new fonts, no webfont substitutions, no display serif unless a future approved token exists.
- **Existing components and variants only.** No new component library, icon family, chart system, or navigation pattern.
- **Lo-fi defines function and interaction logic.** Its legacy green accent and styling are not a visual reference.
- **Gall-specific business truth is non-negotiable:** confirmed intake vs pending vs planned vs AI candidate; no target -> no bar; neutral risk context; Simulation Mode for Smart Scale.

### 2.3 Repository observations relevant to this analysis

These are recorded for transparency; none were modified.

- `02-Design-System/tokens/tokens.css` defines `--font-display` and `--font-body` with the same SF Pro Text/PingFang SC stack. No serif family token exists. `DESIGN.md` §4.2 describes an editorial display serif exception, but with no approved family/token, this context does not use one.
- `02-Design-System/` is an incomplete reorganized copy in places: `foundations/icons.js`, `components/core.js`, `components/button/button.js`, `components/basic/basic.js`, and `components/composition/composition.js` are embedded inside `showcase/index.html` rather than present as standalone files. `showcase/index.html` is self-contained and remains readable.
- `02-Design-System/showcase/index.html` contains a stale line describing "Playful Swiss × Friendly Health Tech"; the current direction is **Warm Editorial Health Tech**. That stale line was not used.
- The Lo-fi demo CSS uses older legacy tokens (including a green accent); only its page structure and interaction logic were used as reference.
- The approved 390 × 844 Home screen SVG named as primary reference in `DESIGN.md` was not present in the repository at review time. No measurements were invented for it.
- Root `Component-Usage.md` is the current guide; `02-Design-System/Component-Usage.md` is an older duplicate. Where docs and CSS differ on an implementation detail, the component CSS represents the current rendered behavior; no new behavior was invented.
- External `SuperHi` and `Marco` references were reviewed only as secondary composition inspiration. Neither contributed colors, fonts, layout system, tokens, or components to this brief.

---

## 3. UI UX Pro Max — Extracted Principles and Adoption

### 3.1 Category-by-category analysis

| Required category | What UI UX Pro Max contributes (paraphrased) | What Gall Companion adopts | What is rejected or adapted |
|---|---|---|---|
| **Information hierarchy** | Put the user's primary task and status first; one clear primary action per decision area; make state and current location obvious; keep feedback visible | One dominant focal element per screen; primary action singular in each local area; confirmed intake and pending/state information clearly ordered; status and selection visible without relying on memory | Reject generic "highlight active item with underline" app chrome where the project already defines Dock selected state; reject dashboards with many equal-weight widgets. Gall's task hierarchy and business state order govern. |
| **Layout and grid** | Mobile-first consistent gutters; predictable content width; safe areas; readable measure; clear section spacing; responsive checks | 390 × 844 reference; single-column mobile flow; 20px/16px gutters; 32px section gap; 320/390/430 review; Dock safe zone; no content hidden behind fixed elements | Reject desktop-first 12-column grids, breadcrumbs, and web page patterns for this mobile MVP. Reject arbitrary width changes between screens; use the project's layout tokens. |
| **Spacing and whitespace** | Consistent 4/8 rhythm; hierarchy of gaps; whitespace separates groups; avoid random spacing | Existing 4px-based spacing tokens only; section gap larger than intra-group gap; 16px/20px/24px card padding; breathing room around focus elements | Adapt "8dp rhythm" to the project's actual 4px token set. Reject ad hoc spacing values and compressed layouts to fit more above the fold. |
| **Content density** | Calm, scannable density; avoid overloaded screens; progressive disclosure; keep essential data visible | One primary block and a small number of supporting sections; secondary content scrolls below; progressive disclosure for explanations; no dashboard density; preserve real labels and provenance | Reject generic "show many KPIs" dashboard patterns. Gall's nutrition summary, provenance, and safety disclosures cannot be collapsed away. |
| **Component composition** | Prefer native controls; one primary button; explicit states; clear modal dismissal; use consistent patterns | Use the documented Button, Input, Checkbox/Radio/Switch, Badge/Tag/Chip, Card, Tabs, Segmented, Progress, Dialog, Bottom Sheet, Toast, Inline Message, Dock, and Business components; preserve native semantics; no nested interactive cards; use bottom sheets for contextual mobile selection | Reject reimplementing controls as generic divs; reject stacked dialogs and swipe-dismiss sheets not supported by the current components; reject new component variants. |
| **Interaction clarity** | Immediate pressed feedback; loading states; disabled clarity; focus management; predictable back behavior; preserve state; one primary gesture per region | Clear pressed/loading/error/success/disabled states; 44px targets; no hover-only actions; focus returns after dialogs; error messages are specific and recoverable; explicit AI candidate -> confirm -> confirmed flow; inline errors persist | Adapt timing to project motion tokens (120/180/240/280/320ms). Reject any universal timing claim; use existing tokens and reduced-motion behavior. Reject custom gestures that conflict with scroll/back. |
| **Accessibility** | Minimum touch targets; contrast-safe text; visible focus; labels; color not sole cue; reduced motion; screen-reader names and live regions | 44 × 44px effective minimum for every control; 2px `#287B8A` focus ring; 4.5:1 status text pairs; label + icon + non-color state cues; ARIA semantics from the component library; reduced-motion parity | Adapt platform-specific target recommendations (44pt iOS / 48dp Android) to Gall's single project floor of 44px. Reject relying on generic contrast checks that ignore Gall's known problem pairs (`#6DACAA` and `#858995`). |
| **Visual consistency** | Use tokens; consistent icons and stroke style; one style per hierarchy level; avoid mixed visual languages | Existing tokens only; `GCIcons` only (47 inline SVGs, 24px grid, currentColor); consistent stroke and component styling; all screens aligned to the Warm Editorial Health Tech direction | Reject the Skill's default recommendation of Phosphor/Heroicons and other icon libraries; Gall's existing `GCIcons` set wins. Reject generator-suggested palettes, font pairings, and style presets for this established product. |

### 3.2 UI UX Pro Max techniques not adopted

- **Design-system generator output** (new palettes, new font pairings, new style presets, optional density/motion dials) — incompatible with an existing locked design system.
- **Dark-mode parity and dark theme testing** — the current Gall system has no dark theme; adding one would introduce unapproved tokens and surfaces.
- **8dp / Android 48dp target rule** — replaced by the project's 4px token base and 44px minimum.
- **Desktop/web-specific navigation patterns** (breadcrumbs, deep-linking URLs, smooth anchor scroll, landing-page structures) — not relevant to the mobile app flow here.
- **GSAP/animation presets and complex choreography** — Gall motion is quick, functional, token-based, and reduced-motion aware.
- **Generic icon suggestions** — Gall uses the existing `GCIcons` set only.
- **Generic dashboard density or multi-KPI layouts** — conflicts with calm mobile hierarchy and Gall's nutrition scope.

### 3.3 UI UX Pro Max principles retained in the final brief

In short: task-first hierarchy; one primary action; consistent mobile gutters and section rhythm; whitespace as grouping; calm density; native semantic controls; explicit loading/error/disabled feedback; focus restoration; 44px touch targets; contrast-safe pairs; non-color state cues; reduced motion; token/icon consistency; labels on icon-only controls.

---

## 4. Taste Skill — Extracted Principles and Adoption

Taste Skill is primarily oriented toward distinctive frontend/marketing pages. Its page-scale rules (section quotas, large desktop hero type, desktop grids, exotic effects, generated theme palettes) are not appropriate for this mobile health product. Its **craft judgment** was retained and re-scoped to Gall's established system.

### 4.1 Category-by-category analysis

| Required category | What Taste contributes (paraphrased) | What Gall Companion adopts | What is rejected or adapted |
|---|---|---|---|
| **Composition and balance** | One dominant element per composition; everything else steps down clearly; group related content; don't let every block carry equal weight | One focal element per screen/section; a clear step down to supporting blocks; grouping by proximity and alignment; avoid equal-weight card walls; content form should drive composition | Accept as a diagnostic lens, not a new grid. Reject Taste's 12-column/desktop section structures and its fixed "8 sections" page quota. Mobile layouts use Gall tokens. |
| **Typography hierarchy** | Contrast through scale and weight; one size per role; readable measure; avoid all-same-weight text; sentence case and real labels | Use the existing 8-step type scale with obvious role contrast; one dominant headline/number; card/section/body/meta hierarchy; sentence case; keep units with values; avoid long or dense paragraphs | Reject new fonts, giant marketing hero sizes (e.g., 7vw/100px), invented display faces, and desktop `64ch` layout assumptions. Use Display 32/40 as the current product maximum and project scale. |
| **Visual rhythm** | Repeat spacing relationships; vary density; a page/screen should read as a considered sequence, not a repeated template | 4px token rhythm; 32px section gap default; alternate substantial data blocks with quieter open sections; consistent card padding and heading spacing; avoid repeating the same bordered-card pattern for every module | Reject web section-count quotas, scroll-driven storytelling, sticky marketing sections, and arbitrary air tokens (e.g., 144px). Gall's rhythm uses existing spacing tokens. |
| **Whitespace** | Negative space frames content and creates calm; don't fill space with decoration; quiet ground makes the subject legible | Use open sections and spacing before adding borders/wrappers; give the focal block room; empty space separates meaningful groups; don't fill gaps with badges, dividers, or decorative icons | Reject fixed desktop air values and 64ch measures. Reject turning whitespace into an aesthetic of emptiness that hides operational data. Use token-scaled spacing. |
| **Visual focal points** | One thing should be clearly largest/brightest; emphasis should come from scale, contrast, or a single accent; two equal focal points cancel each other | One focal block per screen/region (confirmed intake, hero, primary action, or key scan state); mark importance by placement, scale, and a single Yellow-led moment; reduce competing accents | Reject using color/scale for decoration. Reject the Skill's suggestion to let a single off-scale display word/numeral exceed the system scale unless an approved component token exists. |
| **Color balance** | Let neutral surfaces carry most of the screen; ration accent color; color should mean something; avoid preset neon/violet and decorative color noise | White/light neutral surfaces dominate content; Yellow anchors the focal/brand moment; Teal supports; semantic colors only when true; no decorative gradients/glows; maintain Yellow > Teal > black/gray | Do **not** adopt the literal "one accent color" or "90–95% neutral" formula as a replacement palette rule. Gall has a Yellow-led two-tier brand plus semantic states; the project hierarchy wins. Do not add any new hue. |
| **Detail refinement** | Align edges optically; group labels/values/units together; avoid unnecessary rules, marks, and decoration; check real wording and gaps; polish should feel finished, not decorated | Clean alignment and consistent insets; tabular numerals; keep value/unit/context together; one border or divider only where it clarifies grouping; check 320px wrapping; real labels and state copy; consistent icons and radii | Adapt Taste's "nothing under 13px" to Gall's existing caption token (12px) and component-defined micro-labels; never invent smaller sizes. Reject custom cursors, decorative rules, and arbitrary micro-ornaments. |
| **Premium visual quality** | Premium comes from resolved craft: composition, clarity, typography, spacing, coherent details, not visual effects; no lorem ipsum; test responsive and interactive states | Treat "premium" as a QA result: one clear focal point, consistent token use, crisp hierarchy, real content, every state resolved, clean 320–430 layouts, accessible focus/targets, no visual noise | Reject luxury/editorial tropes that conflict with Gall: oversized display type, dramatic dark sections, glass/glow/gradients, invented photography credits, 3D objects, or a heavy art-direction system. Gall's "premium" is calm, warm, credible, and resolved. |

### 4.2 Taste techniques not adopted

- **Marketing page structure** — 8-section minimum, varied section sculptures, scroll-driven "story" sequences, sticky/pinned composition, and closing CTA patterns. Gall pages are task-first mobile screens, not landing pages.
- **Large display typography and off-scale numerals** — product UI is capped by Gall's Display 32/40 scale; the only "large figure" is the existing Nutrition Summary primary value at Display 32/40.
- **New visual identity generation** — Taste encourages choosing or generating a direction, palette, typography, and distinctive visual device. Gall's direction is already fixed; no new identity or decorative motif should be invented.
- **Desktop grid/measure rules** — 12-column grid, 64ch measure, 1440px composition rules, and adaptive desktop gutters do not apply to the 320–430px mobile brief.
- **Exotic motion/effects** — scroll reveals, parallax, 3D, glow, gradient meshes, grain, and custom cursor behavior conflict with Gall's functional, flat, token-driven motion.
- **Typography outside Gall's stack** — no Google Fonts, no serif, no imported display face, no weight 800.
- **Numeric minimum text sizes as a new rule** — Gall already has caption 12px and component micro-labels (e.g., Dock); do not create a competing global size rule.

### 4.3 Taste principles retained in the final brief

One dominant focal point; scale contrast through the existing type scale; calm rhythm with alternating density; whitespace before wrappers; color rationed to purpose (adapted to Yellow > Teal > black/gray); clean alignment and group integrity; real content over filler; polished empty/loading/error states; responsive check at small size; restraint over decoration.

---

## 5. Conflict Resolution Matrix

| Conflict area | Skill advice | Gall rule / source | Resolution in this context |
|---|---|---|---|
| **Display font** | Taste: choose a distinctive supplied/generated identity face; UI UX: generator font pairings | `tokens.css`: `--font-display` and `--font-body` are SF Pro Text/PingFang SC. User explicitly requires both. `DESIGN.md` mentions a future serif exception with no approved family. | Keep **SF Pro Text + PingFang SC** only. No serif, no new webfont. Record serif as unresolved for future approval only. |
| **Color palette** | UI UX: generate palette/theme; Taste: one accent, neutral-majority palette; avoid preset purple/neon | `DESIGN.md` §3: existing Yellow/Teal/Neutral/Semantic tokens only; Yellow > Teal > black/gray | No new colors; keep existing palette; neutral surfaces carry content; Yellow leads brand area; Teal supports; ink stays typographic. Reject 90–95% neutral / one-accent as replacement rules. |
| **Color hierarchy** | Generic taste: accent appears sparingly; UI UX: active state highlight | Gall: Yellow > Teal > black/gray; Yellow primary, Teal supporting | Adopt "color means something", but enforce Gall's exact three-tier hierarchy. Scan pages use Teal as support, not as the dominant palette. |
| **Icons** | UI UX: Phosphor/Heroicons/vector libraries; consistent stroke | `DESIGN.md` §7 and `GCIcons`: 47 inline SVGs, 24px grid, currentColor, existing set only | Use **GCIcons only**. No emoji, no second icon library, no custom icon style. |
| **Spacing system** | UI UX: 4/8dp; Taste: its own 4–128px rhythm scale | `tokens.css`: 4px base, specific tokens 4–64px; page padding 20/16; section gap 32; Dock 72; target 44 | Use only Gall spacing/layout tokens. Reject alternate scales and arbitrary numeric rules. |
| **Touch targets** | UI UX: 44pt iOS / 48dp Android / 24px web; Taste: 44px on phone | Gall: 44 × 44px minimum effective target everywhere | Keep 44px as the single project floor; never shrink it; small visual controls must extend hit area. |
| **Layout system** | Taste/UI UX: desktop grids, 8-section pages, responsive columns, marketing sections | Gall: mobile-first app pages; single-column flow; 320/390/430; five-item Dock | Use mobile-first Gall layout. Reject desktop landing-page and multi-pane dashboard structures. |
| **Density** | UI UX: calm density; Taste: vary density and let sections breathe | Gall: scannable mobile flow, but business-critical provenance/confirmation must remain visible | Adopt calm density with progressive disclosure; never hide provenance, confirmation state, or Simulation Mode to seem minimal. |
| **Motion** | UI UX: presets/GSAP; Taste: scroll-driven page motion (for expressive pages) | Gall: 120–320ms motion tokens; functional; reduced-motion branch required | Use only Gall motion tokens; motion clarifies state; no decorative, scroll-hijack, or continuous motion beyond loading. |
| **Accessibility** | Both: contrast, targets, labels, focus, keyboard, reduced motion | Gall: exact 44px, 2px focus ring, contrast-safe pairs, ARIA contracts, non-color cues | Adopt both Skills' accessibility emphasis; apply Gall's stricter documented values and component behavior. |
| **Content / copy** | Taste: plain language, real words, no invented claims, no lorem ipsum; UI UX: clear labels/feedback | Gall: calm, specific, evidence-aware; separate candidate/plan/confirmed; no medical overclaims | Adopt. Enforce Gall-specific state labels and disclosure language. |
| **Custom components** | Taste encourages a distinctive visual device/motif; UI UX: composition patterns | Gall: only existing component library and variants; no new visual species | Reject new motifs/components. Exploratory freedom is limited to hidden layout choices within the existing system. |
| **Page structure** | Taste: 8+ sections, landing-page sequence, high-impact hero; UI UX: landing patterns | Gall: task-first mobile Home/Diary/Scan flows defined by Lo-fi; no marketing quota | Reject page quotas. Preserve Lo-fi functional modules and order of primary task. |

---

## 6. Final Adopted Principles (Synthesis)

The final brief adopts these principles, in Gall's own terms:

1. **Task-first hierarchy:** one dominant focal element per screen/region; primary action singular per local decision area.
2. **Mobile-first, safe-area layout:** 390 × 844 reference, 320/390/430 verified, 20px/16px gutters, 32px section rhythm, Dock clearance, no clipped content.
3. **Whitespace as structure:** separate meaningful groups with existing spacing tokens before adding borders or wrappers.
4. **Calm density with disclosure:** keep decisive information visible; move secondary detail below or behind existing disclosure patterns; never hide provenance or safety state.
5. **Compose from existing components:** native semantics, documented variants, no new visual species; cards only for meaningful grouping.
6. **Interaction clarity:** immediate pressed feedback; explicit loading, error, disabled, success, and confirmation states; focus management; no hover-only actions.
7. **Accessibility by default:** 44px targets, visible focus, contrast-safe pairs, labels and ARIA, non-color state cues, reduced motion.
8. **Consistent identity:** SF Pro Text + PingFang SC, existing type scale and weights, only existing colors and tokens.
9. **Color discipline:** Yellow leads, Teal supports, black/gray stays typographic and structural, white/light neutrals carry content.
10. **Craft over decoration:** clear typographic contrast through the existing scale, real content, precise alignment, consistent icons, flat surfaces, no visual noise.
11. **Evidence-aware product truth:** confirmed intake first; AI candidates provisional; planned is not consumed; no target -> no bar; neutral risk; Simulation Mode explicit.
12. **Resolved states and responsive integrity:** every empty/loading/error/pending/confirmed/simulated state designed; layout holds at 320px and with real labels.

---

## 7. Evidence Log and Exclusions

### 7.1 Project assets read or inspected

- `DESIGN.md` (root, v2.0) — full sections 1–16.
- `Component-Usage.md` (root) — visual principles, foundations, Basic/Composition/Business component sections, accessibility baseline, interactions summary, limitations, version history.
- `02-Design-System/tokens/tokens.css` — full token set.
- `02-Design-System/showcase/index.html` — component library source/embedded modules, stale-copy check, metadata.
- `02-Design-System/showcase/showcase.js` and `showcase.css` — component showcase structure and visual examples (not treated as product-page spec).
- `02-Design-System/components/` — `button/button.css`, `basic/basic.css`, `composition/composition.css`, `business/business.css`; `business/business.js` referenced for business behavior.
- `02-Design-System/Component-Usage.md` — compared as an older duplicate; root version used.
- `03-Design-Assets/community-p0-demo/index.html` — Home, Diary, Scan, and related flows inspected.
- `03-Design-Assets/gall-companion-demo 12.10创建，无社区.html` — Home/Diary/Scan flow structure inspected.
- `03-Design-Assets/reference/SuperHi-Reference.md` and `Marco-Component-Reference.md` — inspected as secondary inspiration only.
- `让ai生成demo和导入figma的指令/low-fi-demo-prompt.md` — reviewed for project demo-generation context.
- `.cursor/skills/ui-ux-pro-max/SKILL.md` + `data/ux-guidelines.csv`, `data/app-interface.csv`.
- `.cursor/skills/design-taste-frontend/SKILL.md` + `references/compose.md`, `references/craft.md`, `references/system.md`.

### 7.2 Safety boundary

This preparation round:

- Created only the three files under `ai-design-context/`.
- Did not modify `DESIGN.md`, `Component-Usage.md`, HTML/CSS/JS, the component library, tokens, demos, or archive files.
- Did not delete or overwrite any existing file.
- Did not run Git `reset`, `clean`, or `commit`.
