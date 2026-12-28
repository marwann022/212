export const SMART_HOME_SLUG = "smart-home-device";

export type InquiryFieldName = "name" | "phone" | "email" | "company" | "product" | "description";
export type InquiryFieldErrors = Partial<Record<InquiryFieldName, string>>;

const INVALID_CHARACTERS = /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/;
// Only one plain mailbox may be used in Reply-To, never a list or a display name.
const MAILBOX_REGEX =
  /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;
const ALLOWED_PHONE_CHARS = /^[+\d\s().-]+$/;

const ARABIC_INDIC_ZERO = 0x0660;
const EASTERN_ARABIC_ZERO = 0x06f0;

export function normalizeDigits(value: string): string {
  let out = "";
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code >= ARABIC_INDIC_ZERO && code <= ARABIC_INDIC_ZERO + 9) {
      out += String(code - ARABIC_INDIC_ZERO);
    } else if (code >= EASTERN_ARABIC_ZERO && code <= EASTERN_ARABIC_ZERO + 9) {
      out += String(code - EASTERN_ARABIC_ZERO);
    } else {
      out += value[i];
    }
  }
  return out;
}

export function normalizePhone(raw: string): string {
  return normalizeDigits(raw).trim().replace(/\s+/g, " ");
}

export function isValidPhone(raw: string): boolean {
  const normalized = normalizePhone(raw);
  if (!normalized || normalized.length > 40 || INVALID_CHARACTERS.test(normalized)) {
    return false;
  }
  if (!ALLOWED_PHONE_CHARS.test(normalized)) {
    return false;
  }
  // Only allow '+' at the very beginning if present.
  const plusIndex = normalized.indexOf("+");
  if (plusIndex > 0 || normalized.indexOf("+", plusIndex + 1) !== -1) {
    return false;
  }
  const digitCount = (normalized.match(/\d/g) ?? []).length;
  return digitCount >= 7 && digitCount <= 15;
}

export function isValidEmail(raw: string): boolean {
  const trimmed = raw.trim();
  return Boolean(trimmed) && trimmed.length <= 254 && !INVALID_CHARACTERS.test(trimmed) && MAILBOX_REGEX.test(trimmed);
}

export interface RawInquiryInput {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  company?: unknown;
  product?: unknown;
  description?: unknown;
}

export interface ValidatedInquiryInput {
  name: string;
  phone: string;
  email: string;
  company: string;
  productSlug: string;
  description: string;
}

export function validateInquiryInput(
  input: RawInquiryInput,
  locale: "en" | "ar" = "en",
): { ok: true; data: ValidatedInquiryInput } | { ok: false; error: string; fieldErrors: InquiryFieldErrors } {
  const ar = locale === "ar";
  const fieldErrors: InquiryFieldErrors = {};

  const readString = (value: unknown) => (typeof value === "string" ? value.trim() : "");

  const name = readString(input.name);
  if (!name) {
    fieldErrors.name = ar ? "أدخل اسمك." : "Please enter your name.";
  } else if (name.length > 120 || INVALID_CHARACTERS.test(name) || /[\r\n\t]/.test(name)) {
    fieldErrors.name = ar ? "أدخل اسمًا صحيحًا لا يتجاوز 120 حرفًا." : "Please enter a valid name (up to 120 characters).";
  }

  const rawPhone = typeof input.phone === "string" ? input.phone : "";
  const phone = normalizePhone(rawPhone);
  if (!phone) {
    fieldErrors.phone = ar ? "أدخل رقم هاتفك." : "Please enter your contact number.";
  } else if (!isValidPhone(phone)) {
    fieldErrors.phone = ar ? "أدخل رقم هاتف صحيحًا من 7 إلى 15 رقمًا." : "Please enter a valid phone number using digits and standard separators.";
  }

  const email = readString(input.email);
  if (!email) {
    fieldErrors.email = ar ? "أدخل بريدك الإلكتروني." : "Please enter your email address.";
  } else if (!isValidEmail(email)) {
    fieldErrors.email = ar ? "أدخل عنوان بريد إلكتروني صحيحًا." : "Please enter a valid email address like name@example.com.";
  }

  const company = readString(input.company);
  if (company && (company.length > 160 || INVALID_CHARACTERS.test(company))) {
    fieldErrors.company = ar ? "يجب ألا يتجاوز اسم الشركة 160 حرفًا." : "Please keep the company name under 160 characters.";
  }

  const productSlug = readString(input.product);
  if (productSlug && (productSlug.length > 100 || INVALID_CHARACTERS.test(productSlug))) {
    fieldErrors.product = ar ? "راجع مجال المنتج المختار." : "Please check the selected product area.";
  }

  const description = readString(input.description);
  if (!description) {
    fieldErrors.description = ar ? "اكتب نبذة قصيرة عن مشروعك أو استفسارك." : "Please tell us briefly about your project or enquiry.";
  } else if (description.length > 5000 || INVALID_CHARACTERS.test(description)) {
    fieldErrors.description = ar ? "يجب ألا يتجاوز الوصف 5000 حرف." : "Please keep your description under 5,000 characters.";
  }

  const firstError = Object.values(fieldErrors)[0];
  if (firstError) {
    return { ok: false, error: firstError, fieldErrors };
  }

  return {
    ok: true,
    data: {
      name,
      phone,
      email,
      company,
      productSlug,
      description,
    },
  };
}

export function isSmartHomeProduct(slug: string | undefined | null): boolean {
  return slug === SMART_HOME_SLUG;
}
