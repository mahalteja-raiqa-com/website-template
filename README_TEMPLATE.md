# Website Template

A modern, production-ready Next.js website template with comprehensive analytics, SEO optimization, and flexible configuration.

## Features

- ⚡ **Next.js 14** with App Router
- 🎨 **Tailwind CSS** for styling
- 📊 **Comprehensive Analytics** (GA4, GTM, Meta Pixel, Hotjar, Clarity)
- 🔍 **SEO Optimized** with metadata management
- 📱 **Responsive Design** - Mobile-first approach
- 🎯 **TypeScript** for type safety
- 🚀 **Performance Optimized** with code splitting and lazy loading
- 🎭 **Theme Support** with dark/light mode
- 📝 **CMS Integration** ready (Sanity)
- 🗄️ **Database Ready** (Prisma)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the template**
   ```bash
   git clone <repository-url>
   cd your-project-name
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your configuration values.

4. **Run development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Configuration

See [TEMPLATE_SETUP.md](./TEMPLATE_SETUP.md) for detailed setup instructions.

### Quick Configuration

1. Update `app/config/site.ts` with your site information
2. Set environment variables in `.env.local`
3. Replace logo and favicon in `/public`
4. Customize colors in `app/globals.css`

## Project Structure

```
├── app/
│   ├── config/          # Site configuration
│   ├── components/      # React components
│   ├── lib/            # Utility functions
│   ├── hooks/          # Custom React hooks
│   ├── types/          # TypeScript types
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Homepage
├── public/             # Static assets
├── .env.example        # Environment variables template
└── package.json        # Dependencies
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Environment Variables

See `.env.example` for all available environment variables.

**Required:**
- `NEXT_PUBLIC_SITE_NAME`
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SITE_DESCRIPTION`

## Analytics

The template includes support for:

- Google Analytics 4 (GA4)
- Google Tag Manager (GTM)
- Meta Pixel (Facebook)
- Vercel Analytics
- Hotjar
- Microsoft Clarity

Configure analytics IDs in `.env.local`.

## SEO

- Automatic sitemap generation
- Robots.txt configuration
- Open Graph tags
- Twitter Card support
- Structured data (JSON-LD)
- Meta tags management

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms

Build command: `npm run build`
Start command: `npm start`

## Customization

### Colors

Edit CSS variables in `app/globals.css`:

```css
:root {
  --color-primary: #your-color;
  --color-secondary: #your-color;
}
```

### Components

All components are in `app/components/`. Modify or create new components as needed.

### Pages

Create new pages in `app/[page-name]/page.tsx` and add metadata in `app/config/metadata.ts`.

## Documentation

- [Template Setup Guide](./TEMPLATE_SETUP.md) - Detailed setup instructions
- [Design System](./app/DESIGN_SYSTEM.md) - Design system documentation

## License

[Your License Here]

## Support

For questions or issues, please [open an issue](link-to-issues) or contact [your contact info].

---

Built with ❤️ using Next.js

