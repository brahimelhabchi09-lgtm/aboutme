import type { MetadataRoute } from "next";
import { captain } from "@/lib/data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${captain.site}/sitemap.xml`,
    host: captain.site,
  };
}
