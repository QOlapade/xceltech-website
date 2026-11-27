import { validateLead } from "@/lib/lead";
import { addLeadToBrevo } from "@/lib/brevo";

const MAX_BODY_BYTES = 10_000;

export async function POST(request: Request) {
  let payload: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return Response.json({ ok: false, errors: { body: "Request is too large." } }, { status: 413 });
    }
    payload = JSON.parse(text);
  } catch {
    return Response.json({ ok: false, errors: { body: "Invalid JSON body." } }, { status: 400 });
  }

  // Honeypot: real visitors never fill the hidden "company" field.
  if (typeof payload === "object" && payload !== null && "company" in payload) {
    const hp = (payload as Record<string, unknown>).company;
    if (typeof hp === "string" && hp.trim() !== "") {
      return Response.json({ ok: true, mode: "stub", message: "Thanks." });
    }
  }

  const result = validateLead(payload);
  if (!result.ok) {
    return Response.json({ ok: false, errors: result.errors }, { status: 400 });
  }

  const brevo = await addLeadToBrevo(result.lead);
  if (!brevo.ok) {
    console.error("[lead] Brevo forwarding failed", { status: brevo.status, message: brevo.message });
    return Response.json(
      { ok: false, mode: brevo.mode, message: "Sorry, something went wrong. Please message me on WhatsApp." },
      { status: 502 },
    );
  }

  console.info("[lead] accepted", { mode: brevo.mode, interest: result.lead.interest });
  return Response.json({
    ok: true,
    mode: brevo.mode,
    message: brevo.message,
    interest: result.lead.interest,
  });
}
