import type { FC, ReactNode } from "react";
import { useState } from "react";
import { Dropdown } from "antd";
import type { MenuProps } from "antd";
import { UIButton } from "@/ui/Button";
import type { ImageComponentsTypes } from "@/ui/svg-helper";
import type { ContextMenuAction } from "./types";
import "./ContextMenu.scss";

type Props = {
  actions: ContextMenuAction[];
  triggerIcon?: ImageComponentsTypes;
  triggerIconSize?: string;
  triggerClassName?: string;
  triggerAriaLabel?: string;
  children?: ReactNode;
};

export const UIContextMenu: FC<Props> = ({
  actions,
  triggerIcon = "contextMenu",
  triggerIconSize = "26px",
  triggerClassName,
  triggerAriaLabel = "Меню",
  children,
}) => {
  const [open, setOpen] = useState(false);

  const menuItems: MenuProps["items"] = actions.map(
    ({ key, label, onClick }) => ({
      key,
      label,
      onClick: () => onClick(),
    }),
  );

  const trigger = children ?? (
    <UIButton
      variant="ghost"
      icon={triggerIcon}
      iconSize={triggerIconSize}
      className={triggerClassName}
      aria-label={triggerAriaLabel}
      type="button"
    />
  );

  return (
    <Dropdown
      menu={{ items: menuItems, className: "ui-context-menu__dropdown" }}
      trigger={["click"]}
      placement="bottomRight"
      open={open}
      onOpenChange={setOpen}
    >
      <span
        className={`ui-context-menu__trigger${open ? " ui-context-menu__trigger--open" : ""}`}
      >
        {trigger}
      </span>
    </Dropdown>
  );
};
