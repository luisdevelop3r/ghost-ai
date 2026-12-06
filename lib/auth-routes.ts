/**
 * Auth route paths. Clerk reads the matching NEXT_PUBLIC_CLERK_* variables for
 * its own redirects. The sign-in and sign-up pages live at the default paths,
 * so changing these values also requires moving the pages under app/(auth).
 */
export const SIGN_IN_PATH =
  process.env.NEXT_PUBLIC_CLERK_SIGN_IN_URL ?? "/sign-in";
export const SIGN_UP_PATH =
  process.env.NEXT_PUBLIC_CLERK_SIGN_UP_URL ?? "/sign-up";

export const EDITOR_PATH = "/editor";
