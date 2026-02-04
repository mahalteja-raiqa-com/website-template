import { MetadataRoute } from "next";
import { headers } from "next/headers";
import { siteConfig } from "./config/site";

/**
 * This file creates a sitemap (sitemap.xml) for the application.
 * Simple single-page sitemap.
 */

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const headersList = await headers();
  const host = headersList.get("host") as string;
  const baseUrl = host ? `https://${host}` : siteConfig.url;
  
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      priority: 1.0,
      changeFrequency: 'weekly',
    },
  ];
}
