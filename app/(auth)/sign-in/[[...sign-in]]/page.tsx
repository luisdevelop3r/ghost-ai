import { SignIn } from "@clerk/nextjs";

import { EDITOR_PATH, SIGN_IN_PATH, SIGN_UP_PATH } from "@/lib/auth-routes";

export default function SignInPage() {
  return (
    <SignIn
      routing="path"
      path={SIGN_IN_PATH}
      signUpUrl={SIGN_UP_PATH}
      fallbackRedirectUrl={EDITOR_PATH}
    />
  );
}
