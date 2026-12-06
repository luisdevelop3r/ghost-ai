import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { EDITOR_PATH, SIGN_IN_PATH } from "@/lib/auth-routes";

// Reading the session needs a Suspense boundary under Cache Components.
async function RootRedirect() {
  const { userId } = await auth();
  // `return` keeps the component typed as Promise<never>, which JSX accepts.
  return redirect(userId ? EDITOR_PATH : SIGN_IN_PATH);
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <RootRedirect />
    </Suspense>
  );
}
