/**
 * About Page Component
 *
 * Displays information about the developer including bio,
 * skills, experience, and education.
 */

import React from 'react';
import type { Metadata } from 'next';
import SkillsSection from '@/components/SkillsSection';

/**
 * Page Metadata for SEO
 * Specific metadata for the About page
 */
export const metadata: Metadata = {
  title: 'About | Portfolio',
  description: 'Learn more about me, my skills, experience, and background in web development.',
};

/**
 * About Page Component
 *
 * Server-side rendered page displaying developer information.
 * Includes bio, skills section, and professional background.
 *
 * @returns {React.JSX.Element} The about page
 */
export default function AboutPage(): React.JSX.Element {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="container mx-auto max-w-5xl">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Get to know more about my background and expertise
          </p>
        </div>

        {/* Bio Section */}
        <section className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Who I Am
          </h2>

          <div className="space-y-4 text-gray-700 dark:text-gray-300 text-lg">
            <p>
              Hello! I&apos;m a passionate full-stack developer with a love for creating
              beautiful, functional, and user-friendly web applications. With several
              years of experience in the field, I&apos;ve had the opportunity to work on
              diverse projects ranging from small business websites to large-scale
              enterprise applications.
            </p>

            <p>
              My journey in web development started with a curiosity about how websites
              work, and it quickly grew into a full-fledged career. I specialize in
              modern JavaScript frameworks, particularly React and Next.js, and I&apos;m
              always eager to learn new technologies and best practices.
            </p>

            <p>
              When I&apos;m not coding, you can find me contributing to open-source projects,
              writing technical blog posts, or exploring the latest trends in web
              development. I believe in continuous learning and staying up-to-date
              with the ever-evolving tech landscape.
            </p>
          </div>
        </section>

        {/* Skills Section */}
        <SkillsSection />

        {/* Experience Section */}
        <section className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mt-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Experience
          </h2>

          <div className="space-y-6">
            {/* Experience Item 1 */}
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Senior Front-End Developer
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                Tech Company Inc. | 2022 - Present
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                <li>Led development of customer-facing web applications using React and Next.js</li>
                <li>Implemented responsive designs and improved site performance by 40%</li>
                <li>Mentored junior developers and conducted code reviews</li>
              </ul>
            </div>

            {/* Experience Item 2 */}
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Full-Stack Developer
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                Digital Solutions Agency | 2020 - 2022
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                <li>Built and maintained multiple client websites and web applications</li>
                <li>Worked with React, Node.js, and MongoDB stack</li>
                <li>Collaborated with designers to implement pixel-perfect UIs</li>
              </ul>
            </div>

            {/* Experience Item 3 */}
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Junior Web Developer
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                StartUp XYZ | 2019 - 2020
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                <li>Developed responsive web pages using HTML, CSS, and JavaScript</li>
                <li>Assisted in migrating legacy code to modern frameworks</li>
                <li>Participated in agile development processes</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mt-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Education
          </h2>

          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Bachelor of Science in Computer Science
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                University Name | 2015 - 2019
              </p>
              <p className="text-gray-700 dark:text-gray-300 mt-2">
                Graduated with honors. Focused on software engineering, data structures,
                and web technologies.
              </p>
            </div>
          </div>
        </section>

        {/* Certifications Section (Optional) */}
        <section className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mt-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Certifications
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                AWS Certified Developer
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Amazon Web Services</p>
            </div>

            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                React Developer Certification
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Meta (Facebook)</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
