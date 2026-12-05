import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { adminConfigured, isAdminAuthenticated } from "@/lib/auth";
import { BrandMark } from "@/components/BrandMark";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  if (await isAdminAuthenticated()) redirect("/admin");
  const configured = adminConfigured();

  return (
    <section className="flex min-h-[100svh] items-center justify-center bg-navy px-5 py-24">
      <div className="w-full max-w-md">
        <BrandMark />
        <div className="mt-10 border border-white/10 bg-navy-deep p-7 md:p-8">
          <p className="eyebrow text-brand-yellow">Internal</p>
          <h1 className="mt-4 font-display text-[1.7rem] font-medium uppercase tracking-[-0.02em] text-white">
            Lead dashboard
          </h1>
          <p className="mt-3 text-[0.85rem] leading-relaxed text-white/50">
            Restricted access. Enquiries are private business information.
          </p>

          {configured ? (
            <AdminLoginForm />
          ) : (
            <div className="mt-6 border-l-2 border-brand-yellow bg-white/5 p-4 text-[0.82rem] leading-relaxed text-white/60">
              Admin access is not configured. Set{" "}
              <code className="text-brand-yellow">ADMIN_PASSWORD</code> and{" "}
              <code className="text-brand-yellow">ADMIN_SESSION_SECRET</code> in your
              environment, then restart the server.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
