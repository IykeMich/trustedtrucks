// Verified destinations and company facts. Source pages fetched 27 Nov 2026:
// header/footer of https://www.trustedtrucks.com/, /faq (Q02, Q05, Q14), /imprint.
export const OFFICIAL = "https://www.trustedtrucks.com";

export const links = {
  // The live site links its sign-up and sign-in buttons to these staging-app URLs.
  join: "https://app.staging.trustedtrucks.com/signup",
  signIn: "https://app.staging.trustedtrucks.com/login",
  android: "https://play.google.com/store/apps/details?id=com.trustedtrucks.app",
  linkedin: "https://www.linkedin.com/company/trustedtrucks",
  support: `${OFFICIAL}/support`,
  supportEmail: "support@trustedtrucks.com",
  simulators: `${OFFICIAL}/simulators`,
  rfqSimulator: `${OFFICIAL}/rfq`,
  paymentSimulator: `${OFFICIAL}/payment`,
  backhaulSimulator: `${OFFICIAL}/backhaul`,
  carbonSimulator: `${OFFICIAL}/carbon`,
  glossary: `${OFFICIAL}/definitions`,
  commandCentre: `${OFFICIAL}/command-center`,
  privacy: `${OFFICIAL}/privacy`,
  terms: `${OFFICIAL}/terms`,
  imprint: `${OFFICIAL}/imprint`,
} as const;

export const company = {
  operator: "Konfid.io GmbH",
  street: "Ulmenallee 16",
  postcode: "14050",
  city: "Berlin",
  country: "Germany",
  register: "Amtsgericht Berlin-Charlottenburg, HRB 188657",
} as const;

export const nav = [
  { href: "/network", label: "The Network" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/platform", label: "Platform" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
] as const;

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
