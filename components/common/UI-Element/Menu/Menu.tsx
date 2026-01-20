// Menu.tsx
"use client";

import React, { createContext, useState, useRef, useEffect, forwardRef } from 'react';

type Placement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'right'
  | 'right-start'
  | 'right-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end';

interface MenuContextType {
  open: boolean;
  setOpen: (open: boolean) => void;
  handler?: (value: boolean) => void;
  handlerRef: React.RefObject<HTMLElement | null>;
  listRef: React.RefObject<HTMLUListElement | null>;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

interface MenuProps {
  open?: boolean;
  handler?: (value: boolean) => void;
  placement?: Placement;
  offset?: number;
  dismiss?: {
    enabled?: boolean;
    escapeKey?: boolean;
    referencePress?: boolean;
    outsidePress?: boolean;
    itemPress?: boolean;
  };
  animate?: {
    mount?: Record<string, any>;
    unmount?: Record<string, any>;
  };
  lockScroll?: boolean;
  allowHover?: boolean;
  children: React.ReactNode;
}

const Menu = forwardRef<HTMLDivElement, MenuProps>(
  (
    {
      open: controlledOpen,
      handler,
      placement = 'bottom',
      offset = 5,
      dismiss = { itemPress: true },
      lockScroll = false,
      allowHover = false,
      children,
    },
    ref
  ) => {
    const [internalOpen, setInternalOpen] = useState(false);
    const handlerRef = useRef<HTMLElement | null>(null);
    const listRef = useRef<HTMLUListElement | null>(null);

    const isControlled = controlledOpen !== undefined;
    const open = isControlled ? controlledOpen : internalOpen;

    const setOpen = (value: boolean) => {
      if (!isControlled) {
        setInternalOpen(value);
      }
      handler?.(value);
    };

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          open &&
          dismiss?.outsidePress !== false &&
          handlerRef.current &&
          listRef.current &&
          !handlerRef.current.contains(event.target as Node) &&
          !listRef.current.contains(event.target as Node)
        ) {
          setOpen(false);
        }
      };

      const handleEscape = (event: KeyboardEvent) => {
        if (open && dismiss?.escapeKey !== false && event.key === 'Escape') {
          setOpen(false);
        }
      };

      if (open) {
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);
        if (lockScroll) {
          document.body.style.overflow = 'hidden';
        }
      }

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        document.removeEventListener('keydown', handleEscape);
        if (lockScroll) {
          document.body.style.overflow = '';
        }
      };
    }, [open, dismiss, lockScroll, setOpen]);

    return (
      <MenuContext.Provider value={{ open, setOpen, handler, handlerRef, listRef }}>
        <div ref={ref} className="relative inline-block">
          {children}
        </div>
      </MenuContext.Provider>
    );
  }
);

Menu.displayName = 'Menu';

export { MenuContext };
export default Menu;
