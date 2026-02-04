"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, FileText, ArrowRight } from "lucide-react";
import { Check } from "lucide-react";
import { Header1, Header3, Header4, Header5, Header6, Body1 } from "./common/typography";
import { PrimaryButtonAnimatedBorder, PrimaryButtonWithShadow } from "./common/buttons";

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

interface CurrencyInfo {
  code: string;
  symbol: string;
  locale: string;
}

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  plans: Plan[];
  title: string;
  currency: CurrencyInfo;
  isLoadingLocation: boolean;
  billingPeriod: "monthly" | "annually";
  formatPrice: (amount: number) => string;
  getPrice: (plan: Plan, period: "monthly" | "annually") => number;
  getSavings: (plan: Plan) => number;
}

export default function PricingModal({
  isOpen,
  onClose,
  plans,
  title,
  currency,
  isLoadingLocation,
  billingPeriod,
  formatPrice,
  getPrice,
  getSavings,
}: PricingModalProps) {
  // Calculate discounted price with proper handling for INR (exact) and USD (decimals)
  const getDiscountedPrice = (plan: Plan): number => {
    const originalPrice = getPrice(plan, billingPeriod);
    const discountMultiplier = 1 - (plan.discountPercent || 0) / 100;
    const discountedPrice = originalPrice * discountMultiplier;
    
    // For INR, use Math.floor to get exact integer (e.g., 24999 not 25000)
    // For USD, preserve decimal values
    if (currency.code === "INR") {
      return Math.floor(discountedPrice);
    }
    return discountedPrice;
  };

  // Format price with decimals for USD, no decimals for INR
  const formatDiscountedPrice = (amount: number): string => {
    const isINR = currency.code === "INR";
    const formattedNumber = new Intl.NumberFormat(currency.locale, {
      minimumFractionDigits: isINR ? 0 : 2,
      maximumFractionDigits: isINR ? 0 : 2,
    }).format(amount);
    
    // Use "USD" instead of "$" for USD currency
    const currencyDisplay = currency.code === "USD" ? "USD" : currency.symbol;
    return `${currencyDisplay}${formattedNumber}`;
  };

  // Wrapper to format price with USD instead of $ symbol
  const formatPriceDisplay = (amount: number): string => {
    const formatted = formatPrice(amount);
    // Replace $ symbol with USD if currency is USD
    if (currency.code === "USD" && formatted.includes("$")) {
      return formatted.replace("$", "USD");
    }
    return formatted;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[1040] bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[1050] flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full max-w-7xl max-h-[90vh] bg-[#0F0F0F] border border-white/10 rounded-2xl overflow-hidden flex flex-col">
              {/* Sticky Header */}
              <div className="sticky top-0 z-20 bg-[#0F0F0F] border-b border-white/10 px-6 sm:px-8 py-6 sm:py-8 flex items-center justify-between">
                <Header4 className="text-gradient !font-medium">
                  {title}
                </Header4>
                <button
                  onClick={onClose}
                  className="text-white/60 hover:text-white transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="overflow-y-auto flex-1 px-6 sm:px-8 py-6 sm:py-8">
                <div className="flex flex-col lg:flex-row items-stretch justify-center gap-6 lg:gap-8">
                {plans.map((plan, index) => (
                  <motion.div
                    key={plan.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`relative w-full max-w-[360px] sm:max-w-[400px] lg:max-w-none lg:flex-1 rounded-2xl p-6 sm:p-8 flex flex-col gap-4 bg-[#050505]/90 overflow-hidden ${
                      plan.featured
                        ? "lg:max-w-none lg:flex-1 lg:scale-[1.04] border border-brand-primary-light shadow-[0_0_60px_rgba(118,193,250,0.18)]"
                        : "border border-white/10"
                    }`}
                    style={{
                      backgroundImage:
                        index === 0
                          ? "radial-gradient(120% 140% at 80% 0%, rgba(118,193,250,0.2), transparent 55%)"
                          : "radial-gradient(120% 140% at 20% 0%, rgba(118,193,250,0.2), transparent 55%)",
                    }}
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <Body1 className="!font-normal !text-gradient text-sm sm:text-base">
                          {plan.name}
                          {plan.tag && (
                            <span className="text-secondary text-xs sm:text-base font-normal">
                              {" "}
                              ({plan.tag})
                            </span>
                          )}
                        </Body1>
                      </div>
                      <div className="flex flex-col gap-1">
                        {plan.discountPercent ? (
                          <>
                            <div className="flex items-baseline gap-2 flex-wrap">
                              <span className="line-through text-secondary text-xl sm:text-2xl">
                                {isLoadingLocation ? (
                                  <span className="text-secondary">Loading...</span>
                                ) : (
                                  formatPriceDisplay(getPrice(plan, billingPeriod))
                                )}
                              </span>
                              <span className="text-[#76C1FA] text-sm sm:text-base font-normal">
                                {plan.discountPercent}% Offer
                              </span>
                            </div>
                            <div className="flex items-baseline gap-2 flex-wrap">
                              <p className="text-gradient text-3xl sm:text-4xl font-semibold">
                                {isLoadingLocation ? (
                                  <span className="text-secondary">Loading...</span>
                                ) : (
                                  formatDiscountedPrice(getDiscountedPrice(plan))
                                )}
                              </p>
                              <span className="text-secondary text-sm sm:text-base font-normal">
                                /month
                              </span>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="flex items-baseline gap-2 flex-wrap">
                              <p className="text-gradient text-3xl sm:text-4xl font-semibold">
                                {isLoadingLocation ? (
                                  <span className="text-secondary">Loading...</span>
                                ) : (
                                  formatPriceDisplay(getPrice(plan, billingPeriod))
                                )}
                              </p>
                              <span className="text-secondary text-sm sm:text-base font-normal">
                                /month
                              </span>
                            </div>
                            {billingPeriod === "annually" && !isLoadingLocation && getSavings(plan) > 0 && (
                              <p className="text-[#76C1FA] text-xs sm:text-sm">
                                Save {formatPriceDisplay(getSavings(plan))} per year
                              </p>
                            )}
                            {plan.freeTrial && billingPeriod === "monthly" && (
                              <p className="text-[#76C1FA] text-xs sm:text-sm">
                                {plan.freeTrial}
                              </p>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                    <p className="text-secondary leading-relaxed text-xs sm:text-sm">
                      {plan.description}
                    </p>

                    <div className="border-t border-white/10 pt-4 space-y-2 sm:space-y-3 flex-grow">
                      <p className="text-white font-bold text-xs sm:text-sm mb-2 sm:mb-3">What&apos;s included:</p>
                      {plan.perks.map((perk) => (
                        <div
                          key={perk}
                          className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm text-secondary"
                        >
                          <Check
                            className="!text-[#76C1FA] mt-0.5 sm:mt-1 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0"
                            strokeWidth={2}
                          />
                          <span className="break-words">{perk}</span>
                        </div>
                      ))}
                      {plan.specialOffer && (
                        <div className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm text-secondary">
                          <span className="break-words">{plan.specialOffer}</span>
                        </div>
                      )}
                    </div>

                    {/* Separator and Perfect For section */}
                    {plan.perfectFor && (
                      <div className="border-t border-white/10 pt-4">
                        <p className="text-secondary text-xs sm:text-sm italic mb-4">
                          <span className="font-semibold not-italic">Perfect for:</span> {plan.perfectFor}
                        </p>
                      </div>
                    )}

                    <div className="mt-auto">
                      {plan.tag ? (
                        <PrimaryButtonAnimatedBorder
                          className="!w-full text-sm sm:text-base"
                          href={plan.buttonLink}
                        >
                          {plan.button}
                        </PrimaryButtonAnimatedBorder>
                      ) : (
                        <PrimaryButtonWithShadow
                          className="!w-full text-sm sm:text-base"
                          href={plan.buttonLink}
                        >
                          {plan.button}
                        </PrimaryButtonWithShadow>
                      )}
                      <p className="text-secondary text-xs sm:text-sm text-center mt-3">
                        All prices are in {currency.code}
                      </p>
                    </div>
                  </motion.div>
                ))}
                </div>

                {/* Corporate Section */}
                <div
                  className="mt-8 rounded-lg p-6 sm:p-8 bg-[#0F0F0F]/50 border border-white/10 overflow-hidden"
                  style={{
                    backgroundImage:
                      "radial-gradient(120% 140% at 50% 0%, rgba(118,193,250,0.15), transparent 55%)",
                  }}
                >
                  {(() => {
                    const corporateData = {
                      "Content Packages": {
                        title: "Content - Corporate",
                        description: "Need an enterprise-level design command centre?",
                      },
                      "Strategy Packages": {
                        title: "Strategy - Corporate",
                        description: "Need a dedicated CMO-level strategy partner?",
                      },
                      "The Full-Stack Creative Engine": {
                        title: "Full-Stack - Corporate",
                        description: "Looking for a fully tailored marketing engine?",
                      },
                    };

                    const corporate = corporateData[title as keyof typeof corporateData] || corporateData["The Full-Stack Creative Engine"];

                    const buttonTextMap = {
                      "Content Packages": "Get a Free Creative Audit",
                      "Strategy Packages": "Talk to a Creative Strategist",
                      "The Full-Stack Creative Engine": "Get Started Free",
                    };

                    const buttonText = buttonTextMap[title as keyof typeof buttonTextMap] || "Contact Us";

                    return (
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-4">
                        <div className="flex items-center gap-3 flex-1 min-w-0 w-full sm:w-auto">
                          <div className="flex-shrink-0 w-12 h-12 border border-[#76C1FA]/50 rounded-lg flex items-center justify-center bg-[#76C1FA]/10">
                            <FileText className="w-6 h-6 text-[#76C1FA]" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <Header6 className="text-[#76C1FA] !font-bold" animation={false}>
                              {corporate.title}
                            </Header6>
                            <Body1 className="text-secondary text-sm sm:text-base">
                              {corporate.description}
                            </Body1>
                          </div>
                        </div>
                        <PrimaryButtonAnimatedBorder
                          href="/contact"
                          className="w-full sm:w-auto sm:flex-shrink-0 !px-6 !py-3 text-lg"
                          fullWidth
                          size="large"
                        >
                          <div className="flex items-center justify-center gap-2">
                            {buttonText}
                            <ArrowRight className="w-4 h-4" />
                          </div>
                        </PrimaryButtonAnimatedBorder>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

