import { NextResponse } from "next/server";
import { buildContactEmail } from "@/lib/contact-email";

/**
 * Sends a "Send a bottle" message as a designed HTML email to Brahim's inbox.
 * Uses Resend with the RESEND_API_KEY environment variable. Without that key
 * the route answers 503 with code "designed_mail_off", and the contact form
 * falls back to Web3Forms (or the mail app) so messages still arrive.
 */

const OWNER_EMAIL = "brahimelhabchi09@gmail.com";
// The Resend test sender works without a domain, but only for the inbox that owns the Resend account.
const FROM = "Grand Line Portfolio <onboarding@resend.dev>";
const MAX_MESSAGE = 5000;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Payload = { name?: unknown; email?: unknown; message?: unknown; botcheck?: unknown };

export async function POST(request: Request) {
  const apiKey = (process.env.RESEND_API_KEY ?? "").trim();
  if (!apiKey) {
    return NextResponse.json({ ok: false, code: "designed_mail_off" }, { status: 503 });
  }

  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, message: "The request could not be read." }, { status: 400 });
  }

  // Honeypot: a filled field means a bot. Pretend success and send nothing.
  if (body.botcheck) return NextResponse.json({ ok: true });

  const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
  const email = typeof body.email === "string" ? body.email.trim().slice(0, 200) : "";
  const message = typeof body.message === "string" ? body.message.trim().slice(0, MAX_MESSAGE) : "";

  if (!name || !email || !message || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ ok: false, message: "Please fill in your name, a valid email and a message." }, { status: 400 });
  }

  const siteUrl = (process.env.SITE_URL ?? "https://brahimelhabchi.vercel.app").trim();
  const { subject, html, text } = buildContactEmail({ name, email, message }, siteUrl);
  const endpoint = `${(process.env.RESEND_API_BASE ?? "https://api.resend.com").replace(/\/+$/, "")}/emails`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM,
        to: [OWNER_EMAIL],
        reply_to: email,
        subject,
        html,
        text,
      }),
    });
    const result = (await response.json().catch(() => null)) as { id?: string; message?: string } | null;
    if (!response.ok) {
      return NextResponse.json(
        { ok: false, message: result?.message || "The mail service refused the message." },
        { status: 502 },
      );
    }
    return NextResponse.json({ ok: true, id: result?.id ?? null });
  } catch {
    return NextResponse.json({ ok: false, message: "The network did not answer. Check your connection and try again." }, { status: 502 });
  }
}
