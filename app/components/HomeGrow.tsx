"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { PrimaryButtonAnimatedBorder } from "./common/buttons";
import { Header1, Header2, Header3 } from "./common/typography";

/**
 * HomeGrow Component
 * Section with gradient text heading, CTA button, and large background text
 * - Large heading with gradient text
 * - Button with radial gradient border effect
 * - Large background text "Raiqa Labs"
 */

export default function HomeGrow() {
  return (
    <section id="about" className="relative overflow-hidden py-16 lg:py-24">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 sm:w-96 h-12 bg-brand-primary-dark rounded-full blur-3xl"></div>
      {/* Text & Button Container */}
      <div className="max-w-[1280px] relative mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-4 sm:gap-6"
        >
          {/* Heading with Gradient Text */}
          <Header1
            animation={false}
            className="text-gradient text-center !font-medium px-4"
          >
            Smarter campaigns. Wider reach. <br className="hidden sm:block" />
            Optimized for real value.
          </Header1>

          {/* Button Background */}
          <PrimaryButtonAnimatedBorder className="text-sm sm:text-base !font-normal " href="/#contact">
            Grow Smarter Today
          </PrimaryButtonAnimatedBorder>
        </motion.div>
      </div>

      {/* Large Background Text */}
      <div className="absolute inset-0 -pointer-events-none z-0 flex items-center justify-center py-24 sm:py-32 lg:py-48">
        <p
          className="text-center whitespace-nowrap select-none font-medium !text-[8rem] sm:!text-[10rem] lg:!text-[16rem] hidden md:block blur-sm overflow-hidden"
          style={{
            fontFamily: "var(--font-heading)",
            letterSpacing: "-4px",
            lineHeight: 1,
          }}
        >
          <span
            className="text-transparent bg-clip-text"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(112, 190, 250,0.2) 0%,rgba(112, 190, 250,0.1) 70%,rgb(112,190,250,0.02) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Raiqa Labs
          </span>
        </p>
      </div>
    </section>
  );
}
