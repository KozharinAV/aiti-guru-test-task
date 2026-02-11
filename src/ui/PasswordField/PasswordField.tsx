import type { FC } from "react";
import { useState } from "react";
import { SvgHelper } from "@/ui/svg-helper/SvgHelper";
import { UITextField } from "@/ui/TextField";
import { UIButton } from "@/ui/Button";
import type { InputHTMLAttributes } from "react";
import "./PasswordField.scss";

type Props = {
  label: string;
  error?: string;
  paddingForError?: boolean;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

export const UIPasswordField: FC<Props> = ({
  label,
  error,
  paddingForError,
  className,
  ...rest
}) => {
  const [visible, setVisible] = useState(false);
  const rootClassName = [className, "ui-password-field"]
    .filter(Boolean)
    .join(" ");

  return (
    <UITextField
      type={visible ? "text" : "password"}
      label={label}
      error={error}
      paddingForError={paddingForError}
      className={rootClassName}
      prefixIcon={<SvgHelper iconName="lock" width="20px" height="20px" />}
      suffixIcon={
        <UIButton
          variant="ghost"
          leftIcon={
            <SvgHelper
              iconName={visible ? "eyeOff" : "eye"}
              width="20px"
              height="20px"
            />
          }
          className="ui-input-icon-button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Скрыть пароль" : "Показать пароль"}
        />
      }
      {...rest}
    />
  );
};
