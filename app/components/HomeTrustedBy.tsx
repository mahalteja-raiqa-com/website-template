"use client";

import React from "react";
import { motion } from "framer-motion";
import { Header1, Body1, Body2, Body4, Header4 } from "./common/typography";
import Image from "next/image";

const companies = [
  {
    industry: "AI Health Startup",
    name: "Raiqa.health",
    image: "/images/Logos/Raiqa.svg",
    addPadding: true,
  },
  {
    industry: "Wellness",
    name: "Metis",
    image: "/images/Logos/Metis.png",
  },
  {
    industry: "Women's Health",
    name: "Cali",
    image: "/images/Logos/Cali.png",
  },
  {
    industry: "Men's Health",
    name: "Hero",
    image: "/images/Logos/Hero.png",
  },
  // {
  //   industry: "FMCG",
  //   name: "Oats Overnight",
  //   image: "/images/Logos/Oats_Over_Night.svg",
  //   addPadding: true,
  // },
  // {
  //   industry: "Fifty Foods Inc.",
  //   name: "Immi Eats",
  //   image: "/images/Logos/Immi_Eats.svg",
  //   addPadding: true,
  // },
  // {
  //   industry: "Kalyan Jewellery",
  //   name: "Candere",
  //   image: "/images/Logos/Kalyan_Jewellers.svg",
  //   addPadding: true,
  // },
  {
    industry: "Technology",
    name: "Costal Biotech Private Limited",
    image: "/images/Logos/CoastalBiotech.png",
  },
  {
    industry: "Food & Beverage",
    name: "Pick My Chef",
    image: "/images/Logos/PMC.png",
  },
  {
    industry: "SaaS",
    name: "Raiqa Connect",
    image: "/images/Logos/RaiqaConnect.png",
  },
  {
    industry: "Beauty & Spa",
    name: "Sparkle",
    image: "/images/Logos/Sparkle.png",
  },
];

export default function HomeTrustedBy() {
  // Duplicate companies for seamless infinite scroll
  const duplicatedCompanies = [...companies, ...companies,...companies];

  return (
    <section id="work" className="relative py-16 lg:py-24 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 lg:mb-16"
        >
          <Header1 className="text-gradient w-fit !font-medium text-left">
            Trusted By
          </Header1>
        </motion.div>

        <div className="relative overflow-hidden">
          <div className="flex gap-4 animate-scroll">
            {duplicatedCompanies.map((company, index) => (
              <div
                key={`${company.name}-${index}`}
                className="flex-shrink-0 w-[280px] rounded-lg border border-white/10 bg-[#050505]/80 p-6 flex flex-col gap-6 hover:border-brand-primary-dark"
                style={{
                  boxShadow: "0 0 30px rgba(118, 193, 250, 0.08)",
                  backgroundImage:
                    "radial-gradient(120% 120% at 0% 0%, rgba(118,193,250,0.2), transparent 55%)",
                }}
              >
                <div className="rounded-md border border-!white/15 h-40 w-full relative overflow-hidden">
                  <Image src={company.image} alt={company.name} fill className={`object-cover ${company.addPadding ? 'py-4 px-8' : ''}`} />
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-sm text-secondary">
                    <span className="text-gradient">
                      {company.industry}
                    </span>
                  </span>
                  <Header4 className="!font-normal">{company.name}</Header4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
