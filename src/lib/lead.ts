import { SERVICE_INTERESTS, type ServiceInterest } from "./site";

export type Lead = {
  fullName: string;
  email: string;
  phone?: string;
  interest: ServiceInterest;
  note?: string;
  consent: true;
};

export type LeadValidation =
  | { ok: true; lead: Lead }
  | { ok: false; errors: Record<string, string> };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9 ()-]{7,20}$/;

function str(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

/** Validates an untrusted lead payload. Pure and side-effect free. */
export function validateLead(input: unknown): LeadValidation {
  const errors: Record<string, string> = {};
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return { ok: false, errors: { body: "Expected a JSON object." } };
  }
  const body = input as Record<string, unknown>;

  const fullName = str(body.fullName);
  if (fullName.length < 2 || fullName.length > 100) {
    errors.fullName = "Please enter your full name (2–100 characters).";
  }

  const email = str(body.email).toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) {
    errors.email = "Please enter a valid email address.";
  }

  const phone = str(body.phone);
  if (phone && !PHONE_RE.test(phone)) {
    errors.phone = "Please enter a valid WhatsApp or phone number, or leave it blank.";
  }

  const interestRaw = str(body.interest);
  const interest = SERVICE_INTERESTS.find((s) => s === interestRaw);
  if (!interest) {
    errors.interest = "Please choose what you are interested in.";
  }

  const note = str(body.note);
  if (note.length > 1000) {
    errors.note = "Please keep your note under 1,000 characters.";
  }

  if (body.consent !== true) {
    errors.consent = "Please tick the box so I can contact you.";
  }

  if (Object.keys(errors).length > 0 || !interest) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    lead: {
      fullName,
      email,
      phone: phone || undefined,
      interest,
      note: note || undefined,
      consent: true,
    },
  };
}
