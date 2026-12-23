/**
 * Services and software products shown on the site.
 * Statuses must match what each product can really do today. Do not move a product to
 * "available" until a visitor can use it, and do not add prices until Quadri approves them.
 */
export type BusinessService = {
  name: string;
  for: string;
  items: string[];
  cta: string;
  message: string;
};

export const businessServices: BusinessService[] = [
  {
    name: "Business Networks",
    for: "For offices, schools, hotels, restaurants and shops that need internet that reaches every room",
    items: [
      "A look at your building and what you need",
      "Wi-Fi access points, routers and switches installed and set up",
      "Separate networks for staff, guests and equipment",
    ],
    cta: "Ask about a network",
    message: "Hi Quadri, I'd like to ask about a network for my business.",
  },
  {
    name: "Managed Wi-Fi",
    for: "For hotels, guest houses, restaurants and schools that share Wi-Fi with guests or students",
    items: [
      "Guest Wi-Fi with its own sign-in page",
      "Speed and usage limits, so one person can't slow everyone down",
      "Changes and fixes after it is set up",
    ],
    cta: "Ask about managed Wi-Fi",
    message: "Hi Quadri, I'd like to ask about managed Wi-Fi.",
  },
  {
    name: "IT Support",
    for: "For small teams without an IT person of their own",
    items: [
      "Remote troubleshooting and network maintenance",
      "Monitoring of your network and equipment",
      "Backups and basic server care",
    ],
    cta: "Ask about IT support",
    message: "Hi Quadri, I'd like to ask about IT support for my business.",
  },
];

export type AvailableProduct = {
  name: string;
  status: string;
  tagline: string;
  body: string;
  note: string;
  cta: string;
  href: string;
};

export const availableProducts: AvailableProduct[] = [
  {
    name: "ChowKart",
    status: "Free to use",
    tagline: "Plan Nigerian meals within your budget",
    body: "Tell it your budget, who you cook for and where you shop. It plans the meals and writes your market list, and leaves off what you already have at home.",
    note: "Runs in your browser. Prices are estimates and can differ at your market.",
    cta: "Open ChowKart",
    href: "https://chowkart-chi.vercel.app",
  },
  {
    name: "Transfer+",
    status: "Beta",
    tagline: "Move files between your phone and computer",
    body: "A file transfer app for Windows, Linux and Android, free to download while it is in beta.",
    note: "Windows may show a warning because the installer isn't signed yet. There is no iPhone or Mac version.",
    cta: "Download Transfer+",
    href: "https://github.com/QOlapade/transfer-plus-downloads/releases",
  },
];

export const productsInDevelopment: { name: string; body: string }[] = [
  { name: "CultivaNode", body: "Farm records, produce and input markets, and advice for farmers in one place." },
  { name: "Chef Express", body: "Orders, stock and sales for kitchens with more than one outlet, even when the internet is down." },
  { name: "Neighbourhood Internet", body: "Pay-as-you-go internet access for streets and estates. In lab testing, not on sale." },
  { name: "Healthplus+ and Health Switch", body: "Patient and clinic records, and a way for health facilities to share them when the patient agrees." },
  { name: "Body Measurement", body: "Body measurements from phone photos, for tailors and fashion designers." },
  { name: "Home Intelligence Hub", body: "One assistant to watch and control the devices and servers in your home." },
  { name: "NEXUS OS", body: "A long-term project: an operating system built around AI agents." },
];
