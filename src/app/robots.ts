import type { MetadataRoute } from "next";
import { TIENE_DOMINIO, urlDe } from "../seo/sitio.ts";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (!TIENE_DOMINIO) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: urlDe("/sitemap.xml") };
}
