import type { Product } from "@/store/api/productsApi";

export type ProductFormValues = {
  title: string;
  brand: string;
  price: number;
  sku: string;
};

export type ProductColumnsParams = {
  columnWidths: Record<string, number>;
  sortColumn: keyof Product | null;
  sortDirection: "asc" | "desc";
  handleEdit: (record: Product) => void;
  handleAddFromTemplate: (record: Product) => void;
};
