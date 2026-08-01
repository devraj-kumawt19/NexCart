import React from 'react';
import { AlertCircle } from 'lucide-react';
import Button from './Button';

export interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  className?: string;
}

export default function ErrorState({
  title = 'Something went wrong',
  message,
  onRetry,
  className = '',
}: ErrorStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center text-center p-8 border border-red-200/40 bg-red-50/20 rounded-lg max-w-md mx-auto ${className}`}>
      {/* Warning Icon */}
      <div className="mb-4 text-red-500" aria-hidden="true">
        <AlertCircle className="h-8 w-8 stroke-[1.5]" />
      </div>

      {/* Copy */}
      <h3 className="font-display text-base text-red-700 font-semibold uppercase tracking-wide mb-1.5">
        {title}
      </h3>
      <p className="font-sans text-xs text-red-600/80 leading-relaxed mb-6">
        {message}
      </p>

      {/* Retry Action */}
      {onRetry && (
        <Button 
          variant="secondary" 
          size="sm" 
          onClick={onRetry}
          className="border-red-200/40 text-red-700 hover:bg-red-50/50"
        >
          Try Again
        </Button>
      )}
    </div>
  );
}
