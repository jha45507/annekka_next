// Stepper.tsx
"use client";

import React, { createContext } from 'react';

interface StepperContextType {
  activeStep: number;
  orientation: 'horizontal' | 'vertical';
  totalSteps: number;
  isLastStep: (index: number) => boolean;
  activeLineClassName?: string;
}

export const StepperContext = createContext<StepperContextType | undefined>(undefined);

interface StepperProps {
  activeStep: number;
  orientation?: 'horizontal' | 'vertical';
  children: React.ReactNode;
  className?: string;
  lineClassName?: string;
  activeLineClassName?: string;
}

const Stepper: React.FC<StepperProps> = ({ 
  activeStep, 
  orientation = 'horizontal', 
  children,
  className = '',
  lineClassName = 'bg-gray-300',
  activeLineClassName = 'bg-primary'
}) => {
  const childArray = React.Children.toArray(children);
  const totalSteps = childArray.length;

  const isLastStep = (index: number) => index === totalSteps - 1;

  return (
    <StepperContext.Provider value={{ 
      activeStep, 
      orientation, 
      totalSteps, 
      isLastStep,
      activeLineClassName 
    }}>
      <div className={`flex items-center ${orientation === 'horizontal' ? 'flex-row' : 'flex-col'} ${className}`}>
        {React.Children.map(children, (child, index) => {
          if (!React.isValidElement(child)) return null;
          
          return (
            <React.Fragment key={index}>
              {/* Step with injected index prop */}
              {React.cloneElement(child as React.ReactElement<any>, { 
                _stepIndex: index 
              })}
              
              {/* Connector line between steps */}
              {!isLastStep(index) && orientation === 'horizontal' && (
                <div className="flex-1 h-1 mx-2">
                  <div 
                    className={`h-full w-full transition-all duration-300 ${
                      index < activeStep 
                        ? activeLineClassName
                        : lineClassName
                    }`}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </StepperContext.Provider>
  );
};

export default Stepper;
