import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { BrandMark } from "@/components/BrandMark";
import { LeadBoard } from "@/components/LeadBoard";
import { adminConfigured, isAdminAuthenticated } from "@/lib/auth";
import { listLeads, supabaseConfigured } from "@/lib/leads";
import { leadStatuses } from "@/lib/enquiry-schema";
import { LogoutButton } from "@/components/LogoutButton";

export const metadata: Metadata = {
  title: "Lead dashboard",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!adminConfigured()) redirect("/admin/login");
  if (!(await isAdminAuthenticated())) redirect("/admin/login");

  let leads: Awaited<ReturnType<typeof listLeads>> = [];
  let loadError = "";
  try {
    leads = await listLeads();
  } catch {
    loadError = "Enquiries could not be loaded. Check the database configuration.";
  }

  return (
    <div className="min-h-[100svh] bg-mist">
      <div className="bg-navy">
        <div className="shell flex flex-col gap-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <BrandMark compact />
          <div className="flex items-center gap-5">
            <p className="hidden text-[0.66rem] uppercase tracking-[0.16em] text-white/35 sm:block">
              Lead dashboard · {leads.length} total
            </p>
            <LogoutButton />
          </div>
        </div>
      </div>

      <div className="shell py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-navy/50">Internal</p>
            <h1 className="mt-3 font-display text-display-sm font-medium uppercase text-navy">
              Business enquiries
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {leadStatuses.map((status) => (
              <span
                key={status}
                className="border border-ink/10 bg-white px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.1em] text-ink/50"
              >
                {status}
                <span className="ml-1.5 font-semibold text-navy">
                  {leads.filter((lead) => lead.status === status).length}
                </span>
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[0.72rem] text-ink/45">
          <span>
            Storage:{" "}
            <strong className="font-semibold text-navy">
              {supabaseConfigured ? "Supabase" : "local JSON (.data/enquiries.json)"}
            </strong>
          </span>
          <span>Email notifications: {process.env.RESEND_API_KEY ? "configured" : "not configured"}</span>
          <Link href="/" className="underline underline-offset-2 hover:text-navy">
            View website
          </Link>
        </div>

        {loadError ? (
          <p className="mt-6 border-l-2 border-red-500 bg-red-50 px-4 py-3 text-[0.85rem] text-red-700">
            {loadError}
          </p>
        ) : null}

        <LeadBoard initialLeads={leads} />

        <p className="mt-10 text-[0.72rem] leading-relaxed text-ink/35">
          Enquiry records are private. Do not export or share them outside the
          authorised team. Access is protected by an HMAC-signed session cookie and
          rate-limited sign in.
        </p>
      </div>
    </div>
  );
}
