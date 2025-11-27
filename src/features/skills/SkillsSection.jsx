import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiCode, FiDatabase, FiServer, FiTool, 
  FiGlobe, FiPackage, FiGitBranch, FiCloud,
  FiZap, FiLayers, FiMonitor, FiSettings
} from 'react-icons/fi';
import { Card, Section, Container } from '../../shared/components';
import { SKILLS } from '../../shared/constants';
import { useTranslation } from 'react-i18next';

const SkillsSection = () => {
  const { t } = useTranslation();
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.05,
      y: -5,
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    }
  };

  const skillCardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (index) => ({
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        delay: index * 0.05,
        ease: "easeOut"
      }
    }),
    hover: {
      scale: 1.08,
      y: -8,
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    }
  };

  // Technology icons mapping
  const getTechnologyIcon = (tech) => {
    const iconMap = {
      // Frontend
      'React': FiZap,
      'Next.js': FiGlobe,
      'TypeScript': FiCode,
      'JavaScript': FiCode,
      'Tailwind CSS': FiLayers,
      
      // Backend
      'Node.js': FiServer,
      'NestJS': FiServer,
      'Express.js': FiServer,
      
      // Database
      'PostgreSQL': FiDatabase,
      'MySQL': FiDatabase,
      'MongoDB': FiDatabase,
      'Supabase': FiDatabase,
      'Firebase': FiDatabase,
      
      // APIs
      'REST': FiCode,
      'GraphQL': FiCode,
      'Postman': FiTool,
      
      // DevOps
      'Docker': FiPackage,
      'AWS': FiCloud,
      
      // Others
      'Git': FiGitBranch,
      'GitHub': FiGitBranch,
      'n8n': FiSettings
    };
    
    return iconMap[tech] || FiCode;
  };

  // Category icons
  const categoryIcons = {
    frontend: FiMonitor,
    backend: FiServer,
    database: FiDatabase,
    apis: FiGlobe,
    devops: FiCloud,
    others: FiTool
  };

  // Category colors with dark mode support
  const categoryColors = {
    frontend: {
      bg: 'bg-blue-50 dark:bg-blue-900/20',
      border: 'border-blue-200 dark:border-blue-700',
      text: 'text-blue-800 dark:text-blue-300',
      iconBg: 'bg-blue-100 dark:bg-blue-800',
      cardBg: 'bg-white dark:bg-gray-800',
      cardBorder: 'border-gray-200 dark:border-gray-700',
      hoverBg: 'bg-blue-50 dark:bg-blue-900/30'
    },
    backend: {
      bg: 'bg-green-50 dark:bg-green-900/20',
      border: 'border-green-200 dark:border-green-700',
      text: 'text-green-800 dark:text-green-300',
      iconBg: 'bg-green-100 dark:bg-green-800',
      cardBg: 'bg-white dark:bg-gray-800',
      cardBorder: 'border-gray-200 dark:border-gray-700',
      hoverBg: 'bg-green-50 dark:bg-green-900/30'
    },
    database: {
      bg: 'bg-purple-50 dark:bg-purple-900/20',
      border: 'border-purple-200 dark:border-purple-700',
      text: 'text-purple-800 dark:text-purple-300',
      iconBg: 'bg-purple-100 dark:bg-purple-800',
      cardBg: 'bg-white dark:bg-gray-800',
      cardBorder: 'border-gray-200 dark:border-gray-700',
      hoverBg: 'bg-purple-50 dark:bg-purple-900/30'
    },
    apis: {
      bg: 'bg-indigo-50 dark:bg-indigo-900/20',
      border: 'border-indigo-200 dark:border-indigo-700',
      text: 'text-indigo-800 dark:text-indigo-300',
      iconBg: 'bg-indigo-100 dark:bg-indigo-800',
      cardBg: 'bg-white dark:bg-gray-800',
      cardBorder: 'border-gray-200 dark:border-gray-700',
      hoverBg: 'bg-indigo-50 dark:bg-indigo-900/30'
    },
    devops: {
      bg: 'bg-orange-50 dark:bg-orange-900/20',
      border: 'border-orange-200 dark:border-orange-700',
      text: 'text-orange-800 dark:text-orange-300',
      iconBg: 'bg-orange-100 dark:bg-orange-800',
      cardBg: 'bg-white dark:bg-gray-800',
      cardBorder: 'border-gray-200 dark:border-gray-700',
      hoverBg: 'bg-orange-50 dark:bg-orange-900/30'
    },
    others: {
      bg: 'bg-gray-50 dark:bg-gray-800/50',
      border: 'border-gray-200 dark:border-gray-700',
      text: 'text-gray-800 dark:text-gray-300',
      iconBg: 'bg-gray-100 dark:bg-gray-700',
      cardBg: 'bg-white dark:bg-gray-800',
      cardBorder: 'border-gray-200 dark:border-gray-700',
      hoverBg: 'bg-gray-50 dark:bg-gray-800/70'
    }
  };

  return (
    <Section id="skills" background="default">
      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Section Header */}
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              {t('skills.title')}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {t('skills.subtitle')}
            </p>
          </motion.div>

          {/* Skills Grid by Category */}
          <div className="space-y-12 mb-16">
            {Object.entries(SKILLS).map(([category, skills]) => {
              const CategoryIcon = categoryIcons[category];
              const colors = categoryColors[category];
              
              return (
                <motion.div
                  key={category}
                  variants={itemVariants}
                  className="space-y-6"
                >
                  {/* Category Header */}
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`p-3 rounded-xl ${colors.iconBg} ${colors.border} border-2`}>
                      <CategoryIcon className={`w-6 h-6 ${colors.text}`} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white capitalize">
                        {t(`skills.categories.${category}`, category)}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {skills.length} {t('skills.technologies', 'technologies')}
                      </p>
                    </div>
                  </div>

                  {/* Skills Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {skills.map((skill, index) => {
                      const Icon = getTechnologyIcon(skill);
                      const isHovered = hoveredSkill === `${category}-${skill}`;
                      
                      return (
                        <motion.div
                          key={skill}
                          custom={index}
                          variants={skillCardVariants}
                          whileHover="hover"
                          className={`group relative ${colors.cardBg} ${colors.cardBorder} border rounded-xl p-4 transition-all duration-300 cursor-pointer ${
                            isHovered ? `${colors.hoverBg} ${colors.border} border-2 shadow-lg` : 'shadow-sm hover:shadow-md'
                          }`}
                          onHoverStart={() => setHoveredSkill(`${category}-${skill}`)}
                          onHoverEnd={() => setHoveredSkill(null)}
                        >
                          <div className="flex flex-col items-center justify-center space-y-3">
                            <div className={`p-3 rounded-lg ${colors.iconBg} transition-transform duration-300 group-hover:scale-110`}>
                              <Icon className={`w-6 h-6 ${colors.text}`} />
                            </div>
                            <span className={`text-sm font-semibold text-center ${colors.text} dark:text-gray-200 transition-colors duration-300`}>
                              {skill}
                            </span>
                          </div>
                          
                          {/* Hover effect overlay */}
                          <div className={`absolute inset-0 ${colors.hoverBg} rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`} />
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Skills Summary Cards */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12"
          >
            {Object.entries(SKILLS).map(([category, skills]) => {
              const CategoryIcon = categoryIcons[category];
              const colors = categoryColors[category];
              
              return (
                <motion.div
                  key={category}
                  variants={cardVariants}
                  whileHover="hover"
                >
                  <Card className={`text-center p-6 ${colors.cardBg} ${colors.border} border-2 h-full`}>
                    <div className={`w-14 h-14 mx-auto mb-3 rounded-xl ${colors.iconBg} flex items-center justify-center`}>
                      <CategoryIcon className={`w-7 h-7 ${colors.text}`} />
                    </div>
                    <h4 className="font-bold text-lg text-gray-900 dark:text-white capitalize mb-1">
                      {t(`skills.categories.${category}`, category)}
                    </h4>
                    <p className={`text-2xl font-bold ${colors.text} mb-1`}>
                      {skills.length}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {t('skills.technologies', 'technologies')}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Call to Action */}
          <motion.div
            className="text-center mt-16"
            variants={itemVariants}
          >
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
              {t('skills.readyToWork', 'Ready to bring these skills to your next project?')}
            </p>
            <motion.button
              className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = '#contact'}
            >
              {t('skills.letsWorkTogether', 'Let\'s Work Together')}
            </motion.button>
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  );
};

export default SkillsSection;
