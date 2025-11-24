import React from 'react';
import { motion } from 'framer-motion';

const Section = ({ 
  children, 
  id,
  className = '',
  background = 'default',
  padding = 'default',
  ...props 
}) => {
  const backgrounds = {
    default: 'bg-gray-50',
    white: 'bg-white',
    dark: 'bg-gray-900 text-white',
    primary: 'bg-blue-600 text-white',
    secondary: 'bg-gray-100'
  };
  
  const paddings = {
    sm: 'py-8',
    default: 'py-16 sm:py-24',
    lg: 'py-20 sm:py-32'
  };
  
  const classes = `${backgrounds[background]} ${paddings[padding]} ${className}`;
  
  return (
    <motion.section
      id={id}
      className={classes}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      {...props}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </motion.section>
  );
};

export default Section;
