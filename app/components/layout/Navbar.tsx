'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PrimaryButtonAnimatedBorder, PrimaryButtonWithShadow, SecondaryButton } from '../common/buttons';
import { useRouter } from 'next/navigation';

/**
 * Responsive Navbar Component
 * Features:
 * - Logo with brand identity and text
 * - Navigation links in bordered container
 * - Schedule a call CTA button with gradient text
 * - Mobile responsive with hamburger menu
 * - Max-width 1280px
 * - Smooth animations
 * - Sticky on scroll with backdrop blur
 */

interface NavLink {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

const navLinks: NavLink[] = [
  { label: 'Services', href: '/#services' },
  { label: 'Process', href: '/#process' },
  { label: 'Work', href: '/#work' },
  { label: 'Subscriptions', href: '/#pricing' },
  { label: 'Reviews', href: '/#reviews' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [backgroundStyle, setBackgroundStyle] = useState<{ width: number; left: number; opacity: number }>({
    width: 0,
    left: 0,
    opacity: 0
  });
  const linkRefs = React.useRef<(HTMLAnchorElement | null)[]>([]);
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const router = useRouter();

  // Update background position when hovering over links or when active
  const updateBackgroundPosition = (index: number | null) => {
    if (index === null || !containerRef.current || !linkRefs.current[index]) {
      setBackgroundStyle({ width: 0, left: 0, opacity: 0 });
      return;
    }

    const link = linkRefs.current[index];
    const container = containerRef.current;
    
    if (link && container) {
      const containerRect = container.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();
      
      const left = linkRect.left - containerRect.left;
      const width = linkRect.width;
      
      setBackgroundStyle({
        width,
        left,
        opacity: 1
      });
    }
  };

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update background position when active index changes
  useEffect(() => {
    if (activeIndex !== null && hoveredIndex === null) {
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        updateBackgroundPosition(activeIndex);
      }, 50);
    } else if (activeIndex === null && hoveredIndex === null) {
      setBackgroundStyle({ width: 0, left: 0, opacity: 0 });
    }
  }, [activeIndex, hoveredIndex]);

  // Function to find and observe sections
  const setupSectionObserver = () => {
    const observerOptions = {
      root: null,
      rootMargin: '-100px 0px -60% 0px', // Trigger when section is near top of viewport
      threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      // Find the entry with the highest intersection ratio that's in view
      let activeId: string | null = null;
      let highestRatio = 0;

      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio > highestRatio) {
          highestRatio = entry.intersectionRatio;
          const target = entry.target as HTMLElement;
          if (target && target.id) {
            activeId = target.id;
          }
        }
      });

      // If we have an active section, set it as active
      if (activeId) {
        const index = navLinks.findIndex(link => link.href === `#${activeId}`);
        if (index !== -1) {
          setActiveIndex(index);
        }
      }
    };

    return new IntersectionObserver(observerCallback, observerOptions);
  };

  // Track active section based on scroll position
  useEffect(() => {
    const observer = setupSectionObserver();
    let scrollTimeout: NodeJS.Timeout | null = null;

    // Function to observe all available sections
    const observeSections = () => {
      navLinks.forEach((link) => {
        const id = link.href.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          observer.observe(element);
        }
      });
    };

    // Initial observation
    observeSections();

    // Set initial active section based on scroll position
    const setInitialActiveSection = () => {
      const scrollPosition = window.scrollY + 150;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const id = navLinks[i].href.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          const elementTop = element.offsetTop;
          const elementBottom = elementTop + element.offsetHeight;
          if (scrollPosition >= elementTop && scrollPosition < elementBottom) {
            setActiveIndex(i);
            break;
          }
        }
      }
    };

    // Set initial active section after a short delay to ensure DOM is ready
    setTimeout(setInitialActiveSection, 500);

    // Re-observe sections periodically (for lazy-loaded components)
    const intervalId = setInterval(() => {
      observeSections();
      // Also check active section periodically
      setInitialActiveSection();
    }, 1000);

    // Also observe on scroll (fallback for when IntersectionObserver doesn't work)
    const handleScrollForActive = () => {
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
      scrollTimeout = setTimeout(() => {
        const scrollPosition = window.scrollY + 150; // Offset for navbar
        
        // Find which section is currently in view
        for (let i = navLinks.length - 1; i >= 0; i--) {
          const id = navLinks[i].href.replace('#', '');
          const element = document.getElementById(id);
          if (element) {
            const elementTop = element.offsetTop;
            const elementBottom = elementTop + element.offsetHeight;
            
            if (scrollPosition >= elementTop && scrollPosition < elementBottom) {
              setActiveIndex(i);
              break;
            }
          }
        }
      }, 100); // Throttle to every 100ms
    };

    window.addEventListener('scroll', handleScrollForActive, { passive: true });

    return () => {
      observer.disconnect();
      clearInterval(intervalId);
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
      window.removeEventListener('scroll', handleScrollForActive);
    };
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Handle anchor link navigation with smooth scroll
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      closeMobileMenu();
      const element = document.querySelector(href);
      if (element) {
        const offset = 80; // Navbar height
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  const handleLinkHover = (index: number) => {
    setHoveredIndex(index);
    updateBackgroundPosition(index);
  };

  const handleLinkLeave = () => {
    setHoveredIndex(null);
    // Restore active link highlight if there's an active section
    if (activeIndex !== null) {
      updateBackgroundPosition(activeIndex);
    } else {
      setBackgroundStyle(prev => ({ ...prev, opacity: 0 }));
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-fixed transition-all duration-base  ${isScrolled ? 'bg-black/50' : 'bg-transparent'}`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo with Text */}
          <Link
            href="/"
            className="flex items-center space-x-3 group"
            onClick={closeMobileMenu}
          >
            <div className="relative w-24 h-6 sm:w-36 sm:h-8 transition-transform ">
            <Image
                src="/images/RaiqaLabLogo.png"
                alt="Raiqa Labs Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
           
          </Link>

          {/* Desktop Navigation - Bordered Container */}
          <div className="hidden lg:flex items-center">
            <div 
              ref={containerRef}
              className="relative border border-[#222222] rounded-[10px] bg-[#0F0F0F] px-2 py-2 flex items-center space-x-1"
            >
              {/* Sliding background shadow */}
              <div
                className="absolute top-2 bottom-2 rounded-[5px] transition-all duration-300 ease-out"
                style={{
                  left: `${backgroundStyle.left}px`,
                  width: `${backgroundStyle.width}px`,
                  opacity: backgroundStyle.opacity,
                  boxShadow: '0px 0px 2px 0.5px rgba(112, 190, 250, 0.75)',
                  backgroundColor: 'transparent',
                  pointerEvents: 'none'
                }}
              />
              
              {navLinks.map((link, index) => {
                const isActive = activeIndex === index && hoveredIndex === null;
                return (
                  <Link
                    key={link.href}
                    ref={(el) => { linkRefs.current[index] = el; }}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    onMouseEnter={() => handleLinkHover(index)}
                    onMouseLeave={handleLinkLeave}
                    className={`relative px-3 py-2 rounded-[5px] font-body text-sm transition-all z-10 ${
                      isActive 
                        ? 'text-transparent bg-clip-text bg-gradient-to-r from-white to-[#70BEFA]' 
                        : 'text-white hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-white hover:to-[#70BEFA]'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <SecondaryButton  
              href="https://app.raiqalabs.com/sign-in"
              size="medium"
            >
              Sign In
            </SecondaryButton>
            <PrimaryButtonAnimatedBorder  
              href="https://app.raiqalabs.com/sign-up"
              size="medium"
            >
              Sign Up
            </PrimaryButtonAnimatedBorder>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-modal-backdrop lg:hidden"
              onClick={closeMobileMenu}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-20 right-0 bottom-0 w-full bg-[#0F0F0F] shadow-2xl z-modal lg:hidden overflow-y-auto"
            >
              <div className="p-6 space-y-6">
                {/* Mobile Navigation Links */}
                <div className="border border-[#222222] rounded-[10px] bg-[#0F0F0F] p-2 space-y-1">
                  {navLinks.map((link, index) => {
                    const isActive = activeIndex === index;
                    return (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Link
                          href={link.href}
                          onClick={(e) => handleNavClick(e, link.href)}
                          className={`block px-4 py-3 rounded-[5px] font-body text-sm font-medium transition-all ${
                            isActive 
                              ? 'text-transparent bg-clip-text bg-gradient-to-r from-white to-[#70BEFA] bg-white/10' 
                              : 'text-white hover:bg-white/10 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-white hover:to-[#70BEFA]'
                          }`}
                        >
                          {link.label}
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Mobile Auth Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="pt-4 border-t border-[#222222] space-y-3"
                >
                  <SecondaryButton
                    href="https://app.raiqalabs.com/sign- in"
                    size="medium"
                    fullWidth
                    onClick={(e) => {
                      e.stopPropagation();
                      closeMobileMenu();
                    }}
                  >
                    Sign In
                  </SecondaryButton>
                  <PrimaryButtonWithShadow
                    href="https://app.raiqalabs.com/sign-up"
                    size="medium"
                    fullWidth
                    onClick={(e) => {
                      e.stopPropagation();
                      closeMobileMenu();
                    }}
                  >
                    Sign Up
                  </PrimaryButtonWithShadow>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}

