// components/ui/Checkbox.tsx
"use client";

import React, { forwardRef, useId } from 'react';
import { twMerge } from 'tailwind-merge';

type CheckboxColor =
  | 'black'
  | 'white'
  | 'blue-gray'
  | 'gray'
  | 'brown'
  | 'deep-orange'
  | 'orange'
  | 'amber'
  | 'yellow'
  | 'lime'
  | 'light-green'
  | 'green'
  | 'teal'
  | 'cyan'
  | 'light-blue'
  | 'blue'
  | 'indigo'
  | 'deep-purple'
  | 'purple'
  | 'pink'
  | 'red';

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'color'> {
  label?: string;
  color?: CheckboxColor;
  ripple?: boolean;
  icon?: React.ReactNode;
  containerProps?: React.HTMLAttributes<HTMLDivElement>;
  labelProps?: React.LabelHTMLAttributes<HTMLLabelElement>;
  iconProps?: React.HTMLAttributes<HTMLSpanElement>;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      color = 'gray',
      ripple = true,
      icon,
      className = '',
      disabled = false,
      containerProps = {},
      labelProps = {},
      iconProps = {},
      id,
      ...rest
    },
    ref
  ) => {
    // Generate unique ID if not provided
    const generatedId = useId();
    const checkboxId = id || generatedId;

    // Color classes for checked state
    const colorClasses = {
      black: 'checked:bg-black checked:border-black',
      white: 'checked:bg-white checked:border-white',
      'blue-gray': 'checked:bg-blue-gray-500 checked:border-blue-gray-500',
      gray: 'checked:bg-gray-900 checked:border-gray-900',
      brown: 'checked:bg-brown-500 checked:border-brown-500',
      'deep-orange': 'checked:bg-deep-orange-500 checked:border-deep-orange-500',
      orange: 'checked:bg-orange-500 checked:border-orange-500',
      amber: 'checked:bg-amber-500 checked:border-amber-500',
      yellow: 'checked:bg-yellow-500 checked:border-yellow-500',
      lime: 'checked:bg-lime-500 checked:border-lime-500',
      'light-green': 'checked:bg-light-green-500 checked:border-light-green-500',
      green: 'checked:bg-green-500 checked:border-green-500',
      teal: 'checked:bg-teal-500 checked:border-teal-500',
      cyan: 'checked:bg-cyan-500 checked:border-cyan-500',
      'light-blue': 'checked:bg-light-blue-500 checked:border-light-blue-500',
      blue: 'checked:bg-blue-500 checked:border-blue-500',
      indigo: 'checked:bg-indigo-500 checked:border-indigo-500',
      'deep-purple': 'checked:bg-deep-purple-500 checked:border-deep-purple-500',
      purple: 'checked:bg-purple-500 checked:border-purple-500',
      pink: 'checked:bg-pink-500 checked:border-pink-500',
      red: 'checked:bg-red-500 checked:border-red-500',
    };

    // Base checkbox classes
    const checkboxBaseClasses = `
      peer relative appearance-none w-4 h-4
      border border-gray-400 rounded-sm
      bg-white
      cursor-pointer
      transition-all duration-150
      checked:bg-gray-900 checked:border-gray-900
      disabled:border-gray-300 disabled:bg-gray-100 disabled:cursor-not-allowed
      focus:outline-none
    `;

    // Container base
    const containerBaseClasses = 'inline-flex items-center';

    // Label wrapper with hover effect
    const labelWrapperClasses = `
      relative flex items-center justify-center cursor-pointer
      w-10 h-10 rounded-full
      transition-colors duration-150
      ${!disabled ? 'hover:bg-gray-100' : 'cursor-not-allowed opacity-50'}
    `;

    // Checkmark icon container
    const iconContainerClasses = `
      absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
      text-white pointer-events-none
      opacity-0 peer-checked:opacity-100
      transition-opacity duration-150
    `;

    // Default checkmark SVG
    const defaultIcon = (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 16 16"
        fill="currentColor"
        className="w-3 h-3"
      >
        <path
          fillRule="evenodd"
          d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z"
          clipRule="evenodd"
        />
      </svg>
    );

    const finalCheckboxClasses = twMerge(
      checkboxBaseClasses,
      colorClasses[color],
      className
    );

    const finalContainerClasses = twMerge(
      containerBaseClasses,
      containerProps.className
    );

    return (
      <div {...containerProps} className={finalContainerClasses}>
        <div className="flex items-center">
          <label htmlFor={checkboxId} className={labelWrapperClasses}>
            <input
              {...rest}
              ref={ref}
              type="checkbox"
              id={checkboxId}
              disabled={disabled}
              className={finalCheckboxClasses}
            />
            <span
              {...iconProps}
              className={twMerge(iconContainerClasses, iconProps.className)}
            >
              {icon || defaultIcon}
            </span>
          </label>
          {label && (
            <label
              htmlFor={checkboxId}
              {...labelProps}
              className={twMerge(
                'ml-2 select-none text-gray-700 font-normal text-sm cursor-pointer',
                disabled && 'cursor-not-allowed opacity-50',
                labelProps.className
              )}
            >
              {label}
            </label>
          )}
        </div>
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';

export default Checkbox;
