import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
};

const variants = {
  primary:
    "bg-gradient-to-r from-softly-coral to-softly-violet text-white shadow-soft hover:scale-[1.03] hover:shadow-soft-deep",
  secondary:
    "border border-white/10 bg-white/5 text-softly-text shadow-soft backdrop-blur-md hover:scale-[1.03] hover:border-white/20 hover:bg-white/10",
  ghost: "text-softly-muted hover:scale-[1.03] hover:bg-white/10 hover:text-softly-text",
};

export function Button({ className = "", variant = "primary", children, ...props }: ButtonProps) {
  return (
    <button
      className={`focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition duration-200 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
