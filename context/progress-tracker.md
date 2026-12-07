# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Project dialogs and sidebar actions written (feature spec `04-project-dialogs`): the `/editor` home, Create, Rename, and Delete dialogs, owner-only sidebar actions, a mobile scrim, and the dialog hook. Mock data only. Checked with `tsc`, ESLint, and in a browser (Chrome, 1280px and 390px wide). The browser check found near-black input text, now fixed by renaming the Tailwind alias `base` to `page`. The changes are committed in `52edda0` and pushed to `origin/development`. `npm run build` was not run.
- Auth implemented (feature spec `03-auth`): Clerk provider, sign-in and sign-up pages, route protection, redirects, and user menu. In a browser, an unauthenticated `/editor` redirected to `/sign-in`, and after sign-in `/editor` loaded with the user menu. The sign-up form, the redirect right after sign-in, and sign-out have not been checked.
- Editor chrome complete: navbar, project sidebar shell, and dialog pattern (feature spec `02-editor`).
- Design system and UI primitives complete (feature spec `01-desing-system`).

## Current Goal

- Run `npm run build` for feature `04-project-dialogs`. The browser check is done (see Completed).
- Finish the browser check of feature `03-auth`: the sign-up form, the redirect to `/editor` right after sign-in, and sign-out from `UserButton`.

## Completed

- Next.js boilerplate cleanup: `globals.css` reduced to the Tailwind import, default SVGs removed from `public/`, placeholder `page.tsx` added.
- Feature `01-desing-system`: shadcn/ui configured (`components.json`, style `radix-nova`, base `radix`, CSS variables). Components added in `components/ui/`: Button, Card, Dialog, Input, Tabs, Textarea, ScrollArea. `lucide-react` installed. `lib/utils.ts` exports `cn()`. Dark theme tokens defined in `app/globals.css`. Verified with `tsc --noEmit`, `npm run lint`, `npm run build`, a runtime check of `cn()`, and the built HTML/CSS.
- Feature `02-editor`: `EditorNavbar` (`components/editor/editor-navbar.tsx`) is a 48px (`h-12`) header with left, center, and right sections. The left section holds the sidebar toggle, which shows `PanelLeftOpen` when the sidebar is closed and `PanelLeftClose` when it is open. The right section holds Clerk's `UserButton`. `ProjectSidebar` (`components/editor/project-sidebar.tsx`) takes `isOpen` and `onClose`. It is a floating overlay that slides in from the left, with a `Projects` header, shadcn `Tabs` (My Projects, Shared) that each show an empty state, and a full-width `New Project` button. `AppDialog` (`components/shared/app-dialog.tsx`) takes `title`, `description`, `children`, and `footer`, and uses the `rounded-3xl` radius and Ghost AI color tokens. Verified with `npx tsc --noEmit`, `npx eslint --max-warnings 0` on the new folders, and `npm run build`.
- `AppDialog` focus fix: on close, focus returns to the element that opened the dialog, because Radix only restores focus to a `DialogTrigger`. Committed in `f4aabda` on `development` (`components/shared/app-dialog.tsx`). Verified with `tsc`, ESLint, and `npm run build`. In a browser, focus returned to the Delete button after Escape closed the Delete dialog.
- Feature `03-auth` (code complete):
  - `ClerkProvider` wraps the root layout with the `dark` theme from `@clerk/ui/themes`. Variables in `lib/clerk-appearance.ts` reference the app's CSS variables.
  - `proxy.ts` at the project root runs `clerkMiddleware` and protects every route except the sign-in and sign-up paths.
  - Sign-in and sign-up pages under `app/(auth)` use a 50/50 two-panel layout on large screens and form only on small screens. The left panel (`components/auth/auth-brand-panel.tsx`) follows the user's reference screenshot: logo square, "Design systems at the speed of thought." headline, description, three features with small icons, and a copyright line. Clerk's social buttons are stacked, full width, and labeled "Continue with ...".
  - `/` redirects authenticated users to `/editor` and sends everyone else to `/sign-in`.
  - `/editor` mounts the editor chrome (`components/editor/editor-workspace.tsx`) with an empty canvas.
  - Verified with `tsc`, ESLint, `npm run build`, and a production server. Unauthenticated requests to `/`, `/editor`, and an unknown route redirect to `/sign-in`. `/sign-in`, `/sign-up`, and `/sign-in/factor-one` return 200. No hardcoded colors in the new files.

- Feature `04-project-dialogs` (code written, mock data only):
  - `components/editor/editor-home.tsx`: centered heading "Create a project or open an existing one", the description "Start a new architecture workspace, or choose a project from the sidebar.", and a `New Project` button with the `Plus` icon. No card. The button opens the Create dialog.
  - `components/editor/create-project-dialog.tsx`, `rename-project-dialog.tsx`, and `delete-project-dialog.tsx`, all built on `AppDialog`. Create has a name input and a live slug preview ("Slug: ..." shows an em dash when the slug is empty). Rename has a prefilled input that Radix focuses on open (no `autoFocus`, so `AppDialog` can record the opener), the current name in the description, and submits on Enter through a `<form>`. Delete has no input and a `destructive` confirm button.
  - `hooks/use-project-dialogs.ts`: one hook for the open dialog (one at a time), the target project, the name field, and the loading flag. It takes optional `onCreate`, `onRename`, and `onDelete` handlers. `EditorWorkspace` passes none, so confirming closes the dialog and changes nothing else. While a handler runs, `isLoading` is true and the dialog cannot be dismissed.
  - `lib/slugify.ts`, `lib/mock-projects.ts` (three owned and two shared projects), and `types/project.ts` (`ProjectSummary`).
  - `lib/project-name.ts`: `validateProjectName(name)` returns `{ isValid, error }`. Both the Create and Rename dialogs use it, so one name is accepted by both or rejected by both. An empty or whitespace-only name is invalid with no message. A name whose slug is empty (for example "!!!", "---", or "日本語") is invalid with the message "Use at least one letter (A-Z) or number." The dialogs show that message under the input with `role="alert"`, set `aria-invalid` and `aria-describedby` on the input, and disable the confirm button.
  - `components/editor/project-sidebar.tsx`: lists projects in My Projects (owned) and Shared. Owned rows have Rename (`Pencil`) and Delete (`Trash2`) buttons. Shared rows have none. The sidebar `New Project` button opens Create. Below the `md` breakpoint (768px), a scrim behind the sidebar closes it when tapped. The open and close behavior is unchanged. `editor-navbar.tsx` and `components/ui/*` are unchanged.
  - Checks that ran: `npx tsc --noEmit` (no errors) and `npx eslint --max-warnings 0` on the new and changed files (no errors or warnings). A Node run of `slugify` gave: empty, spaces only, `!!!`, and `@#$ %^&` return an empty string; "Café Año Über" gives `cafe-ano-uber`; "Ñandú" gives `nandu`; "My   Cool    Project" gives `my-cool-project`; "--a--b--" gives `a-b`; a 122-character name returns a 122-character slug; "日本語" returns an empty string; "Straße" gives `stra-e`.
  - Browser check (Chrome 158, dev server, 1280px and 390px): the home matches the spec; the Create input is focused and the slug preview updates as you type ("Café Año Über 2" gives `cafe-ano-uber-2`); Create is disabled while the slug is empty; Rename opens prefilled and focused, and Enter closes it; Delete shows the destructive button with no input; owned rows have both actions and shared rows have none; on mobile the scrim shows and tapping outside closes the sidebar; focus returns to the opener after a dialog closes; the console has no errors.
  - Fixed after the browser check: dialog input text was near-black (`#080809` on `#222228`, contrast 1.27:1) because the Tailwind alias `base` made `text-base` a color. The alias is now `page`. Contrast is now 13.92:1 in Create and Rename.
  - Name validation check (after a review comment that Create and Rename accepted different names): `validateProjectName` ran on 12 names in Node (for example "!!!" and "日本語" invalid; "Café Año Über", "Straße", and "2024" valid). In a browser, Create and Rename with `!!!` both showed a red border and the message and disabled the button; Enter in Rename did not close the dialog; a valid name cleared the message and enabled the button; an empty field showed no message. `tsc` and ESLint passed.
  - Not checked: `npm run build`, the loading state, very long names, and keyboard navigation beyond Enter and Escape.

## In Progress

- Feature `04-project-dialogs`: `npm run build`. The browser check passed.
- Feature `03-auth`: browser check of the sign-up form, the redirect right after sign-in, and sign-out. Not verified yet.

## Next Up

- Specify project persistence (API and database) so the dialogs can create, rename, and delete projects. Then pass handlers to `useProjectDialogs` and replace `MOCK_PROJECTS`.
- Add the next planned feature unit here.

## Open Questions

- `03-auth` says to define public routes with the existing sign-in and sign-up env vars, but `.env.local` only defines `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`. The code reads Clerk's standard `NEXT_PUBLIC_CLERK_SIGN_IN_URL` and `NEXT_PUBLIC_CLERK_SIGN_UP_URL` and falls back to `/sign-in` and `/sign-up`. Confirm whether to add those variables.
- The `04-project-dialogs` files and the `bg-page` rename are committed in `52edda0` and pushed to `origin/development`. Review follow-up changes are not committed yet: edits to `create-project-dialog.tsx`, `rename-project-dialog.tsx`, and `project-sidebar.tsx`, and the new `lib/project-name.ts` (untracked). Decide when to commit them.
- Untracked and unrelated to `04-project-dialogs`: `.agents/`, `.kiro/skills/`, and `skills-lock.json` (the Clerk skill). Decide what to commit.
- shadcn components use their own radius classes (`rounded-md`, `rounded-lg`, `rounded-xl`), not the `ui-context.md` scale. `AppDialog` applies `rounded-3xl` through a class override, but other components in `components/ui/` still use shadcn's radius. Decide whether to add app-level wrappers for the rest of the scale or accept shadcn's radius.
- The dialog overlay comes from `components/ui/dialog.tsx` and uses `bg-black/10`. That is lighter than the dark backdrop described in `ui-context.md`. Changing it requires an app-level overlay, because `components/ui/*` must not be edited.
- `app/layout.tsx` metadata still says "Create Next App".
- `03-auth` asks for a "short text-only feature list". The auth panel now uses small icons beside each feature, following the user's reference screenshot. Confirm and update the spec if this is the intended design.
- The copyright year in the auth panel is hardcoded as 2026.
- The auth panel uses `rounded-sm` for the logo and icon boxes to match the reference, not `rounded-xl` from the `ui-context.md` scale.

- `04-project-dialogs` does not define the dialog copy, the validation, or the width that counts as "mobile". Chosen defaults: titles "Create Project", "Rename Project", "Delete Project"; the Delete description says the action cannot be undone; the scrim shows below `md` (768px). Confirm or adjust. The name rule was decided: both dialogs reject a name with an empty slug and show a message (see `lib/project-name.ts`).
- The spec sets no maximum project name length. A very long name is accepted, and the slug preview wraps.
- `slugify` drops characters outside Latin script, so a name written only in another script (for example "日本語") has an empty slug and is now rejected by both dialogs, and "Straße" gives `stra-e`. Decide whether non-Latin names need support. If so, change `slugify` and the message in `lib/project-name.ts`.
- Confirming a dialog closes it without changing the sidebar list, because the spec allows mock data only.
- `useProjectDialogs` does not catch errors from its handlers. If a handler rejects, the dialog stays open and the error is unhandled. An error state needs a spec.
- Project rows have no click action (opening a project is not specified).

## Architecture Decisions

- Dark only. Tokens live in `:root, .dark` in `app/globals.css`, and `<html>` has the `dark` class so shadcn's `dark:` variants apply.
- Ghost AI tokens (`--bg-base`, `--text-primary`, etc.) are defined per `context/ui-context.md`. shadcn semantic variables (`--background`, `--primary`, etc.) reference them. Tailwind utilities are mapped in `@theme inline`.
- The Tailwind alias for `--bg-base` is `page` (`bg-page`), not `base`. A theme color named `base` makes Tailwind resolve `text-base`, the font-size class that shadcn uses in `Input`, `Textarea`, `Card`, and `Dialog`, as a color. Do not name a theme color `base`.
- `cn()` in `lib/utils.ts` re-exports `cn` from the `cn` npm package (maintained by shadcn). Generated components import `cn` from that package directly.
- Icons: `lucide-react` (1.87.0).
- Editor chrome components use `"use client"` because they receive callbacks from a parent. The parent owns the sidebar state.
- `ProjectSidebar` is absolutely positioned inside a positioned parent. Opening it does not change the layout of the page content.
- Shared app-level components live in `components/shared/`. `AppDialog` wraps the shadcn Dialog primitives and leaves `components/ui/*` unchanged.
- Auth: route protection is default-deny in `proxy.ts`. Public paths are the sign-in and sign-up paths only. Clerk's appearance lives in `lib/clerk-appearance.ts`, and its variables reference CSS variables, not hex values.
- Clerk text overrides live in `lib/clerk-localization.ts`. Clerk's `colorBorder` is not set, because Clerk derives its translucent borders from `colorNeutral` and a dark border token made outlines invisible.
- Clerk client components and `auth()` read request-time data. Under Cache Components they sit behind `<Suspense>`: the auth layout, the editor page, and the root redirect.

- Dialog state lives in one hook, `hooks/use-project-dialogs.ts`, called by `EditorWorkspace`. The dialog components take their state through props. The hook keeps the target project and the name after a dialog closes, so the text does not change during the exit animation, and replaces them on the next open.
- `ProjectSummary.isOwner` decides the sidebar tab, and `ProjectList` renders row actions only when it is true.
- New top-level folders: `hooks/` (React hooks) and `types/` (shared interfaces).

## Session Notes

- The feature spec says `lucid-react`. The package installed is `lucide-react`, the intended library.
- The shadcn init CLI stopped at an interactive preset prompt on the first attempt. The second run completed without prompts.
- Components under `components/ui/` were not modified after installation, per the spec.
- Read the Next.js server and client boundary guide before writing `02-editor` code. Functions cannot pass from Server Components to Client Components.
- The editor components were checked in a browser for `04-project-dialogs` (floating layout, dialog open and close, scrim). The sidebar slide animation was not inspected.
- The sign-in and sign-up pages were checked with headless Chrome screenshots at 1280px, 1920px, and 800px wide. Clerk loads from its CDN, so a short capture budget can show an empty right panel. The signed-in flow has still not been checked.
- `npm install @clerk/ui` printed existing ESLint peer dependency warnings from `eslint-config-next`. The install completed.
- `redirect()` is typed `never`, but TypeScript does not narrow an async component's return type from it. `return redirect(...)` keeps the component typed as valid JSX.
- Feature `04-project-dialogs`: an earlier tracker entry called it code complete while no code existed on disk. It was corrected, then the feature was written in this session.
- Read the Next.js `use client` guide before writing `04-project-dialogs`. All new components sit under the existing client `EditorWorkspace`, so no function props cross a Server Component boundary.
- `npm run build` and a full-project lint were not run, to keep host memory low. The browser check used the dev server that was already running on port 3000.
- Browser checks run through the Playwright MCP server, and its output folder `.playwright-mcp/` is now in `.gitignore`.
- In development, the Next.js dev indicator (bottom left) covers part of the sidebar's `New Project` button. It does not appear in production, so it was left as is.
- Both `AGENTS.md` (project root) and `context/AGENTS.md` exist and are tracked by git.
