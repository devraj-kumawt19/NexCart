import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export default function Card({
  children,
  className = '',
  hoverable = false,
  padding = 'md',
  ...props
}: CardProps) {
  const baseClasses = 'bg-base-alabaster border border-base-ink/10 rounded-md transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]';
  const hoverClasses = hoverable 
    ? 'hover:border-base-ink/20 hover:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]' 
    : '';

  const paddingClasses = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      className={`${baseClasses} ${hoverClasses} ${paddingClasses[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
