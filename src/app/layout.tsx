import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/lib/site";

const cinzel = localFont({
  src: [
    { path: "./fonts/Cinzel-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Cinzel-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-cinzel",
  display: "swap",
});

const sourceSans = localFont({
  src: [
    { path: "./fonts/SourceSans3-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/SourceSans3-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/SourceSans3-Semibold.ttf", weight: "600", style: "normal" },
    { path: "./fonts/SourceSans3-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-source-sans",
  display: "swap",
});

const title = "Xcel Tech · Done-for-you websites and managed hosting in Port Harcourt";
const description =
  "I build simple, done-for-you websites for Nigerian businesses, schools, churches and clinics, on a .com.ng in your name, and look after the hosting. Chat on WhatsApp: 08140469804.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Xcel Tech · Your business website, done for you",
    description: "Done-for-you websites and managed web hosting from Port Harcourt, Nigeria.",
    url: "/",
    siteName: site.name,
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Xcel Tech · Your business website, done for you",
    description: "Done-for-you websites and managed web hosting from Port Harcourt, Nigeria.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

/**
 * Structured data. Only facts already shown on the site: name, city, WhatsApp number, emails.
 * No street address, reviews or ratings.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      legalName: site.owner,
      url: `${site.url}/`,
      logo: `${site.url}/brand/favicon-512.png`,
      email: site.emailQuadri,
      telephone: `+${site.whatsappLink.replace("https://wa.me/", "")}`,
    },
    {
      "@type": "LocalBusiness",
      "@id": `${site.url}/#localbusiness`,
      name: site.name,
      url: `${site.url}/`,
      image: `${site.url}/opengraph-image.png`,
      logo: `${site.url}/brand/favicon-512.png`,
      description,
      email: site.emailQuadri,
      telephone: `+${site.whatsappLink.replace("https://wa.me/", "")}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: site.city,
        addressCountry: "NG",
      },
      areaServed: site.country,
      parentOrganization: { "@id": `${site.url}/#organization` },
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#6E1A28",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG" className={`${cinzel.variable} ${sourceSans.variable}`}>
      <body className="min-h-dvh antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
