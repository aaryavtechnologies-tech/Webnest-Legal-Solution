import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";
import { SITE_INFO } from "@/data/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_INFO.domain;
  const now = new Date();

  const staticRoutes = [
    "",
    "/about-us/",
    "/create-your-website/",
    "/contact/",
    "/privacy-policy/",
    "/terms-conditions/",
    "/refund-cancellation-policy/",
    "/disclaimer/",
  ].map((route) => ({
    url: `${baseUrl}${route || "/"}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceRoutes = SERVICES.map((service) => ({
    url: `${baseUrl}/${service.slug}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
