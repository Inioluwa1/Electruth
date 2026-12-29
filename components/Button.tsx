import React from "react";
import { Link } from "@/lib/navigation";
import styles from "./Button.module.css";

type ButtonVariant = "primary" | "secondary" | "danger";

interface BaseProps {
  variant?: ButtonVariant;
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
}

interface ButtonActionProps
  extends BaseProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> {
  href?: undefined;
}

interface ButtonLinkProps extends BaseProps {
  href: string;
  external?: boolean;
  ariaLabel?: string;
}

export function Button(props: ButtonActionProps | ButtonLinkProps) {
  const {
    variant = "primary",
    fullWidth = false,
    className,
    children,
  } = props;

  const classes = [
    styles.button,
    styles[variant],
    fullWidth ? styles.fullWidth : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  if ("href" in props && props.href) {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          aria-label={props.ariaLabel}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={props.href} className={classes} aria-label={props.ariaLabel}>
        {children}
      </Link>
    );
  }

  const {
    variant: _v,
    fullWidth: _fw,
    className: _cn,
    children: _ch,
    type = "button",
    ...rest
  } = props as ButtonActionProps;

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
