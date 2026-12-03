# RoadCorp (`theroadcorp.com`)

The Road to Infinity — corporate site for RoadCorp (AveNews, Baylus, Bagaran, Lyóvson.com, Concerned EU).

## Stack

Follows **RoadCorp Standard TypeScript & Web Stack (`v1`)** (`RoadCorp/olympians` `roadcorp/web-stack/`):

- **Runtime:** Node `24.22.3` + `pnpm 12.5.1` via [mise.toml](mise.toml)
- **Framework:** Next.js `16.5.0` (App Router, Turbopack) + React `19.3.1` + TypeScript `6.0.3`
- **Styling & UI:** Tailwind CSS `4.3.5` (CSS-first `@theme inline` tokens in [app/globals.css](app/globals.css)), Overpass & Overpass Mono via `next/font`, shadcn/ui `base-nova` (`@base-ui/react`), `lucide-react`
- **Lint & Format:** Biome `2.6.9` + Ultracite `8.3.2` ([biome.jsonc](biome.jsonc))

## Commands

```bash
mise exec -- pnpm install
mise exec -- pnpm dev        # http://localhost:7001
mise exec -- pnpm check      # pnpm lint && pnpm typecheck
mise exec -- pnpm build
```
