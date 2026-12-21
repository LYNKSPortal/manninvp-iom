import { NextRequest, NextResponse } from "next/server";
import { canineRegistrationSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rateLimit";
import { notifyNewSubmission } from "@/lib/notify";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  if (!checkRateLimit(`canine-registration:${ip}`)) {
    return NextResponse.json(
      { ok: false, message: "Too many submissions. Please try again later." },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = canineRegistrationSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Invalid submission.", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  // TODO: persist the registration and connect a production email/CRM
  // provider (see src/lib/notify.ts). Submitted data is not logged here
  // to protect client confidentiality.
  await notifyNewSubmission("canine registration");

  return NextResponse.json({ ok: true });
}
