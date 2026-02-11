import { Image } from "antd";
import type { ColumnsType } from "antd/es/table";
import type { Product } from "@/store/api/productsApi";
import type { ProductColumnsParams } from "@/components/Products/types";
import { ProductsTexts } from "@/constants/texts";
import { UIButton, QuantityIndicator, UIContextMenu } from "@/ui";

const LOW_RATING_THRESHOLD = 3;

export function getProductColumns({
  columnWidths,
  sortColumn,
  sortDirection,
  handleEdit,
  handleAddFromTemplate,
}: ProductColumnsParams): ColumnsType<Product> {
  return [
    {
      title: ProductsTexts.NameColumn,
      align: "left",
      dataIndex: "title",
      key: "title",
      width: columnWidths.title,
      sorter: true,
      sortDirections: ["ascend", "descend", "ascend"],
      sortOrder:
        sortColumn === "title"
          ? sortDirection === "asc"
            ? "ascend"
            : "descend"
          : null,
      render: (title: string, record: Product) => (
        <div className="products-table-name">
          <div
            className="products-table-name__photo"
            onClick={(e) => e.stopPropagation()}
            role="presentation"
          >
            <Image
              src={record.thumbnail}
              alt={title}
              width={48}
              height={48}
              style={{ objectFit: "cover", borderRadius: 8 }}
              fallback="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Crect fill='%23C4C4C4' width='48' height='48' rx='8'/%3E%3C/svg%3E"
            />
          </div>
          <div className="products-table-name__text">
            <span className="products-table-name__title">{title}</span>
            <span className="products-table-name__category">
              {record.category || ""}
            </span>
          </div>
        </div>
      ),
    },
    {
      title: ProductsTexts.VendorColumn,
      align: "center",
      dataIndex: "brand",
      key: "vendor",
      width: columnWidths.vendor,
      sorter: true,
      sortDirections: ["ascend", "descend", "ascend"],
      sortOrder:
        sortColumn === "brand"
          ? sortDirection === "asc"
            ? "ascend"
            : "descend"
          : null,
      render: (text: string, record: Product) => text || record.vendor || "-",
    },
    {
      title: ProductsTexts.SkuColumn,
      align: "center",
      dataIndex: "sku",
      key: "sku",
      width: columnWidths.sku,
      render: (sku: string) => sku || "-",
    },
    {
      title: ProductsTexts.RatingColumn,
      align: "center",
      dataIndex: "rating",
      key: "rating",
      width: columnWidths.rating,
      sorter: true,
      sortDirections: ["ascend", "descend", "ascend"],
      sortOrder:
        sortColumn === "rating"
          ? sortDirection === "asc"
            ? "ascend"
            : "descend"
          : null,
      render: (rating: number) => (
        <span
          className={`products-table-rating ${rating < LOW_RATING_THRESHOLD ? "products-table-rating--low" : ""}`}
        >
          {rating.toFixed(1)}/5
        </span>
      ),
    },
    {
      title: ProductsTexts.PriceColumn,
      align: "center",
      dataIndex: "price",
      key: "price",
      width: columnWidths.price,
      sorter: true,
      sortDirections: ["ascend", "descend", "ascend"],
      sortOrder:
        sortColumn === "price"
          ? sortDirection === "asc"
            ? "ascend"
            : "descend"
          : null,
      render: (price: number) => {
        const num = Number(price);
        if (!Number.isFinite(num)) return "—";
        const [intPart, decPart] = num.toFixed(2).split(".");
        const intFormatted = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
        return (
          <span className="products-table-price">
            <span className="products-table-price__int">{intFormatted}</span>
            <span className="products-table-price__frac">,{decPart}</span>
          </span>
        );
      },
    },
    {
      title: ProductsTexts.MultiplicityColumn,
      align: "center",
      dataIndex: "stock",
      key: "multiplicity",
      width: columnWidths.multiplicity,
      render: (stock: number) => {
        const numeric = Number.isFinite(stock) ? stock : 0;
        const level = numeric <= 0 ? 0 : numeric < 3 ? 1 : numeric < 6 ? 2 : 3;

        return (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "nowrap",
            }}
          >
            <QuantityIndicator value={level} />
          </div>
        );
      },
    },
    {
      title: "",
      align: "center",
      key: "action",
      width: columnWidths.action,
      fixed: "right",
      render: (_: unknown, record: Product) => (
        <div
          className="products-table-actions"
          onClick={(e) => e.stopPropagation()}
          role="presentation"
        >
          <UIButton
            variant="primary"
            icon="plus"
            iconSize="24px"
            className="products-table-actions__add"
            aria-label="Добавить"
            onClick={() => handleAddFromTemplate(record)}
          />
          <UIContextMenu
            actions={[
              {
                key: "edit",
                label: ProductsTexts.ContextMenuEdit,
                onClick: () => handleEdit(record),
              },
            ]}
            triggerClassName="products-table-actions__menu"
          />
        </div>
      ),
    },
  ];
}
