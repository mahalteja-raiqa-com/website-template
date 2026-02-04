# Template Setup Guide

This guide will help you set up a new website from this template. Follow these steps to customize the template for your specific needs.

## Quick Start

1. **Clone or copy this template** to your new project directory
2. **Update environment variables** (see below)
3. **Customize site configuration** in `app/config/site.ts`
4. **Update branding and content** throughout the codebase
5. **Configure analytics** with your tracking IDs

## Step-by-Step Setup

### 1. Environment Variables

Copy `.env.example` to `.env.local` and update all values:

```bash
cp .env.example .env.local
```

**Required Variables:**
- `NEXT_PUBLIC_SITE_NAME` - Your site name
- `NEXT_PUBLIC_SITE_URL` - Your production URL (e.g., https://yoursite.com)
- `NEXT_PUBLIC_SITE_DESCRIPTION` - Your site description

**Recommended Variables:**
- `NEXT_PUBLIC_BRAND_NAME` - Your brand name
- `NEXT_PUBLIC_TAGLINE` - Your tagline
- All analytics IDs (GA, GTM, Meta Pixel, etc.)
- Social media URLs

### 2. Site Configuration

The main configuration file is `app/config/site.ts`. This file centralizes all site-specific values:

- **Basic Information**: Site name, description, URLs
- **Branding**: Brand name, tagline
- **SEO**: Default titles, descriptions, keywords
- **Analytics**: All tracking IDs and enable/disable flags
- **Geographic**: Region, location coordinates
- **Social Media**: Links to your social profiles

### 3. Update Package.json

Update `package.json` with your project name:

```json
{
  "name": "your-project-name",
  "version": "1.0.0",
  ...
}
```

### 4. Customize Metadata

Update page-specific metadata in `app/config/metadata.ts`. Each page has its own metadata configuration that you can customize:

- Titles
- Descriptions
- Keywords
- Open Graph images
- Twitter cards

### 5. Update Branding

#### Logo and Images
- Replace `/public/logo.png` with your logo
- Replace `/public/og-image.png` with your Open Graph image
- Update `app/favicon.ico` with your favicon

#### Colors and Styling
- Update `app/globals.css` with your brand colors
- Modify Tailwind config if needed (`tailwind.config.ts`)
- Update design system documentation (`app/DESIGN_SYSTEM.md`)

### 6. Configure Analytics

#### Google Analytics
1. Create a GA4 property
2. Add `NEXT_PUBLIC_GA_ID` to `.env.local`
3. Set `NEXT_PUBLIC_GA_ENABLED=true`

#### Google Tag Manager
1. Create a GTM container
2. Add `NEXT_PUBLIC_GTM_ID` to `.env.local`
3. Set `NEXT_PUBLIC_GTM_ENABLED=true`

#### Meta Pixel (Facebook)
1. Create a Meta Pixel
2. Add `NEXT_PUBLIC_META_PIXEL_ID` to `.env.local`
3. Set `NEXT_PUBLIC_META_PIXEL_ENABLED=true`

#### Other Analytics
- **Hotjar**: Set `NEXT_PUBLIC_HOTJAR_ENABLED=true` and add site ID
- **Microsoft Clarity**: Set `NEXT_PUBLIC_CLARITY_ENABLED=true` and add project ID
- **Vercel Analytics**: Enabled by default when deployed on Vercel

### 7. Update Structured Data

The structured data in `app/page.tsx` uses values from `siteConfig`. Update:

- `NEXT_PUBLIC_ORG_TYPE` - Your organization type (e.g., "Organization", "LocalBusiness", "Corporation")
- `NEXT_PUBLIC_SERVICE_TYPES` - Comma-separated list of your service types

### 8. Customize Content

#### Homepage (`app/page.tsx`)
- Update hero section content
- Modify feature sections
- Update testimonials/reviews
- Customize FAQs

#### Other Pages
- Update content in each page component
- Modify navigation links in `app/components/layout/Navbar.tsx`
- Update footer content in `app/components/layout/Footer.tsx`

### 9. Update Sitemap and Robots

The sitemap (`app/sitemap.ts`) and robots.txt (`app/robots.ts`) are automatically generated, but you may want to:

- Add/remove pages from the sitemap
- Update robots.txt disallow rules
- Add location-based pages if applicable

### 10. Sanity CMS (Optional)

If using Sanity CMS:

1. Create a Sanity project
2. Add credentials to `.env.local`:
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
   NEXT_PUBLIC_SANITY_DATASET=production
   NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
   ```
3. Configure schemas in `sanity/schemas/`
4. Update queries in `sanity/lib/queries.ts`

### 11. Database (Optional)

If using Prisma:

1. Update `prisma/schema.prisma` with your schema
2. Add `DATABASE_URL` to `.env.local`
3. Run migrations: `npm run db:migrate`

### 12. Testing

Before deploying:

1. **Run development server**: `npm run dev`
2. **Check all pages** load correctly
3. **Verify analytics** are tracking (check browser console)
4. **Test responsive design** on mobile/tablet/desktop
5. **Validate SEO** with tools like Google Search Console
6. **Check structured data** with Google Rich Results Test

### 13. Deployment

#### Vercel (Recommended)
1. Push to GitHub/GitLab/Bitbucket
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

#### Other Platforms
- Ensure all environment variables are set
- Build command: `npm run build`
- Start command: `npm start`

## Configuration Reference

### Site Config Structure

```typescript
{
  name: string                    // Full site name
  shortName: string              // Short name/abbreviation
  description: string            // Site description
  url: string                    // Production URL
  canonicalUrl: string           // Canonical URL
  brandName: string              // Brand name
  tagline: string                // Tagline
  social: {                      // Social media links
    facebook: string
    twitter: string
    linkedin: string
    instagram: string
  }
  seo: {                         // SEO defaults
    defaultTitle: string
    defaultDescription: string
    defaultKeywords: string
    ogImage: string
    locale: string
    siteName: string
  }
  geo: {                         // Geographic info
    region: string
    placename: string
    position: string
    icbm: string
  }
  analytics: {                    // Analytics config
    googleAnalytics: { id, enabled }
    googleTagManager: { id, enabled }
    metaPixel: { id, enabled }
    // ... more analytics
  }
}
```

## Common Customizations

### Change Site Name Throughout
1. Update `NEXT_PUBLIC_SITE_NAME` in `.env.local`
2. Search codebase for old site name and replace
3. Update `package.json` name field

### Update Colors
1. Edit CSS variables in `app/globals.css`
2. Update Tailwind config colors
3. Update design system documentation

### Add New Pages
1. Create page component in `app/[page-name]/page.tsx`
2. Add metadata in `app/config/metadata.ts`
3. Add to navigation in `app/components/layout/Navbar.tsx`
4. Add to sitemap in `app/sitemap.ts`

### Disable Features
Set feature flags in `.env.local`:
- `NEXT_PUBLIC_ENABLE_BLOG=false`
- `NEXT_PUBLIC_ENABLE_ARTICLES=false`
- `NEXT_PUBLIC_ENABLE_CONTACT=false`

## Troubleshooting

### Analytics Not Working
- Check environment variables are set correctly
- Verify IDs are correct format
- Check browser console for errors
- Ensure analytics are enabled in `siteConfig`

### Metadata Not Updating
- Clear Next.js cache: `rm -rf .next`
- Restart development server
- Check `app/config/metadata.ts` values
- Verify `siteConfig` values are correct

### Build Errors
- Check all required environment variables are set
- Verify TypeScript types are correct
- Check for missing dependencies
- Review build logs for specific errors

## Support

For issues or questions:
1. Check this documentation
2. Review code comments
3. Check Next.js documentation
4. Review component documentation

## Next Steps

After setup:
1. ✅ Customize content and branding
2. ✅ Set up analytics tracking
3. ✅ Configure SEO metadata
4. ✅ Test all functionality
5. ✅ Deploy to production
6. ✅ Set up monitoring and alerts

---

**Note**: This template is designed to be flexible and customizable. Don't hesitate to modify the code to fit your specific needs!

