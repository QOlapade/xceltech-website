"use client";

import { useState, type FormEvent } from "react";
import { SERVICE_INTERESTS, site } from "@/lib/site";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "done" }
  | { kind: "error"; message: string; fields: Record<string, string> };

const input =
  "mt-1.5 block w-full rounded-lg border border-ink/20 bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-ink/40 focus:border-oxblood focus:outline-none focus:ring-2 focus:ring-oxblood/20";
const label = "block text-sm font-semibold text-ink";

export function LeadForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      fullName: String(fd.get("fullName") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      interest: String(fd.get("interest") ?? ""),
      note: String(fd.get("note") ?? ""),
      consent: fd.get("consent") === "on",
      company: String(fd.get("company") ?? ""),
    };
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        errors?: Record<string, string>;
        message?: string;
      };
      if (res.ok && data.ok) {
        setStatus({ kind: "done" });
        return;
      }
      setStatus({
        kind: "error",
        message: data.errors ? "Please check the highlighted fields." : data.message ?? "Something went wrong.",
        fields: data.errors ?? {},
      });
    } catch {
      setStatus({ kind: "error", message: "Network error. Please try again or message me on WhatsApp.", fields: {} });
    }
  }

  if (status.kind === "done") {
    return (
      <div role="status" className="rounded-2xl border border-oxblood/15 bg-white p-6 sm:p-8">
        <p className="font-display text-2xl font-bold text-oxblood">Thank you.</p>
        <p className="mt-3 text-lg text-ink/80">
          I&apos;ve got your details and will get back to you. If it&apos;s urgent, message me on WhatsApp at{" "}
          <a className="font-semibold text-oxblood underline" href={site.whatsappLink}>
            {site.whatsappDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  const err = status.kind === "error" ? status.fields : {};
  const fieldErr = (k: string) =>
    err[k] ? (
      <p id={`${k}-error`} className="mt-1 text-sm font-medium text-oxblood">
        {err[k]}
      </p>
    ) : null;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative rounded-2xl border border-oxblood/15 bg-white p-5 shadow-[0_1px_0_rgba(110,26,40,0.05)] sm:p-8"
      aria-describedby="form-help"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="fullName" className={label}>
            Full name
          </label>
          <input id="fullName" name="fullName" required autoComplete="name" className={input}
            aria-invalid={!!err.fullName} aria-describedby={err.fullName ? "fullName-error" : undefined} />
          {fieldErr("fullName")}
        </div>
        <div>
          <label htmlFor="email" className={label}>
            Email
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={input}
            aria-invalid={!!err.email} aria-describedby={err.email ? "email-error" : undefined} />
          {fieldErr("email")}
        </div>
        <div>
          <label htmlFor="phone" className={label}>
            WhatsApp / phone <span className="font-normal text-ink/60">(optional)</span>
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="080..." className={input}
            aria-invalid={!!err.phone} aria-describedby={err.phone ? "phone-error" : undefined} />
          {fieldErr("phone")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="interest" className={label}>
            I&apos;m interested in
          </label>
          <select id="interest" name="interest" required defaultValue="" className={input}
            aria-invalid={!!err.interest} aria-describedby={err.interest ? "interest-error" : undefined}>
            <option value="" disabled>
              Choose one
            </option>
            {SERVICE_INTERESTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {fieldErr("interest")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="note" className={label}>
            Short note about your business <span className="font-normal text-ink/60">(optional)</span>
          </label>
          <textarea id="note" name="note" rows={3} maxLength={1000} className={input}
            placeholder="What does your business do? What do you want customers to find?" />
          {fieldErr("note")}
        </div>

        {/* Honeypot – hidden from people and screen readers */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-[15px] leading-snug text-ink/85">
            <input type="checkbox" name="consent" required
              className="mt-0.5 h-5 w-5 shrink-0 rounded border-ink/30 accent-oxblood"
              aria-invalid={!!err.consent} aria-describedby={err.consent ? "consent-error" : undefined} />
            <span>
              Yes, Xcel Tech may contact me about my enquiry and send occasional updates by email or WhatsApp.
              I can unsubscribe at any time.
            </span>
          </label>
          {fieldErr("consent")}
        </div>
      </div>

      {status.kind === "error" && (
        <p role="alert" className="mt-5 rounded-lg bg-oxblood/5 px-4 py-3 text-sm font-medium text-oxblood">
          {status.message}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="inline-flex items-center justify-center rounded-full bg-oxblood px-7 py-3 text-base font-semibold text-ivory transition hover:bg-[#5a1520] disabled:opacity-60"
        >
          {status.kind === "sending" ? "Sending…" : "Send my details"}
        </button>
        <p id="form-help" className="text-sm text-ink/60">
          Prefer to chat? <a href={site.whatsappLink} className="font-semibold text-oxblood underline">WhatsApp {site.whatsappDisplay}</a>
        </p>
      </div>
    </form>
  );
}
