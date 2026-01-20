// ListItemSuffix.tsx
"use client";

import React, { forwardRef } from 'react';

interface ListItemSuffixProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: React.ReactNode;
}

const ListItemSuffix = forwardRef<HTMLDivElement, ListItemSuffixProps>(
  ({ className = '', children, ...rest }, ref) => {
    const baseClasses = 'grid place-items-center ml-auto justify-self-end size-6';

    return (
      <div {...rest} ref={ref} className={`${baseClasses} ${className}`.trim()}>
        {children}
      </div>
    );
  }
);

ListItemSuffix.displayName = 'ListItemSuffix';

export default ListItemSuffix;
