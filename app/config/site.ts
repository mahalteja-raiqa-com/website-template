/**
 * Site Configuration
 * 
 * This file contains all site-specific configuration values.
 * Update these values when setting up a new website from this template.
 */

export const siteConfig = {
  // Basic Site Information
  name: process.env.NEXT_PUBLIC_SITE_NAME || 'Your Site Name',
  shortName: process.env.NEXT_PUBLIC_SITE_SHORT_NAME || 'Site',
  description: process.env.NEXT_PUBLIC_SITE_DESCRIPTION || 'Your site description',
  
  // URLs
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com',
  canonicalUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com',
  
  // Branding
  brandName: process.env.NEXT_PUBLIC_BRAND_NAME || 'Your Brand',
  tagline: process.env.NEXT_PUBLIC_TAGLINE || 'Your tagline here',
  
  // Social Media Links
  social: {
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || 'https://facebook.com/yourpage',
    twitter: process.env.NEXT_PUBLIC_TWITTER_URL || 'https://twitter.com/yourhandle',
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://linkedin.com/company/yourcompany',
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://instagram.com/yourhandle',
  },
  
  // SEO & Metadata
  seo: {
    defaultTitle: process.env.NEXT_PUBLIC_SEO_TITLE || 'Your Site Name | Your Tagline',
    defaultDescription: process.env.NEXT_PUBLIC_SEO_DESCRIPTION || 'Your default SEO description',
    defaultKeywords: process.env.NEXT_PUBLIC_SEO_KEYWORDS || 'your, keywords, here',
    ogImage: process.env.NEXT_PUBLIC_OG_IMAGE_URL || '/og-image.png',
    locale: process.env.NEXT_PUBLIC_LOCALE || 'en_US',
    siteName: process.env.NEXT_PUBLIC_SITE_NAME || 'Your Site Name',
  },
  
  // Geographic Information
  geo: {
    region: process.env.NEXT_PUBLIC_GEO_REGION || 'US',
    placename: process.env.NEXT_PUBLIC_GEO_PLACENAME || 'United States',
    position: process.env.NEXT_PUBLIC_GEO_POSITION || '39.8283;-98.5795', // Default: US center
    icbm: process.env.NEXT_PUBLIC_GEO_ICBM || '39.8283, -98.5795',
  },
  
  // Analytics Configuration
  analytics: {
    googleAnalytics: {
      id: process.env.NEXT_PUBLIC_GA_ID || '',
      enabled: process.env.NEXT_PUBLIC_GA_ENABLED !== 'false',
    },
    googleTagManager: {
      id: process.env.NEXT_PUBLIC_GTM_ID || '',
      enabled: process.env.NEXT_PUBLIC_GTM_ENABLED !== 'false',
    },
    metaPixel: {
      id: process.env.NEXT_PUBLIC_META_PIXEL_ID || '',
      enabled: process.env.NEXT_PUBLIC_META_PIXEL_ENABLED !== 'false',
    },
    vercelAnalytics: {
      enabled: process.env.NEXT_PUBLIC_VERCEL_ANALYTICS_ENABLED !== 'false',
    },
    speedInsights: {
      enabled: process.env.NEXT_PUBLIC_SPEED_INSIGHTS_ENABLED !== 'false',
    },
    seoTracker: {
      enabled: process.env.NEXT_PUBLIC_SEO_TRACKER_ENABLED !== 'false',
    },
    hotjar: {
      siteId: process.env.NEXT_PUBLIC_HOTJAR_SITE_ID || '',
      scriptVersion: process.env.NEXT_PUBLIC_HOTJAR_SV || '6',
      enabled: process.env.NEXT_PUBLIC_HOTJAR_ENABLED === 'true',
    },
    clarity: {
      projectId: process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || '',
      enabled: process.env.NEXT_PUBLIC_CLARITY_ENABLED === 'true',
    },
  },
  
  // Google Verification
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
  
  // Contact Information
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contact@example.com',
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '',
    address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS || '',
  },
  
  // Features & Flags
  features: {
    enableBlog: process.env.NEXT_PUBLIC_ENABLE_BLOG !== 'false',
    enableArticles: process.env.NEXT_PUBLIC_ENABLE_ARTICLES !== 'false',
    enableContact: process.env.NEXT_PUBLIC_ENABLE_CONTACT !== 'false',
  },
  
  // Structured Data
  structuredData: {
    organizationType: process.env.NEXT_PUBLIC_ORG_TYPE || 'Organization',
    serviceTypes: process.env.NEXT_PUBLIC_SERVICE_TYPES?.split(',') || ['Service'],
  },
} as const;

// Helper function to get full URL
export function getFullUrl(path: string = ''): string {
  const baseUrl = siteConfig.url.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${baseUrl}${cleanPath}`;
}

// Helper function to get social media array for structured data
export function getSocialMediaArray(): string[] {
  return Object.values(siteConfig.social).filter(url => url && url !== '');
}

