'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, Heart, Menu, Search, ShoppingCart, User, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const DROPDOWN_HOVER = '#355872';

const navItems = [
  { label: 'Home', href: '/', items: [] },
  {
    label: 'Mens',
    href: '/shop?category=mens',
    items: [
      { label: 'Dress Watches', href: '/shop?category=mens&type=dress' },
      { label: 'Sport Watches', href: '/shop?category=mens&type=sport' },
      { label: 'Luxury Watches', href: '/shop?category=mens&type=luxury' },
      { label: 'Smartwatches', href: '/shop?category=mens&type=smart' },
    ],
  },
  {
    label: 'Ladies',
    href: '/shop?category=ladies',
    items: [
      { label: 'Dress Watches', href: '/shop?category=ladies&type=dress' },
      { label: 'Diamond Watches', href: '/shop?category=ladies&type=diamond' },
      { label: 'Sport Watches', href: '/shop?category=ladies&type=sport' },
      { label: 'Luxury Watches', href: '/shop?category=ladies&type=luxury' },
    ],
  },
  {
    label: 'Automatic',
    href: '/shop?type=automatic',
    items: [
      { label: 'Swiss Automatic', href: '/shop?type=swiss-automatic' },
      { label: 'Japanese Automatic', href: '/shop?type=japanese-automatic' },
      { label: 'Skeleton Watches', href: '/shop?type=skeleton' },
      { label: 'Limited Edition', href: '/shop?type=limited' },
    ],
  },
  {
    label: 'Brands',
    href: '/shop?filter=brands',
    items: [
      { label: 'Rolex', href: '/shop?brand=rolex' },
      { label: 'Omega', href: '/shop?brand=omega' },
      { label: 'Cartier', href: '/shop?brand=cartier' },
      { label: 'Tag Heuer', href: '/shop?brand=tag-heuer' },
      { label: 'Seiko', href: '/shop?brand=seiko' },
      { label: 'Tissot', href: '/shop?brand=tissot' },
      { label: 'Longines', href: '/shop?brand=longines' },
      { label: 'Breitling', href: '/shop?brand=breitling' },
    ],
  },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mobileExpandedItem, setMobileExpandedItem] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!searchOpen) {
      return;
    }

    const timer = setTimeout(() => searchInputRef.current?.focus(), 50);
    return () => clearTimeout(timer);
  }, [searchOpen]);

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <nav
      className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link href="/" className="shrink-0" aria-label="TimePieces home">
            <Image src="/images/logo-timepieces.png" alt="TimePieces" width={150} height={48} className="h-10 w-auto object-contain md:h-12" priority />
          </Link>

          <div className="hidden flex-1 items-center justify-center px-2 md:flex">
            {searchOpen ? (
              <div className="flex w-full items-center">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search products, brands, categories..."
                    className="w-full rounded-lg border border-gray-200 bg-gray-100 py-2.5 pl-10 pr-4 text-sm text-black placeholder-gray-400 transition-all focus:border-gray-400 focus:bg-white focus:outline-none"
                    onKeyDown={(event) => event.key === 'Escape' && closeSearch()}
                  />
                </div>
                <button
                  onClick={closeSearch}
                  className="ml-auto flex shrink-0 rounded-md p-1.5 pl-3 text-black/60 transition-colors hover:bg-gray-100 hover:text-black"
                  aria-label="Close search"
                  type="button"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-0.5">
                {navItems.map((item) => (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => item.items.length > 0 && setActiveDropdown(item.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link
                      href={item.href}
                      className="flex items-center gap-1 rounded-md px-4 py-2.5 text-sm font-medium tracking-wide text-black transition-all hover:bg-gray-100"
                    >
                      {item.label}
                      {item.items.length > 0 ? (
                        <ChevronDown
                          className="h-3.5 w-3.5 opacity-50 transition-transform duration-200"
                          style={{ transform: activeDropdown === item.label ? 'rotate(180deg)' : 'rotate(0deg)' }}
                        />
                      ) : null}
                    </Link>

                    {item.items.length > 0 && activeDropdown === item.label ? (
                      <div className="absolute left-0 top-full z-50 w-52 pt-1.5">
                        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-2xl">
                          <div className="py-1.5">
                          {item.items.map((sub) => (
                            <Link
                              key={sub.label}
                              href={sub.href}
                              className="flex items-center px-4 py-2.5 text-sm text-gray-700 transition-colors hover:text-white"
                              style={{ fontFamily: "'DM Sans', sans-serif" }}
                              onMouseEnter={(event) => {
                                event.currentTarget.style.backgroundColor = DROPDOWN_HOVER;
                              }}
                              onMouseLeave={(event) => {
                                event.currentTarget.style.backgroundColor = '';
                              }}
                            >
                              {sub.label}
                            </Link>
                          ))}
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1">
            {!searchOpen ? (
              <button
                onClick={() => setSearchOpen(true)}
                className="hidden items-center justify-center rounded-md p-2.5 text-black transition-all hover:bg-gray-100 hover:text-black md:flex"
                aria-label="Open search"
                type="button"
              >
                <Search className="h-5 w-5" />
              </button>
            ) : null}

            <Link
              href="/wishlist"
              className="relative hidden items-center justify-center rounded-md p-2.5 text-black transition-all hover:bg-gray-100 md:flex"
              aria-label="Wishlist"
            >
              <Heart className="h-5 w-5" />
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#dc2626] text-[10px] font-semibold text-white">
                3
              </span>
            </Link>

            <Link
              href="/cart"
              className="relative flex items-center justify-center rounded-md p-2.5 text-black transition-all hover:bg-gray-100"
              aria-label="Cart"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#dc2626] text-[10px] font-semibold text-white">
                2
              </span>
            </Link>

            <Link
              href="/dashboard"
              className="hidden items-center justify-center rounded-md p-2.5 text-black transition-all hover:bg-gray-100 md:flex"
              aria-label="Profile"
            >
              <User className="h-5 w-5" />
            </Link>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="rounded-md p-2.5 text-black transition-colors hover:bg-gray-100 md:hidden"
              aria-label="Toggle menu"
              type="button"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen ? (
        <div className="border-t border-gray-200 bg-white pb-4 md:hidden">
          <div className="mx-auto max-w-7xl px-4 pt-4">
            <div className="relative mb-4">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full rounded-lg border border-gray-200 bg-gray-100 py-2.5 pl-10 pr-4 text-sm text-black placeholder-gray-400 transition-all focus:border-gray-400 focus:outline-none"
              />
            </div>

            <div className="flex flex-col">
              {navItems.map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      className="flex-1 rounded-md px-3 py-3 text-sm font-medium tracking-wide text-black transition-all hover:bg-gray-100"
                      onClick={() => {
                        if (item.items.length === 0) {
                          setIsMenuOpen(false);
                        }
                      }}
                    >
                      {item.label}
                    </Link>
                    {item.items.length > 0 ? (
                      <button
                        onClick={() => setMobileExpandedItem(mobileExpandedItem === item.label ? null : item.label)}
                        className="p-2.5 text-black/50 transition-colors hover:text-black"
                        type="button"
                        aria-label={`Toggle ${item.label} submenu`}
                      >
                        <ChevronDown
                          className="h-4 w-4 transition-transform duration-200"
                          style={{ transform: mobileExpandedItem === item.label ? 'rotate(180deg)' : 'rotate(0deg)' }}
                        />
                      </button>
                    ) : null}
                  </div>

                  {item.items.length > 0 && mobileExpandedItem === item.label ? (
                    <div className="mb-1 pl-4">
                      {item.items.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          className="block rounded-md px-3 py-2 text-sm text-black/60 transition-all hover:bg-gray-100 hover:text-black"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
