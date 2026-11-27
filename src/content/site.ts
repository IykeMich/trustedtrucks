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
  register: "Amtsgericht Berlin-Charlottenburg, HRB 188657",
} as const;

// Labels are translated: `nav` in src/i18n/dictionaries/en.ts. Hrefs are unprefixed; components add the locale.
export const nav = [
  { href: "/network", key: "network" },
  { href: "/how-it-works", key: "howItWorks" },
  { href: "/platform", key: "platform" },
  { href: "/about", key: "about" },
  { href: "/insights", key: "insights" },
] as const;

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
