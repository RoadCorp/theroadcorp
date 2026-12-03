# RoadCorp instructions

Use mise and pnpm with the committed versions ([mise.toml](mise.toml), [package.json](package.json)). [biome.jsonc](biome.jsonc) owns formatting and lint rules through its Ultracite preset. Follow the canonical RoadCorp standards in `RoadCorp/olympians` under `roadcorp/web-stack/` ([SPEC.md](../olympians/roadcorp/web-stack/SPEC.md), [DESIGN_SYSTEM.md](../olympians/roadcorp/web-stack/DESIGN_SYSTEM.md), [CODE_STYLE.md](../olympians/roadcorp/web-stack/CODE_STYLE.md)). Do not copy the preset's rule catalog into instruction files.

For website work, use `pnpm dev` (port `7001`); check code with `pnpm check` (`pnpm lint && pnpm typecheck && pnpm run audit && pnpm knip`) and qualify the completed application candidate with `pnpm build`. No test script is configured. Documentation-only edits need formatting and reference checks.

Olympus skills and operations tooling live in the private RoadCorp/olympians repository under `roadcorp/` (Hermes agents were retired fleet-wide on 2026-11-28), and the active plan and task tracker are in the RoadCorp Notion teamspace: inspect their specific contracts when changing them. Host roles: **Artemis** = production (Avenews + Bitcoin Edo), **Athena** = dev & workstation, **Apollo** = remote backups & external liveness. A local edit does not update a running agent or establish runtime health; verify the installed configuration and effects for any requested rollout. Preserve account identity, task ownership, privacy, and recovery behavior.

## Design

- **Tokens:** [app/globals.css](app/globals.css) is the only source (`:root` dark default + `:root[data-theme="light"]`, exposed via `@theme inline`). Style with semantic token utilities; add a token there before using a new colour, and keep raw hex out of components.
- **Type:** Overpass & Overpass Mono through `next/font` (`--font-overpass`, `--font-overpass-mono`).
- **Components:** shadcn/ui on Base UI (`base-nova`, `@base-ui/react`, [components.json](components.json)), icons from `lucide-react`. Add primitives on demand with the shadcn CLI and prune unused ones.
- **Mark:** [components/roadcorp-mark.tsx](components/roadcorp-mark.tsx) is the logo's source geometry; icons (`app/apple-icon.tsx`, `app/icon.svg`, `public/icon-*.png`) and OG image are derived from it. The Raidho rune (`ᚱ`) inside the ring is the mark's heart: never drop or replace it. The wordmark is ROADCORP; in text, write RoadCorp.
- **Assets:** project thumbnails live in `public/projects/<slug>.png|svg` and render through `next/image`. Keep source files and large media out of the repo.
- **AI imagery:** the site uses none. Adding any needs Rafa's approval; it must not depict a real person or imitate a real brand, and the commit records the tool and prompt. Label it visibly when it shows realistic people, places or events (EU AI Act Art. 50).
- **Proof:** visual changes go through the `verify` skill at phone (`375px`) and desktop (`1440px`) width.
