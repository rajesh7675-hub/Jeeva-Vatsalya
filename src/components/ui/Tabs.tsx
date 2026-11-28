"use client";

import React from "react";

export interface TabOption {
  id: string;
  label: string;
  badge?: string | number;
  icon?: React.ReactNode;
}

export interface TabsProps {
  tabs: TabOption[];
  activeTab: string;
  onChange: (id: string) => void;
  variant?: "pill" | "underline" | "segmented";
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onChange,
  variant = "segmented",
  className = "",
}) => {
  if (variant === "segmented") {
    return (
      <div
        className={`inline-flex p-1 bg-[#21201E]/5 dark:bg-white/5 rounded-xl border border-[#21201E]/8 dark:border-white/8 ${className}`}
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 select-none ${
                isActive
                  ? "bg-white dark:bg-[#2B2824] text-[#1C1B19] dark:text-[#F7F5F2] shadow-sm"
                  : "text-[#5C564E] dark:text-[#B5AFA6] hover:text-[#1C1B19] dark:hover:text-white"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive
                      ? "bg-[#A22C2A]/10 text-[#A22C2A] dark:text-[#F3CAC7]"
                      : "bg-[#21201E]/10 text-[#5C564E] dark:bg-white/10 dark:text-[#B5AFA6]"
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    );
  }

  // Pill variant
  return (
    <div className={`flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 ${className}`}>
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-150 whitespace-nowrap border ${
              isActive
                ? "bg-[#21201E] text-white border-[#21201E] dark:bg-white dark:text-[#21201E] dark:border-white shadow-sm"
                : "bg-white/70 dark:bg-white/5 text-[#5C564E] dark:text-[#B5AFA6] border-[#21201E]/10 dark:border-white/10 hover:border-[#21201E]/25"
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
            {tab.badge !== undefined && (
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isActive
                    ? "bg-white/20 text-white dark:bg-black/10 dark:text-black"
                    : "bg-[#21201E]/10 text-[#5C564E] dark:bg-white/10 dark:text-white"
                }`}
              >
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
