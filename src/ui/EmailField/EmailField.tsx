import type { FC } from "react";
import { SvgHelper } from "@/ui/svg-helper/SvgHelper";
import { UITextField } from "@/ui/TextField";
import type { InputHTMLAttributes } from "react";
import "./EmailField.scss";

const EMAIL_PATTERN = "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}";

type Props = {
  label: string;
  error?: string;
  showClearButton?: boolean;
  paddingForError?: boolean;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

export const UIEmailField: FC<Props> = ({
  label,
  error,
  showClearButton = true,
  paddingForError,
  className,
  ...rest
}) => {
  return (
    <UITextField
      type="email"
      autoComplete="email"
      label={label}
      error={error}
      showClearButton={showClearButton}
      paddingForError={paddingForError}
      prefixIcon={<SvgHelper iconName="mail" width="20px" height="20px" />}
      pattern={EMAIL_PATTERN}
      className={className}
      {...rest}
    />
  );
};
