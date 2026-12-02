import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";

// Demo: disallow everything. Switch to `allow: "/"` when the site goes real.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
