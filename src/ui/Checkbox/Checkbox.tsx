import type { FC, InputHTMLAttributes, ReactNode } from "react";
import "./Checkbox.scss";

type Props = {
  label: ReactNode;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

export const UICheckbox: FC<Props> = ({ label, className, ...rest }) => {
  return (
    <label
      className={["ui-checkbox-row", className || ""].filter(Boolean).join(" ")}
    >
      <input type="checkbox" className="ui-checkbox-input" {...rest} />
      <span className="ui-checkbox-label">{label}</span>
    </label>
  );
};
