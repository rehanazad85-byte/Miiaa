import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = { children: ReactNode; href?: string; variant?: "primary" | "secondary"; className?: string };

export function Button({ children, href, variant = "primary", className = "" }: ButtonProps) {
  const classes = `button button--${variant} ${className}`;
  return href ? <Link className={classes} href={href}>{children}</Link> : <button className={classes} type="button">{children}</button>;
}
