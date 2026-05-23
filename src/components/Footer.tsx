'use client';

/**
 * Footer Component
 * Main footer for the application
 */

import Link from 'next/link';
import { FOOTER_LINKS, APP_NAME } from '@/constants';
import { colors } from '@/config';

export function Footer() {
  return (
    <footer
      style={{
        backgroundColor: colors.primary.main,
        color: colors.neutral.white,
      }}
      className="w-full py-12 px-4 md:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-4">{APP_NAME}</h3>
            <p className="text-sm opacity-80">Premium watches and timepieces</p>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2">
              {FOOTER_LINKS.shop.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm opacity-80 hover:opacity-100">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              {FOOTER_LINKS.support.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm opacity-80 hover:opacity-100">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm opacity-80 hover:opacity-100">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr style={{ borderColor: colors.primary.light }} className="my-8" />

        {/* Copyright */}
        <div className="text-center text-sm opacity-60">
          <p>&copy; 2024 {APP_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
