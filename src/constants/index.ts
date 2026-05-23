/**
 * Constants
 * Application-wide constants
 */

export const APP_NAME = 'Timepieces';
export const APP_DESCRIPTION = 'Premium watches and timepieces';

export const NAVIGATION_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Collections', href: '/collections' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const FOOTER_LINKS = {
  shop: [
    { label: 'New Arrivals', href: '/new' },
    { label: 'Best Sellers', href: '/bestsellers' },
    { label: 'Sale', href: '/sale' },
  ],
  support: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Shipping', href: '/shipping' },
    { label: 'Returns', href: '/returns' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '/careers' },
    { label: 'Privacy', href: '/privacy' },
  ],
};

export const PAGINATION_LIMIT = 12;
export const SEARCH_DEBOUNCE_MS = 300;
