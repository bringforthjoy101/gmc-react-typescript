/**
 * Type Definitions for Portfolio Website
 *
 * This file contains all TypeScript interfaces and types used throughout
 * the portfolio application to ensure type safety and better IDE support.
 */

/**
 * Project interface
 *
 * Defines the structure of a portfolio project object.
 * Used to display project cards and project detail pages.
 */
export interface Project {
  /**
   * Unique identifier for the project
   * @type {number}
   */
  id: number;

  /**
   * Project title/name
   * @type {string}
   */
  title: string;

  /**
   * Brief description of the project
   * @type {string}
   */
  description: string;

  /**
   * Detailed description or overview (optional)
   * @type {string}
   */
  longDescription?: string;

  /**
   * Array of technologies/tools used in the project
   * @type {string[]}
   * @example ["React", "TypeScript", "Next.js", "Tailwind CSS"]
   */
  technologies: string[];

  /**
   * Path to the project image (relative to /public directory)
   * @type {string}
   * @example "/images/projects/project1.jpg"
   */
  image: string;

  /**
   * URL to the live project (optional)
   * @type {string}
   */
  liveUrl?: string;

  /**
   * URL to the GitHub repository (optional)
   * @type {string}
   */
  githubUrl?: string;

  /**
   * Project category for filtering
   * @type {string}
   * @example "Web Development", "Mobile App", "Data Science"
   */
  category: string;

  /**
   * Featured project flag
   * @type {boolean}
   */
  featured: boolean;
}

/**
 * Skill interface
 *
 * Defines the structure of a skill/technology item.
 * Used to display skills on the About page.
 */
export interface Skill {
  /**
   * Skill name
   * @type {string}
   */
  name: string;

  /**
   * Skill category
   * @type {string}
   * @example "Frontend", "Backend", "Tools", "Database"
   */
  category: string;

  /**
   * Proficiency level (1-5 or percentage)
   * @type {number}
   */
  level?: number;

  /**
   * Path to skill icon (optional)
   * @type {string}
   */
  icon?: string;
}

/**
 * Contact Form Data interface
 *
 * Defines the structure of contact form submission data.
 */
export interface ContactFormData {
  /**
   * Sender's name
   * @type {string}
   */
  name: string;

  /**
   * Sender's email address
   * @type {string}
   */
  email: string;

  /**
   * Subject of the message
   * @type {string}
   */
  subject: string;

  /**
   * Message content
   * @type {string}
   */
  message: string;
}

/**
 * Social Media Link interface
 *
 * Defines the structure of social media links.
 * Used in the footer and contact page.
 */
export interface SocialLink {
  /**
   * Platform name
   * @type {string}
   * @example "GitHub", "LinkedIn", "Twitter"
   */
  platform: string;

  /**
   * URL to the social media profile
   * @type {string}
   */
  url: string;

  /**
   * Icon name or path
   * @type {string}
   */
  icon: string;

  /**
   * Accessible label for screen readers
   * @type {string}
   */
  ariaLabel: string;
}

/**
 * Navigation Link interface
 *
 * Defines the structure of navigation menu items.
 * Used in the header/navigation component.
 */
export interface NavLink {
  /**
   * Display label for the link
   * @type {string}
   */
  label: string;

  /**
   * Route path
   * @type {string}
   * @example "/", "/about", "/projects", "/contact"
   */
  href: string;

  /**
   * Whether this is an external link
   * @type {boolean}
   */
  external?: boolean;
}

/**
 * SEO Metadata interface
 *
 * Defines the structure for page metadata.
 * Used to generate proper SEO tags for each page.
 */
export interface PageMetadata {
  /**
   * Page title
   * @type {string}
   */
  title: string;

  /**
   * Page description for meta tags
   * @type {string}
   */
  description: string;

  /**
   * Keywords for SEO (optional)
   * @type {string[]}
   */
  keywords?: string[];

  /**
   * Open Graph image URL (optional)
   * @type {string}
   */
  ogImage?: string;
}
