import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'neutral' | 'accent' | 'success' | 'warning' | 'error';
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(({
  children,
  className = '',
  variant = 'neutral',
  ...props
}, ref) => {
  const baseClasses = 'inline-flex items-center px-2 py-0.5 text-[9px] font-mono font-bold tracking-wider uppercase rounded-sm border';
  
  const variantClasses = {
    neutral: 'bg-surface-light text-muted-ink border-base-ink/10',
    accent: 'bg-focal-accent/15 text-base-ink border-focal-accent/30',
    success: 'bg-green-50 text-green-700 border-green-200',
    warning: 'bg-amber-50 text-amber-700 border-amber-200',
    error: 'bg-red-50 text-red-700 border-red-200',
  };

  return (
    <span
      ref={ref}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
});

Badge.displayName = 'Badge';

export default Badge;
