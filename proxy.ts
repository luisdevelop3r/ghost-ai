import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

import { SIGN_IN_PATH, SIGN_UP_PATH } from "@/lib/auth-routes";

const isPublicRoute = createRouteMatcher([
  `${SIGN_IN_PATH}(.*)`,
  `${SIGN_UP_PATH}(.*)`,
]);

// Every route is protected unless it is an auth page. Unauthenticated users
// are sent to our sign-in page instead of Clerk's hosted one.
export default clerkMiddleware(
  async (auth, request) => {
    if (!isPublicRoute(request)) {
      await auth.protect();
    }
  },
  { signInUrl: SIGN_IN_PATH, signUpUrl: SIGN_UP_PATH }
);

export const config = {
  matcher: [
    // Skip Next.js internals and static files.
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
