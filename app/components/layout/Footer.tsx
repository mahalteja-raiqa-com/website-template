"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Body1, Body2 } from "../common/typography";

export default function Footer() {
  return (
    <footer className="relative bg-radial-accent border-t border-brand-neutral text-white py-12 lg:py-16 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-12 lg:gap-16 mb-8">
          {/* Left Section - Logo */}
          <div className="">
            <Link href="/" className="inline-block">
              <Image
                src="/images/RaiqaLabLogo.png"
                alt="Raiqa Labs Logo"
                width={200}
                height={60}
                className="h-auto w-auto max-w-[200px]"
                priority
              />
            </Link>
          </div>

          {/* Right Section - Three Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 lg:gap-12 flex-1">
            {/* Socials Column */}
            <div>
              <Body1 className="text-gradient text-sm font-medium mb-4">Socials</Body1>
              <div className="flex flex-col gap-2">
                <Link href="https://www.facebook.com/people/Raiqa-Labs/61580374353286/" target="_blank" className="hover:opacity-80 transition-opacity">
                  <Body2 className="text-secondary">Facebook</Body2>
                </Link>
                <Link href="https://www.instagram.com/raiqalabs/" target="_blank" className="hover:opacity-80 transition-opacity">
                  <Body2 className="text-secondary">Instagram</Body2>
                </Link>
                <Link href="https://x.com/raiqalabs" target="_blank" className="hover:opacity-80 transition-opacity">
                  <Body2 className="text-secondary">Twitter</Body2>
                </Link>
                <Link href="https://www.youtube.com/@raiqalabs" target="_blank" className="hover:opacity-80 transition-opacity">
                  <Body2 className="text-secondary">Youtube</Body2>
                </Link>
                <Link href="https://www.linkedin.com/company/raiqa-labs/" target="_blank" className="hover:opacity-80 transition-opacity">
                  <Body2 className="text-secondary">LinkedIn</Body2>
                </Link>
              </div>
            </div>

            {/* Links Column */}
            <div>
              <Body1 className="text-gradient text-sm font-medium mb-4">Links</Body1>
              <div className="flex flex-col gap-2">
                <Link href="/#services" className="hover:opacity-80 transition-opacity">
                  <Body2 className="text-secondary">Services</Body2>
                </Link>
                <Link href="/#process" className="hover:opacity-80 transition-opacity">
                  <Body2 className="text-secondary">Process</Body2>
                </Link>
                <Link href="/#work" className="hover:opacity-80 transition-opacity">
                  <Body2 className="text-secondary">Trusted By</Body2>
                </Link>
                <Link href="/#pricing" className="hover:opacity-80 transition-opacity">
                  <Body2 className="text-secondary">Pricing</Body2>
                </Link>
                <Link href="/#faq" className="hover:opacity-80 transition-opacity">
                  <Body2 className="text-secondary">FAQ</Body2>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Divider Line */}
        <div className="border-t border-white/10 mb-6"></div>

        {/* Copyright */}
        <div>
          <Body2 className="text-secondary">
            © 2025, RaiqaLabs - All rights reserved.
          </Body2>
        </div>
      </div>
    </footer>
  );
}
