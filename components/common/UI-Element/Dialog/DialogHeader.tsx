// DialogHeader.tsx
"use client";

import React, { forwardRef } from 'react';

interface DialogHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: React.ReactNode;
}

const DialogHeader = forwardRef<HTMLDivElement, DialogHeaderProps>(
  ({ className = '', children, ...rest }, ref) => {
    const baseClasses = 'flex items-center gap-4 p-4 font-sans text-2xl font-semibold leading-snug text-blue-gray-900 antialiased';

    return (
      <div {...rest} ref={ref} className={`${baseClasses} ${className}`.trim()}>
        {children}
      </div>
    );
  }
);

DialogHeader.displayName = 'DialogHeader';

export default DialogHeader;
