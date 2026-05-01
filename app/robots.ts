import type { MetadataRoute } from "next";

// TODO: update to real domain before deployment
const baseUrl = "https://wgimarketing.ca";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
