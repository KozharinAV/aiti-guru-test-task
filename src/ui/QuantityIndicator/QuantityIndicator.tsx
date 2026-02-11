import type { FC, HTMLAttributes } from "react";
import { SvgHelper } from "@/ui/svg-helper/SvgHelper";
import "./QuantityIndicator.scss";

type Props = {
  value: number;
  max?: number;
} & HTMLAttributes<HTMLDivElement>;

export const QuantityIndicator: FC<Props> = ({
  value,
  max = 3,
  className,
  ...rest
}) => {
  const level = Math.max(0, Math.min(max, Math.round(value)));

  return (
    <div
      className={["ui-qty", className || ""].filter(Boolean).join(" ")}
      {...rest}
    >
      {Array.from({ length: max }).map((_, index) => {
        const filled = index < level;

        return (
          <div key={index} className="ui-qty-bar">
            <SvgHelper
              iconName={filled ? "amountFull" : "amountEmpty"}
              width="6px"
              height="18px"
            />
          </div>
        );
      })}
    </div>
  );
};
