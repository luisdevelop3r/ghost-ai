import { Suspense } from "react";

import { EditorWorkspace } from "@/components/editor/editor-workspace";

export default function EditorPage() {
  return (
    // UserButton reads client-only hooks, so it must sit behind a Suspense boundary.
    <Suspense fallback={<div className="h-screen bg-base" />}>
      <EditorWorkspace />
    </Suspense>
  );
}
