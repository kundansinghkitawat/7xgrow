import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary";
type Size = "sm" | "md";

type Props = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const variantStyles: Record<Variant, string> = {
  primary: "bg-brand-pink text-black font-medium border-2 border-black text-nowrap",
  secondary:
    "bg-transparent text-white/40 border-2 border-white/15 hover:text-white/70 hover:border-white/30 text-nowrap",
};

const sizeStyles: Record<Size, string> = {
  sm: "text-sm md:text-base px-2.5 py-0.5",
  md: "text-base md:text-lg px-2.75 py-0.75",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...rest
}: Props) {
  return (
    <button
      className={`${variantStyles[variant]} ${sizeStyles[size]} text-center rounded-full tracking-tight cursor-pointer transition-colors duration-200 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}