import Image from "next/image";
import { Header } from "@/components/Header";
import { LeadForm } from "@/components/LeadForm";
import {
  BuildingIcon,
  ChatIcon,
  CheckIcon,
  ClockIcon,
  GlobeIcon,
  MailIcon,
  PencilIcon,
  PinIcon,
  ServerIcon,
} from "@/components/icons";
import { availableProducts, businessServices, productsInDevelopment } from "@/lib/catalogue";
import { site, waLink } from "@/lib/site";

/* ---------- Shared bits ---------- */

function WhatsAppButton({
  children = "Chat on WhatsApp",
  message,
  variant = "solid",
  className = "",
}: {
  children?: React.ReactNode;
  message?: string;
  variant?: "solid" | "gold" | "outline";
  className?: string;
}) {
  const styles = {
    solid: "bg-oxblood text-ivory hover:bg-[#5a1520]",
    gold: "bg-gold text-ink hover:bg-[#d3b36d]",
    outline: "border border-oxblood/30 text-oxblood hover:bg-oxblood/5",
  }[variant];
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition ${styles} ${className}`}
    >
      <ChatIcon className="h-5 w-5" />
      {children}
    </a>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] ${
        light ? "text-gold" : "text-oxblood"
      }`}
    >
      <span className={`h-px w-8 ${light ? "bg-gold" : "bg-gold"}`} aria-hidden />
      {children}
    </p>
  );
}

function SectionHeading({
  eyebrow,
  title,
  intro,
  light = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2
        className={`mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${
          light ? "text-ivory" : "text-oxblood"
        }`}
      >
        {title}
      </h2>
      {intro && <p className={`mt-4 text-lg leading-relaxed ${light ? "text-ivory/85" : "text-ink/75"}`}>{intro}</p>}
    </div>
  );
}

/* ---------- Content (Bola copy pack v2) ---------- */

const offers = [
  {
    name: "Launch",
    for: "For shops, salons, restaurants, trades and agents who want a site this week",
    price: "₦35,000",
    priceNote: "one-off",
    items: [
      "One scrolling page: Home, About, Services, Contact",
      "Live within 48 hours once your deposit is in and I have your content",
      ".com.ng in your name, hosting for year 1",
      "WhatsApp button and contact form",
      "Basic SEO so Google can read your page",
      "2 rounds of changes, 14 days of bug fixes",
    ],
    small: null as string | null,
    cta: "Start with Launch",
    message: "Hi Quadri, I'd like to start with Launch (₦35,000).",
    featured: true,
  },
  {
    name: "Keep",
    for: "For owners who'd rather pay monthly and have someone look after the site",
    price: "₦15,000",
    priceNote: "in month 1, then ₦8,000 a month (12-month minimum)",
    items: [
      "I build your one-page site",
      "Hosting, and your domain registered in your name",
      "1 business email on your domain (extra mailboxes ₦1,000/month each)",
      "Two small text or photo edits a month",
      "WhatsApp support, 8am to 8pm, Monday to Sunday",
    ],
    small: "Extra pages or redesigns are quoted separately.",
    cta: "Ask about Keep",
    message: "Hi Quadri, I'd like to ask about Keep.",
    featured: false,
  },
  {
    name: "Business",
    for: "For schools, churches, clinics and firms that need more than one page",
    price: "₦80,000",
    priceNote: "one-off",
    items: [
      "Up to 5 pages",
      "Contact form",
      "Google Business Profile setup",
      "3 business email addresses",
      ".com.ng domain and hosting for year 1",
    ],
    small: "From year 2, renewal is ₦25,000 a year, or move to Keep at ₦8,000 a month.",
    cta: "Ask about Business",
    message: "Hi Quadri, I'd like to ask about Business (up to 5 pages).",
    featured: false,
  },
];

const launchIncludes = [
  "A .com.ng address registered in your name",
  "Hosting for the first year",
  "A page that works well on phones",
  "A WhatsApp button so customers can message you in one tap",
  "A contact form",
  "Basic SEO",
  "2 rounds of changes and 14 days of bug fixes",
  "Me, here in Port Harcourt, to message when something needs fixing",
];

const hostingIncludes = [
  {
    icon: ServerIcon,
    title: "Proper web hosting",
    body: "Your site runs on proper web hosting, not on a computer in someone's house.",
  },
  {
    icon: GlobeIcon,
    title: "Your .com.ng, in your name",
    body: "I register the domain in your name and connect it for you. You don't set up DNS on a Saturday.",
  },
  {
    icon: MailIcon,
    title: "Business email on your domain",
    body: "you@yourbusiness.com.ng instead of a personal Gmail. Keep includes 1 mailbox; extra mailboxes are ₦1,000 a month each.",
  },
  {
    icon: PencilIcon,
    title: "Small edits, handled",
    body: "On Keep, two small text or photo edits a month: a price, your hours, some text or a photo.",
  },
  {
    icon: ClockIcon,
    title: "A person to message",
    body: "WhatsApp support on Keep from 8am to 8pm, Monday to Sunday, from me in Port Harcourt.",
  },
  {
    icon: PinIcon,
    title: "Local and reachable",
    body: "When something breaks, you message me here in Port Harcourt, not a ticket queue abroad.",
  },
];

const hostingTiers = [
  { name: "Hosting Starter", for: "For an existing one-page site that needs a new home." },
  { name: "Hosting Business", for: "For multi-page sites with several business mailboxes." },
  { name: "Hosting + Care", for: "For owners who want hosting plus ongoing edits and support." },
];

const steps = [
  "Message me on WhatsApp and tell me what your business does.",
  "Pick Launch, Keep, or Business if you need more than one page.",
  "Pay a deposit to confirm, then send your photos, prices and address.",
  "Once your deposit is in and I have your content, your Launch site is live within 48 hours. The balance is due on go-live day.",
];

const faqs: { q: string; a: string }[] = [
  {
    q: "Do I pay everything upfront?",
    a: "No. You pay a deposit before I start, and the balance on the day your site goes live. We agree the deposit amount on WhatsApp.",
  },
  {
    q: "How fast is it really?",
    a: "Once your deposit is in and I have your photos, prices and address, your Launch site is live within 48 hours.",
  },
  { q: "Who owns the domain?", a: "You do. The .com.ng is registered in your name." },
  {
    q: "What counts as an edit on Keep?",
    a: "Keep includes two small edits a month, like changing a price, your hours, some text or a photo. New pages or a redesign are quoted separately.",
  },
  {
    q: "How long is Keep?",
    a: "Keep has a 12-month minimum: ₦15,000 for the first month, then ₦8,000 a month.",
  },
  {
    q: "What if I need more than one page?",
    a: "That's Business: ₦80,000 for up to 5 pages, with a contact form, Google Business Profile setup, 3 business email addresses, and your .com.ng domain and hosting for the first year.",
  },
  {
    q: "What happens after year 1 on Business?",
    a: "Renewal is ₦25,000 a year for your domain and hosting. Or you can move to Keep at ₦8,000 a month.",
  },
  {
    q: "How many email addresses do I get on Keep?",
    a: "One business email on your domain. Extra mailboxes are ₦1,000 a month each. If you want a fuller inbox, I can upgrade you to Zoho Mail for ₦2,000 a month per user.",
  },
  {
    q: "Do you sell internet subscriptions?",
    a: "No. I install and manage the network inside your building. Your internet subscription stays with your own provider.",
  },
  {
    q: "How much does a network or IT support cost?",
    a: "It depends on your building, the equipment and how much support you want. Message me, and I'll quote before any work starts.",
  },
  { q: "Where is my site hosted?", a: "On proper web hosting, not on a computer in someone's house." },
];

const showcase = [
  { src: "/images/creatives/d04-restaurant.jpg", alt: "Sample restaurant page layout for Port Harcourt", caption: "Restaurant page · sample layout" },
  { src: "/images/creatives/d09-clinic.jpg", alt: "Sample clinic page layout for Port Harcourt", caption: "Clinic page · sample layout" },
  { src: "/images/creatives/d12-school.jpg", alt: "Sample school page layout for Port Harcourt parents", caption: "School page · sample layout" },
  { src: "/images/creatives/a1-speed.jpg", alt: "Xcel Tech Launch campaign creative: your shop can have a real website in 48 hours", caption: "Launch · campaign creative" },
  { src: "/images/creatives/b1-institution.jpg", alt: "Xcel Tech campaign creative for schools, churches and clinics", caption: "Schools, churches, clinics · campaign creative" },
  { src: "/images/creatives/d10-domain-email.jpg", alt: "Xcel Tech campaign creative about business email on your own domain", caption: "Business email · campaign creative" },
];

/* ---------- Page ---------- */

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        {/* 1. Hero */}
        <section className="relative overflow-hidden border-b border-oxblood/10 bg-ivory">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:py-20">
            <div>
              <Eyebrow>For Port Harcourt businesses, and across Nigeria</Eyebrow>
              <h1 className="mt-5 text-[2.35rem] font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
                Your business website, done for you.{" "}
                <span className="text-oxblood">Live in 48 hours.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/80 sm:text-xl">
                A real one-page site on a .com.ng in your name, with your services, prices, location and a WhatsApp
                button. You send your details. I build it, then I look after the hosting, your domain and your
                business email.
              </p>

              <div className="mt-6 inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-xl border border-gold/60 bg-paper px-4 py-3">
                <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-oxblood">Launch</span>
                <span className="text-2xl font-bold text-ink">₦35,000</span>
                <span className="text-base text-ink/70">one-off</span>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <WhatsAppButton message="Hi Quadri, I'd like a website for my business.">Chat on WhatsApp</WhatsAppButton>
                <a
                  href="#quote"
                  className="inline-flex items-center justify-center rounded-full border border-oxblood/30 px-6 py-3 text-base font-semibold text-oxblood transition hover:bg-oxblood/5"
                >
                  Get a quote
                </a>
              </div>
              <p className="mt-4 text-[15px] text-ink/70">
                Prefer to pay monthly? Keep starts at ₦15,000. WhatsApp{" "}
                <a href={site.whatsappLink} className="font-semibold text-oxblood underline-offset-2 hover:underline">
                  {site.whatsappDisplay}
                </a>
              </p>
              <p className="mt-2 text-sm text-ink/55">
                The 48 hours start once your deposit is in and I have your photos, prices and address.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
              <div className="absolute -right-6 -top-6 hidden h-40 w-40 rounded-full border-[10px] border-gold/30 lg:block" aria-hidden />
              <figure className="relative overflow-hidden rounded-[28px] border border-oxblood/15 bg-paper shadow-[0_30px_60px_-30px_rgba(110,26,40,0.45)]">
                <Image
                  src="/images/portraits/salon.jpg"
                  alt="A Port Harcourt salon owner standing in her shop"
                  width={1050}
                  height={1400}
                  priority
                  sizes="(min-width: 1024px) 420px, 90vw"
                  className="aspect-[4/5] w-full object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent px-5 pb-5 pt-16 text-ivory">
                  <p className="font-display text-lg font-bold tracking-wide">Your site, sorted.</p>
                  <p className="text-sm text-ivory/80">Services · Prices · Location · WhatsApp button</p>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Problem */}
        <section className="bg-oxblood text-ivory">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:py-16">
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">Customers search before they message</h2>
            <p className="text-lg leading-relaxed text-ivory/85">
              When someone in Port Harcourt hears about your business, they look you up. If all they find is a
              WhatsApp number, they have to message you to learn your prices, your address or your hours, and some of
              them won&apos;t. A simple website answers those questions and sends them straight to your WhatsApp.
            </p>
          </div>
        </section>

        {/* 3. Websites */}
        <section id="websites" className="scroll-mt-20 bg-paper">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
            <SectionHeading
              eyebrow="Done-for-you websites"
              title="I build it. You run your business."
              intro="Pick the option that fits. Launch is where most shops, schools, churches and clinics start."
            />

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {offers.map((o) => (
                <article
                  key={o.name}
                  className={`flex flex-col rounded-2xl border p-6 sm:p-7 ${
                    o.featured
                      ? "border-oxblood bg-white shadow-[0_24px_48px_-28px_rgba(110,26,40,0.5)] ring-1 ring-oxblood"
                      : "border-oxblood/15 bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold tracking-wide text-oxblood">{o.name}</h3>
                    {o.featured && (
                      <span className="rounded-full bg-oxblood px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ivory">
                        Start here
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-[15px] text-ink/70">{o.for}</p>
                  <div className="mt-5 border-t border-gold/50 pt-5">
                    <p className="text-3xl font-bold text-ink">{o.price}</p>
                    <p className="mt-1 text-sm text-ink/65">{o.priceNote}</p>
                  </div>
                  <ul className="mt-5 space-y-2.5 text-[15px] text-ink/85">
                    {o.items.map((i) => (
                      <li key={i} className="flex gap-2.5">
                        <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-oxblood" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                  {o.small && <p className="mt-4 text-sm text-ink/60">{o.small}</p>}
                  <div className="mt-auto pt-6">
                    <WhatsAppButton message={o.message} variant={o.featured ? "solid" : "outline"} className="w-full">
                      {o.cta}
                    </WhatsAppButton>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-14 grid gap-8 lg:grid-cols-2">
              <div className="rounded-2xl border border-oxblood/15 bg-ivory p-6 sm:p-8">
                <h3 className="text-2xl font-bold text-oxblood">Everything in Launch</h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {launchIncludes.map((i) => (
                    <li key={i} className="flex gap-2.5 text-[15px] text-ink/85">
                      <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-oxblood" />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col justify-center rounded-2xl bg-ink p-6 text-ivory sm:p-8">
                <Eyebrow light>What this is not</Eyebrow>
                <h3 className="mt-4 text-2xl font-bold">This isn&apos;t a website builder</h3>
                <p className="mt-4 text-lg leading-relaxed text-ivory/80">
                  I don&apos;t sell you a website builder or an AI tool and leave you to figure it out. You don&apos;t
                  design anything, write the page or set up DNS on a Saturday. I do the work, connect your domain and
                  WhatsApp, and stay reachable when something breaks.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Hosting */}
        <section id="hosting" className="scroll-mt-20 border-y border-oxblood/10 bg-ivory">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
              <SectionHeading
                eyebrow="Managed web hosting"
                title="Hosting, domain and email, looked after for you"
                intro="Once your site is live, I keep it running. Your domain stays in your name, your email works on your own address, and there's a person in Port Harcourt to message when something needs fixing."
              />
              <div className="relative hidden overflow-hidden rounded-2xl border border-oxblood/15 lg:block">
                <Image
                  src="/images/portraits/clinic.jpg"
                  alt="A clinic manager in Port Harcourt"
                  width={1050}
                  height={1400}
                  sizes="380px"
                  className="aspect-[5/4] w-full object-cover object-[50%_30%]"
                />
              </div>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {hostingIncludes.map(({ icon: Icon, title, body }) => (
                <div key={title} className="rounded-2xl border border-oxblood/10 bg-paper p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-oxblood text-ivory">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-ink">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{body}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-2xl border border-oxblood/15 bg-paper p-6 sm:p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-oxblood">Hosting for a site you already have</h3>
                  <p className="mt-2 max-w-2xl text-[15px] text-ink/75">
                    Hosting comes included with Launch, Keep and Business. If you already have a website and just want
                    me to host and look after it, message me and I&apos;ll quote you.
                  </p>
                </div>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {hostingTiers.map((t) => (
                  <div key={t.name} className="flex flex-col rounded-xl border border-oxblood/15 bg-white p-5">
                    <div className="flex items-center gap-2 text-oxblood">
                      <BuildingIcon className="h-5 w-5" />
                      <h4 className="text-lg font-bold">{t.name}</h4>
                    </div>
                    <p className="mt-2 text-[15px] text-ink/70">{t.for}</p>
                    <div className="mt-auto pt-5">
                      <WhatsAppButton
                        variant="outline"
                        className="w-full"
                        message={`Hi Quadri, I'd like a quote for ${t.name}.`}
                      >
                        Request quote
                      </WhatsAppButton>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Showcase */}
        <section id="work" className="scroll-mt-20 bg-paper">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
            <SectionHeading
              eyebrow="See what a one-page site looks like"
              title="Sample layouts"
              intro="These are sample layouts and Xcel Tech campaign creative, not client sites. Ask me on WhatsApp and I'll send you a demo."
            />
            <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
              {showcase.map((s) => (
                <figure key={s.src} className="overflow-hidden rounded-2xl border border-oxblood/10 bg-white">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    width={1080}
                    height={1350}
                    sizes="(min-width: 1024px) 360px, 45vw"
                    className="aspect-[4/5] w-full object-cover"
                  />
                  <figcaption className="px-3 py-2.5 text-xs text-ink/65 sm:px-4 sm:text-sm">{s.caption}</figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-5 text-sm text-ink/55">Demo site, not a client. People shown are illustrative.</p>
          </div>
        </section>

        {/* Networks and IT */}
        <section id="services" className="scroll-mt-20 bg-paper">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
            <SectionHeading
              eyebrow="Networks and IT"
              title="Wi-Fi and IT for your business, set up and looked after"
              intro="Every building is different, so I look at yours and quote before any work starts."
            />
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {businessServices.map((s) => (
                <article key={s.name} className="flex flex-col rounded-2xl border border-oxblood/15 bg-white p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-bold tracking-wide text-oxblood">{s.name}</h3>
                  <p className="mt-2 text-[15px] text-ink/70">{s.for}</p>
                  <ul className="mt-5 space-y-2.5 border-t border-gold/50 pt-5 text-[15px] text-ink/85">
                    {s.items.map((i) => (
                      <li key={i} className="flex gap-2.5">
                        <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-oxblood" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <WhatsAppButton message={s.message} variant="outline" className="w-full">
                      {s.cta}
                    </WhatsAppButton>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-5 text-sm text-ink/65">
              I set up and manage your network. Your internet subscription stays with your own provider.
            </p>
          </div>
        </section>

        {/* Software products */}
        <section id="products" className="scroll-mt-20 border-y border-oxblood/10 bg-ivory">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
            <SectionHeading
              eyebrow="Software products"
              title="Apps I'm building for everyday problems"
              intro="Two are open to try now. The rest are still being built."
            />
            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              {availableProducts.map((p) => (
                <article key={p.name} className="flex flex-col rounded-2xl border border-oxblood/15 bg-white p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold tracking-wide text-oxblood">{p.name}</h3>
                    <span className="shrink-0 rounded-full bg-oxblood px-3 py-1 text-xs font-semibold text-ivory">
                      {p.status}
                    </span>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-ink">{p.tagline}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{p.body}</p>
                  <p className="mt-3 text-sm text-ink/65">{p.note}</p>
                  <div className="mt-auto pt-6">
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center rounded-full border border-oxblood/30 px-6 py-3 text-base font-semibold text-oxblood transition hover:bg-oxblood/5 sm:w-auto"
                    >
                      {p.cta}
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <h3 className="mt-14 text-2xl font-bold text-oxblood">In development</h3>
            <p className="mt-2 max-w-2xl text-[15px] text-ink/75">
              You can&apos;t buy these yet. If one would help your business, tell me and I&apos;ll let you know when
              it&apos;s ready to try.
            </p>
            <dl className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {productsInDevelopment.map((p) => (
                <div key={p.name} className="border-t border-oxblood/15 py-4">
                  <dt className="text-lg font-bold text-ink">{p.name}</dt>
                  <dd className="mt-1 text-[15px] leading-relaxed text-ink/75">{p.body}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8">
              <WhatsAppButton variant="outline" message="Hi Quadri, I'd like to hear about one of your software products.">
                Tell me which one
              </WhatsAppButton>
            </div>
          </div>
        </section>

        {/* 6. How it works */}
        <section id="how-it-works" className="scroll-mt-20 bg-ink text-ivory">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
            <SectionHeading eyebrow="How it works" title="Your website in four steps" light />
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s} className="rounded-2xl border border-ivory/10 bg-ivory/[0.04] p-6">
                  <span className="font-display text-4xl font-bold text-gold">{i + 1}</span>
                  <p className="mt-3 text-[16px] leading-relaxed text-ivory/90">{s}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10">
              <WhatsAppButton variant="gold" message="Hi Quadri, I'd like to get started.">
                Message me on WhatsApp
              </WhatsAppButton>
            </div>
          </div>
        </section>

        {/* 7. FAQ */}
        <section id="faq" className="scroll-mt-20 bg-paper">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:py-24">
            <SectionHeading
              eyebrow="FAQ"
              title="Questions people ask me"
              intro={
                <>
                  Something else? Message me on WhatsApp at{" "}
                  <a href={site.whatsappLink} className="font-semibold text-oxblood underline">
                    {site.whatsappDisplay}
                  </a>
                  .
                </>
              }
            />
            <div className="divide-y divide-oxblood/10 rounded-2xl border border-oxblood/15 bg-white">
              {faqs.map((f) => (
                <details key={f.q} className="group px-5 py-4 sm:px-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-oxblood/25 text-oxblood transition group-open:rotate-45"
                      aria-hidden
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[16px] leading-relaxed text-ink/75">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Quote / opt-in */}
        <section id="quote" className="scroll-mt-20 border-t border-oxblood/10 bg-ivory">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:py-24">
            <div>
              <SectionHeading
                eyebrow="Get a quote"
                title="Tell me about your business"
                intro="Leave your details and I'll get back to you with what you need. Or tick Newsletter / Updates to hear when I share tips and offers."
              />
              <ul className="mt-8 space-y-4 text-[16px]">
                <li className="flex items-start gap-3">
                  <ChatIcon className="mt-0.5 h-5 w-5 shrink-0 text-oxblood" />
                  <span>
                    WhatsApp:{" "}
                    <a href={site.whatsappLink} className="font-semibold text-oxblood underline">
                      {site.whatsappDisplay}
                    </a>{" "}
                    <span className="text-ink/60">({site.whatsappIntl})</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <MailIcon className="mt-0.5 h-5 w-5 shrink-0 text-oxblood" />
                  <span className="break-words">
                    <a href={`mailto:${site.emailQuadri}`} className="font-semibold text-oxblood underline">
                      {site.emailQuadri}
                    </a>
                    <br />
                    <a href={`mailto:${site.emailSupport}`} className="font-semibold text-oxblood underline">
                      {site.emailSupport}
                    </a>{" "}
                    <span className="text-ink/60">(support)</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-oxblood" />
                  <span>
                    {site.city}, {site.country}
                  </span>
                </li>
              </ul>
            </div>
            <LeadForm />
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-oxblood text-ivory">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-14 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:py-16">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-wide sm:text-4xl">Ready for a website this week?</h2>
              <p className="mt-3 text-lg text-ivory/85">
                Message me on WhatsApp. Tell me what your business does, and I&apos;ll tell you what you need.
              </p>
            </div>
            <WhatsAppButton variant="gold" message="Hi Quadri, I'd like a website this week.">
              Chat on WhatsApp
            </WhatsAppButton>
          </div>
        </section>
      </main>

      {/* 9. Footer */}
      <footer className="bg-ink text-ivory/80">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Image
              src="/brand/lockup-horizontal-reversed-ink.svg"
              alt="Xcel Tech"
              width={178}
              height={50}
              className="h-12 w-auto"
            />
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed">
              Done-for-you websites, managed hosting, business networks and IT support for Nigerian businesses, schools,
              churches and clinics.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Contact</p>
            <ul className="mt-4 space-y-2 text-[15px]">
              <li>
                WhatsApp:{" "}
                <a href={site.whatsappLink} className="text-ivory hover:underline">
                  {site.whatsappDisplay}
                </a>
              </li>
              <li className="break-words">
                <a href={`mailto:${site.emailQuadri}`} className="text-ivory hover:underline">
                  {site.emailQuadri}
                </a>
              </li>
              <li className="break-words">
                <a href={`mailto:${site.emailSupport}`} className="text-ivory hover:underline">
                  {site.emailSupport}
                </a>
              </li>
              <li>Social: {site.social}</li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Xcel Tech</p>
            <ul className="mt-4 space-y-2 text-[15px]">
              <li>
                {site.city}, {site.country}
              </li>
              <li>{site.domain}</li>
              <li>
                <a href="#websites" className="hover:underline">Websites</a> ·{" "}
                <a href="#hosting" className="hover:underline">Hosting</a> ·{" "}
                <a href="#services" className="hover:underline">Networks &amp; IT</a> ·{" "}
                <a href="#products" className="hover:underline">Products</a> ·{" "}
                <a href="#faq" className="hover:underline">FAQ</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-ivory/10">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-sm text-ivory/60 sm:flex-row sm:justify-between sm:px-6">
            <p>{site.ownerLine}</p>
            <p>
              © 2026 Xcel Tech · {site.domain}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
