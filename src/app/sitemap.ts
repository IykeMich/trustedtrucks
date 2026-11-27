import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";

const routes = ["", "/network", "/how-it-works", "/platform", "/about", "/insights", "/faq", "/credits"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${SITE_URL}${r}`, changeFrequency: "monthly", priority: r === "" ? 1 : 0.6 }));
}
