import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://cgacincy.org";
  return [
    "",
    "/neww-street",
    "/training",
    "/where-we-work",
    "/about",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));
}
