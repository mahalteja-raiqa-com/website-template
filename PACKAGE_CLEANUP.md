# Package Cleanup Summary

This document summarizes the packages removed from `package.json` to simplify the template.

## Removed Packages

### Sanity CMS Packages (CMS removed)
- `@sanity/client` - Sanity client library
- `@sanity/image-url` - Sanity image URL builder
- `@sanity/react-loader` - Sanity React loader
- `@sanity/uuid` - Sanity UUID utilities
- `next-sanity` - Next.js Sanity integration
- `sanity` - Sanity CLI and core
- `@portabletext/react` - Portable text renderer (Sanity-specific)

### Third-Party Service Integrations (Not used)
- `@calcom/embed-react` - Cal.com calendar booking widget
- `@elevenlabs/elevenlabs-js` - ElevenLabs voice AI SDK
- `@elevenlabs/react` - ElevenLabs React components
- `zipyai` - Zipyai AI service

### Server-Side Express Packages (Not needed for Next.js)
- `cookie-parser` - Express cookie parser (Next.js handles cookies)
- `csurf` - CSRF protection for Express (Next.js has built-in protection)
- `express-rate-limit` - Express rate limiting (using custom implementation)
- `helmet` - Express security headers (Next.js handles security)

### Security Packages (Custom implementation used instead)
- `xss` - XSS sanitization (custom sanitization in `app/utils/sanitize.ts`)

### Removed Scripts
- `typegen` - Sanity type generation script

## Kept Packages

### Core Framework
- `next` - Next.js framework
- `react` & `react-dom` - React library

### Database (Used by contact API)
- `@prisma/client` - Prisma ORM client
- `prisma` - Prisma CLI

### UI & Styling
- `tailwindcss` & related packages - Styling framework
- `framer-motion` & `motion` - Animation libraries
- `gsap` & `@gsap/react` - Advanced animations
- `styled-components` - CSS-in-JS
- `@radix-ui/react-dialog` - UI components
- `vaul` - Drawer component
- `swiper` - Carousel component

### Utilities
- `clsx` & `tailwind-merge` - Class name utilities
- `class-variance-authority` - Component variants
- `date-fns` - Date utilities
- `isomorphic-dompurify` - HTML sanitization
- `xstate` & `@xstate/react` - State management

### Analytics & SEO
- `@vercel/analytics` - Vercel Analytics
- `@vercel/speed-insights` - Vercel Speed Insights
- `react-google-recaptcha` - reCAPTCHA integration

### Other
- `sonner` - Toast notifications
- `next-themes` - Theme management
- `lucide-react` - Icons
- `@lottiefiles/dotlottie-react` - Lottie animations
- `react-lottie-player` - Lottie player
- `@react-three/fiber` & `three` - 3D graphics
- `@tailwindcss/typography` - Typography plugin

## Impact

### Reduced Bundle Size
Removing these packages will significantly reduce:
- Node modules size
- Build time
- Bundle size
- Installation time

### Functionality Preserved
All core functionality remains:
- ✅ Homepage with all sections
- ✅ Contact form API (uses Prisma)
- ✅ Analytics integration
- ✅ SEO optimization
- ✅ Theme support
- ✅ Animations and interactions
- ✅ All UI components

## Next Steps

After removing packages, run:
```bash
npm install
# or
yarn install
# or
pnpm install
```

This will update `package-lock.json` / `yarn.lock` / `pnpm-lock.yaml` and remove unused packages from `node_modules`.

---

**Cleanup Date**: [Current Date]
**Packages Removed**: 15 packages
**Scripts Removed**: 1 script

