'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

/**
 * Primary Button with Animated Border Component
 * bg: #0F0F0F
 * border: #222222
 * text: gradient (white to #70BEFA)
 * Animated rotating radial gradient border
 */

interface PrimaryButtonAnimatedBorderProps {
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export default function PrimaryButtonAnimatedBorder({
  children,
  onClick,
  href,
  type = 'button',
  disabled = false,
  className = '',
  fullWidth = false,
  size = 'medium',
}: PrimaryButtonAnimatedBorderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | undefined>(undefined);

  // Animated border rotation effect
  useEffect(() => {
    if (containerRef.current) {
      const container = containerRef.current;
      const strokeElement = container.querySelector('.animated-stroke') as HTMLElement;
      
      if (strokeElement) {
        let rotation = 0;
        const animate = () => {
          rotation = (rotation + 2) % 360;
          
          // Get container dimensions for accurate positioning
          const rect = container.getBoundingClientRect();
          const width = rect.width;
          const height = rect.height;
          const radius = 6; // rounded-md = 6px
          
          // Calculate the perimeter length
          const perimeter = 2 * (width + height) - 8 * radius + 2 * Math.PI * radius;
          
          // Calculate distance along the perimeter
          const distance = (rotation / 360) * perimeter;
          
          let x, y;
          let isCorner = false;
          
          // Calculate position based on distance along perimeter
          // Path: top edge -> top-right corner -> right edge -> 
          //       bottom-right corner -> bottom edge -> bottom-left corner -> left edge -> top-left corner
          
          const topEdgeLength = width - 2 * radius;
          const rightEdgeLength = height - 2 * radius;
          const bottomEdgeLength = width - 2 * radius;
          const leftEdgeLength = height - 2 * radius;
          const cornerLength = Math.PI * radius / 2;
          
          if (distance < topEdgeLength) {
            // Top edge
            x = radius + distance;
            y = 0;
          } else if (distance < topEdgeLength + cornerLength) {
            // Top-right corner
            isCorner = true;
            const cornerProgress = (distance - topEdgeLength) / cornerLength;
            const cornerAngle = cornerProgress * (Math.PI / 2);
            x = width - radius + radius * Math.cos(Math.PI / 2 - cornerAngle);
            y = radius - radius * Math.sin(Math.PI / 2 - cornerAngle);
          } else if (distance < topEdgeLength + cornerLength + rightEdgeLength) {
            // Right edge
            const edgeDistance = distance - (topEdgeLength + cornerLength);
            x = width;
            y = radius + edgeDistance;
          } else if (distance < topEdgeLength + cornerLength + rightEdgeLength + cornerLength) {
            // Bottom-right corner
            isCorner = true;
            const cornerProgress = (distance - (topEdgeLength + cornerLength + rightEdgeLength)) / cornerLength;
            const cornerAngle = cornerProgress * (Math.PI / 2);
            x = width - radius + radius * Math.cos(cornerAngle);
            y = height - radius + radius * Math.sin(cornerAngle);
          } else if (distance < topEdgeLength + cornerLength + rightEdgeLength + cornerLength + bottomEdgeLength) {
            // Bottom edge
            const edgeDistance = distance - (topEdgeLength + cornerLength + rightEdgeLength + cornerLength);
            x = width - radius - edgeDistance;
            y = height;
          } else if (distance < topEdgeLength + cornerLength + rightEdgeLength + cornerLength + bottomEdgeLength + cornerLength) {
            // Bottom-left corner
            isCorner = true;
            const cornerProgress = (distance - (topEdgeLength + cornerLength + rightEdgeLength + cornerLength + bottomEdgeLength)) / cornerLength;
            const cornerAngle = cornerProgress * (Math.PI / 2);
            x = radius - radius * Math.cos(Math.PI / 2 - cornerAngle);
            y = height - radius + radius * Math.sin(Math.PI / 2 - cornerAngle);
          } else if (distance < topEdgeLength + cornerLength + rightEdgeLength + cornerLength + bottomEdgeLength + cornerLength + leftEdgeLength) {
            // Left edge
            const edgeDistance = distance - (topEdgeLength + cornerLength + rightEdgeLength + cornerLength + bottomEdgeLength + cornerLength);
            x = 0;
            y = height - radius - edgeDistance;
          } else {
            // Top-left corner
            isCorner = true;
            const cornerProgress = (distance - (topEdgeLength + cornerLength + rightEdgeLength + cornerLength + bottomEdgeLength + cornerLength + leftEdgeLength)) / cornerLength;
            const cornerAngle = cornerProgress * (Math.PI / 2);
            x = radius - radius * Math.cos(cornerAngle);
            y = radius - radius * Math.sin(cornerAngle);
          }
          
          // Convert to percentage for gradient positioning
          const xPercent = (x / width) * 100;
          const yPercent = (y / height) * 100;
          
          // Keep gradient size consistent - use smaller size in corners to prevent stretching
          const gradientSize = isCorner ? '20% 20%' : '25% 40%';
          
          // Use CSS variable for primary color with opacity
          strokeElement.style.background = `radial-gradient(${gradientSize} at ${xPercent}% ${yPercent}%, var(--color-primary) 0%, rgba(171, 171, 171, 0) 100%)`;
          animationRef.current = requestAnimationFrame(animate);
        };
        animate();
      }
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const sizeClasses = {
    small: 'px-3 py-1.5 text-sm',
    medium: 'px-4 py-2 text-sm',
    large: 'px-5 py-2.5 text-base'
  };

  const baseClasses = `
    relative inline-flex items-center justify-center
    font-body font-normal
    rounded-md
    transition-all duration-300
    disabled:opacity-50 disabled:cursor-not-allowed
    focus:outline-none
    ${sizeClasses[size]}
    ${fullWidth ? 'w-full' : ''}
    ${className}
  `;

  const buttonElement = (
    <div ref={containerRef} className="flex items-center justify-center px-4 relative w-full h-full min-h-[40px] border border-brand-neutral rounded-md overflow-hidden">
      {/* Animated border - outermost layer */}
      <div 
        className="animated-stroke absolute -inset-[1px] rounded-md"
        style={{
          background: 'radial-gradient(25% 50% at 38.7% 88.7%, var(--color-primary) 0%, rgba(171, 171, 171, 0) 100%)',
          opacity: 1,
          borderRadius: '6px',
          willChange: 'auto',
          zIndex: 0,
        }}
      />
      {/* Button background - inner layer */}
      <div className="absolute inset-[1px] bg-surface-card rounded-md z-10" />
      {/* Text content */}
      <span className="relative z-20 inline-flex items-center justify-center w-full h-full text-primary">
        {children}
      </span>
    </div>
  );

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
          {buttonElement}
        </a>
      );
    }
    
    return (
      <Link 
        href={href} 
        className={baseClasses}
      >
        {buttonElement}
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
      {buttonElement}
    </button>
  );
}

