import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import type { Lead, LeadStatus } from "@/lib/enquiry-schema";

/**
 * Lead storage.
 *
 * The local JSON store keeps the admin dashboard useful in development and on
 * a single persistent server. Serverless platforms have an ephemeral
 * filesystem — set SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY for durable
 * production storage (schema in README.md).
 */

const dataDir = path.join(process.cwd(), ".data");
const dataFile = path.join(dataDir, "enquiries.json");

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
export const supabaseConfigured = Boolean(supabaseUrl && supabaseKey);

function supabaseHeaders() {
  return {
    apikey: supabaseKey as string,
    Authorization: `Bearer ${supabaseKey}`,
    "Content-Type": "application/json",
  };
}

async function readLocal(): Promise<Lead[]> {
  try {
    const raw = await fs.readFile(dataFile, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Lead[]) : [];
  } catch {
    return [];
  }
}

async function writeLocal(leads: Lead[]) {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(dataFile, JSON.stringify(leads, null, 2), "utf8");
}

function toRow(lead: Lead) {
  return {
    id: lead.id,
    full_name: lead.fullName,
    company: lead.company,
    designation: lead.designation || null,
    email: lead.email,
    phone: lead.phone,
    service: lead.service,
    objective: lead.objective,
    budget: lead.budget || null,
    location: lead.location || null,
    message: lead.message,
    source: lead.source,
    status: lead.status,
    notified: lead.notified,
    created_at: lead.createdAt,
  };
}

function fromRow(row: Record<string, unknown>): Lead {
  return {
    id: String(row.id ?? ""),
    fullName: String(row.full_name ?? ""),
    company: String(row.company ?? ""),
    designation: (row.designation as string) || "",
    email: String(row.email ?? ""),
    phone: String(row.phone ?? ""),
    service: String(row.service ?? ""),
    objective: String(row.objective ?? ""),
    budget: (row.budget as string) || "",
    location: (row.location as string) || "",
    message: String(row.message ?? ""),
    consent: true,
    website: "",
    createdAt: String(row.created_at ?? new Date().toISOString()),
    status: (row.status as LeadStatus) || "New",
    source: String(row.source ?? "website"),
    notified: Boolean(row.notified),
    storedIn: "supabase",
  };
}

export async function saveLead(
  input: Omit<Lead, "id" | "createdAt" | "status" | "notified" | "storedIn">,
): Promise<Lead> {
  const lead: Lead = {
    ...input,
    id: `CM-${Date.now().toString(36).toUpperCase()}-${crypto
      .randomBytes(2)
      .toString("hex")
      .toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: "New",
    notified: false,
    storedIn: supabaseConfigured ? "supabase" : "file",
  };

  if (supabaseConfigured) {
    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/enquiries`, {
        method: "POST",
        headers: { ...supabaseHeaders(), Prefer: "return=minimal" },
        body: JSON.stringify(toRow(lead)),
        cache: "no-store",
      });
      if (!response.ok) {
        console.error("[leads] Supabase insert failed", response.status);
        lead.storedIn = "file";
      }
    } catch (error) {
      console.error("[leads] Supabase unreachable", error);
      lead.storedIn = "file";
    }
  }

  if (lead.storedIn === "file") {
    const existing = await readLocal();
    existing.unshift(lead);
    try {
      await writeLocal(existing);
    } catch (error) {
      // Serverless hosts (Vercel, Netlify) expose a read-only filesystem, so the
      // local store cannot be written. Keep the enquiry flowing (email + admin
      // response) and flag that it was not persisted.
      console.error("[leads] Local store is not writable; lead not persisted", error);
      lead.storedIn = "ephemeral";
    }
  }

  return lead;
}

export async function listLeads(): Promise<Lead[]> {
  if (supabaseConfigured) {
    try {
      const response = await fetch(
        `${supabaseUrl}/rest/v1/enquiries?select=*&order=created_at.desc&limit=500`,
        { headers: supabaseHeaders(), cache: "no-store" },
      );
      if (response.ok) {
        const rows = (await response.json()) as Record<string, unknown>[];
        return rows.map(fromRow);
      }
      console.error("[leads] Supabase read failed", response.status);
    } catch (error) {
      console.error("[leads] Supabase unreachable", error);
    }
  }
  return readLocal();
}

export async function updateLeadStatus(id: string, status: LeadStatus) {
  if (supabaseConfigured) {
    const response = await fetch(
      `${supabaseUrl}/rest/v1/enquiries?id=eq.${encodeURIComponent(id)}`,
      {
        method: "PATCH",
        headers: { ...supabaseHeaders(), Prefer: "return=minimal" },
        body: JSON.stringify({ status }),
        cache: "no-store",
      },
    );
    if (response.ok) return true;
    console.error("[leads] Supabase update failed", response.status);
    return false;
  }

  const leads = await readLocal();
  const index = leads.findIndex((lead) => lead.id === id);
  if (index === -1) return false;
  leads[index] = { ...leads[index], status };
  try {
    await writeLocal(leads);
  } catch (error) {
    console.error("[leads] Local store is not writable; status not saved", error);
    return false;
  }
  return true;
}

export async function markNotified(id: string) {
  if (supabaseConfigured) {
    await fetch(`${supabaseUrl}/rest/v1/enquiries?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { ...supabaseHeaders(), Prefer: "return=minimal" },
      body: JSON.stringify({ notified: true }),
      cache: "no-store",
    }).catch(() => undefined);
    return;
  }
  const leads = await readLocal();
  const index = leads.findIndex((lead) => lead.id === id);
  if (index === -1) return;
  leads[index] = { ...leads[index], notified: true };
  await writeLocal(leads);
}
