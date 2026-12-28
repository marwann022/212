import { createHash, randomUUID } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
import { after } from "next/server";
import { getProduct } from "@/data/products";
import {
  isSmartHomeProduct,
  validateInquiryInput,
  type RawInquiryInput,
} from "@/lib/inquiry-validation";

const unavailable = "We couldn't send your enquiry right now. Please try again or email us at";
const UUID_V4_REGEX = /^[a-f\d]{8}-[a-f\d]{4}-4[a-f\d]{3}-[89ab][a-f\d]{3}-[a-f\d]{12}$/i;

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

const arabicConfirmation = {
  subject: "استلمنا استفسارك | 212°F فرانشايز إيجيبت",
  text: [
    "شكرًا لتواصلك مع 212°F فرانشايز إيجيبت.",
    "استلمنا استفسارك وسيتواصل معك فريقنا في أقرب وقت.",
    "يمكنك إضافة أي تفاصيل بالرد على هذه الرسالة.",
    "فريق 212°F فرانشايز إيجيبت",
  ].join("\n\n"),
  html: `<div lang="ar" dir="rtl" style="max-width:540px;margin:0 auto;padding:28px 20px;font:16px/1.8 Arial,sans-serif;color:#282828">
    <img src="https://212franchise.com/images/brand/212-logo.png" alt="212°F فرانشايز إيجيبت" width="112" height="79" style="display:block">
    <h1 style="margin:28px 0 16px;color:#253c5f;font-size:28px">استلمنا استفسارك.</h1>
    <p>شكرًا لتواصلك مع <bdi dir="ltr">212°F</bdi> فرانشايز إيجيبت. سيتواصل معك فريقنا في أقرب وقت.</p>
    <p>يمكنك إضافة أي تفاصيل بالرد على هذه الرسالة.</p>
    <p style="margin:28px 0 0;padding-top:16px;border-top:2px solid #d0252a;color:#253c5f"><strong>فريق <bdi dir="ltr">212°F</bdi> فرانشايز إيجيبت</strong><br>
      <a href="https://212franchise.com/ar" dir="ltr" style="color:#253c5f">212franchise.com</a></p>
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

function redirectToContact(request: Request, status: "sent" | "error") {
  const prefix = new URL(request.url).searchParams.get("lang") === "ar" ? "/ar" : "";
  const url = new URL(`${prefix}/contactus?enquiry=${status}#enquiry`, request.url);
  return Response.redirect(url, 303);
}

export async function POST(request: Request) {
  const ar = new URL(request.url).searchParams.get("lang") === "ar";
  const contentType = request.headers.get("content-type") || "";
  const isJson = /^application\/json(?:\s*;|$)/i.test(contentType);
  const isForm = /^application\/x-www-form-urlencoded(?:\s*;|$)/i.test(contentType);

  const origin = request.headers.get("origin");
  let sameHost = false;
  try {
    sameHost = Boolean(origin && new URL(origin).host === request.headers.get("host"));
  } catch {
    /* Invalid origin. */
  }
  if (!sameHost || request.headers.get("sec-fetch-site") === "cross-site") {
    return Response.json({ error: "Please submit the form from this website." }, { status: 403 });
  }
  if (!isJson && !isForm) {
    return Response.json({ error: "Invalid request format." }, { status: 415 });
  }
  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > 20000) {
    return isForm
      ? redirectToContact(request, "error")
      : Response.json({ error: "Your message is too long." }, { status: 413 });
  }

  let rawValues: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (Buffer.byteLength(raw) > 20000) {
      return isForm
        ? redirectToContact(request, "error")
        : Response.json({ error: "Your message is too long." }, { status: 413 });
    }
    if (isJson) {
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Please check your form details.");
      }
      rawValues = parsed as Record<string, unknown>;
    } else {
      const params = new URLSearchParams(raw);
      rawValues = Object.fromEntries(params.entries());
    }
  } catch (error) {
    if (isForm) return redirectToContact(request, "error");
    return Response.json(
      { error: error instanceof SyntaxError ? "Invalid request format." : "Please check your form details." },
      { status: 400 },
    );
  }

  const honeypot = typeof rawValues.website === "string" ? rawValues.website.trim() : "";
  if (honeypot) {
    return isForm ? redirectToContact(request, "sent") : Response.json({ ok: true });
  }

  const validation = validateInquiryInput(rawValues as RawInquiryInput, ar ? "ar" : "en");
  if (!validation.ok) {
    if (isForm) return redirectToContact(request, "error");
    return Response.json({ error: validation.error, fieldErrors: validation.fieldErrors }, { status: 400 });
  }

  const product = validation.data.productSlug ? getProduct(validation.data.productSlug) : undefined;
  if (validation.data.productSlug && !product) {
    if (isForm) return redirectToContact(request, "error");
    const error = ar ? "راجع مجال المنتج المختار." : "Please check the product area.";
    return Response.json(
      { error, fieldErrors: { product: error } },
      { status: 400 },
    );
  }

  const rawSubmissionId = typeof rawValues.submissionId === "string" ? rawValues.submissionId.trim() : "";
  const submissionId = isForm ? (UUID_V4_REGEX.test(rawSubmissionId) ? rawSubmissionId : randomUUID()) : rawSubmissionId;
  if (!UUID_V4_REGEX.test(submissionId)) {
    return Response.json({ error: "Please refresh the page and try again." }, { status: 400 });
  }

  const data = {
    name: validation.data.name,
    phone: validation.data.phone,
    email: validation.data.email,
    company: validation.data.company,
    product: product?.title,
    productSlug: product?.slug,
    description: validation.data.description,
    submissionId,
  };

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const inbox = process.env.FORM_INBOX || "info@212franchise.com";
  if (!apiKey || !from) {
    return isForm
      ? redirectToContact(request, "error")
      : Response.json({ error: unavailable }, { status: 503 });
  }

  const isPendingInterest = isSmartHomeProduct(data.productSlug);
  const fields = [
    ["Name", data.name],
    ["Contact number", data.phone],
    ["Email", data.email],
    ["Company", data.company],
    ["Product area", data.product ?? ""],
    ["Status", isPendingInterest ? "Pending launch (interest registration)" : ""],
    ["Description", data.description],
  ].filter(([, value]) => value);

  const reference = createHash("sha256").update(JSON.stringify(data)).digest("hex");
  const subjectPrefix = isPendingInterest ? "New interest registration (pending launch)" : "New website enquiry";
  try {
    await sendEmail(apiKey, `212-inquiry-${reference}`, {
      from,
      to: [inbox],
      reply_to: data.email,
      subject: `${subjectPrefix} — ${data.name}`,
      text: fields.map(([label, value]) => `${label}: ${value}`).join("\n\n") + `\n\nReference: ${data.submissionId}`,
      html: `<div style="font-family:Arial,sans-serif;color:#142a49;max-width:640px"><h1>${escapeHtml(subjectPrefix)}</h1>${fields.map(([label, value]) => `<p><strong>${label}</strong><br>${escapeHtml(value).replace(/\n/g, "<br>")}</p>`).join("")}<p>Reference: ${data.submissionId}</p></div>`,
    });
  } catch (error) {
    console.error("inquiry_send_failed", { reference: data.submissionId, reason: error instanceof Error ? error.message : "unknown" });
    return isForm
      ? redirectToContact(request, "error")
      : Response.json({ error: unavailable }, { status: 502 });
  }

  // Only acknowledge accepted enquiries. A receipt failure must not prompt resubmission.
  if (data.email.toLowerCase() !== inbox.toLowerCase()) {
    after(async () => {
      try {
        await sendEmail(apiKey, `212-confirmation-${reference}`, {
          from,
          to: [data.email],
          reply_to: inbox,
          ...(ar ? arabicConfirmation : confirmation),
        }, true);
      } catch (error) {
        console.error("inquiry_confirmation_failed", { reference: data.submissionId, reason: error instanceof Error ? error.message : "unknown" });
      }
    });
  }

  return isForm ? redirectToContact(request, "sent") : Response.json({ ok: true });
}
