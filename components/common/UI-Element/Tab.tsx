// Tab.tsx
import React, { ReactNode, ButtonHTMLAttributes, forwardRef } from 'react';
import { useTabsContext } from './Tabs';

interface TabProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value'> {
  value: string;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}

export const Tab = forwardRef<HTMLButtonElement, TabProps>(
  ({ value, disabled = false, className = '', children, onClick, ...rest }, ref) => {
    const { activeValue, setActiveValue } = useTabsContext();
    const isActive = activeValue === value;

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (!disabled) {
        setActiveValue(value);
        onClick?.(e);
      }
    };

    const baseStyles =
      'relative z-10 w-full py-2 px-4 font-sans text-sm font-medium text-center transition-all rounded-md cursor-pointer select-none';

    const disabledStyles = disabled
      ? 'opacity-50 cursor-not-allowed pointer-events-none'
      : '';

    return (
      <button
        ref={ref}
        type="button"
        role="tab"
        aria-selected={isActive}
        disabled={disabled}
        data-value={value}
        onClick={handleClick}
        className={`${baseStyles} ${disabledStyles} ${className}`}
        {...rest}
      >
        {children}
      </button>
    );
  }
);

Tab.displayName = 'Tab';
