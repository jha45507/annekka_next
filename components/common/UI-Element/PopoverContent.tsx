"use client";

import React, { useContext, useEffect, forwardRef } from 'react';
import { PopoverContext, PopoverContextType } from './Popover';

interface PopoverContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  placement?: 'top' | 'top-start' | 'top-end' | 'bottom' | 'bottom-start' | 'bottom-end' | 'left' | 'left-start' | 'left-end' | 'right' | 'right-start' | 'right-end';
}

const PopoverContent = forwardRef<HTMLDivElement, PopoverContentProps>(
  ({ children, className = '', placement = 'bottom', ...rest }, ref) => {
    const context = useContext(PopoverContext) as PopoverContextType;

    // Fixed click outside handler with proper event types
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent | TouchEvent) => {
        if (
          context.handlerRef.current &&
          context.contentRef.current &&
          !context.handlerRef.current.contains(event.target as Node) &&
          !context.contentRef.current.contains(event.target as Node)
        ) {
          context.setOpen(false);
        }
      };

      if (context.open) {
        document.addEventListener('mousedown', handleClickOutside as EventListener);
        document.addEventListener('touchstart', handleClickOutside as EventListener);
        return () => {
          document.removeEventListener('mousedown', handleClickOutside as EventListener);
          document.removeEventListener('touchstart', handleClickOutside as EventListener);
        };
      }
    }, [context.open, context.handlerRef, context.contentRef, context.setOpen]);

    if (!context.open) return null;

    const baseClasses = 'z-[9999] min-w-[200px] max-w-sm bg-white border border-blue-gray-200 rounded-xl shadow-xl shadow-blue-gray-900/5 py-2.5';

    const arrowPlacement = {
      top: 'bottom-1 left-1/2 -translate-x-1/2 -translate-y-1/2',
      'top-start': 'bottom-1 left-3 -translate-y-1/2',
      'top-end': 'bottom-1 right-3 -translate-y-1/2',
      bottom: 'top-1 left-1/2 -translate-x-1/2 translate-y-1/2',
      'bottom-start': 'top-1 left-3 translate-y-1/2',
      'bottom-end': 'top-1 right-3 translate-y-1/2',
      left: 'right-1 top-1/2 -translate-x-1/2 -translate-y-1/2',
      'left-start': 'right-1 top-3 -translate-x-1/2',
      'left-end': 'right-1 bottom-3 -translate-x-1/2',
      right: 'left-1 top-1/2 translate-x-1/2 -translate-y-1/2',
      'right-start': 'left-1 top-3 translate-x-1/2',
      'right-end': 'left-1 bottom-3 translate-x-1/2',
    }[placement] || 'top-1 left-1/2 -translate-x-1/2 translate-y-1/2';


    return (
      <div
        ref={context.contentRef}
        className={`${baseClasses} ${className}`.trim()}
        style={{
          position: 'fixed',
          opacity: context.open ? 1 : 0,
          transform: context.open ? 'scale(1)' : 'scale(0.95)',
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
        {...rest}
      >
        {/* Arrow */}
        <div className={`absolute w-4 h-4 bg-white border-l border-b border-blue-gray-200 rotate-45 shadow-lg z-10 ${arrowPlacement}`} />
        
        {/* Content */}
        <div className="p-2 [&>ul]:space-y-1 [&>ul>li]:w-full [&>ul>li]:cursor-pointer [&>ul>li]:py-2 [&>ul>li]:px-3 [&>ul>li]:rounded-lg [&>ul>li:hover]:bg-blue-gray-50">
          {children}
        </div>
      </div>
    );
  }
);

PopoverContent.displayName = 'PopoverContent';

export { PopoverContent };
