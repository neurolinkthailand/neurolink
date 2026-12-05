import type { MouseEventHandler, ReactNode } from "react";
import Link from "next/link";

type ButtonProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary" | "outline";
  color?: "green" | "blue";
  size?: "sm" | "md" | "lg";
  showArrow?: boolean;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export default function Button({
  children,
  href,
  variant = "primary",
  color = "green",
  size = "md",
  showArrow = true,
  className = "",
  onClick,
}: ButtonProps) {
  const base =
    "group relative inline-flex w-fit items-center justify-center gap-4 overflow-hidden rounded-full font-semibold transition-all duration-300 hover:shadow-lg motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

  const shine =
    "before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:w-1/2 before:-translate-x-[150%] before:-skew-x-12 before:bg-linear-to-r before:from-transparent before:via-white/40 before:to-transparent motion-safe:before:animate-[button-shine_1s_ease-in-out_1.6s] motion-safe:before:transition-transform motion-safe:before:duration-700 motion-safe:hover:before:translate-x-[350%]";

  const sizes = {
    sm: "px-5 py-2.5 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const styles = {
    green: {
      primary: "bg-[#07583F] text-white hover:bg-[#168568]",
      secondary: "bg-white text-[#0B3328] hover:bg-[#168568] hover:text-white",
      outline:
        "border border-[#07583F] text-[#07583F] hover:border-[#168568] hover:bg-[#168568] hover:text-white",
    },
    blue: {
      primary: "bg-[#1B5186] text-white hover:bg-[#2874B8]",
      secondary: "bg-white text-[#1B5186] hover:bg-[#2874B8] hover:text-white",
      outline:
        "border border-[#1B5186] text-[#1B5186] hover:border-[#2874B8] hover:bg-[#2874B8] hover:text-white",
    },
  };

  const glow = {
    green: "hover:shadow-[#07583F]/25",
    blue: "hover:shadow-[#1B5186]/25",
  };

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`
        ${base}
        ${shine}
        ${sizes[size]}
        ${styles[color][variant]}
        ${glow[color]}
        ${className}
      `}
    >
      {children}

      {showArrow && (
        <span
          aria-hidden="true"
          className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1"
        >
          →
        </span>
      )}
    </Link>
  );
}
