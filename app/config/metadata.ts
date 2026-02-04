import { Metadata } from 'next';
import { siteConfig, getFullUrl } from './site';

// Base metadata configuration
const baseMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: siteConfig.googleSiteVerification,
  },
  other: {
    'geo.region': siteConfig.geo.region,
    'geo.placename': siteConfig.geo.placename,
    'geo.position': siteConfig.geo.position,
    'ICBM': siteConfig.geo.icbm,
  }
};

// Page-specific metadata configurations
export const pageMetadata: Record<string, Metadata> = {
  // Home page
  home: {
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    keywords: siteConfig.seo.defaultKeywords,
    openGraph: {
      title: siteConfig.seo.defaultTitle,
      description: siteConfig.seo.defaultDescription,
      url: siteConfig.url,
      siteName: siteConfig.seo.siteName,
      images: [
        {
          url: getFullUrl(siteConfig.seo.ogImage),
          width: 1200,
          height: 630,
          alt: siteConfig.seo.defaultTitle,
        },
      ],
      locale: siteConfig.seo.locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: siteConfig.seo.defaultTitle,
      description: siteConfig.seo.defaultDescription,
      images: [getFullUrl(siteConfig.seo.ogImage)],
    },
  },
};

// Function to merge base metadata with page-specific metadata
export function getPageMetadata(pageKey: string = 'home'): Metadata {
  const pageMeta = pageMetadata[pageKey];
  if (!pageMeta) {
    console.warn(`No metadata found for page: ${pageKey}, using home page metadata`);
    return {
      ...baseMetadata,
      ...pageMetadata.home,
    };
  }
  
  return {
    ...baseMetadata,
    ...pageMeta,
  };
}
