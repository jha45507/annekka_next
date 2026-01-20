// DialogFooter.tsx
"use client";

import React, { forwardRef } from 'react';

interface DialogFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: React.ReactNode;
}

const DialogFooter = forwardRef<HTMLDivElement, DialogFooterProps>(
  ({ className = '', children, ...rest }, ref) => {
    const baseClasses = 'flex flex-wrap items-center justify-end gap-2 p-4';

    return (
      <div {...rest} ref={ref} className={`${baseClasses} ${className}`.trim()}>
        {children}
      </div>
    );
  }
);

DialogFooter.displayName = 'DialogFooter';

export default DialogFooter;
