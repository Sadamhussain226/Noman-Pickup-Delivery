'use client';

import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface HorizontalCarouselProps {
  children: React.ReactNode;
  className?: string;
  gridColsDesktop?: string;
  gridColsTablet?: string;
}

export const HorizontalCarousel: React.FC<HorizontalCarouselProps> = ({
  children,
  className,
  gridColsDesktop = 'lg:grid-cols-3',
  gridColsTablet = 'md:grid-cols-2',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (containerRef.current) {
      const scrollAmount = containerRef.current.clientWidth * 0.75;
      containerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="relative group/carousel w-full">
      {/* Mobile Touch-Swipe Carousel / Tablet & Desktop Responsive Grid */}
      <div
        ref={containerRef}
        className={cn(
          // Mobile: flex row, overflow-x-auto, snap points, showing one card + edge of next
          'flex overflow-x-auto snap-x snap-mandatory scrollbar-none gap-4 pb-5 pt-2',
          '-mx-4 px-4 sm:-mx-6 sm:px-6',
          // Tablet & Desktop: switch to normal CSS grid layout
          'md:mx-0 md:px-0 md:pb-0 md:pt-0 md:grid md:overflow-visible',
          gridColsTablet,
          gridColsDesktop,
          className
        )}
      >
        {React.Children.map(children, (child) => (
          <div className="w-[82vw] max-w-[330px] sm:w-[68vw] sm:max-w-[360px] md:w-auto md:max-w-none snap-start shrink-0 md:shrink flex flex-col">
            {child}
          </div>
        ))}
      </div>

      {/* Mobile Subtle Swipe Indicator & Controls */}
      <div className="flex md:hidden items-center justify-between mt-3 px-2">
        <div className="flex items-center gap-1.5 text-xs text-brand-gray font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse" />
          <span>Swipe horizontally to view more</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scroll('left')}
            aria-label="Previous card"
            className="touch-target p-2 rounded-lg bg-brand-gray-light text-brand-navy hover:bg-brand-orange hover:text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll('right')}
            aria-label="Next card"
            className="touch-target p-2 rounded-lg bg-brand-gray-light text-brand-navy hover:bg-brand-orange hover:text-white transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
