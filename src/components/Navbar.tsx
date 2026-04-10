import React from 'react';
import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-black rounded flex items-center justify-center">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
        <span className="text-xl font-bold text-gray-900">SaaSFlow</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8">
        <Link href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
          Product
        </Link>
        <Link href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
          Features
        </Link>
        <Link href="/pricing" className="text-sm font-medium text-blue-600 transition-colors">
          Pricing
        </Link>
      </div>

      <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-all shadow-sm">
        Get Started
      </button>
    </nav>
  );
};

export default Navbar;
