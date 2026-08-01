import React from 'react';
import { X } from 'lucide-react';

export interface ChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  label: string;
  onDelete?: () => void;
}

const Chip = React.forwardRef<HTMLSpanElement, ChipProps>(({
  label,
  onDelete,
  className = '',
  ...props
}, ref) => {
  const baseClasses = 'inline-flex items-center gap-1.5 px-3 py-1 bg-surface-light border border-base-ink/10 text-[11px] font-sans font-medium text-base-ink rounded-full transition-colors duration-200';

  return (
    <span
      ref={ref}
      className={`${baseClasses} ${className}`}
      {...props}
    >
      <span>{label}</span>
      {onDelete && (
        <button
          type="button"
          onClick={onDelete}
          className="p-0.5 text-muted-ink hover:text-base-ink hover:bg-base-ink/5 rounded-full focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-focal-accent transition-all duration-150"
          aria-label={`Remove filter: ${label}`}
        >
          <X className="h-3 w-3 stroke-[1.8]" />
        </button>
      )}
    </span>
  );
});

Chip.displayName = 'Chip';

export default Chip;
