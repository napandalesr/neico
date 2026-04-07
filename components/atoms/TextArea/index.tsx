import React, { forwardRef } from 'react';
import { LucideIcon } from 'lucide-react';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  icon?: LucideIcon;
  error?: string;
  fullWidth?: boolean;
  characterCount?: {
    current: number;
    max: number;
  };
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(({
  label,
  icon: Icon,
  error,
  fullWidth = true,
  characterCount,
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
        <textarea
          ref={ref}
          className={`
            form-textarea rounded-xl text-white border border-[var(--primary)]/30 
            bg-white/5 focus:border-[var(--primary)] focus:ring-0 
            min-h-[120px] placeholder:text-white/30 px-4 py-3 text-base font-normal resize-none
            ${Icon ? 'pr-12' : ''}
            ${error ? 'border-red-500' : ''}
            ${fullWidth ? 'w-full' : ''}
            ${className}
          `}
          {...props}
        />
        {Icon && (
          <Icon className="absolute right-4 top-3 text-white/30" />
        )}
      </div>
      <div className="flex justify-between items-center mt-1">
        {error && (
          <p className="text-red-500 text-sm ml-1">{error}</p>
        )}
        {characterCount && (
          <span className="text-white/40 text-xs ml-auto">
            {characterCount.current}/{characterCount.max} caracteres
          </span>
        )}
      </div>
    </div>
  );
});

TextArea.displayName = 'TextArea';
