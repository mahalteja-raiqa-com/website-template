"use client";

import React from "react";
import Link from "next/link";

/**
 * Secondary Button Component
 * Ghost/Outline button for secondary actions
 * Usage: Learn More, Cancel, Secondary CTAs
 */

interface SecondaryButtonProps {
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  href?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
  size?: "small" | "medium" | "large";
}

export default function SecondaryButton({
  children,
  onClick,
  href,
  type = "button",
  disabled = false,
  className = "",
  fullWidth = false,
  size = "medium",
}: SecondaryButtonProps) {
  const sizeClasses = {
    small: "px-3 py-1.5 text-sm",
    medium: "px-4 py-2 text-sm",
    large: "px-5 py-2.5 text-base",
  };

  const baseClasses = `
    inline-flex items-center justify-center
    bg-brand-neutral-dark text-secondary
    font-body font-medium 
    rounded-md 
    transition-all duration-300
    disabled:opacity-50 disabled:cursor-not-allowed
    focus:outline-none
    hover:text-primary
    ${sizeClasses[size]}
    ${fullWidth ? "w-full" : ""}
    ${className}
  `;

  // If href is provided, render as Link or anchor
  if (href) {
    // Check if the href is external
    const isExternal =
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("//");

    if (isExternal) {
      return (
        <a
          href={href}
          className={baseClasses}
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={baseClasses}>
        {children}
      </Link>
    );
  }

  // Otherwise render as button
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
    >
      {children}
    </button>
  );
}
