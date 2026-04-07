import React, { forwardRef } from 'react';
import { LucideIcon } from 'lucide-react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  icon?: LucideIcon;
  error?: string;
  fullWidth?: boolean;
  onIconClick?: () => void;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  icon: Icon,
  error,
  fullWidth = true,
  onIconClick,
  className = '',
  ...props
}, ref) => {
  return (
    <div className={`${fullWidth ? 'w-full' : ''}`}>
      {label && (
        <label className="block text-white/90 text-sm font-medium leading-normal pb-2 ml-1">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          ref={ref}
          className={`
            form-input rounded-xl text-white border border-[var(--primary)]/30 
            bg-white/5 focus:border-[var(--primary)] focus:ring-0 
            h-14 placeholder:text-white/30 px-4 text-base font-normal
            ${Icon ? 'pr-12' : ''}
            ${error ? 'border-red-500' : ''}
            ${fullWidth ? 'w-full' : ''}
            ${className}
          `}
          {...props}
        />
        {Icon && (
          <button
            type="button"
            onClick={onIconClick}
            className={`absolute right-4 top-1/2 transform -translate-y-1/2 text-white/30 ${
              onIconClick ? 'cursor-pointer hover:text-white/50' : ''
            }`}
          >
            <Icon />
          </button>
        )}
      </div>
      {error && (
        <p className="text-red-500 text-sm mt-1 ml-1">{error}</p>
      )}
    </div>
  );
});
