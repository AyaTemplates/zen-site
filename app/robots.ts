import type { MetadataRoute } from "next";
import { getLocalization } from "./utils/getLocalization";

export default function robots(): MetadataRoute.Robots {
  const base = (getLocalization().siteUrl || "https://zentemplates.com").replace(/\/$/, "");
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/cart/", "/checkout/", "/ordersummary/"] }],
    sitemap: `${base}/sitemap.xml`,
  };
}
