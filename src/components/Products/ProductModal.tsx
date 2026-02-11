import type { FC } from "react";
import { useState } from "react";
import { Modal, Form } from "antd";
import type { FormInstance } from "antd";
import { ProductsTexts } from "@/constants/texts";
import type { Product } from "@/store/api/productsApi";
import type { ProductFormValues } from "@/components/Products/types";
import { UITextField, UIButton } from "@/ui";
import "./ProductModal.scss";

type Props = {
  open: boolean;
  form: FormInstance;
  editingProduct: Product | null;
  onOk: (values: ProductFormValues) => void | Promise<void>;
  onCancel: () => void;
};

export const ProductModal: FC<Props> = ({
  open,
  form,
  editingProduct,
  onOk,
  onCancel,
}) => {
  const [loading, setLoading] = useState(false);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      await onOk(values as ProductFormValues);
    } finally {
      setLoading(false);
    }
  };

  const title = editingProduct
    ? ProductsTexts.ProductModalTitleEdit
    : ProductsTexts.ProductModalTitleAdd;

  const footer = (
    <div className="product-modal__footer">
      <UIButton variant="secondary" onClick={onCancel} disabled={loading}>
        {ProductsTexts.ProductModalCancel}
      </UIButton>
      <UIButton variant="primary" onClick={handleOk} disabled={loading}>
        {loading
          ? ProductsTexts.ProductModalOkLoading
          : ProductsTexts.ProductModalOk}
      </UIButton>
    </div>
  );

  return (
    <Modal
      title={title}
      className="product-modal"
      open={open}
      onCancel={onCancel}
      footer={footer}
      width={600}
    >
      <Form form={form} layout="vertical" autoComplete="off">
        <Form.Item
          name="title"
          label={null}
          rules={[{ required: true, message: ProductsTexts.NameRequired }]}
        >
          <UITextField
            label={ProductsTexts.NamePlaceholder}
            placeholder={ProductsTexts.NamePlaceholder}
            required
          />
        </Form.Item>

        <Form.Item name="brand" label={null}>
          <UITextField
            label={ProductsTexts.VendorPlaceholder}
            placeholder={ProductsTexts.VendorPlaceholder}
          />
        </Form.Item>

        <Form.Item
          name="price"
          label={null}
          rules={[
            { required: true, message: ProductsTexts.PriceRequired },
            {
              type: "number",
              min: 0,
              message: ProductsTexts.PriceMin,
            },
          ]}
          getValueFromEvent={(e: React.ChangeEvent<HTMLInputElement>) => {
            const v = e.target.value;
            return v === "" ? undefined : Number(v);
          }}
          getValueProps={(v: number | undefined) => ({
            value: v != null ? String(v) : "",
          })}
        >
          <UITextField
            type="number"
            label={ProductsTexts.PricePlaceholder}
            placeholder={ProductsTexts.PricePlaceholder}
            min={0}
            step={0.01}
            required
          />
        </Form.Item>

        <Form.Item name="sku" label={null}>
          <UITextField
            label={ProductsTexts.SkuPlaceholder}
            placeholder={ProductsTexts.SkuPlaceholder}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};
