// CardHeader.tsx
import React, { forwardRef } from 'react';

type CardHeaderColor =
  | 'transparent'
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

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'filled' | 'gradient';
  color?: CardHeaderColor;
  shadow?: boolean;
  floated?: boolean;
  className?: string;
  children: React.ReactNode;
}

const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  (
    {
      variant = 'gradient',
      color = 'white',
      shadow = true,
      floated = true,
      className = '',
      children,
      ...rest
    },
    ref
  ) => {
    const colorClasses: Record<CardHeaderColor, { filled: string; gradient: string }> = {
      transparent: { filled: 'bg-transparent', gradient: '' },
      white: { filled: 'bg-white', gradient: 'bg-gradient-to-br from-white to-white' },
      'blue-gray': { filled: 'bg-blue-gray-500', gradient: 'bg-gradient-to-br from-blue-gray-600 to-blue-gray-400' },
      gray: { filled: 'bg-gray-500', gradient: 'bg-gradient-to-br from-gray-600 to-gray-400' },
      brown: { filled: 'bg-brown-500', gradient: 'bg-gradient-to-br from-brown-600 to-brown-400' },
      'deep-orange': { filled: 'bg-deep-orange-500', gradient: 'bg-gradient-to-br from-deep-orange-600 to-deep-orange-400' },
      orange: { filled: 'bg-orange-500', gradient: 'bg-gradient-to-br from-orange-600 to-orange-400' },
      amber: { filled: 'bg-amber-500', gradient: 'bg-gradient-to-br from-amber-600 to-amber-400' },
      yellow: { filled: 'bg-yellow-500', gradient: 'bg-gradient-to-br from-yellow-600 to-yellow-400' },
      lime: { filled: 'bg-lime-500', gradient: 'bg-gradient-to-br from-lime-600 to-lime-400' },
      'light-green': { filled: 'bg-light-green-500', gradient: 'bg-gradient-to-br from-light-green-600 to-light-green-400' },
      green: { filled: 'bg-green-500', gradient: 'bg-gradient-to-br from-green-600 to-green-400' },
      teal: { filled: 'bg-teal-500', gradient: 'bg-gradient-to-br from-teal-600 to-teal-400' },
      cyan: { filled: 'bg-cyan-500', gradient: 'bg-gradient-to-br from-cyan-600 to-cyan-400' },
      'light-blue': { filled: 'bg-light-blue-500', gradient: 'bg-gradient-to-br from-light-blue-600 to-light-blue-400' },
      blue: { filled: 'bg-blue-500', gradient: 'bg-gradient-to-br from-blue-600 to-blue-400' },
      indigo: { filled: 'bg-indigo-500', gradient: 'bg-gradient-to-br from-indigo-600 to-indigo-400' },
      'deep-purple': { filled: 'bg-deep-purple-500', gradient: 'bg-gradient-to-br from-deep-purple-600 to-deep-purple-400' },
      purple: { filled: 'bg-purple-500', gradient: 'bg-gradient-to-br from-purple-600 to-purple-400' },
      pink: { filled: 'bg-pink-500', gradient: 'bg-gradient-to-br from-pink-600 to-pink-400' },
      red: { filled: 'bg-red-500', gradient: 'bg-gradient-to-br from-red-600 to-red-400' },
    };

    const baseClasses = 'relative rounded-xl overflow-hidden';
    const floatedClass = floated ? '-mt-6 mx-4' : 'm-0';
    const shadowClass = shadow ? 'shadow-lg' : '';
    const colorClass = variant === 'gradient' ? colorClasses[color].gradient : colorClasses[color].filled;
    const classes = `${baseClasses} ${floatedClass} ${shadowClass} ${colorClass} ${className}`.trim();

    return (
      <div ref={ref} className={classes} {...rest}>
        {children}
      </div>
    );
  }
);

CardHeader.displayName = 'CardHeader';

export default CardHeader;
