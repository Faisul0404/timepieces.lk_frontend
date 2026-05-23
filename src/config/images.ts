/**
 * Image Configuration
 * Centralized image paths and asset references
 */

export const images = {
  // Logo
  logo: '/images/logo.svg',
  favicon: '/favicon.ico',

  // Hero/Landing
  hero: {
    main: '/images/hero-main.jpg',
    secondary: '/images/hero-secondary.jpg',
  },

  // Products
  products: {
    placeholder: '/images/products/placeholder.jpg',
  },

  // Icons
  icons: {
    menu: '/icons/menu.svg',
    close: '/icons/close.svg',
    search: '/icons/search.svg',
    cart: '/icons/cart.svg',
    user: '/icons/user.svg',
    heart: '/icons/heart.svg',
    arrow: '/icons/arrow.svg',
  },

  // Social
  social: {
    facebook: '/icons/facebook.svg',
    instagram: '/icons/instagram.svg',
    twitter: '/icons/twitter.svg',
    linkedin: '/icons/linkedin.svg',
  },
};

// Export path helper functions
export const getImagePath = (imagePath: string): string => {
  return imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
};

export const getImageUrl = (imageName: string, category: string = 'images'): string => {
  return `/public/${category}/${imageName}`;
};
