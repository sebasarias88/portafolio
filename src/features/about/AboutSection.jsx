import React from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiCode, FiAward, FiMapPin, FiMail, FiCalendar, FiDownload } from 'react-icons/fi';
import { Card, Button, Section, Container } from '../../shared/components';
import { useTranslation } from 'react-i18next';
import { PORTFOLIO_INFO, SKILLS } from '../../shared/constants';

const AboutSection = () => {
  const { t } = useTranslation();
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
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
      scale: 1.02,
      y: -5,
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    }
  };

  const handleDownloadCV = () => {
    try {
      const link = document.createElement('a');
      // Use absolute path for better compatibility
      link.href = `${window.location.origin}${PORTFOLIO_INFO.cvUrl}`;
      link.download = 'CV_Sebastian_Arias.pdf';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      
      // Append to body, click, and remove
      document.body.appendChild(link);
      link.click();
      
      // Clean up after a short delay
      setTimeout(() => {
        document.body.removeChild(link);
      }, 100);
    } catch (error) {
      console.error('Error downloading CV:', error);
      // Fallback: open in new tab if download fails
      window.open(PORTFOLIO_INFO.cvUrl, '_blank');
    }
  };

  const stats = [
    { label: t('about.stats.yearsExperience', 'Years Experience'), value: '3+', icon: FiCalendar },
    { label: t('about.stats.projectsCompleted', 'Projects Completed'), value: '20+', icon: FiCode },
    { label: t('about.stats.technologies', 'Technologies'), value: '15+', icon: FiAward },
    { label: t('about.stats.happyClients', 'Happy Clients'), value: '10+', icon: FiUser }
  ];

  const achievements = [
    {
      title: t('about.achievements.fullStack.title', 'Full Stack Development'),
      description: t('about.achievements.fullStack.description', 'Built scalable web applications using modern technologies'),
      year: '2023'
    },
    {
      title: t('about.achievements.react.title', 'React Specialist'),
      description: t('about.achievements.react.description', 'Developed complex user interfaces with React ecosystem'),
      year: '2022'
    },
    {
      title: t('about.achievements.problemSolver.title', 'Problem Solver'),
      description: t('about.achievements.problemSolver.description', 'Solved complex technical challenges in production environments'),
      year: '2021'
    }
  ];

  return (
    <Section id="about" background="white">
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
              {t('about.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t('about.subtitle')}
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Column - Photo and Personal Info */}
            <motion.div variants={itemVariants}>
              {/* Profile Photo */}
              <motion.div
                className="relative mb-8"
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
              >
                <div className="w-80 h-80 mx-auto relative">
                  {/* Placeholder for profile photo */}
                  <motion.div 
                    className="w-full h-full bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white text-6xl font-bold shadow-2xl relative overflow-hidden"
                    animate={{
                      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-400/80 to-purple-600/80 backdrop-blur-sm" />
                    <span className="relative z-10">SA</span>
                  </motion.div>
                  {/* Decorative elements with enhanced animations */}
                  <motion.div 
                    className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full shadow-lg"
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 180, 360]
                    }}
                    transition={{ 
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  <motion.div 
                    className="absolute -bottom-4 -left-4 w-6 h-6 bg-pink-400 rounded-full shadow-lg"
                    animate={{ 
                      scale: [1, 1.3, 1],
                      rotate: [360, 180, 0]
                    }}
                    transition={{ 
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </div>
              </motion.div>

              {/* Personal Information */}
              <Card className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('about.personalInfo', 'Personal Information')}</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <FiUser className="w-5 h-5 text-blue-600" />
                    <span className="text-gray-700">{PORTFOLIO_INFO.name}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <FiMapPin className="w-5 h-5 text-blue-600" />
                    <span className="text-gray-700">{PORTFOLIO_INFO.location}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <FiMail className="w-5 h-5 text-blue-600" />
                    <span className="text-gray-700">{PORTFOLIO_INFO.email}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <FiCode className="w-5 h-5 text-blue-600" />
                    <span className="text-gray-700">{PORTFOLIO_INFO.title}</span>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Right Column - Story and Skills */}
            <motion.div variants={itemVariants} className="space-y-8">
              {/* Personal Story */}
              <motion.div
                variants={cardVariants}
                whileHover="hover"
              >
                <Card className="p-6 bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/20 border-2 border-blue-100 dark:border-blue-800">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                    <motion.span
                      className="inline-block mr-2"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                    >
                      ✨
                    </motion.span>
                    {t('about.myStory', 'My Story')}
                  </h3>
                  <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6 }}
                    >
                      {t('about.myStoryContent', t('about.description'))}
                    </motion.p>
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="text-gray-600 dark:text-gray-400 italic"
                    >
                      {t('about.secondDescription', 'When I\'m not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community.')}
                    </motion.p>
                  </div>
                </Card>
              </motion.div>

              {/* Key Skills */}
              <motion.div
                variants={cardVariants}
                whileHover="hover"
              >
                <Card className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('about.keySkills', 'Key Skills')}</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(SKILLS).map(([category, skills], categoryIndex) => (
                      <motion.div 
                        key={category} 
                        className="space-y-2"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                      >
                        <h4 className="font-semibold text-gray-800 dark:text-gray-200 capitalize">
                          {category}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {skills.slice(0, 3).map((skill, skillIndex) => (
                            <motion.span
                              key={skill}
                              className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full cursor-default"
                              whileHover={{ scale: 1.1, y: -2 }}
                              initial={{ opacity: 0, scale: 0.8 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ 
                                type: "spring", 
                                stiffness: 400,
                                duration: 0.3, 
                                delay: (categoryIndex * 0.1) + (skillIndex * 0.05) 
                              }}
                            >
                              {skill}
                            </motion.span>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            </motion.div>
          </div>

          {/* Statistics Section */}
          <motion.div
            className="mt-16"
            variants={itemVariants}
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    className="text-center"
                    variants={cardVariants}
                    whileHover={{ scale: 1.05 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="p-6">
                      <Icon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                      <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                        {stat.value}
                      </div>
                      <div className="text-gray-600 text-sm">
                        {stat.label}
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Achievements Section */}
          <motion.div
            className="mt-16"
            variants={itemVariants}
          >
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
              {t('about.professionalAchievements', 'Professional Achievements')}
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  variants={cardVariants}
                  whileHover={{ y: -5 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 h-full">
                    <div className="text-sm text-blue-600 font-semibold mb-2">
                      {achievement.year}
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                      {achievement.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {achievement.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            className="mt-16 text-center"
            variants={itemVariants}
          >
            <div className="flex flex-wrap justify-center gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => window.location.href = '#contact'}
                  className="shadow-lg hover:shadow-xl transition-shadow"
                >
                  {t('about.getInTouch', 'Get In Touch')}
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => window.location.href = '#projects'}
                  className="shadow-lg hover:shadow-xl transition-shadow"
                >
                  {t('about.viewMyWork', 'View My Work')}
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleDownloadCV}
                  className="bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2"
                >
                  <FiDownload className="w-5 h-5" />
                  {t('hero.downloadCV', 'Download CV')}
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  );
};

export default AboutSection;
