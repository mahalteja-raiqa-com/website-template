'use client';

import React from 'react';
import Link from 'next/link';

/**
 * Primary Button Component
 * bg: #0F0F0F
 * border: #222222
 * text: gradient (white to #70BEFA)
 */

interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export default function PrimaryButton({
  children,
  onClick,
  href,
  type = 'button',
  disabled = false,
  className = '',
  fullWidth = false,
  size = 'medium',
}: PrimaryButtonProps) {
  const sizeClasses = {
    small: 'px-3 py-1.5 text-sm',
    medium: 'px-4 py-2 text-sm',
    large: 'px-5 py-2.5 text-base'
  };

  const baseClasses = `
    relative inline-flex items-center justify-center
    bg-surface-card border border-brand-neutral
    text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-primary
    font-body font-medium
    rounded-md
    transition-all duration-300
    disabled:opacity-50 disabled:cursor-not-allowed
    focus:outline-none
    ${sizeClasses[size]}
    ${fullWidth ? 'w-full' : ''}
    ${className}
  `;

  // If href is provided, render as Link or anchor
  if (href) {
    // Check if the href is external
    const isExternal = href.startsWith('http://') || href.startsWith('https://') || href.startsWith('//');
    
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
      <Link 
        href={href} 
        className={baseClasses}
      >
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
