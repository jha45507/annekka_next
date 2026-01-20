"use client";

import React, { createContext, useState, useRef, ReactNode, SetStateAction, Dispatch } from 'react';
import { PopoverHandler } from './PopoverHandler';
import { PopoverContent } from './PopoverContent';

export interface PopoverContextType {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handlerRef: React.RefObject<HTMLElement | null>;
  contentRef: React.RefObject<HTMLDivElement | null>;
}

export const PopoverContext = createContext<PopoverContextType | undefined>(undefined);

export interface PopoverProps {
  open?: boolean;
  handler?: Dispatch<SetStateAction<boolean>>;
  content?: ReactNode;
  placement?: 'top' | 'top-start' | 'top-end' | 'bottom' | 'bottom-start' | 'bottom-end' | 'left' | 'left-start' | 'left-end' | 'right' | 'right-start' | 'right-end';
  className?: string;
  children?: ReactNode;
}

export function Popover({
  open: controlledOpen,
  handler,
  content,
  placement = 'bottom',
  className = '',
  children,
  ...rest
}: PopoverProps) {
  const [open, setOpen] = useState<boolean>(false);
  const handlerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  
  const isControlled = controlledOpen !== undefined;
  const finalOpen = isControlled ? controlledOpen : open;
  const finalSetOpen = isControlled ? (() => {}) : setOpen;

  const value: PopoverContextType = {
    open: finalOpen,
    setOpen: finalSetOpen,
    handlerRef,
    contentRef,
  };

  return (
    <PopoverContext.Provider value={value}>
      <div className={`relative inline-block ${className}`} {...rest}>
        {children}
      </div>
    </PopoverContext.Provider>
  );
}

Popover.Handler = PopoverHandler;
Popover.Content = PopoverContent;