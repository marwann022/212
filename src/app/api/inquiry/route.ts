import { createHash } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
import { after } from "next/server";
import { getProduct } from "@/data/products";

const unavailable = "We couldn't send your enquiry right now. Please email us directly at";
const invalidCharacters = /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/;
// Only one plain mailbox may be used in Reply-To, never a list or a display name.
const mailbox = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;

function field(body: Record<string, unknown>, key: string, max: number, required = true) {
  const raw = body[key];
  if (!required && (raw === null || raw === undefined)) return "";
  if (typeof raw !== "string") throw new Error(`Please check ${key}.`);
  const value = raw.trim();
  if ((required && !value) || value.length > max || invalidCharacters.test(value)) {
    throw new Error(`Please check ${key}.`);
  }
  return value;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character] || character);
}

// Keep all visitor-supplied text out of mail sent to an unverified address.
const confirmation = {
  subject: "We’ve received your enquiry | 212°F Franchise Egypt",
  text: [
    "Thank you for contacting 212°F Franchise Egypt.",
    "We’ve received your enquiry. Our team will get in touch with you as soon as possible.",
    "If you’d like to add any details, simply reply to this email.",
    "The 212°F Franchise Egypt team",
  ].join("\n\n"),
  html: `<div lang="en" style="max-width:540px;margin:0 auto;padding:28px 20px;font:16px/1.6 Arial,sans-serif;color:#282828">
    <img src="https://212franchise.com/images/brand/212-logo.png" alt="212°F Franchise Egypt" width="112" height="79" style="display:block">
    <h1 style="margin:28px 0 16px;color:#253c5f;font-size:28px;line-height:1.2">We’ve received your enquiry.</h1>
    <p>Thank you for contacting 212°F Franchise Egypt. Our team will get in touch with you as soon as possible.</p>
    <p>If you’d like to add any details, simply reply to this email.</p>
    <p style="margin:28px 0 0;padding-top:16px;border-top:2px solid #d0252a;color:#253c5f"><strong>The 212°F Franchise Egypt team</strong><br>
      <a href="https://212franchise.com/" style="color:#253c5f">212franchise.com</a></p>
  </div>`,
};

type Email = {
  from: string;
  to: string[];
  reply_to: string;
  subject: string;
  text: string;
  html: string;
};

async function sendEmail(apiKey: string, key: string, email: Email, retry = false): Promise<void> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    signal: AbortSignal.timeout(12000),
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": key,
    },
    body: JSON.stringify(email),
  }).catch((error: unknown) => {
    if (!retry) throw error;
    return null;
  });
  if (response?.ok) return;
  if (retry && (!response || response.status === 429 || response.status >= 500)) {
    await delay(1200);
    return sendEmail(apiKey, key, email);
  }
  throw new Error(`Resend status ${response?.status}`);
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  let sameHost = false;
  try { sameHost = Boolean(origin && new URL(origin).host === request.headers.get("host")); } catch { /* Invalid origin. */ }
  if (!sameHost || request.headers.get("sec-fetch-site") === "cross-site") {
    return Response.json({ error: "Please submit the form from this website." }, { status: 403 });
  }
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") || "")) {
    return Response.json({ error: "Invalid request format." }, { status: 415 });
  }
  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > 20000) {
    return Response.json({ error: "Your message is too long." }, { status: 413 });
  }

  let data: { name: string; phone: string; email: string; company: string; product?: string; description: string; submissionId: string };
  try {
    const raw = await request.text();
    if (Buffer.byteLength(raw) > 20000) {
      return Response.json({ error: "Your message is too long." }, { status: 413 });
    }
    const body: unknown = JSON.parse(raw);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("Please check your form details.");
    const values = body as Record<string, unknown>;
    if (field(values, "website", 200, false)) return Response.json({ ok: true });
    const productSlug = field(values, "product", 100, false);
    const product = getProduct(productSlug);
    if (productSlug && !product) throw new Error("Please check the product area.");
    data = {
      name: field(values, "name", 120),
      phone: field(values, "phone", 40),
      email: field(values, "email", 254),
      company: field(values, "company", 160, false),
      product: product?.title,
      description: field(values, "description", 5000),
      submissionId: field(values, "submissionId", 36),
    };
    if (/[\r\n\t]/.test(data.name)) throw new Error("Please check name.");
    if (!mailbox.test(data.email)) throw new Error("Please enter a valid email address.");
    if (!/^[a-f\d]{8}-[a-f\d]{4}-4[a-f\d]{3}-[89ab][a-f\d]{3}-[a-f\d]{12}$/i.test(data.submissionId)) {
      throw new Error("Please refresh the page and try again.");
    }
  } catch (error) {
    return Response.json({ error: error instanceof SyntaxError ? "Invalid request format." : error instanceof Error ? error.message : "Please check your form details." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const inbox = process.env.FORM_INBOX || "info@212franchise.com";
  if (!apiKey || !from) return Response.json({ error: unavailable }, { status: 503 });

  const fields = [
    ["Name", data.name], ["Contact number", data.phone], ["Email", data.email],
    ["Company", data.company], ["Product area", data.product ?? ""], ["Description", data.description],
  ].filter(([, value]) => value);
  const reference = createHash("sha256").update(JSON.stringify(data)).digest("hex");
  try {
    await sendEmail(apiKey, `212-inquiry-${reference}`, {
      from,
      to: [inbox],
      reply_to: data.email,
      subject: `New website enquiry — ${data.name}`,
      text: fields.map(([label, value]) => `${label}: ${value}`).join("\n\n") + `\n\nReference: ${data.submissionId}`,
      html: `<div style="font-family:Arial,sans-serif;color:#142a49;max-width:640px"><h1>New 212°F website enquiry</h1>${fields.map(([label, value]) => `<p><strong>${label}</strong><br>${escapeHtml(value).replace(/\n/g, "<br>")}</p>`).join("")}<p>Reference: ${data.submissionId}</p></div>`,
    });
  } catch (error) {
    console.error("inquiry_send_failed", { reference: data.submissionId, reason: error instanceof Error ? error.message : "unknown" });
    return Response.json({ error: unavailable }, { status: 502 });
  }

  // Only acknowledge accepted enquiries. A receipt failure must not prompt resubmission.
  if (data.email.toLowerCase() !== inbox.toLowerCase()) {
    after(async () => {
      try {
        await sendEmail(apiKey, `212-confirmation-${reference}`, {
          from,
          to: [data.email],
          reply_to: inbox,
          ...confirmation,
        }, true);
      } catch (error) {
        console.error("inquiry_confirmation_failed", { reference: data.submissionId, reason: error instanceof Error ? error.message : "unknown" });
      }
    });
  }
  return Response.json({ ok: true });
}
