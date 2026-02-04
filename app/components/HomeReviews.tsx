"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Header1, Body1 } from "./common/typography";

interface Review {
  id: number;
  firstName: string;
  lastName: string;
  location: string;
  text: string;
  title?: string;
  avatar?: string;
}

const reviews: Review[] = [
  {
    id: 1,
    firstName: "Sophie",
    lastName: "Turner",
    location: "Melbourne",
    title: "Skin & Women's Health",
    text: "Raiqa Labs helped our Melbourne startup launch campaigns in days, not weeks.",
    avatar: "/images/avatar-2.jpg",
  },
  {
    id: 2,
    firstName: "Liam",
    lastName: "Harris",
    location: "Sydney",
    title: "Cosmetic Physician",
    text: "Finally, AI with a human touch—our Sydney campaigns feel polished and on-brand.",
    avatar: "/images/avatar-1.png",
  },
  {
    id: 3,
    firstName: "Amelia",
    lastName: "Wright",
    location: "Brisbane",
    title: "Family Medicine",
    text: "As a Brisbane agency, Raiqa Labs let us scale without burning out our team.",
    avatar: "/images/avatar-3.jpg",
  },
  {
    id: 4,
    firstName: "Oliver",
    lastName: "Bennett",
    location: "Perth",
    title: "General Practitioner",
    text: "Our Perth brand saw 40% higher engagement thanks to faster, smarter campaigns.",
    avatar: "/images/avatar-1.png",
  },
];

export default function HomeReviews() {
  // Duplicate reviews array for seamless infinite scroll
  const duplicatedReviews = [...reviews, ...reviews, ...reviews];

  return (
    <section id="reviews" className="relative py-16 lg:py-24 overflow-hidden">
      <div className="max-w-[1280px] flex flex-col items-start mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4 lg:mb-8 text-left flex items-start justify-start w-full"
        >
          <Header1 className="w-fit !text-gradient !font-medium">
            Reviews
          </Header1>
        </motion.div>

        {/* Infinite Scrolling Container */}
        <div className="w-full overflow-hidden relative group">
          {/* Left Gradient Overlay */}
          <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 lg:w-40 bg-gradient-to-r from-[var(--color-base-light)] to-transparent z-10 pointer-events-none" />
          
          {/* Right Gradient Overlay */}
          <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 lg:w-40 bg-gradient-to-l from-[var(--color-base-light)] to-transparent z-10 pointer-events-none" />
          
          <div className="flex gap-4 lg:gap-6 animate-infinite-scroll">
            {duplicatedReviews.map((review, index) => (
              <motion.div
                key={`${review.id}-${index}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex-shrink-0 w-[320px] sm:w-[380px] lg:w-[400px] flex flex-col gap-3 sm:gap-4 border border-brand-neutral rounded-lg p-4 sm:p-6 lg:p-8 hover:border-brand-primary-dark transition-all duration-700 justify-between"
              >
                {/* Quote Card */}
                <div className="relative rounded-lg border border-white/10 p-4 sm:p-6 bg-[#050505]/90 overflow-hidden">
                  <Body1 className="text-secondary text-xs sm:text-sm leading-relaxed text-left">
                    &ldquo;{review.text}&rdquo;
                  </Body1>
                </div>

                {/* Author Card */}
                <div className="relative rounded-lg border border-white/10 p-4 sm:p-6 bg-[#050505]/90 overflow-hidden">
                  <div className="flex items-center justify-between gap-3 sm:gap-4">
                    {/* Name, Title and Location */}
                    <div className="flex flex-col min-w-0">
                      <p className="text-gradient text-xs sm:text-sm font-medium">
                        Dr. {review.firstName}{" "}
                        <span className="text-[#76C1FA]">
                          {review.lastName}
                        </span>
                      </p>
                      {review.title && (
                        <p className="text-secondary text-xs mt-0.5">
                          {review.title}
                        </p>
                      )}
                    </div>
                    <p className="text-gradient text-base mt-1">
                      {review.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
