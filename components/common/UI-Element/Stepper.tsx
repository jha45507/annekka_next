// Stepper.tsx
"use client";

import React, { createContext, useContext, useState, forwardRef } from 'react';

interface StepperContextType {
  activeStep: number;
  orientation?: 'horizontal' | 'vertical';
  isLastStep: (stepIndex: number) => boolean;
}

const StepperContext = createContext<StepperContextType | undefined>(undefined);

interface StepperProps extends React.HTMLAttributes<HTMLDivElement> {
  activeStep?: number;
  className?: string;
  activeLineClassName?: string;
  lineClassName?: string;
  orientation?: 'horizontal' | 'vertical';
  children: React.ReactNode;
}

const Stepper = forwardRef<HTMLDivElement, StepperProps>(
  ({ 
    activeStep = 0, 
    className = '', 
    activeLineClassName = "bg-primary",
    lineClassName = "bg-blue-gray-200",
    orientation = 'horizontal', 
    children, 
    ...rest 
  }, ref) => {
    const value = {
      activeStep,
      orientation,
      isLastStep: (stepIndex: number) => stepIndex === React.Children.count(children) - 1,
    };

    const baseClasses = 'relative flex flex-col mt-6 mx-auto';

    const orientationClasses = orientation === 'vertical'
      ? 'flex-col items-stretch max-w-md'
      : 'flex-row items-center justify-center';

    const lineClasses = `${lineClassName} ${orientation === 'vertical' ? 'w-px h-full absolute left-8 top-12' : 'flex-1 border-t-2 -mt-px'}`;

    return (
      <StepperContext.Provider value={value}>
        <div
          {...rest}
          ref={ref}
          className={`${baseClasses} ${orientationClasses} ${className}`.trim()}
          role="tablist"
        >
          <div className={lineClasses} />
          {children}
        </div>
      </StepperContext.Provider>
    );
  }
);

Stepper.displayName = 'Stepper';

export { StepperContext };
export default Stepper;
