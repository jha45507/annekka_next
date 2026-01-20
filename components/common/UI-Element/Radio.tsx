// components/ui/Radio.tsx
'use client';

import React, { forwardRef, InputHTMLAttributes } from 'react';

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  label?: string;
  color?: 'blue' | 'gray' | 'green' | 'red' | 'amber' | 'purple';
  ripple?: boolean;
  containerProps?: React.HTMLAttributes<HTMLDivElement>;
  labelProps?: React.LabelHTMLAttributes<HTMLLabelElement>;
  iconProps?: React.HTMLAttributes<HTMLSpanElement>;
  onChange?: ((event: React.ChangeEvent<HTMLInputElement>) => void) | null;
}

const Radio = forwardRef<HTMLInputElement, RadioProps>(
  (
    {
      label,
      color = 'blue',
      ripple = true,
      className = '',
      containerProps = {},
      labelProps = {},
      iconProps = {},
      disabled = false,
      onChange = null,
      ...rest
    },
    ref
  ) => {
    const colorClasses = {
      blue: 'peer-checked:border-blue-500',
      gray: 'peer-checked:border-gray-500',
      green: 'peer-checked:border-green-500',
      red: 'peer-checked:border-red-500',
      amber: 'peer-checked:border-amber-500',
      purple: 'peer-checked:border-purple-500',
    };

    const innerCircleColors = {
      blue: 'bg-blue-500',
      gray: 'bg-gray-500',
      green: 'bg-green-500',
      red: 'bg-red-500',
      amber: 'bg-amber-500',
      purple: 'bg-purple-500',
    };

    const rippleColorClasses = {
      blue: 'before:bg-blue-500',
      gray: 'before:bg-gray-500',
      green: 'before:bg-green-500',
      red: 'before:bg-red-500',
      amber: 'before:bg-amber-500',
      purple: 'before:bg-purple-500',
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (onChange) {
        onChange(e);
      }
    };

    return (
      <div
        className={`inline-flex items-center ${containerProps.className || ''}`}
        {...containerProps}
      >
        <label
          className={`relative flex cursor-pointer items-center rounded-full ${
            disabled ? 'cursor-not-allowed opacity-50' : ''
          } ${labelProps.className || ''}`}
          htmlFor={rest.id}
          {...labelProps}
        >
          <input
            ref={ref}
            type="radio"
            className={`peer relative h-5 w-5 cursor-pointer appearance-none rounded-full border-2 border-gray-400 transition-all duration-300 ease-in-out hover:border-${color}-500 focus:outline-none ${
              colorClasses[color]
            } ${disabled ? 'cursor-not-allowed' : ''} ${className}`}
            disabled={disabled}
            onChange={handleChange}
            {...rest}
          />
          
          {/* Inner circle with scale animation */}
          <span
            className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full transition-transform duration-300 ease-in-out peer-checked:scale-100 ${innerCircleColors[color]} ${
              iconProps.className || ''
            }`}
            style={{ width: '10px', height: '10px' }}
            {...iconProps}
          />

          {/* Ripple effect overlay */}
          {ripple && (
            <span
              className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded-full opacity-0 transition-opacity duration-300 ${rippleColorClasses[color]} before:absolute before:inset-0 before:rounded-full before:opacity-0 hover:before:opacity-10 peer-focus:before:opacity-10`}
            />
          )}

          {label && (
            <span
              className={`ml-3 select-none font-normal text-gray-700 transition-colors duration-200 ${
                disabled ? 'text-gray-400' : ''
              }`}
            >
              {label}
            </span>
          )}
        </label>
      </div>
    );
  }
);

Radio.displayName = 'Radio';

export default Radio;
