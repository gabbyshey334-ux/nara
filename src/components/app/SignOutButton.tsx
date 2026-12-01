"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "@/lib/api/auth";

export function SignOutButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  return (
    <button
      type="button"
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        try {
          await signOut();
          router.push("/");
        } catch {
          setBusy(false);
        }
      }}
      className="mt-6 block h-11 rounded-xl border border-line bg-white px-5 text-sm font-medium hover:bg-surface-2 disabled:opacity-60"
    >
      {busy ? "Signing out…" : "Sign out"}
    </button>
  );
}
