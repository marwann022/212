import { createHash } from "node:crypto";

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

  let data: { name: string; phone: string; email: string; company: string; description: string; submissionId: string };
  try {
    const raw = await request.text();
    if (Buffer.byteLength(raw) > 20000) {
      return Response.json({ error: "Your message is too long." }, { status: 413 });
    }
    const body: unknown = JSON.parse(raw);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("Please check your form details.");
    const values = body as Record<string, unknown>;
    if (field(values, "website", 200, false)) return Response.json({ ok: true });
    data = {
      name: field(values, "name", 120),
      phone: field(values, "phone", 40),
      email: field(values, "email", 254, false),
      company: field(values, "company", 160, false),
      description: field(values, "description", 5000),
      submissionId: field(values, "submissionId", 36),
    };
    if (/[\r\n\t]/.test(data.name)) throw new Error("Please check name.");
    if (data.email && !mailbox.test(data.email)) throw new Error("Please check email.");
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

  const fields = [["Name", data.name], ["Contact number", data.phone], ["Email", data.email], ["Company", data.company], ["Description", data.description]].filter(([, value]) => value);
  const reference = createHash("sha256").update(JSON.stringify(data)).digest("hex");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(12000),
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `212-inquiry-${reference}`,
      },
      body: JSON.stringify({
        from,
        to: [inbox],
        reply_to: data.email || undefined,
        subject: `New website enquiry — ${data.name}`,
        text: fields.map(([label, value]) => `${label}: ${value}`).join("\n\n") + `\n\nReference: ${data.submissionId}`,
        html: `<div style="font-family:Arial,sans-serif;color:#142a49;max-width:640px"><h1>New 212°F website enquiry</h1>${fields.map(([label, value]) => `<p><strong>${label}</strong><br>${escapeHtml(value).replace(/\n/g, "<br>")}</p>`).join("")}<p>Reference: ${data.submissionId}</p></div>`,
      }),
    });
    if (!response.ok) throw new Error(`Resend status ${response.status}`);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("inquiry_send_failed", { reference: data.submissionId, reason: error instanceof Error ? error.message : "unknown" });
    return Response.json({ error: unavailable }, { status: 502 });
  }
}
