import React, { useRef, useImperativeHandle } from 'react';
import { Minus, Plus } from 'lucide-react';

export interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  disabled?: boolean;
  className?: string;
}

const QuantitySelector = React.forwardRef<HTMLInputElement, QuantitySelectorProps>(({
  value,
  onChange,
  min = 1,
  max = 999,
  disabled = false,
  className = '',
}, ref) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useImperativeHandle(ref, () => inputRef.current!);

  const handleDecrement = () => {
    if (value > min) {
      onChange(value - 1);
    }
  };

  const handleIncrement = () => {
    if (value < max) {
      onChange(value + 1);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = parseInt(e.target.value, 10);
    if (isNaN(parsed)) return;
    
    const clamped = Math.max(min, Math.min(max, parsed));
    onChange(clamped);
  };

  const buttonClasses = 'p-2 text-base-ink hover:bg-surface-light border border-base-ink/10 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focal-accent focus-visible:z-10 disabled:opacity-30 disabled:pointer-events-none rounded-sm';

  return (
    <div className={`inline-flex items-center border border-base-ink/10 p-0.5 rounded-sm bg-base-alabaster ${className}`}>
      <button
        type="button"
        onClick={handleDecrement}
        disabled={disabled || value <= min}
        className={buttonClasses}
        aria-label="Decrease quantity"
      >
        <Minus className="h-3 w-3 stroke-[1.5]" />
      </button>

      <input
        ref={inputRef}
        type="number"
        value={value}
        onChange={handleInputChange}
        disabled={disabled}
        className="w-10 text-center font-mono text-xs font-semibold text-base-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focal-accent bg-transparent border-none py-1"
        min={min}
        max={max}
        aria-label="Quantity value"
      />

      <button
        type="button"
        onClick={handleIncrement}
        disabled={disabled || value >= max}
        className={buttonClasses}
        aria-label="Increase quantity"
      >
        <Plus className="h-3 w-3 stroke-[1.5]" />
      </button>
    </div>
  );
});

QuantitySelector.displayName = 'QuantitySelector';

export default QuantitySelector;
