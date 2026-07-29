---
name: responsive-ui
description: 'Ensure UI is responsive and user-friendly across all devices. Use when: building layouts, reviewing mobile/desktop experience, fixing responsiveness issues, adapting components for different screen sizes. Includes breakpoint strategy, component patterns, testing checklist.'
argument-hint: 'Component name or feature to make responsive (optional)'
user-invocable: true
---

# Responsive UI Design Workflow

## When to Use

- **Building new components** or pages in React/Next.js
- **Reviewing layouts** for mobile, tablet, and desktop compatibility
- **Fixing responsive design issues** (broken on mobile, text overflow, etc.)
- **Adapting existing components** for different screen sizes
- **Validating dark mode** appearance across devices
- **Ensuring accessibility** on touch devices vs. mouse input

## Core Principles

1. **Mobile-First Approach**: Design for small screens first, then enhance with `md:`, `lg:` classes
2. **Consistent Breakpoints**: Use Tailwind CSS standard breakpoints (sm: 640px, md: 768px, lg: 1024px)
3. **Dark Mode Support**: Always include `dark:` prefix for colors, backgrounds, and borders
4. **Touch-Friendly**: Buttons/interactive elements minimum 44px height on mobile
5. **Readable Text**: Font sizes scale appropriately (`text-sm md:text-base lg:text-lg`)
6. **Adaptive Spacing**: Padding/margins adjust between breakpoints (`px-4 md:px-8`)

## Step-by-Step Procedure

### 1. Plan Layout Structure

Before coding, sketch responsive behavior:

```
Mobile (< 640px):  Stack vertically
Tablet (640-1024px): Two columns or adjusted spacing
Desktop (1024px+): Full layout with sidebars, multi-column grids
```

**Questions to answer:**
- Should elements stack vertically on mobile?
- Which content should hide/show at each breakpoint?
- How do navigation, sidebar, content adjust?

### 2. Build Mobile Layout First

Write base styles for mobile (no breakpoint prefix):

```tsx
// Mobile-first: single column, full width
<div className="flex flex-col gap-4 px-4 py-2">
  <h1 className="text-2xl font-bold">Title</h1>
  <p className="text-sm">Description</p>
  <button className="w-full py-2 px-4">Action</button>
</div>
```

**Checklist:**
- [ ] Text is readable at small sizes
- [ ] Touch targets are 44px minimum
- [ ] No horizontal scroll overflow
- [ ] Images/cards stack vertically
- [ ] Forms are full-width and easy to interact with

### 3. Add Responsive Variants for Larger Screens

Layer breakpoint-prefixed classes progressively:

```tsx
// Add responsive variants
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Cards will stack on mobile, 2 cols on tablet, 3 cols on desktop */}
</div>

<h1 className="text-2xl md:text-3xl lg:text-4xl">Responsive Title</h1>

<button className="w-full md:w-auto px-6 py-2">Button</button>

<div className="flex flex-col md:flex-row gap-4 md:gap-8">
  {/* Stack on mobile, side-by-side on desktop */}
</div>
```

**Patterns to reuse:**
- `flex-col md:flex-row` — Vertical on mobile, horizontal on desktop
- `hidden md:block` — Hide on mobile, show on desktop
- `w-full md:w-auto` — Full width on mobile, auto on desktop
- `px-4 md:px-8` — Smaller padding mobile, larger on desktop
- `text-sm md:text-base` — Smaller text mobile, larger on desktop

### 4. Implement Dark Mode Support

Add `dark:` prefix to ALL color, background, and border utilities:

```tsx
<div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
  <p className="text-gray-900 dark:text-white">Content</p>
  <p className="text-gray-600 dark:text-gray-400">Secondary text</p>
</div>
```

**Color hierarchy for dark mode:**
- Primary text: `text-gray-900` + `dark:text-white`
- Secondary text: `text-gray-600` + `dark:text-gray-400`
- Backgrounds: `bg-white` + `dark:bg-gray-900`
- Borders: `border-gray-200` + `dark:border-gray-800`
- Hover states: `hover:bg-gray-100` + `dark:hover:bg-gray-800`

### 5. Handle Navigation & Sidebars

On mobile: Use collapsible hamburger menu or bottom navigation
On desktop: Fixed sidebar or top navigation

```tsx
// Mobile hamburger menu with state
const [sidebarOpen, setSidebarOpen] = useState(false);

<button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden">
  {/* Hamburger icon */}
</button>

<aside className={`fixed md:relative w-24 h-screen z-40 ${sidebarOpen ? 'block' : 'hidden md:block'}`}>
  {/* Navigation items */}
</aside>

{/* Mobile overlay */}
{sidebarOpen && <div className="fixed inset-0 bg-black/50 md:hidden" />}
```

### 6. Test Across Devices & Viewports

Use [TESTING_CHECKLIST](./references/testing-checklist.md) to validate:

- [ ] **Mobile (320px-480px)**: iPhone SE, small phones
- [ ] **Mobile (480px-640px)**: Large phones (iPhone 12/13 Pro Max)
- [ ] **Tablet (768px)**: iPad, tablets
- [ ] **Desktop (1024px+)**: Standard desktop screens
- [ ] **Ultra-wide (1440px+)**: Large monitors
- [ ] **Touch devices**: Test with touch interactions, not mouse
- [ ] **Dark mode**: Toggle theme and verify colors/readability
- [ ] **Zoom levels**: Test at 125%, 150% zoom on desktop
- [ ] **Slow network**: Use DevTools throttling to test load times

**Quick Desktop Browser Testing:**
1. Open DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Select different device presets (iPhone 12, iPad, etc.)
4. Test at sm: 640px, md: 768px, lg: 1024px breakpoints
5. Rotate to landscape mode on mobile devices
6. Test dark mode toggle

### 7. Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| Text overflow on mobile | Use `truncate`, `text-xs md:text-sm`, or `break-words` |
| Buttons too small to tap | Ensure `py-2 px-4` minimum (44px height on mobile) |
| Content overlaps sidebar | Use `fixed md:relative` positioning with proper z-index |
| Grid too cramped on mobile | Change `grid-cols-2 md:grid-cols-3` to `grid-cols-1 md:grid-cols-2` |
| Dark mode looks wrong | Add `dark:` prefix to ALL color classes (not just text) |
| Horizontal scroll on mobile | Remove fixed widths, use max-width with responsive padding |
| Images stretch awkwardly | Use `object-cover` + fixed aspect ratios, or `max-w-full h-auto` |

### 8. Validate & Ship

Before marking complete:

```tsx
// ✅ DO: Mobile-first with responsive variants
<div className="text-sm md:text-base lg:text-lg text-gray-900 dark:text-white bg-white dark:bg-gray-900 px-4 md:px-8">
  Content
</div>

// ❌ DON'T: Desktop-first, missing dark mode
<div className="text-lg text-black bg-white px-8">
  Content (breaks on mobile, light theme only)
</div>

// ❌ DON'T: Inconsistent breakpoints
<div className="md:grid lg:gap-4"> {/* Missing sm: variant, inconsistent gap */}
```

**Final Checklist:**
- [ ] Mobile layout works without horizontal scroll
- [ ] All breakpoints (md:, lg:) are applied consistently
- [ ] Dark mode has `dark:` prefixes throughout
- [ ] Text is readable at all sizes
- [ ] Touch targets are 44px minimum
- [ ] Navigation is accessible on mobile (hamburger/bottom nav)
- [ ] Components tested on 3+ device sizes
- [ ] No console errors or warnings
- [ ] Accessibility features preserved (alt text, ARIA labels)

## Component Template

Use this as a starting point for new responsive components:

```tsx
'use client';

import { useState } from 'react';

export default function ComponentName() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header - responsive layout */}
      <header className="px-4 md:px-8 py-4 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Title</h1>
          
          {/* Mobile menu toggle */}
          <button className="md:hidden text-gray-900 dark:text-white">
            Menu
          </button>
        </div>
      </header>

      {/* Main content - grid responsive */}
      <main className="px-4 md:px-8 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {/* Cards stack vertically on mobile, 2 cols on tablet, 3 on desktop */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 md:p-6 shadow">
              <h2 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white mb-2">Card Title</h2>
              <p className="text-sm md:text-base text-gray-600 dark:text-gray-400">Card content</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
```

## References

- [Testing Checklist](./references/testing-checklist.md) — Detailed testing procedures
- [Tailwind Breakpoints](https://tailwindcss.com/docs/responsive-design) — Official docs
- [Dark Mode Guide](https://tailwindcss.com/docs/dark-mode) — Tailwind dark mode setup
- [THISCORP Project](../../) — Real-world examples in dashboard, nfc-cards, pages components

## Related Skills

After ensuring responsiveness, consider:
- **Accessibility**: ARIA labels, keyboard navigation, screen reader support
- **Performance**: Image optimization, lazy loading, bundle size
- **Interactions**: Smooth transitions, hover states, animations

---

**Last Updated**: May 2026  
**Used By**: THISCORP Website (Link in Bio SaaS Platform)
