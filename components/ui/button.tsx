import Link from "next/link";
import { ButtonHTMLAttributes, PropsWithChildren } from "react";

import { cn } from "@/utils/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonSize = "md" | "lg";

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

interface LinkButtonProps extends PropsWithChildren, SharedProps {
  href: string;
}

interface NativeButtonProps extends PropsWithChildren, SharedProps, ButtonHTMLAttributes<HTMLButtonElement> {
  href?: undefined;
}

const baseClasses =
  "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-500 focus-visible:ring-offset-2";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-leaf-500 to-leaf-600 text-white shadow-soft hover:-translate-y-0.5 hover:from-leaf-600 hover:to-leaf-700",
  secondary:
    "bg-white text-leaf-700 shadow-card hover:-translate-y-0.5 hover:bg-leaf-50",
  ghost: "bg-white/15 text-white ring-1 ring-white/40 backdrop-blur hover:bg-white/25"
};

const sizeClasses: Record<ButtonSize, string> = {
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-7 text-base"
};

export const Button = ({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: NativeButtonProps) => (
  <button className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)} {...props}>
    {children}
  </button>
);

export const LinkButton = ({ href, variant = "primary", size = "md", className, children }: LinkButtonProps) => (
  <Link href={href} className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}>
    {children}
  </Link>
);
