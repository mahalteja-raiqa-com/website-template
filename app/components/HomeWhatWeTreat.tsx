"use client";

import React from "react";
import { motion } from "framer-motion";
import { Header2, Body1 } from "./common/typography";
import AsideSection from "./common/AsideSection";

/**
 * HomeWhatWeTreat Component
 * Section showcasing the three main treatment categories
 * - Standard 32px (px-8) horizontal padding
 * - Max-width: 1280px
 * - Three AsideSection components with alternating layouts
 */

export default function HomeWhatWeTreat() {
  return (
    <section className="relative bg-brand-light pt-16 lg:pt-24 overflow-hidden border-t border-brand-neutral-light">
      {/* Container with standard 32px padding */}
      <div className="max-w-[1280px] mx-auto px-8">
        {/* Header */}
        <div className="flex flex-col items-center justify-center mb-16 space-y-4">
          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="font-body text-sm font-medium text-brand-steel uppercase tracking-wider"
          >
            Personalised Care for Men
          </motion.p>

          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Header2 className="text-brand-dark !font-semibold text-center">
              How We help
            </Header2>
          </motion.div>

          {/* Subtext */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Body1 className="text-brand-steel max-w-2xl mx-auto text-center">
              Doctor-prescribed treatment for hair, skin and sexual wellness,
              delivered privately with continuous support.
            </Body1>
          </motion.div>
        </div>
      </div>

      {/* Treatment Sections */}
      <div className="space-y-0">
        {/* Hair Loss Section - Image Right */}
        <AsideSection
          subtitle="Hair Care"
          heading="Hair Regrowth Care "
          body={
            <div className="space-y-4">
              <p className="font-body text-brand-steel">
                Doctor-guided hair regrowth plans
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-brand-primary mr-2">✓</span>
                  <span className="font-body text-brand-steel">
                    Personalised plans for real results
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-brand-primary mr-2">✓</span>
                  <span className="font-body text-brand-steel">
                    Ongoing care and support
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-brand-primary mr-2">✓</span>
                  <span className="font-body text-brand-steel">
                    Discreet home delivery
                  </span>
                </li>
              </ul>
            </div>
          }
          imageSrc="/images/landingPage/HairlossTreatment.webp"
          imageAlt="Hair loss treatment"
          imagePosition="right"
          ctaText="Get Started "
          ctaLink="/services/hair-care"
          backgroundColor="bg-brand-light"
          reverseOnMobile={true}
          gradientFalse={false}
        />

        {/* Skincare Section - Image Left */}
        <AsideSection
          subtitle="Skin Care"
          heading="Skincare Solutions"
          body={
            <div className="space-y-4">
              <p className="font-body text-brand-steel">
                Personalised, doctor-guided skincare to treat acne, ageing, and
                other concerns tailored to your skin type for real, lasting
                results.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-brand-primary mr-2">✓</span>
                  <span className="font-body text-brand-steel">
                    Doctor-guided skincare plans
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-brand-primary mr-2">✓</span>
                  <span className="font-body text-brand-steel">
                    Targets acne, ageing, and pigmentation
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-brand-primary mr-2">✓</span>
                  <span className="font-body text-brand-steel">
                    Simple daily routines
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-brand-primary mr-2">✓</span>
                  <span className="font-body text-brand-steel">
                    Expert support, anytime
                  </span>
                </li>
              </ul>
            </div>
          }
          imageSrc="/images/landingPage/SkincareSolutions.webp"
          imageAlt="Skincare treatment"
          imagePosition="left"
          ctaText="Book A Hero Consult"
          ctaLink="/services/skin-care"
          backgroundColor="bg-brand-neutral-light"
          reverseOnMobile={false}
        />

        {/* Sexual Health Section - Image Right */}
        <AsideSection
          subtitle="Sexual Health"
          heading="Sexual Wellness"
          body={
            <div className="space-y-4">
              <p className="font-body text-brand-steel">
                Private, doctor-guided care to boost performance and confidence
                with personalised plans delivered safely to your door.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-brand-primary mr-2">✓</span>
                  <span className="font-body text-brand-steel">
                    Doctor-guided care for lasting confidence
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-brand-primary mr-2">✓</span>
                  <span className="font-body text-brand-steel">
                    Personalised plans made for you
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-brand-primary mr-2">✓</span>
                  <span className="font-body text-brand-steel">
                    Private consultations with experts
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-brand-primary mr-2">✓</span>
                  <span className="font-body text-brand-steel">
                    Fast and secure delivery
                  </span>
                </li>
              </ul>
            </div>
          }
          imageSrc="/images/landingPage/SexualHealth&Wellness.webp"
          imageAlt="Sexual health treatment"
          imagePosition="right"
          ctaText="Talk to a Doctor"
          ctaLink="/services/sexual-health"
          backgroundColor="bg-brand-light"
          reverseOnMobile={true}
          gradientFalse={false}
        />
      </div>
    </section>
  );
}
