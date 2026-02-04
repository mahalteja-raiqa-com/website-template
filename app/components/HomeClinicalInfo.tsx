"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Header2, Body1, Body2 } from "./common/typography";

/**
 * Clinical Info Section Component
 * Features:
 * - Infinite scrolling testimonial columns
 * - Pause on hover functionality
 * - Patient testimonials and success stories
 * - Design system colors
 * - Standard 32px (px-8) horizontal padding
 */

interface Testimonial {
  id: number;
  name: string;
  image: string;
  rating: number;
  testimonial: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Ryan T., 32",
    image: "/images/avatar-1.png",
    rating: 5,
    testimonial:
      "I was nervous to try online treatment, but HERO made it simple. My doctor actually listened, and my plan worked better than anything I've used before.",
  },
  {
    id: 2,
    name: "James L., 28",
    image: "/images/avatar-2.jpg",
    rating: 5,
    testimonial:
      "The process was so smooth; no awkward clinic visits, just real results. I started seeing hair growth within two months.",
  },
  {
    id: 3,
    name: "Arjun S., 26",
    image: "/images/avatar-3.jpg",
    rating: 5,
    testimonial:
      "Finally, skincare that's made for me. My acne cleared up, and my confidence came back. HERO really changed how I care for my skin.",
  },
  {
    id: 4,
    name: "Daniel R., 35",
    image: "/images/avatar-1.png",
    rating: 5,
    testimonial:
      "Everything was private, quick, and doctor-guided. It felt reassuring to know an expert was checking in on my progress.",
  },
  {
    id: 5,
    name: "Liam M., 30",
    image: "/images/avatar-2.jpg",
    rating: 5,
    testimonial:
      "My skin feels healthier than it has in years. The doctor kept adjusting my treatment until it was just right for me.",
  },
  {
    id: 6,
    name: "Nathan K., 33",
    image: "/images/avatar-3.jpg",
    rating: 5,
    testimonial:
      "What I liked most was the support. My doctor checked in, answered every question, and kept things easy to follow.",
  },
  {
    id: 7,
    name: "Zane P., 29",
    image: "/images/avatar-1.png",
    rating: 5,
    testimonial:
      "It didn't feel like another online service. HERO actually felt personal. From the consultation to delivery, everything was handled with care.",
  },
  {
    id: 8,
    name: "Alex D., 31",
    image: "/images/avatar-2.jpg",
    rating: 5,
    testimonial:
      "The treatment really works. My hair is stronger, my skin is clearer, and I finally feel confident again. Wish I would have found HERO sooner.",
  },
];

// Split testimonials into 3 columns for varied scrolling effects
const column1 = testimonials.slice(0, 3);
const column2 = testimonials.slice(3, 6);
const column3 = testimonials.slice(6, 9);

interface TestimonialCardProps {
  testimonial: Testimonial;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  const backgroundStyle = {
    backgroundSize: "100% 100%",
    backgroundPosition:
      "0px 0px,0px 0px,0px 0px,0px 0px,0px 0px,0px 0px,0px 0px,0px 0px,0px 0px,0px 0px",
    backgroundImage:
      "radial-gradient(18% 28% at 24% 50%, #4A90E225 7%, #073AFF00 100%),radial-gradient(18% 28% at 18% 71%, #FFFFFF59 6%, #073AFF00 100%),radial-gradient(70% 53% at 36% 76%, #73CEFF75 0%, #073AFF00 100%),radial-gradient(42% 53% at 15% 94%, #FFFFFFFF 7%, #073AFF00 100%),radial-gradient(42% 53% at 34% 72%, #FFFFFFFF 7%, #073AFF00 100%),radial-gradient(18% 28% at 35% 87%, #FFFFFFFF 7%, #073AFF00 100%),radial-gradient(31% 43% at 7% 98%, #FFFFFFFF 24%, #073AFF00 100%),radial-gradient(21% 37% at 72% 23%, #73F2FF24 24%, #073AFF00 100%),radial-gradient(35% 56% at 91% 74%, #FFFFFF 9%, #073AFF00 100%),radial-gradient(74% 86% at 67% 38%, #6DD7FF0D 24%, #073AFF00 100%),linear-gradient(125deg, #FFFFFFFF 1%, #FFFFFFFF 100%)",
  };

  return (
    <div className="bg-white rounded-lg p-6 border border-brand-neutral hover:bg-gradient-to-br from-brand-neutral to-white transition-all duration-300 mb-4">
      {/* Testimonial Text */}
      <Body2 className="text-brand-dark leading-relaxed">
        {testimonial.testimonial}
      </Body2>
      <hr className="border-brand-neutral my-4" />
      <div className="flex items-center gap-4 mt-4">
        {/* <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-brand-ice">
                    <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                    />
                </div> */}
        <div className="flex-1">
          <div className="flex w-full justify-between items-center gap-2">
            <h4 className="font-heading font-medium text-brand-dark text-lg">
              {testimonial.name}
            </h4>
            {/* Star Rating */}
            <div className="flex gap-1">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ScrollingColumnProps {
  testimonials: Testimonial[];
  direction?: "up" | "down";
  duration?: number;
}

const ScrollingColumn: React.FC<ScrollingColumnProps> = ({
  testimonials,
  direction = "up",
  duration = 30,
}) => {
  const [isPaused, setIsPaused] = React.useState(false);

  return (
    <div
      className="relative overflow-hidden h-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="scroll-container"
        style={{
          animation: `scroll${direction === "up" ? "Up" : "Down"} ${duration}s linear infinite`,
          animationPlayState: isPaused ? "paused" : "running",
        }}
      >
        {/* Duplicate testimonials for seamless loop */}
        {[...testimonials, ...testimonials, ...testimonials].map(
          (testimonial, index) => (
            <TestimonialCard
              key={`${testimonial.id}-${index}`}
              testimonial={testimonial}
            />
          )
        )}
      </div>
    </div>
  );
};

export default function HomeClinicalInfo() {
  return (
    <section className="relative bg-brand-neutral-light py-16 lg:py-24 overflow-hidden">
      {/* Container with 32px horizontal padding (px-8) as design system standard */}
      <div className="max-w-[1280px] mx-auto px-8 overflow-hidden">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          {/* Badge */}
          <p className="font-body text-sm font-medium text-brand-steel uppercase tracking-wider">
            Patient Testimonials
          </p>

          {/* Main Heading */}
          <Header2 className="text-brand-dark !font-semibold mb-4">
            Why Patients Trust Us
          </Header2>

          {/* Subtitle */}
          <Body1 className="text-brand-steel max-w-2xl mx-auto">
            Discover how patients use HERO to achieve real results and feel more
            confident in their health.
          </Body1>
        </motion.div>

        {/* Scrolling Testimonials Grid */}
        <div className="relative">
          {/* Gradient Overlays for smooth fade effect */}
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-brand-neutral-light to-transparent z-10 pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-neutral-light to-transparent z-10 pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 h-[600px]">
            {/* Column 1 - Scrolls Up */}
            <ScrollingColumn
              testimonials={column1}
              direction="up"
              duration={30}
            />

            {/* Column 2 - Scrolls Down (hidden on mobile) */}
            <div className="hidden md:block">
              <ScrollingColumn
                testimonials={column2}
                direction="down"
                duration={35}
              />
            </div>

            {/* Column 3 - Scrolls Up (hidden on mobile and tablet) */}
            <div className="hidden lg:block">
              <ScrollingColumn
                testimonials={column3}
                direction="up"
                duration={32}
              />
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes scrollUp {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-33.33%);
          }
        }

        @keyframes scrollDown {
          0% {
            transform: translateY(-33.33%);
          }
          100% {
            transform: translateY(0);
          }
        }

        .scroll-container {
          display: flex;
          flex-direction: column;
        }
      `}</style>
    </section>
  );
}
