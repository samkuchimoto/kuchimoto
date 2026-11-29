import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/admin", "/pay/", "/meeting/"] }],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
