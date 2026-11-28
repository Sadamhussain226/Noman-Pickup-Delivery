import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export interface SecondaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  isExternal?: boolean;
  variant?: 'blue' | 'navy-outline' | 'white-outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const SecondaryButton = React.forwardRef<HTMLButtonElement, SecondaryButtonProps>(
  (
    {
      className,
      href,
      isExternal,
      variant = 'blue',
      size = 'md',
      leftIcon,
      rightIcon,
      fullWidth = false,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const sizeClasses = {
      sm: 'text-xs px-3.5 py-2 gap-1.5 min-h-[38px]',
      md: 'text-sm sm:text-base px-6 py-3 gap-2 min-h-[46px]',
      lg: 'text-base sm:text-lg px-8 py-3.5 gap-2.5 min-h-[52px]',
    };

    const variantClasses = {
      blue: 'bg-brand-blue text-white hover:bg-brand-blue-hover shadow-brand-blue focus-visible:ring-brand-blue',
      'navy-outline':
        'bg-transparent text-brand-navy border-2 border-brand-navy hover:bg-brand-navy hover:text-white focus-visible:ring-brand-navy',
      'white-outline':
        'bg-transparent text-white border-2 border-white/80 hover:bg-white hover:text-brand-navy focus-visible:ring-white',
      ghost:
        'bg-transparent text-white/90 hover:bg-white/10 hover:text-white focus-visible:ring-white',
    };

    const combinedClasses = cn(
      'inline-flex items-center justify-center font-bold rounded-xl transition-all duration-200 select-none cursor-pointer',
      'active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-offset-2',
      'disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100',
      variantClasses[variant],
      sizeClasses[size],
      fullWidth ? 'w-full' : '',
      className
    );

    if (href) {
      if (isExternal || href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:')) {
        return (
          <a
            href={href}
            className={combinedClasses}
            {...(isExternal || href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {leftIcon && <span className="shrink-0">{leftIcon}</span>}
            <span>{children}</span>
            {rightIcon && <span className="shrink-0">{rightIcon}</span>}
          </a>
        );
      }

      return (
        <Link href={href} className={combinedClasses}>
          {leftIcon && <span className="shrink-0">{leftIcon}</span>}
          <span>{children}</span>
          {rightIcon && <span className="shrink-0">{rightIcon}</span>}
        </Link>
      );
    }

    return (
      <button ref={ref} className={combinedClasses} disabled={disabled} {...props}>
        {leftIcon && <span className="shrink-0">{leftIcon}</span>}
        <span>{children}</span>
        {rightIcon && <span className="shrink-0">{rightIcon}</span>}
      </button>
    );
  }
);

SecondaryButton.displayName = 'SecondaryButton';
