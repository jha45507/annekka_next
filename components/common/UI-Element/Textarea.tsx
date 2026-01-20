// components/ui/Textarea.tsx
"use client";

import React, { forwardRef } from 'react';
import { twMerge } from 'tailwind-merge';

type TextareaVariant = 'outlined' | 'standard' | 'static';
type TextareaSize = 'md' | 'lg';
type TextareaColor =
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

interface TextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size' | 'color'> {
  variant?: TextareaVariant;
  size?: TextareaSize;
  color?: TextareaColor;
  label?: string;
  error?: boolean;
  success?: boolean;
  labelProps?: React.LabelHTMLAttributes<HTMLLabelElement>;
  containerProps?: React.HTMLAttributes<HTMLDivElement>;
  shrink?: boolean;
  resize?: boolean;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      variant = 'outlined',
      size = 'md',
      color = 'gray',
      label = '',
      error = false,
      success = false,
      className = '',
      disabled = false,
      labelProps = {},
      containerProps = {},
      shrink = false,
      resize = true,
      rows = 4,
      ...rest
    },
    ref
  ) => {
    // Container classes
    const containerClasses = twMerge(
      'relative w-full',
      containerProps.className
    );

    // Base textarea classes
    const textareaBaseClasses = `
      peer w-full
      bg-transparent
      text-gray-900 text-sm font-normal
      border border-gray-300 rounded-lg
      outline-none
      transition-all duration-200
      placeholder:text-transparent
      focus:border-2 focus:border-gray-900
      disabled:bg-gray-100 disabled:border-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed
      ${resize ? 'resize-y' : 'resize-none'}
    `;

    // Variant-specific textarea classes
    const textareaVariantClasses = {
      outlined: {
        base: 'border border-gray-300 rounded-lg',
        md: 'text-sm px-3 py-2.5',
        lg: 'text-sm px-3 py-3.5',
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

    // Color classes for textarea focus
    const textareaColorClasses = {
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

    // Label base classes
    const labelBaseClasses = `
      absolute left-3 top-2.5
      text-gray-500 text-sm font-normal
      pointer-events-none
      transition-all duration-200
      bg-white px-1
      peer-focus:-top-2 peer-focus:left-2.5 peer-focus:text-xs peer-focus:text-gray-900
      peer-disabled:bg-gray-100 peer-disabled:text-gray-500
      peer-placeholder-shown:top-2.5 peer-placeholder-shown:left-3 peer-placeholder-shown:text-sm
      peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:left-2.5 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-gray-900
    `;

    // Variant-specific label classes
    const labelVariantClasses = {
      outlined: `
        left-3 top-2.5 bg-white px-1
        peer-focus:-top-2 peer-focus:left-2.5 peer-focus:text-xs
        peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:left-2.5 peer-[:not(:placeholder-shown)]:text-xs
      `,
      standard: `
        left-0 top-2.5 bg-transparent px-0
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
          textarea: 'border-red-500 focus:border-red-500',
          label: 'text-red-500 peer-focus:text-red-500 peer-[:not(:placeholder-shown)]:text-red-500',
        };
      }
      if (success) {
        return {
          textarea: 'border-green-500 focus:border-green-500',
          label: 'text-green-500 peer-focus:text-green-500 peer-[:not(:placeholder-shown)]:text-green-500',
        };
      }
      return {
        textarea: textareaColorClasses[color],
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

    // Final merged classes
    const finalTextareaClasses = twMerge(
      textareaBaseClasses,
      variant === 'outlined' ? textareaVariantClasses.outlined.base : '',
      variant === 'standard' ? textareaVariantClasses.standard.base : '',
      variant === 'static' ? textareaVariantClasses.static.base : '',
      textareaVariantClasses[variant][size],
      stateClasses.textarea,
      className
    );

    const finalLabelClasses = twMerge(
      labelBaseClasses,
      labelVariantClasses[variant],
      stateClasses.label,
      shrinkClasses,
      labelProps.className
    );

    return (
      <div {...containerProps} className={containerClasses}>
        <textarea
          {...rest}
          ref={ref}
          disabled={disabled}
          placeholder=" "
          rows={rows}
          className={finalTextareaClasses}
        />
        {label && (
          <label {...labelProps} className={finalLabelClasses}>
            {label}
          </label>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export default Textarea;
