import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";

const variantClassName: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-700 text-paper hover:bg-brand-800 focus-visible:outline-brand-700",
  secondary:
    "bg-paper text-brand-700 ring-1 ring-inset ring-brand-200 hover:bg-brand-50 focus-visible:outline-brand-700",
};

const baseClassName =
  "inline-flex items-center justify-center rounded-full px-6 py-3 text-base font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

type ButtonLinkProps = {
  variant?: ButtonVariant;
  children: ReactNode;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

/** Кнопка-ссылка (для якорей и телефона). */
export function ButtonLink({
  variant = "primary",
  className = "",
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <a className={`${baseClassName} ${variantClassName[variant]} ${className}`} {...rest}>
      {children}
    </a>
  );
}

type ButtonProps = {
  variant?: ButtonVariant;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

/** Кнопка-действие (для формы). */
export function Button({
  variant = "primary",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  return (
    <button className={`${baseClassName} ${variantClassName[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}
