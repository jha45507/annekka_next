// Step.tsx
"use client";

import React, { useContext, forwardRef } from 'react';
import { StepperContext } from './Stepper';

interface StepProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  activeClassName?: string;
  completedClassName?: string;
  inactiveClassName?: string;
  onClick?: () => void;
  _stepIndex?: number;
}

const Step = forwardRef<HTMLDivElement, StepProps>(
  ({ 
    children, 
    className = '', 
    activeClassName = "bg-primary text-white",
    completedClassName = "bg-primary text-white",
    inactiveClassName = "bg-gray-300 text-white",
    onClick,
    _stepIndex = 0,
    ...rest 
  }, ref) => {
    const context = useContext(StepperContext);
    if (!context) {
      throw new Error('Step must be used within a Stepper');
    }

    const { activeStep } = context;
    const stepIndex = _stepIndex;
    
    const isActive = stepIndex === activeStep;
    const isCompleted = stepIndex < activeStep;

    // Determine the circle classes based on state
    const circleClasses = `
      flex items-center justify-center 
      w-12 h-12 
      rounded-full 
      text-lg font-bold
      transition-all duration-300
      ${isActive ? activeClassName : isCompleted ? completedClassName : inactiveClassName}
      ${className}
    `;

    return (
      <div 
        {...rest} 
        ref={ref} 
        className={circleClasses}
        role="tab"
        onClick={onClick}
        tabIndex={onClick ? 0 : undefined}
      >
        {children}
      </div>
    );
  }
);

Step.displayName = 'Step';

export default Step;
