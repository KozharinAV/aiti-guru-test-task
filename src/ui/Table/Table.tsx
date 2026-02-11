import type { ReactNode, Key, HTMLAttributes, ReactElement } from "react";
import { useEffect, useRef, useMemo } from "react";
import { Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import type { TablePaginationConfig } from "antd/es/table/interface";
import { Colors } from "@/constants/colors";
import { useColumnResize } from "./useColumnResize";
import "./Table.scss";

const MIN_COLUMN_WIDTH = 50;

type SelectionChangeHandler<T> = (
  selectedRowKeys: Key[],
  selectedRows: T[],
) => void;

type UITablePagination = false | (TablePaginationConfig & { total?: number });

type Props<T> = {
  columns: ColumnsType<T>;
  data: T[];
  loading?: boolean;
  pagination?: UITablePagination;
  rowKey?: string | ((record: T) => Key);
  showSelectionColumn?: boolean;
  onSelectionChange?: SelectionChangeHandler<T>;
  onRow?: (record: T) => HTMLAttributes<HTMLTableRowElement>;
  emptyText?: ReactNode;
  onChange?: (pagination: any, filters: any, sorter: any, extra: any) => void;
  resizable?: boolean;
  initialColumnWidths?: Record<string, number>;
  onColumnWidthsChange?: (widths: Record<string, number>) => void;
};

export const UITable = <T extends object>({
  columns,
  data,
  loading,
  pagination,
  rowKey = "id",
  showSelectionColumn,
  onSelectionChange,
  onRow,
  emptyText,
  onChange,
  resizable = false,
  initialColumnWidths = {},
  onColumnWidthsChange,
}: Props<T>): ReactElement => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { columnWidths, setColumnWidth } = useColumnResize(
    initialColumnWidths,
    onColumnWidthsChange,
  );

  const mergedColumns = useMemo(() => {
    if (!resizable) return columns;
    return columns.map((col, i) => {
      const key = String(
        col.key ?? (col as { dataIndex?: string }).dataIndex ?? i,
      );
      const width = columnWidths[key] ?? (col as { width?: number }).width;
      return width != null ? { ...col, width } : col;
    }) as ColumnsType<T>;
  }, [columns, columnWidths, resizable]);

  const rowSelection = showSelectionColumn
    ? {
        onChange: onSelectionChange as SelectionChangeHandler<T> | undefined,
      }
    : undefined;
  const normalizedPagination = pagination === false ? false : pagination;

  useEffect(() => {
    if (!resizable || !containerRef.current) return;

    const table = containerRef.current;
    const thElements = table.querySelectorAll<HTMLTableCellElement>(
      ".ant-table-thead th",
    );
    const columnKeys: string[] = mergedColumns.map((col, i) =>
      String(col.key ?? (col as { dataIndex?: string }).dataIndex ?? i),
    );

    const cleanupFns: (() => void)[] = [];

    thElements.forEach((th, index) => {
      const dataColumnIndex = showSelectionColumn ? index - 1 : index;
      if (dataColumnIndex < 0 || dataColumnIndex >= columnKeys.length) return;

      const key = columnKeys[dataColumnIndex];
      let isResizing = false;

      let handle = th.querySelector<HTMLDivElement>(".resize-handle");
      if (!handle) {
        handle = document.createElement("div");
        handle.className = "resize-handle";
        handle.style.cssText = `
          position: absolute;
          top: 0;
          right: -4px;
          width: 8px;
          height: 100%;
          cursor: col-resize;
          user-select: none;
          z-index: 10;
          background-color: transparent;
          transition: background-color 0.2s;
        `;
        (th as HTMLElement).style.position = "relative";
        th.appendChild(handle);
      }

      const handleMouseEnter = () => {
        if (!isResizing && handle)
          handle.style.backgroundColor = Colors.PrimaryAccent;
      };
      const handleMouseLeave = () => {
        if (!isResizing && handle) handle.style.backgroundColor = "transparent";
      };

      handle.addEventListener("mouseenter", handleMouseEnter);
      handle.addEventListener("mouseleave", handleMouseLeave);

      const handleMouseDown = (e: MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        isResizing = true;
        const startX = e.clientX;
        const startWidth = th.offsetWidth;
        if (handle) handle.style.backgroundColor = Colors.PrimaryAccent;
        document.body.style.cursor = "col-resize";
        document.body.style.userSelect = "none";

        const handleMouseMove = (e: MouseEvent) => {
          const diff = e.clientX - startX;
          const newWidth = Math.max(MIN_COLUMN_WIDTH, startWidth + diff);
          th.style.width = `${newWidth}px`;
          setColumnWidth(key, newWidth);
        };

        const handleMouseUp = () => {
          isResizing = false;
          if (handle) handle.style.backgroundColor = "transparent";
          document.body.style.cursor = "";
          document.body.style.userSelect = "";
          document.removeEventListener("mousemove", handleMouseMove);
          document.removeEventListener("mouseup", handleMouseUp);
        };

        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseup", handleMouseUp);
      };

      handle.addEventListener("mousedown", handleMouseDown as EventListener);

      cleanupFns.push(() => {
        handle?.removeEventListener("mouseenter", handleMouseEnter);
        handle?.removeEventListener("mouseleave", handleMouseLeave);
        handle?.removeEventListener(
          "mousedown",
          handleMouseDown as EventListener,
        );
      });
    });

    return () => {
      cleanupFns.forEach((fn) => fn());
    };
  }, [
    resizable,
    setColumnWidth,
    mergedColumns,
    showSelectionColumn,
    data.length,
  ]);

  return (
    <div ref={containerRef} className="ui-table-wrapper">
      <Table<T>
        className="ui-table"
        columns={mergedColumns}
        dataSource={data}
        loading={loading}
        rowKey={rowKey as any}
        pagination={normalizedPagination as any}
        rowSelection={rowSelection}
        onRow={onRow as any}
        locale={emptyText ? { emptyText } : undefined}
        onChange={onChange as any}
      />
    </div>
  );
};
