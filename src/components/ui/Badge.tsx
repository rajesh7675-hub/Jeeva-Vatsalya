"use client";

import React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?:
    | "brand"
    | "obsidian"
    | "heal"
    | "amber"
    | "ruby"
    | "azure"
    | "neutral"
    | "outline";
  size?: "sm" | "md";
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className = "",
  variant = "neutral",
  size = "md",
  dot = false,
  ...props
}) => {
  const sizeStyles = {
    sm: "text-[11px] px-2 py-0.5 rounded-full font-medium tracking-wide",
    md: "text-xs px-2.5 py-1 rounded-full font-medium tracking-wide",
  };

  const variantStyles = {
    brand: "bg-[#A22C2A]/10 text-[#A22C2A] border border-[#A22C2A]/20 dark:bg-[#A22C2A]/20 dark:text-[#F3CAC7]",
    obsidian: "bg-[#21201E]/10 text-[#21201E] border border-[#21201E]/15 dark:bg-white/10 dark:text-white dark:border-white/15",
    heal: "bg-[#2D6A4F]/10 text-[#2D6A4F] border border-[#2D6A4F]/20 dark:bg-[#2D6A4F]/25 dark:text-[#95D5B2]",
    amber: "bg-amber-500/10 text-amber-700 border border-amber-500/20 dark:bg-amber-500/20 dark:text-amber-300",
    ruby: "bg-red-500/10 text-red-700 border border-red-500/20 dark:bg-red-500/20 dark:text-red-300",
    azure: "bg-blue-500/10 text-blue-700 border border-blue-500/20 dark:bg-blue-500/20 dark:text-blue-300",
    neutral: "bg-[#8C8478]/10 text-[#5C564E] border border-[#8C8478]/20 dark:bg-white/5 dark:text-[#B5AFA6] dark:border-white/10",
    outline: "bg-transparent text-[#5C564E] border border-[#21201E]/15 dark:text-[#B5AFA6] dark:border-white/20",
  };

  const dotColors = {
    brand: "bg-[#A22C2A]",
    obsidian: "bg-[#21201E] dark:bg-white",
    heal: "bg-[#2D6A4F]",
    amber: "bg-amber-500",
    ruby: "bg-red-500",
    azure: "bg-blue-500",
    neutral: "bg-[#8C8478]",
    outline: "bg-gray-400",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 transition-colors ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full flex-shrink-0 animate-pulse-subtle ${dotColors[variant]}`}
        />
      )}
      <span>{children}</span>
    </span>
  );
};
