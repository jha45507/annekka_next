// components/ui/AccordionHeader.tsx
"use client";

import React from 'react';
import { twMerge } from 'tailwind-merge';
import { useAccordionContext } from './Accordion';

export interface AccordionHeaderProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  children: React.ReactNode;
}

const AccordionHeader: React.FC<AccordionHeaderProps> = ({
  className = '',
  children,
  onClick,
  ...rest
}) => {
  const { open, icon, disabled } = useAccordionContext();

  // Default chevron icon
  const defaultIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2.5}
      stroke="currentColor"
      className={twMerge(
        'h-5 w-5 transition-transform',
        open ? 'rotate-180' : ''
      )}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
    </svg>
  );

  const headerClasses = twMerge(
    'flex justify-between items-center w-full py-4 border-b border-b-blue-gray-100 text-blue-gray-700 antialiased font-sans text-xl text-left font-semibold leading-snug select-none hover:text-blue-gray-900 transition-colors',
    open && 'text-blue-gray-900',
    disabled && 'cursor-not-allowed',
    className
  );

  const iconClasses = 'ml-4';

  return (
    <button
      type="button"
      onClick={disabled ? undefined : onClick}
      className={headerClasses}
      disabled={disabled}
      {...rest}
    >
      {children}
      <span className={iconClasses}>{icon || defaultIcon}</span>
    </button>
  );
};

AccordionHeader.displayName = 'AccordionHeader';

export default AccordionHeader;
