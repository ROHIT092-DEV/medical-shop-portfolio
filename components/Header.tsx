import Link from 'next/link';
import React from 'react';

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-pink-200 via-pink-300 to-purple-300 shadow-md">
      <div className="container mx-auto flex items-center justify-between px-6 py-6">
        {/* Logo */}
        <Link
          href="/"
          className="text-lg font-bold text-purple-700 hover:text-purple-900 transition-colors"
        >
          Sahara Medical Agency
        </Link>

        {/* Navigation */}
        <div>
          <Link
            href="/famous-product"
            className="text-sm font-medium text-gray-800 hover:text-purple-700 transition-colors"
          >
            Product
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
