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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Xcel Tech · Done-for-you websites and managed hosting in Port Harcourt",
  description:
    "I build simple, done-for-you websites for Nigerian businesses, schools, churches and clinics, on a .com.ng in your name, and look after the hosting. Chat on WhatsApp: 08140469804.",
  openGraph: {
    title: "Xcel Tech · Your business website, done for you",
    description: "Done-for-you websites and managed web hosting from Port Harcourt, Nigeria.",
    url: site.url,
    siteName: site.name,
    locale: "en_NG",
    type: "website",
  },
  robots: { index: false, follow: false }, // local review build: flip at publish gate
};

export const viewport: Viewport = {
  themeColor: "#6E1A28",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG" className={`${cinzel.variable} ${sourceSans.variable}`}>
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
