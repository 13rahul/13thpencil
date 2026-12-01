import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// STAGING is set on the server, not at build time, so this must render per request.
export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  if (process.env.STAGING === "1") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  const base = siteUrl();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/login", "/api", "/_handoff"],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
