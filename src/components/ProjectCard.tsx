/**
 * ProjectCard Component
 *
 * Reusable card component for displaying project information.
 * Shows project image, title, description, technologies, and action links.
 */

import React from 'react';
// import Image from 'next/image'; // Uncomment when using actual project images
import Link from 'next/link';
import { Project } from '@/types';

/**
 * ProjectCard Props Interface
 *
 * Defines the props accepted by the ProjectCard component.
 */
interface ProjectCardProps {
  /**
   * Project data to display in the card
   * @type {Project}
   */
  project: Project;
}

/**
 * ProjectCard Component
 *
 * Displays a single project in a card format with image, details, and links.
 * Responsive design adapts to different screen sizes.
 *
 * @param {ProjectCardProps} props - Component props
 * @returns {React.JSX.Element} The project card component
 */
const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <article className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transition-transform hover:scale-105 hover:shadow-xl">
      {/* Project Image */}
      <div className="relative h-48 w-full bg-gray-200 dark:bg-gray-700">
        {/* Placeholder for project image */}
        {/* In production, replace with actual project images */}
        <div className="flex items-center justify-center h-full text-gray-400">
          <span className="text-4xl">🖼️</span>
        </div>
        {/* Uncomment when you have actual images */}
        {/* <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
        /> */}
      </div>

      {/* Project Content */}
      <div className="p-6">
        {/* Project Title */}
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
          {project.title}
        </h3>

        {/* Project Category Badge */}
        <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300 mb-3">
          {project.category}
        </span>

        {/* Project Description */}
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Technologies Used */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Technologies:
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.slice(0, 4).map((tech, index) => (
              <span
                key={index}
                className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs px-2 py-1 rounded"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="text-gray-500 dark:text-gray-400 text-xs px-2 py-1">
                +{project.technologies.length - 4} more
              </span>
            )}
          </div>
        </div>

        {/* Action Links */}
        <div className="flex gap-3">
          {/* Live Demo Link */}
          {project.liveUrl && (
            <Link
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-center text-sm font-medium py-2 px-4 rounded transition-colors"
            >
              View Live
            </Link>
          )}

          {/* GitHub Repository Link */}
          {project.githubUrl && (
            <Link
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white text-center text-sm font-medium py-2 px-4 rounded transition-colors"
            >
              GitHub
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
