// IconButton.tsx
"use client";

import React, { forwardRef } from 'react';

type IconButtonColor =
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

type IconButtonVariant = 'filled' | 'gradient' | 'outlined' | 'light' | 'dark' | 'text';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  color?: IconButtonColor;
  variant?: IconButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children: React.ReactNode;
}

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({
    color = 'blue-gray',
    variant = 'text', // Default to 'text' to match your usage
    size = 'sm', // Default to 'sm' to match your usage
    className = '',
    disabled = false,
    children,
    ...rest
  }, ref) => {
    const sizeClasses = {
      sm: 'w-8 h-8 text-xs',
      md: 'w-10 h-10 text-sm',
      lg: 'w-12 h-12 text-base',
    };

    // Size-specific adjustments for perfect positioning
    const sizePadding = {
      sm: 'p-1.5',
      md: 'p-2',
      lg: 'p-2.5',
    };

    const filledColors: Record<IconButtonColor, string> = {
      white: 'bg-white text-blue-gray-900 hover:bg-blue-gray-100 active:bg-blue-gray-200 shadow-md shadow-white/10',
      'blue-gray': 'bg-blue-gray-500 text-white hover:bg-blue-gray-600 active:bg-blue-gray-700 shadow-md shadow-blue-gray-500/20',
      gray: 'bg-gray-500 text-white hover:bg-gray-600 active:bg-gray-700 shadow-md shadow-gray-500/20',
      brown: 'bg-brown-500 text-white hover:bg-brown-600 active:bg-brown-700 shadow-md shadow-brown-500/20',
      'deep-orange': 'bg-deep-orange-500 text-white hover:bg-deep-orange-600 active:bg-deep-orange-700 shadow-md shadow-deep-orange-500/20',
      orange: 'bg-orange-500 text-white hover:bg-orange-600 active:bg-orange-700 shadow-md shadow-orange-500/20',
      amber: 'bg-amber-500 text-white hover:bg-amber-600 active:bg-amber-700 shadow-md shadow-amber-500/20',
      yellow: 'bg-yellow-500 text-white hover:bg-yellow-600 active:bg-yellow-700 shadow-md shadow-yellow-500/20',
      lime: 'bg-lime-500 text-white hover:bg-lime-600 active:bg-lime-700 shadow-md shadow-lime-500/20',
      'light-green': 'bg-light-green-500 text-white hover:bg-light-green-600 active:bg-light-green-700 shadow-md shadow-light-green-500/20',
      green: 'bg-green-500 text-white hover:bg-green-600 active:bg-green-700 shadow-md shadow-green-500/20',
      teal: 'bg-teal-500 text-white hover:bg-teal-600 active:bg-teal-700 shadow-md shadow-teal-500/20',
      cyan: 'bg-cyan-500 text-white hover:bg-cyan-600 active:bg-cyan-700 shadow-md shadow-cyan-500/20',
      'light-blue': 'bg-light-blue-500 text-white hover:bg-light-blue-600 active:bg-light-blue-700 shadow-md shadow-light-blue-500/20',
      blue: 'bg-blue-500 text-white hover:bg-blue-600 active:bg-blue-700 shadow-md shadow-blue-500/20',
      indigo: 'bg-indigo-500 text-white hover:bg-indigo-600 active:bg-indigo-700 shadow-md shadow-indigo-500/20',
      'deep-purple': 'bg-deep-purple-500 text-white hover:bg-deep-purple-600 active:bg-deep-purple-700 shadow-md shadow-deep-purple-500/20',
      purple: 'bg-purple-500 text-white hover:bg-purple-600 active:bg-purple-700 shadow-md shadow-purple-500/20',
      pink: 'bg-pink-500 text-white hover:bg-pink-600 active:bg-pink-700 shadow-md shadow-pink-500/20',
      red: 'bg-red-500 text-white hover:bg-red-600 active:bg-red-700 shadow-md shadow-red-500/20',
    };

    const textColors: Record<IconButtonColor, string> = {
      white: 'text-white hover:bg-white/20',
      'blue-gray': 'text-blue-gray-500 hover:bg-blue-gray-500/20 hover:text-blue-gray-700',
      gray: 'text-gray-500 hover:bg-gray-500/20 hover:text-gray-700',
      brown: 'text-brown-500 hover:bg-brown-500/20 hover:text-brown-700',
      'deep-orange': 'text-deep-orange-500 hover:bg-deep-orange-500/20 hover:text-deep-orange-700',
      orange: 'text-orange-500 hover:bg-orange-500/20 hover:text-orange-700',
      amber: 'text-amber-500 hover:bg-amber-500/20 hover:text-amber-700',
      yellow: 'text-yellow-500 hover:bg-yellow-500/20 hover:text-yellow-700',
      lime: 'text-lime-500 hover:bg-lime-500/20 hover:text-lime-700',
      'light-green': 'text-light-green-500 hover:bg-light-green-500/20 hover:text-light-green-700',
      green: 'text-green-500 hover:bg-green-500/20 hover:text-green-700',
      teal: 'text-teal-500 hover:bg-teal-500/20 hover:text-teal-700',
      cyan: 'text-cyan-500 hover:bg-cyan-500/20 hover:text-cyan-700',
      'light-blue': 'text-light-blue-500 hover:bg-light-blue-500/20 hover:text-light-blue-700',
      blue: 'text-blue-500 hover:bg-blue-500/20 hover:text-blue-700',
      indigo: 'text-indigo-500 hover:bg-indigo-500/20 hover:text-indigo-700',
      'deep-purple': 'text-deep-purple-500 hover:bg-deep-purple-500/20 hover:text-deep-purple-700',
      purple: 'text-purple-500 hover:bg-purple-500/20 hover:text-purple-700',
      pink: 'text-pink-500 hover:bg-pink-500/20 hover:text-pink-700',
      red: 'text-red-500 hover:bg-red-500/20 hover:text-red-700',
    };

    const variantColor = variant === 'text' 
      ? textColors[color] 
      : filledColors[color]; // Simplified for your primary use case

    const baseClasses = `inline-flex items-center justify-center rounded-full font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none disabled:pointer-events-none ${sizeClasses[size]} ${sizePadding[size]} ${variantColor}`;

    return (
      <button
        {...rest}
        ref={ref}
        disabled={disabled}
        className={`${baseClasses} ${className}`.trim()}
      >
        {children}
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';

export default IconButton;
