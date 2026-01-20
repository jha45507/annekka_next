// Dialog.tsx
"use client";

import React, { createContext, useEffect, forwardRef } from 'react';

type DialogSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

interface DialogContextType {
  open: boolean;
  handler: () => void;
}

const DialogContext = createContext<DialogContextType | undefined>(undefined);

interface DialogProps extends React.HTMLAttributes<HTMLDivElement> {
  open: boolean;
  handler: () => void;
  size?: DialogSize;
  dismiss?: {
    enabled?: boolean;
    escapeKey?: boolean;
    outsidePress?: boolean;
  };
  animate?: {
    mount?: Record<string, any>;
    unmount?: Record<string, any>;
  };
  className?: string;
  children: React.ReactNode;
}

const Dialog = forwardRef<HTMLDivElement, DialogProps>(
  (
    {
      open,
      handler,
      size = 'md',
      dismiss = { escapeKey: true, outsidePress: true },
      animate,
      className = '',
      children,
      ...rest
    },
    ref
  ) => {
    const sizeClasses: Record<DialogSize, string> = {
      xs: 'max-w-xs',
      sm: 'max-w-sm',
      md: 'max-w-md',
      lg: 'max-w-lg',
      xl: 'max-w-xl',
      xxl: 'max-w-screen-md',
    };

    useEffect(() => {
      const handleEscape = (e: KeyboardEvent) => {
        if (open && dismiss.escapeKey !== false && e.key === 'Escape') {
          handler();
        }
      };

      if (open) {
        document.addEventListener('keydown', handleEscape);
        document.body.style.overflow = 'hidden';
      }

      return () => {
        document.removeEventListener('keydown', handleEscape);
        document.body.style.overflow = '';
      };
    }, [open, handler, dismiss]);

    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
      if (dismiss.outsidePress !== false && e.target === e.currentTarget) {
        handler();
      }
    };

    if (!open) return null;

    const backdropClasses = 'fixed inset-0 z-[999] grid size-full place-items-center bg-black/60 backdrop-blur-sm transition-opacity';
    const containerClasses = `relative m-4 w-full ${sizeClasses[size]} rounded-lg bg-white font-sans text-base font-light leading-relaxed text-blue-gray-500 antialiased shadow-2xl`;

    return (
      <DialogContext.Provider value={{ open, handler }}>
        <div
          className={backdropClasses}
          onClick={handleBackdropClick}
          role="dialog"
          aria-modal="true"
        >
          <div
            {...rest}
            ref={ref}
            className={`${containerClasses} ${className}`.trim()}
            onClick={(e) => e.stopPropagation()}
          >
            {children}
          </div>
        </div>
      </DialogContext.Provider>
    );
  }
);

Dialog.displayName = 'Dialog';

export { DialogContext };
export default Dialog;
