import {ReactNode} from "react";
import {Variants} from "framer-motion";

export interface HeaderProps {
  children: ReactNode;
  className?: string;
  color?: string;
  animation?: boolean;
}

export interface ButtonProps extends HeaderProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export type TypographyElement = {
  'font-size'?: number;
  'line-height'?: number;
  'font-weight'?: number;
  'letter-spacing'?: number;
};

export interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
  once?: boolean;
  threshold?: number;
}

export type Step = {
  heading: string;
  subHeading?: string;
};

export type AnimatedStepsProps = {
  steps: Step[];
  intervalDuration?: number; // Duration in milliseconds
  startAnimation?: boolean; // Control when the animation starts
};

export type CardItemType = {
  cardTitle: string;
  cardDescription: string;
  cardImage: any;
  buttonText?: string;
  buttonLink?: string;
};

// Alias for backward compatibility
export type CardItem = CardItemType;

export type ReviewItem = {
  rating?: number;
  patientReview?: string;
  patientName?: string;
  patientLocation?: string;
  image?: string;
  patientImage?: string | { url?: string; src?: string } | any;
  consultationType?: string;
};

export type Header = {
  title?: string;
  subtitle?: string;
  description?: string;
  image?: any;
  link?: any;
  navigationItems?: any[];
  menuItems?: any[];
  logo?: any;
  ctaButton?: any;
  primaryButton?: string;
  secondaryButton?: string;
  pracPrimaryButton?: string;
  pracSecondaryButton?: string;
  primaryButtonLink?: any;
  secondaryButtonLink?: any;
  pracPrimaryButtonLink?: any;
};

export interface CardCardProps {
  card: CardItemType;
}

/**
 * Website version types
 */
export type WebsiteVersion = 'ALPHA' | 'BETA' | 'FIRST-DRAFT';

/**
 * Healthcare service event types
 */
export interface Event {
  title: string;
  slug: string;
  length: number;
  description: string;
  price: number;
  originalPrice: number;
  isGuest: boolean;
}

/**
 * Healthcare professional types
 */
export interface ServicesList {
  name: string;
  slug: string;
  profession: string;
  serviceAvailableInThePlatform: boolean;
  genderSensitive: boolean;
  isFemalePractitionerAvailable: boolean;
  isMalePractitionerAvailable: boolean
  events: Event[];
}