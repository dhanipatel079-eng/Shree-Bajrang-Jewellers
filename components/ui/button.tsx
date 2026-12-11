import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const variantClasses = {
      primary:
        "border border-[#d8b56a] bg-[#d8b56a] text-[#17120a] hover:bg-[#e5c782] hover:border-[#e5c782]",
      outline:
        "border border-[#8c6a32] bg-transparent text-[#f4dfaa] hover:border-[#d8b56a] hover:bg-[#1a1610]",
      ghost: "border border-transparent bg-transparent text-[#d6cec0] hover:text-[#f4dfaa]",
    }[variant];

    const sizeClasses = {
      sm: "px-3.5 py-2 text-xs",
      md: "px-5 py-3 text-xs",
      lg: "px-6 py-3.5 text-xs",
    }[size];

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-sans font-medium tracking-[0.12em] uppercase transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8b56a] disabled:pointer-events-none disabled:opacity-50",
          variantClasses,
          sizeClasses,
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";
