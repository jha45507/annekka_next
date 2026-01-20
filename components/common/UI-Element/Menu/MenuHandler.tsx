// MenuHandler.tsx
"use client";

import React, { cloneElement, forwardRef, useContext } from 'react';
import { MenuContext } from './Menu';

interface MenuHandlerProps {
  children: React.ReactElement<any>;  // Added <any> to access props
  className?: string;
}

const MenuHandler = forwardRef<HTMLElement, MenuHandlerProps>(({ children, className }, ref) => {
  const context = useContext(MenuContext);

  if (!context) {
    throw new Error('MenuHandler must be used within a Menu component');
  }

  const { open, setOpen, handlerRef } = context;

  const handleClick = (e: React.MouseEvent) => {
    setOpen(!open);
    // Access onClick safely
    if (children.props.onClick) {
      children.props.onClick(e);
    }
  };

  return cloneElement(children, {
    ref: (node: HTMLElement | null) => {
      handlerRef.current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    },
    onClick: handleClick,
    className: `${children.props.className || ''} ${className || ''}`.trim(),
  } as any);  // Type assertion for cloneElement
});

MenuHandler.displayName = 'MenuHandler';

export default MenuHandler;
