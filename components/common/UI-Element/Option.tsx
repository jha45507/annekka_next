// components/ui/Option.tsx
'use client';

import React from 'react';
import { twMerge } from 'tailwind-merge';
import { useSelectContext } from './Select';

export interface OptionProps {
  value: string;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}

const Option: React.FC<OptionProps> = ({ value, disabled = false, className = '', children }) => {
  const { selectedValue, setSelected } = useSelectContext();

  const isSelected = value === selectedValue;

  const handleClick = () => {
    if (!disabled) {
      const label = typeof children === 'string' ? children : value;
      setSelected(value, label);
    }
  };

  const optionClasses = twMerge(
    'px-3 py-2.5 text-sm text-gray-700 cursor-pointer transition-colors duration-150',
    isSelected
      ? 'bg-gray-100 text-gray-900 font-medium'
      : 'hover:bg-gray-50 hover:text-gray-900',
    disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
    className
  );

  return (
    <div onClick={handleClick} className={optionClasses}>
      {children}
    </div>
  );
};

Option.displayName = 'Option';

export default Option;
