import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiMail, FiMapPin, FiPhone, FiSend, FiCheck, FiAlertCircle,
  FiGithub, FiLinkedin, FiTwitter, FiInstagram, FiMessageCircle
} from 'react-icons/fi';
import { Card, Section, Container, Button, WhatsAppButton } from '../../shared/components';
import { PORTFOLIO_INFO, SOCIAL_LINKS } from '../../shared/constants';
import { useTranslation } from 'react-i18next';
import { useContactForm } from './useContactForm';

const ContactSection = () => {
  const { t } = useTranslation();
  const {
    formData,
    errors,
    isSubmitting,
    submitStatus,
    handleChange,
    handleBlur,
    handleSubmit
  } = useContactForm();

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
      scale: 1.02,
      y: -5,
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    }
  };

  const contactInfo = [
    {
      icon: FiMail,
      title: t('contact.email', 'Email'),
      value: PORTFOLIO_INFO.email,
      link: `mailto:${PORTFOLIO_INFO.email}`,
      color: 'blue'
    },
    {
      icon: FiMapPin,
      title: t('contact.location', 'Location'),
      value: PORTFOLIO_INFO.location,
      color: 'green'
    },
    {
      icon: FiPhone,
      title: t('contact.phone', 'Phone'),
      value: PORTFOLIO_INFO.phone,
      link: 'tel:+573016611852',
      color: 'purple'
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      blue: {
        bg: 'bg-blue-50 dark:bg-blue-900/20',
        border: 'border-blue-200 dark:border-blue-700',
        text: 'text-blue-800 dark:text-blue-300',
        icon: 'text-blue-600 dark:text-blue-400'
      },
      green: {
        bg: 'bg-green-50 dark:bg-green-900/20',
        border: 'border-green-200 dark:border-green-700',
        text: 'text-green-800 dark:text-green-300',
        icon: 'text-green-600 dark:text-green-400'
      },
      purple: {
        bg: 'bg-purple-50 dark:bg-purple-900/20',
        border: 'border-purple-200 dark:border-purple-700',
        text: 'text-purple-800 dark:text-purple-300',
        icon: 'text-purple-600 dark:text-purple-400'
      }
    };
    return colorMap[color] || colorMap.blue;
  };

  const renderSocialLink = (platform, url) => {
    const icons = {
      github: FiGithub,
      linkedin: FiLinkedin,
      twitter: FiTwitter,
      instagram: FiInstagram
    };
    
    const Icon = icons[platform];
    if (!Icon) return null;

    return (
      <motion.a
        key={platform}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 bg-gray-100 hover:bg-blue-100 text-gray-700 hover:text-blue-600 rounded-lg transition-all duration-200"
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
      >
        <Icon className="w-5 h-5" />
      </motion.a>
    );
  };

  return (
    <Section id="contact" background="default">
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
              {t('contact.getInTouch', 'Get In Touch')}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t('contact.subtitle', 'Ready to start a project or just want to chat? Let\'s connect!')}
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  {t('contact.letsConnect', 'Let\'s Connect')}
                </h3>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  {t('contact.description', 'I\'m always interested in new opportunities and exciting projects. Whether you have a question or just want to say hi, I\'ll try my best to get back to you!')}
                </p>
              </div>

              {/* Contact Info Cards */}
              <div className="space-y-4">
                {contactInfo.map((info) => {
                  const colors = getColorClasses(info.color);
                  const Icon = info.icon;
                  
                  return (
                    <motion.div
                      key={info.title}
                      variants={cardVariants}
                      whileHover="hover"
                      className="group"
                    >
                      <Card className={`${colors.bg} ${colors.border} border-2`}>
                        <div className="flex items-center space-x-4 p-4">
                          <div className={`p-4 rounded-lg bg-white dark:bg-gray-800 ${colors.icon}`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                              {info.title}
                            </h4>
                            {info.link ? (
                              <a
                                href={info.link}
                                className={`${colors.text} hover:underline transition-colors text-base`}
                              >
                                {info.value}
                              </a>
                            ) : (
                              <p className={`${colors.text} text-base`}>{info.value}</p>
                            )}
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>

              {/* Social Media Links */}
              <div>
                                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    {t('contact.followMe', 'Follow Me')}
                  </h4>
                <div className="flex gap-3">
                  {Object.entries(SOCIAL_LINKS).map(([platform, url]) => 
                    renderSocialLink(platform, url)
                  )}
                </div>
              </div>

              {/* WhatsApp Button */}
              <div className="mt-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  {t('contact.quickContact', 'Quick Contact')}
                </h4>
                <WhatsAppButton size="lg" className="w-full justify-center" />
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div variants={itemVariants}>
              <Card className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <FiMessageCircle className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {t('contact.sendMessageTitle')}
                  </h3>
                </div>

                {/* Success/Error Messages */}
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3"
                  >
                    <FiCheck className="w-5 h-5 text-green-600" />
                    <p className="text-green-800 font-medium">
                      {t('contact.success')}
                    </p>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3"
                  >
                    <FiAlertCircle className="w-5 h-5 text-red-600" />
                    <p className="text-red-800 font-medium">
                      {t('contact.error')}
                    </p>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('contact.name')} *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 ${
                        errors.name 
                          ? 'border-red-300 focus:border-red-300' 
                          : 'border-gray-300 dark:border-gray-600 focus:border-blue-500'
                      }`}
                      placeholder={t('contact.namePlaceholder', 'Your name')}
                    />
                    {errors.name && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-1 text-sm text-red-600 flex items-center gap-1"
                      >
                        <FiAlertCircle className="w-4 h-4" />
                        {errors.name}
                      </motion.p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('contact.email')} *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 ${
                        errors.email 
                          ? 'border-red-300 focus:border-red-300' 
                          : 'border-gray-300 dark:border-gray-600 focus:border-blue-500'
                      }`}
                      placeholder={t('contact.emailPlaceholder', 'your.email@example.com')}
                    />
                    {errors.email && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-1 text-sm text-red-600 flex items-center gap-1"
                      >
                        <FiAlertCircle className="w-4 h-4" />
                        {errors.email}
                      </motion.p>
                    )}
                  </div>

                  {/* Subject Field */}
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('contact.subject')} *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 ${
                        errors.subject 
                          ? 'border-red-300 focus:border-red-300' 
                          : 'border-gray-300 dark:border-gray-600 focus:border-blue-500'
                      }`}
                      placeholder={t('contact.subjectPlaceholder', 'What\'s this about?')}
                    />
                    {errors.subject && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-1 text-sm text-red-600 flex items-center gap-1"
                      >
                        <FiAlertCircle className="w-4 h-4" />
                        {errors.subject}
                      </motion.p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('contact.message')} *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors resize-none bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 ${
                        errors.message 
                          ? 'border-red-300 focus:border-red-300' 
                          : 'border-gray-300 dark:border-gray-600 focus:border-blue-500'
                      }`}
                      placeholder={t('contact.messagePlaceholder', 'Tell me about your project or just say hello...')}
                    />
                    {errors.message && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-1 text-sm text-red-600 flex items-center gap-1"
                      >
                        <FiAlertCircle className="w-4 h-4" />
                        {errors.message}
                      </motion.p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        {t('contact.sending')}
                      </>
                    ) : (
                      <>
                        <FiSend className="w-5 h-5" />
                        {t('contact.sendMessage')}
                      </>
                    )}
                  </Button>
                </form>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
};

export default ContactSection;
