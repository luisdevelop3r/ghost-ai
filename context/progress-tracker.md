# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Design system and UI primitives complete (feature spec `01-desing-system`).

## Current Goal

- Choose the next feature unit to build on top of the design system.

## Completed

- Next.js boilerplate cleanup: `globals.css` reduced to the Tailwind import, default SVGs removed from `public/`, placeholder `page.tsx` added.
- Feature `01-desing-system`: shadcn/ui configured (`components.json`, style `radix-nova`, base `radix`, CSS variables). Components added in `components/ui/`: Button, Card, Dialog, Input, Tabs, Textarea, ScrollArea. `lucide-react` installed. `lib/utils.ts` exports `cn()`. Dark theme tokens defined in `app/globals.css`. Verified with `tsc --noEmit`, `npm run lint`, `npm run build`, a runtime check of `cn()`, and the built HTML/CSS.

## In Progress

- None.

## Next Up

- Add the next planned feature unit here.

## Open Questions

- shadcn components use their own radius classes (`rounded-md`, `rounded-lg`, `rounded-xl`), not the `ui-context.md` scale (`rounded-xl` inline, `rounded-2xl` cards, `rounded-3xl` modals). Components in `components/ui/` must not be edited, so matching the scale needs app-level wrappers or a decision to accept shadcn's radius.
- Root `AGENTS.md` shows as deleted in git (tracked file missing from the working tree). Confirm whether it moved to `context/AGENTS.md`.
- `app/layout.tsx` metadata still says "Create Next App".

## Architecture Decisions

- Dark only. Tokens live in `:root, .dark` in `app/globals.css`, and `<html>` has the `dark` class so shadcn's `dark:` variants apply.
- Ghost AI tokens (`--bg-base`, `--text-primary`, etc.) are defined per `context/ui-context.md`. shadcn semantic variables (`--background`, `--primary`, etc.) reference them. Tailwind utilities are mapped in `@theme inline`.
- `cn()` in `lib/utils.ts` re-exports `cn` from the `cn` npm package (maintained by shadcn). Generated components import `cn` from that package directly.
- Icons: `lucide-react` (1.87.0).

## Session Notes

- The feature spec says `lucid-react`. The package installed is `lucide-react`, the intended library.
- The shadcn init CLI stopped at an interactive preset prompt on the first attempt. The second run completed without prompts.
- Components under `components/ui/` were not modified after installation, per the spec.
