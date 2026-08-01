import React, { useState } from 'react';

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt: string;
  fallback: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function Avatar({
  src,
  alt,
  fallback,
  size = 'md',
  className = '',
  ...props
}: AvatarProps) {
  const [error, setError] = useState(false);

  const baseClasses = 'relative flex shrink-0 overflow-hidden bg-surface-light border border-base-ink/10 select-none items-center justify-center font-mono font-bold text-base-ink rounded-full';
  
  const sizeClasses = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-12 w-12 text-base',
  };

  return (
    <div
      className={`${baseClasses} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {src && !error ? (
        <img
          src={src}
          alt={alt}
          onError={() => setError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="uppercase tracking-wider" aria-label={alt}>
          {fallback.slice(0, 2)}
        </span>
      )}
    </div>
  );
}
