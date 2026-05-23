'use client';

/**
 * Header Component
 * Main navigation header for the application
 */

import Link from 'next/link';
import { NAVIGATION_LINKS, APP_NAME } from '@/constants';
import { colors } from '@/config';

export function Header() {
  return (
    <header
      style={{
        backgroundColor: colors.primary.main,
        color: colors.neutral.white,
      }}
      className="w-full py-4 px-4 md:px-8"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold">
          {APP_NAME}
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex gap-8">
          {NAVIGATION_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:opacity-80 transition-opacity"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex gap-4">
          <button className="hover:opacity-80 transition-opacity">Search</button>
          <button className="hover:opacity-80 transition-opacity">Cart</button>
        </div>
      </div>
    </header>
  );
}
