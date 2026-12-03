import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  contactFormSchema,
  type ContactApiResponse,
  type ContactFormInput,
} from "@/lib/validators";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

// In-memory rate-limit bucket (replace with Upstash Redis / KV in multi-instance production)
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(request: Request): Promise<NextResponse<ContactApiResponse>> {
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many enquiries sent recently. Please try again in a few minutes.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request payload." }, { status: 400 });
  }

  // Silently accept honeypot triggers without forwarding
  if (
    typeof body === "object" &&
    body !== null &&
    "website" in body &&
    typeof (body as Record<string, unknown>).website === "string" &&
    ((body as Record<string, unknown>).website as string).length > 0
  ) {
    return NextResponse.json({
      ok: true,
      message: "Message bottled and sent — we'll reply from Green Park within 48 hours.",
    });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof ContactFormInput, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ContactFormInput | undefined;
      if (key && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, email, phone, brand, service, description } = parsed.data;
  const resendApiKey = process.env.RESEND_API_KEY;
  const contactToEmail = process.env.CONTACT_TO_EMAIL;
  const contactFromEmail =
    process.env.CONTACT_FROM_EMAIL || "Cultre Boat Studio <onboarding@resend.dev>";

  if (resendApiKey && contactToEmail) {
    try {
      const resend = new Resend(resendApiKey);
      await resend.emails.send({
        from: contactFromEmail,
        to: contactToEmail,
        replyTo: email,
        subject: `New Story Enquiry: ${brand} (${service})`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${phone || "Not provided"}`,
          `Brand: ${brand}`,
          `Service: ${service}`,
          "",
          "Project Description:",
          description,
        ].join("\n"),
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message: "Unable to send your enquiry right now. Please try again shortly.",
        },
        { status: 500 }
      );
    }
  } else {
    // Demo fallback when RESEND_API_KEY / CONTACT_TO_EMAIL are not configured
    console.info("[contact-demo] Enquiry received", {
      brand,
      service,
      hasPhone: Boolean(phone),
    });
  }

  return NextResponse.json({
    ok: true,
    message: "Message bottled and sent — we'll reply from Green Park within 48 hours.",
  });
}
