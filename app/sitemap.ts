import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://webnova-aura-enterprises.vercel.app";
  return ["", "/about", "/services", "/portfolio", "/process", "/contact"].map((p) => ({ url: `${base}${p}`, lastModified: new Date() }));
}
