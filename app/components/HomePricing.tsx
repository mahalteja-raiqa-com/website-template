"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Target, Rocket, X } from "lucide-react";
import { Header1, Header3, Body1 } from "./common/typography";
import { PrimaryButton, PrimaryButtonAnimatedBorder, PrimaryButtonWithShadow } from "./common/buttons";
import PricingModal from "./PricingModal";
import { useRouter } from "next/navigation";

// Plan interface
interface Plan {
  name: string;
  priceINR: number;
  priceUSD: number;
  discountPercent?: number;
  period: string;
  freeTrial?: string;
  description: string;
  button: string;
  buttonLink: string;
  tag?: string;
  featured?: boolean;
  specialOffer?: string;
  perfectFor?: string;
  perks: string[];
}

// Service type interface
interface ServiceType {
  id: string;
  name: string;
  icon: React.ReactNode;
  title: string;
  description: string[];
  plans: Plan[];
  link: string;
}

// Service types with their plans
const serviceTypes: ServiceType[] = [
  {
    id: "content",
    name: "Content",
    icon: <Zap className="w-5 h-5 text-current" />,
    title: "Content",
    link: "/content",
    description: [
      "AI powered content for founders, startups, brands, and agencies. From blogs and emails to landing pages, infographics, UI or UX, whitepapers, and campaign creatives. Fast, consistent, human quality output. No chaos. Just work that lands.",
    ],
    plans: [
      {
        name: "Essential",
        priceINR: 49999,
        priceUSD: 1299,
        discountPercent: 50,
        period: "month",
        description:
          "Your reliable creative engine. Clean. Consistent. Fast.",
        button: "Start Free Trial",
        buttonLink: "https://app.raiqalabs.com/sign-up",
        perfectFor: "Early stage brands, solo founders, and lean teams needing steady visual output.",
        perks: [
          "Unlimited design requests",
          "Unlimited revisions",
          "Up to 2 images or 1 reel active at a time",
          "48-to-72-hour turnaround",
          "Support for 1 brand",
          "Social media creatives",
          "Static posts and carousels",
          "Ad creatives for Meta and Google",
          "Print and digital designs",
          "Canva friendly exports",
          "Stock images",
          "Access to Raiqa Creative Dashboard",
          "Standard support within 5 working days",
        ],
      },
      {
        name: "Advanced",
        priceINR: 99999,
        priceUSD: 1379,
        discountPercent: 50,
        period: "month",
        description:
          "Built for motion, storytelling, and campaigns.",
        button: "Start Free Trial",
        buttonLink: "https://app.raiqalabs.com/sign-up",
        perfectFor: "Brands running ads, agencies, creators, and teams with weekly motion needs.",
        perks: [
          "Everything in Essential, plus:",
          "Up to 2 images and 1 short video active at a time",
          "Dedicated video editor",
          "48-hour turnaround",
          "Motion graphics",
          "Reels, shorts, and promo edits",
          "UI or UX micro animations",
          "GIFs and mini animations",
          "Template based video customization",
          "Stock videos and audio",
          "Campaign level video sets",
          "Source files",
          "Faster support within 3 to 4 working days",
        ],
      },
      {
        name: "Complete",
        tag: "Most Popular",
        priceINR: 119999,
        priceUSD: 1649,
        discountPercent: 50,
        period: "month",
        description:
          "Design, motion, structure. One complete creative stack.",
        button: "Start Free Trial",
        buttonLink: "https://app.raiqalabs.com/sign-up",
        featured: true,
        perfectFor: "Growth stage brands, performance teams, and businesses running frequent campaigns.",
        perks: [
          "Everything in Advanced, plus:",
          "Up to 5 active requests at a time",
          "3 images and 2 videos concurrently",
          "24 to 36 hour accelerated turnaround",
          "Dedicated design and motion team",
          "Explainer videos",
          "Campaign bundles and promo sets",
          "Advanced motion edits",
          "Premium stock assets",
          "Extended UI or UX animations",
          "Landing page visuals",
          "Priority support within 48 hours",
          "Dedicated project manager",
        ],
      },
    ],
  },
  {
    id: "strategy",
    name: "Strategy",
    icon: <Target className="w-5 h-5 text-current" />,
    title: "Strategy",
    link: "/strategy",
      description: [
      "Strategy that actually moves the needle. Marketing playbooks, SEO and keyword research, ad campaign planning, campaign ideas, competitor analysis, funnel design, and weekly action plans, built around your brand goals.",
    ],
    plans: [
      {
        name: "Foundation",
        priceINR: 39999,
        priceUSD: 699,
        discountPercent: 50,
        period: "month",
        description:
          "The essentials to get your marketing strategy off the ground with professional guidance.",
        button: "Start Free Trial",
        buttonLink: "https://app.raiqalabs.com/sign-up",
        perks: [
          "Monthly marketing strategy",
          "1 discovery call at start",
          "1 monthly review call",
          "Marketing plan and campaign blueprint",
          "Light competitor scan",
          "Monthly execution roadmap",
          "Support within 5 days",
        ],
      },
      {
        name: "Growth",
        priceINR: 59999,
        priceUSD: 1999,
        discountPercent: 50,
        period: "month",
        description:
          "Accelerate your marketing with fortnightly strategic guidance and deeper market insights.",
        button: "Start Free Trial",
        buttonLink: "https://app.raiqalabs.com/sign-up",
        perks: [
          "Fortnightly strategy",
          "1 discovery call",
          "2 review calls per month",
          "Base ad strategy",
          "Base market research",
          "Competitor benchmark report",
          "Fortnight execution plans",
          "Support in 48 hours",
        ],
      },
      {
        name: "Expansion",
        tag: "Most Popular",
        priceINR: 99999,
        priceUSD: 3299,
        discountPercent: 50,
        period: "month",
        description:
          "Full strategic partnership with weekly touchpoints and comprehensive market analysis.",
        button: "Start Free Trial",
        buttonLink: "https://app.raiqalabs.com/sign-up",
        featured: true,
        perks: [
          "Weekly strategy",
          "1 discovery call",
          "Weekly review calls",
          "Full ad campaign strategy",
          "Digital canvas modelling",
          "In-depth market research",
          "Gap analysis and positioning strategy",
          "Growth roadmap",
          "Priority Support",
        ],
      },
    ],
  },
  {
    id: "full-stack",
    name: "Full-Stack Creative Engine",
    icon: <Rocket className="w-5 h-5 text-current" />,
    title: "The Full-Stack Creative Engine",
    link: "/full-stack",
    description: [
      "Your entire marketing department in one place. End-to-end strategy, done-for-you content, and campaign execution support. Perfect for teams that want speed without losing direction.",
    ],
    plans: [
      {
        name: "Neo",
        priceINR: 49999,
        priceUSD: 833,
        discountPercent: 40,
        period: "month",
        freeTrial: "14-day free trial",
        description:
          "Your entry point to the full-stack creative experience. Perfect for getting started with integrated marketing.",
        button: "Start Free Trial",
        buttonLink: "https://app.raiqalabs.com/sign-up",
        perks: [
          "4 social images per fortnight",
          "1 short video per fortnight",
          "1 blog per fortnight",
          "Up to 2 social channels",
          "Human + AI workflow",
          "Standard support (5 working days)",
        ],
      },
      {
        name: "ProNeo",
        priceINR: 83333,
        priceUSD: 2499,
        discountPercent: 40,
        period: "month",
        freeTrial: "7-day free trial",
        description:
          "Amplified output with human-AI co-intelligence for brands ready to scale their content.",
        button: "Start Free Trial",
        buttonLink: "https://app.raiqalabs.com/sign-up",
        perks: [
          "12 social images + 4 carousels per month",
          "4 short videos",
          "4 ad videos",
          "4 blogs",
          "Up to 3 social channels",
          "Human + AI Co-Intelligence",
          "Support within 48 hours",
        ],
      },
      {
        name: "SupraNeo",
        tag: "Most Popular",
        priceINR: 133333,
        priceUSD: 4999,
        discountPercent: 40,
        period: "month",
        freeTrial: "7-day free trial",
        description:
          "360° marketing + 24-hour priority support. The ultimate creative engine for serious growth.",
        button: "Start Free Trial",
        buttonLink: "https://app.raiqalabs.com/sign-up",
        featured: true,
        specialOffer:
          "Special offer: subscribe 3 months and get one landing page free",
        perks: [
          "12 images, 4 carousels, 8 short videos",
          "8 branded ad videos",
          "Meta and Google ads strategy + optimisation",
          "4 blogs + 4 SEO articles",
          "AI-led execution across 5 channels",
          "24-hour priority support",
        ],
      },
    ],
  },
];

interface CurrencyInfo {
  code: string;
  symbol: string;
  locale: string;
}

// Currency mapping - INR for India, USD for all other countries
const currencyMap: Record<string, CurrencyInfo> = {
  IN: { code: "INR", symbol: "₹", locale: "en-IN" },
  default: { code: "USD", symbol: "$", locale: "en-US" },
};

type BillingPeriod = "monthly" | "annually";

export default function HomePricing() {
  const billingPeriod: BillingPeriod = "monthly";
  const [selectedType, setSelectedType] = useState<string | null>(serviceTypes[0].id);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalPlans, setModalPlans] = useState<Plan[]>([]);
  const [modalTitle, setModalTitle] = useState<string>("");
  const [currency, setCurrency] = useState<CurrencyInfo>(
    currencyMap.default
  );
  const [isLoadingLocation, setIsLoadingLocation] = useState(true);
  const [buttonContainerWidth, setButtonContainerWidth] = useState<number | null>(null);
  const buttonContainerRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();

  // Detect user location and set currency
  useEffect(() => {
    const detectLocation = async () => {
      setIsLoadingLocation(true);
      // Default to USD if location detection fails
      let detectedCurrency = currencyMap.default;

      try {
        // Try to get location from IP-based service
        const response = await fetch("https://ipapi.co/json/");
        const data = await response.json();
        const countryCode = data.country_code;

        // If country is India, use INR; otherwise use USD
        if (countryCode === "IN") {
          detectedCurrency = currencyMap.IN;
        }
      } catch (error) {
        // If IP detection fails, keep default (USD)
      }

      // Set currency
      setCurrency(detectedCurrency);
      setIsLoadingLocation(false);
    };

    detectLocation();
  }, []);

  // Update button container width
  useEffect(() => {
    const updateWidth = () => {
      if (buttonContainerRef.current) {
        setButtonContainerWidth(buttonContainerRef.current.offsetWidth);
      }
    };

    updateWidth();
    window.addEventListener('resize', updateWidth);
    
    return () => window.removeEventListener('resize', updateWidth);
  }, [selectedType]);


  // Format price with currency symbol from currencyMap
  const formatPrice = (amount: number): string => {
    // Format number with commas
    const formattedNumber = new Intl.NumberFormat(currency.locale, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
    
    // Use symbol from currencyMap
    return `${currency.symbol}${formattedNumber}`;
  };

  // Get the price based on currency (INR for India, USD for others)
  // For annual: shows monthly equivalent price (with 20% discount)
  const getPrice = (plan: Plan, period: BillingPeriod): number => {
    const isINR = currency.code === "INR";
    const basePrice = isINR ? plan.priceINR : plan.priceUSD;
    // Apply 20% discount for annual billing (monthly equivalent)
    return period === "annually" ? basePrice * 0.8 : basePrice;
  };

  // Calculate savings for annual billing
  const getSavings = (plan: Plan): number => {
    const isINR = currency.code === "INR";
    const basePrice = isINR ? plan.priceINR : plan.priceUSD;
    const monthlyTotal = basePrice * 12;
    const annualTotal = basePrice * 0.8 * 12;
    return monthlyTotal - annualTotal;
  };

  const handleTypeClick = (typeId: string) => {
    if (selectedType === typeId) {
      setSelectedType(null);
    } else {
      setSelectedType(typeId);
    }
  };

  const handleGetStarted = (type: string) => {
    // setModalPlans(type.plans);
    // // Set modal title based on service type
    // if (type.id === "content") {
    //   setModalTitle("Content Packages");
    // } else if (type.id === "strategy") {
    //   setModalTitle("Strategy Packages");
    // } else {
    //   setModalTitle("The Full-Stack Creative Engine");
    // }
    // setIsModalOpen(true);
    router.push(type);
  };

  return (
    <section id="pricing" className="relative py-16 lg:py-24 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 lg:mb-14 text-center"
        >
          <Header1 className="text-gradient w-fit mx-auto !font-medium">
            Subscriptions
          </Header1>
          <Body1 className="text-secondary mt-4 max-w-2xl mx-auto">
            From content creation to full-scale marketing operations. Select what
            fits your brand&apos;s ambition.
          </Body1>
        </motion.div>

        {/* Service Type Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6"
        >
          <div ref={buttonContainerRef} className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6" id="service-type-buttons">
            {serviceTypes.map((type, index) => {
              // First button is selected by default if no button is selected
              const isSelected = index === 0 
                ? (selectedType === null || selectedType === type.id)
                : selectedType === type.id;
              return (
                <button
                  key={type.id}
                  onClick={() => handleTypeClick(type.id)}
                  className="relative flex-1 px-4 py-5 rounded-[10px] font-body font-medium text-sm transition-all duration-300 group border border-[#222222] bg-[#0F0F0F]"
                >
                  {/* Border effect - only show when selected, not on hover */}
                  <div
                    className={`absolute inset-[1px] rounded-[5px] transition-all duration-300 ease-out pointer-events-none ${
                      isSelected 
                        ? "opacity-100" 
                        : "opacity-0"
                    }`}
                    style={{
                      boxShadow: '0px 0px 2px 0.5px rgba(112, 190, 250, 0.75)',
                      backgroundColor: 'transparent',
                    }}
                  />
                  <div className="flex items-center justify-center gap-3 relative z-10">
                    <span className={`
                      transition-colors duration-300
                      ${isSelected 
                        ? "text-[#70BEFA]" 
                        : "text-white group-hover:text-[#70BEFA]"
                      }
                    `}>
                      {type.icon}
                    </span>
                    <span className={`truncate transition-all ${
                      isSelected 
                        ? "text-transparent bg-clip-text bg-gradient-to-r from-white to-[#70BEFA]" 
                        : "text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-[#70BEFA]"
                    }`}>
                      {type.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Expanded Content */}
        <AnimatePresence>
          {selectedType && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mb-8 lg:mb-12"
            >
              {serviceTypes
                .filter((type) => type.id === selectedType)
                .map((type) => (
                  <motion.div
                    key={type.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="relative rounded-lg p-6 sm:p-8 bg-[#050505]/90 border border-white/10 overflow-hidden"
                    style={{
                      width: buttonContainerWidth ? `${buttonContainerWidth}px` : '100%',
                      backgroundImage:
                        "radial-gradient(120% 140% at 50% 0%, rgba(118,193,250,0.2), transparent 55%)",
                    }}
                  >
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className="flex items-center gap-3 mb-4"
                    >
                      <span className="text-[#76C1FA]">
                        {type.icon}
                      </span>
                      <Header3 className="text-[#76C1FA] !font-medium" animation={false}>
                        {type.title}
                      </Header3>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="space-y-2 mb-6"
                    >
                      {type.description.map((line, index) => (
                        <Body1 key={index} className="text-secondary">
                          {line}
                        </Body1>
                      ))}
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      className="w-fit -ml-6"
                    >
                      <PrimaryButtonAnimatedBorder
                        onClick={() => handleGetStarted(type.link)}
                        size="large"
                        className="!px-6 !py-3 text-base"
                      >
                        Explore {type.name}
                      </PrimaryButtonAnimatedBorder>
                    </motion.div>
                  </motion.div>
                ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pricing Modal */}
        <PricingModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          plans={modalPlans}
          title={modalTitle}
          currency={currency}
          isLoadingLocation={isLoadingLocation}
          billingPeriod={billingPeriod}
          formatPrice={formatPrice}
          getPrice={getPrice}
          getSavings={getSavings}
        />
      </div>
    </section>
  );
}
