import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";

// Concept builds stay out of search unless NEXT_PUBLIC_ALLOW_INDEXING=true (see layout metadata too).
export default function robots(): MetadataRoute.Robots {
  const indexable = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
  return {
    rules: indexable ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
