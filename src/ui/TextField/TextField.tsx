import type { FC, InputHTMLAttributes, ReactNode, ChangeEvent } from "react";
import { useState, useId } from "react";
import { UIButton } from "@/ui/Button";
import "./TextField.scss";

type Props = {
  label: string;
  error?: string;
  prefixIcon?: ReactNode;
  suffixIcon?: ReactNode;
  showClearButton?: boolean;
  onClear?: () => void;
  showRequiredIndicator?: boolean;
  paddingForError?: boolean;
} & InputHTMLAttributes<HTMLInputElement>;

export const UITextField: FC<Props> = ({
  label,
  error,
  prefixIcon,
  suffixIcon,
  showClearButton,
  onClear,
  showRequiredIndicator = true,
  paddingForError = false,
  value,
  onChange,
  className,
  required,
  id: propsId,
  ...rest
}) => {
  const isControlled = value !== undefined;
  const [innerValue, setInnerValue] = useState(rest.defaultValue ?? "");
  const errorId = useId();

  const hasError = Boolean(error);
  const currentValue = isControlled ? value : innerValue;
  const canClear =
    showClearButton && currentValue != null && String(currentValue).length > 0;
  const inputId = (propsId ?? rest.name) ? `ui-input-${rest.name}` : undefined;

  const wrapperClassName = [
    "ui-input-wrapper",
    hasError ? "ui-input-wrapper--error" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) {
      setInnerValue(event.target.value);
    }
    if (onChange) {
      onChange(event);
    }
  };

  const handleClear = () => {
    onClear?.();
    if (!isControlled) {
      setInnerValue("");
    }
    if (onChange) {
      const target = { value: "", name: rest.name } as HTMLInputElement;
      onChange({ target } as ChangeEvent<HTMLInputElement>);
    }
  };

  return (
    <div className={`ui-field-root ${className ?? ""}`.trim()}>
      <div className="ui-field">
        <label className="ui-field-label" htmlFor={inputId}>
          {label}
          {showRequiredIndicator && required && (
            <span className="ui-field-label-required" aria-hidden>
              {" "}
              *
            </span>
          )}
        </label>
        <div className={wrapperClassName}>
          {prefixIcon && <span className="ui-input-prefix">{prefixIcon}</span>}
          <input
            id={inputId}
            className="ui-input"
            value={currentValue}
            onChange={handleChange}
            required={required}
            aria-invalid={hasError}
            aria-describedby={hasError ? errorId : undefined}
            {...rest}
          />
          {canClear && (
            <UIButton
              variant="ghost"
              icon="cross"
              iconSize="16px"
              className="ui-input-icon-button"
              onClick={handleClear}
              aria-label="Очистить"
            />
          )}
          {suffixIcon && !canClear ? (
            <span className="ui-input-suffix">{suffixIcon}</span>
          ) : null}
        </div>
        {(error || paddingForError) && (
          <div
            id={error ? errorId : undefined}
            className={
              error
                ? "ui-field-error"
                : "ui-field-error ui-field-error--placeholder"
            }
            role={error ? "alert" : undefined}
            aria-hidden={!error}
          >
            {error || "\u00A0"}
          </div>
        )}
      </div>
    </div>
  );
};
