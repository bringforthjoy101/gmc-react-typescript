/**
 * Contact Page Component
 *
 * Displays contact form and contact information.
 * Allows visitors to send messages directly from the website.
 */

import React from 'react';
import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { socialLinks } from '@/data/navigation';
import Link from 'next/link';

/**
 * Page Metadata for SEO
 * Specific metadata for the Contact page
 */
export const metadata: Metadata = {
  title: 'Contact | Portfolio',
  description: 'Get in touch with me for project inquiries, collaborations, or just to say hello.',
};

/**
 * Contact Page Component
 *
 * Server-side rendered page with contact form and information.
 * Includes social media links and alternative contact methods.
 *
 * @returns {React.JSX.Element} The contact page
 */
export default function ContactPage(): React.JSX.Element {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Get In Touch
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            I&apos;d love to hear from you. Send me a message!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Send a Message
            </h2>
            <ContactForm />
          </div>

          {/* Contact Information Section */}
          <div className="space-y-8">
            {/* Contact Info Card */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Contact Information
              </h2>

              <div className="space-y-4">
                {/* Email */}
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">📧</span>
                  </div>
                  <div className="ml-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white">Email</h3>
                    <a
                      href="mailto:your.email@example.com"
                      className="text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      your.email@example.com
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">📍</span>
                  </div>
                  <div className="ml-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white">Location</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      City, Country
                    </p>
                  </div>
                </div>

                {/* Availability */}
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">⏰</span>
                  </div>
                  <div className="ml-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      Availability
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Available for freelance projects
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Links Card */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Connect With Me
              </h2>

              <div className="space-y-3">
                {socialLinks.map((social) => (
                  <Link
                    key={social.platform}
                    href={social.url}
                    target={social.url.startsWith('http') ? '_blank' : undefined}
                    rel={social.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center group-hover:bg-blue-200 dark:group-hover:bg-blue-900/50 transition-colors">
                      <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                        {social.platform[0]}
                      </span>
                    </div>
                    <span className="ml-4 font-medium text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      {social.platform}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Additional Info Card */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-lg shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                Let&apos;s Build Something Great!
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                Whether you have a project in mind, need technical consultation,
                or just want to connect, feel free to reach out. I typically respond
                within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
