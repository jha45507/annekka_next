import React, {
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
  ReactNode,
  HTMLAttributes,
  CSSProperties,
} from 'react';
import { createPortal } from 'react-dom';
// Types
type Placement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end';

interface PopoverContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  handlerRef: React.RefObject<HTMLElement | null>;
  contentRef: React.RefObject<HTMLDivElement| null>;
  placement: Placement;
}

interface PopoverProps {
  children: ReactNode;
  placement?: Placement;
  offset?: number;
  dismiss?: {
    enabled?: boolean;
    escapeKey?: boolean;
    outsidePress?: boolean;
  };
  animate?: {
    mount?: string;
    unmount?: string;
  };
}

interface PopoverHandlerProps {
  children: React.ReactElement;
}

interface PopoverContentProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

// Context
const PopoverContext = createContext<PopoverContextValue | undefined>(undefined);

const usePopoverContext = () => {
  const context = useContext(PopoverContext);
  if (!context) {
    throw new Error('Popover components must be used within a Popover');
  }
  return context;
};

// Calculate position based on placement
const calculatePosition = (
  handlerRect: DOMRect,
  contentRect: DOMRect,
  placement: Placement,
  offset: number = 8
): CSSProperties => {
  const positions: Record<Placement, CSSProperties> = {
    top: {
      left: handlerRect.left + handlerRect.width / 2 - contentRect.width / 2,
      top: handlerRect.top - contentRect.height - offset,
    },
    'top-start': {
      left: handlerRect.left,
      top: handlerRect.top - contentRect.height - offset,
    },
    'top-end': {
      left: handlerRect.right - contentRect.width,
      top: handlerRect.top - contentRect.height - offset,
    },
    bottom: {
      left: handlerRect.left + handlerRect.width / 2 - contentRect.width / 2,
      top: handlerRect.bottom + offset,
    },
    'bottom-start': {
      left: handlerRect.left,
      top: handlerRect.bottom + offset,
    },
    'bottom-end': {
      left: handlerRect.right - contentRect.width,
      top: handlerRect.bottom + offset,
    },
    left: {
      left: handlerRect.left - contentRect.width - offset,
      top: handlerRect.top + handlerRect.height / 2 - contentRect.height / 2,
    },
    'left-start': {
      left: handlerRect.left - contentRect.width - offset,
      top: handlerRect.top,
    },
    'left-end': {
      left: handlerRect.left - contentRect.width - offset,
      top: handlerRect.bottom - contentRect.height,
    },
    right: {
      left: handlerRect.right + offset,
      top: handlerRect.top + handlerRect.height / 2 - contentRect.height / 2,
    },
    'right-start': {
      left: handlerRect.right + offset,
      top: handlerRect.top,
    },
    'right-end': {
      left: handlerRect.right + offset,
      top: handlerRect.bottom - contentRect.height,
    },
  };

  const position: any = positions[placement];

  // Adjust for viewport boundaries
  const adjustedPosition = { ...position };
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;

  if (position.left !== undefined) {
    if (position.left < 0) {
      adjustedPosition.left = offset;
    } else if (position.left + contentRect.width > viewportWidth) {
      adjustedPosition.left = viewportWidth - contentRect.width - offset;
    }
  }

  if (position.top !== undefined) {
    if (position.top < 0) {
      adjustedPosition.top = offset;
    } else if (position.top + contentRect.height > viewportHeight) {
      adjustedPosition.top = viewportHeight - contentRect.height - offset;
    }
  }

  return adjustedPosition;
};

// Main Popover component
export const Popover: React.FC<PopoverProps> = ({
  children,
  placement = 'bottom',
  offset = 8,
  dismiss = {
    enabled: true,
    escapeKey: true,
    outsidePress: true,
  },
}) => {
  const [open, setOpen] = useState(false);
  const handlerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dismiss.enabled) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (dismiss.escapeKey && e.key === 'Escape' && open) {
        setOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        dismiss.outsidePress &&
        open &&
        handlerRef.current &&
        contentRef.current &&
        !handlerRef.current.contains(e.target as Node) &&
        !contentRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener('keydown', handleEscape);
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open, dismiss]);

  return (
    <PopoverContext.Provider
      value={{
        open,
        setOpen,
        handlerRef,
        contentRef,
        placement,
      }}
    >
      <div className="relative inline-block">{children}</div>
    </PopoverContext.Provider>
  );
};

// PopoverHandler component
export const PopoverHandler: React.FC<PopoverHandlerProps> = ({ children }: any) => {
  const { setOpen, handlerRef, open } = usePopoverContext();

  const handleClick = () => {
    setOpen(!open);
  };

  return React.cloneElement(children, {
    ref: handlerRef ,
    onClick: (e: React.MouseEvent) => {
      handleClick();
      children.props.onClick?.(e);
    },
  });
};

// PopoverContent component
export const PopoverContent: React.FC<PopoverContentProps> = ({
  children,
  className = '',
  ...props
}) => {
  const { open, contentRef, handlerRef, placement } = usePopoverContext();
  const [position, setPosition] = useState<CSSProperties>({});
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (open && handlerRef.current && contentRef.current) {
      const handlerRect = handlerRef.current.getBoundingClientRect();
      const contentRect = contentRef.current.getBoundingClientRect();
      const newPosition = calculatePosition(handlerRect, contentRect, placement);
      setPosition(newPosition);
      
      // Delay visibility for smooth animation
      requestAnimationFrame(() => {
        setIsVisible(true);
      });
    } else {
      setIsVisible(false);
    }
  }, [open, placement, handlerRef, contentRef]);

  if (!open) return null;

  return (
    <>
      {/* Portal-like rendering */}
      {open &&
        createPortal(
          <div
            ref={contentRef}
            className={`
              fixed z-50 
              bg-white rounded-lg shadow-lg border border-gray-200
              transition-all duration-200 ease-in-out
              ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
              ${className}
            `}
            style={position}
            {...props}
          >
            {children}
          </div>,
          document.body
        )}
    </>
  );
};

// Export all components
export default Popover;