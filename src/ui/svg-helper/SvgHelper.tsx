import { useMemo, memo } from "react";
import type { FC, CSSProperties } from "react";
import { ImageComponents } from "./index";
import type { ImageComponentsTypes } from "./index";

interface SvgHelperProps extends React.HTMLAttributes<HTMLOrSVGElement> {
  iconName: ImageComponentsTypes;
  fill?: string;
  color?: string;
  width?: string;
  height?: string;
  fillOpacity?: number;
  style?: CSSProperties;
}

export const SvgHelper: FC<SvgHelperProps> = memo(
  ({ iconName, color, width, height, style, fill, fillOpacity, ...props }) => {
    const CurrentIcon = useMemo(() => ImageComponents[iconName], [iconName]);

    return CurrentIcon ? (
      <CurrentIcon
        {...props}
        color={color}
        fill={fill}
        width={width ?? "24px"}
        height={height ?? "24px"}
        style={style}
        fillOpacity={fillOpacity}
      />
    ) : null;
  },
);
