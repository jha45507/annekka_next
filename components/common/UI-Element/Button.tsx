import React, { forwardRef, createElement } from 'react';

type ButtonVariant = 'filled' | 'gradient' | 'outlined' | 'text';
type ButtonSize = 'sm' | 'md' | 'lg';
type ButtonColor =
  | 'white'
  | 'black'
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

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  color?: ButtonColor;
  fullWidth?: boolean;
  ripple?: boolean;
  loading?: boolean;
  as?: 'button' | 'a';
  children: React.ReactNode;
}

type ButtonAsButton = ButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button' };
type ButtonAsAnchor = ButtonProps & React.AnchorHTMLAttributes<HTMLAnchorElement> & { as: 'a' };

type ButtonComponentProps = ButtonAsButton | ButtonAsAnchor;

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonComponentProps>(
  (props, ref) => {
    const {
      variant = 'filled',
      size = 'md',
      color = 'gray',
      fullWidth = false,
      ripple = true,
      loading = false,
      as = 'button',
      className = '',
      children,
      ...rest
    } = props;

    const disabled = 'disabled' in rest ? rest.disabled : false;

    const baseClasses = 'align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none';

    const sizeClasses = {
      sm: 'text-xs py-2 px-4 rounded-lg',
      md: 'text-xs py-3 px-6 rounded-lg',
      lg: 'text-sm py-3.5 px-7 rounded-lg',
    };

    const filledColors: Record<ButtonColor, string> = {
      white: 'cursor-pointer bg-white text-blue-gray-900 shadow-md shadow-blue-gray-500/10 hover:shadow-lg hover:shadow-blue-gray-500/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none',
      black: 'cursor-pointer bg-black text-white shadow-md shadow-gray-900/10 hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none',
      'blue-gray': 'bg-blue-gray-500 text-white shadow-md shadow-blue-gray-500/20 hover:shadow-lg hover:shadow-blue-gray-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none',
      gray: 'cursor-pointer bg-gray-500 text-white shadow-md shadow-gray-500/20 hover:shadow-lg hover:shadow-gray-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none',
      brown: 'cursor-pointer bg-brown-500 text-white shadow-md shadow-brown-500/20 hover:shadow-lg hover:shadow-brown-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none',
      'deep-orange': 'bg-deep-orange-500 text-white shadow-md shadow-deep-orange-500/20 hover:shadow-lg hover:shadow-deep-orange-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none',
      orange: 'cursor-pointer bg-orange-500 text-white shadow-md shadow-orange-500/20 hover:shadow-lg hover:shadow-orange-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none',
      amber: 'cursor-pointer bg-amber-500 text-black shadow-md shadow-amber-500/20 hover:shadow-lg hover:shadow-amber-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none',
      yellow: 'cursor-pointer bg-yellow-500 text-black shadow-md shadow-yellow-500/20 hover:shadow-lg hover:shadow-yellow-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none',
      lime: 'cursor-pointer bg-lime-500 text-black shadow-md shadow-lime-500/20 hover:shadow-lg hover:shadow-lime-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none',
      'light-green': 'bg-light-green-500 text-white shadow-md shadow-light-green-500/20 hover:shadow-lg hover:shadow-light-green-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none',
      green: 'cursor-pointer bg-green-500 text-white shadow-md shadow-green-500/20 hover:shadow-lg hover:shadow-green-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none',
      teal: 'cursor-pointer bg-teal-500 text-white shadow-md shadow-teal-500/20 hover:shadow-lg hover:shadow-teal-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none',
      cyan: 'cursor-pointer bg-cyan-500 text-white shadow-md shadow-cyan-500/20 hover:shadow-lg hover:shadow-cyan-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none',
      'light-blue': 'bg-light-blue-500 text-white shadow-md shadow-light-blue-500/20 hover:shadow-lg hover:shadow-light-blue-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none',
      blue: 'cursor-pointer bg-blue-500 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none',
      indigo: 'cursor-pointer bg-indigo-500 text-white shadow-md shadow-indigo-500/20 hover:shadow-lg hover:shadow-indigo-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none',
      'deep-purple': 'bg-deep-purple-500 text-white shadow-md shadow-deep-purple-500/20 hover:shadow-lg hover:shadow-deep-purple-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none',
      purple: 'cursor-pointer bg-purple-500 text-white shadow-md shadow-purple-500/20 hover:shadow-lg hover:shadow-purple-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none',
      pink: 'cursor-pointer bg-pink-500 text-white shadow-md shadow-pink-500/20 hover:shadow-lg hover:shadow-pink-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none',
      red: 'cursor-pointer bg-red-500 text-white shadow-md shadow-red-500/20 hover:shadow-lg hover:shadow-red-500/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none',
    };

    const gradientColors: Record<ButtonColor, string> = {
      white: filledColors.white,
      black: 'bg-gradient-to-tr from-gray-900 to-gray-800 text-white shadow-md shadow-gray-900/10 hover:shadow-lg hover:shadow-gray-900/20 active:opacity-[0.85]',
      'blue-gray': 'bg-gradient-to-tr from-blue-gray-600 to-blue-gray-400 text-white shadow-md shadow-blue-gray-500/20 hover:shadow-lg hover:shadow-blue-gray-500/40 active:opacity-[0.85]',
      gray: 'bg-gradient-to-tr from-gray-600 to-gray-400 text-white shadow-md shadow-gray-500/20 hover:shadow-lg hover:shadow-gray-500/40 active:opacity-[0.85]',
      brown: 'bg-gradient-to-tr from-brown-600 to-brown-400 text-white shadow-md shadow-brown-500/20 hover:shadow-lg hover:shadow-brown-500/40 active:opacity-[0.85]',
      'deep-orange': 'bg-gradient-to-tr from-deep-orange-600 to-deep-orange-400 text-white shadow-md shadow-deep-orange-500/20 hover:shadow-lg hover:shadow-deep-orange-500/40 active:opacity-[0.85]',
      orange: 'bg-gradient-to-tr from-orange-600 to-orange-400 text-white shadow-md shadow-orange-500/20 hover:shadow-lg hover:shadow-orange-500/40 active:opacity-[0.85]',
      amber: 'bg-gradient-to-tr from-amber-600 to-amber-400 text-black shadow-md shadow-amber-500/20 hover:shadow-lg hover:shadow-amber-500/40 active:opacity-[0.85]',
      yellow: 'bg-gradient-to-tr from-yellow-600 to-yellow-400 text-black shadow-md shadow-yellow-500/20 hover:shadow-lg hover:shadow-yellow-500/40 active:opacity-[0.85]',
      lime: 'bg-gradient-to-tr from-lime-600 to-lime-400 text-black shadow-md shadow-lime-500/20 hover:shadow-lg hover:shadow-lime-500/40 active:opacity-[0.85]',
      'light-green': 'bg-gradient-to-tr from-light-green-600 to-light-green-400 text-white shadow-md shadow-light-green-500/20 hover:shadow-lg hover:shadow-light-green-500/40 active:opacity-[0.85]',
      green: 'bg-gradient-to-tr from-green-600 to-green-400 text-white shadow-md shadow-green-500/20 hover:shadow-lg hover:shadow-green-500/40 active:opacity-[0.85]',
      teal: 'bg-gradient-to-tr from-teal-600 to-teal-400 text-white shadow-md shadow-teal-500/20 hover:shadow-lg hover:shadow-teal-500/40 active:opacity-[0.85]',
      cyan: 'bg-gradient-to-tr from-cyan-600 to-cyan-400 text-white shadow-md shadow-cyan-500/20 hover:shadow-lg hover:shadow-cyan-500/40 active:opacity-[0.85]',
      'light-blue': 'bg-gradient-to-tr from-light-blue-600 to-light-blue-400 text-white shadow-md shadow-light-blue-500/20 hover:shadow-lg hover:shadow-light-blue-500/40 active:opacity-[0.85]',
      blue: 'bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85]',
      indigo: 'bg-gradient-to-tr from-indigo-600 to-indigo-400 text-white shadow-md shadow-indigo-500/20 hover:shadow-lg hover:shadow-indigo-500/40 active:opacity-[0.85]',
      'deep-purple': 'bg-gradient-to-tr from-deep-purple-600 to-deep-purple-400 text-white shadow-md shadow-deep-purple-500/20 hover:shadow-lg hover:shadow-deep-purple-500/40 active:opacity-[0.85]',
      purple: 'bg-gradient-to-tr from-purple-600 to-purple-400 text-white shadow-md shadow-purple-500/20 hover:shadow-lg hover:shadow-purple-500/40 active:opacity-[0.85]',
      pink: 'bg-gradient-to-tr from-pink-600 to-pink-400 text-white shadow-md shadow-pink-500/20 hover:shadow-lg hover:shadow-pink-500/40 active:opacity-[0.85]',
      red: 'bg-gradient-to-tr from-red-600 to-red-400 text-white shadow-md shadow-red-500/20 hover:shadow-lg hover:shadow-red-500/40 active:opacity-[0.85]',
    };

    const outlinedColors: Record<ButtonColor, string> = {
      white: 'border border-white text-white hover:opacity-75 focus:ring focus:ring-white/50 active:opacity-[0.85]',
      black: 'border border-black text-black hover:opacity-75 focus:ring focus:ring-black/50 active:opacity-[0.85]',
      'blue-gray': 'border border-blue-gray-500 text-blue-gray-500 hover:opacity-75 focus:ring focus:ring-blue-gray-200 active:opacity-[0.85]',
      gray: 'border border-gray-500 text-gray-500 hover:opacity-75 focus:ring focus:ring-gray-200 active:opacity-[0.85]',
      brown: 'border border-brown-500 text-brown-500 hover:opacity-75 focus:ring focus:ring-brown-200 active:opacity-[0.85]',
      'deep-orange': 'border border-deep-orange-500 text-deep-orange-500 hover:opacity-75 focus:ring focus:ring-deep-orange-200 active:opacity-[0.85]',
      orange: 'border border-orange-500 text-orange-500 hover:opacity-75 focus:ring focus:ring-orange-200 active:opacity-[0.85]',
      amber: 'border border-amber-500 text-amber-500 hover:opacity-75 focus:ring focus:ring-amber-200 active:opacity-[0.85]',
      yellow: 'border border-yellow-500 text-yellow-500 hover:opacity-75 focus:ring focus:ring-yellow-200 active:opacity-[0.85]',
      lime: 'border border-lime-500 text-lime-500 hover:opacity-75 focus:ring focus:ring-lime-200 active:opacity-[0.85]',
      'light-green': 'border border-light-green-500 text-light-green-500 hover:opacity-75 focus:ring focus:ring-light-green-200 active:opacity-[0.85]',
      green: 'border border-green-500 text-green-500 hover:opacity-75 focus:ring focus:ring-green-200 active:opacity-[0.85]',
      teal: 'border border-teal-500 text-teal-500 hover:opacity-75 focus:ring focus:ring-teal-200 active:opacity-[0.85]',
      cyan: 'border border-cyan-500 text-cyan-500 hover:opacity-75 focus:ring focus:ring-cyan-200 active:opacity-[0.85]',
      'light-blue': 'border border-light-blue-500 text-light-blue-500 hover:opacity-75 focus:ring focus:ring-light-blue-200 active:opacity-[0.85]',
      blue: 'border border-blue-500 text-blue-500 hover:opacity-75 focus:ring focus:ring-blue-200 active:opacity-[0.85]',
      indigo: 'border border-indigo-500 text-indigo-500 hover:opacity-75 focus:ring focus:ring-indigo-200 active:opacity-[0.85]',
      'deep-purple': 'border border-deep-purple-500 text-deep-purple-500 hover:opacity-75 focus:ring focus:ring-deep-purple-200 active:opacity-[0.85]',
      purple: 'border border-purple-500 text-purple-500 hover:opacity-75 focus:ring focus:ring-purple-200 active:opacity-[0.85]',
      pink: 'border border-pink-500 text-pink-500 hover:opacity-75 focus:ring focus:ring-pink-200 active:opacity-[0.85]',
      red: 'border border-red-500 text-red-500 hover:opacity-75 focus:ring focus:ring-red-200 active:opacity-[0.85]',
    };

    const textColors: Record<ButtonColor, string> = {
      white: 'text-white hover:bg-white/10 active:bg-white/30',
      black: 'text-black hover:bg-black/10 active:bg-black/30',
      'blue-gray': 'text-blue-gray-500 hover:bg-blue-gray-500/10 active:bg-blue-gray-500/30',
      gray: 'text-gray-500 hover:bg-gray-500/10 active:bg-gray-500/30',
      brown: 'text-brown-500 hover:bg-brown-500/10 active:bg-brown-500/30',
      'deep-orange': 'text-deep-orange-500 hover:bg-deep-orange-500/10 active:bg-deep-orange-500/30',
      orange: 'text-orange-500 hover:bg-orange-500/10 active:bg-orange-500/30',
      amber: 'text-amber-500 hover:bg-amber-500/10 active:bg-amber-500/30',
      yellow: 'text-yellow-500 hover:bg-yellow-500/10 active:bg-yellow-500/30',
      lime: 'text-lime-500 hover:bg-lime-500/10 active:bg-lime-500/30',
      'light-green': 'text-light-green-500 hover:bg-light-green-500/10 active:bg-light-green-500/30',
      green: 'text-green-500 hover:bg-green-500/10 active:bg-green-500/30',
      teal: 'text-teal-500 hover:bg-teal-500/10 active:bg-teal-500/30',
      cyan: 'text-cyan-500 hover:bg-cyan-500/10 active:bg-cyan-500/30',
      'light-blue': 'text-light-blue-500 hover:bg-light-blue-500/10 active:bg-light-blue-500/30',
      blue: 'text-blue-500 hover:bg-blue-500/10 active:bg-blue-500/30',
      indigo: 'text-indigo-500 hover:bg-indigo-500/10 active:bg-indigo-500/30',
      'deep-purple': 'text-deep-purple-500 hover:bg-deep-purple-500/10 active:bg-deep-purple-500/30',
      purple: 'text-purple-500 hover:bg-purple-500/10 active:bg-purple-500/30',
      pink: 'text-pink-500 hover:bg-pink-500/10 active:bg-pink-500/30',
      red: 'text-red-500 hover:bg-red-500/10 active:bg-red-500/30',
    };

    const variantClasses =
      variant === 'filled'
        ? filledColors[color]
        : variant === 'gradient'
        ? gradientColors[color]
        : variant === 'outlined'
        ? outlinedColors[color]
        : textColors[color];

    const widthClass = fullWidth ? 'block w-full' : '';
    const disabledClass = disabled ? 'pointer-events-none opacity-50' : '';

    const classes = `${baseClasses} ${sizeClasses[size]} ${variantClasses} ${widthClass} ${disabledClass} ${className}`.trim();

    const content = loading ? (
      <span className="inline-block size-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
    ) : (
      children
    );

    return createElement(
      as,
      {
        ...rest,
        ref,
        className: classes,
        ...(as === 'button' && { disabled: disabled || loading }),
      },
      content
    );
  }
);

Button.displayName = 'Button';

export default Button;
