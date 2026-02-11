import { useState } from "react";
import { storage } from "@/utils/localStorage";
import { StorageKeys } from "@/constants/texts";
import type { SortDirection } from "@/utils/sort";

export type TableSortOrder = "ascend" | "descend" | null | undefined;

export const useTableSort = <T extends Record<string, unknown>>(
  defaultColumn: keyof T | null = null,
) => {
  const [sortColumn, setSortColumn] = useState<keyof T | null>(() => {
    const saved = storage.getString(StorageKeys.SortColumn);
    return (saved as keyof T) || defaultColumn;
  });

  const [sortDirection, setSortDirection] = useState<SortDirection>(() => {
    const saved = storage.getString(StorageKeys.SortDirection);
    return (saved as SortDirection) || "asc";
  });

  const handleSort = (column: keyof T, order?: TableSortOrder) => {
    let nextColumn: keyof T | null = column;
    let nextDirection: SortDirection = "asc";

    if (order === undefined || order === null) {
      nextColumn = null;
      nextDirection = "asc";
    } else if (order === "ascend") {
      nextDirection = "asc";
    } else {
      nextDirection = "desc";
    }

    setSortColumn(nextColumn);
    setSortDirection(nextDirection);

    if (nextColumn) {
      storage.setString(StorageKeys.SortColumn, String(nextColumn));
      storage.setString(StorageKeys.SortDirection, nextDirection);
    } else {
      storage.setString(StorageKeys.SortColumn, "");
      storage.setString(StorageKeys.SortDirection, "asc");
    }
  };

  return {
    sortColumn,
    sortDirection,
    handleSort,
  };
};
