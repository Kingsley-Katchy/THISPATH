# THISCORP Website - Setup Guide

Complete setup and deployment guide for the THISCORP website.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Local Development Setup](#local-development-setup)
3. [Environment Variables](#environment-variables)
4. [Development Workflow](#development-workflow)
5. [Building for Production](#building-for-production)
6. [Deployment](#deployment)
7. [Customization Guide](#customization-guide)
8. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Software

- **Node.js:** Version 18.x or higher
  - Download from [nodejs.org](https://nodejs.org/)
  - Verify installation: `node --version`

- **npm:** Version 9.x or higher (comes with Node.js)
  - Verify installation: `npm --version`

- **Git:** For version control
  - Download from [git-scm.com](https://git-scm.com/)
  - Verify installation: `git --version`

### Recommended Tools

- **VS Code:** Code editor with extensions:
  - ESLint
  - Prettier
  - Tailwind CSS IntelliSense
  - TypeScript support

- **Browser DevTools:**
  - Chrome DevTools
  - React Developer Tools extension
  - Lighthouse for performance testing

---

## Local Development Setup

### 1. Navigate to Project Directory

```bash
cd C:\Users\pokosun\Downloads\Claude Projects\THISPATH\thiscorp-website
```

Or if starting fresh:

```bash
cd path/to/your/projects
# The project already exists at thiscorp-website
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages:
- Next.js 16.0.3
- React 19.2.0
- TypeScript 5.9.3
- Tailwind CSS 3.4.18
- And all dev dependencies

**Expected output:**
```
added 175 packages, and audited 176 packages in 15s
found 0 vulnerabilities
```

### 3. Verify Installation

Check that all key files exist:

```bash
ls -la
```

You should see:
- `app/` - Next.js app directory
- `components/` - React components
- `public/` - Static assets
- `package.json` - Dependencies
- `tailwind.config.ts` - Tailwind config
- `tsconfig.json` - TypeScript config
- `README.md` - Documentation

---

## Environment Variables

### Create Environment File

```bash
cp .env.local.example .env.local
```

### Configure Variables

Edit `.env.local` and add your values:

```env
# Google Analytics (Optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Future API Endpoints (when backend is ready)
# NEXT_PUBLIC_API_URL=https://api.thiscorp.co
# NEXT_PUBLIC_API_KEY=your_api_key_here
```

### Google Analytics Setup

1. Go to [Google Analytics](https://analytics.google.com/)
2. Create a new property for THISCORP
3. Get your GA4 Measurement ID (format: G-XXXXXXXXXX)
4. Add it to `.env.local`
5. Restart dev server

**Note:** Analytics will only load if `NEXT_PUBLIC_GA_ID` is set.

---

## Development Workflow

### Start Development Server

```bash
npm run dev
```

**Output:**
```
▲ Next.js 16.0.3
- Local:    http://localhost:3000
- Network:  http://192.168.x.x:3000

✓ Ready in 1.2s
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Hot Reload

Changes to files automatically reload:
- Component files (`.tsx`)
- Stylesheets (`.css`)
- Configuration files (may need manual restart)

### Development Commands

```bash
# Start dev server
npm run dev

# Type checking
npx tsc --noEmit

# Lint code (if ESLint is configured)
npm run lint

# Format code (if Prettier is configured)
npx prettier --write .
```

---

## Building for Production

### Build the Project

```bash
npm run build
```

This will:
1. Compile TypeScript
2. Process and optimize CSS
3. Generate optimized production bundles
4. Create static and server-rendered pages

**Expected output:**
```
✓ Compiled successfully
✓ Linting and checking validity of types
✓ Collecting page data
✓ Generating static pages (10/10)
✓ Finalizing page optimization

Route (app)                Size     First Load JS
┌ ○ /                     5.2 kB          92 kB
└ ○ /_not-found           871 B           87 kB
```

### Test Production Build Locally

```bash
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) to test production build.

### Production Checklist

Before deploying:

- [ ] All placeholder content replaced
- [ ] Images optimized and uploaded to `/public`
- [ ] Environment variables configured
- [ ] Contact information updated
- [ ] Social media links verified
- [ ] Google Analytics ID added
- [ ] Build completes without errors
- [ ] Test on mobile devices
- [ ] Test on different browsers
- [ ] Run Lighthouse audit (score 90+)
- [ ] Check console for errors

---

## Deployment

### Option 1: Vercel (Recommended)

**Fastest and easiest deployment for Next.js**

#### Using Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Follow prompts:
   - Link to existing project or create new
   - Confirm settings
   - Deploy

5. For production deployment:
```bash
vercel --prod
```

#### Using Vercel Dashboard

1. Push code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/thiscorp-website.git
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Configure:
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `.next`
6. Add environment variables in dashboard
7. Click "Deploy"

**Custom Domain Setup:**
1. In Vercel dashboard, go to project settings
2. Click "Domains"
3. Add `thispath.co`
4. Follow DNS configuration instructions
5. Update your domain registrar with provided DNS records

### Option 2: Azure App Service

1. **Create Azure Web App:**
```bash
az webapp create \
  --resource-group thiscorp-rg \
  --plan thiscorp-plan \
  --name thiscorp-website \
  --runtime "NODE:18-lts"
```

2. **Configure deployment:**
```bash
az webapp deployment source config \
  --name thiscorp-website \
  --resource-group thiscorp-rg \
  --repo-url https://github.com/your-username/thiscorp-website \
  --branch main \
  --manual-integration
```

3. **Set environment variables:**
```bash
az webapp config appsettings set \
  --name thiscorp-website \
  --resource-group thiscorp-rg \
  --settings NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

4. **Configure startup:**
- Set startup command to: `npm start`
- Ensure build happens during deployment

### Option 3: Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Add environment variables
7. Deploy

### Option 4: Static Export (for static hosting)

**Note:** This limits some Next.js features but allows hosting on any static host.

1. Update `next.config.ts`:
```typescript
const nextConfig = {
  output: 'export',
};
```

2. Build:
```bash
npm run build
```

3. Upload `out/` directory to:
   - AWS S3 + CloudFront
   - GitHub Pages
   - Cloudflare Pages
   - Any static hosting provider

---

## Customization Guide

### Update Content

#### Hero Section
File: `components/Hero.tsx`

```typescript
// Change main heading
<h1>Your New Heading</h1>

// Update description
<p>Your new description text...</p>
```

#### Services
File: `components/Services.tsx`

```typescript
const services = [
  {
    icon: "🔐",
    title: "Your Service",
    description: "Your description",
    features: ["Feature 1", "Feature 2", "Feature 3"],
  },
  // Add more services...
];
```

#### Testimonials
File: `components/Testimonials.tsx`

```typescript
const testimonials = [
  {
    quote: "Your testimonial quote",
    author: "Client Name",
    role: "Job Title",
    company: "Company Name",
  },
  // Add more testimonials...
];
```

### Change Colors

File: `tailwind.config.ts`

```typescript
colors: {
  primary: "#00FFFF",    // Change accent color
  background: "#000000",  // Change background
  foreground: "#FFFFFF",  // Change text color
}
```

### Add Images

1. Add images to `public/` directory:
```
public/
  ├── logo.svg
  ├── hero-image.png
  ├── product-1.jpg
  └── ...
```

2. Use in components:
```typescript
import Image from 'next/image';

<Image
  src="/logo.svg"
  alt="THISCORP Logo"
  width={200}
  height={50}
/>
```

### Change Fonts

File: `app/layout.tsx`

```typescript
// Replace Google Fonts link
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap" rel="stylesheet" />
```

File: `app/globals.css`

```css
body {
  font-family: 'YourFont', system-ui, sans-serif;
}
```

### Add New Section

1. Create component file:
```bash
touch components/NewSection.tsx
```

2. Write component:
```typescript
export default function NewSection() {
  return (
    <section id="new-section" className="py-24 bg-black">
      {/* Your content */}
    </section>
  );
}
```

3. Import in `app/page.tsx`:
```typescript
import NewSection from "@/components/NewSection";

export default function Home() {
  return (
    <main>
      {/* Other sections */}
      <NewSection />
    </main>
  );
}
```

---

## Troubleshooting

### Common Issues

#### Port Already in Use

**Error:** `Port 3000 is already in use`

**Solution:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <process_id> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9

# Or use a different port
PORT=3001 npm run dev
```

#### Build Fails

**Error:** `Type errors` or `Build failed`

**Solution:**
```bash
# Clean and reinstall
rm -rf node_modules .next
npm install
npm run build
```

#### Tailwind Styles Not Loading

**Solution:**
1. Check `tailwind.config.ts` content paths
2. Restart dev server
3. Clear browser cache
4. Verify PostCSS configuration

#### Environment Variables Not Working

**Solution:**
1. Variables must start with `NEXT_PUBLIC_` for client-side
2. Restart dev server after changing `.env.local`
3. Check variable is not undefined: `console.log(process.env.NEXT_PUBLIC_GA_ID)`

### Getting Help

- Check documentation: `README.md`, `REQUIREMENTS.md`
- Review error messages in console
- Check Next.js docs: [nextjs.org/docs](https://nextjs.org/docs)
- Check Tailwind docs: [tailwindcss.com/docs](https://tailwindcss.com/docs)
- Contact: contact@thiscorp.co

---

## Maintenance

### Regular Updates

```bash
# Check for outdated packages
npm outdated

# Update all packages to latest (be careful)
npm update

# Update specific package
npm install package-name@latest
```

### Backup

1. **Code:** Use Git for version control
```bash
git add .
git commit -m "Backup: $(date)"
git push
```

2. **Database/CMS:** (when implemented)
   - Regular automated backups
   - Test restore procedures

3. **Environment Variables:**
   - Keep secure backup of `.env.local`
   - Use secret management service

### Monitoring

- Google Analytics: Track user behavior
- Error tracking: Implement Sentry or similar
- Uptime monitoring: UptimeRobot, Pingdom
- Performance: Lighthouse CI, Web Vitals

---

**Document Version:** 1.0
**Last Updated:** 2025-01-14
**Next Review:** As needed for updates
