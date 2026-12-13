import type { MetadataRoute } from "next";
import { categories, tools } from "@/lib/tools";
import { abs } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/about", "/contact", "/privacy", "/disclaimer"].map((route) => ({
    url: abs(route),
    lastModified: new Date(),
  }));

  const categoryRoutes = categories.map((cat) => ({
    url: abs(`/category/${cat.slug}`),
    lastModified: new Date(),
  }));

  const toolRoutes = tools.map((tool) => ({
    url: abs(`/tools/${tool.slug}`),
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...categoryRoutes, ...toolRoutes];
}
