import React from "react";
import dynamic from "next/dynamic";
import LoadingSpinner from "@/app/components/common/LoadingSpinner";
import { Metadata } from "next";
import Script from "next/script";

// Import GTM tracker
import HomePageTracker from "@/app/components/analytics/HomePageTracker";

// Create a minimal loading placeholder to reduce CLS
const SectionLoader = () => (
  <div className="min-h-[200px] flex items-center justify-center">
    <LoadingSpinner size="small" className="opacity-60" />
  </div>
);

// Configure loading priorities
// 1. Critical Path: components visible in the initial viewport (HeroSection - loaded normally)
// 2. Near Critical: components just below the fold (HowItWorks, Services) with reduced priority for mobile
// 3. Progressive Loading: using IntersectionObserver for below-fold content

// Comprehensive Australian locations data
const australianLocations = {
  majorCities: [
    "Sydney",
    "Melbourne",
    "Brisbane",
    "Perth",
    "Adelaide",
    "Gold Coast",
    "Newcastle",
    "Canberra",
    "Hobart",
    "Darwin",
  ],
  states: [
    "New South Wales",
    "Victoria",
    "Queensland",
    "Western Australia",
    "South Australia",
    "Tasmania",
    "Northern Territory",
    "Australian Capital Territory",
  ],
  // Major regional towns and cities by state
  regionalTowns: {
    "New South Wales": [
      "Wollongong",
      "Central Coast",
      "Wagga Wagga",
      "Albury",
      "Port Macquarie",
      "Tamworth",
      "Orange",
      "Dubbo",
      "Coffs Harbour",
      "Lismore",
      "Bathurst",
      "Armidale",
      "Goulburn",
      "Queanbeyan",
      "Taree",
      "Ballina",
      "Griffith",
      "Broken Hill",
      "Nowra",
      "Grafton",
    ],
    Victoria: [
      "Geelong",
      "Ballarat",
      "Bendigo",
      "Melton",
      "Mildura",
      "Shepparton",
      "Melton South",
      "Warrnambool",
      "Sunbury",
      "Traralgon",
      "Wangaratta",
      "Morwell",
      "Wodonga",
      "Ocean Grove",
      "Bacchus Marsh",
      "Pakenham",
      "Frankston",
      "Berwick",
      "Cranbourne",
      "Echuca",
    ],
    Queensland: [
      "Townsville",
      "Cairns",
      "Toowoomba",
      "Mackay",
      "Rockhampton",
      "Bundaberg",
      "Hervey Bay",
      "Gladstone",
      "Maryborough",
      "Mount Isa",
      "Caboolture",
      "Caloundra",
      "Maroochydore",
      "Noosa",
      "Gympie",
      "Kingaroy",
      "Emerald",
      "Bowen",
      "Ayr",
      "Ingham",
    ],
    "Western Australia": [
      "Bunbury",
      "Geraldton",
      "Albany",
      "Kalgoorlie",
      "Broome",
      "Port Hedland",
      "Karratha",
      "Busselton",
      "Mandurah",
      "Kwinana",
      "Rockingham",
      "Joondalup",
      "Armadale",
      "Midland",
      "Fremantle",
      "Cockburn",
      "Wanneroo",
      "Canning Vale",
      "Morley",
      "Osborne Park",
    ],
    "South Australia": [
      "Mount Gambier",
      "Whyalla",
      "Murray Bridge",
      "Port Augusta",
      "Port Pirie",
      "Port Lincoln",
      "Gawler",
      "Victor Harbor",
      "Berri",
      "Renmark",
      "Millicent",
      "Naracoorte",
      "Kadina",
      "Wallaroo",
      "Moonta",
      "Clare",
      "Peterborough",
      "Port Wakefield",
      "Mannum",
      "Loxton",
    ],
    Tasmania: [
      "Launceston",
      "Devonport",
      "Burnie",
      "Ulverstone",
      "Kingston",
      "Sorell",
      "Bridgewater",
      "New Norfolk",
      "Smithton",
      "Wynyard",
      "George Town",
      "Beauty Point",
      "St Helens",
      "Scottsdale",
      "Deloraine",
      "Westbury",
      "Longford",
      "Campbell Town",
      "Oatlands",
      "Richmond",
    ],
    "Northern Territory": [
      "Alice Springs",
      "Palmerston",
      "Katherine",
      "Tennant Creek",
      "Jabiru",
      "Nhulunbuy",
      "Jabiru",
      "Batchelor",
      "Adelaide River",
      "Humpty Doo",
      "Berry Springs",
      "Howard Springs",
      "Girraween",
      "Coolalinga",
      "Humpty Doo",
      "Bees Creek",
      "Virginia",
      "Holmes",
      "Driver",
      "Gray",
    ],
  },
  // Major regions and areas
  regions: {
    "New South Wales": [
      "Blue Mountains",
      "Hunter Valley",
      "Central Coast",
      "Illawarra",
      "Riverina",
      "New England",
      "North Coast",
      "South Coast",
      "Snowy Mountains",
      "Outback NSW",
    ],
    Victoria: [
      "Yarra Valley",
      "Mornington Peninsula",
      "Great Ocean Road",
      "Gippsland",
      "High Country",
      "Goldfields",
      "Grampians",
      "Mallee",
      "Wimmera",
      "Bellarine Peninsula",
    ],
    Queensland: [
      "Gold Coast Hinterland",
      "Sunshine Coast Hinterland",
      "Tropical North",
      "Whitsundays",
      "Capricorn Coast",
      "Fraser Coast",
      "Darling Downs",
      "Outback Queensland",
      "Scenic Rim",
      "Moreton Bay Islands",
    ],
    "Western Australia": [
      "Margaret River",
      "Kimberley",
      "Pilbara",
      "Great Southern",
      "Wheatbelt",
      "Mid West",
      "Gascoyne",
      "Goldfields-Esperance",
      "Peel",
      "South West",
    ],
    "South Australia": [
      "Barossa Valley",
      "Clare Valley",
      "Fleurieu Peninsula",
      "Yorke Peninsula",
      "Eyre Peninsula",
      "Riverland",
      "Limestone Coast",
      "Flinders Ranges",
      "Kangaroo Island",
      "Murraylands",
    ],
    Tasmania: [
      "Tasmanian Wilderness",
      "East Coast",
      "North West Coast",
      "Huon Valley",
      "Derwent Valley",
      "Tamar Valley",
      "Freycinet",
      "Cradle Mountain",
      "West Coast",
      "King Island",
    ],
    "Northern Territory": [
      "Top End",
      "Central Australia",
      "Arnhem Land",
      "Kakadu",
      "Tiwi Islands",
      "Barkly Tableland",
      "Victoria River District",
      "Gulf Country",
      "Daly River",
      "Litchfield",
    ],
  },
};

import { getPageMetadata } from "@/app/config/metadata";
import { siteConfig, getFullUrl, getSocialMediaArray } from "@/app/config/site";

// Import only the critical first component normally (loads immediately)
import HomeHeroSection from "./components/HomeHeroSection";
import HomeGetStarted from "./components/HomeGetStarted";

// Lazy load all other sections for better performance
// Components are loaded dynamically but will SSR for better SEO
const HomeGrow = dynamic(() => import("./components/HomeGrow"), {
  loading: () => <SectionLoader />,
});

const HomeWhatWeDo = dynamic(() => import("./components/HomeWhatWeDo"), {
  loading: () => <SectionLoader />,
});

// Components that should load only when in viewport (below fold)
const HomeProcess = dynamic(() => import("./components/HomeProcess"), {
  loading: () => <SectionLoader />,
});
const HomeWhyUs = dynamic(() => import("./components/HomeWhyUs"), {
  loading: () => <SectionLoader />,
});
const HomeTrustedBy = dynamic(() => import("./components/HomeTrustedBy"), {
  loading: () => <SectionLoader />,
});

const HomePricing = dynamic(() => import("./components/HomePricing"), {
  loading: () => <SectionLoader />,
});
const HomeAdddOn = dynamic(() => import("./components/HomeAdddOn"), {
  loading: () => <SectionLoader />,
});

const HomeReviews = dynamic(() => import("./components/HomeReviews"), {
  loading: () => <SectionLoader />,
});

const HomeFAQs = dynamic(() => import("./components/HomeFAQs"), {
  loading: () => <SectionLoader />,
});

const ContactUs = dynamic(() => import("./components/ContactUs"), {
  loading: () => <SectionLoader />,
});

// Generate metadata
export const metadata: Metadata = getPageMetadata("home");

// Enhanced structured data with analytics tracking integration
const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: siteConfig.url,
  potentialAction: [
    {
      "@type": "SearchAction",
      target: `${siteConfig.url}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  ],
};

// Enhanced business structured data with trackingSpecification
const [geoLat, geoLng] = siteConfig.geo.position.split(';');
const localBusinessData = {
  "@context": "https://schema.org",
  "@type": [siteConfig.structuredData.organizationType, "ProfessionalService"],
  name: siteConfig.name,
  image: getFullUrl("/logo.png"),
  description: siteConfig.description,
  sameAs: getSocialMediaArray(),
  address: {
    "@type": "PostalAddress",
    addressCountry: siteConfig.geo.region,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: geoLat,
    longitude: geoLng,
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: siteConfig.structuredData.serviceTypes.map((serviceType, index) => ({
      "@type": "Offer",
      position: index + 1,
      itemOffered: {
        "@type": "Service",
        name: serviceType,
        description: `${serviceType} services provided by ${siteConfig.name}`,
      },
    })),
  },
  provider: {
    "@type": "Organization",
    name: siteConfig.name,
    description: siteConfig.description,
  },
  serviceType: siteConfig.structuredData.serviceTypes,
  trackingSpecification: {
    "@type": "TrackingSpecification",
    trackingType: "GA4",
    trackingIdentifier: siteConfig.analytics.googleAnalytics.id,
  },
};

export default async function HomePage() {
  // Pre-fetch the hero content

  // Coming soon message for disabled features
  const ComingSoon = () => (
    <div className="py-16 px-4 bg-gray-50 text-center rounded-lg shadow-inner">
      <h3 className="text-xl font-medium text-gray-800">Coming Soon</h3>
      <p className="mt-2 text-gray-600">
        This feature will be available in upcoming versions.
      </p>
    </div>
  );

  return (
    <React.Fragment>
      {/* GTM Tracking */}
      <HomePageTracker />

      <Script
        id="structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Script
        id="local-business-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessData) }}
      />

      {/* Version indicator in development environment */}
      {/*{process.env.NODE_ENV === 'development' && (*/}
      {/*  <div className="fixed top-24 right-4 z-50">*/}
      {/*    <VersionIndicator showFullText={true} />*/}
      {/*  </div>*/}
      {/*)}*/}

      {/* Main Content - Add pt-20 to account for fixed navbar height (80px) */}
      <main >
        <HomeHeroSection />
        <HomeGrow />
        <HomeWhatWeDo />
        <HomeProcess />
        <HomeWhyUs />
        <HomeTrustedBy />
        <HomePricing />
        <HomeAdddOn />
       <HomeReviews />
        <HomeFAQs />
        <HomeGetStarted/>
      </main>
    </React.Fragment>
  );
}
