import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // /api is server routes; /pay + /pay/thanks are the checkout flow —
        // we don't want either surfaced in search results.
        disallow: ["/api/", "/admin", "/admin/", "/pay", "/pay/", "/*/pay", "/*/pay/"],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
