/**
 * Header Component
 *
 * Navigation header displayed at the top of every page.
 * Includes site logo/title and navigation links with active state styling.
 * Responsive design with mobile menu toggle.
 */

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navLinks } from '@/data/navigation';

/**
 * Header Component
 *
 * Renders the main navigation header with responsive mobile menu.
 * Highlights the active page based on the current route.
 *
 * @returns {React.JSX.Element} The header navigation component
 */
const Header: React.FC = () => {
  // State for mobile menu toggle
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Get current pathname to highlight active link
  const pathname = usePathname();

  /**
   * Toggle mobile menu visibility
   */
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  /**
   * Check if a nav link is currently active
   * @param {string} href - The link href to check
   * @returns {boolean} True if the link matches current path
   */
  const isActive = (href: string): boolean => {
    return pathname === href;
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md dark:bg-gray-900">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo / Site Title */}
          <Link href="/" className="text-2xl font-bold text-gray-800 dark:text-white">
            <span className="text-blue-600">Port</span>folio
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-lg font-medium transition-colors hover:text-blue-600 ${
                    isActive(link.href)
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-gray-700 dark:text-gray-300'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 dark:text-gray-300 focus:outline-none"
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            {/* Hamburger icon */}
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMobileMenuOpen ? (
                // Close icon
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                // Menu icon
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <ul className="md:hidden mt-4 space-y-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`block text-lg font-medium transition-colors hover:text-blue-600 ${
                    isActive(link.href)
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-gray-700 dark:text-gray-300'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
};

export default Header;
