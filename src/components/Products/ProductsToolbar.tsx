import type { FC } from "react";
import { ProductsTexts } from "@/constants/texts";
import { UIButton } from "@/ui";
import "./ProductsToolbar.scss";

type Props = {
  onAddClick: () => void;
  onRefresh?: () => void;
  onFilters?: () => void;
};

export const ProductsToolbar: FC<Props> = ({
  onAddClick,
  onRefresh,
  onFilters,
}) => {
  return (
    <div className="products-toolbar">
      <h2 className="products-toolbar__title">{ProductsTexts.AllPositions}</h2>
      <div className="products-toolbar__actions">
        <UIButton
          variant="secondary"
          icon="arrowClockwise"
          aria-label="Обновить"
          onClick={onRefresh}
        />
        <UIButton
          variant="secondary"
          icon="funnel"
          aria-label="Фильтры"
          onClick={onFilters}
        />
        <UIButton icon="plusCircle" onClick={onAddClick}>
          {ProductsTexts.AddButton}
        </UIButton>
      </div>
    </div>
  );
};
