# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Editor chrome complete: navbar, project sidebar shell, and dialog pattern (feature spec `02-editor`).
- Design system and UI primitives complete (feature spec `01-desing-system`).

## Current Goal

- Choose the next feature unit to build on top of the editor chrome. The editor chrome is not mounted on any route yet.

## Completed

- Next.js boilerplate cleanup: `globals.css` reduced to the Tailwind import, default SVGs removed from `public/`, placeholder `page.tsx` added.
- Feature `01-desing-system`: shadcn/ui configured (`components.json`, style `radix-nova`, base `radix`, CSS variables). Components added in `components/ui/`: Button, Card, Dialog, Input, Tabs, Textarea, ScrollArea. `lucide-react` installed. `lib/utils.ts` exports `cn()`. Dark theme tokens defined in `app/globals.css`. Verified with `tsc --noEmit`, `npm run lint`, `npm run build`, a runtime check of `cn()`, and the built HTML/CSS.
- Feature `02-editor`: `EditorNavbar` (`components/editor/editor-navbar.tsx`) is a 48px (`h-12`) header with left, center, and right sections. The left section holds the sidebar toggle, which shows `PanelLeftOpen` when the sidebar is closed and `PanelLeftClose` when it is open. The center and right sections are empty. `ProjectSidebar` (`components/editor/project-sidebar.tsx`) takes `isOpen` and `onClose`. It is a floating overlay that slides in from the left, with a `Projects` header, shadcn `Tabs` (My Projects, Shared) that each show an empty state, and a full-width `New Project` button. `AppDialog` (`components/shared/app-dialog.tsx`) takes `title`, `description`, `children`, and `footer`, and uses the `rounded-3xl` radius and Ghost AI color tokens. Verified with `npx tsc --noEmit`, `npx eslint --max-warnings 0` on the new folders, and `npm run build`.

## In Progress

- None.

## Next Up

- Add the next planned feature unit here.
- Mount `EditorNavbar` and `ProjectSidebar` on the editor screen once a route is defined. The specs do not define a route yet.
- Connect the `New Project` button to an `AppDialog` once project creation is specified.

## Open Questions

- shadcn components use their own radius classes (`rounded-md`, `rounded-lg`, `rounded-xl`), not the `ui-context.md` scale. `AppDialog` applies `rounded-3xl` through a class override, but other components in `components/ui/` still use shadcn's radius. Decide whether to add app-level wrappers for the rest of the scale or accept shadcn's radius.
- The dialog overlay comes from `components/ui/dialog.tsx` and uses `bg-black/10`. That is lighter than the dark backdrop described in `ui-context.md`. Changing it requires an app-level overlay, because `components/ui/*` must not be edited.
- The `New Project` button has no action. The specs do not define project creation behavior.
- Root `AGENTS.md` shows as deleted in git (tracked file missing from the working tree). Confirm whether it moved to `context/AGENTS.md`.
- `app/layout.tsx` metadata still says "Create Next App".

## Architecture Decisions

- Dark only. Tokens live in `:root, .dark` in `app/globals.css`, and `<html>` has the `dark` class so shadcn's `dark:` variants apply.
- Ghost AI tokens (`--bg-base`, `--text-primary`, etc.) are defined per `context/ui-context.md`. shadcn semantic variables (`--background`, `--primary`, etc.) reference them. Tailwind utilities are mapped in `@theme inline`.
- `cn()` in `lib/utils.ts` re-exports `cn` from the `cn` npm package (maintained by shadcn). Generated components import `cn` from that package directly.
- Icons: `lucide-react` (1.87.0).
- Editor chrome components use `"use client"` because they receive callbacks from a parent. The parent owns the sidebar state.
- `ProjectSidebar` is absolutely positioned inside a positioned parent. Opening it does not change the layout of the page content.
- Shared app-level components live in `components/shared/`. `AppDialog` wraps the shadcn Dialog primitives and leaves `components/ui/*` unchanged.

## Session Notes

- The feature spec says `lucid-react`. The package installed is `lucide-react`, the intended library.
- The shadcn init CLI stopped at an interactive preset prompt on the first attempt. The second run completed without prompts.
- Components under `components/ui/` were not modified after installation, per the spec.
- Read the Next.js server and client boundary guide before writing `02-editor` code. Functions cannot pass from Server Components to Client Components.
- No route renders the editor components yet. Type checks, lint, and build pass, but the slide animation, floating layout, and dialog open and close behavior have not been checked in a browser.

