import React, { createElement, forwardRef } from 'react';

type TypographyVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'lead' | 'paragraph' | 'small';

type TypographyColor = 
  | 'inherit' 
  | 'current' 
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

interface TypographyProps {
  variant?: TypographyVariant;
  color?: TypographyColor;
  textGradient?: boolean;
  as?: React.ElementType;
  className?: string;
  children: React.ReactNode;
}

const Typography = forwardRef<HTMLElement, TypographyProps & React.HTMLAttributes<HTMLElement> & React.AnchorHTMLAttributes<HTMLAnchorElement>>(
  (
    {
      variant = 'paragraph',
      color = 'inherit',
      textGradient = false,
      as,
      className = '',
      children,
      ...rest
    },
    ref
  ) => {
    // Variant styles mapping
    const variantStyles: Record<TypographyVariant, string> = {
      h1: 'block antialiased tracking-normal font-sans text-5xl font-semibold leading-tight',
      h2: 'block antialiased tracking-normal font-sans text-4xl font-semibold leading-[1.3]',
      h3: 'block antialiased tracking-normal font-sans text-3xl font-semibold leading-snug',
      h4: 'block antialiased tracking-normal font-sans text-2xl font-semibold leading-snug',
      h5: 'block antialiased tracking-normal font-sans text-xl font-semibold leading-snug',
      h6: 'block antialiased tracking-normal font-sans text-base font-semibold leading-relaxed',
      lead: 'block antialiased font-sans text-xl font-normal leading-relaxed',
      paragraph: 'block antialiased font-sans text-base font-light leading-relaxed',
      small: 'block antialiased font-sans text-sm font-light leading-normal',
    };

    // Color styles mapping
    const colorStyles: Record<TypographyColor, { color: string; gradient: string }> = {
      inherit: { color: 'text-inherit', gradient: '' },
      current: { color: 'text-current', gradient: '' },
      black: { color: 'text-black', gradient: '' },
      white: { color: 'text-white', gradient: '' },
      'blue-gray': { color: 'text-blue-gray-900', gradient: 'bg-gradient-to-tr from-blue-gray-600 to-blue-gray-400' },
      gray: { color: 'text-gray-700', gradient: 'bg-gradient-to-tr from-gray-600 to-gray-400' },
      brown: { color: 'text-brown-500', gradient: 'bg-gradient-to-tr from-brown-600 to-brown-400' },
      'deep-orange': { color: 'text-deep-orange-500', gradient: 'bg-gradient-to-tr from-deep-orange-600 to-deep-orange-400' },
      orange: { color: 'text-orange-500', gradient: 'bg-gradient-to-tr from-orange-600 to-orange-400' },
      amber: { color: 'text-amber-500', gradient: 'bg-gradient-to-tr from-amber-600 to-amber-400' },
      yellow: { color: 'text-yellow-500', gradient: 'bg-gradient-to-tr from-yellow-600 to-yellow-400' },
      lime: { color: 'text-lime-500', gradient: 'bg-gradient-to-tr from-lime-600 to-lime-400' },
      'light-green': { color: 'text-light-green-500', gradient: 'bg-gradient-to-tr from-light-green-600 to-light-green-400' },
      green: { color: 'text-green-500', gradient: 'bg-gradient-to-tr from-green-600 to-green-400' },
      teal: { color: 'text-teal-500', gradient: 'bg-gradient-to-tr from-teal-600 to-teal-400' },
      cyan: { color: 'text-cyan-500', gradient: 'bg-gradient-to-tr from-cyan-600 to-cyan-400' },
      'light-blue': { color: 'text-light-blue-500', gradient: 'bg-gradient-to-tr from-light-blue-600 to-light-blue-400' },
      blue: { color: 'text-blue-500', gradient: 'bg-gradient-to-tr from-blue-600 to-blue-400' },
      indigo: { color: 'text-indigo-500', gradient: 'bg-gradient-to-tr from-indigo-600 to-indigo-400' },
      'deep-purple': { color: 'text-deep-purple-500', gradient: 'bg-gradient-to-tr from-deep-purple-600 to-deep-purple-400' },
      purple: { color: 'text-purple-500', gradient: 'bg-gradient-to-tr from-purple-600 to-purple-400' },
      pink: { color: 'text-pink-500', gradient: 'bg-gradient-to-tr from-pink-600 to-pink-400' },
      red: { color: 'text-red-500', gradient: 'bg-gradient-to-tr from-red-600 to-red-400' },
    };

    // Element mapping for variants
    const variantMapping: Record<TypographyVariant, string> = {
      h1: 'h1',
      h2: 'h2',
      h3: 'h3',
      h4: 'h4',
      h5: 'h5',
      h6: 'h6',
      lead: 'p',
      paragraph: 'p',
      small: 'p',
    };

    const element = as || variantMapping[variant];
    
    const gradientClasses = textGradient 
      ? `bg-clip-text text-transparent ${colorStyles[color].gradient}` 
      : colorStyles[color].color;

    const classes = `${variantStyles[variant]} ${gradientClasses} ${className}`.trim();

    return createElement(
      element,
      {
        ...rest,
        ref,
        className: classes,
      },
      children
    );
  }
);

Typography.displayName = 'Typography';

export default Typography;
