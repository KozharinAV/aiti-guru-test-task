import { useState, useCallback } from "react";

export const useColumnResize = (
  initialWidths: Record<string, number>,
  onWidthsChange?: (widths: Record<string, number>) => void,
) => {
  const [columnWidths, setColumnWidths] =
    useState<Record<string, number>>(initialWidths);

  const setColumnWidth = useCallback(
    (key: string, width: number) => {
      setColumnWidths((prev) => {
        const next = { ...prev, [key]: width };
        onWidthsChange?.(next);
        return next;
      });
    },
    [onWidthsChange],
  );

  return {
    columnWidths,
    setColumnWidths,
    setColumnWidth,
  };
};
