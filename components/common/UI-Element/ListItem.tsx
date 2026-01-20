// ListItem.tsx
"use client";

import React, { forwardRef, useCallback, useState } from 'react';

type ListItemRole = 'button' | 'link' | 'none';

interface ListItemProps extends Omit<React.LiHTMLAttributes<HTMLLIElement>, 'role'> {
  selected?: boolean;
  disabled?: boolean;
  ripple?: boolean;
  role?: ListItemRole;
  className?: string;
  children: React.ReactNode;
}

const ListItem = forwardRef<HTMLLIElement, ListItemProps>(
  (
    {
      selected = false,
      disabled = false,
      ripple = true,
      role = 'none',
      className = '',
      children,
      onClick,
      ...rest
    },
    ref
  ) => {
    const [isBlinking, setIsBlinking] = useState(false);
    const [isActive, setIsActive] = useState(false);

    const handleClick = useCallback(
      (e: React.MouseEvent<HTMLLIElement>) => {
        if (disabled || !onClick) return;
        
        // Trigger blink animation
        setIsBlinking(true);
        
        // Reset animation after it completes
        setTimeout(() => {
          setIsBlinking(false);
        }, 400);
        
        onClick(e);
      },
      [disabled, onClick]
    );

    const handleMouseDown = () => {
      if (!disabled) {
        setIsActive(true);
      }
    };

    const handleMouseUp = () => {
      setIsActive(false);
    };

    const handleMouseLeave = () => {
      setIsActive(false);
    };

    const baseClasses = 'relative flex items-center w-full gap-3 p-3 rounded-md text-sm font-normal transition-all duration-200 cursor-pointer outline-none';

    // Hover effect with smooth color transition
    const hoverClasses = 'hover:bg-blue-gray-100 hover:text-blue-gray-900';

    // Active state (when clicking/pressing)
    const activeStateClasses = isActive && !disabled
      ? 'bg-blue-200 text-blue-900 scale-[0.98]'
      : '';

    const selectedClasses = selected
      ? 'bg-blue-50 text-blue-900 border border-blue-200'
      : 'text-blue-gray-700';

    const disabledClasses = disabled
      ? 'text-blue-gray-400 bg-transparent cursor-not-allowed select-none opacity-50 pointer-events-none'
      : '';

    const roleClasses = role === 'button' ? 'focus:bg-blue-gray-50 focus:ring-2 focus:ring-blue-300' : '';

    const blinkClasses = isBlinking ? 'animate-blink-bg' : '';

    const combinedClasses = `${baseClasses} ${hoverClasses} ${selectedClasses} ${disabledClasses} ${roleClasses} ${blinkClasses} ${activeStateClasses} ${className}`.trim();

    return (
      <li
        {...rest}
        ref={ref}
        role={role === 'none' ? undefined : role}
        tabIndex={role === 'button' || role === 'link' ? 0 : undefined}
        className={combinedClasses}
        onClick={handleClick}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        aria-disabled={disabled}
        aria-selected={selected}
      >
        {children}
      </li>
    );
  }
);

ListItem.displayName = 'ListItem';

export default ListItem;
