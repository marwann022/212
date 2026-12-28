"use client";

import { useSite } from "@/components/layout/Locale";

import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useId, useRef, useState } from "react";
import { RotateCcw, Send, Undo2 } from "lucide-react";
import { localPath } from "@/lib/locale";
import {
  isSmartHomeProduct,
  validateInquiryInput,
  type InquiryFieldErrors,
  type InquiryFieldName,
} from "@/lib/inquiry-validation";

type FormState = "idle" | "sending" | "sent";

const FIELD_ORDER: InquiryFieldName[] = ["name", "phone", "email", "company", "description"];

function ContactFormInner({ includeProduct = false }: { includeProduct?: boolean }) {
  const { ar, products, locale } = useSite();
  const router = useRouter();
  const searchParams = useSearchParams();
  const productSlug = includeProduct ? (searchParams.get("product") ?? "") : "";
  const product = products.find((item) => item.slug === productSlug);
  const isPendingInterest = isSmartHomeProduct(product?.slug);
  const queryStatus = searchParams.get("enquiry");

  const [state, setState] = useState<FormState>(queryStatus === "sent" ? "sent" : "idle");
  const [error, setError] = useState(
    queryStatus === "error" ? (ar ? "تعذّر إرسال استفسارك. راجع البيانات وحاول مجددًا أو راسلنا على" : "We couldn't send your enquiry. Please check your details and try again, or email us at") : "",
  );
  const [fieldErrors, setFieldErrors] = useState<InquiryFieldErrors>({});
  const [submissionId, setSubmissionId] = useState("");
  const [submittedAsInterest, setSubmittedAsInterest] = useState(false);
  const [removedProduct, setRemovedProduct] = useState<{ slug: string; title: string } | null>(null);

  const formRef = useRef<HTMLFormElement>(null);
  const sendingRef = useRef(false);
  const idPrefix = useId();

  const clearFieldError = (field: InquiryFieldName) => {
    setSubmissionId("");
    setError("");
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const focusFirstInvalid = (errors: InquiryFieldErrors) => {
    const form = formRef.current;
    if (!form) return;
    for (const key of FIELD_ORDER) {
      if (errors[key]) {
        const el = form.elements.namedItem(key);
        if (el instanceof HTMLElement) {
          el.focus();
        }
        break;
      }
    }
  };

  const handleRemoveProduct = () => {
    if (!product) return;
    setRemovedProduct({ slug: product.slug, title: product.title });
    setSubmissionId("");
    router.replace(localPath("/contactus#enquiry", locale), { scroll: false });
  };

  const handleUndoRemove = () => {
    if (!removedProduct) return;
    const restoredSlug = removedProduct.slug;
    setRemovedProduct(null);
    setSubmissionId("");
    router.replace(localPath(`/contactus?product=${restoredSlug}#enquiry`, locale), { scroll: false });
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state !== "idle" || sendingRef.current) return;

    const form = event.currentTarget;
    const fields = new FormData(form);

    const validated = validateInquiryInput({
      name: fields.get("name"),
      phone: fields.get("phone"),
      email: fields.get("email"),
      company: fields.get("company"),
      product: fields.get("product"),
      description: fields.get("description"),
    }, locale);

    if (!validated.ok) {
      setFieldErrors(validated.fieldErrors);
      setError("");
      focusFirstInvalid(validated.fieldErrors);
      return;
    }

    const id = submissionId || crypto.randomUUID();
    setSubmissionId(id);
    sendingRef.current = true;
    setState("sending");
    setError("");
    setFieldErrors({});

    try {
      const response = await fetch(ar ? "/api/inquiry?lang=ar" : "/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(20000),
        body: JSON.stringify({
          name: validated.data.name,
          phone: validated.data.phone,
          email: validated.data.email,
          company: validated.data.company,
          product: validated.data.productSlug,
          description: validated.data.description,
          website: fields.get("website"),
          submissionId: id,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.ok !== true) {
        if (result.fieldErrors && typeof result.fieldErrors === "object") {
          const serverFieldErrors = result.fieldErrors as InquiryFieldErrors;
          setFieldErrors(serverFieldErrors);
          focusFirstInvalid(serverFieldErrors);
          setState("idle");
          return;
        }
        throw new Error(
          typeof result.error === "string" && result.error
            ? result.error
            : "We couldn't send your enquiry right now. Please try again or email us at",
        );
      }
      form.reset();
      setSubmittedAsInterest(isPendingInterest);
      setRemovedProduct(null);
      setSubmissionId("");
      setState("sent");
    } catch (reason) {
      const message =
        reason instanceof Error && reason.name !== "TimeoutError"
          ? reason.message
          : "We couldn't confirm delivery. Please try again or email us at";
      setError(ar ? "تعذّر تأكيد استلام طلبك. حاول مرة أخرى أو راسلنا على" : message);
      setState("idle");
    } finally {
      sendingRef.current = false;
    }
  }

  const resetForm = () => {
    setState("idle");
    setError("");
    setFieldErrors({});
    setSubmissionId("");
    setSubmittedAsInterest(false);
    setRemovedProduct(null);
  };

  const errorId = (field: InquiryFieldName) => `${idPrefix}-${field}-error`;
  const submitLabel =
    state === "sending"
      ? (ar ? "جارٍ الإرسال…" : "Sending…")
      : state === "sent"
        ? submittedAsInterest
          ? (ar ? "تم تسجيل اهتمامك" : "Interest registered")
          : (ar ? "استلمنا استفسارك" : "Enquiry received")
        : isPendingInterest
          ? (ar ? "سجّل اهتمامك" : "Register interest")
          : (ar ? "أرسل استفسارك" : "Send enquiry");

  const descriptionPlaceholder =
    product?.briefPlaceholder ?? (ar ? "حدّثنا عن السوق أو المنتج أو الشراكة التي تسعى إليها…" : "Tell us about your market, product, or partnership goals…");

  return (
    <form
      ref={formRef}
      className="detail-contact-form"
      action={ar ? "/api/inquiry?lang=ar" : "/api/inquiry"}
      method="post"
      noValidate
      onSubmit={onSubmit}
      aria-busy={state === "sending"}
    >
      {fieldErrors.product && <p className="form-field-error" role="alert">{fieldErrors.product}</p>}
      {product && (
        <div className="form-product">
          <input type="hidden" name="product" value={product.slug} />
          <div>
            <span>{ar ? "مجال المنتج" : "Product area"}</span>
            <strong>{product.title}</strong>
          </div>
          {state === "idle" && (
            <button
              type="button"
              className="form-product-remove"
              onClick={handleRemoveProduct}
              aria-label={ar ? `إزالة ${product.title} من الاستفسار` : `Remove ${product.title} from enquiry`}
            >
              {ar ? "إزالة" : "Remove"}
            </button>
          )}
        </div>
      )}

      {!product && removedProduct && state === "idle" && (
        <div className="form-undo-bar" role="status" aria-live="polite">
          <span>{ar ? <>تمت إزالة <strong>{removedProduct.title}</strong>.</> : <>Removed <strong>{removedProduct.title}</strong>.</>}</span>
          <button
            type="button"
            className="form-undo-btn"
            onClick={handleUndoRemove}
          >
            <Undo2 size={14} strokeWidth={2} aria-hidden="true" />
            <span>{ar ? "تراجع" : "Undo"}</span>
          </button>
        </div>
      )}

      <label htmlFor={`${idPrefix}-name`}>
        {ar ? "الاسم" : "Name"}
        <input
          id={`${idPrefix}-name`}
          name="name"
          dir="auto"
          autoComplete="name"
          required
          maxLength={120}
          disabled={state !== "idle"}
          aria-invalid={Boolean(fieldErrors.name) || undefined}
          aria-describedby={fieldErrors.name ? errorId("name") : undefined}
          onChange={() => clearFieldError("name")}
        />
        {fieldErrors.name && (
          <span className="form-field-error" id={errorId("name")} role="alert">
            {fieldErrors.name}
          </span>
        )}
      </label>

      <label htmlFor={`${idPrefix}-phone`}>
        {ar ? "رقم الهاتف" : "Contact number"}
        <input
          id={`${idPrefix}-phone`}
          name="phone"
          type="tel"
          dir="ltr"
          autoComplete="tel"
          required
          maxLength={40}
          disabled={state !== "idle"}
          aria-invalid={Boolean(fieldErrors.phone) || undefined}
          aria-describedby={fieldErrors.phone ? errorId("phone") : undefined}
          onChange={() => clearFieldError("phone")}
        />
        {fieldErrors.phone && (
          <span className="form-field-error" id={errorId("phone")} role="alert">
            {fieldErrors.phone}
          </span>
        )}
      </label>

      <label htmlFor={`${idPrefix}-email`}>
        {ar ? "البريد الإلكتروني" : "Email"}
        <input
          id={`${idPrefix}-email`}
          name="email"
          type="email"
          dir="ltr"
          autoComplete="email"
          required
          maxLength={254}
          disabled={state !== "idle"}
          aria-invalid={Boolean(fieldErrors.email) || undefined}
          aria-describedby={fieldErrors.email ? errorId("email") : undefined}
          onChange={() => clearFieldError("email")}
        />
        {fieldErrors.email && (
          <span className="form-field-error" id={errorId("email")} role="alert">
            {fieldErrors.email}
          </span>
        )}
      </label>

      <label htmlFor={`${idPrefix}-company`}>
        {ar ? "اسم الشركة (اختياري)" : "Company (optional)"}
        <input
          id={`${idPrefix}-company`}
          name="company"
          dir="auto"
          autoComplete="organization"
          maxLength={160}
          disabled={state !== "idle"}
          aria-invalid={Boolean(fieldErrors.company) || undefined}
          aria-describedby={fieldErrors.company ? errorId("company") : undefined}
          onChange={() => clearFieldError("company")}
        />
        {fieldErrors.company && (
          <span className="form-field-error" id={errorId("company")} role="alert">
            {fieldErrors.company}
          </span>
        )}
      </label>

      <label className="form-description" htmlFor={`${idPrefix}-description`}>
        {ar ? "تفاصيل الاستفسار" : "Description"}
        <textarea
          id={`${idPrefix}-description`}
          name="description"
          dir="auto"
          rows={4}
          required
          maxLength={5000}
          placeholder={descriptionPlaceholder}
          disabled={state !== "idle"}
          aria-invalid={Boolean(fieldErrors.description) || undefined}
          aria-describedby={fieldErrors.description ? errorId("description") : undefined}
          onChange={() => clearFieldError("description")}
        />
        {fieldErrors.description && (
          <span className="form-field-error" id={errorId("description")} role="alert">
            {fieldErrors.description}
          </span>
        )}
      </label>

      <div className="form-honeypot" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>
          {ar ? "اترك هذا الحقل فارغًا" : "Leave this empty"}
          <input id={`${idPrefix}-website`} name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="form-actions-row">
        <button type="submit" disabled={state !== "idle"}>
          <span>{submitLabel}</span>
          <Send size={18} strokeWidth={1.8} aria-hidden="true" />
        </button>
        {state === "sent" && (
          <button type="button" className="form-reset-btn" onClick={resetForm}>
            <RotateCcw size={15} strokeWidth={1.8} aria-hidden="true" />
            <span>{ar ? "أرسل استفسارًا آخر" : "Send another enquiry"}</span>
          </button>
        )}
      </div>

      {state === "sent" && (
        <p className="form-status is-success" role="status">
          {submittedAsInterest
            ? (ar ? "شكرًا لك. سجّلنا اهتمامك وسنتواصل معك قريبًا." : "Thank you. Your interest has been registered.")
            : (ar ? "شكرًا لك. استلمنا استفسارك وسنتواصل معك قريبًا." : "Thank you. Your enquiry has been received.")}
        </p>
      )}
      {error && (
        <p className="form-status is-error" role="alert">
          {error.replace(/\s*info@212franchise\.com\.?\s*$/i, "")}{" "}
          <a dir="ltr" href="mailto:info@212franchise.com">info@212franchise.com</a>
        </p>
      )}
    </form>
  );
}

export function ContactForm({ includeProduct = false }: { includeProduct?: boolean }) {
  return (
    <Suspense fallback={null}>
      <ContactFormInner includeProduct={includeProduct} />
    </Suspense>
  );
}

function ContactEnquiryPanelInner() {
  const { ar } = useSite();
  const searchParams = useSearchParams();
  const productSlug = searchParams.get("product") ?? "";
  const isSmartHome = isSmartHomeProduct(productSlug);

  return (
    <section className="ep-contact-form-panel" id="enquiry" aria-labelledby="enquiry-heading" tabIndex={-1}>
      <p className="ep-label"><span className="tabular-nums">02</span>{isSmartHome ? (ar ? "تسجيل الاهتمام" : "REGISTER INTEREST") : (ar ? "تفاصيل المشروع" : "SEND A BRIEF")}</p>
      <h2 id="enquiry-heading">{isSmartHome ? (ar ? "سجّل اهتمامك." : "Register interest.") : (ar ? "أرسل تفاصيل مشروعك." : "Send a brief.")}</h2>
      <p>
        {isSmartHome
          ? (ar ? "اتفاقيات الامتياز قيد الإعداد. أخبرنا أين ترغب في تقديم أنظمة المنازل الذكية." : "Franchise agreements are in progress. Tell us where you’d like to offer smart home systems.")
          : (ar ? "أخبرنا عن مشروعك. سيراجع فريقنا التفاصيل ويتواصل معك عبر البريد الإلكتروني أو الهاتف." : "Tell us about your project. Our team will review your brief and follow up by email or phone.")}
      </p>
      <ContactForm includeProduct />
    </section>
  );
}

export function ContactEnquiryPanel() {
  const { ar } = useSite();
  return (
    <Suspense
      fallback={
        <section className="ep-contact-form-panel" id="enquiry" aria-labelledby="enquiry-heading" tabIndex={-1}>
          <p className="ep-label"><span className="tabular-nums">02</span>{ar ? "تفاصيل المشروع" : "SEND A BRIEF"}</p>
          <h2 id="enquiry-heading">{ar ? "أرسل تفاصيل مشروعك." : "Send a brief."}</h2>
          <p>{ar ? "أخبرنا عن مشروعك. سيراجع فريقنا التفاصيل ويتواصل معك عبر البريد الإلكتروني أو الهاتف." : "Tell us about your project. Our team will review your brief and follow up by email or phone."}</p>
          <ContactForm includeProduct />
        </section>
      }
    >
      <ContactEnquiryPanelInner />
    </Suspense>
  );
}
