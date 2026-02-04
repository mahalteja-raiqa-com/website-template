import "./globals.css";
import { ThemeProvider } from './theming/ThemeProvider';
import { inter as interFont } from './fonts';

import type { Metadata } from "next";
import { Toaster } from "sonner";
import Script from "next/script";
import React, {Suspense} from "react";
import { siteConfig } from "./config/site";

// Import dynamic component to avoid SSR issues
import dynamic from 'next/dynamic';
import { LayoutProvider } from './context/LayoutContext';
import HeaderFooterController from './components/layout/HeaderFooterController';
// import PageReveal from "@/app/components/PageReveal"; // File does not exist
import PatientHeroContentProvider from "@/app/utils/providers/patientHeroContentProvider";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

// Dynamically import the ScrollToTopButton
const ScrollToTopButton = dynamic(
    () => import('./components/common/components/ScrollToTopButton')
);

// Dynamically import the AnalyticsProvider
const AnalyticsProvider = dynamic(
    () => import('./components/analytics/AnalyticsProvider')
);

/**
 * Generate metadata for the page.
 * Learn more: https://nextjs.org/docs/app/api-reference/functions/generate-metadata#generatemetadata-function
 */
export async function generateMetadata(): Promise<Metadata> {
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      template: `%s | ${siteConfig.seo.defaultTitle}`,
      default: siteConfig.seo.defaultTitle,
    },
    description: siteConfig.seo.defaultDescription,
    openGraph: {
      title: siteConfig.seo.defaultTitle,
      description: siteConfig.seo.defaultDescription,
      url: siteConfig.url,
      siteName: siteConfig.seo.siteName,
      images: [
        {
          url: `${siteConfig.url}${siteConfig.seo.ogImage}`,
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
      images: [`${siteConfig.url}${siteConfig.seo.ogImage}`],
    },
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
    alternates: {
      canonical: siteConfig.canonicalUrl,
    },
    other: {
      'geo.region': siteConfig.geo.region,
      'geo.placename': siteConfig.geo.placename,
      'geo.position': siteConfig.geo.position,
      'ICBM': siteConfig.geo.icbm,
    }
  };
}


export default function RootLayout({
                                     children,
                                   }: {
  children: React.ReactNode;
}) {
  return (
      <html lang="en" className={`${interFont.variable} bg-white text-black scroll-smooth`} suppressHydrationWarning>
      <head>
        {/* Google Noto Color Emoji font for country flags */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Color+Emoji&display=swap" rel="stylesheet" />
        {/* Preload key resources to improve performance */}
       
        
        {/* Google Ads Conversion Tracking */}
        {/* <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17408080846"
          strategy="afterInteractive"
        />
        <Script id="google-ads-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17408080846');
          `}
        </Script> */}
        
        
      </head>
      <body>
      {/* Google Tag Manager (noscript) - keep immediately after opening body */}
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${siteConfig.analytics.googleTagManager.id || ''}`}
          height="0"
          width="0"
          style={{ display: 'none', visibility: 'hidden' }}
        />
      </noscript>
      <ThemeProvider>
        <PatientHeroContentProvider>
        <LayoutProvider>
          <section className="min-h-screen">
            {/* The <Toaster> component is responsible for rendering toast notifications used in /app/client-utils.ts */}
            <Toaster />
            
            <HeaderFooterController
              headerComponent={<Suspense>{process.env.WEBSITE_VERSION == "BETA" || process.env.WEBSITE_VERSION == "Preview" ?
                  <Navbar /> : null}
              </Suspense>}
              footerComponent={
                <Suspense>
                  {/*{process.env.WEBSITE_VERSION == "BETA" || process.env.WEBSITE_VERSION == "ALPHA" ?*/}
                  {/*  <Footer2/> : */}
                  <Footer/>
                </Suspense>
              }
            >
              <main>{children}</main>
            </HeaderFooterController>
          </section>
          
          {/* All analytics in one component */}
          <AnalyticsProvider 
            googleAnalyticsId={siteConfig.analytics.googleAnalytics.id}
            gtmId={siteConfig.analytics.googleTagManager.id}
            gtmEnabled={siteConfig.analytics.googleTagManager.enabled}
            metaPixelId={siteConfig.analytics.metaPixel.id}
            metaPixelEnabled={siteConfig.analytics.metaPixel.enabled}
            vercelAnalyticsEnabled={siteConfig.analytics.vercelAnalytics.enabled}
            speedInsightsEnabled={siteConfig.analytics.speedInsights.enabled}
            seoTrackerEnabled={siteConfig.analytics.seoTracker.enabled}
            vercelDebug={process.env.NODE_ENV === 'development'}
            hotjarEnabled={siteConfig.analytics.hotjar.enabled}
            hotjarSiteId={siteConfig.analytics.hotjar.siteId}
            hotjarScriptVersion={siteConfig.analytics.hotjar.scriptVersion}
            clarityEnabled={siteConfig.analytics.clarity.enabled}
            clarityProjectId={siteConfig.analytics.clarity.projectId}
          />
          
          <ScrollToTopButton />
          {/*<TeamsChatWidget />*/}
        </LayoutProvider>
        </PatientHeroContentProvider>
      </ThemeProvider>
      </body>
      </html>
  );
}
