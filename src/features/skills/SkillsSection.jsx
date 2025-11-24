import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiCode, FiDatabase, FiServer, FiTool, 
  FiFileText, FiLayers, FiGitBranch, FiPackage,
  FiZap, FiShield, FiGlobe, FiMonitor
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

  const progressVariants = {
    hidden: { width: 0 },
    visible: (level) => ({
      width: `${level}%`,
      transition: {
        duration: 1,
        delay: 0.5,
        ease: "easeOut"
      }
    })
  };

  // Technology icons mapping
  const getTechnologyIcon = (tech) => {
    const iconMap = {
      // Frontend
      'JavaScript': FiCode,
      'React': FiZap,
      'Next.js': FiGlobe,
      'TypeScript': FiCode,
      'HTML': FiFileText,
      'CSS': FiLayers,
      'TailwindCSS': FiLayers,
      
      // Backend
      'Node.js': FiServer,
      'Nest.js': FiServer,
      'Express.js': FiServer,
      'REST APIs': FiCode,
      'GraphQL': FiCode,
      
      // Database
      'MySQL': FiDatabase,
      'MongoDB': FiDatabase,
      'PostgreSQL': FiDatabase,
      'Redis': FiDatabase,
      
      // Tools
      'Git': FiGitBranch,
      'Docker': FiPackage,
      'AWS': FiGlobe,
      'Vercel': FiGlobe,
      'Figma': FiMonitor
    };
    
    return iconMap[tech] || FiCode;
  };

  // Skill levels (percentage of proficiency)
  const getSkillLevel = (tech) => {
    const levels = {
      // Frontend - High proficiency
      'JavaScript': 95,
      'React': 90,
      'Next.js': 85,
      'TypeScript': 80,
      'HTML': 95,
      'CSS': 90,
      'TailwindCSS': 85,
      
      // Backend - High proficiency
      'Node.js': 88,
      'Nest.js': 82,
      'Express.js': 85,
      'REST APIs': 90,
      'GraphQL': 75,
      
      // Database - Good proficiency
      'MySQL': 85,
      'MongoDB': 80,
      'PostgreSQL': 75,
      'Redis': 70,
      
      // Tools - Good proficiency
      'Git': 90,
      'Docker': 75,
      'AWS': 70,
      'Vercel': 85,
      'Figma': 65
    };
    
    return levels[tech] || 70;
  };

  // Category icons
  const categoryIcons = {
    frontend: FiMonitor,
    backend: FiServer,
    database: FiDatabase,
    tools: FiTool
  };

  // Category colors
  const categoryColors = {
    frontend: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-800',
      progress: 'bg-blue-500'
    },
    backend: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-800',
      progress: 'bg-green-500'
    },
    database: {
      bg: 'bg-purple-50',
      border: 'border-purple-200',
      text: 'text-purple-800',
      progress: 'bg-purple-500'
    },
    tools: {
      bg: 'bg-orange-50',
      border: 'border-orange-200',
      text: 'text-orange-800',
      progress: 'bg-orange-500'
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
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t('skills.subtitle')}
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {Object.entries(SKILLS).map(([category, skills]) => {
              const CategoryIcon = categoryIcons[category];
              const colors = categoryColors[category];
              
              return (
                <motion.div
                  key={category}
                  variants={cardVariants}
                  whileHover="hover"
                  className="space-y-6"
                >
                  {/* Category Header */}
                  <div className="flex items-center space-x-3 mb-6">
                    <div className={`p-3 rounded-lg ${colors.bg} ${colors.border} border`}>
                      <CategoryIcon className={`w-6 h-6 ${colors.text}`} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white capitalize">
                        {t(`skills.categories.${category}`, category)}
                      </h3>
                      <p className="text-gray-600">
                        {skills.length} {t('skills.technologies', 'technologies')}
                      </p>
                    </div>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-4">
                    {skills.map((skill) => {
                      const Icon = getTechnologyIcon(skill);
                      const level = getSkillLevel(skill);
                      
                      return (
                        <motion.div
                          key={skill}
                          className={`p-4 rounded-lg border transition-all duration-300 ${
                            hoveredSkill === skill 
                              ? `${colors.bg} ${colors.border} border-2` 
                              : 'bg-white border-gray-200'
                          }`}
                          onHoverStart={() => setHoveredSkill(skill)}
                          onHoverEnd={() => setHoveredSkill(null)}
                          whileHover={{ scale: 1.02 }}
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-3">
                              <Icon className={`w-5 h-5 ${colors.text}`} />
                              <span className="font-semibold text-gray-900 dark:text-white">
                                {skill}
                              </span>
                            </div>
                            <span className={`text-sm font-medium ${colors.text}`}>
                              {level}%
                            </span>
                          </div>
                          
                          {/* Progress Bar */}
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <motion.div
                              className={`h-2 rounded-full ${colors.progress}`}
                              variants={progressVariants}
                              custom={level}
                              initial="hidden"
                              whileInView="visible"
                              viewport={{ once: true }}
                            />
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Skills Summary */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {Object.entries(SKILLS).map(([category, skills]) => {
              const colors = categoryColors[category];
              const avgLevel = Math.round(
                skills.reduce((sum, skill) => sum + getSkillLevel(skill), 0) / skills.length
              );
              
              return (
                <motion.div
                  key={category}
                  variants={cardVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <Card className="text-center p-6">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full ${colors.bg} flex items-center justify-center`}>
                      <span className={`text-2xl font-bold ${colors.text}`}>
                        {avgLevel}%
                      </span>
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-white capitalize mb-2">
                      {category}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {t('skills.averageProficiency', 'Average proficiency')}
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
            <p className="text-lg text-gray-600 mb-6">
              {t('skills.readyToWork', 'Ready to bring these skills to your next project?')}
            </p>
            <motion.button
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-200"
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
