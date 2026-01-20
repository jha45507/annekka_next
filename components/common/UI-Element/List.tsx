"use client";

import React, { forwardRef } from 'react';

interface ListProps extends React.HTMLAttributes<HTMLUListElement> {
  ripple?: boolean;
  className?: string;
  children: React.ReactNode;
}

const List = forwardRef<HTMLUListElement, ListProps>(
  ({ ripple = true, className = '', children, ...rest }, ref) => {
    const baseClasses = 'flex flex-col gap-1 min-w-[240px] p-2';

    return (
      <ul
        {...rest}
        ref={ref}
        className={`${baseClasses} ${className}`.trim()}
        role="list"
      >
        {children}
      </ul>
    );
  }
);

List.displayName = 'List';

export default List;
