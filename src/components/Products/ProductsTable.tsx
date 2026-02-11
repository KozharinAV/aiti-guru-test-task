import type { FC } from "react";
import { useState, useMemo } from "react";
import { Layout, Form } from "antd";
import { useProductsTable } from "@/components/Products/useProductsTable";
import type { Product } from "@/store/api/productsApi";
import { ProductsTexts } from "@/constants/texts";
import { storage } from "@/utils/localStorage";
import { StorageKeys } from "@/constants/texts";
import { ProductsHeader } from "@/components/Products/ProductsHeader";
import { ProductsToolbar } from "@/components/Products/ProductsToolbar";
import { ProductModal } from "@/components/Products/ProductModal";
import { ProductDetailModal } from "@/components/Products/ProductDetailModal";
import type { ProductFormValues } from "@/components/Products/types";
import { getProductColumns } from "@/components/Products/productTableColumns";
import "@/components/Products/ProductsTable.scss";
import { UITable } from "@/ui";

const { Content } = Layout;

const DEFAULT_COLUMN_WIDTHS: Record<string, number> = {
  title: 280,
  vendor: 150,
  price: 120,
  sku: 150,
  rating: 100,
  multiplicity: 120,
  action: 150,
};

const loadColumnWidths = (): Record<string, number> => {
  return storage.get(StorageKeys.ColumnWidths, DEFAULT_COLUMN_WIDTHS);
};

const ProductsTable: FC = () => {
  const {
    searchQuery,
    setSearchQuery,
    products,
    total,
    currentPage,
    pageSize,
    handlePaginationChange,
    sortColumn,
    sortDirection,
    isLoadingData,
    handleSort,
    handleAddProduct,
    handleSaveProduct,
    handleLogout,
  } = useProductsTable();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [form] = Form.useForm();

  const initialColumnWidths = useMemo(() => loadColumnWidths(), []);

  const handleAdd = () => {
    setEditingProduct(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleAddFromTemplate = (record: Product) => {
    setEditingProduct(null);
    form.setFieldsValue({
      title: record.title,
      brand: record.brand || record.vendor || "",
      price: record.price,
      sku: record.sku || "",
    });
    setIsModalOpen(true);
  };

  const handleEdit = (record: Product) => {
    setEditingProduct(record);
    form.setFieldsValue({
      title: record.title,
      brand: record.brand || record.vendor || "",
      price: record.price,
      sku: record.sku || "",
    });
    setIsModalOpen(true);
  };

  const handleModalOk = async (values: ProductFormValues) => {
    try {
      if (editingProduct) {
        await handleSaveProduct(editingProduct.id, values);
      } else {
        await handleAddProduct(values);
      }
      setIsModalOpen(false);
      form.resetFields();
      setEditingProduct(null);
    } catch (error) {
      console.error("Ошибка сохранения:", error);
    }
  };

  const handleModalCancel = () => {
    setIsModalOpen(false);
    form.resetFields();
    setEditingProduct(null);
  };

  const columns = useMemo(
    () =>
      getProductColumns({
        columnWidths: initialColumnWidths,
        sortColumn,
        sortDirection,
        handleEdit,
        handleAddFromTemplate,
      }),
    [
      initialColumnWidths,
      sortColumn,
      sortDirection,
      handleEdit,
      handleAddFromTemplate,
    ],
  );

  const handleTableChange = (pag: any, _filters: any, sorter: any) => {
    if (pag?.current != null) {
      handlePaginationChange(pag.current, pag.pageSize ?? pageSize);
    }
    if (sorter?.field != null) {
      handleSort(sorter.field as keyof Product, sorter.order);
    }
  };

  return (
    <Layout>
      <ProductsHeader
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        onLogout={handleLogout}
        // Для теста количества уведомлений
        notificationCount={12}
      />
      <Content>
        <div className="products-content">
          <ProductsToolbar onAddClick={handleAdd} />

          <div>
            <UITable
              columns={columns}
              data={products.map((p) => ({ ...p, key: p.id }))}
              showSelectionColumn
              resizable
              initialColumnWidths={initialColumnWidths}
              onColumnWidthsChange={(widths) =>
                storage.set(StorageKeys.ColumnWidths, widths)
              }
              onRow={(record) => ({
                onClick: (event) => {
                  const target = event.target as HTMLElement;
                  if (
                    target.closest(".ant-table-selection-column") ||
                    target.closest(".products-table-actions")
                  ) {
                    return;
                  }
                  setDetailProduct(record);
                },
                style: { cursor: "pointer" },
              })}
              onChange={handleTableChange}
              pagination={{
                current: currentPage,
                pageSize,
                showSizeChanger: true,
                total,
                onChange: (page, size) =>
                  handlePaginationChange(page, size ?? pageSize),
                showTotal: (totalCount, [from, to]) => (
                  <span className="products-pagination-summary">
                    <span className="products-pagination-summary__muted">
                      {ProductsTexts.PaginationShowing}{" "}
                    </span>
                    <span className="products-pagination-summary__num">
                      {from}-{to}
                    </span>
                    <span className="products-pagination-summary__muted">
                      {" "}
                      {ProductsTexts.PaginationOf}{" "}
                    </span>
                    <span className="products-pagination-summary__num">
                      {totalCount}
                    </span>
                  </span>
                ),
              }}
              loading={isLoadingData}
            />
          </div>
        </div>

        <ProductModal
          open={isModalOpen}
          form={form}
          editingProduct={editingProduct}
          onOk={handleModalOk}
          onCancel={handleModalCancel}
        />
        <ProductDetailModal
          product={detailProduct}
          open={!!detailProduct}
          onClose={() => setDetailProduct(null)}
        />
      </Content>
    </Layout>
  );
};

export default ProductsTable;
