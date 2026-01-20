// components/ui/Select.tsx
'use client';

import React, { createContext, useContext, useState, useRef, useEffect, forwardRef } from 'react';
import { twMerge } from 'tailwind-merge';

type SelectVariant = 'outlined' | 'standard' | 'static';
type SelectSize = 'md' | 'lg';
type SelectColor = 'blue' | 'gray' | 'green' | 'red' | 'purple' | 'amber' | 'teal' | 'cyan';

interface SelectContextValue {
  selectedValue: string;
  selectedLabel: string;
  setSelected: (value: string, label: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  disabled: boolean;
}

const SelectContext = createContext<SelectContextValue | undefined>(undefined);

export const useSelectContext = () => {
  const context = useContext(SelectContext);
  if (!context) {
    throw new Error('useSelectContext must be used within a Select component');
  }
  return context;
};

export interface SelectProps {
  label?: string;
  variant?: SelectVariant;
  size?: SelectSize;
  color?: SelectColor;
  value?: string;
  onChange?: (value: string) => void;
  error?: boolean;
  success?: boolean;
  disabled?: boolean;
  className?: string;
  containerProps?: React.HTMLAttributes<HTMLDivElement>;
  labelProps?: React.LabelHTMLAttributes<HTMLLabelElement>;
  menuProps?: React.HTMLAttributes<HTMLDivElement>;
  children: React.ReactNode;
}

const Select = forwardRef<HTMLDivElement, SelectProps>(
  (
    {
      label,
      variant = 'outlined',
      size = 'md',
      color = 'gray',
      value,
      onChange,
      error = false,
      success = false,
      disabled = false,
      className = '',
      containerProps = {},
      labelProps = {},
      menuProps = {},
      children,
    },
    ref
  ) => {
    const [selectedValue, setSelectedValue] = useState(value || '');
    const [selectedLabel, setSelectedLabel] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Find label from children based on value
    const findLabelFromValue = (searchValue: string): string => {
      let foundLabel = '';
      
      React.Children.forEach(children, (child) => {
        if (React.isValidElement(child)) {
          const childProps = child.props as { value?: string; children?: React.ReactNode };
          
          if (childProps.value === searchValue) {
            // Get the label from children prop
            foundLabel = typeof childProps.children === 'string' 
              ? childProps.children 
              : searchValue;
          }
        }
      });
      
      return foundLabel;
    };

    // Update selected value and label when value prop changes
    useEffect(() => {
      if (value !== undefined) {
        setSelectedValue(value);
        const label = findLabelFromValue(value);
        setSelectedLabel(label);
      }
    }, [value, children]);

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          setIsOpen(false);
        }
      };

      if (isOpen) {
        document.addEventListener('mousedown', handleClickOutside);
      }

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, [isOpen]);

    const setSelected = (value: string, label: string) => {
      setSelectedValue(value);
      setSelectedLabel(label);
      setIsOpen(false);
      if (onChange) {
        onChange(value);
      }
    };

    const toggleOpen = () => {
      if (!disabled) {
        setIsOpen(!isOpen);
      }
    };

    // Container height
    const containerHeight = size === 'md' ? 'h-12' : 'h-14';

    // Select button classes - matching your images
    const selectBaseClasses = `
      peer w-full h-full px-3 py-3
      text-gray-900 text-sm font-normal text-left
      border rounded-lg ${disabled ? 'border-none' : ''}
      outline-none
      transition-all duration-200
      cursor-pointer
    `;

    // Disabled state classes
    const disabledClasses = disabled
      ? 'bg-gray-100 border-gray-300 text-gray-500 cursor-not-allowed '
      : 'bg-transparent';

    // Focus and open state classes
    const selectStateClasses = !disabled && isOpen
      ? 'border-2 border-gray-900'
      : 'border border-gray-300';

    // Color classes
    const colorClasses = {
      blue: 'focus:border-blue-600',
      gray: 'focus:border-gray-900',
      green: 'focus:border-green-600',
      red: 'focus:border-red-600',
      purple: 'focus:border-purple-600',
      amber: 'focus:border-amber-600',
      teal: 'focus:border-teal-600',
      cyan: 'focus:border-cyan-600',
    };

    // Error and success states
    const getStateClasses = () => {
      if (error) {
        return {
          select: 'border-red-500',
          label: 'text-red-500',
        };
      }
      if (success) {
        return {
          select: 'border-green-500',
          label: 'text-green-500',
        };
      }
      return {
        select: isOpen && !disabled ? 'border-gray-900' : colorClasses[color],
        label: isOpen || selectedValue ? 'text-gray-900' : 'text-gray-500',
      };
    };

    const stateClasses = getStateClasses();

    // Label classes - matching your Input component style
    const labelClasses = `
      absolute left-3 top-3
      text-gray-500 text-sm font-normal
      pointer-events-none
      transition-all duration-200
      px-1
      ${disabled ? 'bg-gray-100' : 'bg-white'}
      ${isOpen || selectedValue ? '-top-2 left-2.5 text-xs text-gray-900' : 'top-3 left-3 text-sm'}
      ${disabled ? 'text-gray-500' : ''}
      ${value && disabled ? 'hidden' : ''}
    `;

    const finalSelectClasses = twMerge(
      selectBaseClasses,
      disabledClasses,
      selectStateClasses,
      stateClasses.select,
      className
    );

    const finalLabelClasses = twMerge(
      labelClasses,
      stateClasses.label,
      labelProps.className
    );

    return (
      <SelectContext.Provider
        value={{
          selectedValue,
          selectedLabel,
          setSelected,
          isOpen,
          setIsOpen,
          disabled,
        }}
      >
        <div
          ref={containerRef}
          className={twMerge('relative w-full', containerHeight, containerProps.className)}
          {...containerProps}
        >
          {/* Select Button */}
          <div
            ref={ref}
            onClick={toggleOpen}
            className={finalSelectClasses}
          >
            <span className={disabled ? 'text-gray-500' : selectedValue ? 'text-gray-900' : 'text-transparent'}>
              {selectedLabel || 'Select'}
            </span>
          </div>

          {/* Label */}
          {label && (
            <label {...labelProps} className={finalLabelClasses}>
              {label}
            </label>
          )}

          {/* Arrow Icon */}
          <div
            className={twMerge(
              'absolute top-1/2 right-3 -translate-y-1/2 w-5 h-5 grid place-items-center text-gray-500 transition-transform duration-200 pointer-events-none',
              isOpen ? 'rotate-180' : 'rotate-0'
            )}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-4 h-4"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </div>

          {/* Dropdown Menu */}
          {isOpen && !disabled && (
            <div
              className={twMerge(
                'absolute top-full left-0 mt-2 w-full max-h-60 bg-white border border-gray-200 rounded-lg shadow-lg overflow-auto z-50 py-2',
                menuProps.className
              )}
              {...menuProps}
            >
              {children}
            </div>
          )}
        </div>
      </SelectContext.Provider>
    );
  }
);

Select.displayName = 'Select';

export default Select;
