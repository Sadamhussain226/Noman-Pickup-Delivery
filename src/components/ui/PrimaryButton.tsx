import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export interface PrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  isExternal?: boolean;
  size?: 'sm' | 'md' | 'lg';
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const PrimaryButton = React.forwardRef<HTMLButtonElement, PrimaryButtonProps>(
  (
    {
      className,
      href,
      isExternal,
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

    const combinedClasses = cn(
      'inline-flex items-center justify-center font-extrabold rounded-xl transition-all duration-200 select-none cursor-pointer',
      'bg-brand-orange text-white hover:bg-brand-orange-hover active:scale-[0.98]',
      'shadow-brand-orange focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2',
      'disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100',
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

PrimaryButton.displayName = 'PrimaryButton';
