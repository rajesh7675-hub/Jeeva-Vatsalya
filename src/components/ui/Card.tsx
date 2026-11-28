"use client";

import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  translucent?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  hover = false,
  translucent = false,
  ...props
}) => {
  const base = translucent
    ? "glass-panel"
    : "bg-white dark:bg-[#1C1B19] border border-[#21201E]/8 dark:border-white/10";

  const hoverStyle = hover
    ? "transition-all duration-200 hover:shadow-card hover:-translate-y-0.5 hover:border-[#21201E]/15 dark:hover:border-white/20"
    : "shadow-subtle";

  return (
    <div
      className={`rounded-2xl p-5 md:p-6 ${base} ${hoverStyle} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className = "",
  ...props
}) => (
  <div className={`flex items-center justify-between pb-4 mb-4 border-b border-[#21201E]/6 dark:border-white/8 ${className}`} {...props}>
    {children}
  </div>
);

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({
  children,
  className = "",
  ...props
}) => (
  <h3 className={`text-base font-semibold text-[#1C1B19] dark:text-[#F7F5F2] ${className}`} {...props}>
    {children}
  </h3>
);

export const CardDescription: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({
  children,
  className = "",
  ...props
}) => (
  <p className={`text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-0.5 ${className}`} {...props}>
    {children}
  </p>
);
