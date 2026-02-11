import logo from "./icons/logo.svg?react";
import search from "./icons/search.svg?react";
import plus from "./icons/plus.svg?react";
import plusCircle from "./icons/plus-circle.svg?react";
import filters from "./icons/filters.svg?react";
import funnel from "./icons/funnel.svg?react";
import bell from "./icons/bell.svg?react";
import lock from "./icons/lock.svg?react";
import language from "./icons/language.svg?react";
import mail from "./icons/mail.svg?react";
import envelope from "./icons/envelope.svg?react";
import contextMenu from "./icons/context-menu.svg?react";
import arrowClockwise from "./icons/arrow-clockwise.svg?react";
import amountFull from "./icons/amount-full.svg?react";
import amountEmpty from "./icons/amount-empty.svg?react";
import cross from "./icons/cross.svg?react";
import eye from "./icons/eye.svg?react";
import eyeOff from "./icons/eye-off.svg?react";

export type IconType = React.FunctionComponent<
  React.SVGProps<SVGSVGElement> & {
    title?: string | undefined;
  }
>;

export type ImageComponentsTypes =
  | "logo"
  | "search"
  | "plus"
  | "plusCircle"
  | "filters"
  | "funnel"
  | "bell"
  | "lock"
  | "language"
  | "mail"
  | "envelope"
  | "contextMenu"
  | "arrowClockwise"
  | "amountFull"
  | "amountEmpty"
  | "cross"
  | "eye"
  | "eyeOff";

export const ImageComponents: Record<ImageComponentsTypes, IconType> = {
  logo,
  search,
  plus,
  plusCircle,
  filters,
  funnel,
  bell,
  lock,
  language,
  mail,
  envelope,
  contextMenu,
  arrowClockwise,
  amountFull,
  amountEmpty,
  cross,
  eye,
  eyeOff,
};
