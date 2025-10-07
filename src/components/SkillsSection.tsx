/**
 * SkillsSection Component
 *
 * Displays skills organized by category with visual styling.
 * Used on the About page to showcase technical skills.
 */

import React from 'react';
import { getSkillsGroupedByCategory } from '@/data/skills';

/**
 * SkillsSection Component
 *
 * Renders all skills grouped by category.
 * Each skill is displayed as a badge with optional proficiency level.
 *
 * @returns {React.JSX.Element} The skills section component
 */
const SkillsSection: React.FC = () => {
  // Get skills grouped by category
  const skillsByCategory = getSkillsGroupedByCategory();

  return (
    <section className="py-8">
      <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-8 text-center">
        Skills & Technologies
      </h2>

      {/* Iterate through each skill category */}
      <div className="space-y-6">
        {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
          <div key={category} className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
            {/* Category Title */}
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
              {category}
            </h3>

            {/* Skills in this category */}
            <div className="flex flex-wrap gap-3">
              {categorySkills.map((skill) => (
                <div
                  key={skill.name}
                  className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg px-4 py-2 transition-all hover:bg-blue-100 dark:hover:bg-blue-900/50"
                >
                  <span className="text-gray-800 dark:text-white font-medium">
                    {skill.name}
                  </span>

                  {/* Optional: Display proficiency level */}
                  {skill.level && (
                    <div className="mt-1 flex gap-1">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <div
                          key={index}
                          className={`h-1 w-3 rounded-full ${
                            index < (skill.level ?? 0)
                              ? 'bg-blue-600 dark:bg-blue-400'
                              : 'bg-gray-300 dark:bg-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
