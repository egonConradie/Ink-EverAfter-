import { Resend } from "resend";
import type { EnquiryPayload } from "@/types";
import { CONTACT } from "@/constants/site";

/**
 * Email service.
 *
 * Encapsulates all Resend interaction so route handlers stay thin and the
 * transport can be swapped without touching business logic (Spec §10.1,
 * separation of concerns). Credentials are read from the environment only —
 * never from client code (Spec §6.2).
 */

type SendResult =
  | { readonly ok: true }
  | { readonly ok: false; readonly error: string };

/** Escapes user-supplied text before embedding it in HTML email. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildHtml(payload: EnquiryPayload): string {
  const rows: Array<[string, string]> = [
    ["Couple's Names", payload.names],
    ["Email", payload.email],
    ["Mobile", payload.mobile],
    ["Wedding / Event Date", payload.eventDate],
    ["Venue", payload.venue],
    ["Package Required", payload.packageRequired],
    ["Message", payload.message?.trim() ? payload.message : "—"],
  ];

  const tableRows = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 16px;border-bottom:1px solid #E8DCCB;font-weight:600;color:#2F2F2F;vertical-align:top;white-space:nowrap;">${escapeHtml(
            label,
          )}</td>
          <td style="padding:10px 16px;border-bottom:1px solid #E8DCCB;color:#4A4744;">${escapeHtml(
            value,
          ).replace(/\n/g, "<br />")}</td>
        </tr>`,
    )
    .join("");

  return `
  <div style="background:#F8F5F0;padding:32px 0;font-family:Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#FBF9F5;border:1px solid #E8DCCB;border-radius:8px;overflow:hidden;">
      <tr>
        <td style="padding:28px 32px 8px;">
          <p style="margin:0;font-size:12px;letter-spacing:0.18em;text-transform:uppercase;color:#8A6A32;">New Booking Enquiry</p>
          <h1 style="margin:6px 0 0;font-size:24px;color:#2F2F2F;font-family:Georgia,serif;">Ink &amp; Ever After</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:12px 20px 24px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px;">
            ${tableRows}
          </table>
          <p style="margin:20px 16px 0;font-size:12px;color:#8A6A32;">Reply directly to this email to respond to ${escapeHtml(
            payload.names,
          )}.</p>
        </td>
      </tr>
    </table>
  </div>`;
}

function buildText(payload: EnquiryPayload): string {
  return [
    "New Booking Enquiry — Ink & Ever After",
    "",
    `Couple's Names: ${payload.names}`,
    `Email: ${payload.email}`,
    `Mobile: ${payload.mobile}`,
    `Wedding / Event Date: ${payload.eventDate}`,
    `Venue: ${payload.venue}`,
    `Package Required: ${payload.packageRequired}`,
    `Message: ${payload.message?.trim() ? payload.message : "—"}`,
  ].join("\n");
}

export async function sendEnquiryEmail(
  payload: EnquiryPayload,
): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.ENQUIRY_TO_EMAIL ?? CONTACT.primaryEmail;
  const fromEmail =
    process.env.ENQUIRY_FROM_EMAIL ?? "onboarding@resend.dev";

  if (!apiKey) {
    // Fail loudly in logs, softly to the user (route maps this to a friendly
    // message). Missing configuration should never surface as a stack trace.
    console.error("[email] RESEND_API_KEY is not configured.");
    return { ok: false, error: "Email service is not configured." };
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: `Ink & Ever After <${fromEmail}>`,
      to: [toEmail],
      replyTo: payload.email, // Owner can reply straight to the couple.
      subject: `New booking enquiry — ${payload.names} (${payload.eventDate})`,
      html: buildHtml(payload),
      text: buildText(payload),
    });

    if (error) {
      console.error("[email] Resend returned an error:", error);
      return { ok: false, error: "The email could not be delivered." };
    }

    return { ok: true };
  } catch (cause) {
    console.error("[email] Unexpected failure sending enquiry:", cause);
    return { ok: false, error: "Unexpected email transport failure." };
  }
}
