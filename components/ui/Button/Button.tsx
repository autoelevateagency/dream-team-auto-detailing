import type { AnchorHTMLAttributes, ReactElement, ReactNode } from "react";

import "./button.css";

type ButtonVariant = "solid" | "line";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">;

export const Button = ({
  href,
  children,
  variant = "solid",
  className = "",
  ...rest
}: ButtonProps): ReactElement => {
  return (
    <a
      href={href}
      className={`btn ${variant} ${className}`.trim()}
      {...rest}
    >
      {children}
    </a>
  );
};
