import type { FC, ButtonHTMLAttributes, ReactNode } from "react";
import { SvgHelper } from "@/ui/svg-helper/SvgHelper";
import type { ImageComponentsTypes } from "@/ui/svg-helper";
import type { ButtonVariant } from "./types";
import "./Button.scss";

export type { ButtonVariant } from "./types";

type Props = {
  variant?: ButtonVariant;
  block?: boolean;
  icon?: ImageComponentsTypes;
  iconPosition?: "left" | "right";
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  iconSize?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const DEFAULT_ICON_SIZE = "20px";

export const UIButton: FC<Props> = ({
  variant = "primary",
  block,
  icon,
  iconPosition = "left",
  leftIcon,
  rightIcon,
  iconSize = DEFAULT_ICON_SIZE,
  className,
  children,
  ...rest
}) => {
  const hasLabel = children != null && String(children).trim() !== "";
  const iconOnly =
    !hasLabel && (icon != null || leftIcon != null || rightIcon != null);

  const iconNode =
    icon != null ? (
      <SvgHelper
        iconName={icon}
        width={iconSize}
        height={iconSize}
        aria-hidden
      />
    ) : null;

  const left = icon && iconPosition === "left" ? iconNode : leftIcon;
  const right = icon && iconPosition === "right" ? iconNode : rightIcon;

  const classes = [
    "ui-button",
    `ui-button--${variant}`,
    block ? "ui-button--block" : "",
    iconOnly ? "ui-button--icon-only" : "",
    className || "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={classes} type="button" {...rest}>
      {left}
      {hasLabel ? children : null}
      {right}
    </button>
  );
};
