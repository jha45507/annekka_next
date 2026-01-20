// components/ui/Accordion.tsx
"use client";

import React, { createContext, useContext } from 'react';
import { twMerge } from 'tailwind-merge';

interface AccordionContextValue {
  open: boolean;
  icon?: React.ReactNode;
  animate?: {
    mount?: Record<string, any>;
    unmount?: Record<string, any>;
  };
  disabled?: boolean;
}

const AccordionContext = createContext<AccordionContextValue | undefined>(undefined);

export const useAccordionContext = () => {
  const context = useContext(AccordionContext);
  if (!context) {
    throw new Error('useAccordionContext must be used within an Accordion component');
  }
  return context;
};

export interface AccordionProps {
  open: boolean; // Required prop
  icon?: React.ReactNode;
  animate?: {
    mount?: Record<string, any>;
    unmount?: Record<string, any>;
  };
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}

const Accordion: React.FC<AccordionProps> = ({
  open,
  icon,
  animate = {
    mount: { scale: 1 },
    unmount: { scale: 0.95 },
  },
  disabled = false,
  className = '',
  children,
}) => {
  const containerClasses = twMerge(
    'block relative w-full',
    disabled && 'pointer-events-none opacity-50',
    className
  );

  return (
    <AccordionContext.Provider value={{ open, icon, animate, disabled }}>
      <div className={containerClasses}>{children}</div>
    </AccordionContext.Provider>
  );
};

Accordion.displayName = 'Accordion';

export default Accordion;
