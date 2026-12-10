import { NextResponse } from "next/server";

// Preview open-tracking via Resend permanently disabled to reserve 100% of Resend daily quota for client outreach & RFP submissions.
export async function POST() {
  return NextResponse.json({ ok: true, disabled: true });
}
