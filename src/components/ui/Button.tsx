import React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'blue' | 'navy' | 'outline-white' | 'outline-navy' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  asChild?: boolean;
  href?: string;
  isExternal?: boolean;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      href,
      isExternal,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none select-none';

    const variants = {
      primary:
        'bg-brand-orange text-white hover:bg-brand-orange-hover focus:ring-brand-orange shadow-brand-orange',
      blue: 'bg-brand-blue text-white hover:bg-brand-blue-hover focus:ring-brand-blue shadow-brand-blue',
      navy: 'bg-brand-navy text-white hover:bg-brand-navy-light focus:ring-brand-navy border border-brand-navy-light',
      'outline-white':
        'bg-transparent text-white border-2 border-white/80 hover:bg-white hover:text-brand-navy focus:ring-white',
      'outline-navy':
        'bg-transparent text-brand-navy border-2 border-brand-navy hover:bg-brand-navy hover:text-white focus:ring-brand-navy',
      ghost:
        'bg-transparent text-white hover:bg-white/10 focus:ring-white',
    };

    const sizes = {
      sm: 'text-xs px-3 py-2 gap-1.5 min-h-[36px]',
      md: 'text-sm sm:text-base px-5 py-3 gap-2 min-h-[44px]',
      lg: 'text-base sm:text-lg px-7 py-4 gap-2.5 min-h-[52px]',
    };

    const combinedClasses = cn(baseStyles, variants[variant], sizes[size], className);

    if (href) {
      return (
        <a
          href={href}
          className={combinedClasses}
          {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {children}
        </a>
      );
    }

    return (
      <button ref={ref} className={combinedClasses} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
