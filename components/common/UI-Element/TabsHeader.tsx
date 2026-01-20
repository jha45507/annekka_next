// TabsHeader.tsx
import React, { ReactNode, useRef, useEffect, useState } from 'react';
import { useTabsContext } from './Tabs';
import { Tab } from './Tab'; // Add this import

interface TabsHeaderProps {
  className?: string;
  indicatorProps?: {
    className?: string;
  };
  children: ReactNode;
}

export const TabsHeader: React.FC<TabsHeaderProps> = ({
  className = '',
  indicatorProps,
  children,
}) => {
  const { orientation, activeValue } = useTabsContext();
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicatorLeft, setIndicatorLeft] = useState(0);
  const [indicatorWidth, setIndicatorWidth] = useState(0);

  useEffect(() => {
    // Find the active tab index
    const activeIndex = tabsRef.current.findIndex(
      (tab) => tab?.getAttribute('data-value') === activeValue
    );

    if (activeIndex !== -1 && tabsRef.current[activeIndex]) {
      const currentTab = tabsRef.current[activeIndex];
      setIndicatorLeft(currentTab?.offsetLeft ?? 0);
      setIndicatorWidth(currentTab?.clientWidth ?? 0);
    }
  }, [activeValue]);

  const baseStyles = 'relative bg-blue-gray-50 bg-opacity-60 rounded-lg p-1';
  const orientationStyles =
    orientation === 'vertical' ? 'flex-col min-w-[120px]' : 'flex flex-row';

  const indicatorBaseStyles =
    'absolute bottom-1 h-[calc(100%-0.5rem)] rounded-md transition-all duration-300';
  const indicatorCustomStyles = indicatorProps?.className || 'bg-white shadow';

  return (
    <div className={`${baseStyles} ${orientationStyles} ${className}`}>
      {/* Sliding Indicator */}
      <span
        className={`${indicatorBaseStyles} ${indicatorCustomStyles}`}
        style={{
          left: `${indicatorLeft}px`,
          width: `${indicatorWidth}px`,
        }}
      />
      {/* Clone children and add refs */}
      {React.Children.map(children, (child, index) => {
        if (React.isValidElement(child) && child.type === Tab) {
          return React.cloneElement(child as React.ReactElement<any>, {
            ref: (el: HTMLButtonElement | null) => {
              tabsRef.current[index] = el;
            },
          });
        }
        return child;
      })}
    </div>
  );
};
