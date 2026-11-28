import React from 'react';
import { cn } from '@/lib/utils';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  isExternal?: boolean;
  variant?: 'orange' | 'blue' | 'navy' | 'ghost' | 'white-outline';
  size?: 'sm' | 'md' | 'lg';
  rounded?: 'full' | 'xl' | 'lg' | 'md';
  'aria-label': string;
  children: React.ReactNode;
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      className,
      href,
      isExternal,
      variant = 'orange',
      size = 'md',
      rounded = 'xl',
      'aria-label': ariaLabel,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const sizeClasses = {
      sm: 'w-9 h-9 min-h-[36px] min-w-[36px] p-2 text-sm',
      md: 'w-11 h-11 min-h-[44px] min-w-[44px] p-2.5 text-base',
      lg: 'w-13 h-13 min-h-[52px] min-w-[52px] p-3 text-lg',
    };

    const roundedClasses = {
      full: 'rounded-full',
      '2xl': 'rounded-2xl',
      xl: 'rounded-xl',
      lg: 'rounded-lg',
      md: 'rounded-md',
    };

    const variantClasses = {
      orange: 'bg-brand-orange text-white hover:bg-brand-orange-hover shadow-brand-orange focus-visible:ring-brand-orange',
      blue: 'bg-brand-blue text-white hover:bg-brand-blue-hover shadow-brand-blue focus-visible:ring-brand-blue',
      navy: 'bg-brand-navy text-white hover:bg-brand-navy-light focus-visible:ring-brand-navy border border-white/10',
      ghost: 'bg-transparent text-white/80 hover:text-white hover:bg-white/10 focus-visible:ring-white',
      'white-outline': 'bg-transparent text-white border border-white/30 hover:border-white hover:bg-white/10 focus-visible:ring-white',
    };

    const combinedClasses = cn(
      'touch-target inline-flex items-center justify-center transition-all duration-200 select-none cursor-pointer',
      'active:scale-[0.95] focus-visible:ring-2 focus-visible:ring-offset-2',
      'disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100',
      sizeClasses[size],
      roundedClasses[rounded as keyof typeof roundedClasses] || 'rounded-xl',
      variantClasses[variant],
      className
    );

    if (href) {
      return (
        <a
          href={href}
          aria-label={ariaLabel}
          className={combinedClasses}
          {...(isExternal || href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {children}
        </a>
      );
    }

    return (
      <button
        ref={ref}
        aria-label={ariaLabel}
        className={combinedClasses}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';
