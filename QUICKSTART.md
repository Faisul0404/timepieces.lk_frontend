# Quick Start Guide - Development Commands

## Available Scripts

```bash
# Start development server (runs on http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## Project Structure Summary

### Quick Reference

**Configuration Files** - Easy customization:
- `src/config/colors.ts` - Color palette
- `src/config/fonts.ts` - Typography settings
- `src/config/images.ts` - Asset paths

**Components** - Reusable UI elements:
- `src/components/Header.tsx` - Main navigation
- `src/components/Footer.tsx` - Footer with links
- Add new components to `src/components/`

**Constants** - App-wide constants:
- `src/constants/index.ts` - Navigation links, app metadata

**Utilities** - Helper functions:
- `src/lib/utils.ts` - Currency formatting, class names, debounce, etc.

**Types** - TypeScript definitions:
- `src/types/index.ts` - Product, Button, and other interfaces

**Pages & Layouts**:
- `app/layout.tsx` - Root layout with Header & Footer
- `app/page.tsx` - Landing page (home)

### Asset Folders

```
public/
├── images/   → Product images, hero images
├── icons/    → SVG icons (menu, cart, etc.)
└── fonts/    → Custom web fonts (if needed)
```

## Common Tasks

### Adding a New Page

1. Create file in `app/your-page/page.tsx`
2. Export default component
3. Layout is inherited from `app/layout.tsx`

Example:
```typescript
// app/collections/page.tsx
export default function Collections() {
  return <div>Collections page</div>;
}
```

### Using Colors

```typescript
import { colors } from '@/config';

const style = {
  backgroundColor: colors.primary.main,
  color: colors.secondary.main,
};
```

### Using Fonts

```typescript
import { fonts, headingStyles } from '@/config';

const headerStyle = headingStyles.h1; // Pre-built h1 styles
const customSize = fonts.sizes.lg;
const customWeight = fonts.weights.bold;
```

### Creating a Component

```typescript
// src/components/MyComponent.tsx
'use client'; // if using hooks

import { colors } from '@/config';

export function MyComponent() {
  return <div>My Component</div>;
}

// Update src/components/index.ts
export { MyComponent } from './MyComponent';
```

### Importing Components

```typescript
// Clean imports using barrel exports
import { Header, Footer, MyComponent } from '@/components';

// or direct imports
import { Header } from '@/components/Header';
```

## Project Status

✅ Project initialized with:
- Next.js 16.2.6 + React 19.2.4
- Tailwind CSS 4 for styling
- TypeScript for type safety
- Reusable component structure
- Centralized configuration (colors, fonts, images)
- Landing page with hero section, featured collections, features, and newsletter signup
- Header and Footer components
- Removed all testing images

## File Organization Benefits

- **`/src/config`** - Change colors, fonts globally in one place
- **`/src/components`** - Keep components organized and reusable
- **`/src/constants`** - Update navigation, links in one place
- **`/src/lib`** - Common utility functions
- **`/src/types`** - All TypeScript definitions

## Environment

- Node.js with npm
- macOS development environment
- VS Code ready (see AGENTS.md and instructions.md)

---

## Need Help?

See `PROJECT_STRUCTURE.md` for detailed folder documentation.
