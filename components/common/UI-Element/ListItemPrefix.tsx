// ListItemPrefix.tsx
"use client";

import React, { forwardRef } from 'react';

interface ListItemPrefixProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: React.ReactNode;
}

const ListItemPrefix = forwardRef<HTMLDivElement, ListItemPrefixProps>(
  ({ className = '', children, ...rest }, ref) => {
    const baseClasses = 'grid place-items-center mr-4 size-6';

    return (
      <div {...rest} ref={ref} className={`${baseClasses} ${className}`.trim()}>
        {children}
      </div>
    );
  }
);

ListItemPrefix.displayName = 'ListItemPrefix';

export default ListItemPrefix;
