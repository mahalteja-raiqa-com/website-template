import { Inter } from 'next/font/google';

// Global typography: Inter (400–700)
// Usage: Headings, body copy, UI elements
export const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});