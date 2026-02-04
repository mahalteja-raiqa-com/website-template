"use client";

import React from "react";
import { motion } from "framer-motion";
import { Header1, Body1 } from "./common/typography";
import { Check, X } from "lucide-react";

const stats = [
  {
    label: "Speed",
    value: "<24h",
    description:
      "Get campaigns, content, and creative assets ready to launch in under 24 hours — without sacrificing quality.",
  },
  {
    label: "Growth",
    value: "₹50L+",
    description:
      "On average, clients cut $65K+ in yearly marketing costs while unlocking new growth.",
  },
  {
    label: "Impact",
    value: "≈100%",
    description:
      "Every campaign is built to land with impact, delivering 100% client satisfaction.",
  },
  {
    label: "Human + AI",
    value: ">150%",
    description:
      "Hybrid intelligence boosts efficiency by 150%, with 50+ successful projects delivered.",
  },
];



export default function HomeWhyUs() {
  return (
    <section className="relative py-16 lg:py-24 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 lg:mb-16"
        >
          <Header1 className="text-gradient w-fit !font-medium text-left">
            Why us?
          </Header1>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-md border border-brand-neutral bg-surface-card  p-6 flex flex-col gap-4"
              style={{ boxShadow: "0 0 30px rgba(112, 190, 250, 0.05)", background: "var(--gradient-radial-right-background)" }}
            >
              <div>
                <p className="text-white text-2xl font-medium">{stat.label}</p>
                {stat.value && (
                  <Header1 className="text-gradient !font-normal mt-2">
                    {stat.value}
                  </Header1>
                )}
              </div>
              <div className="h-px bg-white/10" />
              <p className="text-secondary text-sm leading-relaxed">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
