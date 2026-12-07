import type { ReactNode } from "react";
import { Suspense } from "react";

import { AuthBrandPanel } from "@/components/auth/auth-brand-panel";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-screen bg-page lg:grid-cols-2">
      <AuthBrandPanel />
      <main className="flex min-h-screen items-center justify-center p-6">
        {/* Clerk reads the pathname on the client, so it must sit behind a Suspense boundary. */}
        <Suspense fallback={null}>{children}</Suspense>
      </main>
    </div>
  );
}
