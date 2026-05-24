'use client';

/**
 * Header Component
 * Main navigation header for the application
 */

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

type MenuItem = {
  label: string;
  href: string;
  subtitles?: Array<{ label: string; href: string }>;
};

const menuItems: MenuItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Mens',
    href: '/mens',
    subtitles: [
      { label: "Men's Sport Series", href: '/mens/sport' },
      { label: 'Dress Watches', href: '/mens/dress-watches' },
      { label: 'Chronograph', href: '/mens/chronograph' },
      { label: 'Diver', href: '/mens/diver' },
      { label: 'Minimal', href: '/mens/minimal' },
      { label: 'Limited Edition', href: '/mens/limited-edition' },
    ],
  },
  {
    label: 'Ladies',
    href: '/ladies',
    subtitles: [
      { label: 'Elegant Daily Wear', href: '/ladies/elegant-daily' },
      { label: 'Classic', href: '/ladies/classic' },
      { label: 'Rose Gold', href: '/ladies/rose-gold' },
      { label: 'Diamond', href: '/ladies/diamond' },
      { label: 'Luxury Ceramic', href: '/ladies/luxury-ceramic' },
      { label: 'Everyday Elegance', href: '/ladies/everyday-elegance' },
    ],
  },
  {
    label: 'Automatic',
    href: '/automatic',
    subtitles: [
      { label: 'Swiss Made', href: '/automatic/swiss-made' },
      { label: 'Skeleton', href: '/automatic/skeleton' },
      { label: 'Tourbillon', href: '/automatic/tourbillon' },
      { label: 'Power Reserve', href: '/automatic/power-reserve' },
      { label: 'Open Heart', href: '/automatic/open-heart' },
      { label: 'Heritage Automatic', href: '/automatic/heritage' },
    ],
  },
  {
    label: 'Brands',
    href: '/brands',
    subtitles: [
      { label: 'Rolex', href: '/brands/rolex' },
      { label: 'Omega', href: '/brands/omega' },
      { label: 'Cartier', href: '/brands/cartier' },
      { label: 'Tag Heuer', href: '/brands/tag-heuer' },
      { label: 'Tissot', href: '/brands/tissot' },
      { label: 'Seiko', href: '/brands/seiko' },
      { label: 'Longines', href: '/brands/longines' },
      { label: 'Breitling', href: '/brands/breitling' },
    ],
  },
];

const IconChevronDown = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
    <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconSearch = () => (
  <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
    <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.7" />
    <path d="M13.5 13.5L18 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

const IconHeart = () => (
  <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
    <path
      d="M10 17.2C9.8 17.2 9.61 17.13 9.45 17C6.8 14.93 2.6 11.86 2.6 7.95C2.6 5.6 4.43 3.8 6.7 3.8C8.03 3.8 9.28 4.4 10 5.36C10.72 4.4 11.97 3.8 13.3 3.8C15.57 3.8 17.4 5.6 17.4 7.95C17.4 11.86 13.2 14.93 10.55 17C10.39 17.13 10.2 17.2 10 17.2Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconCart = () => (
  <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
    <path d="M2 3.5H4L6 13H15.5L17.2 6.5H5.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="7.5" cy="16.2" r="1.1" fill="currentColor" />
    <circle cx="14.3" cy="16.2" r="1.1" fill="currentColor" />
  </svg>
);

const IconUser = () => (
  <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
    <circle cx="10" cy="6.5" r="2.8" stroke="currentColor" strokeWidth="1.6" />
    <path d="M4.2 16.8C4.8 13.95 7.14 12.4 10 12.4C12.86 12.4 15.2 13.95 15.8 16.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

function ActionCountBadge({ count }: { count: number }) {
  return (
    <span className="absolute -right-1.5 -top-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-semibold leading-none text-white">
      {count}
    </span>
  );
}

export function Header() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [activeSubItem, setActiveSubItem] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const closeOnOutside = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveMenu(null);
      }
    };

    document.addEventListener('mousedown', closeOnOutside);
    document.addEventListener('keydown', closeOnEscape);

    return () => {
      document.removeEventListener('mousedown', closeOnOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  const handleMenuClick = (item: MenuItem) => {
    if (!item.subtitles || item.subtitles.length === 0) {
      setActiveMenu(null);
      setActiveSubItem(null);
      return;
    }

    const next = activeMenu === item.label ? null : item.label;
    setActiveMenu(next);
    setActiveSubItem(next ? (item.subtitles[0]?.label ?? null) : null);
  };

  return (
    <header ref={headerRef} className="w-full border-b border-gray-200 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
      <div className="mx-auto flex h-20 w-full max-w-[1129px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="relative block h-12 w-[134px] shrink-0" aria-label="Timepieces home">
          <Image src="/images/logo-timepieces.png" alt="Timepieces" fill className="object-contain" priority />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {menuItems.map((item) => {
            const isActive = activeMenu === item.label;

            if (!item.subtitles || item.subtitles.length === 0) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="inline-flex items-center rounded-md px-4 py-2.5 text-sm font-medium text-black transition-colors hover:bg-gray-50"
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div key={item.label} className="relative">
                <button
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => handleMenuClick(item)}
                  className={`inline-flex items-center gap-1 rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive ? 'bg-gray-100 text-black' : 'text-black hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                  <span className={`text-black/50 transition-transform duration-200 ${isActive ? 'rotate-180' : ''}`}>
                    <IconChevronDown />
                  </span>
                </button>

                {isActive ? (
                  <div className="absolute left-0 top-[calc(100%+8px)] z-50 min-w-[260px] overflow-hidden rounded-2xl border border-gray-150 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.16)]">
                    {item.subtitles.map((subtitle) => {
                      const isSelected = activeSubItem === subtitle.label;

                      return (
                        <Link
                          key={subtitle.label}
                          href={subtitle.href}
                          onClick={() => setActiveSubItem(subtitle.label)}
                          className={`block px-6 py-3.5 text-[17px] font-normal leading-snug transition-colors ${
                            isSelected
                              ? 'bg-[#3d5a73] font-medium text-white'
                              : 'text-slate-800 hover:bg-slate-50'
                          }`}
                        >
                          {subtitle.label}
                        </Link>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 text-black">
          <button type="button" className="rounded-md p-2.5 transition-colors hover:bg-gray-100" aria-label="Open search">
            <IconSearch />
          </button>
          <button type="button" className="relative rounded-md p-2.5 transition-colors hover:bg-gray-100" aria-label="Wishlist">
            <IconHeart />
            <ActionCountBadge count={3} />
          </button>
          <button type="button" className="relative rounded-md p-2.5 transition-colors hover:bg-gray-100" aria-label="Cart">
            <IconCart />
            <ActionCountBadge count={2} />
          </button>
          <button type="button" className="rounded-md p-2.5 transition-colors hover:bg-gray-100" aria-label="Account">
            <IconUser />
          </button>
        </div>
      </div>

    </header>
  );
}
