'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FileText, CreditCard, MessageSquare, Package } from 'lucide-react';
import { Header2, Body1, Header3, Body2, Header4, Body3, Header5 } from './common/typography';

/**
 * How It Works Section
 * Shows the 4-step process with circular flow
 * - Standard 32px (px-8) horizontal padding
 * - Max-width: 1280px
 * - Brand colors from design system
 */

interface Step {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const steps: Step[] = [
  {
    id: 1,
    title: 'Take Quiz',
    description: 'Answer a few quick questions to help our doctors understand your needs. ',
    icon: <FileText className="w-8 h-8" />
  },
  {
    id: 2,
    title: 'Consult Doctor',
    description: 'Connect with licensed doctors for a personalised treatment plan. ',
    icon: <CreditCard className="w-8 h-8" />
  },
  {
    id: 3,
    title: 'Get Delivery',
    description: 'Your doctor-prescribed care is delivered discreetly to your door',
    icon: <MessageSquare className="w-8 h-8" />
  },
  {
    id: 4,
    title: 'Easy Refill',
    description: 'Get easy refills, follow-ups, and continuous support. ',
    icon: <Package className="w-8 h-8" />
  }
];

export default function HomeHowItWorks() {
  return (
    <section className="relative bg-brand-light py-16 lg:py-24 overflow-hidden" id="how-it-works">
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
            Simple & Effective
          </motion.p>

          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Header2 className="text-brand-dark">
              How It Works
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
            Get started with simple, doctor-guided care that’s private and fully online. 
            </Body1>
          </motion.div>
        </div>

        {/* Steps - Horizontal Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 1.5 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Background Number */}
              <div className="absolute top-4 -right-4 text-[120px] font-bold text-brand-steel opacity-10 leading-none pointer-events-none z-0">
                {step.id}
              </div>

              {/* Card Content */}
              <div className="relative z-10 pt-6">
                {/* Icon */}
                <div className="w-14 h-14 rounded-md bg-brand-primary flex items-center justify-center text-brand-light mb-6">
                  {step.icon}
                </div>

                {/* Title */}
                <Header5 className="font-medium">
                  {step.title}
                </Header5>

                {/* Description */}
                <Body3 className="font-body w-[70%] sm:w-full text-sm text-brand-steel leading-relaxed">
                  {step.description}
                </Body3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

