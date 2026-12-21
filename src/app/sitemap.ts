import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteConfig";

const routes = [
  "",
  "/about",
  "/canine-physiotherapy",
  "/equine-physiotherapy",
  "/veterinary-referral",
  "/gallery",
  "/downloads",
  "/contact",
  "/canine-registration",
  "/equine-registration",
  "/canine-terms",
  "/equine-terms",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
