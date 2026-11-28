"use client";

import React, { forwardRef } from "react";
import { Loader2 } from "lucide-react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "brand";
  size?: "xs" | "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className = "",
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-200 select-none rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100";

    const sizeStyles = {
      xs: "text-xs px-2.5 py-1.5 gap-1.5 rounded-lg",
      sm: "text-xs px-3 py-2 gap-1.5",
      md: "text-sm px-4 py-2.5 gap-2",
      lg: "text-base px-5 py-3 gap-2.5 rounded-2xl",
    };

    const variantStyles = {
      primary:
        "bg-[#21201E] text-white hover:bg-[#383431] shadow-subtle focus-visible:ring-[#21201E] dark:bg-white dark:text-[#21201E] dark:hover:bg-warm-porcelain",
      brand:
        "bg-[#A22C2A] text-white hover:bg-[#8E2321] shadow-subtle hover:shadow-glow focus-visible:ring-[#A22C2A]",
      secondary:
        "bg-warm-cream/80 text-[#21201E] hover:bg-warm-sand/90 border border-[#21201E]/10 dark:bg-[#2A2825] dark:text-[#FAF8F5] dark:border-white/10 dark:hover:bg-[#35332F]",
      outline:
        "bg-transparent text-[#21201E] border border-[#21201E]/15 hover:bg-[#21201E]/5 dark:text-white dark:border-white/20 dark:hover:bg-white/5",
      ghost:
        "bg-transparent text-[#5C564E] hover:text-[#1C1B19] hover:bg-[#21201E]/5 dark:text-[#B5AFA6] dark:hover:text-white dark:hover:bg-white/5",
      danger:
        "bg-red-600 text-white hover:bg-red-700 shadow-subtle focus-visible:ring-red-600",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin text-current" />
        ) : (
          leftIcon
        )}
        <span>{children}</span>
        {!isLoading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";
