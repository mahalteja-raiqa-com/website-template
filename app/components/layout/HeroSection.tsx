"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { motion, useSpring, useMotionValue } from "framer-motion";
import {
  PrimaryButton,
  PrimaryButtonWithShadow,
  SecondaryButton,
} from "../common/buttons";
import { Header1, Header2, Body1 } from "../common/typography";
import { CheckCircle, ArrowRight, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

/**
 * Reusable Hero Section Component
 * Professional hero section with two-column layout:
 * - Left: Content (heading, description, CTAs)
 * - Right: Image with optional overlay content
 * - Fully responsive design
 * - Design system colors
 * - Standard 32px (px-8) horizontal padding
 *
 * @example
 * // Simple hero without overlay
 * <HeroSection
 *   title={<Header1>Better healthcare,<br />for the boys</Header1>}
 *   description="A secure, high-quality video platform built for modern healthcare."
 *   primaryButtonText="Get Started"
 *   primaryButtonHref="/get-started"
 *   imageSrc="/images/Hero_Image.jpg"
 * />
 *
 * @example
 * // Hero with custom overlay content
 * <HeroSection
 *   title={<Header1>Effective<br />hair loss treatment.</Header1>}
 *   description="The most effective solutions to keep and regrow hair..."
 *   primaryButtonText="Take the Quiz"
 *   primaryButtonHref="/get-started?treatment=hair-loss"
 *   secondaryButtonText="View Plans"
 *   imageSrc="/images/Skin_Care.jpg"
 *   overlayContent={
 *     <div className="space-y-2">
 *       <Header5 className="text-brand-dark">Start Your Journey</Header5>
 *       <div className="grid grid-cols-2 gap-4 pt-4">
 *         <div className="flex items-start gap-3">
 *           <CheckCircle className="w-5 h-5 text-brand-primary" />
 *           <Body3>Clinically Proven</Body3>
 *         </div>
 *       </div>
 *     </div>
 *   }
 * />
 *
 * @note All section components should use px-8 (32px) for consistent horizontal padding
 */

interface HeroSectionProps {
  // Content
  title: string | React.ReactNode;
  subtitle?: string;
  description: string;

  // CTAs
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
  showSecondaryButton?: boolean;

  // Image
  imageSrc?: string;
  imageAlt?: string;

  // Optional overlay content on image (pass complete JSX)
  overlayContent?: React.ReactNode;

  // Styling options
  titleClassName?: string;
  descriptionClassName?: string;
}

export default function HeroSection({
  title,
  subtitle,
  description,
  primaryButtonText = "Get Started",
  primaryButtonHref = "/get-started",
  secondaryButtonText = "Learn More",
  secondaryButtonHref = "#",
  showSecondaryButton = true,
  imageSrc = "/images/dashboard.webp",
  imageAlt = "Healthcare Dashboard",
  overlayContent,
  titleClassName = "!text-primary !font-medium",
  descriptionClassName = "text-secondary !font-normal max-w-3xl",
}: HeroSectionProps) {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);

  const imageScaleValue = useMotionValue(0.75);
  const imageTranslateValue = useMotionValue(40);

  const imageScale = useSpring(imageScaleValue, {
    stiffness: 140,
    damping: 24,
  });
  const imageTranslateY = useSpring(imageTranslateValue, {
    stiffness: 140,
    damping: 24,
  });

  useEffect(() => {
    const handleScroll = () => {
      if (!imageWrapperRef.current) return;

      const rect = imageWrapperRef.current.getBoundingClientRect();
      const targetOffset = 24 * 16; // 24rem -> 384px
      const startOffset = targetOffset + 320; // buffer before scaling begins

      const top = rect.top;

      let progress = (startOffset - top) / (startOffset - targetOffset);
      progress = Math.min(Math.max(progress, 0), 1);

      const scaleValue = 0.75 + progress * 0.25;
      const translateValue = 40 - progress * 40;

      imageScaleValue.set(scaleValue);
      imageTranslateValue.set(translateValue);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [imageScaleValue, imageTranslateValue]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-black"
    >
      {/* Animated Gradient Blobs Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Blob 1 - Center/Left - Large */}
        <motion.div
          className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-brand-primary-dark rounded-full blur-[100px] opacity-35"
          animate={{
            scale: [1, 1.3, 0.85, 1.15, 1],
            x: ["-50%", "-30%", "-70%", "-40%", "-50%"],
            y: ["-50%", "-40%", "-60%", "-45%", "-50%"],
            borderRadius: [
              "50% 50% 50% 50%",
              "65% 35% 65% 35%",
              "35% 65% 35% 65%",
              "60% 40% 60% 40%",
              "50% 50% 50% 50%",
            ],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Blob 2 - Center/Right - Medium */}
        <motion.div
          className="absolute top-1/2 right-1/3 translate-x-1/2 -translate-y-1/2 w-[550px] h-[450px] bg-brand-primary-dark rounded-full blur-[90px] opacity-30"
          animate={{
            scale: [1, 0.9, 1.2, 0.95, 1],
            x: ["50%", "70%", "30%", "60%", "50%"],
            y: ["-50%", "-45%", "-55%", "-48%", "-50%"],
            borderRadius: [
              "50% 50% 50% 50%",
              "40% 60% 40% 60%",
              "70% 30% 70% 30%",
              "55% 45% 55% 45%",
              "50% 50% 50% 50%",
            ],
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
        />
        
        {/* Blob 3 - Center/Top - Medium */}
        <motion.div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] bg-brand-primary-dark rounded-full blur-[85px] opacity-25"
          animate={{
            scale: [1, 1.1, 0.8, 1.05, 1],
            x: ["-50%", "-45%", "-55%", "-48%", "-50%"],
            y: ["-50%", "-30%", "-70%", "-40%", "-50%"],
            borderRadius: [
              "50% 50% 50% 50%",
              "55% 45% 55% 45%",
              "45% 55% 45% 55%",
              "60% 40% 60% 40%",
              "50% 50% 50% 50%",
            ],
          }}
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 6,
          }}
        />
      </div>
     
      {/* Floating Labels with Arrows */}
      {/* Dr. John Doe - Left side */}
      {/* <motion.div
        initial={{ opacity: 0, x: -100, y: -200 }}
        animate={{
          opacity: 1,
          x: 0,
          y: [0, -10, 0],
        }}
        transition={{
          opacity: { duration: 0.8, delay: 0.6 },
          x: { duration: 2, delay: 0.6 },
          y: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          },
        }}
        className="hidden lg:flex absolute left-32 top-64 -translate-y-1/2 items-center gap-3 z-20 pointer-events-none"
      >
        <div className="flex flex-col items-end gap-3">
          <Image
            src="/images/Arrow Icon.svg"
            alt="Arrow Icon   "
            width={64}
            height={64}
            className="w-12 h-12 text-primary"
          />
          <div className="px-3 py-1.5 rounded-md border border-brand-neutral bg-surface-card">
            <span className="text-primary text-sm font-medium">
              Dr. John Doe
            </span>
          </div>
        </div>
      </motion.div> */}

      {/* Marketing Manager - Right side */}
      {/* <motion.div
        initial={{ opacity: 0, x: 200, y: -200 }}
        animate={{
          opacity: 1,
          x: 0,
          y: [0, 10, 0],
        }}
        transition={{
          opacity: { duration: 0.8, delay: 0.7 },
          x: { duration: 2, delay: 0.7 },
          y: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
          },
        }}
        className="hidden lg:flex absolute right-24 top-24 -translate-y-1/2 items-center gap-3 z-20 pointer-events-none"
      >
        <div className="flex flex-col items-start gap-3">
          <Image
            src="/images/Arrow Icon.svg"
            alt="Arrow Icon   "
            width={64}
            height={64}
            className="w-12 h-12 text-primary scale-x-[-1]"
          />
          <div className="px-3 py-1.5 rounded-md border border-brand-neutral bg-surface-card">
            <span className="text-primary text-sm font-medium">
              Marketing Manager
            </span>
          </div>
        </div>
      </motion.div> */}

      {/* Container with responsive horizontal padding as design system standard */}
      <div className="max-w-[1280px]  mx-auto px-4 sm:px-6 lg:px-8 w-full relative">
        <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="flex flex-col gap-2 sm:gap-4 items-center relative z-10">
            {/* Badge/Tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-surface-card border border-brand-neutral"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-primary flex-shrink-0 hidden sm:block"></span>
              <span className="text-secondary text-xs sm:text-sm font-medium text-center">
                Elevating brands through the power of human + AI.
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Header1
                className={`${titleClassName}  text-gradient text-center mx-auto`}
                animation={false}
              >
                {title || "Raiqa Labs H+ | The Growth Engine for Healthcare"}
              </Header1>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8 w-full sm:w-auto bg-surface-overlay p-1 rounded-md"
            >
              {showSecondaryButton && (
                <SecondaryButton
                  href={secondaryButtonHref}
                  size="large"
                  className="w-full sm:w-auto justify-center text-sm sm:text-base"
                >
                  {secondaryButtonText || "See How It Works"}
                </SecondaryButton>
              )}
              <PrimaryButtonWithShadow
                href={primaryButtonHref}
                size="large"
                className="group w-full sm:w-auto justify-center"
              >
                <span className="text-sm sm:text-base">
                  {primaryButtonText || "Get a Free Practice Audit"}
                </span>
                <ArrowRight className="ml-2 w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </PrimaryButtonWithShadow>
            </motion.div>

            {/* Feature List */}
            {/* <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap justify-center gap-4 sm:gap-6 px-4"
            >
              {[
                { text: "No contracts" },
                { text: "AHPRA compliant" },
                { text: "Real ROI" },
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-brand-primary flex-shrink-0" />
                  <span className="text-secondary text-xs sm:text-sm font-medium">
                    {feature.text}
                  </span>
                </div>
              ))}
            </motion.div> */}
          </div>

          {/* Right Column - Image */}

          {/* Background Decoration */}
        </div>
        
      </div>
    </section>
  );
}
