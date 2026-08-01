import React, { useId } from 'react';
import Input, { InputProps } from './Input';

export interface TextFieldProps extends InputProps {
  label: string;
  description?: string;
  error?: string;
}

const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(({
  label,
  description,
  error,
  id,
  className = '',
  ...props
}, ref) => {
  const generatedId = useId();
  const inputId = id || generatedId;
  const descriptionId = `${inputId}-desc`;
  const errorId = `${inputId}-error`;

  const hasDescription = Boolean(description);
  const hasError = Boolean(error);
  
  const ariaDescribedBy = [
    hasDescription ? descriptionId : null,
    hasError ? errorId : null
  ].filter(Boolean).join(' ');

  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      <label
        htmlFor={inputId}
        className="font-sans text-xs font-semibold uppercase tracking-wider text-base-ink"
      >
        {label}
      </label>
      
      <Input
        ref={ref}
        id={inputId}
        hasError={hasError}
        aria-describedby={ariaDescribedBy || undefined}
        {...props}
      />

      {hasDescription && !hasError && (
        <p
          id={descriptionId}
          className="font-sans text-[11px] text-muted-ink leading-normal"
        >
          {description}
        </p>
      )}

      {hasError && (
        <p
          id={errorId}
          className="font-sans text-[11px] text-red-600 leading-normal font-medium"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
});

TextField.displayName = 'TextField';

export default TextField;
