import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found · Xcel Tech",
  description: "This page does not exist on xceltech.com.ng.",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
  openGraph: null,
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col items-start justify-center gap-4 px-6">
      <h1 className="text-3xl font-bold text-oxblood">Page not found</h1>
      <p className="text-lg text-ink/80">This page does not exist on {site.domain}.</p>
      <Link href="/" className="font-semibold text-oxblood underline">
        Go to the Xcel Tech home page
      </Link>
    </main>
  );
}
