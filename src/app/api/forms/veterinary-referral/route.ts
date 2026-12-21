import { NextRequest, NextResponse } from "next/server";
import { veterinaryReferralSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rateLimit";
import { notifyNewSubmission } from "@/lib/notify";

const ARRAY_FIELDS = new Set(["medicalConditions"]);
const BOOLEAN_FIELDS = new Set(["termsAccepted", "declarationAccepted"]);

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  if (!checkRateLimit(`veterinary-referral:${ip}`)) {
    return NextResponse.json(
      { ok: false, message: "Too many submissions. Please try again later." },
      { status: 429 }
    );
  }

  const formData = await request.formData().catch(() => null);
  if (!formData) {
    return NextResponse.json(
      { ok: false, message: "Invalid submission." },
      { status: 400 }
    );
  }

  const payload: Record<string, unknown> = {};
  let attachmentCount = 0;

  for (const [key, value] of formData.entries()) {
    if (key === "attachments") {
      if (value instanceof File && value.size > 0) attachmentCount += 1;
      continue;
    }
    if (ARRAY_FIELDS.has(key)) {
      payload[key] = [...((payload[key] as string[]) ?? []), value as string];
      continue;
    }
    if (BOOLEAN_FIELDS.has(key)) {
      payload[key] = value === "true";
      continue;
    }
    payload[key] = value;
  }

  const parsed = veterinaryReferralSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Invalid submission.", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  // TODO: persist the referral (and any uploaded case history / diagnostic
  // files) to secure storage, and connect a production email/CRM
  // provider (see src/lib/notify.ts). Submitted data is not logged here
  // to protect patient and client confidentiality.
  await notifyNewSubmission(`veterinary referral (${attachmentCount} attachment(s))`);

  return NextResponse.json({ ok: true });
}
