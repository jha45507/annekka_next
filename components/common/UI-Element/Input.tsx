// components/ui/Input.tsx
"use client";

import React, { forwardRef } from 'react';
import { twMerge } from 'tailwind-merge';

type InputVariant = 'outlined' | 'standard' | 'static';
type InputSize = 'md' | 'lg';
type InputColor =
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

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'color'> {
  variant?: InputVariant;
  size?: InputSize;
  color?: InputColor;
  label?: string;
  error?: boolean;
  success?: boolean;
  icon?: React.ReactNode;
  labelProps?: React.LabelHTMLAttributes<HTMLLabelElement>;
  containerProps?: React.HTMLAttributes<HTMLDivElement>;
  shrink?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      variant = 'outlined',
      size = 'md',
      color = 'gray',
      label = '',
      error = false,
      success = false,
      icon,
      className = '',
      disabled = false,
      labelProps = {},
      containerProps = {},
      shrink = false,
      ...rest
    },
    ref
  ) => {
    // Container classes
    const containerSizeClasses = {
      md: 'h-12',
      lg: 'h-14',
    };

    // Base input classes - matching your images
    const inputBaseClasses = `
      peer w-full h-full px-3 py-3
      bg-transparent
      text-gray-900 text-sm font-normal
      border border-gray-300 rounded-lg ${disabled ? 'border-none' : ''}
      outline-none
      transition-all duration-200
      placeholder:text-transparent
      focus:border-2 focus:border-gray-900
      disabled:bg-gray-100 disabled:border-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed
    `;

    // Variant-specific input classes
    const inputVariantClasses = {
      outlined: {
        base: 'border border-gray-300 rounded-lg',
        md: 'text-sm px-3 py-3 h-12',
        lg: 'text-sm px-3 py-3.5 h-14',
      },
      standard: {
        base: 'border-b-2 border-gray-300 rounded-none px-0',
        md: 'text-sm pt-4 pb-1.5',
        lg: 'text-sm pt-5 pb-2',
      },
      static: {
        base: 'border-b-2 border-gray-300 rounded-none px-0',
        md: 'text-sm pt-4 pb-1.5',
        lg: 'text-sm pt-5 pb-2',
      },
    };

    // Color classes for input focus
    const inputColorClasses = {
      black: 'focus:border-black',
      white: 'focus:border-white',
      'blue-gray': 'focus:border-blue-gray-900',
      gray: 'focus:border-gray-900',
      brown: 'focus:border-brown-900',
      'deep-orange': 'focus:border-deep-orange-500',
      orange: 'focus:border-orange-500',
      amber: 'focus:border-amber-600',
      yellow: 'focus:border-yellow-600',
      lime: 'focus:border-lime-600',
      'light-green': 'focus:border-light-green-600',
      green: 'focus:border-green-600',
      teal: 'focus:border-teal-600',
      cyan: 'focus:border-cyan-600',
      'light-blue': 'focus:border-light-blue-600',
      blue: 'focus:border-blue-600',
      indigo: 'focus:border-indigo-600',
      'deep-purple': 'focus:border-deep-purple-600',
      purple: 'focus:border-purple-600',
      pink: 'focus:border-pink-600',
      red: 'focus:border-red-600',
    };

    // Label base classes - matching your images (simple style)
    const labelBaseClasses = `
      absolute left-3 top-3
      text-gray-500 text-sm font-normal
      pointer-events-none
      transition-all duration-200
      bg-white px-1
      peer-focus:-top-2 peer-focus:left-2.5 peer-focus:text-xs peer-focus:text-gray-900
      peer-disabled:bg-gray-100 peer-disabled:text-gray-500 ${disabled ? 'peer-[:not(:placeholder-shown)]:hidden' : ''}
      peer-placeholder-shown:top-3 peer-placeholder-shown:left-3 peer-placeholder-shown:text-sm
      peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:left-2.5 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-gray-900
    `;

    // Variant-specific label classes
    const labelVariantClasses = {
      outlined: `
        left-3 top-3 bg-white px-1
        peer-focus:-top-2 peer-focus:left-2.5 peer-focus:text-xs
        peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:left-2.5 peer-[:not(:placeholder-shown)]:text-xs
      `,
      standard: `
        left-0 top-3 bg-transparent px-0
        peer-focus:-top-5 peer-focus:left-0 peer-focus:text-xs
        peer-[:not(:placeholder-shown)]:-top-5 peer-[:not(:placeholder-shown)]:left-0 peer-[:not(:placeholder-shown)]:text-xs
        after:content-[''] after:block after:w-full after:absolute after:-bottom-1.5 after:border-b-2 after:border-gray-900
        after:scale-x-0 peer-focus:after:scale-x-100 after:transition-transform after:duration-300
      `,
      static: `
        left-0 -top-5 bg-transparent px-0 text-xs
        peer-focus:text-gray-900
      `,
    };

    // Label color classes for focus
    const labelColorClasses = {
      black: 'peer-focus:text-black',
      white: 'peer-focus:text-white',
      'blue-gray': 'peer-focus:text-blue-gray-900',
      gray: 'peer-focus:text-gray-900',
      brown: 'peer-focus:text-brown-900',
      'deep-orange': 'peer-focus:text-deep-orange-500',
      orange: 'peer-focus:text-orange-500',
      amber: 'peer-focus:text-amber-600',
      yellow: 'peer-focus:text-yellow-600',
      lime: 'peer-focus:text-lime-600',
      'light-green': 'peer-focus:text-light-green-600',
      green: 'peer-focus:text-green-600',
      teal: 'peer-focus:text-teal-600',
      cyan: 'peer-focus:text-cyan-600',
      'light-blue': 'peer-focus:text-light-blue-600',
      blue: 'peer-focus:text-blue-600',
      indigo: 'peer-focus:text-indigo-600',
      'deep-purple': 'peer-focus:text-deep-purple-600',
      purple: 'peer-focus:text-purple-600',
      pink: 'peer-focus:text-pink-600',
      red: 'peer-focus:text-red-600',
    };

    // Error and success states
    const getStateClasses = () => {
      if (error) {
        return {
          input: 'border-red-500 focus:border-red-500',
          label: 'text-red-500 peer-focus:text-red-500 peer-[:not(:placeholder-shown)]:text-red-500',
        };
      }
      if (success) {
        return {
          input: 'border-green-500 focus:border-green-500',
          label: 'text-green-500 peer-focus:text-green-500 peer-[:not(:placeholder-shown)]:text-green-500',
        };
      }
      return {
        input: inputColorClasses[color],
        label: labelColorClasses[color],
      };
    };

    const stateClasses = getStateClasses();

    // Shrink state - force label to stay at top
    const shrinkClasses = shrink
      ? variant === 'outlined'
        ? '!-top-2 !left-2.5 !text-xs !text-gray-900'
        : variant === 'standard'
        ? '!-top-5 !left-0 !text-xs'
        : ''
      : '';

    // Icon classes
    const iconClasses = icon ? 'pr-10' : '';

    // Final merged classes
    const finalInputClasses = twMerge(
      inputBaseClasses,
      variant === 'outlined' ? inputVariantClasses.outlined.base : '',
      variant === 'standard' ? inputVariantClasses.standard.base : '',
      variant === 'static' ? inputVariantClasses.static.base : '',
      inputVariantClasses[variant][size],
      stateClasses.input,
      iconClasses,
      className
    );

    const finalLabelClasses = twMerge(
      labelBaseClasses,
      labelVariantClasses[variant],
      stateClasses.label,
      shrinkClasses,
      labelProps.className
    );

    const finalContainerClasses = twMerge(
      'relative w-full',
      containerSizeClasses[size],
      containerProps.className
    );

    return (
      <div {...containerProps} className={finalContainerClasses}>
        <input
          {...rest}
          ref={ref}
          disabled={disabled}
          placeholder=" "
          className={finalInputClasses}
        />
        {label && (
          <label {...labelProps} className={finalLabelClasses}>
            {label}
          </label>
        )}
        {icon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 grid place-items-center pointer-events-none">
            {icon}
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
