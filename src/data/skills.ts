/**
 * Skills Data
 *
 * This file contains all skills and technologies for the portfolio.
 * Skills are organized by category for better presentation on the About page.
 */

import { Skill } from '@/types';

/**
 * Array of skills and technologies
 *
 * Each skill includes name, category, and optional proficiency level.
 * Modify this array to update your skills on the website.
 */
export const skills: Skill[] = [
  // Frontend Technologies
  {
    name: 'React',
    category: 'Frontend',
    level: 5,
  },
  {
    name: 'Next.js',
    category: 'Frontend',
    level: 5,
  },
  {
    name: 'TypeScript',
    category: 'Frontend',
    level: 4,
  },
  {
    name: 'JavaScript',
    category: 'Frontend',
    level: 5,
  },
  {
    name: 'HTML5',
    category: 'Frontend',
    level: 5,
  },
  {
    name: 'CSS3',
    category: 'Frontend',
    level: 5,
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    level: 4,
  },
  {
    name: 'Redux',
    category: 'Frontend',
    level: 4,
  },

  // Backend Technologies
  {
    name: 'Node.js',
    category: 'Backend',
    level: 4,
  },
  {
    name: 'Express.js',
    category: 'Backend',
    level: 4,
  },
  {
    name: 'Python',
    category: 'Backend',
    level: 3,
  },
  {
    name: 'REST APIs',
    category: 'Backend',
    level: 4,
  },
  {
    name: 'GraphQL',
    category: 'Backend',
    level: 3,
  },

  // Database Technologies
  {
    name: 'MongoDB',
    category: 'Database',
    level: 4,
  },
  {
    name: 'PostgreSQL',
    category: 'Database',
    level: 3,
  },
  {
    name: 'Firebase',
    category: 'Database',
    level: 4,
  },
  {
    name: 'MySQL',
    category: 'Database',
    level: 3,
  },

  // Development Tools
  {
    name: 'Git',
    category: 'Tools',
    level: 5,
  },
  {
    name: 'GitHub',
    category: 'Tools',
    level: 5,
  },
  {
    name: 'VS Code',
    category: 'Tools',
    level: 5,
  },
  {
    name: 'Docker',
    category: 'Tools',
    level: 3,
  },
  {
    name: 'Webpack',
    category: 'Tools',
    level: 3,
  },
  {
    name: 'Jest',
    category: 'Tools',
    level: 4,
  },

  // Cloud & Deployment
  {
    name: 'Vercel',
    category: 'Cloud',
    level: 4,
  },
  {
    name: 'Netlify',
    category: 'Cloud',
    level: 4,
  },
  {
    name: 'AWS',
    category: 'Cloud',
    level: 3,
  },
  {
    name: 'Heroku',
    category: 'Cloud',
    level: 3,
  },
];

/**
 * Get skills by category
 *
 * Filters and returns skills belonging to a specific category.
 * @param {string} category - The category to filter by
 * @returns {Skill[]} Array of skills in the specified category
 */
export const getSkillsByCategory = (category: string): Skill[] => {
  return skills.filter((skill) => skill.category === category);
};

/**
 * Get all unique skill categories
 *
 * Returns an array of all unique skill categories.
 * @returns {string[]} Array of category names
 */
export const getSkillCategories = (): string[] => {
  const categories = skills.map((skill) => skill.category);
  return Array.from(new Set(categories));
};

/**
 * Group skills by category
 *
 * Returns an object with categories as keys and arrays of skills as values.
 * @returns {Record<string, Skill[]>} Object with categorized skills
 */
export const getSkillsGroupedByCategory = (): Record<string, Skill[]> => {
  return skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);
};
