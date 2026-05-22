"use client";

import { useCallback, useState } from "react";

export interface UsePaginationOptions {
  count: number;
  page?: number;
  defaultPage?: number;
  onChange?: (event: React.MouseEvent | React.KeyboardEvent, page: number) => void;
  siblingCount?: number;
  boundaryCount?: number;
  showFirstButton?: boolean;
  showLastButton?: boolean;
  hidePrevButton?: boolean;
  hideNextButton?: boolean;
  disabled?: boolean;
}

export interface UsePaginationItem {
  type: "page" | "first" | "last" | "prev" | "next" | "start-ellipsis" | "end-ellipsis";
  page: number | null;
  selected: boolean;
  disabled: boolean;
  onClick: (e: React.MouseEvent | React.KeyboardEvent) => void;
}

export interface UsePaginationReturn {
  items: UsePaginationItem[];
  currentPage: number;
  setPage: (page: number) => void;
}

function buildRange(
  count: number,
  page: number,
  siblingCount: number,
  boundaryCount: number
): Array<{ type: UsePaginationItem["type"]; page: number | null }> {
  const range = (start: number, end: number) =>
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

  return [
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
  ];
}

export function usePagination({
  count,
  page: controlledPage,
  defaultPage = 1,
  onChange,
  siblingCount = 1,
  boundaryCount = 1,
  showFirstButton = false,
  showLastButton = false,
  hidePrevButton = false,
  hideNextButton = false,
  disabled = false,
}: UsePaginationOptions): UsePaginationReturn {
  const [internalPage, setInternalPage] = useState(defaultPage);
  const isControlled = controlledPage !== undefined;
  const currentPage = isControlled ? controlledPage : internalPage;

  const setPage = useCallback(
    (page: number) => {
      if (!isControlled) setInternalPage(page);
    },
    [isControlled]
  );

  const handleClick = useCallback(
    (e: React.MouseEvent | React.KeyboardEvent, page: number) => {
      if (!isControlled) setInternalPage(page);
      onChange?.(e, page);
    },
    [isControlled, onChange]
  );

  const pageItems = buildRange(count, currentPage, siblingCount, boundaryCount);

  const items: UsePaginationItem[] = [
    ...(showFirstButton
      ? [
          {
            type: "first" as const,
            page: null,
            selected: false,
            disabled: disabled || currentPage <= 1,
            onClick: (e: React.MouseEvent | React.KeyboardEvent) => handleClick(e, 1),
          },
        ]
      : []),
    ...(!hidePrevButton
      ? [
          {
            type: "prev" as const,
            page: null,
            selected: false,
            disabled: disabled || currentPage <= 1,
            onClick: (e: React.MouseEvent | React.KeyboardEvent) =>
              handleClick(e, Math.max(1, currentPage - 1)),
          },
        ]
      : []),
    ...pageItems.map((item) => ({
      ...item,
      selected: item.type === "page" && item.page === currentPage,
      disabled:
        disabled ||
        item.type === "start-ellipsis" ||
        item.type === "end-ellipsis",
      onClick: (e: React.MouseEvent | React.KeyboardEvent) => {
        if (item.page) handleClick(e, item.page);
      },
    })),
    ...(!hideNextButton
      ? [
          {
            type: "next" as const,
            page: null,
            selected: false,
            disabled: disabled || currentPage >= count,
            onClick: (e: React.MouseEvent | React.KeyboardEvent) =>
              handleClick(e, Math.min(count, currentPage + 1)),
          },
        ]
      : []),
    ...(showLastButton
      ? [
          {
            type: "last" as const,
            page: null,
            selected: false,
            disabled: disabled || currentPage >= count,
            onClick: (e: React.MouseEvent | React.KeyboardEvent) => handleClick(e, count),
          },
        ]
      : []),
  ];

  return { items, currentPage, setPage };
}
