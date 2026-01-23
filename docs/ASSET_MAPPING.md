# Asset Mapping Documentation

This document provides a comprehensive mapping of all design assets extracted from Figma and their usage within the application.

## Table of Contents

1. [Design Tokens](#design-tokens)
2. [Color Palette](#color-palette)
3. [Typography System](#typography-system)
4. [Spacing System](#spacing-system)
5. [Border Radius](#border-radius)
6. [Images](#images)
7. [Icons](#icons)
8. [Usage Guidelines](#usage-guidelines)

---

## Design Tokens

All design tokens have been extracted from Figma and configured in `tailwind.config.js`. These tokens ensure consistency across the application and make it easy to maintain and update the design system.

### Configuration Location

- **File**: `tailwind.config.js`
- **Documentation**: This file (ASSET_MAPPING.md)

---

## Color Palette

### Primary Colors - Teal

The teal palette is used for primary branding, primary actions, and key UI elements.

| Shade | Hex Code | Tailwind Class | Usage |
|-------|----------|----------------|-------|
| 50    | #f0fdfa  | `bg-teal-50` | Light backgrounds, hover states |
| 100   | #ccfbf1  | `bg-teal-100` | Subtle backgrounds |
| 200   | #99f6e4  | `bg-teal-200` | Muted states |
| 300   | #5eead4  | `bg-teal-300` | Disabled states |
| 400   | #2dd4bf  | `bg-teal-400` | Primary light variant |
| 500   | #14b8a6  | `bg-teal-500` | Base teal |
| 600   | #0d9488  | `bg-teal-600` | **Primary brand color** |
| 700   | #0f766e  | `bg-teal-700` | Primary dark variant |
| 800   | #115e59  | `bg-teal-800` | Darker states |
| 900   | #134e4a  | `bg-teal-900` | Darkest states |

### Accent Colors - Yellow

The yellow palette is used for accent elements, highlights, and calls-to-action.

| Shade | Hex Code | Tailwind Class | Usage |
|-------|----------|----------------|-------|
| 50    | #fefce8  | `bg-yellow-50` | Light backgrounds |
| 100   | #fef9c3  | `bg-yellow-100` | Subtle highlights |
| 200   | #fef08a  | `bg-yellow-200` | Muted accents |
| 300   | #fde047  | `bg-yellow-300` | Accent light variant |
| 400   | #facc15  | `bg-yellow-400` | **Primary accent color** |
| 500   | #eab308  | `bg-yellow-500` | Base yellow |
| 600   | #ca8a04  | `bg-yellow-600` | Accent dark variant |
| 700   | #a16207  | `bg-yellow-700` | Darker accents |
| 800   | #854d0e  | `bg-yellow-800` | Very dark |
| 900   | #713f12  | `bg-yellow-900` | Darkest |

### Semantic Colors

| Color | Value | Tailwind Class | Usage |
|-------|-------|----------------|-------|
| Primary | #0d9488 (Teal-600) | `bg-primary`, `text-primary` | Main brand actions, links |
| Primary Light | #2dd4bf (Teal-400) | `bg-primary-light` | Hover states, highlights |
| Primary Dark | #0f766e (Teal-700) | `bg-primary-dark` | Active states, pressed |
| Accent | #facc15 (Yellow-400) | `bg-accent`, `text-accent` | CTAs, highlights |
| Accent Light | #fde047 (Yellow-300) | `bg-accent-light` | Light accents |
| Accent Dark | #ca8a04 (Yellow-600) | `bg-accent-dark` | Dark accents |

### Neutral Colors

| Shade | Hex Code | Tailwind Class | Usage |
|-------|----------|----------------|-------|
| 50    | #fafafa  | `bg-neutral-50` | Light backgrounds |
| 100   | #f5f5f5  | `bg-neutral-100` | Cards, containers |
| 200   | #e5e5e5  | `bg-neutral-200` | Borders, dividers |
| 300   | #d4d4d4  | `bg-neutral-300` | Subtle borders |
| 400   | #a3a3a3  | `bg-neutral-400` | Disabled text |
| 500   | #737373  | `bg-neutral-500` | Secondary text |
| 600   | #525252  | `bg-neutral-600` | Body text |
| 700   | #404040  | `bg-neutral-700` | Dark text |
| 800   | #262626  | `bg-neutral-800` | Headings |
| 900   | #171717  | `bg-neutral-900` | Darkest text |

---

## Typography System

### Font Families

| Name | Font Stack | Tailwind Class | Usage |
|------|------------|----------------|-------|
| Sans | Inter, system-ui, -apple-system, sans-serif | `font-sans` | Body text, UI elements |
| Heading | Inter, system-ui, sans-serif | `font-heading` | Headings, titles |
| Body | Inter, system-ui, sans-serif | `font-body` | Paragraphs, content |

### Font Sizes

All font sizes include optimized line heights for readability.

| Size | Value | Line Height | Tailwind Class | Usage |
|------|-------|-------------|----------------|-------|
| XS | 12px (0.75rem) | 16px (1rem) | `text-xs` | Fine print, labels |
| SM | 14px (0.875rem) | 20px (1.25rem) | `text-sm` | Small text, captions |
| Base | 16px (1rem) | 24px (1.5rem) | `text-base` | Body text |
| LG | 18px (1.125rem) | 28px (1.75rem) | `text-lg` | Large body text |
| XL | 20px (1.25rem) | 28px (1.75rem) | `text-xl` | Subheadings |
| 2XL | 24px (1.5rem) | 32px (2rem) | `text-2xl` | Section titles |
| 3XL | 30px (1.875rem) | 36px (2.25rem) | `text-3xl` | Page titles |
| 4XL | 36px (2.25rem) | 40px (2.5rem) | `text-4xl` | Large headings |
| 5XL | 48px (3rem) | 48px (1) | `text-5xl` | Hero headings |
| 6XL | 60px (3.75rem) | 60px (1) | `text-6xl` | Extra large |
| 7XL | 72px (4.5rem) | 72px (1) | `text-7xl` | Display text |

### Font Weights

| Weight | Value | Tailwind Class | Usage |
|--------|-------|----------------|-------|
| Light | 300 | `font-light` | Subtle text |
| Normal | 400 | `font-normal` | Body text |
| Medium | 500 | `font-medium` | Emphasized text |
| Semibold | 600 | `font-semibold` | Subheadings |
| Bold | 700 | `font-bold` | Headings |
| Extrabold | 800 | `font-extrabold` | Strong emphasis |

### Line Heights

| Name | Value | Tailwind Class | Usage |
|------|-------|----------------|-------|
| None | 1 | `leading-none` | Tight spacing |
| Tight | 1.25 | `leading-tight` | Headings |
| Snug | 1.375 | `leading-snug` | Compact text |
| Normal | 1.5 | `leading-normal` | Body text |
| Relaxed | 1.625 | `leading-relaxed` | Comfortable reading |
| Loose | 2 | `leading-loose` | Spacious text |

---

## Spacing System

The spacing system uses a consistent scale based on 4px increments (0.25rem).

### Common Spacing Values

| Name | Value | Tailwind Class | Usage |
|------|-------|----------------|-------|
| 0 | 0px | `p-0`, `m-0` | No spacing |
| px | 1px | `p-px`, `m-px` | Hairline borders |
| 1 | 4px (0.25rem) | `p-1`, `m-1` | Tiny spacing |
| 2 | 8px (0.5rem) | `p-2`, `m-2` | Extra small |
| 3 | 12px (0.75rem) | `p-3`, `m-3` | Small |
| 4 | 16px (1rem) | `p-4`, `m-4` | **Base spacing** |
| 5 | 20px (1.25rem) | `p-5`, `m-5` | Medium-small |
| 6 | 24px (1.5rem) | `p-6`, `m-6` | Medium |
| 8 | 32px (2rem) | `p-8`, `m-8` | Large |
| 10 | 40px (2.5rem) | `p-10`, `m-10` | Extra large |
| 12 | 48px (3rem) | `p-12`, `m-12` | 2X large |
| 16 | 64px (4rem) | `p-16`, `m-16` | 3X large |
| 20 | 80px (5rem) | `p-20`, `m-20` | Section spacing |
| 24 | 96px (6rem) | `p-24`, `m-24` | Large sections |

*Note: Full spacing scale from 0-96 is available in tailwind.config.js*

---

## Border Radius

Consistent border radius values for UI elements.

| Name | Value | Tailwind Class | Usage |
|------|-------|----------------|-------|
| None | 0px | `rounded-none` | Sharp corners |
| SM | 4px (0.25rem) | `rounded-sm` | Subtle rounding |
| Default | 6px (0.375rem) | `rounded` | Default elements |
| MD | 8px (0.5rem) | `rounded-md` | Buttons, inputs |
| LG | 12px (0.75rem) | `rounded-lg` | Cards, containers |
| XL | 16px (1rem) | `rounded-xl` | Large cards |
| 2XL | 24px (1.5rem) | `rounded-2xl` | Hero sections |
| 3XL | 32px (2rem) | `rounded-3xl` | Extra large containers |
| Full | 9999px | `rounded-full` | Circles, pills |

---

## Images

All images have been extracted from Figma and organized in the `public/assets/images/` directory.

### Image Inventory

| Category | Count | Location |
|----------|-------|----------|
| Logos | 2 | `public/assets/images/` |
| Screenshots | 12 | `public/assets/images/` |
| Backgrounds | 3 | `public/assets/images/` |
| Product Images | 8 | `public/assets/images/` |
| **Total** | **25** | - |

### Key Images

#### Logos

| File Name | Description | Usage |
|-----------|-------------|-------|
| `document_page_1_yes_digitech___homepage_nav_bar_logo_fill_0.png` | Navigation logo | Header/Navbar |
| `document_page_1_yes_digitech___homepage___revision_1_logo_fill_0.png` | Main logo | Hero section, footer |

#### Product/Service Images

| File Name | Description | Recommended Usage |
|-----------|-------------|-------------------|
| `document_page_1_yes_digitech___homepage___revision_1_rectangle_13_fill_0.png` | Service image 1 | Services section |
| `document_page_1_yes_digitech___homepage___revision_1_rectangle_14_fill_0.png` | Service image 2 | Services section |
| `document_page_1_yes_digitech___homepage___revision_1_rectangle_15_fill_0.png` | Service image 3 | Services section |
| `document_page_1_yes_digitech___homepage___revision_1_rectangle_16_fill_0.png` | Service image 4 | Services section |

#### Screenshots

Screenshots are available for various sections and can be used for showcasing the product or service demonstrations.

### Image Usage in Code

```jsx
// Example: Using logo in header
<img 
  src="/assets/images/document_page_1_yes_digitech___homepage_nav_bar_logo_fill_0.png" 
  alt="YesDigitech Logo"
  className="h-10 w-auto"
/>

// Example: Using service images
<img 
  src="/assets/images/document_page_1_yes_digitech___homepage___revision_1_rectangle_13_fill_0.png" 
  alt="Service 1"
  className="w-full h-auto rounded-lg"
/>
```

---

## Icons

Icon assets are located in `public/assets/icons/`. This directory is ready for SVG icons to be added.

### Recommended Icon Categories

- **Navigation**: Menu, close, arrow icons
- **Social**: Facebook, Twitter, LinkedIn, Instagram
- **Actions**: Search, filter, download, upload
- **UI**: Check, X, info, warning, success
- **Business**: Phone, email, location, clock

### Icon Usage Guidelines

1. **Format**: Use SVG format for scalability
2. **Size**: Icons should be 24x24px by default
3. **Color**: Use currentColor for dynamic theming
4. **Naming**: Use descriptive names (e.g., `icon-search.svg`, `icon-menu.svg`)

### Icon Usage in Code

```jsx
// Example: Using an SVG icon
<img 
  src="/assets/icons/icon-search.svg" 
  alt="Search"
  className="w-6 h-6 text-primary"
/>

// Or inline SVG with Tailwind classes
<svg className="w-6 h-6 text-primary">
  {/* SVG content */}
</svg>
```

---

## Usage Guidelines

### Best Practices

1. **Use Design Tokens**: Always use Tailwind classes instead of hardcoded values
2. **Consistency**: Stick to the defined spacing, colors, and typography scales
3. **Responsive Design**: Use Tailwind's responsive prefixes (`sm:`, `md:`, `lg:`, `xl:`)
4. **Accessibility**: Ensure sufficient color contrast and include alt text for images
5. **Performance**: Optimize images before deployment

### Common Patterns

#### Button Styles

```jsx
// Primary button
<button className="bg-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-primary-dark transition-colors">
  Click Me
</button>

// Accent button
<button className="bg-accent text-gray-900 px-6 py-2 rounded-lg font-semibold hover:bg-accent-light transition-colors">
  Get Started
</button>
```

#### Card Component

```jsx
<div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
  {/* Card content */}
</div>
```

#### Section Spacing

```jsx
<section className="py-20 px-4">
  <div className="max-w-7xl mx-auto">
    {/* Section content */}
  </div>
</section>
```

### Responsive Design

Use Tailwind's responsive prefixes to adapt designs across breakpoints:

- `sm:` - 640px and up
- `md:` - 768px and up
- `lg:` - 1024px and up
- `xl:` - 1280px and up
- `2xl:` - 1536px and up

```jsx
<h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
  Responsive Heading
</h1>
```

---

## Maintenance

### Updating Design Tokens

1. Update values in `tailwind.config.js`
2. Update this documentation (ASSET_MAPPING.md)
3. Test changes across all components
4. Document any breaking changes

### Adding New Assets

1. Place images in `public/assets/images/`
2. Place icons in `public/assets/icons/`
3. Update this documentation with new asset information
4. Use descriptive file names
5. Optimize assets for web (compress, resize)

### Version Control

- **Last Updated**: 2026-01-23
- **Design Version**: Based on Figma file bYaAoAiUI7U9RjxLb9WW0W
- **Design Extracted**: 2026-01-21
- **Design URL**: https://www.figma.com/design/bYaAoAiUI7U9RjxLb9WW0W/YesDigitech?node-id=54-11

---

## Resources

- **Figma Design**: [YesDigitech Design File](https://www.figma.com/design/bYaAoAiUI7U9RjxLb9WW0W/YesDigitech?node-id=54-11)
- **Tailwind CSS Docs**: https://tailwindcss.com/docs
- **Inter Font**: https://fonts.google.com/specimen/Inter
- **Design Metadata**: `public/design-metadata.json`

---

## Support

For questions about design tokens or asset usage, please refer to:
- This documentation
- `tailwind.config.js` for configuration details
- `/docs/DESIGN_TO_DEVELOPMENT_GUIDELINES.md` for implementation guidelines
