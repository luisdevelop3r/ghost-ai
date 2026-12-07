import { slugify } from "@/lib/slugify";

export const PROJECT_NAME_UNUSABLE_MESSAGE =
  "Use at least one letter (A-Z) or number.";

interface ProjectNameValidation {
  isValid: boolean;
  /** Message to show the user. Null when the name is valid or still empty. */
  error: string | null;
}

/**
 * Decides whether a name can become a project. The Create and Rename dialogs
 * both use this, so one name is accepted by both or rejected by both.
 * A name is unusable when its slug is empty (for example "!!!"). An empty
 * field is not valid, but it shows no message because nothing was typed yet.
 */
export function validateProjectName(name: string): ProjectNameValidation {
  if (name.trim() === "") return { isValid: false, error: null };
  if (slugify(name) === "") {
    return { isValid: false, error: PROJECT_NAME_UNUSABLE_MESSAGE };
  }
  return { isValid: true, error: null };
}
