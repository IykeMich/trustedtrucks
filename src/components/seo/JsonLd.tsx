import { SITE_URL, company, links } from "@/content/site";

// `<` is escaped so JSON content can never close the script tag.
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "TrustedTrucks",
  url: "https://www.trustedtrucks.com",
  logo: "https://www.trustedtrucks.com/logo.png",
  email: links.supportEmail,
  sameAs: [links.linkedin],
  parentOrganization: {
    "@type": "Organization",
    name: company.operator,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.street,
      postalCode: company.postcode,
      addressLocality: company.city,
      addressCountry: "DE",
    },
  },
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "TrustedTrucks",
  url: SITE_URL,
};

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: new URL(it.path, SITE_URL).toString(),
    })),
  };
}
