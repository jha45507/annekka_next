// Tabs.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react';

interface TabsContextType {
  activeValue: string;
  setActiveValue: (value: string) => void;
  orientation?: 'horizontal' | 'vertical';
}

const TabsContext = createContext<TabsContextType | undefined>(undefined);

export const useTabsContext = () => {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error('Tabs components must be used within Tabs provider');
  }
  return context;
};

interface TabsProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void; // Changed from onValueChange
  orientation?: 'horizontal' | 'vertical';
  className?: string;
  children: ReactNode;
}

export const Tabs: React.FC<TabsProps> = ({
  value,
  defaultValue,
  onChange, // Updated prop name
  orientation = 'horizontal',
  className = '',
  children,
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue || '');
  const activeValue = value !== undefined ? value : internalValue;

  const handleValueChange = (newValue: string) => {
    if (value === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue); // Call onChange
  };

  return (
    <TabsContext.Provider
      value={{
        activeValue,
        setActiveValue: handleValueChange,
        orientation,
      }}
    >
      <div
        className={`${
          orientation === 'vertical' ? 'flex' : 'block'
        } ${className}`}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
};
