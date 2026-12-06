# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Auth implemented (feature spec `03-auth`): Clerk provider, sign-in and sign-up pages, route protection, redirects, and user menu. The signed-in flow has not been checked in a browser.
- Editor chrome complete: navbar, project sidebar shell, and dialog pattern (feature spec `02-editor`).
- Design system and UI primitives complete (feature spec `01-desing-system`).

## Current Goal

- Verify feature `03-auth` in a browser with a real account: the sign-in and sign-up forms, the redirect to `/editor` after sign-in, and sign-out from `UserButton`.

## Completed

- Next.js boilerplate cleanup: `globals.css` reduced to the Tailwind import, default SVGs removed from `public/`, placeholder `page.tsx` added.
- Feature `01-desing-system`: shadcn/ui configured (`components.json`, style `radix-nova`, base `radix`, CSS variables). Components added in `components/ui/`: Button, Card, Dialog, Input, Tabs, Textarea, ScrollArea. `lucide-react` installed. `lib/utils.ts` exports `cn()`. Dark theme tokens defined in `app/globals.css`. Verified with `tsc --noEmit`, `npm run lint`, `npm run build`, a runtime check of `cn()`, and the built HTML/CSS.
- Feature `02-editor`: `EditorNavbar` (`components/editor/editor-navbar.tsx`) is a 48px (`h-12`) header with left, center, and right sections. The left section holds the sidebar toggle, which shows `PanelLeftOpen` when the sidebar is closed and `PanelLeftClose` when it is open. The right section holds Clerk's `UserButton`. `ProjectSidebar` (`components/editor/project-sidebar.tsx`) takes `isOpen` and `onClose`. It is a floating overlay that slides in from the left, with a `Projects` header, shadcn `Tabs` (My Projects, Shared) that each show an empty state, and a full-width `New Project` button. `AppDialog` (`components/shared/app-dialog.tsx`) takes `title`, `description`, `children`, and `footer`, and uses the `rounded-3xl` radius and Ghost AI color tokens. Verified with `npx tsc --noEmit`, `npx eslint --max-warnings 0` on the new folders, and `npm run build`.
- `AppDialog` focus fix: on close, focus returns to the element that opened the dialog, because Radix only restores focus to a `DialogTrigger`. Changed in `components/shared/app-dialog.tsx` on `development`, not committed. Verified with `tsc`, ESLint, and `npm run build`. Keyboard behavior has not been checked in a browser.
- Feature `03-auth` (code complete):
  - `ClerkProvider` wraps the root layout with the `dark` theme from `@clerk/ui/themes`. Variables in `lib/clerk-appearance.ts` reference the app's CSS variables.
  - `proxy.ts` at the project root runs `clerkMiddleware` and protects every route except the sign-in and sign-up paths.
  - Sign-in and sign-up pages under `app/(auth)` use a 50/50 two-panel layout on large screens and form only on small screens. The left panel (`components/auth/auth-brand-panel.tsx`) follows the user's reference screenshot: logo square, "Design systems at the speed of thought." headline, description, three features with small icons, and a copyright line. Clerk's social buttons are stacked, full width, and labeled "Continue with ...".
  - `/` redirects authenticated users to `/editor` and sends everyone else to `/sign-in`.
  - `/editor` mounts the editor chrome (`components/editor/editor-workspace.tsx`) with an empty canvas.
  - Verified with `tsc`, ESLint, `npm run build`, and a production server. Unauthenticated requests to `/`, `/editor`, and an unknown route redirect to `/sign-in`. `/sign-in`, `/sign-up`, and `/sign-in/factor-one` return 200. No hardcoded colors in the new files.

## In Progress

- Feature `03-auth`: browser check of the Clerk forms and the signed-in flow. Not verified yet.

## Next Up

- Connect the `New Project` button to an `AppDialog` once project creation is specified.
- Add the next planned feature unit here.

## Open Questions

- `03-auth` says to define public routes with the existing sign-in and sign-up env vars, but `.env.local` only defines `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`. The code reads Clerk's standard `NEXT_PUBLIC_CLERK_SIGN_IN_URL` and `NEXT_PUBLIC_CLERK_SIGN_UP_URL` and falls back to `/sign-in` and `/sign-up`. Confirm whether to add those variables.
- `@clerk/nextjs` and `@clerk/ui` are listed in `package.json` and `package-lock.json`, but the changes are not committed yet.
- shadcn components use their own radius classes (`rounded-md`, `rounded-lg`, `rounded-xl`), not the `ui-context.md` scale. `AppDialog` applies `rounded-3xl` through a class override, but other components in `components/ui/` still use shadcn's radius. Decide whether to add app-level wrappers for the rest of the scale or accept shadcn's radius.
- The dialog overlay comes from `components/ui/dialog.tsx` and uses `bg-black/10`. That is lighter than the dark backdrop described in `ui-context.md`. Changing it requires an app-level overlay, because `components/ui/*` must not be edited.
- The `New Project` button has no action. The specs do not define project creation behavior.
- Root `AGENTS.md` shows as deleted in git (tracked file missing from the working tree). Confirm whether it moved to `context/AGENTS.md`.
- `app/layout.tsx` metadata still says "Create Next App".
- `03-auth` asks for a "short text-only feature list". The auth panel now uses small icons beside each feature, following the user's reference screenshot. Confirm and update the spec if this is the intended design.
- The copyright year in the auth panel is hardcoded as 2026.
- The auth panel uses `rounded-sm` for the logo and icon boxes to match the reference, not `rounded-xl` from the `ui-context.md` scale.

## Architecture Decisions

- Dark only. Tokens live in `:root, .dark` in `app/globals.css`, and `<html>` has the `dark` class so shadcn's `dark:` variants apply.
- Ghost AI tokens (`--bg-base`, `--text-primary`, etc.) are defined per `context/ui-context.md`. shadcn semantic variables (`--background`, `--primary`, etc.) reference them. Tailwind utilities are mapped in `@theme inline`.
- `cn()` in `lib/utils.ts` re-exports `cn` from the `cn` npm package (maintained by shadcn). Generated components import `cn` from that package directly.
- Icons: `lucide-react` (1.87.0).
- Editor chrome components use `"use client"` because they receive callbacks from a parent. The parent owns the sidebar state.
- `ProjectSidebar` is absolutely positioned inside a positioned parent. Opening it does not change the layout of the page content.
- Shared app-level components live in `components/shared/`. `AppDialog` wraps the shadcn Dialog primitives and leaves `components/ui/*` unchanged.
- Auth: route protection is default-deny in `proxy.ts`. Public paths are the sign-in and sign-up paths only. Clerk's appearance lives in `lib/clerk-appearance.ts`, and its variables reference CSS variables, not hex values.
- Clerk text overrides live in `lib/clerk-localization.ts`. Clerk's `colorBorder` is not set, because Clerk derives its translucent borders from `colorNeutral` and a dark border token made outlines invisible.
- Clerk client components and `auth()` read request-time data. Under Cache Components they sit behind `<Suspense>`: the auth layout, the editor page, and the root redirect.

## Session Notes

- The feature spec says `lucid-react`. The package installed is `lucide-react`, the intended library.
- The shadcn init CLI stopped at an interactive preset prompt on the first attempt. The second run completed without prompts.
- Components under `components/ui/` were not modified after installation, per the spec.
- Read the Next.js server and client boundary guide before writing `02-editor` code. Functions cannot pass from Server Components to Client Components.
- No browser check has been done for the editor components (slide animation, floating layout, dialog open and close).
- The sign-in and sign-up pages were checked with headless Chrome screenshots at 1280px, 1920px, and 800px wide. Clerk loads from its CDN, so a short capture budget can show an empty right panel. The signed-in flow has still not been checked.
- `npm install @clerk/ui` printed existing ESLint peer dependency warnings from `eslint-config-next`. The install completed.
- `redirect()` is typed `never`, but TypeScript does not narrow an async component's return type from it. `return redirect(...)` keeps the component typed as valid JSX.
