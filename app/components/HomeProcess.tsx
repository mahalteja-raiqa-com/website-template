"use client";

import React from "react";
import { motion } from "framer-motion";
import { Header1, Header4, Body1, Body3 } from "./common/typography";
import { PrimaryButtonAnimatedBorder } from "./common/buttons";

/**
 * Work Section Component
 * The process section with two interactive cards
 */

export default function HomeProcess() {
  const cards = [
    {
      number: "01",
      title: "Choose a Plan",
      description:
        "Select the package that best fits your goals and growth stage. ",
      steps: [
        {
          name: "Neo",
          description: "KickStart with AI + human support",
        },
        {
          name: "ProNeo",
          description: "Scalable solutions for large teams & industries",
        },
        {
          name: "Enterprise AI",
          description: "Lead with full AI automation",
        },
        {
          name: "SupraNeo",
          description: "Expand with multi-channel campaigns",
        },
      ],
      highlight: {
        name: "Custom Growth",
        description: "Flexible campaigns tailored to your clinic needs",
      },
    },
    {
      number: "02",
      title: "Tailored Roadmap",
      description:
        "Receive a customized strategy and campaign roadmap designed around your brand.",
      steps: [
        { name: "Input", description: "Share your vision and goals" },
        { name: "AI Draft", description: "Get instant smart outputs" },
        { name: "Review", description: "Assess and refine direction" },
        { name: "Human Touch", description: "Experts polish for quality" },
      ],
      highlight: {
        name: "Delivery",
        description: "Launch campaigns that convert",
      },
    },
    {
      number: "03",
      title: "QC & Approvals",
      description:
        "Every asset is reviewed & fine-tuned ensuring quality, accuracy,and brand alignment.",
      steps: [
        { name: "Posters", description: "Approved" },
        { name: "Workflow efficiency", description: "Approved" },
        { name: "Pitch Decks", description: "Approved" },
        { name: "Landing Page", description: "Pending" },
      ],
      highlight: {
        name: "Braning Collaterals",
        description: " In review",
      },
    },
    {
      number: "04",
      title: "Launch with Impact",
      description:
        "Go live with confidence. Faster, smarter campaigns that deliver results from day one.",
      steps: [
        { name: "Campaign reach", description: "+250% Audience growth" },
        { name: "Workflow efficiency", description: "+95% Automation" },
        { name: "–90% Cost reduction", description: "+68% ROI boost" },
        { name: "Operational cost", description: "–90% Cost reduction" },
      ],
      highlight: {
        name: "Update available",
        description: "New AI tools ready",
      },
    },
  ];

  const renderCard = (card: (typeof cards)[number], delay: number) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="relative rounded-md border group border-brand-neutral bg-surface-card bg-radial-accent p-6 flex flex-col gap-6"
      style={{ boxShadow: "0 0 30px rgba(112, 190, 250, 0.08)" }}
    >
      <div className="space-y-2 sm:space-y-3">
        <div className="flex flex-col overflow-hidden h-32 sm:h-40">
          <div className="flex flex-col gap-2 group-hover:-translate-y-12 transition-all duration-500 ease-linear">
            {card.steps.map((step, index) => {
              const opacityLevels = [
                "opacity-30",
                "opacity-60",
                "opacity-80",
                "opacity-100",
              ];
              const opacityClass = opacityLevels[index] ?? "opacity-100";
              return (
                <div
                  key={step.name}
                  className={`flex items-center justify-between gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 rounded-md border border-brand-neutral bg-[#050505]/60 hover:bg-[#0b0b0b] transition-all duration-700 ease-in-out ${opacityClass}`}
                >
                  <span className="text-xs sm:text-sm text-secondary w-fit whitespace-nowrap flex-shrink-0">
                    {step.name}
                  </span>
                  <span className="text-xs sm:text-sm text-gradient line-clamp-2">
                    {step.description}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex items-center justify-between px-3 sm:px-4 py-1 rounded-md border border-brand-neutral bg-[#050505]/90 gap-2">
          <span className="text-xs sm:text-sm text-white truncate">
            {card.highlight.name}
          </span>
          <PrimaryButtonAnimatedBorder className="flex-shrink-0" href="/#pricing">
            <span className="text-xs sm:text-sm text-gradient">
              {card.highlight.description}
            </span>
          </PrimaryButtonAnimatedBorder>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <Header4 className="text-white !font-medium ">
            <span className="text-gradient mr-1 font-semibold">
              {card.number}
            </span>
            {card.title}
          </Header4>
        </div>
        <Body1 className="text-secondary leading-relaxed">
          {card.description}
        </Body1>
      </div>
    </motion.div>
  );

  return (
    <section id="process" className="relative py-16 lg:py-24 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 lg:mb-16"
        >
          <Header1 className="text-gradient w-fit !font-medium text-left">
            The process
          </Header1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {cards.map((card, index) => (
            <React.Fragment key={card.number}>
              {renderCard(card, 0.1 * (index + 1))}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
