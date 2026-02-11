import type { FC } from "react";
import { LogoutOutlined } from "@ant-design/icons";
import { ProductsTexts } from "@/constants/texts";
import { SvgHelper, UIButton, UISearchField } from "@/ui";
import "./ProductsHeader.scss";

type Props = {
  searchValue: string;
  onSearchChange: (value: string) => void;
  onLogout: () => void;
  notificationCount?: number;
};

export const ProductsHeader: FC<Props> = ({
  searchValue,
  onSearchChange,
  onLogout,
  notificationCount,
}) => {
  return (
    <header className="products-header">
      <span className="products-header__title">{ProductsTexts.Title}</span>
      <div className="products-header__search-wrap">
        <UISearchField
          name="search"
          className="products-header__search"
          placeholder={ProductsTexts.SearchPlaceholder}
          value={searchValue}
          onChange={onSearchChange}
        />
      </div>
      <div className="products-header__divider" />
      <div className="products-header__icons">
        <UIButton
          variant="ghost"
          icon="language"
          iconSize="20px"
          className="products-header__icon-btn"
          aria-label="Язык"
        />
        <UIButton
          variant="ghost"
          leftIcon={
            <>
              <SvgHelper
                iconName="bell"
                width="20px"
                height="20px"
                className="products-header__icon-svg"
              />
              {notificationCount != null && notificationCount > 0 && (
                <span className="products-header__badge">
                  {notificationCount > 99 ? "99+" : notificationCount}
                </span>
              )}
            </>
          }
          className="products-header__icon-btn products-header__icon-btn--bell"
          aria-label="Уведомления"
        />
        <UIButton
          variant="ghost"
          icon="envelope"
          iconSize="20px"
          className="products-header__icon-btn"
          aria-label="Сообщения"
        />
        <UIButton
          variant="ghost"
          icon="filters"
          iconSize="20px"
          className="products-header__icon-btn"
          aria-label="Фильтры"
        />
        <UIButton
          variant="danger"
          leftIcon={<LogoutOutlined />}
          onClick={onLogout}
          className="products-header__logout"
        >
          {ProductsTexts.Logout}
        </UIButton>
      </div>
    </header>
  );
};
