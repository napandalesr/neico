import React, { forwardRef } from 'react';
import { Check } from 'lucide-react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  error?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(({
  label,
  error,
  className = '',
  ...props
}, ref) => {
  return (
    <div className="w-full">
      <div className="flex items-start gap-3">
        <div className="relative flex items-center justify-center h-6 w-6 shrink-0">
          <input
            ref={ref}
            type="checkbox"
            className={`
              peer h-6 w-6 cursor-pointer appearance-none rounded-full 
              border-2 border-[var(--primary)]/50 bg-transparent 
              checked:bg-[var(--primary)] checked:border-[var(--primary)] 
              focus:ring-0 transition-all
              ${className}
            `}
            {...props}
          />
          <Check className="absolute text-white text-sm pointer-events-none opacity-0 peer-checked:opacity-100" />
        </div>
        {label && (
          <label className="text-white/70 text-sm leading-snug cursor-pointer select-none">
            {label}
          </label>
        )}
      </div>
      {error && (
        <p className="text-red-500 text-sm mt-1 ml-9">{error}</p>
      )}
    </div>
  );
});

Checkbox.displayName = 'Checkbox';
