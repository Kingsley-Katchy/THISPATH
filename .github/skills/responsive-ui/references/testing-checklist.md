# Responsive UI Testing Checklist

Use this detailed checklist when testing components across different devices and screen sizes.

## Device Testing Matrix

### Mobile Devices (Portrait)
- [ ] iPhone SE (375px width)
- [ ] iPhone 12/13 (390px width)
- [ ] iPhone 12/13 Pro Max (428px width)
- [ ] Android Small (360px width)
- [ ] Android Large (412px width)

### Mobile Devices (Landscape)
- [ ] iPhone SE landscape (667px height)
- [ ] Tablet landscape (1024px+ width)
- [ ] Verify no rotation-related bugs

### Tablets
- [ ] iPad (768px width)
- [ ] iPad Pro (1024px+ width)
- [ ] Verify md: breakpoint behaviors

### Desktop
- [ ] Standard Desktop (1024px width)
- [ ] Large Monitor (1440px+ width)
- [ ] Ultra-wide (1920px+ width)

## Layout Testing

### Navigation
- [ ] Mobile: Hamburger menu visible and functional
- [ ] Mobile: Menu toggle animates smoothly
- [ ] Mobile: Menu overlay exists (semi-transparent background)
- [ ] Tablet/Desktop: Hamburger hidden, full navigation visible
- [ ] Mobile: Swipe/touch interactions work
- [ ] No overlap with page content when menu is open

### Content Containers
- [ ] No horizontal scroll on any device
- [ ] Content fits within viewport width
- [ ] Padding/margins appropriate for screen size
- [ ] `max-w-6xl` or similar max-width applied
- [ ] `mx-auto` centers content properly
- [ ] Breakpoint transitions are smooth (no layout jumps at md: 768px)

### Grids & Columns
- [ ] **Mobile**: Grid items stack in single column (grid-cols-1)
- [ ] **Tablet**: Grid shows 2 columns (md:grid-cols-2)
- [ ] **Desktop**: Grid shows 3+ columns (lg:grid-cols-3)
- [ ] **Gap spacing**: Consistent `gap-4 md:gap-6` or similar
- [ ] No cramping or overflow in any configuration

### Sidebars (if present)
- [ ] **Mobile**: Fixed position, slides in from left
- [ ] **Mobile**: Z-index (z-40+) places sidebar above content
- [ ] **Tablet/Desktop**: Converts to relative positioning (md:relative)
- [ ] **Overlay**: Dark semi-transparent background (bg-black/50) appears on mobile
- [ ] **Overlay**: Clicking overlay closes menu

## Typography Testing

### Font Sizes
- [ ] **Headings (h1)**: `text-2xl md:text-3xl lg:text-4xl` progression works
- [ ] **Body text**: `text-sm md:text-base` is readable
- [ ] **Labels**: `text-xs md:text-sm` sufficient for small text
- [ ] No text too small to read (min 12px on mobile, 14px on desktop)

### Text Truncation & Wrapping
- [ ] Long titles: Use `truncate` or `line-clamp-2` appropriately
- [ ] Long URLs: Break cleanly with `break-words` or `break-all`
- [ ] Email addresses: Fit within container width
- [ ] No text overflow outside containers

### Line Length
- [ ] Paragraph text: Line length appropriate for readability (40-80 chars)
- [ ] Not overly wide (>100 chars) on large screens
- [ ] Lists/menu items fit on single lines where possible

## Color & Dark Mode Testing

### Light Mode
- [ ] Backgrounds are `bg-white` or light shades
- [ ] Text is readable (`text-gray-900` on light background)
- [ ] Borders visible (`border-gray-200`)
- [ ] Hover states have visible feedback

### Dark Mode
- [ ] All color classes have `dark:` prefix
- [ ] Backgrounds: `bg-white dark:bg-gray-900`
- [ ] Text: `text-gray-900 dark:text-white`
- [ ] Secondary text: `text-gray-600 dark:text-gray-400`
- [ ] Borders: `border-gray-200 dark:border-gray-800`
- [ ] Hover states: `hover:bg-gray-100 dark:hover:bg-gray-800`
- [ ] Icons/SVGs have proper color contrast in dark mode
- [ ] No white text on light backgrounds in dark mode
- [ ] Test theme toggle functionality

### Contrast
- [ ] Text passes WCAG AA contrast requirements (4.5:1 for normal text)
- [ ] Buttons have sufficient contrast with background
- [ ] Links are distinguishable from regular text
- [ ] Verified with browser DevTools accessibility inspector

## Interactive Elements

### Buttons
- [ ] Minimum size: 44px height on mobile (py-2 px-4 = ~40px, acceptable)
- [ ] Hover state visible and responsive
- [ ] Active/pressed state clear
- [ ] Disabled state visually distinct
- [ ] Touch target area sufficient on mobile
- [ ] Feedback immediate (no 200ms+ delay)

### Forms
- [ ] Input fields full-width on mobile (w-full)
- [ ] Input fields appropriately sized on desktop
- [ ] Labels positioned above inputs on mobile
- [ ] Labels aligned/beside inputs on desktop
- [ ] Focus state visible (ring-2 ring-blue-500)
- [ ] Placeholder text visible with sufficient contrast
- [ ] Error messages display clearly

### Links
- [ ] Underlined or visually distinct from regular text
- [ ] Hover state shows visual feedback
- [ ] Focus state visible (outline or ring)
- [ ] Touch target sufficient on mobile

## Image & Media Testing

### Images
- [ ] Responsive: `max-w-full h-auto` to prevent overflow
- [ ] Aspect ratio maintained (no squishing/stretching)
- [ ] `object-cover` behaves correctly for backgrounds
- [ ] Lazy loading doesn't cause layout shift
- [ ] Alt text present and descriptive
- [ ] No blurriness or pixelation

### Videos/Embeds
- [ ] Embed containers responsive (16:9 aspect ratio maintained)
- [ ] No overflow on mobile
- [ ] Controls accessible on touch devices
- [ ] Plays smoothly at various network speeds

## Spacing & Padding Testing

### Padding
- [ ] Mobile: `px-4 py-2` applied to main containers
- [ ] Desktop: `px-8 py-6` or similar for larger screens
- [ ] Transition between breakpoints smooth
- [ ] No cramping on mobile, no excessive whitespace on desktop

### Margins
- [ ] Between sections: `mb-8 md:mb-12` progression
- [ ] Between elements: `gap-4 md:gap-6` consistent
- [ ] No excessive gaps on mobile (respect smaller screens)

### Safe Areas (for notched phones)
- [ ] Content doesn't extend under notch on devices with notches
- [ ] Top bar buttons accessible on all phones
- [ ] Bottom navigation accessible above home indicator

## Touch & Interaction Testing

### Mobile-Specific
- [ ] Hamburger menu easy to tap (44px minimum)
- [ ] Links/buttons not cramped together (min 8px spacing)
- [ ] Scrolling smooth, no jank/lag
- [ ] Swipe interactions work if implemented
- [ ] Double-tap zoom still works (unless disabled intentionally)

### Hover States
- [ ] Desktop: Hover states show on mouse hover
- [ ] Mobile: Tap/click states show (focus state)
- [ ] No :hover styles break on touch devices

### Scroll Behavior
- [ ] Fixed headers stay in place while scrolling
- [ ] Sticky sidebars work on all devices
- [ ] Infinite scroll (if used) doesn't cause performance issues
- [ ] Scroll position maintained when navigating back

## Performance Testing

### Loading
- [ ] Page loads within 3 seconds on 4G (mobile)
- [ ] Images lazy-load without blocking interactions
- [ ] No blocking JavaScript on initial render
- [ ] Smooth animations (60fps) on mobile

### Responsiveness
- [ ] Layout shift (CLS) minimal during load
- [ ] No janky reflows when content loads
- [ ] Animations/transitions smooth on mobile (not choppy)

## Browser Compatibility

### Mobile Browsers
- [ ] iOS Safari (current version)
- [ ] iOS Safari (previous version)
- [ ] Chrome Mobile (current version)
- [ ] Firefox Mobile (if supported)
- [ ] Samsung Internet (if needed)

### Desktop Browsers
- [ ] Chrome (current + previous version)
- [ ] Firefox (current + previous version)
- [ ] Safari (current + previous version)
- [ ] Edge (current + previous version)

## Accessibility Verification

### Keyboard Navigation
- [ ] Tab key navigates all interactive elements
- [ ] Tab order is logical
- [ ] No keyboard traps
- [ ] Shift+Tab goes backward
- [ ] Focus state clearly visible

### Screen Reader
- [ ] Skip links present and functional
- [ ] Headings properly marked (h1, h2, h3)
- [ ] Images have alt text
- [ ] Form labels associated with inputs
- [ ] Dynamic content updates announced

### Visual
- [ ] Sufficient color contrast (WCAG AA minimum)
- [ ] Content not dependent on color alone
- [ ] Text size adjustable (browser zoom works)
- [ ] No seizure-inducing animations (no >3 flashes/sec)

## Sign-Off Checklist

Before marking component as responsive-ready:

- [ ] **Layout**: Works on all specified breakpoints
- [ ] **Mobile**: No horizontal scroll, proper touch targets
- [ ] **Tablet**: Smooth transition from mobile to desktop
- [ ] **Desktop**: Proper use of available space
- [ ] **Dark Mode**: All colors have `dark:` variants
- [ ] **Typography**: Readable at all sizes
- [ ] **Interaction**: Buttons, links, forms work on touch + mouse
- [ ] **Performance**: Quick to load and smooth animations
- [ ] **Accessibility**: Keyboard navigation and screen readers work
- [ ] **Browser Tested**: Chrome, Firefox, Safari verified
- [ ] **Cross-Device**: At least 3 physical devices tested
- [ ] **No Console Errors**: DevTools shows no warnings/errors

---

**Usage**: Copy sections relevant to your component and check items as you test. Keep this checklist open while testing on multiple devices.
