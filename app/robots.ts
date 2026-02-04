import { MetadataRoute } from 'next';
import { headers } from 'next/headers';

/**
 * Generate robots.txt rules using Next.js's built-in robots.ts functionality
 * This complements the static robots.txt file but has the advantage of being dynamic
 */
export default async function robots(): Promise<MetadataRoute.Robots> {
  const headersList = await headers();
  const host = (headersList.get('host') as string) || new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com').host;

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        // APIs and internal tooling
        '/api/',
        '/admin/',
        '/dashboard/',
        '/cms/',
        '/studio/',
        '/private/',
        '/internal/',
        '/preview/',
        '/draft/',
        // Error and system paths
        '/404',
        '/500',
        '/_next/',
        // Querystrings and data files
        '/*.json$',
        '/*?*',
        // Sections not meant for indexing
        '/contactUsSection',
        '/homepage-2',
        '/example',
        '/examples',
      ],
    },
    sitemap: `https://${host}/sitemap.xml`,
    host: `https://${host}`,
  };
}