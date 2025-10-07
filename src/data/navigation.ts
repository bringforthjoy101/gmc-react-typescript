/**
 * Navigation Data
 *
 * This file contains navigation links and social media links
 * used throughout the portfolio website.
 */

import { NavLink, SocialLink } from '@/types';

/**
 * Main navigation links
 *
 * These links appear in the header navigation menu.
 * Modify this array to add, remove, or update navigation items.
 */
export const navLinks: NavLink[] = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'About',
    href: '/about',
  },
  {
    label: 'Projects',
    href: '/projects',
  },
  {
    label: 'Contact',
    href: '/contact',
  },
];

/**
 * Social media links
 *
 * These links appear in the footer and contact page.
 * Update with your actual social media profiles.
 */
export const socialLinks: SocialLink[] = [
  {
    platform: 'GitHub',
    url: 'https://github.com/yourusername',
    icon: 'github',
    ariaLabel: 'Visit my GitHub profile',
  },
  {
    platform: 'LinkedIn',
    url: 'https://linkedin.com/in/yourusername',
    icon: 'linkedin',
    ariaLabel: 'Visit my LinkedIn profile',
  },
  {
    platform: 'Twitter',
    url: 'https://twitter.com/yourusername',
    icon: 'twitter',
    ariaLabel: 'Visit my Twitter profile',
  },
  {
    platform: 'Email',
    url: 'mailto:your.email@example.com',
    icon: 'email',
    ariaLabel: 'Send me an email',
  },
];
