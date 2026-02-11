import type { FC, SyntheticEvent } from "react";
import { LoginTexts } from "@/constants/texts";
import { useLoginForm } from "@/components/Login/useLoginForm";
import {
  UICard,
  UIButton,
  UICheckbox,
  UIPasswordField,
  UIEmailField,
} from "@/ui";
import { SvgHelper } from "@/ui/svg-helper/SvgHelper";
import "@/components/Login/LoginForm.scss";

const LoginForm: FC = () => {
  const { errors, isLoading, handleSubmit, clearFieldError } = useLoginForm();

  const onSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isLoading) return;

    const formData = new FormData(event.currentTarget);

    const values = {
      username: (formData.get("username") as string) || "",
      password: (formData.get("password") as string) || "",
      remember: formData.get("remember") === "on",
    };

    try {
      await handleSubmit(values);
    } catch (error) {
      // Ошибка уже обработана в handleSubmit
    }
  };

  return (
    <div className="login-container">
      <UICard className="login-card">
        <div className="login-logo">
          <SvgHelper iconName="logo" width="40px" height="40px" />
        </div>

        <div className="login-header">
          <h1 className="login-title">{LoginTexts.Title}</h1>
          <p className="login-subtitle">{LoginTexts.Subtitle}</p>
        </div>

        <form
          className="login-form"
          onSubmit={onSubmit}
          autoComplete="off"
          noValidate
        >
          <div className="login-fields">
            <UIEmailField
              name="username"
              label={LoginTexts.UsernameLabel}
              placeholder={LoginTexts.UsernamePlaceholder}
              disabled={isLoading}
              error={errors.username}
              required
              paddingForError
              onChange={() => clearFieldError("username")}
            />

            <UIPasswordField
              name="password"
              label={LoginTexts.PasswordLabel}
              placeholder={LoginTexts.PasswordPlaceholder}
              disabled={isLoading}
              error={errors.password}
              required
              paddingForError
              onChange={() => clearFieldError("password")}
            />
          </div>

          <div className="login-footer-row">
            <UICheckbox
              name="remember"
              defaultChecked
              disabled={isLoading}
              label={LoginTexts.RememberMe}
            />
          </div>

          <div className="login-actions">
            <UIButton type="submit" block disabled={isLoading}>
              {LoginTexts.SubmitButton}
            </UIButton>
          </div>

          <div className="login-or">
            <span className="login-or-text">или</span>
          </div>

          <div className="login-secondary">
            <span className="login-secondary-text">{LoginTexts.NoAccount}</span>
            <UIButton variant="ghost" className="login-secondary-link">
              {LoginTexts.Register}
            </UIButton>
          </div>
        </form>
      </UICard>
    </div>
  );
};

export default LoginForm;
