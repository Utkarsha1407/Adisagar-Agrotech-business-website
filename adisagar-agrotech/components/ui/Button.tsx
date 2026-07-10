import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type ButtonProps = {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  className?: string;
  children: ReactNode;
  icon?: ReactNode;
  type?: "button" | "submit";
  external?: boolean;
};

export function Button({
  href,
  onClick,
  variant = "primary",
  size = "md",
  className,
  children,
  icon,
  type = "button",
  external,
}: ButtonProps) {
  const base = cn(
    "focus-ring group inline-flex items-center justify-center gap-2 font-sans font-medium transition-all duration-300 ease-out",
    size === "lg" ? "px-8 py-4 text-base" : "px-6 py-3 text-sm",
    variant === "primary" &&
      "bg-ink text-ivory hover:bg-gold-dark hover:text-ivory",
    variant === "secondary" &&
      "border border-ink/20 text-ink hover:border-gold-dark hover:text-gold-dark bg-transparent",
    variant === "ghost" &&
      "text-ink hover:text-gold-dark bg-transparent px-2 py-1",
    className
  );

  const content = (
    <>
      {children}
      {icon && (
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={base}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={base}>
      {content}
    </button>
  );
}
