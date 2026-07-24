import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validation";
import { sendEnquiryEmail } from "@/services/email";
import type { EnquiryPayload } from "@/types";

/**
 * POST /api/enquiry
 *
 * Validates a booking enquiry server-side, applies low-friction spam
 * protection (honeypot + in-memory rate limiting), then dispatches the email
 * via the email service. Never leaks internal errors to the client (Spec §6).
 */

export const runtime = "nodejs";

// Simple in-memory rate limiter. Sufficient for a single-instance boutique
// site; swap for a shared store (e.g. Upstash) if scaled horizontally.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 4;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

export async function POST(request: Request) {
  const ip = clientIp(request);

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, message: "Too many enquiries. Please try again shortly." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "We couldn't read your submission." },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  // Honeypot tripped — respond as success so bots learn nothing, but send
  // nothing. (Real users never fill the hidden field.)
  if (parsed.data.company && parsed.data.company.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const payload: EnquiryPayload = parsed.data;
  const result = await sendEnquiryEmail(payload);

  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Something went wrong sending your enquiry. Please email us directly at hello@inkandeverafter.co.za.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
