import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowDown, FiGithub, FiLinkedin, FiDownload, FiInstagram, FiTwitter, FiPhone } from 'react-icons/fi';
import { Button, Section, Container } from '../../shared/components';
import { PORTFOLIO_INFO, SOCIAL_LINKS } from '../../shared/constants';
import { useTranslation } from 'react-i18next';
import { scrollToElement } from '../../shared/utils';

const HeroSection = () => {
  const { t } = useTranslation();
  const [currentText, setCurrentText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [textIndex, setTextIndex] = useState(0);
  
  const texts = React.useMemo(() => [
    t('hero.roles.fullStack', 'Full Stack Developer'),
    t('hero.roles.reactSpecialist', 'React Specialist'),
    t('hero.roles.problemSolver', 'Problem Solver'),
    t('hero.roles.creativeThinker', 'Creative Thinker'),
    t('hero.roles.passionateCoder', 'Passionate Coder')
  ], [t]);

  // Typewriter effect
  useEffect(() => {
    if (!isTyping) return;

    const currentFullText = texts[textIndex];
    
    if (currentText.length < currentFullText.length) {
      const timeout = setTimeout(() => {
        setCurrentText(currentFullText.slice(0, currentText.length + 1));
      }, 100);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setIsTyping(false);
        setTimeout(() => {
          setCurrentText('');
          setTextIndex((prev) => (prev + 1) % texts.length);
          setIsTyping(true);
        }, 2000);
      }, 1500);
      return () => clearTimeout(timeout);
    }
  }, [currentText, isTyping, textIndex, texts]);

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

  const cursorVariants = {
    blink: {
      opacity: [1, 0, 1],
      transition: {
        duration: 1,
        repeat: Infinity,
        repeatType: "loop"
      }
    }
  };

  const floatingVariants = {
    float: {
      y: [-50, 50, -50],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const handleScrollDown = () => {
    scrollToElement('about');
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

  return (
    <Section id="home" background="default" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-20 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-40 right-20 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20"
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 left-1/2 transform -translate-x-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <Container className="relative z-10">
        <motion.div
          className="text-center max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Greeting */}
          <motion.div
            className="text-lg md:text-xl text-gray-600 mb-4"
            variants={itemVariants}
          >
            👋 {t('hero.greeting', 'Hello, I\'m')}
          </motion.div>

          {/* Name */}
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-gray-900 dark:text-white mb-6"
            variants={itemVariants}
          >
            {PORTFOLIO_INFO.name.split(' ').map((name, index) => (
              <motion.span
                key={index}
                className="inline-block mr-4"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {name}
              </motion.span>
            ))}
          </motion.h1>

          {/* Animated Title */}
          <motion.div
            className="text-2xl md:text-3xl lg:text-4xl text-blue-600 font-semibold mb-8 h-16 flex items-center justify-center"
            variants={itemVariants}
          >
            <span className="mr-2">{t('hero.title')}</span>
            <span className="text-gray-900 dark:text-white">|</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={textIndex}
                className="ml-2 text-gray-900 dark:text-white"
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                {currentText}
                {isTyping && (
                  <motion.span
                    className="inline-block w-0.5 h-6 bg-blue-600 ml-1"
                    variants={cursorVariants}
                    animate="blink"
                  />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          {/* Description */}
          <motion.p
            className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            {t('hero.subtitle')}
          </motion.p>

          {/* Call to Action Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            variants={itemVariants}
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="primary"
                size="lg"
                onClick={() => scrollToElement('projects')}
                className="group shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <span>{t('hero.viewWork')}</span>
                <motion.span
                  className="ml-2 inline-block"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  →
                </motion.span>
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="outline"
                size="lg"
                onClick={handleDownloadCV}
                className="group shadow-lg hover:shadow-xl transition-all duration-300 border-2"
              >
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <FiDownload className="mr-2 inline-block" />
                </motion.div>
                <span>{t('hero.downloadCV')}</span>
              </Button>
            </motion.div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex justify-center space-x-6 mb-8"
            variants={itemVariants}
          >
            {Object.entries(SOCIAL_LINKS).map(([platform, url], index) => {
              const icons = {
                github: FiGithub,
                linkedin: FiLinkedin,
                twitter: FiTwitter,
                instagram: FiInstagram,
                whatsapp: FiPhone
              };
              const Icon = icons[platform];
              
              // Skip if no icon is available for this platform
              if (!Icon) return null;
              
              return (
                <motion.a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 relative group"
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5, type: "spring", stiffness: 200 }}
                  whileHover={{ 
                    scale: 1.2, 
                    y: -5,
                    rotate: [0, -10, 10, -10, 0],
                    transition: { duration: 0.5 }
                  }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon className="w-6 h-6 relative z-10" />
                  <motion.div
                    className="absolute inset-0 bg-blue-600 rounded-full opacity-0 group-hover:opacity-20 blur-xl"
                    initial={{ scale: 0.8 }}
                    whileHover={{ scale: 1.5 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              );
            })}
          </motion.div>

          {/* Scroll Down Indicator */}
          <motion.div
            className="flex justify-center mt-10"
            variants={itemVariants}
          >
            <motion.button
              onClick={handleScrollDown}
              className="p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-300 text-gray-600 hover:text-blue-600"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              animate="float"
              variants={floatingVariants}
              aria-label="Scroll to next section"
            >
              <FiArrowDown className="w-6 h-6" />
            </motion.button>
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  );
};

export default HeroSection;
