// CardBody.tsx
import React, { forwardRef } from 'react';

interface CardBodyProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: React.ReactNode;
}

const CardBody = forwardRef<HTMLDivElement, CardBodyProps>(
  ({ className = '', children, ...rest }, ref) => {
    return (
      <div ref={ref} className={`p-6 ${className}`.trim()} {...rest}>
        {children}
      </div>
    );
  }
);

CardBody.displayName = 'CardBody';

export default CardBody;
