import React from 'react';

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  aligned?: 'left' | 'center';
  showDivider?: boolean;
  className?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  aligned = 'left',
  showDivider = true,
  className = '',
}: SectionHeaderProps) {
  const containerClasses = aligned === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col gap-2 ${containerClasses} ${className}`}>
      {/* Title */}
      <h2 className="font-display text-2xl md:text-3xl text-base-ink font-semibold uppercase tracking-wide">
        {title}
      </h2>
      
      {/* Subtitle */}
      {subtitle && (
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-muted-ink leading-relaxed max-w-xl">
          {subtitle}
        </p>
      )}

      {/* Optional decorative hairline */}
      {showDivider && (
        <div className="w-12 h-[1px] bg-focal-accent mt-2" aria-hidden="true" />
      )}
    </div>
  );
}
