"use client";

import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 ease-out active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-white hover:bg-primary-dark shadow-soft hover:shadow-card",
        secondary:
          "bg-secondary text-white hover:bg-blue-700 shadow-soft hover:shadow-card",
        outline:
          "border border-border bg-surface text-text-primary hover:bg-background hover:border-primary hover:text-primary",
        ghost:
          "text-text-secondary hover:text-text-primary hover:bg-background",
        success:
          "bg-success text-white hover:bg-emerald-600 shadow-soft",
        warning:
          "bg-warning text-white hover:bg-amber-600 shadow-soft",
        danger:
          "bg-danger text-white hover:bg-red-600 shadow-soft",
      },
      size: {
        sm: "h-9 px-4 text-sm rounded-[var(--radius-button)]",
        md: "h-11 px-6 text-sm rounded-[var(--radius-button)]",
        lg: "h-13 px-8 text-base rounded-[var(--radius-button)]",
        xl: "h-14 px-10 text-base rounded-[var(--radius-button)]",
        icon: "h-10 w-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
