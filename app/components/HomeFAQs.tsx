'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header1, Body1 } from './common/typography';
import { Plus, Minus } from 'lucide-react';

interface FAQItem {
    id: number;
    question: string;
    answer: string;
}

const faqs: FAQItem[] = [
    {
        id: 1,
        question: "What is Raiqa Labs and how does it work?",
        answer: "Raiqa Labs is an AI-powered marketing platform that blends human creativity with machine intelligence. It helps businesses design, launch, and manage campaigns faster and smarter. By analyzing data, generating content, and optimizing campaigns with AI—while keeping human insight in the loop—it ensures a balance between automation, creativity, and brand consistency."
    },
    {
        id: 2,
        question: "Can Raiqa Labs replace a marketing team?",
        answer: "No, Raiqa Labs doesn't replace humans—it empowers them. The platform automates repetitive, data-heavy tasks while allowing humans to focus on strategy, creativity, and decision-making. This creates a powerful synergy that boosts efficiency without removing the human touch."
    },
    {
        id: 3,
        question: "Why choose Raiqa Labs over other AI tools like ChatGPT or Canva?",
        answer: "Unlike single-purpose tools, Raiqa Labs offers Hybrid Intelligence—the speed of AI plus human validation. While ChatGPT focuses on text and Canva on design, Raiqa Labs is an all-in-one platform for content creation, campaign management, analytics, and collaboration. This makes it more reliable, accurate, and brand-friendly than using multiple tools separately."
    },
    {
        id: 4,
        question: "Can Raiqa Labs manage social media and SEO?",
        answer: "Yes. Raiqa Labs helps create, schedule, and optimize posts across Instagram, LinkedIn, Facebook, TikTok, and more—all from a single prompt. It also generates SEO-friendly content and provides keyword suggestions to help brands rank better on Google and improve organic reach."
    },
    {
        id: 5,
        question: "What industries and businesses can benefit from Raiqa Labs?",
        answer: "Raiqa Labs adapts to startups, D2C brands, enterprises, and agencies alike. Startups can launch campaigns quickly and cut costs, while agencies can scale faster and handle more clients. From small businesses to large organizations, Raiqa Labs provides scalable, cost-effective marketing solutions."
    },
    {
        id: 6,
        question: "What types of content can Raiqa Labs create?",
        answer: "Raiqa Labs produces a wide range of marketing assets, including ad creatives, social media posts, blogs, newsletters, carousels, short-form videos, landing pages, email campaigns, and design assets—all tailored to match your brand voice and goals."
    }
];

export default function HomeFAQs() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="relative py-16 lg:py-24 overflow-hidden">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-10 lg:mb-14 text-center"
                >
                    <Header1 className="w-fit mx-auto !text-gradient !font-medium">
                        FAQs
                    </Header1>
                    <Body1 className="text-secondary mt-4 max-w-2xl mx-auto">
                        Have Questions? We&apos;ve Got You Covered.
                    </Body1>
                </motion.div>

                    <div className=" grid grid-cols-1 sm:grid-cols-2  gap-4">
                        {faqs.map((faq, index) => {
                            const isOpen = openIndex === index;
                            return (
                                <motion.div
                                    key={faq.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="relative rounded-md border border-white/10 bg-[#050505]/90 overflow-hidden hover:border-[#76C1FA]/30 transition-all duration-300"
                                    style={{
                                        boxShadow:
                                            "0 0 1px rgba(118, 193, 250, 0.1), inset 0 1px 0 rgba(118, 193, 250, 0.05)",
                                    }}
                                >
                                    <button
                                        onClick={() => toggleFAQ(index)}
                                        className="w-full flex items-center justify-between p-6 text-left focus:outline-none group"
                                        aria-expanded={isOpen}
                                    >
                                        <Body1 className="text-white text-sm font-medium pr-4 group-hover:text-[#76C1FA] transition-colors">
                                            {faq.question}
                                        </Body1>
                                        <div className="flex-shrink-0 px-2 py-1 rounded-sm bg-surface-card border border-brand-neutral flex items-center justify-center shadow-brand-outline">
                                            {isOpen ? (
                                                <Minus className="w-5 h-5 text-[#76C1FA]" />
                                            ) : (
                                                <Plus className="w-5 h-5 text-secondary group-hover:text-[#76C1FA] transition-colors" />
                                            )}
                                        </div>
                                    </button>

                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3, ease: [0.42, 0, 0.58, 1] }}
                                                className="overflow-hidden"
                                            >
                                                <div className="px-6 pb-6 pt-0">
                                                    <Body1 className="text-secondary text-sm leading-relaxed" addAnimation={false}>
                                                        {faq.answer}
                                                    </Body1>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </div>
         
            </div>
        </section>
    );
}

