"use client";

import React, { useCallback, useMemo } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

export type PaginationVariant = "outlined" | "text" | "contained";
export type PaginationColor = "primary" | "secondary" | "standard";
export type PaginationSize = "sm" | "md" | "lg";
export type PaginationShape = "circular" | "rounded" | "square";

export interface PaginationProps {
  /** Total number of pages */
  count: number;
  /** Current page (1-indexed, controlled) */
  page?: number;
  /** Default page for uncontrolled usage */
  defaultPage?: number;
  /** Callback fired when page changes */
  onChange?: (event: React.MouseEvent | React.KeyboardEvent, page: number) => void;
  /** Visual style variant */
  variant?: PaginationVariant;
  /** Color scheme */
  color?: PaginationColor;
  /** Component size */
  size?: PaginationSize;
  /** Button shape */
  shape?: PaginationShape;
  /** Show first/last page buttons */
  showFirstButton?: boolean;
  showLastButton?: boolean;
  /** Hide prev/next buttons */
  hidePrevButton?: boolean;
  hideNextButton?: boolean;
  /** Number of always-visible pages at start/end */
  boundaryCount?: number;
  /** Number of pages around current page */
  siblingCount?: number;
  /** Disable all buttons */
  disabled?: boolean;
  /** Additional class names */
  className?: string;
  /** Aria label for nav element */
  "aria-label"?: string;
  /** Custom render for page items */
  renderItem?: (props: PaginationItemProps) => React.ReactNode;
}

export interface PaginationItemProps {
  type: "page" | "first" | "last" | "prev" | "next" | "start-ellipsis" | "end-ellipsis";
  page: number | null;
  selected: boolean;
  disabled: boolean;
  onClick: (e: React.MouseEvent | React.KeyboardEvent) => void;
  variant: PaginationVariant;
  color: PaginationColor;
  size: PaginationSize;
  shape: PaginationShape;
  "aria-label"?: string;
  "aria-current"?: "page" | undefined;
}

// ─── Utility: build page range ────────────────────────────────────────────────

type PageItem =
  | { type: "page"; page: number }
  | { type: "first" | "last" | "prev" | "next" | "start-ellipsis" | "end-ellipsis"; page: null };

function buildRange(
  count: number,
  page: number,
  siblingCount: number,
  boundaryCount: number,
  showFirstButton: boolean,
  showLastButton: boolean,
  hidePrevButton: boolean,
  hideNextButton: boolean
): PageItem[] {
  const range = (start: number, end: number): number[] =>
    Array.from({ length: end - start + 1 }, (_, i) => start + i);

  const startPages = range(1, Math.min(boundaryCount, count));
  const endPages = range(Math.max(count - boundaryCount + 1, boundaryCount + 1), count);

  const siblingsStart = Math.max(
    Math.min(page - siblingCount, count - boundaryCount - siblingCount * 2 - 1),
    boundaryCount + 2
  );
  const siblingsEnd = Math.min(
    Math.max(page + siblingCount, boundaryCount + siblingCount * 2 + 2),
    endPages.length > 0 ? endPages[0] - 2 : count - 1
  );

  const itemList: PageItem[] = [
    ...(showFirstButton ? [{ type: "first" as const, page: null }] : []),
    ...(!hidePrevButton ? [{ type: "prev" as const, page: null }] : []),
    ...startPages.map((p) => ({ type: "page" as const, page: p })),
    ...(siblingsStart > boundaryCount + 2
      ? [{ type: "start-ellipsis" as const, page: null }]
      : boundaryCount + 1 < count - boundaryCount
        ? [{ type: "page" as const, page: boundaryCount + 1 }]
        : []),
    ...range(siblingsStart, siblingsEnd).map((p) => ({ type: "page" as const, page: p })),
    ...(siblingsEnd < count - boundaryCount - 1
      ? [{ type: "end-ellipsis" as const, page: null }]
      : count - boundaryCount > boundaryCount
        ? [{ type: "page" as const, page: count - boundaryCount }]
        : []),
    ...endPages.map((p) => ({ type: "page" as const, page: p })),
    ...(!hideNextButton ? [{ type: "next" as const, page: null }] : []),
    ...(showLastButton ? [{ type: "last" as const, page: null }] : []),
  ];

  // deduplicate pages
  const seen = new Set<string>();
  return itemList.filter((item) => {
    const key = item.type === "page" ? `page-${item.page}` : item.type;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// ─── Style helpers ────────────────────────────────────────────────────────────

const sizeMap: Record<PaginationSize, string> = {
  sm: "min-w-[28px] h-[28px] text-[0.75rem]",
  md: "min-w-[36px] h-[36px] text-[0.875rem]",
  lg: "min-w-[44px] h-[44px] text-[1rem]",
};

const shapeMap: Record<PaginationShape, string> = {
  circular: "rounded-full",
  rounded: "rounded-md",
  square: "rounded-none",
};

function getVariantStyles(
  variant: PaginationVariant,
  color: PaginationColor,
  selected: boolean,
  disabled: boolean
): string {
  if (disabled) {
    return "text-gray-300 dark:text-gray-400 cursor-not-allowed pointer-events-none";
  }

  const colorMap: Record<PaginationColor, Record<string, string>> = {
    primary: {
      selectedContained: "bg-primary text-white hover:bg-primary hover:text-white border-primary",
      selectedOutlined: "border-primary text-primary bg-primary/10 ",
      selectedText: "text-blue-600 bg-blue-50 ",
      base: "text-gray-800 hover:text-white",
      hoverContained: "hover:bg-primary ",
      hoverOutlined: "hover:border-gray-400 dark:hover:border-gray-500 hover:bg-gray-50 ",
      hoverText: "hover:text-white",
    },
    secondary: {
      selectedContained: "bg-purple-600 text-white hover:bg-purple-700 border-purple-600",
      selectedOutlined: "border-purple-600 text-purple-600 bg-purple-50 dark:bg-purple-900/20",
      selectedText: "text-purple-600 bg-purple-50 dark:bg-purple-900/20",
      base: "text-gray-700 dark:text-gray-300",
      hoverContained: "hover:bg-gray-100 dark:hover:bg-gray-800",
      hoverOutlined: "hover:border-gray-400 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800",
      hoverText: "hover:bg-gray-100 dark:hover:bg-gray-800",
    },
    standard: {
      selectedContained: "bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-900 hover:bg-gray-900",
      selectedOutlined: "border-gray-800 dark:border-gray-200 text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-gray-800",
      selectedText: "text-gray-800 dark:text-gray-200 bg-gray-100 dark:bg-gray-800",
      base: "text-gray-700 dark:text-gray-300",
      hoverContained: "hover:bg-gray-100 dark:hover:bg-gray-800",
      hoverOutlined: "hover:border-gray-400 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800",
      hoverText: "hover:bg-gray-100 dark:hover:bg-gray-800",
    },
  };

  const c = colorMap[color];

  if (variant === "contained") {
    return selected
      ? `${c.selectedContained} font-medium`
      : `${c.base} ${c.hoverContained} border border-transparent`;
  }
  if (variant === "outlined") {
    return selected
      ? `${c.selectedOutlined} border font-medium`
      : `${c.base} border border-gray-300 dark:border-gray-600 ${c.hoverOutlined}`;
  }
  // text
  return selected
    ? `${c.selectedText} font-medium`
    : `${c.base} ${c.hoverText}`;
}

// ─── Icons ────────────────────────────────────────────────────────────────────

const ChevronLeft = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);
const ChevronRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);
const ChevronsLeft = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="11 17 6 12 11 7" />
    <polyline points="18 17 13 12 18 7" />
  </svg>
);
const ChevronsRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="13 17 18 12 13 7" />
    <polyline points="6 17 11 12 6 7" />
  </svg>
);
const Ellipsis = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="5" cy="12" r="1.5" />
    <circle cx="12" cy="12" r="1.5" />
    <circle cx="19" cy="12" r="1.5" />
  </svg>
);

// ─── PaginationItem ───────────────────────────────────────────────────────────

export function PaginationItem({
  type,
  page,
  selected,
  disabled,
  onClick,
  variant,
  color,
  size,
  shape,
  "aria-label": ariaLabel,
  "aria-current": ariaCurrent,
}: PaginationItemProps) {
  const isEllipsis = type === "start-ellipsis" || type === "end-ellipsis";

  const baseClasses = [
    "inline-flex items-center justify-center select-none transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1 px-1",
    sizeMap[size],
    shapeMap[shape],
    isEllipsis
      ? "text-gray-400 dark:text-gray-500 cursor-default pointer-events-none"
      : getVariantStyles(variant, color, selected, disabled),
  ]
    .filter(Boolean)
    .join(" ");

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick(e);
    }
  };

  const content = (() => {
    switch (type) {
      case "first":    return <ChevronsLeft />;
      case "last":     return <ChevronsRight />;
      case "prev":     return <ChevronLeft />;
      case "next":     return <ChevronRight />;
      case "start-ellipsis":
      case "end-ellipsis": return <Ellipsis />;
      default:         return page;
    }
  })();

  if (isEllipsis) {
    return (
      <li>
        <span className={baseClasses} aria-hidden="true">{content}</span>
      </li>
    );
  }

  return (
    <li>
      <button
        type="button"
        className={baseClasses}
        onClick={onClick}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-current={ariaCurrent}
        tabIndex={disabled ? -1 : 0}
      >
        {content}
      </button>
    </li>
  );
}

// ─── Pagination ───────────────────────────────────────────────────────────────

export function Pagination({
  count,
  page: controlledPage,
  defaultPage = 1,
  onChange,
  variant = "outlined",
  color = "primary",
  size = "md",
  shape = "circular",
  showFirstButton = false,
  showLastButton = false,
  hidePrevButton = false,
  hideNextButton = false,
  boundaryCount = 1,
  siblingCount = 1,
  disabled = false,
  className = "",
  "aria-label": ariaLabel = "pagination navigation",
  renderItem,
}: PaginationProps) {
  const [internalPage, setInternalPage] = React.useState(defaultPage);
  const isControlled = controlledPage !== undefined;
  const currentPage = isControlled ? controlledPage : internalPage;

  const handleChange = useCallback(
    (e: React.MouseEvent | React.KeyboardEvent, newPage: number) => {
      if (!isControlled) setInternalPage(newPage);
      onChange?.(e, newPage);
    },
    [isControlled, onChange]
  );

  const items = useMemo(
    () =>
      buildRange(
        count,
        currentPage,
        siblingCount,
        boundaryCount,
        showFirstButton,
        showLastButton,
        hidePrevButton,
        hideNextButton
      ),
    [count, currentPage, siblingCount, boundaryCount, showFirstButton, showLastButton, hidePrevButton, hideNextButton]
  );

  const resolvePageForType = (item: PageItem): number | null => {
    if (item.type === "page") return item.page;
    if (item.type === "prev") return currentPage - 1;
    if (item.type === "next") return currentPage + 1;
    if (item.type === "first") return 1;
    if (item.type === "last") return count;
    return null;
  };

  const gapClass = size === "sm" ? "gap-0.5" : size === "lg" ? "gap-1.5" : "gap-1";

  return (
    <nav aria-label={ariaLabel} className={className}>
      <ul className={`flex flex-wrap items-center ${gapClass} list-none m-0 p-0`}>
        {items.map((item, idx) => {
          const targetPage = resolvePageForType(item);
          const isSelected = item.type === "page" && item.page === currentPage;
          const isDisabled =
            disabled ||
            (item.type === "prev" || item.type === "first" ? currentPage <= 1 : false) ||
            (item.type === "next" || item.type === "last" ? currentPage >= count : false);

          const labelMap: Record<string, string> = {
            first: "Go to first page",
            last: "Go to last page",
            prev: `Go to page ${currentPage - 1}`,
            next: `Go to page ${currentPage + 1}`,
            page: `${isSelected ? "Page" : "Go to page"} ${item.page}`,
          };

          const itemProps: PaginationItemProps = {
            type: item.type,
            page: item.page,
            selected: isSelected,
            disabled: isDisabled,
            onClick: (e) => {
              if (targetPage && targetPage >= 1 && targetPage <= count) {
                handleChange(e, targetPage);
              }
            },
            variant,
            color,
            size,
            shape,
            "aria-label": item.type !== "start-ellipsis" && item.type !== "end-ellipsis"
              ? labelMap[item.type] ?? undefined
              : undefined,
            "aria-current": isSelected ? "page" : undefined,
          };

          return renderItem ? (
            <React.Fragment key={`${item.type}-${item.page ?? idx}`}>
              {renderItem(itemProps)}
            </React.Fragment>
          ) : (
            <PaginationItem key={`${item.type}-${item.page ?? idx}`} {...itemProps} />
          );
        })}
      </ul>
    </nav>
  );
}

export default Pagination;
