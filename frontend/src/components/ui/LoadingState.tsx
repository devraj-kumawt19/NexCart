import React from 'react';

export interface LoadingStateProps {
  message?: string;
  layout?: 'fullscreen' | 'block' | 'inline';
  className?: string;
}

export default function LoadingState({
  message = 'Loading...',
  layout = 'block',
  className = '',
}: LoadingStateProps) {
  const isInline = layout === 'inline';
  const isFullscreen = layout === 'fullscreen';

  const containerClasses = {
    fullscreen: 'fixed inset-0 z-50 bg-base-alabaster/80 backdrop-blur-sm min-h-screen flex flex-col items-center justify-center p-8 gap-3',
    block: 'flex flex-col items-center justify-center text-center p-8 gap-3 min-h-[250px]',
    inline: 'inline-flex items-center gap-2 p-1 text-left',
  };

  const spinnerSize = isInline ? 'h-3.5 w-3.5' : 'h-6 w-6';

  return (
    <div 
      className={`${containerClasses[layout]} ${className}`}
      role="status"
      aria-live="polite"
    >
      {/* Indeterminate Spinner */}
      <svg
        className={`animate-spin text-focal-accent ${spinnerSize}`}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="3.5"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>

      {/* Message Label */}
      {message && (
        <span className={`font-sans font-medium text-muted-ink uppercase tracking-widest ${
          isInline ? 'text-[9px]' : 'text-[11px] animate-pulse'
        }`}>
          {message}
        </span>
      )}
    </div>
  );
}
