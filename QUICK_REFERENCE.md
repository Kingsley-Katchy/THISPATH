# THISCORP Website - Quick Reference

Fast reference guide for common tasks and information.

## 🚀 Quick Commands

```bash
# Development
npm run dev              # Start dev server (http://localhost:3000)
npm run build            # Build for production
npm start                # Run production build
npm install              # Install dependencies

# Cleanup
rm -rf node_modules .next   # Clean install
npm install
```

## 📂 File Locations

| What | Where |
|------|-------|
| Hero text | `components/Hero.tsx` |
| Services | `components/Services.tsx` |
| Products | `components/Products.tsx` |
| Testimonials | `components/Testimonials.tsx` |
| FAQ | `components/FAQ.tsx` |
| Colors | `tailwind.config.ts` |
| Global styles | `app/globals.css` |
| Environment vars | `.env.local` |

## 🎨 Brand Colors

```javascript
Black:   #000000    // Background
White:   #FFFFFF    // Text
Cyan:    #00FFFF    // Accent/CTAs
```

## 📝 Common Tasks

### Update Hero Section

**File:** `components/Hero.tsx`

```typescript
// Line ~25: Main heading
<h1>Your New Heading</h1>

// Line ~32: Description
<p>Your new description...</p>
```

### Add New Service

**File:** `components/Services.tsx`

```typescript
// Add to services array (~6)
{
  icon: "🎯",
  title: "NEW SERVICE",
  description: "Service description...",
  features: ["Feature 1", "Feature 2", "Feature 3"],
}
```

### Add Testimonial

**File:** `components/Testimonials.tsx`

```typescript
// Add to testimonials array (~8)
{
  quote: "Your testimonial quote...",
  author: "Client Name",
  role: "Job Title",
  company: "Company Name",
}
```

### Add FAQ

**File:** `components/FAQ.tsx`

```typescript
// Add to faqs array (~9)
{
  question: "Your question?",
  answer: "Your detailed answer...",
}
```

### Change Colors

**File:** `tailwind.config.ts`

```typescript
colors: {
  primary: "#00FFFF",    // Change this
  background: "#000000",
  foreground: "#FFFFFF",
}
```

### Add Image

1. Add to `public/` folder: `public/my-image.png`
2. Use in component:

```typescript
import Image from 'next/image';

<Image
  src="/my-image.png"
  alt="Description"
  width={800}
  height={600}
/>
```

## 🌐 URLs & Links

| What | URL |
|------|-----|
| Dev server | http://localhost:3000 |
| Email | contact@thiscorp.co |
| LinkedIn | linkedin.com/company/thiscorp |
| Twitter | twitter.com/thiscorp |

## 📦 Package Versions

```json
{
  "next": "^16.0.3",
  "react": "^19.2.0",
  "typescript": "^5.9.3",
  "tailwindcss": "^3.4.18"
}
```

## 🔧 Environment Variables

**File:** `.env.local`

```env
# Google Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Future API (when ready)
# NEXT_PUBLIC_API_URL=https://api.thiscorp.co
```

## 📐 Responsive Breakpoints

```javascript
Mobile:   < 768px
Tablet:   768px - 1024px
Desktop:  > 1024px
```

Tailwind prefixes:
- `sm:` - 640px and up
- `md:` - 768px and up
- `lg:` - 1024px and up
- `xl:` - 1280px and up

## 🎯 Component Props

### Navigation
No props - self-contained

### Hero
No props - content hardcoded

### Services
No props - services array in component

### Testimonials
No props - testimonials array in component

### FAQ
No props - FAQs array in component

## 🛠 Troubleshooting

| Problem | Solution |
|---------|----------|
| Port in use | `taskkill /PID <pid> /F` or use different port |
| Build fails | `rm -rf .next && npm run build` |
| Styles not loading | Restart dev server, clear cache |
| Type errors | `npx tsc --noEmit` to check |

## 📊 Performance Targets

- Lighthouse score: 90+
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Total page size: < 1MB

## 🚢 Deployment

### Vercel (Recommended)
```bash
vercel
# Or: vercel --prod
```

### Manual Build
```bash
npm run build
npm start
```

## 📋 Pre-Deployment Checklist

- [ ] All content updated
- [ ] Images optimized
- [ ] Environment variables set
- [ ] Test on mobile
- [ ] Test on different browsers
- [ ] Build successful
- [ ] Lighthouse audit passed

## 🔗 Important Files

```
thiscorp-website/
├── README.md              # Overview
├── SETUP.md              # Full setup guide
├── REQUIREMENTS.md       # Project specs
├── CHANGELOG.md          # Version history
├── CONTRIBUTING.md       # Contribution guide
├── QUICK_REFERENCE.md    # This file
├── .env.local.example    # Env template
└── package.json          # Dependencies
```

## 💡 Tips

1. **Always test locally** before deploying
2. **Commit often** with clear messages
3. **Optimize images** before adding
4. **Check mobile** responsiveness
5. **Use semantic HTML** for SEO
6. **Keep components small** and focused
7. **Document changes** in CHANGELOG.md

## 📞 Support

- **Email:** contact@thiscorp.co
- **Docs:** Check SETUP.md for detailed guides
- **Issues:** Create GitHub issue

---

**Last Updated:** 2025-01-14
**Version:** 1.0.0
