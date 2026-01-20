// MenuList.tsx
"use client";

import React, { forwardRef, useContext, useEffect, useRef } from 'react';
import { MenuContext } from './Menu';

interface MenuListProps extends React.HTMLAttributes<HTMLUListElement> {
  className?: string;
  children: React.ReactNode;
}

const MenuList = forwardRef<HTMLUListElement, MenuListProps>(
  ({ className = '', children, ...rest }, ref) => {
    const context = useContext(MenuContext);
    const internalRef = useRef<HTMLUListElement>(null);

    if (!context) {
      throw new Error('MenuList must be used within a Menu component');
    }

    const { open, listRef }: any = context;

    useEffect(() => {
      const node = internalRef.current;
      if (node) {
        (listRef as React.MutableRefObject<HTMLUListElement>).current = node;
      }
    }, [listRef]);

    const combinedRef = (node: HTMLUListElement) => {
      internalRef.current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref) (ref as React.MutableRefObject<HTMLUListElement>).current = node;
    };

    if (!open) return null;

    const baseClasses =
      'absolute z-[999] min-w-[180px] overflow-auto rounded-md border border-blue-gray-50 bg-white p-3 font-sans text-sm font-normal text-blue-gray-500 shadow-lg shadow-blue-gray-500/10 focus:outline-none';

    return (
      <ul
        {...rest}
        ref={combinedRef}
        className={`${baseClasses} ${className}`.trim()}
      >
        {children}
      </ul>
    );
  }
);

MenuList.displayName = 'MenuList';

export default MenuList;
