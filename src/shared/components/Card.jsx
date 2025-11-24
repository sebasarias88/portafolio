import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ 
  children, 
  variant = 'default',
  className = '',
  onClick,
  hover = true,
  ...props 
}) => {
  const baseClasses = 'bg-white rounded-lg border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variants = {
    default: 'border-gray-200 shadow-sm hover:shadow-md',
    elevated: 'border-gray-200 shadow-md hover:shadow-lg',
    outline: 'border-gray-300 shadow-none hover:border-gray-400',
    interactive: 'border-gray-200 shadow-sm hover:shadow-md cursor-pointer'
  };
  
  const classes = `${baseClasses} ${variants[variant]} ${className}`;
  
  const MotionComponent = hover ? motion.div : 'div';
  
  return (
    <MotionComponent
      className={classes}
      onClick={onClick}
      whileHover={hover ? { y: -2 } : {}}
      whileTap={onClick ? { scale: 0.98 } : {}}
      {...props}
    >
      {children}
    </MotionComponent>
  );
};

export default Card;
