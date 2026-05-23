/**
 * Color Configuration
 * Centralized color palette for the entire application
 */

export const colors = {
  // Primary Colors
  primary: {
    main: '#1a1a1a',
    light: '#333333',
    lighter: '#f5f5f5',
  },

  // Secondary Colors
  secondary: {
    main: '#c9a961',
    light: '#e8d7b8',
    dark: '#8b7544',
  },

  // Neutral Colors
  neutral: {
    black: '#000000',
    white: '#ffffff',
    gray: {
      50: '#f9fafb',
      100: '#f3f4f6',
      200: '#e5e7eb',
      300: '#d1d5db',
      400: '#9ca3af',
      500: '#6b7280',
      600: '#4b5563',
      700: '#374151',
      800: '#1f2937',
      900: '#111827',
    },
  },

  // Status Colors
  status: {
    success: '#10b981',
    error: '#ef4444',
    warning: '#f59e0b',
    info: '#3b82f6',
  },

  // Transparency
  transparent: 'transparent',
  opacity: {
    5: 'rgba(0, 0, 0, 0.05)',
    10: 'rgba(0, 0, 0, 0.1)',
    20: 'rgba(0, 0, 0, 0.2)',
    50: 'rgba(0, 0, 0, 0.5)',
  },
};

// Export individual color values for quick access
export const COLOR = {
  PRIMARY_DARK: colors.primary.main,
  PRIMARY_LIGHT: colors.primary.light,
  ACCENT_GOLD: colors.secondary.main,
  WHITE: colors.neutral.white,
  BLACK: colors.neutral.black,
} as const;
