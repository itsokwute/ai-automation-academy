import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// eslint-disable-next-line react-refresh/only-export-components
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'neon' | 'glass' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#050505] disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
          {
            "bg-[#0ea5e9] text-white hover:bg-[#0284c7] focus:ring-[#0ea5e9]": variant === 'primary',
            "bg-transparent border border-[#0ff] text-[#0ff] hover:bg-[#0ff]/10 hover:shadow-[0_0_15px_rgba(0,255,255,0.4)] focus:ring-[#0ff]": variant === 'neon',
            "glass text-white hover:bg-white/10": variant === 'glass',
            "border border-gray-600 text-gray-300 hover:text-white hover:border-gray-400": variant === 'outline',
            "h-9 px-4 text-sm": size === 'sm',
            "h-11 px-6 text-base": size === 'md',
            "h-14 px-8 text-lg": size === 'lg',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
