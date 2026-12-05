"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export function LogoutButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={async () => {
        await fetch("/api/admin/logout", { method: "POST" });
        router.replace("/admin/login");
        router.refresh();
      }}
      className="inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.16em] text-white/50 transition-colors hover:text-brand-yellow"
    >
      <LogOut className="h-3.5 w-3.5" />
      Sign out
    </button>
  );
}
