"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, ArrowUp, Plus } from "lucide-react";
import { Header2, Header4, Body3, Header1, Body1 } from "./common/typography";
import { motion } from "framer-motion";
import { PrimaryButtonWithShadow } from "./common/buttons";

/**
 * What We Do Section
 * Shows two feature cards with interactive UI previews
 * - Standard 32px (px-8) horizontal padding
 * - Max-width: 1280px
 * - Brand colors from design system
 */

export default function HomeWhatWeDo() {
  return (
    <section id="services" className="relative py-16 lg:py-24 overflow-hidden">
      {/* Container with standard 32px padding */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 lg:mb-16"
        >
          <Header1 className="text-gradient !font-medium  text-left w-fit">
            What we do
          </Header1>
        </motion.div>

        {/* Two Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Left Card - Content Ideation & Production */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className=" relative rounded-md overflow-hidden border border-brand-neutral bg-surface-card bg-radial-accent p-6 flex flex-col gap-4 justify-between"
            style={{
              boxShadow: "0 0 20px rgba(112, 190, 250, 0.1)",
            }}
          >
            {/* Chat Interface */}
            <div className="group">
              <div className="space-y-4 h-32 sm:h-36 border border-neutral px-2 sm:px-3 py-2 rounded-md overflow-hidden transition-all duration-3500 ease-linear">
                <div className="group-hover:-translate-y-16 transition-all duration-500 ease-linear flex flex-col justify-start gap-2 sm:gap-3">
                  {/* User Message */}
                  <div className="flex items-start gap-2 sm:gap-3">
                    <div className="w-8 h-8 sm:w-12 sm:h-12 border border-brand-neutral rounded-md flex-shrink-0 overflow-hidden">
                      <Image
                        src="/images/Emoji.png"
                        alt="User"
                        width={48}
                        height={48}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-gradient w-fit mb-1">
                        You 8:15 AM
                      </div>
                      <div className="text-xs sm:!text-sm text-secondary rounded-md break-words">
                        Create 3 Instagram posts, 1 LinkedIn article, and a
                        video script for my product launch.
                      </div>
                    </div>
                  </div>

                  {/* AI Assistant Message */}
                  <div className="flex items-start gap-2 sm:gap-3">
                    <div className="w-8 h-8 sm:w-12 sm:h-12 border border-brand-neutral rounded-md flex items-center justify-center flex-shrink-0 overflow-hidden">
                      <span className="text-white text-xs sm:text-base font-medium">
                        AI
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-gradient w-fit mb-1">
                        AI Assistant 8:15 AM
                      </div>
                      <div className="text-xs sm:!text-sm text-secondary rounded-md break-words">
                        Done. Would you like matching visuals and ad copies too?
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 w-full px-2 sm:px-3 py-2 border border-brand-neutral rounded-md">
                    <span className="text-xs sm:text-sm text-gradient">R</span>
                    <span className="text-xs sm:text-sm text-secondary truncate">
                      Prepping your launch kit…{" "}
                    </span>
                  </div>
                </div>
                {/* Input Field */}
              </div>
              <div className="flex items-center border border-brand-netral px-2 sm:px-4 py-2 rounded-md gap-2 mt-4">
                <button className="w-8 h-8 sm:w-10 sm:h-8 rounded border border-brand-neutral flex items-center justify-center transition-all duration-700 ease-in-out flex-shrink-0">
                  <Plus className="w-3 h-3 sm:w-4 sm:h-4 text-secondary" />
                </button>
                <span className="text-secondary w-full !text-left !text-xs sm:!text-sm truncate">
                  Message AI Assistant...
                </span>
                <PrimaryButtonWithShadow
                  size="small"
                  className="!px-2 !rounded-sm flex-shrink-0"
                >
                  <ArrowUp className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                </PrimaryButtonWithShadow>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Header4 className="text-white !font-medium ">
                Content Ideation & Production
              </Header4>
              {/* Description */}
              <Body1 className="text-secondary !text-xs sm:!text-sm leading-relaxed">
                Transform your ideas into powerful marketing assets posts,
                reels, blogs, carousels, newsletters, landing pages, and full
                campaign designs. All tailored for your brand, delivered in
                minutes.
              </Body1>
            </div>
          </motion.div>

          {/* Right Card - Content Optimization & Scheduling */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className=" relative rounded-md overflow-hidden border border-brand-neutral bg-surface-card bg-radial-accent p-6 flex flex-col justify-between"
            style={{
              boxShadow: "0 0 20px rgba(112, 190, 250, 0.1)",
            }}
          >
            {/* Scheduled Items Interface */}
            <div className="group">
              <div className=" space-y-4  h-36 border border-neutral px-2 py-2 rounded-md overflow-hidden transition-all duration-3500 ease-linear ">
                <div className="group-hover:-translate-y-12 transition-all duration-500 ease-linear flex flex-col justify-start gap-3">
                  {/* Top Scheduled Item */}
                  <div className=" rounded-lg p-4 border border-brand-neutral">
                    <div className="flex items-start gap-3">
                      <Sparkles className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <div className="text-sm text-white">
                          All posts are scheduled. Would you like weekly reports
                          included?
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Additional Scheduled Items (stacked) */}
                  <div className="bg-brand-neutral-light rounded-lg p-4 border border-brand-neutral opacity-60">
                    <div className="h-4 bg-brand-neutral rounded w-3/4"></div>
                  </div>
                  <div className=" rounded-lg p-4 border border-brand-neutral">
                    <div className="flex items-start gap-3">
                      <Sparkles className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <div className="text-sm text-white">
                          All posts are scheduled. Would you like weekly reports
                          included?
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Input Field */}
              </div>
              <div className="flex items-center border border-brand-netral px-4 py-2 rounded-md gap-2 mt-4">
                <button className="w-10 h-8 rounded border border-brand-neutral flex items-center justify-center  transition-all duration-700 ease-in-out">
                  <Plus className="w-4 h-4 text-secondary" />
                </button>
                <span className="text-secondary w-full !text-left !text-sm">
                  Schedule 20 patient-education posts for next month.
                </span>
                <PrimaryButtonWithShadow
                  size="small"
                  className="!px-2 !rounded-sm"
                >
                  <ArrowUp className="w-4 h-4 text-white" />
                </PrimaryButtonWithShadow>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Header4 className="text-white !font-medium ">
                Content Optimization & Scheduling
              </Header4>
              {/* Description */}
              <Body1 className="text-secondary !text-xs sm:!text-sm leading-relaxed">
                Seamless publishing, smarter engagement, and clear analytics
                your campaigns run across Instagram, LinkedIn, TikTok, and more.
                Stay consistent, visible, and impactful with minimal effort.
              </Body1>
            </div>
          </motion.div>
        </div>

        {/* Third Card - Performance Marketing & Paid Campaigns */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 lg:mt-8 relative rounded-md overflow-hidden border border-brand-neutral bg-surface-card bg-radial-accent p-6 flex flex-col gap-4 justify-between"
          style={{
            boxShadow: "0 0 20px rgba(112, 190, 250, 0.1)",
          }}
        >
          {/* Chat Interface */}
          <div className="group">
            <div className="space-y-4 border border-neutral px-2 sm:px-3 py-3 sm:py-4 rounded-md overflow-hidden transition-all duration-3500 ease-linear">
              <div className="flex flex-col justify-center items-center gap-3">
                {/* User Message - Right aligned */}
                <div className="flex items-start gap-2 sm:gap-3 py-3 sm:py-4 w-full">
                  <div className="border border-brand-neutral rounded-lg px-2 sm:px-3 py-3 sm:py-4 w-full">
                    <div className="text-xs sm:text-sm text-secondary text-center break-words">
                      Run a campaign promoting
                      <br className="hidden sm:block" />
                      women’s health check-ups in Sydney with a $1000 budget.
                    </div>
                  </div>
                </div>

                {/* AI Assistant Message - Left aligned */}
                <PrimaryButtonWithShadow className="w-full sm:w-fit text-xs sm:text-sm">
                  Campaign ready. Want me to create A/B test variations too?
                </PrimaryButtonWithShadow>
              </div>
            </div>
            {/* Input Field */}
            <div className="flex items-center border border-brand-netral px-2 sm:px-4 py-2 rounded-md gap-2 mt-4">
              <button className="w-8 h-8 sm:w-10 sm:h-8 rounded border border-brand-neutral flex items-center justify-center transition-all duration-700 ease-in-out flex-shrink-0">
                <Plus className="w-3 h-3 sm:w-4 sm:h-4 text-secondary" />
              </button>
              <span className="text-secondary w-full !text-left !text-xs sm:!text-sm truncate">
                Message AI Assistant...
              </span>
              <PrimaryButtonWithShadow
                size="small"
                className="!px-2 !rounded-sm flex-shrink-0"
              >
                <ArrowUp className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
              </PrimaryButtonWithShadow>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Header4 className="text-white !font-medium ">
              Performance Marketing & Paid Campaigns
            </Header4>
            {/* Description */}
            <Body1 className="text-secondary !text-xs sm:!text-sm leading-relaxed">
              Launch precise, cost-efficient campaigns that convert. Quick
              execution meets strategic targeting, giving you stronger ROI at
              lower spend.
            </Body1>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
