/**
 * Projects Page Component
 *
 * Displays all portfolio projects with filtering capability.
 * Shows project cards in a responsive grid layout.
 */

'use client';

import React, { useState } from 'react';
import ProjectCard from '@/components/ProjectCard';
import { projects, getCategories } from '@/data/projects';

/**
 * Projects Page Component
 *
 * Client-side rendered page displaying all projects.
 * Includes category filtering functionality.
 *
 * @returns {React.JSX.Element} The projects page
 */
export default function ProjectsPage(): React.JSX.Element {
  // State for selected category filter
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Get all unique categories
  const categories = ['All', ...getCategories()];

  /**
   * Filter projects based on selected category
   * @returns {Project[]} Filtered array of projects
   */
  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            My Projects
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            A collection of my work and personal projects
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Count */}
        <div className="text-center mb-8">
          <p className="text-gray-600 dark:text-gray-400">
            Showing {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          // Empty state
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No projects found in this category.
            </p>
          </div>
        )}

        {/* Call-to-Action Section */}
        <div className="text-center mt-16 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Interested in Working Together?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            I&apos;m always open to discussing new projects and opportunities.
          </p>
          <a
            href="/contact"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </div>
  );
}
