<div align="center">

# Jielv · 界律

**Universal frontend professional knowledge & cross-platform UI/UX design system base for AI agents.**

Bring senior UI/UX restraint, cross-platform terminology precision, and frontend engineering discipline across Web sites, mobile apps, mini-programs, chat interfaces, SaaS, and admin consoles.

[简体中文](./README.md) · **English**

[![License: MIT](https://img.shields.io/badge/License-MIT-0f172a?style=flat-square)](./LICENSE)
[![AI Clients](https://img.shields.io/badge/Clients-Cursor%20%7C%20Windsurf%20%7C%20Claude%20Code%20%7C%20Antigravity%20%7C%20Codex-059669?style=flat-square)](#quick-start--client-installation)
[![Page Archetypes](https://img.shields.io/badge/Page%20Archetypes-9-4f46e5?style=flat-square)](#1-six-core-business-page-archetypes)
[![Audit Gates](https://img.shields.io/badge/Audit%20Gates-42%20Checklist%20%2B%2013%20Lint%20Rules-d97706?style=flat-square)](#automated-design-rules-linter)

[Why This Skill](#why-this-skill) · [Execution Loop](#execution-loop) · [Core Capabilities](#core-capabilities) · [Quick Start](#quick-start--client-installation) · [Automated Linter](#automated-design-rules-linter) · [Repository Structure](#repository-structure--prerequisites)

</div>

> **Jielv** is a **universal frontend knowledge and cross-platform UI/UX design system Skill** covering Web, mobile, mini-program, landing-page, chat, and enterprise interfaces—designed for AI agents and reusable by any other skill. See [Provenance and Attribution](#provenance-and-attribution) for source, license, and maintenance details, and [Legacy migration](#legacy-migration) if you have an older install.

---

## Why This Skill?

AI coding assistants rarely lack the ability to write UI code—what they lack is a systematic layer of **design decision constraints** and **negative selection criteria (`avoidWhen` / `doNot`)**.

| Typical AI-Generated UI Failure | Deterministic Guardrail with This Skill |
| :--- | :--- |
| Arbitrary `Button + Input + Table` dumps without structural or cross-platform consensus | Matches each surface to **Web 10-Piece Anatomy, 6 Core Business Page Archetypes, or mobile/mini-program container rules**, grounded in `glossary.manifest.json` |
| Giant blocking modals just to inspect a table row's details | **Modality ≠ Blocking**: prefers side `Drawer` to preserve list context; reserves `ConfirmDialog` for destructive actions |
| Accidental backdrop clicks silently close half-filled form modals | Enforces `maskClosable={false}` on input/confirmation modals plus dirty-form exit protection |
| Uncoordinated rainbow `Badge` colors with harsh saturated fills | Enforces the **80% Tinted-Background / Dark-Text Badge Rule** across 6 semantic status mappings |
| Heavy `1px solid #000` borders, nested card boxes, clipped drop shadows | **Flat-by-default cards** + **0.5px hairline borders** + **Concentric Radius** ($R_{outer} = R_{inner} + Padding$); shadows reserved for true overlays |
| Hardcoded `w-20` buttons break under localization; jittery numeric columns | **Short-word expansion protection**, diacritic-safe `line-height >= 1.5`, RTL logical properties, and right-aligned `tabular-nums` |

This repository turns cross-platform UI/UX craft, UI terminology, accessibility, internationalization, and frontend engineering guardrails into a **progressive-disclosure knowledge base, machine-readable component and glossary contracts, native templates for four frameworks, and a zero-dependency Python linter** for Cursor, Windsurf, Claude Code, Google Antigravity, Codex, and general LLMs.

---

## Execution Loop

Whenever an AI agent designs, builds, or reviews any frontend interface, it uses the **Progressive Disclosure Router** in [`SKILL.md`](./skills/jielv/SKILL.md) *(ZH)* to load only the relevant manuals and follows the 6-step workflow:

```mermaid
flowchart LR
    S1["1. Mode & Glossary<br/>Mode A-E / Parts"] --> S2["2. Wireframe & Archetype<br/>Frequency / Templates"]
    S2 --> S3["3. Apply AvoidWhen<br/>7 Negative Criteria"]
    S3 --> S4["4. Controls & Box Model<br/>6 States / Safe Box / Motion"]
    S4 --> S5["5. Engineering & i18n<br/>DOM / a11y / Security"]
    S5 --> S6["6. Subtract & Verify<br/>48 Gates + Probe + Linter"]
```

---

## Core Capabilities

### 1. Six Core Business Page Archetypes

Bridges the gap between isolated component documentation and full-page enterprise composition (see [`references/05-page-templates-and-archetypes.md`](./skills/jielv/references/05-page-templates-and-archetypes.md) *(ZH)*):

| Page Archetype (`pageArchetypes`) | Key Layout & Interaction Rules | Reference Template |
| :--- | :--- | :--- |
| **Query List Page** (`QueryTableListPage`) | Standalone `PageHeader`, 3-state `FilterPanel` with anti-stall query triggers, isolated horizontal table scroll, floating `BulkActionBar`, side-drawer quick edit | [React](./skills/jielv/templates/list-page-template.tsx) · [Vue](./skills/jielv/templates/vue/list-page-template.vue) · [Angular](./skills/jielv/templates/angular/list-page-template.component.ts) · [Svelte](./skills/jielv/templates/svelte/list-page-template.svelte) |
| **Sectioned Form Page** (`SectionedFormPage`) | Top-aligned labels, semantic card grouping, on-blur validation, unsaved dirty-state exit guard | [React](./skills/jielv/templates/form-page-template.tsx) · [Vue](./skills/jielv/templates/vue/form-page-template.vue) · [Angular](./skills/jielv/templates/angular/form-page-template.component.ts) · [Svelte](./skills/jielv/templates/svelte/form-page-template.svelte) |
| **Standard Detail Page** (`StandardDetailPage`) | `DetailHeader`, 4-tier proximity `DescriptionGrid`, collaborative `Tabs`, and audit timeline | [React](./skills/jielv/templates/detail-page-template.tsx) · [Vue](./skills/jielv/templates/vue/detail-page-template.vue) · [Angular](./skills/jielv/templates/angular/detail-page-template.component.ts) · [Svelte](./skills/jielv/templates/svelte/detail-page-template.svelte) |
| **Metric Dashboard Workbench** (`MetricDashboardWorkbench`) | 3–4 core KPI cards (trend arrows + sparklines), cross-filtering & breadcrumb drill-down, data freshness & metric formulas, `tabular-nums` | [React](./skills/jielv/templates/dashboard-page-template.tsx) · [Vue](./skills/jielv/templates/vue/dashboard-page-template.vue) · [Angular](./skills/jielv/templates/angular/dashboard-page-template.component.ts) · [Svelte](./skills/jielv/templates/svelte/dashboard-page-template.svelte) |
| **System Settings Page** (`SystemSettingsPage`) | Clear split between instant self-service toggles (`Switch`) and explicit form submission (`Checkbox` + Save) | Spec in `references/05` |
| **Exception & Result Page** (`ExceptionResultPage`) | Complete 5-state coverage (Ideal / Empty / Loading / Error / Restricted) and structured 403 / 404 / 500 pages | Spec in `references/05` |

### 2. Seven Negative Component Criteria (`avoidWhen`)

> **"Professional UI isn't defined by knowing what you can use—it's defined by knowing what you must not use."**

Encoded in [`references/06-component-priority-and-anti-patterns.md`](./skills/jielv/references/06-component-priority-and-anti-patterns.md) *(ZH)* and [`components.manifest.json`](./skills/jielv/components.manifest.json):

| Criterion | Anti-Pattern (Avoid) | Recommended Alternative |
| :--- | :--- | :--- |
| **1. Volume Mismatch** | 2–4 options stuffed into a `Select`; multi-screen forms jammed into a `Modal` | Use inline `Radio` for `< 5` options; move long forms to a `Drawer` or dedicated Form Page |
| **2. Frequency Mismatch** | Full-screen blocking `Modal` for high-frequency inline row actions | Use lightweight `Popconfirm` to preserve pointer flow |
| **3. Duration Thresholds** | Skeleton flash for `< 1s` loads; endless spinner for `> 10s` jobs | Render directly `< 1s`; button spinner for `1–3s`; measured progress or the current stage + cancel/background exit for `> 10s` |
| **4. Importance Mismatch** | Hiding critical errors inside a `Tooltip`; popping a modal for inline field errors | Keep critical states visible; place field errors directly beneath inputs; require `ConfirmDialog` for destructive actions |
| **5. Semantic Mismatch** | In-place state mutations built as `<a>`; deferred form flags built as `Switch` | Use `Button` for actions and links for navigation; `Switch` for immediate toggles, `Checkbox` for form submission |
| **6. Broken Structure Assumptions** | Splitting side-by-side comparison data into `Tabs`; putting skeletons on dynamic-height feeds | Lay comparable data out vertically; use localized spinners for variable-height blocks |
| **7. Heavy Input Burden** | Forcing manual typing for high-friction identifiers (IDs, tax numbers, invoices) | Prefer OCR extraction or smart clipboard parsing whenever available |

### 3. Visual Craft & Non-Negotiable Hard Gates

- **0.5px Hairline Borders & Flat-by-Default Cards**: Standard content cards stay flat and separated by subtle translucent borders (e.g., `border-slate-200/70`), with no decorative button glows, gratuitous glassmorphism, or nested cards-in-cards. Drop shadows are reserved for true elevated overlays (`Modal` / `Popover` / `Drawer`).
- **Concentric / Continuous Curvature Radius, Optical Balance & Spring Physics**: Enforce $R_{outer} = R_{inner} + Padding$ with progressive enhancement to `corner-shape: squircle` / `.continuous`; anchor modal dialogs at the **38.2% vertical golden ratio**; use spring physics (`dampingRatio = 1` default, velocity preservation, rubber-band bounce, and `prefers-reduced-motion` fallback) for gesture-driven and spatial transitions.
- **Single Primary Action & Neutral Approvals**: Never place more than **1 Primary button** in any independent action zone. Serious binary decisions (e.g., Approve / Reject) use equal-weight secondary styles with zero visual nudging.
- **80% Tinted-Background / Dark-Text Badges**: Soft tinted backgrounds paired with high-contrast text across 6 semantic business states—always accompanied by clear labels.
- **Complete 6-State Buttons**: Every interactive button covers `Default`, `Hover`, `Active`, `Disabled`, **`Loading` (spinner + double-submit lock)**, and **`Focus-visible` (accessible keyboard focus ring; never bare `outline-none`)**.

### 4. Global i18n & Typographic Craftsmanship

- **Short-Word Expansion Guard**: Short UI strings often expand 2–3x in European languages (DE/NL/FR). Never hardcode fixed button widths like `w-20`; use elastic padding (`min-w` + `px-4` or `flex-1`) and prefer **Top-Label forms** for internationalized apps.
- **Diacritic-Safe Line Height**: Languages like Thai, Vietnamese, and Arabic stack tall diacritics above and below baselines. Maintain `line-height >= 1.5` and avoid careless `overflow: hidden` clipping on single-line text.
- **RTL Logical Properties & 5 Mandatory LTR Exceptions**: Use CSS logical properties (`ms-` / `me-` / `ps-` / `pe-`) for RTL mirroring, while keeping **media progress bars, volume sliders, phone numbers, code blocks, and pure numbers/formulas** strictly LTR.
- **Tabular Numerals & Balanced Wrapping**: Enforce `font-variant-numeric: tabular-nums` on KPIs and table figures to eliminate horizontal jitter; apply `text-wrap: balance` on key headings; lighten font weight one step in dark mode to counter halation.

### 5. Anti-AI Slop Minimalism & UX × DX × AX Synergy

- **Linear / Apple Notes Benchmark**: Simple purpose, simple architecture, simple design, simple implementation. Strip redundant filler subtitles and decorative eyebrows so layout hierarchy speaks for itself; tuck low-frequency help into `Tooltip` or `Alert`.
- **Single Accent, Style Restraint & 4px Symmetrical Grid**: Limit each page to one brand accent and $\le 4$ type sizes; ban ALL-CAPS subheadings and italic body copy, reserving `font-mono` for numbers and code; centralize colors and radii as global Design Tokens; keep all spacing on a 4px grid with symmetrical nested padding.
- **AI Collaboration Anti-Drift & 3-Blade Debugging Protocol (AX)**: Ground generation in externalized contracts (`components.manifest.json`, `glossary.manifest.json`, reference specs, and templates) rather than conversational repetition; reset with 3 structurally distinct variants if visual tweaks stall past 3 rounds; open a fresh window past 5 repair rounds and supply measured DevTools geometry (`getBoundingClientRect` / `getComputedStyle`) instead of vague adjectives.

### 6. Form Semantics, Optical Detail & Semantic Regions (EP25/27/28/29/30/32)

- **Separate Switch / Checkbox / Radio (EP25)**: Use `Switch` for changes that take effect immediately, never inside a long form that requires an explicit save, and phrase labels positively. Use `Checkbox` for multi-select or acknowledgement, starting unchecked and supporting `indeterminate`. Use `Radio` for two or more mutually exclusive choices with a sensible default and an explicit “Not needed” option where appropriate.
- **Three Optical-Alignment Fixes (EP27)**: Center play triangles by their visual weight, compensate for mixed circular and square geometry, and use CSS `text-box: trim-both cap alphabetic` to remove excess space around button labels.
- **Dark Mode & Shadow Constraints (EP28/29)**: Replace pure black backgrounds with dark gray, make nearer surfaces lighter, use separately tuned dark semantic colors with contrast $\ge 4.5:1$, and dim white-backed imagery. Overlay shadows use a single top light source: X=0, Y>0, Blur > Y, Spread $\le 0$, and no more than 20% black opacity per layer.
- **Semantic Regions & Loading Boundaries (EP30/32)**: Align common web and product regions with their HTML semantic elements. Use page-level skeletons and local spinners, show no loader before `1s`, show progress and cancellation after `10s`, and never leave an empty state as an unexplained blank surface.

### 7. Cross-Platform UI Glossary, Surface Mode Routing & Engineering Essentials

- **Surface Mode Profiles & Feedback Compiler (`design-dna.manifest.json`)**: Classifies every interface upfront into `Mode A (Workstation)`, `Mode B (Fogg Conversion)`, `Mode C (Content/IoT Control Home)`, `Mode D (AI Assistant)`, or `Mode E (Brand Editorial/Tickets)`, decoupling invariant structural discipline from surface Theme DNA while translating colloquial critique into deterministic edits.
- **Cross-Platform UI Terminology (`glossary.manifest.json` + `references/08`)**: Maps colloquial descriptions to canonical UI parts and platform guardrails—covering **Typing Indicator**, **Context Menu**, **Section Index**, mini-program **Capsule Button**, feed/mobile patterns (**Skeleton**, **Pull to Refresh**, **Tabs**, **Tab Bar**, **Page Control**, **Empty State**, **Touch Target**), plus AI-native & choreography patterns (**Prompt Chips**, **Shared Element Transition**, **Structured Insight Card**, **Compact Ranking List**).
- **Box Model Capacity, Subtraction Budget & Multimodal Probe (`references/01`, `02`, `05`, `09`)**: Sizes text boxes by `line-height` and inputs by character capacity, constrains icons to 3-tier Safe Boxes without system Emoji icons, enforces a post-draft Subtraction Pass ($\le 2$ focal targets, $\le 10\%$ accent area), and adds multimodal verification probes (3-second squint check, above-the-fold placement, gradient contrast sampling, and extreme i18n stress tests) alongside semantic DOM, `overflow`/`sticky`/stacking/Flex `min-w-0`, async locking, CLS, WCAG 2.1 AA, and XSS/zero-secret security baselines.

---

## Quick Start & Client Installation

> [!IMPORTANT]
> **Pasting a prompt into chat does not install the Skill package or its reference files.** Install the complete bundle before invoking it in your client.

### Install with a CLI for Codex and Claude Code

Run these commands from the consuming project's Git root. Pick one installer and check the destination for an existing skill of the same name.

- **`npx skills`** requires Node.js 22.20 or newer. It can install complete copies for both clients with `--copy --yes`, which replaces any same-name directory and its local files. Run this whole block for a first install. For a single client, keep only its path in the check and its name in `--agent`.

  ```sh
  (
    set -eu
    for skill_dir in .agents/skills/jielv .claude/skills/jielv; do
      if [ -e "$skill_dir" ] || [ -L "$skill_dir" ]; then
        printf 'Skill path already exists at %s. See Update and remove.\n' "$skill_dir" >&2
        exit 1
      fi
    done
    npx --yes skills@1.10.0 add DavidHLP/Jielv --skill jielv \
      --agent codex claude-code --copy --yes
  )
  ```

- **`gh skill`** is a GitHub CLI preview feature. Use a version that includes it, such as 2.106.0, and check your login with `gh auth status`. Select one client per command.

  ```sh
  gh skill install DavidHLP/Jielv jielv --agent codex --scope project
  gh skill install DavidHLP/Jielv jielv --agent claude-code --scope project
  ```

| Client | Project path | Default user path |
| :--- | :--- | :--- |
| Codex | `.agents/skills/jielv` | `~/.agents/skills/jielv` |
| Claude Code | `.claude/skills/jielv` | `~/.claude/skills/jielv` |

Project installs are scoped to the project. To use the skill across projects with `npx skills`, use the user paths from the table in the check above and add `--global` to the install command. If `CLAUDE_CONFIG_DIR` is set, check for `skills/jielv` under that directory. With `gh skill install`, pass `--scope user`.

#### Pin a revision

Replace `YOUR_COMMIT_SHA` with a public commit SHA that contains [`skills/jielv/`](./skills/jielv). Without a pin, `npx skills` uses the default branch. `gh skill` prefers the latest GitHub Release tag and falls back to the default branch when there is no release. Pin a candidate revision while it is outside those default sources.

With `npx skills`, replace `DavidHLP/Jielv` in the first-install block with `'DavidHLP/Jielv#YOUR_COMMIT_SHA'` and keep the path check. With `gh skill`, use this command.

```sh
gh skill install DavidHLP/Jielv jielv --pin YOUR_COMMIT_SHA --agent codex --scope project
```

In GitHub CLI 2.106.0, `--pin` persists the pin. Appending `@SHA` to the skill name selects the version for that install and still allows later updates. Run `gh skill list --agent codex --scope project --json skillName,version,pinned` to confirm that `version` is the selected SHA and `pinned` is `true`.

#### Verify the files and load the skill

Start a new session in the consuming project. In Codex, type `$` and select `jielv`. In Claude Code, enter `/jielv`. Ask the client to read `references/05-page-templates-and-archetypes.md` from the installed skill and choose a template for a customer contracts list. To check the files and installed audit with Python 3, use the following commands. Change `.agents` to `.claude` for a Claude Code project install.

```sh
(
  set -eu
  skill_dir="$PWD/.agents/skills/jielv"
  test -f "$skill_dir/SKILL.md"
  test -f "$skill_dir/references/05-page-templates-and-archetypes.md"
  test -f "$skill_dir/references/08-cross-platform-ui-terminology.md"
  test -f "$skill_dir/references/09-frontend-engineering-essentials.md"
  test -f "$skill_dir/templates/list-page-template.tsx"
  test -f "$skill_dir/templates/vue/list-page-template.vue"
  test -f "$skill_dir/templates/angular/list-page-template.component.ts"
  test -f "$skill_dir/templates/svelte/list-page-template.svelte"
  python3 -m json.tool "$skill_dir/components.manifest.json" >/dev/null
  python3 -m json.tool "$skill_dir/glossary.manifest.json" >/dev/null
  sample=$(mktemp -d)
  trap 'rm -r -- "$sample"' EXIT
  printf '<main />\n' > "$sample/clean.tsx"
  printf '<div className="border-black" />\n' > "$sample/violation.tsx"
  python3 "$skill_dir/scripts/audit-design-rules.py" "$sample/clean.tsx"
  if python3 "$skill_dir/scripts/audit-design-rules.py" "$sample/violation.tsx"; then
    exit 1
  else
    test "$?" -eq 1
  fi
)
```

The clean sample should exit `0`. The violation should report `DS-001` and exit `1`.

#### Update and remove

- **`npx skills`** An update can replace an entire same-name directory, including local files in both the Codex and Claude Code copies. Back up your files before upgrading.

  1. Copy each existing skill directory in the chosen scope to a separate new folder outside client search paths, for example `~/jielv-backup/codex/` and `~/jielv-backup/claude-code/`. Back up any other client copies too. If a skill directory is a symlink, copy the directory it points to. Verify that the backups include your edits and extra files.
  2. For an install tracking the default branch, run `npx --yes skills@1.10.0 update jielv --project --yes` from the consuming project root. To switch a SHA pin, move the old installs out of the client search paths and run the guarded install above with the new SHA.
  3. Check the updated files, then restore your custom files or merge your local edits individually from the backups.

  Remove a project install with `npx --yes skills@1.10.0 remove jielv --yes`. For user scope, replace `--project` with `--global` when updating and add `--global` when removing.
- **`gh skill`** Run `gh skill update jielv --dir .agents/skills --dry-run` to check for updates, then drop `--dry-run` and confirm in an interactive terminal. Use `.claude/skills` for Claude Code or the corresponding user-level parent directory above. Updates skip pins by default. Pass `--unpin` to drop the pin. To switch pins, rerun the install with `--pin` and the new SHA, then confirm the overwrite. With 2.106.0, run `gh skill list --scope project` (or `--scope user`), then delete the listed `jielv` directory you want to remove.

#### Legacy migration

For a first install, use the commands above. If you have `b-end-design-system` installed, migrate each client and installation scope separately.

1. Back up the legacy skill directory, edited rules, and extra files outside the client’s search paths. For a symlink, back up the contents of its target.
2. Keep the old install while installing `jielv` as described above. If the destination already exists, follow [Update and remove](#update-and-remove). Merge your customizations individually and update project invocations, paths, and rule references.
3. Start a new session, invoke `jielv` explicitly, and ask the client to read a bundled reference and template. If you use the optional Cursor rule, also verify `.cursor/rules/jielv.mdc`.
4. Once verified, use the original installer to remove the old entry in that scope, or move the manually installed directory and legacy Cursor rule out of the search paths to avoid duplicate discovery. You can keep a separate source checkout.

### Supported AI Clients

Follow your client's guide to copy the complete bundle manually.

*(Installation guides in `docs/` are currently authored in Chinese.)*

| Client | Installation Guide | Notes |
| :--- | :--- | :--- |
| **Cursor** | [`docs/install-cursor.md`](./docs/install-cursor.md) *(ZH)* | Installs full bundle to `.cursor/skills/` with an optional modern `.mdc` rule; `.cursorrules` alone only provides slim rules |
| **Windsurf (Cascade)** | [`docs/install-windsurf.md`](./docs/install-windsurf.md) *(ZH)* | Installs the full workspace bundle while preserving existing rules |
| **Claude Code** | [`docs/install-claude-code.md`](./docs/install-claude-code.md) *(ZH)* | Copies the full Skill bundle into Claude Code's local discovery directory without overwriting existing configs |
| **Google Antigravity** | [`docs/install-antigravity.md`](./docs/install-antigravity.md) *(ZH)* | Workspace installation workflow for Antigravity App, CLI, and IDE |
| **Codex** | [`docs/install-codex.md`](./docs/install-codex.md) *(ZH)* | Copies the full Skill bundle into Codex's local discovery directory |

Once installed, invoke the Skill in your client's chat window (this is a chat prompt, not a shell command):

```text
Follow the jielv skill strictly and build a Customer Contract Management list page.
```

### Universal System Prompt (Any LLM)

For general web chat tools (ChatGPT, Claude, DeepSeek, Kimi, etc.) without local skill installation, paste the condensed guardrail prompt below:

<details>
<summary>Expand Universal Prompt</summary>

```markdown
Act as a Principal Frontend Architect and Cross-Platform UI/UX Designer.
For all frontend interface design and code generation (Web, mobile, mini-program, landing pages, and admin consoles), strictly enforce these universal guardrails:
1. Terminology & Structure: Use canonical UI part names and semantic HTML (`<header>`/`<nav>`/`<main>`/`<footer>`, Hero/CTA, Typing Indicator, Context Menu, Section Index, Capsule Button, Skeleton, Pull to Refresh, Tabs/Tab Bar, Page Control, Empty State); choose the matching structure (Web 10-Piece Anatomy, 6 Core Business Archetypes, or mobile/mini-program container rules).
2. Overlays, Discoverability & Safety: Prefer a side Drawer for viewing details and light edits; cap mobile Bottom Sheets at 30%/60%/80%. Never make Context Menu the sole entry point for an action. Reserve ConfirmDialog for destructive actions, and always set `maskClosable={false}` on forms and confirmation modals.
3. Controls, Cross-Platform Touch & States: Maximum 1 Primary button per action zone; keep Approve/Reject neutral; implement all 6 button states including Loading (double-submit lock) and accessible Focus-visible rings; separate Switch (instant, no save-form), Checkbox (`<label>` + `indeterminate`), and Radio (default selected). Never pair a right-edge Section Index with trailing row chevrons; reserve top-right mini-program Capsule Button space and keep adjacent buttons clear; keep Typing Indicator completely hidden when idle; keep top-level Tab Bar persistently visible (distinct from in-page Tabs), switch Page Control to numeric pagination past ~10 pages, and rely on automatic updates first with Pull to Refresh as an auxiliary control.
4. Visual Craft, i18n & Engineering Security: Keep standard cards flat with 0.5px borders and concentric radius; dark mode uses dark gray (not pure black) with lighter elevated surfaces; never hardcode fixed button widths; maintain `line-height >= 1.5` and `tabular-nums`; separate `<button>` actions from `<a>` links with explicit `type="button"` inside forms; prevent unsanitized XSS, add `rel="noopener noreferrer"` on external tabs, and never hardcode secrets in frontend code.
```

</details>

---

## Automated Design Rules Linter

This repository includes a zero-dependency Python 3 linter ([`scripts/audit-design-rules.py`](./skills/jielv/scripts/audit-design-rules.py)) that scans `.tsx`, `.jsx`, `.vue`, `.svelte`, and `.html` files for common violations. It also scans static backtick templates in Angular `.component.ts` files with an unaliased `@Component` decorator.

Following [`SKILL.md`](./skills/jielv/SKILL.md#自动化校验脚本-lint-script), run the script using absolute paths to both the installed Skill directory and your target source code:

```bash
python3 "/absolute/path/to/jielv/scripts/audit-design-rules.py" "/absolute/path/to/your/project"
```

> Recursive directory scans do not traverse symlinked directories; pass symlink targets explicitly if needed. Regex linting only checks the implemented rules below and does not replace the full 48-item manual audit checklist in [`references/07-design-system-audit-checklist.md`](./skills/jielv/references/07-design-system-audit-checklist.md).

**Exit Codes**:

| Exit Code | Meaning |
| :---: | :--- |
| `0` | Supported source files were scanned with zero violations across implemented rules |
| `1` | One or more violations detected (including `WARNING`), or a file read / directory scan error occurred |
| `2` | Target path does not exist, file type is unsupported, or no supported source files were found |

<details>
<summary>View all 13 built-in lint rules (DS-001 to DS-013)</summary>

| Rule ID | Severity | What It Catches |
| :---: | :---: | :--- |
| `DS-001` | `WARNING` | Heavy black borders & hardcoded pure black (`border-black`, `border-[#000]`, and `1px solid #000`) |
| `DS-002` | `ERROR` | Destructive actions faked by styling a `primary` button red instead of `variant="danger"` |
| `DS-003` | `ERROR` | `Dialog` / `Modal` / `ConfirmDialog` allowing backdrop dismissal via `maskClosable={true}` or bare JSX `maskClosable` |
| `DS-004` | `WARNING` | Redundant filler/placeholder copy in cards and forms |
| `DS-005` | `WARNING` | Recognizable currency, numeric, or fixed-format timestamp columns missing right alignment or tabular numerals |
| `DS-006` | `WARNING` | Fixed pixel widths on buttons (`w-16`, `w-20`, `w-24`, etc.) vulnerable to i18n text expansion |
| `DS-007` | `WARNING` | Tight line-heights (`leading-none`, `leading-tight`, `leading-[1]`, or `line-height: 1`) that clip diacritics |
| `DS-008` | `WARNING` | Heavy drop shadows (`shadow-lg`, `shadow-xl`, `shadow-2xl`) on standard flat content cards |
| `DS-009` | `WARNING` | Bare `outline-none` on interactive controls without a replacement `focus-visible:ring` |
| `DS-010` | `WARNING` | Pure-black RGB shadow layers above 20% opacity in CSS, React `boxShadow`, or Tailwind arbitrary values |
| `DS-011` | `WARNING` | Pure-black backgrounds used in dark mode, reducing depth and shadow visibility |
| `DS-012` | `WARNING` | System Emoji characters embedded as functional icons inside buttons, links, or tab controls |
| `DS-013` | `WARNING` | Single-line text inputs hardcoded to overly narrow fixed pixel widths (e.g., `w-16`) ignoring character capacity |

</details>

---

## Repository Structure & Prerequisites

```text
jielv/
├── README.md                                 # Simplified Chinese README
├── README.en.md                              # English README (this file)
├── CONTRIBUTING.md                           # Contribution workflow, local checks & rule syncing (ZH)
├── LICENSE                                   # MIT License
├── .cursorrules                              # Slim rules entry for Cursor
├── .windsurfrules                            # Slim rules entry for Windsurf
│
├── docs/                                     # Client installation guides (ZH)
│   ├── install-cursor.md
│   ├── install-windsurf.md
│   ├── install-claude-code.md
│   ├── install-manual.md                     # Shared manual copy steps for Codex and Claude Code
│   ├── install-antigravity.md
│   └── install-codex.md
│
├── integrations/
│   └── cursor/
│       └── jielv.mdc                         # Optional modern Cursor .mdc rule
│
├── scripts/                                  # Regression tests and fixtures
│
└── skills/jielv/                             # Self-contained installable universal frontend base
    ├── SKILL.md                                  # Progressive-disclosure router, 6-step workflow & guardrails (ZH)
    ├── LICENSE
    ├── components.manifest.json                  # Machine-readable component contract & avoidWhen rules
    ├── design-dna.manifest.json                  # Surface modes (Mode A-E), Theme DNA IR & feedback compiler
    ├── glossary.manifest.json                    # Machine-readable cross-platform UI parts & alias dictionary
    ├── references/                               # Modular deep-dive specifications loaded on demand (ZH)
    │   ├── 01-design-tokens-and-foundations.md   # Color, dark mode, 0.5px borders, squircle, optical, spring motion & typography
    │   ├── 02-primitive-components.md            # Button 6 states & hierarchy, Badge/red-dot rules, inputs & mobile touch targets
    │   ├── 03-overlays-dialog-drawer.md          # Modality decoupling, Modal vs Drawer vs Bottom Sheet decision tree
    │   ├── 04-composite-components.md            # DataGrid alignment & scroll isolation, FilterPanel, 5 states
    │   ├── 05-page-templates-and-archetypes.md   # 6 business page archetypes, query/dashboard loop & Web 10-piece anatomy
    │   ├── 06-component-priority-and-anti-patterns.md # 7 negative criteria, anti-patterns & i18n/RTL redlines
    │   ├── 07-design-system-audit-checklist.md   # 48-item visual, box-model, mode, AI UI, topology, i18n, a11y & engineering checklist
    │   ├── 08-cross-platform-ui-terminology.md   # Chat/mini-program/feed & mobile UI parts, touch targets & Web 10-piece glossary
    │   └── 09-frontend-engineering-essentials.md # Semantic DOM, overflow/sticky/stacking/min-w-0, async, CLS, WCAG, security & AX
    ├── templates/                                # React, Vue, Angular, Svelte templates & standalone palette spec
    │   ├── README.md                             # Host app prerequisites & integration notes (ZH)
    │   ├── gradient-palettes/                    # Standalone pure-CSS color spec (20 textured + 10 Japanese UI gradients)
    │   │   ├── gradient-palettes.css             # 30 gradient & color-stop CSS variables (no component coupling)
    │   │   └── index.html                        # Zero-dependency standalone preview template
    │   ├── list-page-template.tsx                # Query table + bulk action bar + edit drawer + delete confirm
    │   ├── form-page-template.tsx                # Top-aligned labels + semantic groups + dirty-state guard
    │   ├── detail-page-template.tsx              # DetailHeader + DescriptionGrid + Tabs + audit timeline
    │   ├── dashboard-page-template.tsx           # Workbench greeting + 4 KPI cards + native bar chart
    │   ├── vue/
    │   ├── angular/
    │   └── svelte/
    └── scripts/
        └── audit-design-rules.py                 # Zero-dependency Python 3 design-rules linter
```

### Prerequisites

- **Native page templates**. Configure Tailwind CSS to scan the copied TypeScript component. Install `lucide-react` for React, `@lucide/vue` for Vue 3, `@lucide/angular` for Angular, or `@lucide/svelte` for Svelte 5. React and Angular expose named components. Vue and Svelte use default imports. [Template guide](./skills/jielv/templates/README.md) *(ZH)*.
- **Standalone gradient color spec (`templates/gradient-palettes/`)**: Zero-dependency CSS custom properties and static HTML preview covering 20 textured gradients and 10 Japanese-inspired UI gradients, decoupled from all business page templates.
- **Automated Linter (`skills/jielv/scripts/`)**: Requires Python 3 only (standard library, zero `pip` packages).

---

## Provenance and Attribution

Jielv is an independent fork of [Ludi-Herry/b-end-design-system-skill](https://github.com/Ludi-Herry/b-end-design-system-skill), maintained at [DavidHLP/Jielv](https://github.com/DavidHLP/Jielv). Upstream specifications, templates, and audit tooling remain the copyright of their original authors. The original copyright notice is preserved in [LICENSE](./LICENSE), and this project continues to be distributed under the [MIT License](./LICENSE).

For issues shared with the original project, see the [upstream issue tracker](https://github.com/Ludi-Herry/b-end-design-system-skill/issues).

## Contributing & License

Issues and Pull Requests are welcome—especially new cross-platform UI parts, real-world anti-patterns, component recipes, template improvements, and linter rules.

- Please read [`CONTRIBUTING.md`](./CONTRIBUTING.md) *(ZH)* before submitting changes for local verification commands, cross-asset synchronization rules, and Issue/PR guidelines.
- Released under the [MIT License](./LICENSE). Free for personal study, internal team standards, and commercial projects. See [Provenance and Attribution](#provenance-and-attribution) for source and copyright details.
