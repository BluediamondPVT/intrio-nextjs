import Link from "next/link";
import type { MouseEventHandler } from "react";

interface FxButtonProps {
  label: string;
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "dark-trans" | "light-trans" | "white" | "dark";
  arrow?: boolean;
  className?: string;
  disabled?: boolean;
}

const variantClasses: Record<NonNullable<FxButtonProps["variant"]>, string> = {
  primary: "",
  "dark-trans": "btn-dark-trans",
  "light-trans": "btn-light-trans",
  white: "btn-white",
  dark: "btn-dark",
};

export function FxButton({
  label,
  href,
  onClick,
  type = "button",
  variant = "primary",
  arrow = false,
  className = "",
  disabled = false,
}: FxButtonProps) {
  const classes = `btn-main fx-slide ${variantClasses[variant]} ${className}`.trim();
  const content = (
    <span>
      {label}
      {arrow ? " →" : ""}
    </span>
  );

  if (href) {
    return (
      <Link href={href} className={classes} data-hover={arrow ? `${label} →` : label}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      data-hover={arrow ? `${label} →` : label}
    >
      {content}
    </button>
  );
}
