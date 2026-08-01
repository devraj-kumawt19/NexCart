import React, { useRef, useImperativeHandle } from 'react';
import { Search, X } from 'lucide-react';
import Input, { InputProps } from './Input';

export interface SearchInputProps extends Omit<InputProps, 'onChange'> {
  value: string;
  onChange: (value: string) => void;
  onClear?: () => void;
}

const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(({
  value,
  onChange,
  onClear,
  className = '',
  placeholder = 'Search...',
  ...props
}, ref) => {
  const inputRef = useRef<HTMLInputElement>(null);

  // Allow parents to register reference
  useImperativeHandle(ref, () => inputRef.current!);

  const handleClear = () => {
    onChange('');
    if (onClear) onClear();
    inputRef.current?.focus();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className={`relative w-full ${className}`}>
      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-ink pointer-events-none">
        <Search className="h-4 w-4 stroke-[1.5]" />
      </div>

      <Input
        ref={inputRef}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        className="pl-10 pr-10"
        {...props}
      />

      {value && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-ink hover:text-base-ink transition-colors duration-200 rounded focus-visible:ring-2 focus-visible:ring-focal-accent focus-visible:outline-none"
          aria-label="Clear search input"
        >
          <X className="h-3.5 w-3.5 stroke-[1.5]" />
        </button>
      )}
    </div>
  );
});

SearchInput.displayName = 'SearchInput';

export default SearchInput;
