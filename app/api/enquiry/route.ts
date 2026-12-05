import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { enquirySchema } from "@/lib/enquiry-schema";
import { markNotified, saveLead } from "@/lib/leads";
import { rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

async function verifyTurnstile(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  // Both halves are required: the secret verifies the token, the public site key
  // is what renders the widget. With only the secret set the form would collect
  // no token and reject every genuine enquiry, so fall back to the honeypot and
  // timing checks in that case.
  if (!secret || !siteKey) return true;
  if (!token) return false;
  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ secret, response: token, remoteip: ip }),
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      },
    );
    const data = (await response.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

async function sendNotification(lead: {
  id: string;
  fullName: string;
  company: string;
  designation?: string;
  email: string;
  phone: string;
  service: string;
  objective: string;
  budget?: string;
  location?: string;
  message: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  if (!apiKey || !to || !from) return false;

  const rows: [string, string | undefined][] = [
    ["Reference", lead.id],
    ["Name", lead.fullName],
    ["Company", lead.company],
    ["Designation", lead.designation],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Service interest", lead.service],
    ["Campaign objective", lead.objective],
    ["Budget", lead.budget],
    ["Location", lead.location],
  ];

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;color:#111827;line-height:1.6">
      <h2 style="margin:0 0 4px">New website enquiry</h2>
      <p style="color:#6b7280;margin:0 0 20px">${escapeHtml(lead.company)} · ${escapeHtml(lead.service)}</p>
      <table style="border-collapse:collapse;width:100%;max-width:600px">
        ${rows
          .map(
            ([label, value]) =>
              `<tr><td style="padding:6px 12px 6px 0;color:#6b7280;vertical-align:top">${label}</td><td style="padding:6px 0">${escapeHtml(value || "—")}</td></tr>`,
          )
          .join("")}
      </table>
      <h3 style="margin:24px 0 6px">Message</h3>
      <p style="white-space:pre-wrap;margin:0">${escapeHtml(lead.message)}</p>
    </div>
  `;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: lead.email,
        subject: `Website enquiry · ${lead.company} · ${lead.service}`,
        html,
      }),
      cache: "no-store",
      // Never hold the visitor's request open on a slow mail provider; the lead is
      // already stored and the dashboard still shows it.
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) {
      console.error("[enquiry] Resend error", response.status);
      return false;
    }
    return true;
  } catch (error) {
    console.error("[enquiry] Resend unreachable", error);
    return false;
  }
}

export async function POST(request: Request) {
  const headerList = await headers();
  const ip =
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headerList.get("x-real-ip") ||
    "unknown";

  const limit = rateLimit(`enquiry:${ip}`, 5, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Too many enquiries from this connection. Please try again shortly or email us directly.",
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request." },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the form and try again.",
        issues: parsed.error.issues.map((issue) => ({
          field: issue.path[0],
          message: issue.message,
        })),
      },
      { status: 422 },
    );
  }

  const data = parsed.data;

  // Honeypot: a filled hidden field is a bot.
  if (data.website) {
    return NextResponse.json({ ok: true, id: "", message: "Received." });
  }

  // Timing check: humans take more than three seconds to complete this form.
  if (data.startedAt && Date.now() - data.startedAt < 3000) {
    return NextResponse.json({ ok: true, id: "", message: "Received." });
  }

  const turnstileToken = (payload as { turnstileToken?: string }).turnstileToken;
  const human = await verifyTurnstile(turnstileToken, ip);
  if (!human) {
    return NextResponse.json(
      { ok: false, message: "Spam verification failed. Please try again." },
      { status: 400 },
    );
  }

  try {
    const lead = await saveLead({
      fullName: data.fullName,
      company: data.company,
      designation: data.designation || "",
      email: data.email,
      phone: data.phone,
      service: data.service,
      objective: data.objective,
      budget: data.budget || "",
      location: data.location || "",
      message: data.message,
      consent: true,
      website: "",
      startedAt: data.startedAt,
      source: "website",
    });

    const notified = await sendNotification(lead);
    if (notified) await markNotified(lead.id);

    return NextResponse.json({
      ok: true,
      id: lead.id,
      notified,
      stored: lead.storedIn,
    });
  } catch (error) {
    console.error("[enquiry] Failed to store lead", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not save your enquiry. Please email us directly and we will pick it up from there.",
      },
      { status: 500 },
    );
  }
}
