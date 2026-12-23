/**
 * Single source of truth for business facts used across the site.
 * Values come from the approved brand kit and Bola's copy pack (v2, 27 Nov 2026).
 */
export const site = {
  name: "Xcel Tech",
  domain: "xceltech.com.ng",
  /** Canonical host: the apex xceltech.com.ng 308-redirects to www on Vercel. */
  url: "https://www.xceltech.com.ng",
  owner: "Excel Palace Global Concept",
  ownerLine: "Xcel Tech is owned and run by Excel Palace Global Concept.",
  city: "Port Harcourt",
  country: "Nigeria",
  whatsappDisplay: "08140469804",
  whatsappIntl: "+234 814 046 9804",
  whatsappLink: "https://wa.me/2348140469804",
  emailQuadri: "quadri@xceltech.com.ng",
  emailSupport: "support@xceltech.com.ng",
  social: "@xceltechng",
  supportHours: "8am to 8pm, Monday to Sunday",
} as const;

/** WhatsApp link with an optional prefilled message. */
export function waLink(message?: string): string {
  if (!message) return site.whatsappLink;
  return `${site.whatsappLink}?text=${encodeURIComponent(message)}`;
}

export const SERVICE_INTERESTS = [
  "Done-for-You Website",
  "Managed Hosting",
  "Website + Hosting",
  "Business Network",
  "Managed Wi-Fi",
  "IT Support",
  "Software Products",
  "Newsletter / Updates",
] as const;

export type ServiceInterest = (typeof SERVICE_INTERESTS)[number];
