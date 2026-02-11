import type { FC, ReactNode } from "react";
import "./Card.scss";

type Props = {
  children: ReactNode;
  className?: string;
};

export const UICard: FC<Props> = ({ children, className }) => {
  const classes = ["ui-card", className || ""].filter(Boolean).join(" ");

  return (
    <div className={classes}>
      <div className="ui-card-inner">{children}</div>
    </div>
  );
};
