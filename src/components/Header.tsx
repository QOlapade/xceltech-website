"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/lib/site";
import { ChatIcon, CloseIcon, MenuIcon } from "./icons";

const NAV = [
  { href: "#websites", label: "Websites" },
  { href: "#hosting", label: "Hosting" },
  { href: "#services", label: "Networks & IT" },
  { href: "#products", label: "Products" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#faq", label: "FAQ" },
  { href: "#quote", label: "Get a Quote" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-oxblood/10 bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-[72px]">
        <a href="#top" className="shrink-0" aria-label="Xcel Tech home">
          <Image
            src="/brand/lockup-horizontal-full-colour.svg"
            alt="Xcel Tech"
            width={164}
            height={46}
            priority
            className="h-10 w-auto lg:h-11"
          />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[15px] font-medium text-ink/80">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-oxblood">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-oxblood px-4 py-2.5 text-sm font-semibold text-ivory shadow-sm transition hover:bg-[#5a1520]"
          >
            <ChatIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Chat on WhatsApp</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-oxblood hover:bg-oxblood/5 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-oxblood/10 bg-paper lg:hidden">
          <ul className="mx-auto max-w-6xl px-4 py-2">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-oxblood/5 py-3 text-base font-medium text-ink last:border-0"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
