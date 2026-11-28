"use client";

import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

export interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  change?: {
    value: string;
    isPositive: boolean;
  };
  icon?: React.ReactNode;
  trend?: number[]; // Mini sparkline array (e.g. [12, 18, 15, 24, 32, 28, 40])
  variant?: "default" | "brand" | "heal" | "obsidian";
  onClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  change,
  icon,
  trend,
  variant = "default",
  onClick,
}) => {
  const variantStyles = {
    default: "bg-white dark:bg-[#1C1B19] border-[#21201E]/8 dark:border-white/10",
    brand: "bg-white dark:bg-[#1C1B19] border-[#A22C2A]/25 ring-1 ring-[#A22C2A]/10",
    heal: "bg-white dark:bg-[#1C1B19] border-[#2D6A4F]/25 ring-1 ring-[#2D6A4F]/10",
    obsidian: "bg-[#21201E] text-white border-transparent",
  };

  // Sparkline generator
  const renderSparkline = () => {
    if (!trend || trend.length < 2) return null;
    const min = Math.min(...trend);
    const max = Math.max(...trend);
    const range = max - min || 1;
    const width = 80;
    const height = 24;
    const step = width / (trend.length - 1);

    const points = trend
      .map((val, idx) => {
        const x = idx * step;
        const y = height - ((val - min) / range) * (height - 4) - 2;
        return `${x},${y}`;
      })
      .join(" ");

    return (
      <svg
        width={width}
        height={height}
        className="overflow-visible stroke-current opacity-70"
      >
        <polyline
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
          className={
            change?.isPositive ? "text-emerald-500" : "text-amber-500"
          }
        />
      </svg>
    );
  };

  return (
    <div
      onClick={onClick}
      className={`rounded-2xl p-5 border shadow-subtle transition-all duration-200 ${
        onClick ? "cursor-pointer hover:shadow-card hover:-translate-y-0.5" : ""
      } ${variantStyles[variant]}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <span className="text-xs font-medium text-[#5C564E] dark:text-[#B5AFA6] tracking-wide uppercase">
            {title}
          </span>
          <div className="text-2xl md:text-3xl font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2] mt-1">
            {value}
          </div>
        </div>
        {icon && (
          <div className="p-2.5 rounded-xl bg-[#21201E]/5 dark:bg-white/5 text-[#A22C2A] dark:text-[#DC6D68]">
            {icon}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#21201E]/6 dark:border-white/6">
        <div className="flex items-center gap-1.5 text-xs">
          {change && (
            <span
              className={`inline-flex items-center gap-0.5 font-medium px-1.5 py-0.5 rounded-md ${
                change.isPositive
                  ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                  : "bg-red-500/10 text-red-700 dark:text-red-400"
              }`}
            >
              {change.isPositive ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              {change.value}
            </span>
          )}
          {subtitle && (
            <span className="text-[11px] text-[#8C8478] dark:text-[#7D776E]">
              {subtitle}
            </span>
          )}
        </div>
        {renderSparkline()}
      </div>
    </div>
  );
};
