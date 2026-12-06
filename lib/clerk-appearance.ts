import { dark } from "@clerk/ui/themes";

/**
 * Clerk appearance built on the dark base theme. Every value references the
 * Ghost AI CSS variables defined in app/globals.css, so no colors are
 * hardcoded here.
 */
export const clerkAppearance = {
  theme: dark,
  options: {
    // Full-width "Continue with ..." buttons.
    socialButtonsVariant: "blockButton" as const,
  },
  elements: {
    // Clerk puts two providers side by side. Stack them one per row.
    socialButtons: { gridTemplateColumns: "repeat(1, minmax(0, 1fr))" },
  },
  variables: {
    colorPrimary: "var(--accent-primary)",
    colorPrimaryForeground: "var(--bg-base)",
    colorBackground: "var(--bg-surface)",
    colorForeground: "var(--text-primary)",
    colorMuted: "var(--bg-subtle)",
    colorMutedForeground: "var(--text-muted)",
    colorInput: "var(--bg-subtle)",
    colorInputForeground: "var(--text-primary)",
    colorRing: "var(--accent-primary)",
    // No colorBorder: Clerk derives its translucent borders from colorNeutral.
    // A dark border token made button outlines and the divider invisible.
    colorNeutral: "var(--text-secondary)",
    colorDanger: "var(--state-error)",
    colorSuccess: "var(--state-success)",
    colorWarning: "var(--state-warning)",
    fontFamily: "var(--font-geist-sans)",
    fontFamilyMono: "var(--font-geist-mono)",
    borderRadius: "var(--radius)",
  },
};
