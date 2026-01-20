// components/ui/AccordionBody.tsx
"use client";

import React, { useRef, useEffect, useState } from 'react';
import { twMerge } from 'tailwind-merge';
import { useAccordionContext } from './Accordion';

export interface AccordionBodyProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: React.ReactNode;
}

const AccordionBody: React.FC<AccordionBodyProps> = ({
  className = '',
  children,
  ...rest
}) => {
  const { open, animate } = useAccordionContext();
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    }
  }, [children, open]);

  const bodyWrapperClasses = twMerge(
    'block w-full overflow-hidden transition-all duration-300',
    className
  );

  const bodyContentClasses = 'py-4 text-gray-700 antialiased font-sans text-sm font-light leading-normal';

  // Apply animate styles if provided
  const animateStyle = open
    ? { transform: `scale(${animate?.mount?.scale || 1})` }
    : { transform: `scale(${animate?.unmount?.scale || 1})` };

  return (
    <div
      className={bodyWrapperClasses}
      style={{
        maxHeight: open ? `${height}px` : '0px',
        ...animateStyle,
      }}
      {...rest}
    >
      <div ref={contentRef} className={bodyContentClasses}>
        {children}
      </div>
    </div>
  );
};

AccordionBody.displayName = 'AccordionBody';

export default AccordionBody;
