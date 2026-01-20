// MenuItem.tsx
"use client";

import React, { forwardRef, useContext } from 'react';
import { MenuContext } from './Menu';

interface MenuItemProps extends React.LiHTMLAttributes<HTMLLIElement> {
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}

const MenuItem = forwardRef<HTMLLIElement, MenuItemProps>(
  ({ disabled = false, className = '', children, onClick, ...rest }, ref) => {
    const context = useContext(MenuContext);

    if (!context) {
      throw new Error('MenuItem must be used within a Menu component');
    }

    const { setOpen }: any = context;

    const handleClick = (e: React.MouseEvent<HTMLLIElement>) => {
      if (disabled) return;
      onClick?.(e);
      setOpen(false);
    };

    const baseClasses =
      'block w-full cursor-pointer select-none rounded-md px-3 pt-[9px] pb-2 text-start leading-tight transition-all hover:bg-blue-gray-50 hover:bg-opacity-80 hover:text-blue-gray-900 focus:bg-blue-gray-50 focus:bg-opacity-80 focus:text-blue-gray-900 active:bg-blue-gray-50 active:bg-opacity-80 active:text-blue-gray-900 outline-none';

    const disabledClasses = disabled
      ? 'opacity-50 cursor-not-allowed pointer-events-none'
      : '';

    return (
      <li
        {...rest}
        ref={ref}
        onClick={handleClick}
        className={`${baseClasses} ${disabledClasses} ${className}`.trim()}
      >
        {children}
      </li>
    );
  }
);

MenuItem.displayName = 'MenuItem';

export default MenuItem;
