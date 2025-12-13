import React from 'react';

export function Button({ children, variant = 'primary', onClick, className = '', ...props }) {
  const baseClasses = 'px-6 py-3 rounded-lg font-medium transition-all duration-200 inline-flex items-center gap-2';
  
  const variants = {
    primary: 'bg-fill-inverted text-label-inverted hover:bg-opacity-90',
    secondary: 'bg-fill-secondary text-label-primary hover:bg-fill-tertiary',
    success: 'bg-status-finished text-label-primary hover:bg-opacity-90',
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}
