import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({
  className = '',
  hasError = false,
  disabled = false,
  ...props
}, ref) => {
  const baseClasses = 'w-full font-sans text-sm px-4 py-2.5 bg-surface-light border text-base-ink transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] placeholder:text-muted-ink rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focal-accent focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  const borderClasses = hasError 
    ? 'border-red-500 focus-visible:ring-red-500' 
    : 'border-base-ink/10 focus-visible:ring-focal-accent';

  return (
    <input
      ref={ref}
      className={`${baseClasses} ${borderClasses} ${className}`}
      disabled={disabled}
      aria-invalid={hasError}
      {...props}
    />
  );
});

Input.displayName = 'Input';

export default Input;
