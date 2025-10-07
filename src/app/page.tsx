/**
 * Home Page Component
 *
 * The landing page of the portfolio website.
 * Features a hero section with introduction and featured projects showcase.
 */

import React from 'react';
import Link from 'next/link';
import ProjectCard from '@/components/ProjectCard';
import { getFeaturedProjects } from '@/data/projects';

/**
 * Home Page Component
 *
 * Renders the main landing page with:
 * - Hero section with name and tagline
 * - Call-to-action buttons
 * - Featured projects section
 *
 * @returns {React.JSX.Element} The home page
 */
export default function Home(): React.JSX.Element {
  // Get featured projects to display on home page
  const featuredProjects = getFeaturedProjects();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Hi, I&apos;m <span className="text-blue-600 dark:text-blue-400">Your Name</span>
          </h1>

          {/* Tagline/Subtitle */}
          <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-8">
            Full-Stack Developer | React Specialist | TypeScript Enthusiast
          </p>

          {/* Brief Introduction */}
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto">
            I build modern, scalable web applications with cutting-edge technologies.
            Passionate about creating exceptional user experiences and clean, maintainable code.
          </p>

          {/* Call-to-Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/projects"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors shadow-lg hover:shadow-xl"
            >
              View My Work
            </Link>
            <Link
              href="/contact"
              className="bg-white hover:bg-gray-50 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-white font-semibold py-3 px-8 rounded-lg transition-colors border-2 border-gray-300 dark:border-gray-600"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-16 px-4 bg-white dark:bg-gray-900">
        <div className="container mx-auto max-w-6xl">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Check out some of my recent work
            </p>
          </div>

          {/* Projects Grid */}
          {featuredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 dark:text-gray-400">
              No featured projects available yet.
            </p>
          )}

          {/* View All Projects Link */}
          <div className="text-center mt-12">
            <Link
              href="/projects"
              className="inline-block text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-semibold text-lg transition-colors"
            >
              View All Projects →
            </Link>
          </div>
        </div>
      </section>

      {/* About Section Teaser */}
      <section className="bg-gray-50 dark:bg-gray-800 py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            About Me
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            I&apos;m a passionate developer with expertise in modern web technologies.
            I love solving complex problems and building products that make a difference.
          </p>
          <Link
            href="/about"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Learn More About Me
          </Link>
        </div>
      </section>
    </div>
  );
}
