import React from 'react';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'rect' | 'circle';
}

export default function Skeleton({
  variant = 'rect',
  className = '',
  ...props
}: SkeletonProps) {
  const baseClasses = 'bg-base-ink/5 animate-pulse';
  
  const variantClasses = {
    text: 'h-3.5 w-full rounded-sm',
    rect: 'h-full w-full rounded-md',
    circle: 'h-full w-full rounded-full',
  };

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      aria-hidden="true"
      {...props}
    />
  );
}
