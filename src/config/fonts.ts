/**
 * Font Configuration
 * Typography and font settings for the application
 */

export const fonts = {
  // Font families
  families: {
    sans: 'system-ui, -apple-system, sans-serif',
    serif: 'Georgia, serif',
    mono: 'Menlo, monospace',
  },

  // Font sizes (in rem)
  sizes: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem', // 36px
    '5xl': '3rem',    // 48px
  },

  // Font weights
  weights: {
    thin: 100,
    extralight: 200,
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900,
  },

  // Line heights
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
    loose: 2,
  },

  // Letter spacing
  letterSpacing: {
    tight: '-0.02em',
    normal: '0em',
    wide: '0.02em',
    wider: '0.05em',
    widest: '0.1em',
  },
};

// Export heading styles
export const headingStyles = {
  h1: {
    size: fonts.sizes['5xl'],
    weight: fonts.weights.bold,
    lineHeight: fonts.lineHeights.tight,
  },
  h2: {
    size: fonts.sizes['4xl'],
    weight: fonts.weights.bold,
    lineHeight: fonts.lineHeights.tight,
  },
  h3: {
    size: fonts.sizes['3xl'],
    weight: fonts.weights.semibold,
    lineHeight: fonts.lineHeights.normal,
  },
  h4: {
    size: fonts.sizes['2xl'],
    weight: fonts.weights.semibold,
    lineHeight: fonts.lineHeights.normal,
  },
  body: {
    size: fonts.sizes.base,
    weight: fonts.weights.normal,
    lineHeight: fonts.lineHeights.normal,
  },
  bodySmall: {
    size: fonts.sizes.sm,
    weight: fonts.weights.normal,
    lineHeight: fonts.lineHeights.normal,
  },
};
