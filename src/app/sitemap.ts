import type { MetadataRoute } from "next";
import { resourceArticles } from "@/data/resources/articles";
import { serviceCatalog } from "@/data/services";

const staticRoutes = [
  "/",
  "/about",
  "/services",
  "/specialties",
  "/resources",
  "/contact",
  "/faqs",
  "/how-it-works",
  "/software-platforms",
  "/hipaa-security",
  "/privacy-policy",
  "/terms-of-service",
  "/cookies-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
  if (!siteUrl || process.env.VERCEL_ENV === "preview") return [];

  const lastModified = new Date();
  const routes = [
    ...staticRoutes,
    ...serviceCatalog.map((service) => `/services/${service.slug}`),
    ...resourceArticles.map((article) => `/resources/${article.slug}`),
  ];

  return routes.map((route): MetadataRoute.Sitemap[number] => ({
    url: new URL(route, siteUrl).toString(),
    lastModified,
    changeFrequency: route.startsWith("/resources/") ? "monthly" : "weekly",
    priority: route === "/" ? 1 : route.startsWith("/services/") ? 0.8 : 0.7,
  }));
}
