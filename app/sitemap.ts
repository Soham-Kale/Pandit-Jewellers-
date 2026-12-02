import type { MetadataRoute } from "next";
import { business } from "@/data/business";
import { categories, categoryHref } from "@/data/categories";
import { galleryFor } from "@/data/gallery";
import { images } from "@/data/images";

/** Bump when page content changes meaningfully, so crawlers revisit. */
const LAST_UPDATED = new Date("2026-11-18");

const abs = (p: string) => `${business.siteUrl}${p}`;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${business.siteUrl}/`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 1,
      images: [...images.heroSlides.map((h) => abs(h.src)), abs("/assets/store/store.jpg")],
    },
    ...categories.map((c) => ({
      url: abs(categoryHref(c.id)),
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly" as const,
      priority: c.id === "all" ? 0.9 : 0.8,
      // Banner photos plus every gallery photo in the category, for Google Images.
      images: [...new Set([...c.images, ...galleryFor(c.id).map((p) => p.src)])].map(abs),
    })),
  ];
}
