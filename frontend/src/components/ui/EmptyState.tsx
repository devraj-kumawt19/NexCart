import React from 'react';
import Button from './Button';

export interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export default function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  icon,
  children,
  className = '',
}: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center text-center p-8 border border-dashed border-base-ink/10 rounded-lg bg-surface-light/30 max-w-md mx-auto ${className}`}>
      {/* Icon */}
      {icon && (
        <div className="mb-4 text-muted-ink" aria-hidden="true">
          {icon}
        </div>
      )}

      {/* Main Copy */}
      <h3 className="font-display text-lg text-base-ink font-semibold uppercase tracking-wide mb-2">
        {title}
      </h3>
      <p className="font-sans text-xs text-muted-ink leading-relaxed mb-6">
        {description}
      </p>

      {/* Main CTA */}
      {actionLabel && onAction && (
        <Button 
          variant="primary" 
          size="sm" 
          onClick={onAction}
          className="mb-4"
        >
          {actionLabel}
        </Button>
      )}

      {/* Custom secondary components or links */}
      {children && <div className="w-full mt-2 flex flex-col gap-2">{children}</div>}
    </div>
  );
}
