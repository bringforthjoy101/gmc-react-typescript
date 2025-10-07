/**
 * Footer Component
 *
 * Footer displayed at the bottom of every page.
 * Includes copyright information and social media links.
 */

import React from 'react';
import Link from 'next/link';
import { socialLinks } from '@/data/navigation';

/**
 * Footer Component
 *
 * Renders the site footer with social media links and copyright notice.
 *
 * @returns {React.JSX.Element} The footer component
 */
const Footer: React.FC = () => {
  // Get current year for copyright
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-100 dark:bg-gray-800 mt-auto">
      <div className="container mx-auto px-4 py-8">
        {/* Social Media Links */}
        <div className="flex justify-center space-x-6 mb-6">
          {socialLinks.map((social) => (
            <Link
              key={social.platform}
              href={social.url}
              target={social.url.startsWith('http') ? '_blank' : undefined}
              rel={social.url.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              aria-label={social.ariaLabel}
            >
              {/* Social media icon placeholder - you can replace with actual icons */}
              <span className="text-2xl font-semibold">{social.platform[0]}</span>
            </Link>
          ))}
        </div>

        {/* Copyright and Credits */}
        <div className="text-center text-gray-600 dark:text-gray-400">
          <p className="text-sm">
            &copy; {currentYear} Portfolio. All rights reserved.
          </p>
          <p className="text-xs mt-2">
            Built with{' '}
            <span className="text-red-500" aria-label="love">
              ❤️
            </span>{' '}
            using Next.js and TypeScript
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
