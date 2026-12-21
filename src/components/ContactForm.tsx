"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useState } from "react";
import { RotateCcw, Send } from "lucide-react";
import { getProduct } from "@/data/products";

type FormState = "idle" | "sending" | "sent";

function EnquiryProduct({ editable }: { editable: boolean }) {
  const product = getProduct(useSearchParams().get("product") ?? "");
  if (!product) return null;

  return (
    <div className="form-product">
      <input type="hidden" name="product" value={product.slug} />
      <div><span>Product area</span><strong>{product.title}</strong></div>
      {editable && (
        <Link href="/contactus#enquiry" replace scroll={false} aria-label="Remove product from enquiry">
          Remove
        </Link>
      )}
    </div>
  );
}

export function ContactForm({ includeProduct = false }: { includeProduct?: boolean }) {
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState("");
  const [submissionId, setSubmissionId] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state !== "idle") return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const id = submissionId || crypto.randomUUID();
    setSubmissionId(id);
    setState("sending");
    setError("");

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(20000),
        body: JSON.stringify({
          name: fields.get("name"),
          phone: fields.get("phone"),
          email: fields.get("email"),
          company: fields.get("company"),
          product: fields.get("product"),
          description: fields.get("description"),
          website: fields.get("website"),
          submissionId: id,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.ok !== true) {
        throw new Error(result.error || "We couldn't send your enquiry. Please try again or email us directly.");
      }
      form.reset();
      setState("sent");
    } catch (reason) {
      setError(reason instanceof Error && reason.name !== "TimeoutError" ? reason.message : "We couldn't confirm delivery. Please try again or email us directly.");
      setState("idle");
    }
  }

  const resetForm = () => {
    setState("idle");
    setError("");
    setSubmissionId("");
  };

  return (
    <form className="detail-contact-form" onSubmit={onSubmit} aria-busy={state === "sending"}>
      {includeProduct && <Suspense fallback={null}><EnquiryProduct editable={state === "idle"} /></Suspense>}
      <label>Name<input name="name" autoComplete="name" required maxLength={120} disabled={state !== "idle"} /></label>
      <label>Contact number<input name="phone" type="tel" autoComplete="tel" required maxLength={40} disabled={state !== "idle"} /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required pattern=".+@.+[.].+" title="Enter an email address like name@example.com" maxLength={254} disabled={state !== "idle"} /></label>
      <label>Company (optional)<input name="company" autoComplete="organization" maxLength={160} disabled={state !== "idle"} /></label>
      <label className="form-description">Description<textarea name="description" rows={4} required maxLength={5000} disabled={state !== "idle"} /></label>
      <div className="form-honeypot" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="form-actions-row">
        <button type="submit" disabled={state !== "idle"}>
          <span>{state === "sending" ? "Sending…" : state === "sent" ? "Enquiry sent" : "Send enquiry"}</span>
          <Send size={18} strokeWidth={1.8} aria-hidden="true" />
        </button>
        {state === "sent" && (
          <button type="button" className="form-reset-btn" onClick={resetForm}>
            <RotateCcw size={15} strokeWidth={1.8} aria-hidden="true" />
            <span>Send another enquiry</span>
          </button>
        )}
      </div>
      {state === "sent" && <p className="form-status is-success" role="status">Thank you. Your enquiry has reached our team.</p>}
      {error && <p className="form-status is-error" role="alert">{error} <a href="mailto:info@212franchise.com">info@212franchise.com</a></p>}
    </form>
  );
}
