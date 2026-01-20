// DialogBody.tsx
"use client";

import React, { forwardRef } from 'react';

interface DialogBodyProps extends React.HTMLAttributes<HTMLDivElement> {
  divider?: boolean;
  className?: string;
  children: React.ReactNode;
}

const DialogBody = forwardRef<HTMLDivElement, DialogBodyProps>(
  ({ divider = false, className = '', children, ...rest }, ref) => {
    const baseClasses = 'relative p-4 font-sans text-base font-light leading-relaxed text-blue-gray-500 antialiased';
    const dividerClasses = divider ? 'border-t border-b border-blue-gray-100' : '';

    return (
      <div
        {...rest}
        ref={ref}
        className={`${baseClasses} ${dividerClasses} ${className}`.trim()}
      >
        {children}
      </div>
    );
  }
);

DialogBody.displayName = 'DialogBody';

export default DialogBody;
