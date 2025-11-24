import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiExternalLink, FiGithub, FiFilter, FiX, FiCalendar,
  FiCode, FiEye, FiStar, FiArrowRight
} from 'react-icons/fi';
import { Card, Section, Container, Button } from '../../shared/components';
import { PROJECTS, PROJECT_CATEGORIES } from '../../shared/constants';
import { useTranslation } from 'react-i18next';

const ProjectsSection = () => {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Get translated projects
  const getTranslatedProjects = () => {
    return PROJECTS.map(project => ({
      ...project,
      title: t(`projects.items.${project.id}.title`, project.title),
      description: t(`projects.items.${project.id}.description`, project.description)
    }));
  };

  const translatedProjects = getTranslatedProjects();
  const filteredProjects = selectedCategory === 'all' 
    ? translatedProjects 
    : translatedProjects.filter(project => project.category === selectedCategory);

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

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.2,
        ease: "easeIn"
      }
    }
  };

  const openProjectModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeProjectModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  // Placeholder image component
  const ProjectImage = ({ project, className = "" }) => (
    <div className={`bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg ${className}`}>
      <div className="w-full h-full flex items-center justify-center text-white">
        <div className="text-center">
          <FiCode className="w-12 h-12 mx-auto mb-2" />
          <h3 className="font-semibold text-lg">{project.title}</h3>
          <p className="text-sm opacity-80">{project.category}</p>
        </div>
      </div>
    </div>
  );

  return (
    <Section id="projects" background="white">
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
              {t('projects.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t('projects.subtitle')}
            </p>
          </motion.div>

          {/* Filter Categories */}
          <motion.div className="flex flex-wrap justify-center gap-4 mb-12" variants={itemVariants}>
            {PROJECT_CATEGORIES.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-200 flex items-center gap-2 ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiFilter className="w-4 h-4" />
                {category.label}
                <span className="ml-1 text-sm opacity-80">({category.count})</span>
              </motion.button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                whileHover="hover"
                className="group"
              >
                <Card className="h-full overflow-hidden">
                  {/* Project Image */}
                  <div className="relative overflow-hidden rounded-t-lg">
                    <ProjectImage 
                      project={project} 
                      className="h-48 w-full"
                    />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-4">
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => openProjectModal(project)}
                          className="flex items-center gap-2"
                        >
                          <FiEye className="w-4 h-4" />
                          {t('projects.viewDetails', 'View Details')}
                        </Button>
                      </div>
                    </div>

                    {/* Featured Badge */}
                    {project.featured && (
                      <div className="absolute top-4 right-4">
                        <div className="bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                          <FiStar className="w-3 h-3" />
                          {t('projects.featured', 'Featured')}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <FiCalendar className="w-4 h-4" />
                        {project.year}
                      </div>
                    </div>

                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                          +{project.technologies.length - 3} {t('projects.more', 'more')}
                        </span>
                      )}
                    </div>

                    {/* Project Links */}
                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(project.demoUrl, '_blank')}
                        className="flex items-center gap-2 flex-1"
                      >
                        <FiExternalLink className="w-4 h-4" />
                        {t('projects.liveDemo', 'Live Demo')}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(project.githubUrl, '_blank')}
                        className="flex items-center gap-2 flex-1"
                      >
                        <FiGithub className="w-4 h-4" />
                        {t('projects.code', 'Code')}
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Call to Action */}
          <motion.div
            className="text-center mt-16"
            variants={itemVariants}
          >
            <p className="text-lg text-gray-600 mb-6">
              {t('projects.wantToSeeMore', 'Want to see more of my work or collaborate on a project?')}
            </p>
            <Button
              variant="primary"
              size="lg"
              onClick={() => window.location.href = '#contact'}
              className="flex items-center gap-2 mx-auto"
            >
              {t('projects.letsWorkTogether', 'Let\'s Work Together')}
              <FiArrowRight className="w-5 h-5" />
            </Button>
          </motion.div>
        </motion.div>

        {/* Project Modal */}
        <AnimatePresence>
          {isModalOpen && selectedProject && (
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeProjectModal}
            >
              <motion.div
                className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="p-6 border-b border-gray-200 flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {selectedProject.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <FiCalendar className="w-4 h-4" />
                        {selectedProject.year}
                      </span>
                      <span className="capitalize">{selectedProject.category}</span>
                      {selectedProject.featured && (
                        <span className="flex items-center gap-1 text-yellow-600">
                          <FiStar className="w-4 h-4" />
                          {t('projects.featured', 'Featured')}
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={closeProjectModal}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <FiX className="w-6 h-6" />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="p-6">
                  {/* Project Image */}
                  <div className="mb-6">
                    <ProjectImage 
                      project={selectedProject} 
                      className="h-64 w-full"
                    />
                  </div>

                  {/* Description */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      {t('projects.description', 'Project Description')}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      {t('projects.technologies', 'Technologies Used')}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-4 py-2 bg-blue-100 text-blue-800 text-sm font-medium rounded-lg"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Project Links */}
                  <div className="flex gap-4">
                    <Button
                      variant="primary"
                      onClick={() => window.open(selectedProject.demoUrl, '_blank')}
                      className="flex items-center gap-2 flex-1"
                    >
                      <FiExternalLink className="w-5 h-5" />
                      {t('projects.viewLiveDemo', 'View Live Demo')}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => window.open(selectedProject.githubUrl, '_blank')}
                      className="flex items-center gap-2 flex-1"
                    >
                      <FiGithub className="w-5 h-5" />
                      {t('projects.viewSourceCode', 'View Source Code')}
                    </Button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </Section>
  );
};

export default ProjectsSection;
