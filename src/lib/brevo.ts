import "server-only";
import type { Lead } from "./lead";

/**
 * Brevo adapter (stub until Brevo setup is finished).
 *
 * Configure with:
 *   BREVO_API_KEY   – Brevo v3 API key
 *   BREVO_LIST_ID   – numeric ID of the contact list for website leads
 *   BREVO_SEND_CUSTOM_ATTRIBUTES=true – optional; only once the custom contact
 *     attributes WHATSAPP_NUMBER, SERVICE_INTEREST, PROJECT_NOTE, CONSENT_AT,
 *     LEAD_SOURCE exist in the Brevo account (Brevo rejects unknown attributes).
 *
 * When unconfigured it never calls the network and returns { ok: true, mode: "stub" }.
 */
export type BrevoResult =
  | { ok: true; mode: "stub"; message: string }
  | { ok: true; mode: "live"; message: string }
  | { ok: false; mode: "live"; message: string; status?: number };

const BREVO_CONTACTS_URL = "https://api.brevo.com/v3/contacts";

export function brevoConfig(): { apiKey: string; listId: number } | null {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  const listId = Number(process.env.BREVO_LIST_ID);
  if (!apiKey || !Number.isInteger(listId) || listId <= 0) return null;
  return { apiKey, listId };
}

function splitName(fullName: string): { first: string; last: string } {
  const parts = fullName.split(/\s+/);
  return { first: parts[0] ?? "", last: parts.slice(1).join(" ") };
}

export async function addLeadToBrevo(lead: Lead): Promise<BrevoResult> {
  const config = brevoConfig();
  if (!config) {
    return {
      ok: true,
      mode: "stub",
      message: "Brevo is not configured yet; lead accepted but not forwarded.",
    };
  }

  const { first, last } = splitName(lead.fullName);
  const attributes: Record<string, string> = { FIRSTNAME: first, LASTNAME: last };
  if (process.env.BREVO_SEND_CUSTOM_ATTRIBUTES === "true") {
    attributes.SERVICE_INTEREST = lead.interest;
    attributes.CONSENT_AT = new Date().toISOString();
    attributes.LEAD_SOURCE = "xceltech.com.ng website form";
    if (lead.phone) attributes.WHATSAPP_NUMBER = lead.phone;
    if (lead.note) attributes.PROJECT_NOTE = lead.note;
  }

  try {
    const res = await fetch(BREVO_CONTACTS_URL, {
      method: "POST",
      headers: {
        "api-key": config.apiKey,
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({
        email: lead.email,
        attributes,
        listIds: [config.listId],
        updateEnabled: true,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) return { ok: true, mode: "live", message: "Lead added to Brevo." };
    return { ok: false, mode: "live", status: res.status, message: "Brevo rejected the request." };
  } catch {
    return { ok: false, mode: "live", message: "Could not reach Brevo." };
  }
}
