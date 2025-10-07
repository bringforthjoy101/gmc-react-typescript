/**
 * Projects Data
 *
 * This file contains all project data for the portfolio.
 * Each project includes details like title, description, technologies used,
 * images, and links to live demos and GitHub repositories.
 */

import { Project } from '@/types';

/**
 * Array of portfolio projects
 *
 * Add or modify projects here to update the portfolio.
 * Projects marked as "featured" will be highlighted on the home page.
 */
export const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce platform with cart, checkout, and payment integration.',
    longDescription: 'Built a comprehensive e-commerce solution featuring product browsing, shopping cart functionality, secure checkout process, and payment gateway integration using Stripe. Includes admin dashboard for inventory management.',
    technologies: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'PostgreSQL', 'Stripe API'],
    image: '/images/projects/ecommerce.jpg',
    liveUrl: 'https://example-ecommerce.vercel.app',
    githubUrl: 'https://github.com/yourusername/ecommerce-platform',
    category: 'Web Development',
    featured: true,
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates.',
    longDescription: 'Developed a modern task management tool that allows teams to collaborate in real-time. Features include drag-and-drop task boards, real-time notifications, team member assignments, and progress tracking.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Material-UI'],
    image: '/images/projects/task-manager.jpg',
    liveUrl: 'https://example-taskmanager.com',
    githubUrl: 'https://github.com/yourusername/task-manager',
    category: 'Web Development',
    featured: true,
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    description: 'Interactive weather dashboard with forecasts and location search.',
    longDescription: 'Created a responsive weather application that displays current weather conditions and 7-day forecasts. Features geolocation support, city search functionality, and beautiful data visualizations using charts.',
    technologies: ['React', 'TypeScript', 'OpenWeather API', 'Chart.js', 'CSS Modules'],
    image: '/images/projects/weather-dashboard.jpg',
    liveUrl: 'https://example-weather.netlify.app',
    githubUrl: 'https://github.com/yourusername/weather-dashboard',
    category: 'Web Development',
    featured: false,
  },
  {
    id: 4,
    title: 'Social Media Analytics',
    description: 'Analytics dashboard for tracking social media performance metrics.',
    longDescription: 'Built a comprehensive analytics platform that aggregates data from multiple social media platforms. Provides insights on engagement, reach, growth trends, and content performance with interactive charts and exportable reports.',
    technologies: ['Next.js', 'TypeScript', 'D3.js', 'REST APIs', 'Tailwind CSS'],
    image: '/images/projects/analytics.jpg',
    githubUrl: 'https://github.com/yourusername/social-analytics',
    category: 'Data Visualization',
    featured: true,
  },
  {
    id: 5,
    title: 'Portfolio CMS',
    description: 'Content management system for managing portfolio websites.',
    longDescription: 'Developed a headless CMS specifically designed for portfolio websites. Features include drag-and-drop page builder, image optimization, SEO tools, and markdown support for blog posts.',
    technologies: ['Next.js', 'Sanity.io', 'React', 'TypeScript', 'Tailwind CSS'],
    image: '/images/projects/cms.jpg',
    liveUrl: 'https://example-cms.vercel.app',
    githubUrl: 'https://github.com/yourusername/portfolio-cms',
    category: 'Web Development',
    featured: false,
  },
  {
    id: 6,
    title: 'Fitness Tracker Mobile App',
    description: 'Mobile application for tracking workouts and fitness goals.',
    longDescription: 'Created a cross-platform mobile app for fitness enthusiasts to log workouts, track progress, set goals, and visualize their fitness journey. Includes workout templates, exercise library, and progress photos.',
    technologies: ['React Native', 'TypeScript', 'Firebase', 'Redux', 'Expo'],
    image: '/images/projects/fitness-app.jpg',
    githubUrl: 'https://github.com/yourusername/fitness-tracker',
    category: 'Mobile Development',
    featured: false,
  },
];

/**
 * Get featured projects
 *
 * Returns only projects marked as featured for display on the home page.
 * @returns {Project[]} Array of featured projects
 */
export const getFeaturedProjects = (): Project[] => {
  return projects.filter((project) => project.featured);
};

/**
 * Get projects by category
 *
 * Filters projects based on the specified category.
 * @param {string} category - The category to filter by
 * @returns {Project[]} Array of projects in the specified category
 */
export const getProjectsByCategory = (category: string): Project[] => {
  return projects.filter((project) => project.category === category);
};

/**
 * Get project by ID
 *
 * Finds and returns a specific project by its ID.
 * @param {number} id - The project ID
 * @returns {Project | undefined} The project object or undefined if not found
 */
export const getProjectById = (id: number): Project | undefined => {
  return projects.find((project) => project.id === id);
};

/**
 * Get all unique categories
 *
 * Returns an array of all unique project categories.
 * @returns {string[]} Array of category names
 */
export const getCategories = (): string[] => {
  const categories = projects.map((project) => project.category);
  return Array.from(new Set(categories));
};
