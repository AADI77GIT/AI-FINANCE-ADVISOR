import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
};

const variants = {
  primary: "bg-softly-coral text-white shadow-soft hover:scale-[1.03] hover:shadow-soft-deep",
  secondary: "border border-stone-200 bg-white text-softly-text shadow-soft hover:scale-[1.03] hover:border-softly-coral",
  ghost: "text-softly-muted hover:scale-[1.03] hover:bg-white hover:text-softly-text",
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
