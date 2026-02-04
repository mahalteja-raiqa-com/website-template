'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Header1, Body1, Header6, Caption } from './common/typography';
import PrimaryButton from './common/buttons/PrimaryButton';
import SecondaryButton from './common/buttons/SecondaryButton';
import Link from 'next/link';
import Header from './layout/Header';

/**
 * Home Hero Section 2 Component
 * Modern hero section with treatment cards
 * - Large heading with gradient background
 * - Treatment cards grid
 * - Fully responsive design
 * - Standard 32px (px-8) horizontal padding
 * 
 * @note All section components should use px-8 (32px) for consistent horizontal padding
 */

// Animated FileText Icon
const AnimatedFileIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Main outline - draws first */}
        <motion.path
            d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
                pathLength: { duration: 1.8, ease: "easeInOut" },
                opacity: { duration: 0.3 }
            }}
        />
        {/* Corner fold - draws with outline */}
        <motion.path
            d="M14 2v6h6"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
                pathLength: { duration: 1.8, ease: "easeInOut", delay: 0.6 },
                opacity: { duration: 0.3, delay: 0.6 }
            }}
        />
        {/* Inner line 1 - appears after outline */}
        <motion.line
            x1="16" y1="13" x2="8" y2="13"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
                pathLength: { duration: 1.2, ease: "easeInOut", delay: 2.0 },
                opacity: { duration: 0.3, delay: 2.0 }
            }}
        />
        {/* Inner line 2 - appears last */}
        <motion.line
            x1="16" y1="17" x2="8" y2="17"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
                pathLength: { duration: 1.2, ease: "easeInOut", delay: 2.8 },
                opacity: { duration: 0.3, delay: 2.8 }
            }}
        />
    </svg>
);

// Animated Calendar Icon
const AnimatedCalendarIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Main calendar rectangle - draws first */}
        <motion.rect
            x="3" y="4" width="18" height="18" rx="2" ry="2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
                pathLength: { duration: 1.8, ease: "easeInOut" },
                opacity: { duration: 0.3 }
            }}
        />
        {/* Left hanging tab */}
        <motion.line
            x1="16" y1="2" x2="16" y2="6"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
                pathLength: { duration: 1.8, ease: "easeInOut", delay: 0.6 },
                opacity: { duration: 0.3, delay: 0.6 }
            }}
        />
        {/* Right hanging tab */}
        <motion.line
            x1="8" y1="2" x2="8" y2="6"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
                pathLength: { duration: 1.8, ease: "easeInOut", delay: 0.8 },
                opacity: { duration: 0.3, delay: 0.8 }
            }}
        />
        {/* Divider line - appears after outline */}
        <motion.line
            x1="3" y1="10" x2="21" y2="10"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
                pathLength: { duration: 1.2, ease: "easeInOut", delay: 2.8 },
                opacity: { duration: 0.3, delay: 2.8 }
            }}
        />
    </svg>
);

// Animated Truck Icon
const AnimatedTruckIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Truck cabin - draws first */}
        <motion.path
            d="M1 3h15v13H1z"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
                pathLength: { duration: 1.8, ease: "easeInOut" },
                opacity: { duration: 0.3 }
            }}
        />
        {/* Cargo area */}
        <motion.path
            d="M16 8h3l3 3v5h-6V8z"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
                pathLength: { duration: 1.8, ease: "easeInOut", delay: 0.6 },
                opacity: { duration: 0.3, delay: 0.6 }
            }}
        />
        {/* Left wheel - appears after outline */}
        <motion.circle
            cx="5.5" cy="18.5" r="2.5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
                pathLength: { duration: 1.2, ease: "easeInOut", delay: 2.0 },
                opacity: { duration: 0.3, delay: 2.0 }
            }}
        />
        {/* Right wheel - appears last */}
        <motion.circle
            cx="18.5" cy="18.5" r="2.5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
                pathLength: { duration: 1.2, ease: "easeInOut", delay: 2.8 },
                opacity: { duration: 0.3, delay: 2.8 }
            }}
        />
    </svg>
);

// Animated Shield Icon
const AnimatedShieldIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Shield outline - single continuous path */}
        <motion.path
            d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
                pathLength: { duration: 4.0, ease: "easeInOut" },
                opacity: { duration: 0.3 }
            }}
        />
    </svg>
);

interface FeatureCard {
    id: string;
    icon: React.ReactNode;
    title: string;
    description: string;
}

const featureCards: FeatureCard[] = [
    {
        id: 'instant-approval',
        icon: <AnimatedFileIcon />,
        title: 'Online Approval',
        description: 'No calls needed'
    },
    {
        id: 'same-day',
        icon: <AnimatedCalendarIcon />,
        title: 'Instant Prescriptions',
        description: 'Swift Approval'
    },
    {
        id: 'free-shipping',
        icon: <AnimatedTruckIcon />,
        title: 'Free shipping',
        description: 'Quick & Private'
    },
    {
        id: 'clinically-proven',
        icon: <AnimatedShieldIcon />,
        title: 'Clinically Proven',
        description: 'Doctor Trusted'
    }
];

export default function HomeHeroSection2() {
    const imageSrc = '/images/landingPage/Hero-Main-1.webp';
    const [animationKey, setAnimationKey] = useState(0);

    // Synchronize all icon animations
    useEffect(() => {
        const interval = setInterval(() => {
            setAnimationKey(prev => prev + 1);
        }, 10000); // 10 second delay between animation cycles

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative large-container flex items-start overflow-hidden bg-gray-50">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src={imageSrc}
                    alt="Healthcare background"
                    fill
                    className="object-cover hidden sm:block"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#2a5891] to-brand-primary sm:bg-gradient-to-br sm:via-black/20" />
            </div>

            {/* Pill Icon - Top Right */}
            {/* <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="absolute top-8 right-8 z-10 bg-white rounded-2xl p-3 shadow-lg"
            >
                <div className="relative w-10 h-10">
                    <Image
                        src="/images/Hair_loss_Treatment.jpg"
                        alt="Medication"
                        fill
                        className="object-cover rounded-lg"
                    />
                </div>
            </motion.div> */}

            {/* Content Container */}
            <div className="relative z-10 max-w-[1280px] mx-auto px-8 py-12 lg:py-12 w-full">
                {/* Left Side Content */}
                <div className="max-w-xl">
                    {/* Main Heading */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Header1 className="text-white !font-medium mb-2">
                            Modern Men&apos;s Health<br />
                            Made Simple.
                        </Header1>
                    </motion.div>

                    {/* Subtitle */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="mb-6"
                    >
                        <Body1 className="text-white/90 max-w-md">
                            A secure, high-quality video platform built for modern healthcare. Book a consultation with a doctor today.
                        </Body1>
                    </motion.div>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex flex-wrap gap-4 mb-12"
                    >
                            <PrimaryButton size="large" href="/#services">
                                Get Started
                            </PrimaryButton>
                        <SecondaryButton href="/#how-it-works" size="large">
                            Learn More
                        </SecondaryButton>
                    </motion.div>
                </div>
            </div>

            {/* Feature Cards - Bottom */}
            <div className="absolute bottom-8 left-8 right-8 sm:left-0 sm:right-0 z-10">
                <div className="max-w-[1280px] mx-auto lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex lg:grid lg:grid-cols-4 gap-4 overflow-x-auto no-scrollbar px-8 lg:px-0 snap-x snap-mandatory"
                    >
                        {featureCards.map((card, index) => (
                            <motion.div
                                key={card.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                                className="bg-gradient-to-br from-brand-ice via-brand-teal/20 to-white rounded-xl p-4 shadow-lg hover:shadow-2xl transition-all duration-300 border border-brand-ice/50 flex-shrink-0 w-[280px] sm:w-[320px] lg:w-auto snap-start"
                            >
                                <div className="flex items-start gap-3">
                                    <div key={animationKey} className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-brand-primary to-brand-teal rounded-lg flex items-center justify-center text-white shadow-md">
                                        {card.icon}
                                    </div>
                                    <div className="flex-1">
                                        <Header6 className="!font-semibold mb-1 text-gray-900">
                                            {card.title}
                                        </Header6>
                                        <Caption className="!font-normal text-gray-700">
                                            {card.description}
                                        </Caption>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
