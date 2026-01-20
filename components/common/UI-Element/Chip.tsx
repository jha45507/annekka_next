// Chip.tsx
"use client";

import React, { forwardRef, useState, useEffect } from 'react';

type ChipVariant = 'filled' | 'gradient' | 'outlined' | 'ghost';
type ChipSize = 'sm' | 'md' | 'lg';
type ChipColor =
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

interface ChipProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'value'> {
  variant?: ChipVariant;
  size?: ChipSize;
  color?: ChipColor;
  value: React.ReactNode;
  icon?: React.ReactNode;
  open?: boolean;
  onClose?: () => void;
  action?: React.ReactNode;
  animate?: {
    mount?: Record<string, any>;
    unmount?: Record<string, any>;
  };
  className?: string;
}

const Chip = forwardRef<HTMLDivElement, ChipProps>(
  (
    {
      variant = 'filled',
      size = 'md',
      color = 'blue',
      value,
      icon,
      open: controlledOpen,
      onClose,
      action,
      animate,
      className = '',
      ...rest
    },
    ref
  ) => {
    const [internalOpen, setInternalOpen] = useState(true);
    const isControlled = controlledOpen !== undefined;
    const open = isControlled ? controlledOpen : internalOpen;

    const handleClose = () => {
      if (!isControlled) {
        setInternalOpen(false);
      }
      onClose?.();
    };

    if (!open) return null;

    // Base classes
    const baseClasses = 'relative grid place-items-center font-sans font-bold uppercase leading-none whitespace-nowrap select-none';

    // Size classes
    const sizeClasses = {
      sm: {
        chip: 'py-1 px-2 text-xs rounded-md',
        action: 'w-4 h-4',
        icon: 'w-4 h-4 left-1',
      },
      md: {
        chip: 'py-1.5 px-3 text-xs rounded-lg',
        action: 'w-5 h-5',
        icon: 'w-5 h-5 left-1.5',
      },
      lg: {
        chip: 'py-2 px-4 text-xs rounded-lg',
        action: 'w-6 h-6',
        icon: 'w-6 h-6 left-1.5',
      },
    };

    // Filled variant colors
    const filledColors: Record<ChipColor, string> = {
      'blue-gray': 'bg-blue-gray-500 text-white',
      gray: 'bg-gray-500 text-white',
      brown: 'bg-brown-500 text-white',
      'deep-orange': 'bg-deep-orange-500 text-white',
      orange: 'bg-orange-500 text-white',
      amber: 'bg-amber-500 text-black',
      yellow: 'bg-yellow-500 text-black',
      lime: 'bg-lime-500 text-black',
      'light-green': 'bg-light-green-500 text-white',
      green: 'bg-green-500 text-white',
      teal: 'bg-teal-500 text-white',
      cyan: 'bg-cyan-500 text-white',
      'light-blue': 'bg-light-blue-500 text-white',
      blue: 'bg-blue-500 text-white',
      indigo: 'bg-indigo-500 text-white',
      'deep-purple': 'bg-deep-purple-500 text-white',
      purple: 'bg-purple-500 text-white',
      pink: 'bg-pink-500 text-white',
      red: 'bg-red-500 text-white',
    };

    // Gradient variant colors
    const gradientColors: Record<ChipColor, string> = {
      'blue-gray': 'bg-gradient-to-tr from-blue-gray-600 to-blue-gray-400 text-white',
      gray: 'bg-gradient-to-tr from-gray-600 to-gray-400 text-white',
      brown: 'bg-gradient-to-tr from-brown-600 to-brown-400 text-white',
      'deep-orange': 'bg-gradient-to-tr from-deep-orange-600 to-deep-orange-400 text-white',
      orange: 'bg-gradient-to-tr from-orange-600 to-orange-400 text-white',
      amber: 'bg-gradient-to-tr from-amber-600 to-amber-400 text-black',
      yellow: 'bg-gradient-to-tr from-yellow-600 to-yellow-400 text-black',
      lime: 'bg-gradient-to-tr from-lime-600 to-lime-400 text-black',
      'light-green': 'bg-gradient-to-tr from-light-green-600 to-light-green-400 text-white',
      green: 'bg-gradient-to-tr from-green-600 to-green-400 text-white',
      teal: 'bg-gradient-to-tr from-teal-600 to-teal-400 text-white',
      cyan: 'bg-gradient-to-tr from-cyan-600 to-cyan-400 text-white',
      'light-blue': 'bg-gradient-to-tr from-light-blue-600 to-light-blue-400 text-white',
      blue: 'bg-gradient-to-tr from-blue-600 to-blue-400 text-white',
      indigo: 'bg-gradient-to-tr from-indigo-600 to-indigo-400 text-white',
      'deep-purple': 'bg-gradient-to-tr from-deep-purple-600 to-deep-purple-400 text-white',
      purple: 'bg-gradient-to-tr from-purple-600 to-purple-400 text-white',
      pink: 'bg-gradient-to-tr from-pink-600 to-pink-400 text-white',
      red: 'bg-gradient-to-tr from-red-600 to-red-400 text-white',
    };

    // Outlined variant colors
    const outlinedColors: Record<ChipColor, string> = {
      'blue-gray': 'border border-blue-gray-500 text-blue-gray-700',
      gray: 'border border-gray-500 text-gray-700',
      brown: 'border border-brown-500 text-brown-700',
      'deep-orange': 'border border-deep-orange-500 text-deep-orange-700',
      orange: 'border border-orange-500 text-orange-700',
      amber: 'border border-amber-500 text-amber-700',
      yellow: 'border border-yellow-500 text-yellow-700',
      lime: 'border border-lime-500 text-lime-700',
      'light-green': 'border border-light-green-500 text-light-green-700',
      green: 'border border-green-500 text-green-700',
      teal: 'border border-teal-500 text-teal-700',
      cyan: 'border border-cyan-500 text-cyan-700',
      'light-blue': 'border border-light-blue-500 text-light-blue-700',
      blue: 'border border-blue-500 text-blue-700',
      indigo: 'border border-indigo-500 text-indigo-700',
      'deep-purple': 'border border-deep-purple-500 text-deep-purple-700',
      purple: 'border border-purple-500 text-purple-700',
      pink: 'border border-pink-500 text-pink-700',
      red: 'border border-red-500 text-red-700',
    };

    // Ghost variant colors
    const ghostColors: Record<ChipColor, string> = {
      'blue-gray': 'bg-blue-gray-500/20 text-blue-gray-900',
      gray: 'bg-gray-500/20 text-gray-900',
      brown: 'bg-brown-500/20 text-brown-900',
      'deep-orange': 'bg-deep-orange-500/20 text-deep-orange-900',
      orange: 'bg-orange-500/20 text-orange-900',
      amber: 'bg-amber-500/20 text-amber-900',
      yellow: 'bg-yellow-500/20 text-yellow-900',
      lime: 'bg-lime-500/20 text-lime-900',
      'light-green': 'bg-light-green-500/20 text-light-green-900',
      green: 'bg-green-500/20 text-green-900',
      teal: 'bg-teal-500/20 text-teal-900',
      cyan: 'bg-cyan-500/20 text-cyan-900',
      'light-blue': 'bg-light-blue-500/20 text-light-blue-900',
      blue: 'bg-blue-500/20 text-blue-900',
      indigo: 'bg-indigo-500/20 text-indigo-900',
      'deep-purple': 'bg-deep-purple-500/20 text-deep-purple-900',
      purple: 'bg-purple-500/20 text-purple-900',
      pink: 'bg-pink-500/20 text-pink-900',
      red: 'bg-red-500/20 text-red-900',
    };

    // Get variant color
    const variantColor =
      variant === 'filled'
        ? filledColors[color]
        : variant === 'gradient'
        ? gradientColors[color]
        : variant === 'outlined'
        ? outlinedColors[color]
        : ghostColors[color];

    // Default close icon
    const defaultCloseIcon = (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`${sizeClasses[size].action} cursor-pointer`}
        onClick={handleClose}
      >
        <path
          fillRule="evenodd"
          d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z"
          clipRule="evenodd"
        />
      </svg>
    );

    const chipClasses = `${baseClasses} ${sizeClasses[size].chip} ${variantColor} ${className}`.trim();

    return (
      <div {...rest} ref={ref} className={chipClasses}>
        {icon && (
          <span className={`absolute top-1/2 -translate-y-1/2 ${sizeClasses[size].icon}`}>
            {icon}
          </span>
        )}
        <span className={icon ? 'ml-5' : ''}>{value}</span>
        {onClose && (
          <span className="absolute top-1/2 right-1 -translate-y-1/2 mx-px rounded-md">
            {action || defaultCloseIcon}
          </span>
        )}
      </div>
    );
  }
);

Chip.displayName = 'Chip';

export default Chip;
