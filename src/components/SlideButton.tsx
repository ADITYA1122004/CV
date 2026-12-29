/*
 * From Uiverse.io by alexroumi - https://uiverse.io/alexroumi/shy-sloth-91
 * MIT License, Copyright (c) alexroumi (Alexander Roumeliotis)
 */

import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

interface BaseProps {
  children: ReactNode;
  className?: string;
}

type SlideButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

type SlideButtonAsLink = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
  };

export type SlideButtonProps = SlideButtonAsButton | SlideButtonAsLink;

export function SlideButton(props: SlideButtonProps) {
  const { children, className = "" } = props;
  const classes = `uiverse-shy-sloth-btn ${className}`.trim();

  if (typeof props.href === "string") {
    const { href, children: _c, className: _cls, ...anchorProps } = props;
    const isInternal = href.startsWith("/") && !href.startsWith("//");

    if (isInternal) {
      return (
        <Link href={href} className={classes} {...anchorProps}>
          {children}
        </Link>
      );
    }

    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { children: _c, className: _cls, type = "button", ...buttonProps } = props;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
