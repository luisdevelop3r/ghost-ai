import { SignUp } from "@clerk/nextjs";

import { EDITOR_PATH, SIGN_IN_PATH, SIGN_UP_PATH } from "@/lib/auth-routes";

export default function SignUpPage() {
  return (
    <SignUp
      routing="path"
      path={SIGN_UP_PATH}
      signInUrl={SIGN_IN_PATH}
      fallbackRedirectUrl={EDITOR_PATH}
    />
  );
}
