import type { FC } from "react";
import { Modal, Image } from "antd";
import type { Product } from "@/store/api/productsApi";
import { UIButton } from "@/ui";
import { ProductsTexts } from "@/constants/texts";
import "./ProductDetailModal.scss";

type Props = {
  product: Product | null;
  open: boolean;
  onClose: () => void;
};

type DetailRowProps = {
  label: string;
  value?: string | number | null;
};

const DetailRow: FC<DetailRowProps> = ({ label, value }) => {
  if (value === undefined || value === null || value === "") return null;
  return (
    <div className="product-detail-modal__row">
      <span className="product-detail-modal__label">{label}</span>
      <span className="product-detail-modal__value">{String(value)}</span>
    </div>
  );
};

export const ProductDetailModal: FC<Props> = ({ product, open, onClose }) => {
  if (!product) return null;

  const mainImage = product.thumbnail || product.images?.[0];

  const footer = (
    <div className="product-detail-modal__footer">
      <UIButton variant="primary" onClick={onClose}>
        {ProductsTexts.DetailModalClose}
      </UIButton>
    </div>
  );

  return (
    <Modal
      title={product.title}
      open={open}
      onCancel={onClose}
      footer={footer}
      width={640}
      className="product-detail-modal"
    >
      <div className="product-detail-modal__body">
        {mainImage && (
          <div className="product-detail-modal__image">
            <Image
              src={mainImage}
              alt={product.title}
              style={{ maxWidth: "100%", borderRadius: 8 }}
            />
          </div>
        )}

        {product.description && (
          <p className="product-detail-modal__description">
            {product.description}
          </p>
        )}

        <div className="product-detail-modal__grid">
          <DetailRow label="Категория" value={product.category} />
          <DetailRow label="Бренд" value={product.brand} />
          <DetailRow
            label="Цена"
            value={
              product.price != null ? `$${product.price.toFixed(2)}` : undefined
            }
          />
          <DetailRow label="Скидка, %" value={product.discountPercentage} />
          <DetailRow
            label="Рейтинг"
            value={
              product.rating != null
                ? `${product.rating.toFixed(1)}/5`
                : undefined
            }
          />
          <DetailRow label="Остаток" value={product.stock} />
          <DetailRow label="Артикул" value={product.sku} />
          <DetailRow label="Вес" value={product.weight} />
          <DetailRow label="Статус" value={product.availabilityStatus} />
          <DetailRow label="Гарантия" value={product.warrantyInformation} />
          <DetailRow label="Доставка" value={product.shippingInformation} />
          <DetailRow label="Возврат" value={product.returnPolicy} />
          <DetailRow label="Мин. заказ" value={product.minimumOrderQuantity} />
        </div>

        {product.dimensions && (
          <div className="product-detail-modal__section">
            <div className="product-detail-modal__section-title">Габариты</div>
            <div className="product-detail-modal__row">
              <span className="product-detail-modal__value">
                {product.dimensions.width} × {product.dimensions.height} ×{" "}
                {product.dimensions.depth}
              </span>
            </div>
          </div>
        )}

        {product.tags && product.tags.length > 0 && (
          <div className="product-detail-modal__section">
            <div className="product-detail-modal__section-title">Теги</div>
            <div className="product-detail-modal__tags">
              {product.tags.map((tag) => (
                <span key={tag} className="product-detail-modal__tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {product.reviews && product.reviews.length > 0 && (
          <div className="product-detail-modal__section">
            <div className="product-detail-modal__section-title">Отзывы</div>
            <ul className="product-detail-modal__reviews">
              {product.reviews.map((review, index) => (
                <li key={index} className="product-detail-modal__review">
                  <span className="product-detail-modal__review-rating">
                    {review.rating}/5
                  </span>
                  <span className="product-detail-modal__review-author">
                    {review.reviewerName}
                  </span>
                  <p className="product-detail-modal__review-comment">
                    {review.comment}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Modal>
  );
};
