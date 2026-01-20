// Step.tsx
"use client";

import React, { useContext, forwardRef } from 'react';
import { StepperContext } from './Stepper';

interface StepProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  activeClassName?: string;
  completedClassName?: string;
  onClick?: () => void;
}

const Step = forwardRef<HTMLDivElement, StepProps>(
  ({ 
    children, 
    className = 'cursor-pointer', 
    activeClassName = "!bg-primary",
    completedClassName = "!bg-primary",
    onClick,
    ...rest 
  }, ref) => {
    const context = useContext(StepperContext);
    if (!context) {
      throw new Error('Step must be used within a Stepper');
    }

    const { activeStep, orientation } = context;
    const stepIndex = React.Children.toArray(children).length;
    const isActive = stepIndex - 1 === activeStep;
    const isCompleted = stepIndex - 1 < activeStep;
    const isLastStep = context.isLastStep(stepIndex - 1);

    const stepIconBaseClasses = 'relative flex items-center justify-center w-10 h-10 p-0.5 rounded-full shadow-lg ring-4 transition-all duration-300 mx-auto z-10';

    const stepIconClasses = isActive
      ? `${stepIconBaseClasses} ${activeClassName} text-white shadow-primary/25 ring-primary/50`
      : isCompleted
      ? `${stepIconBaseClasses} ${completedClassName} text-white shadow-primary/25 ring-primary/50`
      : `${stepIconBaseClasses} bg-blue-gray-200 text-blue-gray-400 ring-transparent hover:bg-blue-gray-300`;

    const stepContentClasses = `flex flex-col items-center text-center transition-all duration-300 ${
      isActive ? 'text-primary' : 
      isCompleted ? 'text-primary' : 'text-blue-gray-500'
    }`;

    return (
      <div 
        {...rest} 
        ref={ref} 
        className={`${stepContentClasses} ${className}`} 
        role="tab"
        onClick={onClick}
        tabIndex={onClick ? 0 : undefined}
      >
        <div className={stepIconClasses}>
          <div className="absolute inset-0 flex items-center justify-center">
            {isCompleted ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.063 1.06l-8.25 8.25a.75.75 0 01-1.06-.063L4.653 12.704a.75.75 0 011.06-1.06l2.974 2.975 7.71-7.71a.75.75 0 011.057.063z" clipRule="evenodd" />
              </svg>
            ) : (
              <span className="text-sm font-bold">{stepIndex}</span>
            )}
          </div>
        </div>
        <div className="mt-3">
          {children}
        </div>
      </div>
    );
  }
);

Step.displayName = 'Step';

export default Step;
