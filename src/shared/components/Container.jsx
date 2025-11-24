import React from 'react';

const Container = ({ 
  children, 
  className = '',
  maxWidth = 'default',
  ...props 
}) => {
  const maxWidths = {
    sm: 'max-w-4xl',
    default: 'max-w-7xl',
    lg: 'max-w-8xl',
    full: 'max-w-none'
  };
  
  const classes = `${maxWidths[maxWidth]} mx-auto px-4 sm:px-6 lg:px-8 ${className}`;
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export default Container;
