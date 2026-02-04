"use client";

import React from "react";
import { motion } from "framer-motion";
import { Header1, Body1 } from "./common/typography";

const addOns = [
  "Emails",
  "eBooks & guides",
  "Lead Generation forms",
  "Whitepapers",
  "Brochures",
  "SEO and Keyword Research",
  "Case studies",
  "Infographics",
  "Ad Campaign Strategy",
  "Landing Pages",
  "Media kits",
  "AI Buddy",
];

export default function HomeAdddOn() {
  return (
    <section id="add-ons" className="relative py-16 lg:py-24 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 lg:mb-14 text-center"
        >
          <Header1 className="w-fit mx-auto !text-gradient !font-medium">
            Add Ons
          </Header1>
          <Body1 className="text-secondary mt-4  mx-auto">
            Enhance your marketing power with these optional add-ons customize
            your plan exactly how you want it.
          </Body1>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {addOns.map((addOn, index) => (
            <motion.div
              key={addOn}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="relative rounded-lg border border-white/10 p-6 bg-[#050505]/90 overflow-hidden hover:border-[#76C1FA]/30 transition-all duration-300"
              style={{
                boxShadow:
                  "0 0 1px rgba(118, 193, 250, 0.1), inset 0 1px 0 rgba(118, 193, 250, 0.05)",
              }}
            >
              <p className="text-white text-sm font-normal">{addOn}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
