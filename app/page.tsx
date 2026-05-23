'use client';

import Link from 'next/link';
import { colors } from '@/config';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section
        style={{
          backgroundColor: colors.primary.main,
          color: colors.neutral.white,
        }}
        className="w-full py-32 px-4 md:px-8"
      >
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Timeless Elegance
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-2xl mx-auto">
            Discover our exquisite collection of premium watches and timepieces
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/collections"
              style={{ backgroundColor: colors.secondary.main }}
              className="px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity inline-block"
            >
              Shop Collection
            </Link>
            <Link
              href="/about"
              className="px-8 py-3 rounded-lg font-semibold border-2 border-current hover:opacity-80 transition-opacity inline-block"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="w-full py-20 px-4 md:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12" style={{ color: colors.primary.main }}>
            Featured Collections
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <div
                  style={{ backgroundColor: colors.neutral.gray[200] }}
                  className="h-64 flex items-center justify-center"
                >
                  <span className="text-gray-400">Collection Image {item}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2" style={{ color: colors.primary.main }}>
                    Collection {item}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Explore our premium selection of luxury timepieces
                  </p>
                  <Link
                    href={`/collections/${item}`}
                    style={{ color: colors.secondary.main }}
                    className="font-semibold hover:opacity-80 transition-opacity"
                  >
                    View Collection →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12" style={{ color: colors.primary.main }}>
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { title: 'Premium Quality', description: 'Carefully curated collection of authentic timepieces' },
              { title: 'Expert Service', description: 'Dedicated support from watch enthusiasts' },
              { title: 'Secure Payment', description: 'Safe and secure checkout process' },
              { title: 'Fast Shipping', description: 'Quick delivery to your doorstep' },
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div
                  style={{ color: colors.secondary.main }}
                  className="text-4xl font-bold mb-3"
                >
                  ✓
                </div>
                <h3 className="text-lg font-semibold mb-2" style={{ color: colors.primary.main }}>
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section
        style={{
          backgroundColor: colors.neutral.gray[100],
        }}
        className="w-full py-16 px-4 md:px-8"
      >
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ color: colors.primary.main }}>
            Stay Updated
          </h2>
          <p className="text-gray-600 mb-6">
            Subscribe to our newsletter for exclusive deals and latest collections
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-gray-500"
            />
            <button
              style={{ backgroundColor: colors.secondary.main }}
              className="px-8 py-3 rounded-lg font-semibold text-white hover:opacity-90 transition-opacity"
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
