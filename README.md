# THISCORP Website

A modern, responsive one-page website for THISCORP - Africa's Digital Infrastructure. Built on Trust.

> **New to this project?** Start with **[HANDOVER.md](HANDOVER.md)** — current
> state, environment setup, database and RLS notes, and known outstanding work.

## 📚 Documentation

- **[HANDOVER.md](HANDOVER.md)** - Start here: current state and gotchas
- **[DEPLOY.md](DEPLOY.md)** - Deploying to cPanel (Whogohost) with Node.js
- **[SETUP.md](SETUP.md)** - Complete setup and deployment guide
- **[REQUIREMENTS.md](REQUIREMENTS.md)** - Detailed project requirements and specifications
- **[CHANGELOG.md](CHANGELOG.md)** - Version history and release notes
- **README.md** (this file) - Quick start guide

## ✨ Features

- **Modern Design**: Dark theme with cyan accents, cyberpunk-inspired aesthetics
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **Interactive Components**:
  - Smooth scroll navigation
  - Animated testimonials carousel
  - FAQ accordion
  - Hover effects and transitions
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Performance**: Built with Next.js 14 for optimal performance
- **Analytics Ready**: Google Analytics integration

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## 🛠 Tech Stack

- **Framework**: Next.js 16.0.3 (App Router)
- **Language**: TypeScript 5.9.3
- **Styling**: Tailwind CSS 3.4.18
- **Fonts**: Google Fonts (Inter)

## Project Structure

```
thiscorp-website/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page with all sections
│   └── globals.css         # Global styles and Tailwind directives
├── components/
│   ├── Navigation.tsx      # Sticky navigation bar
│   ├── Hero.tsx           # Hero section with CTA
│   ├── Services.tsx       # Services grid (6 services)
│   ├── HowItWorks.tsx     # 4-step process flow
│   ├── Products.tsx       # Product showcases
│   ├── Features.tsx       # Feature grid + stats
│   ├── Testimonials.tsx   # Carousel with navigation
│   ├── FAQ.tsx            # Accordion FAQ section
│   ├── CTA.tsx            # Call-to-action section
│   ├── Footer.tsx         # Footer with links
│   └── Analytics.tsx      # Google Analytics component
├── public/                # Static assets (add images here)
├── tailwind.config.ts     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies

```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
cd thiscorp-website
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file (optional, for Google Analytics):
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Google Analytics ID:
```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Configure environment variables (if using Google Analytics)
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Deploy to Azure App Service

1. Build the project:
```bash
npm run build
```

2. Create Azure Web App:
```bash
az webapp create --resource-group <resource-group> --plan <app-service-plan> --name <app-name> --runtime "NODE:18-lts"
```

3. Deploy using Azure CLI or GitHub Actions

### Deploy to Netlify

1. Build command: `npm run build`
2. Publish directory: `.next`
3. Add environment variables in Netlify dashboard

## Customization

### Colors

Update colors in `tailwind.config.ts`:

```typescript
colors: {
  primary: "#00FFFF",  // Cyan accent
  background: "#000000", // Black background
  foreground: "#FFFFFF", // White text
}
```

### Content

Update content directly in component files:
- Hero text: `components/Hero.tsx`
- Services: `components/Services.tsx`
- FAQ items: `components/FAQ.tsx`
- Testimonials: `components/Testimonials.tsx`

### Images

1. Add images to the `public/` directory
2. Update component image sources:
```tsx
<Image src="/your-image.png" alt="Description" />
```

### Fonts

Current font: Inter (Google Fonts)

To change fonts, update in `app/layout.tsx`:
```tsx
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap" rel="stylesheet" />
```

## Section Overview

1. **Hero**: Large header with tagline, description, and CTA buttons
2. **Services**: Grid of 6 THISCORP services (THISPATH, THISPAY, etc.)
3. **How It Works**: 4-step process visualization
4. **Products**: Detailed product showcases (NFC Cards, Delivery, Dashboard)
5. **Features**: Key benefits grid with stats
6. **Testimonials**: Client testimonial carousel
7. **FAQ**: Accordion-style frequently asked questions
8. **CTA**: Final call-to-action with trust indicators
9. **Footer**: Links, social media, contact information

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_GA_ID` | Google Analytics tracking ID | No |

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Server-side rendering with Next.js
- Optimized fonts with `font-display: swap`
- Lazy loading images
- Minified CSS and JavaScript
- Tailwind CSS purging for smaller bundle size

## License

© 2025 THISCORP. All rights reserved.

## Support

For issues or questions:
- Email: contact@thiscorp.co
- GitHub Issues: [Create an issue](../../issues)

## Future Enhancements

- [ ] Add actual product images
- [ ] Integrate with THISCORP API for real-time data
- [ ] Add blog section
- [ ] Implement contact form
- [ ] Add more interactive animations
- [ ] Multi-language support
- [ ] Dark/light mode toggle (currently dark only)
