# Project Structure Documentation

## Directory Overview

This project follows a modular, scalable structure with clear separation of concerns.

### Root Structure

```
timepieces.lk_frontend/
├── app/                          # Next.js app directory
│   ├── favicon.ico
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout with Header & Footer
│   └── page.tsx                 # Landing page
├── public/                       # Static assets
│   ├── images/                  # Product and hero images
│   ├── icons/                   # SVG icons and UI elements
│   └── fonts/                   # Custom font files
├── src/                         # Source code (main development folder)
│   ├── components/              # Reusable React components
│   ├── config/                  # Configuration files
│   ├── constants/               # Application constants
│   ├── lib/                     # Utility functions and helpers
│   └── types/                   # TypeScript type definitions
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
└── package.json
```

---

## Detailed Folder Descriptions

### `/app` - Next.js App Directory
- **Purpose**: Main Next.js application structure
- **Files**:
  - `layout.tsx`: Root layout wrapper with Header and Footer
  - `page.tsx`: Home/landing page
  - `globals.css`: Global styles and Tailwind imports
  - `favicon.ico`: Website favicon

### `/public` - Static Assets
Static files served directly by the web server.

#### `/public/images`
- Hero images
- Product images
- Collection images
- Background images

#### `/public/icons`
- SVG icons for UI components
- Navigation icons
- Social media icons
- Functional icons (cart, search, etc.)

#### `/public/fonts`
- Custom web fonts
- Font files in WOFF/WOFF2 format

### `/src/components` - Reusable Components
React components that can be reused throughout the application.

**Current Components**:
- `Header.tsx`: Main navigation header
- `Footer.tsx`: Main footer with links
- `index.ts`: Barrel export for easy imports

**To Add**:
- Product card component
- Button component
- Modal component
- Product carousel component

### `/src/config` - Configuration Files
Easy-to-access configuration for colors, fonts, and images.

**Files**:
- `colors.ts`: Color palette (primary, secondary, neutral, status colors)
- `fonts.ts`: Font families, sizes, weights, and heading styles
- `images.ts`: Image paths and asset references
- `index.ts`: Barrel export for all configs

**Usage Example**:
```typescript
import { colors, fonts, images } from '@/config';

// Use colors
const headerStyle = { backgroundColor: colors.primary.main };

// Use fonts
const fontSize = fonts.sizes.lg;

// Use images
const logoSrc = images.logo;
```

### `/src/constants` - Application Constants
Global constants used throughout the app.

**Current Constants**:
- App metadata (name, description)
- Navigation links
- Footer links
- Pagination and search settings

**Usage Example**:
```typescript
import { NAVIGATION_LINKS, APP_NAME } from '@/constants';
```

### `/src/lib` - Utilities & Helpers
Reusable utility functions.

**Current Utilities**:
- `cn()`: Class name combiner
- `formatCurrency()`: Currency formatting
- `truncateText()`: Text truncation
- `debounce()`: Debounce function

**Usage Example**:
```typescript
import { formatCurrency, cn } from '@/lib/utils';

const price = formatCurrency(99.99);
const className = cn('base-class', condition && 'conditional-class');
```

### `/src/types` - Type Definitions
TypeScript types and interfaces used throughout the app.

**Current Types**:
- `ButtonProps`: Button component props
- `Product`: Product data structure
- `NavLink`: Navigation link structure
- `ButtonVariant`: Button style variants

**Usage Example**:
```typescript
import { Product, ButtonProps } from '@/types';
```

---

## Quick Import Examples

### Import Colors
```typescript
import { colors, COLOR } from '@/config/colors';

// Detailed colors object
backgroundColor: colors.primary.main;
color: colors.status.success;

// Quick reference constants
backgroundColor: COLOR.PRIMARY_DARK;
```

### Import Fonts
```typescript
import { fonts, headingStyles } from '@/config/fonts';

// Individual settings
fontSize: fonts.sizes.lg;
fontWeight: fonts.weights.bold;

// Pre-built heading styles
const h1Style = headingStyles.h1;
```

### Import Components
```typescript
import { Header, Footer } from '@/components';
// or
import { Header } from '@/components/Header';
```

### Import Constants
```typescript
import { NAVIGATION_LINKS, FOOTER_LINKS, APP_NAME } from '@/constants';
```

### Import Utilities
```typescript
import { cn, formatCurrency, debounce } from '@/lib/utils';
```

### Import Types
```typescript
import type { Product, ButtonProps } from '@/types';
```

---

## Adding New Components

1. Create component file in `/src/components/ComponentName.tsx`
2. Export from `/src/components/index.ts`
3. Import in other files as: `import { ComponentName } from '@/components'`

Example:
```typescript
// /src/components/ProductCard.tsx
export function ProductCard({ product }: { product: Product }) {
  // ...
}

// /src/components/index.ts
export { ProductCard } from './ProductCard';
```

---

## Adding New Config Values

1. Add values to appropriate config file in `/src/config/`
2. Export if needed
3. Import in components as: `import { configValue } from '@/config'`

Example:
```typescript
// In /src/config/colors.ts
export const colors = {
  // ... existing colors
  custom: '#ff0000',
};

// In a component
import { colors } from '@/config';
const customColor = colors.custom;
```

---

## Removed Files

The following test images have been removed:
- ✅ `public/next.svg`
- ✅ `public/vercel.svg`
- ✅ `public/file.svg`
- ✅ `public/globe.svg`
- ✅ `public/window.svg`

---

## Next Steps

1. Add product images to `/public/images`
2. Add custom SVG icons to `/public/icons`
3. Add custom fonts to `/public/fonts` if needed
4. Create additional pages in `/app` (collections, product details, etc.)
5. Add more components as needed in `/src/components`
6. Expand types as the project grows

---

## Path Aliases

The project uses path aliases for clean imports:
- `@/*` → `./src/*`

This allows imports like:
```typescript
import { Header } from '@/components';
import { colors } from '@/config';
import { Product } from '@/types';
```

Instead of:
```typescript
import { Header } from '../../../src/components';
import { colors } from '../../../src/config';
import { Product } from '../../../src/types';
```
