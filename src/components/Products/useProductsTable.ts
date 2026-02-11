import { useState, useCallback, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  useGetProductsQuery,
  useSearchProductsQuery,
  useAddProductMutation,
  useUpdateProductMutation,
} from "@/store/api/productsApi";
import type { Product } from "@/store/api/productsApi";
import { useActions } from "@/store";
import { useDebounce } from "@/utils/debounce";
import { useTableSort } from "@/hooks/useTableSort";
import { showToast } from "@/utils/toast";
import { ProductsTexts, StorageKeys } from "@/constants/texts";
import { storage } from "@/utils/localStorage";
import { message } from "antd";

const DEFAULT_PAGE_SIZE = 20;
const DEFAULT_CURRENT_PAGE = 1;

export const useProductsTable = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const [currentPage, setCurrentPage] = useState(() =>
    storage.get(StorageKeys.PaginationCurrentPage, DEFAULT_CURRENT_PAGE),
  );
  const [pageSize, setPageSize] = useState(() =>
    storage.get(StorageKeys.PaginationPageSize, DEFAULT_PAGE_SIZE),
  );

  const debouncedSearch = useDebounce(searchQuery, 500);
  const prevSearchRef = useRef(debouncedSearch);
  const { logout } = useActions();
  const navigate = useNavigate();

  const { sortColumn, sortDirection, handleSort } = useTableSort<Product>();

  const skip = (currentPage - 1) * pageSize;

  const { data: productsData, isLoading } = useGetProductsQuery(
    {
      limit: pageSize,
      skip,
      sortBy: sortColumn ? String(sortColumn) : undefined,
      order: sortColumn ? sortDirection : undefined,
    },
    { skip: !!debouncedSearch },
  );

  const { data: searchData, isLoading: isSearching } = useSearchProductsQuery(
    {
      q: debouncedSearch,
      limit: pageSize,
      skip,
      sortBy: sortColumn ? String(sortColumn) : undefined,
      order: sortColumn ? sortDirection : undefined,
    },
    { skip: !debouncedSearch },
  );

  useEffect(() => {
    if (prevSearchRef.current !== debouncedSearch) {
      prevSearchRef.current = debouncedSearch;
      setCurrentPage(1);
      storage.set(StorageKeys.PaginationCurrentPage, 1);
    }
  }, [debouncedSearch]);

  const handlePaginationChange = useCallback((page: number, size: number) => {
    setCurrentPage(page);
    setPageSize(size);
    storage.set(StorageKeys.PaginationCurrentPage, page);
    storage.set(StorageKeys.PaginationPageSize, size);
  }, []);

  const [addProduct, { isLoading: isAdding }] = useAddProductMutation();
  const [updateProduct] = useUpdateProductMutation();

  const products = debouncedSearch
    ? (searchData?.products ?? [])
    : (productsData?.products ?? []);

  const total = debouncedSearch
    ? (searchData?.total ?? 0)
    : (productsData?.total ?? 0);

  const handleAddProduct = async (values: Partial<Product>) => {
    try {
      await addProduct(values).unwrap();
      showToast(ProductsTexts.ProductAddedSuccess);
    } catch (error) {
      message.error(ProductsTexts.ProductAddError);
      throw error;
    }
  };

  const handleSaveProduct = async (
    productId: number,
    values: Partial<Product>,
  ) => {
    try {
      await updateProduct({ id: productId, data: values }).unwrap();
      showToast("Товар успешно обновлен");
    } catch (error) {
      console.error(ProductsTexts.SaveError, error);
      message.error("Ошибка при сохранении товара");
      throw error;
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isLoadingData = isLoading || isSearching;

  return {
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
    isAdding,
    handleSort,
    handleAddProduct,
    handleSaveProduct,
    handleLogout,
  };
};
