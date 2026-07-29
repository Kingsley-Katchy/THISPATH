# Contributing to THISCORP Website

Thank you for your interest in contributing to the THISCORP website project!

## 📋 Table of Contents

1. [Getting Started](#getting-started)
2. [Development Process](#development-process)
3. [Code Standards](#code-standards)
4. [Making Changes](#making-changes)
5. [Submitting Changes](#submitting-changes)
6. [Content Guidelines](#content-guidelines)

---

## Getting Started

### Prerequisites

Before contributing, ensure you have:
- Node.js 18+ installed
- Git configured
- Familiarity with React, Next.js, and TypeScript
- Read the [SETUP.md](SETUP.md) guide

### Setup Development Environment

```bash
# Clone the repository
git clone https://github.com/your-org/thiscorp-website.git
cd thiscorp-website

# Install dependencies
npm install

# Create environment file
cp .env.local.example .env.local

# Start development server
npm run dev
```

---

## Development Process

### 1. Create a Branch

Always work in a feature branch:

```bash
# Feature branch
git checkout -b feature/your-feature-name

# Bug fix branch
git checkout -b fix/bug-description

# Documentation update
git checkout -b docs/what-you-updated
```

### 2. Make Your Changes

- Keep changes focused and atomic
- Test your changes thoroughly
- Follow code standards (see below)
- Update documentation if needed

### 3. Test Your Changes

```bash
# Type checking
npx tsc --noEmit

# Build test
npm run build

# Visual testing
npm run dev
# Test on localhost:3000
```

### 4. Commit Your Changes

Use clear, descriptive commit messages:

```bash
git add .
git commit -m "feat: add new testimonial carousel animation"
```

**Commit Message Format:**
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting, etc.)
- `refactor:` Code refactoring
- `test:` Adding or updating tests
- `chore:` Maintenance tasks

---

## Code Standards

### TypeScript

- Use TypeScript for all new files
- Define proper types and interfaces
- Avoid `any` type unless absolutely necessary
- Use meaningful variable names

**Example:**
```typescript
// Good
interface TestimonialProps {
  quote: string;
  author: string;
  role: string;
  company: string;
}

// Avoid
const data: any = {...};
```

### React Components

- Use functional components with hooks
- Keep components focused and single-purpose
- Extract reusable logic into custom hooks
- Use proper prop types

**Example:**
```typescript
export default function MyComponent({ title, description }: MyComponentProps) {
  const [state, setState] = useState<string>("");

  return (
    <div>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}
```

### Styling with Tailwind

- Use Tailwind utility classes
- Keep classes organized (layout → spacing → colors → effects)
- Use custom utilities defined in `globals.css` when appropriate
- Maintain responsive design principles

**Example:**
```typescript
// Good - organized classes
<div className="flex items-center justify-between p-4 bg-black text-white rounded-lg hover:bg-gray-900">

// Avoid - random order
<div className="bg-black text-white hover:bg-gray-900 p-4 flex rounded-lg justify-between items-center">
```

### File Organization

```
components/
├── Navigation.tsx      # One component per file
├── Hero.tsx
└── ...

app/
├── page.tsx           # Main page
├── layout.tsx         # Root layout
└── globals.css        # Global styles
```

### Code Comments

- Comment complex logic
- Use JSDoc for functions when helpful
- Avoid obvious comments

**Example:**
```typescript
/**
 * Calculates the scroll position and updates navigation state
 * @param offset - Scroll offset in pixels
 */
function handleScroll(offset: number) {
  // Complex calculation here...
}
```

---

## Making Changes

### Adding a New Component

1. Create component file: `components/NewComponent.tsx`
2. Write component with TypeScript types
3. Add to `app/page.tsx` if needed
4. Update documentation

**Template:**
```typescript
interface NewComponentProps {
  title: string;
  description?: string;
}

export default function NewComponent({ title, description }: NewComponentProps) {
  return (
    <section className="py-24 bg-black">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </section>
  );
}
```

### Updating Content

Content changes in component files:

- **Hero text:** `components/Hero.tsx`
- **Services:** `components/Services.tsx`
- **Testimonials:** `components/Testimonials.tsx`
- **FAQ:** `components/FAQ.tsx`

### Styling Changes

1. Check if Tailwind utility exists
2. If custom style needed, add to `globals.css`:

```css
@layer utilities {
  .your-custom-class {
    /* Your styles */
  }
}
```

3. Or update `tailwind.config.ts` for theme changes

### Adding Images

1. Optimize images (use tools like TinyPNG)
2. Add to `public/` directory
3. Use Next.js Image component:

```typescript
import Image from 'next/image';

<Image
  src="/your-image.png"
  alt="Description"
  width={800}
  height={600}
  priority={false} // true for above-fold images
/>
```

---

## Submitting Changes

### 1. Update Documentation

If your changes affect:
- Features: Update README.md
- Setup: Update SETUP.md
- Requirements: Update REQUIREMENTS.md
- Version: Update CHANGELOG.md

### 2. Create Pull Request

```bash
# Push your branch
git push origin feature/your-feature-name
```

Go to GitHub and create a Pull Request with:

**Title:** Clear, descriptive title
```
feat: Add interactive product showcase carousel
```

**Description:**
```markdown
## Changes
- Added new carousel component
- Integrated with Products section
- Added navigation controls

## Testing
- Tested on Chrome, Safari, Firefox
- Verified mobile responsiveness
- Checked accessibility

## Screenshots
[Add screenshots if UI changes]

## Related Issues
Closes #123
```

### 3. Code Review

- Respond to feedback promptly
- Make requested changes
- Keep discussion professional and constructive
- Request re-review when ready

### 4. Merge

Once approved:
- Squash commits if needed
- Merge to main branch
- Delete feature branch

---

## Content Guidelines

### Writing Style

- **Clear and concise:** Avoid jargon
- **Active voice:** "We provide" not "It is provided"
- **Benefit-focused:** Explain value to users
- **Consistent tone:** Professional but approachable

### Testimonials

When adding testimonials:
- Get permission from clients
- Use real names and companies
- Keep quotes authentic
- Include role/title for credibility

### Images

- **Quality:** High resolution (min 1200px wide)
- **Format:** Use WebP when possible, fallback to PNG/JPG
- **Optimization:** Compress before adding
- **Alt text:** Always include descriptive alt text

### Accessibility

Ensure all contributions maintain accessibility:
- Proper heading hierarchy (h1 → h2 → h3)
- Alt text for images
- Sufficient color contrast
- Keyboard navigation support
- ARIA labels where needed

---

## Questions or Issues?

- **Technical questions:** Open a GitHub issue
- **General inquiries:** Email contact@thiscorp.co
- **Documentation:** Check SETUP.md and REQUIREMENTS.md

---

## Code of Conduct

### Our Standards

- Be respectful and inclusive
- Accept constructive criticism
- Focus on what's best for the project
- Show empathy toward others

### Unacceptable Behavior

- Harassment or discrimination
- Trolling or insulting comments
- Publishing private information
- Unprofessional conduct

---

## License

By contributing, you agree that your contributions will be licensed under the same license as the project.

---

**Thank you for contributing to THISCORP!** 🚀

Every contribution, no matter how small, helps make Africa's digital infrastructure better.
