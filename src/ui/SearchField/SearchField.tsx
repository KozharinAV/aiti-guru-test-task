import type { FC, InputHTMLAttributes, ChangeEvent } from "react";
import { useState } from "react";
import { SvgHelper } from "@/ui/svg-helper/SvgHelper";
import { UIButton } from "@/ui/Button";
import "./SearchField.scss";

type Props = {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
} & Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "onChange" | "placeholder"
>;

export const UISearchField: FC<Props> = ({
  value: valueProp,
  onChange,
  placeholder,
  className,
  name,
  ...rest
}) => {
  const isControlled = valueProp !== undefined;
  const [innerValue, setInnerValue] = useState("");

  const value = isControlled ? valueProp : innerValue;
  const canClear = value != null && String(value).length > 0;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) setInnerValue(e.target.value);
    onChange?.(e.target.value);
  };

  const handleClear = () => {
    if (!isControlled) setInnerValue("");
    onChange?.("");
  };

  return (
    <div className={`ui-search-field ${className ?? ""}`.trim()}>
      <span className="ui-search-field__prefix" aria-hidden>
        <SvgHelper
          iconName="search"
          width="20px"
          height="20px"
          style={{ color: "var(--color-text-muted)" }}
        />
      </span>
      <input
        type="search"
        name={name}
        className="ui-search-field__input"
        placeholder={placeholder}
        value={value ?? ""}
        onChange={handleChange}
        autoComplete="off"
        {...rest}
      />
      {canClear && (
        <UIButton
          variant="ghost"
          icon="cross"
          iconSize="16px"
          className="ui-search-field__clear"
          onClick={handleClear}
          aria-label="Очистить"
        />
      )}
    </div>
  );
};
