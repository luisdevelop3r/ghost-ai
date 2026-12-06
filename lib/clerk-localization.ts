/**
 * Text overrides for Clerk components. Clerk shortens social button labels to
 * the provider name when several share a row. The auth pages stack them, so
 * they keep the full "Continue with ..." label.
 */
export const clerkLocalization = {
  socialButtonsBlockButtonManyInView: "Continue with {{provider|titleize}}",
};
