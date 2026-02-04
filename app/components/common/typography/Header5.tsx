'use client';

import React, {CSSProperties, ReactNode} from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../../theming/ThemeProvider';
import {HeaderProps} from "@/app/types";

export const Header5 = ({ children, className = '',animation=true}: HeaderProps) => {
  const { currentTheme } = useTheme();
  const headerStyle = currentTheme.typography?.components?.Headings?.h5;

  const styles: CSSProperties = {
    fontFamily: 'var(--font-inter)',
    fontSize: headerStyle?.["font-size"],
    fontWeight: headerStyle?.["font-weight"],
    lineHeight: headerStyle?.["line-height"],
    letterSpacing: headerStyle?.["letter-spacing"] !== undefined 
      ? `${headerStyle["letter-spacing"]}em` 
      : undefined,
  };

  const animationVariants = {
    hidden: {
      opacity: 0,
      x: -50,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0, 0, 0.58, 1] as const,
      },
    },
  };
  
  return (
    <motion.h5 
      className={className} 
      style={styles}
      initial="hidden"
      animate="visible"
      variants={animation ? animationVariants : undefined}
    >
      {children}
    </motion.h5>
  );
};

export default Header5; 