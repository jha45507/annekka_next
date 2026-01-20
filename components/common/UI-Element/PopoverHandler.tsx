"use client";

import React, { useContext, forwardRef } from 'react';
import { PopoverContext, PopoverContextType } from './Popover';

interface PopoverHandlerProps {
  children: React.ReactElement;
  className?: string;
}

const PopoverHandler = forwardRef<HTMLElement, PopoverHandlerProps>(
  ({ children, className = '', ...rest }, ref) => {
    const context = useContext(PopoverContext) as PopoverContextType;
    
    const handleClick = (e: React.MouseEvent<HTMLElement>) => {
      e.preventDefault();
      e.stopPropagation();
      context.setOpen(!context.open);
    };

    const child = React.Children.only(children) as React.ReactElement<any>;
    
    return React.cloneElement(child, {
      ref: ref,
      className: `${child.props.className || ''} ${className} ${
        context.open ? 'ring-2 ring-blue-500/50' : ''
      }`.trim(),
      onClick: handleClick,
      ...rest,
    });
  }
);

PopoverHandler.displayName = 'PopoverHandler';

export { PopoverHandler };
