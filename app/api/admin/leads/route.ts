import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { leadStatuses, type LeadStatus } from "@/lib/enquiry-schema";
import { updateLeadStatus } from "@/lib/leads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, message: "Unauthorised." }, { status: 401 });
  }

  let body: { id?: string; status?: string };
  try {
    body = (await request.json()) as { id?: string; status?: string };
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const { id, status } = body;
  if (!id || !status || !leadStatuses.includes(status as LeadStatus)) {
    return NextResponse.json(
      { ok: false, message: "A valid lead id and status are required." },
      { status: 422 },
    );
  }

  const updated = await updateLeadStatus(id, status as LeadStatus);
  if (!updated) {
    return NextResponse.json(
      { ok: false, message: "Lead not found or could not be updated." },
      { status: 404 },
    );
  }

  return NextResponse.json({ ok: true });
}
