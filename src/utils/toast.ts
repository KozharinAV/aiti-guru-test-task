import { message } from "antd";

export const showToast = (
  text: string,
  type: "success" | "error" = "success",
): void => {
  if (type === "success") {
    message.success(text);
  } else {
    message.error(text);
  }
};
