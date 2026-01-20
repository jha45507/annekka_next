import React, { forwardRef } from 'react';

interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  divider?: boolean;
  className?: string;
  children: React.ReactNode;
}

const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ divider = false, className = '', children, ...rest }, ref) => {
    const baseClasses = 'p-6';
    const dividerClass = divider ? 'border-t border-blue-gray-50' : '';
    const classes = `${baseClasses} ${dividerClass} ${className}`.trim();

    return (
      <div ref={ref} className={classes} {...rest}>
        {children}
      </div>
    );
  }
);

CardFooter.displayName = 'CardFooter';

export default CardFooter;
