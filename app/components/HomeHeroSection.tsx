"use client";

import React from "react";
import HeroSection from "./layout/HeroSection";

/**
 * Home Hero Section Component
 * Uses the reusable HeroSection component with home page specific content
 * 
 * @note All section components should use px-8 (32px) for consistent horizontal padding
 */

interface HomeHeroSectionProps {
    title?: string | React.ReactNode;
    subtitle?: string;
    ctaTextPrimary?: string;
    ctaTextSecondary?: string;
    imageSrc?: string;
    imageAlt?: string;
}

export default function HomeHeroSection({
    title="Content + Marketing + Campaign",
    ctaTextPrimary = "Talk to Raiqa",
    ctaTextSecondary = "Contact us",
    imageSrc = "/images/dashboard.webp",
    imageAlt = "Healthcare Dashboard",
}: HomeHeroSectionProps) {

    return (
        <HeroSection
            title={title }
            description="Elevating brands through the power of human + AI."
            primaryButtonText={ctaTextPrimary}
            primaryButtonHref="https://pitch.raiqalabs.com/?voice=true&agentId=agent_6201k5rw0v43fe89td2xc53mzbth&agentNam%E2%80%A6"
            secondaryButtonText={ctaTextSecondary}
            secondaryButtonHref="/contact"
            imageSrc={imageSrc}
            imageAlt={imageAlt}
        />
    );
}
