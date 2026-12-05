"use client";

import { useMemo, useState } from "react";
import { Loader2, Search } from "lucide-react";
import { leadStatuses, type LeadStatus } from "@/lib/enquiry-schema";
import type { Lead } from "@/lib/enquiry-schema";
import { cn } from "@/lib/utils";

export function LeadBoard({ initialLeads }: { initialLeads: Lead[] }) {
  const [leads, setLeads] = useState(initialLeads);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"All" | LeadStatus>("All");
  const [savingId, setSavingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads.filter((lead) => {
      const inStatus = status === "All" || lead.status === status;
      const matches =
        !q ||
        [lead.fullName, lead.company, lead.email, lead.service, lead.location]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return inStatus && matches;
    });
  }, [leads, query, status]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: leads.length };
    leadStatuses.forEach((item) => {
      map[item] = leads.filter((lead) => lead.status === item).length;
    });
    return map;
  }, [leads]);

  const updateStatus = async (id: string, next: LeadStatus) => {
    setSavingId(id);
    setError("");
    const previous = leads;
    setLeads((current) =>
      current.map((lead) => (lead.id === id ? { ...lead, status: next } : lead)),
    );
    try {
      const response = await fetch("/api/admin/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: next }),
      });
      if (!response.ok) throw new Error("Request failed");
    } catch {
      setLeads(previous);
      setError("Could not save that status change. Please try again.");
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-4 border-y border-ink/10 py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {(["All", ...leadStatuses] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setStatus(item)}
              className={cn(
                "px-3 py-2 text-[0.68rem] uppercase tracking-[0.12em] transition-colors",
                status === item
                  ? "bg-navy text-white"
                  : "text-ink/50 hover:bg-mist hover:text-navy",
              )}
            >
              {item}
              <span className="ml-2 text-[0.6rem] opacity-60">{counts[item] ?? 0}</span>
            </button>
          ))}
        </div>
        <div className="relative lg:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/30" />
          <label htmlFor="lead-search" className="sr-only">
            Search leads
          </label>
          <input
            id="lead-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name, company, email"
            className="field !min-h-10 !py-2 !pl-9 !text-[0.82rem]"
          />
        </div>
      </div>

      {error ? (
        <p className="mt-4 border-l-2 border-red-500 bg-red-50 px-4 py-2 text-[0.8rem] text-red-700" role="alert">
          {error}
        </p>
      ) : null}

      {filtered.length === 0 ? (
        <div className="mt-8 border border-dashed border-ink/15 p-12 text-center">
          <p className="font-display text-[1.05rem] text-navy">No enquiries here yet.</p>
          <p className="mt-2 text-[0.85rem] text-ink/50">
            New enquiries from the website will appear in this list.
          </p>
        </div>
      ) : (
        <ul className="mt-6 space-y-4">
          {filtered.map((lead) => (
            <li key={lead.id} className="border border-ink/10 bg-white">
              <div className="flex flex-col gap-4 border-b border-ink/10 p-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-[1.02rem] font-medium text-navy">
                      {lead.fullName}
                    </h3>
                    <span className="text-[0.72rem] text-ink/40">· {lead.company}</span>
                    <span className="bg-mist px-2 py-0.5 font-display text-[0.6rem] uppercase tracking-[0.12em] text-ink/50">
                      {lead.id}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[0.78rem] text-ink/50">
                    {lead.designation || "Designation not supplied"} ·{" "}
                    {new Date(lead.createdAt).toLocaleString("en-GB")}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.82rem]">
                    <a href={`mailto:${lead.email}`} className="text-navy underline decoration-brand-yellow underline-offset-2">
                      {lead.email}
                    </a>
                    <a href={`tel:${lead.phone}`} className="text-navy">
                      {lead.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {savingId === lead.id ? (
                    <Loader2 className="h-4 w-4 animate-spin text-ink/40" />
                  ) : null}
                  <label htmlFor={`status-${lead.id}`} className="sr-only">
                    Lead status
                  </label>
                  <select
                    id={`status-${lead.id}`}
                    value={lead.status}
                    onChange={(event) =>
                      updateStatus(lead.id, event.target.value as LeadStatus)
                    }
                    className="field !min-h-9 !w-auto !py-1.5 !text-[0.78rem]"
                  >
                    {leadStatuses.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <dl className="grid gap-x-8 gap-y-4 p-5 text-[0.82rem] sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: "Service interest", value: lead.service },
                  { label: "Objective", value: lead.objective },
                  { label: "Budget", value: lead.budget || "Not supplied" },
                  { label: "Location", value: lead.location || "Not supplied" },
                ].map((item) => (
                  <div key={item.label}>
                    <dt className="text-[0.6rem] uppercase tracking-[0.16em] text-ink/35">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-ink/70">{item.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="border-t border-ink/10 bg-mist/60 p-5">
                <p className="text-[0.6rem] uppercase tracking-[0.16em] text-ink/35">
                  Message
                </p>
                <p className="mt-2 whitespace-pre-wrap text-[0.86rem] leading-relaxed text-ink/70">
                  {lead.message}
                </p>
                <p className="mt-3 text-[0.68rem] uppercase tracking-[0.12em] text-ink/30">
                  Stored in {lead.storedIn} · Email notification{" "}
                  {lead.notified ? "sent" : "not configured"}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
