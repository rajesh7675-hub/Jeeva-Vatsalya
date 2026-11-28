"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  width?: "sm" | "md" | "lg" | "xl" | "2xl";
}

export const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  footer,
  width = "lg",
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const widthStyles = {
    sm: "md:max-w-md",
    md: "md:max-w-lg",
    lg: "md:max-w-2xl",
    xl: "md:max-w-3xl",
    "2xl": "md:max-w-4xl",
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#21201E]/40 dark:bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 md:pl-10">
        <div
          className={`w-screen ${widthStyles[width]} bg-white dark:bg-[#1C1B19] shadow-2xl border-l border-[#21201E]/10 dark:border-white/10 flex flex-col h-full transform transition ease-out duration-300`}
        >
          {/* Header */}
          <div className="px-6 py-4.5 border-b border-[#21201E]/8 dark:border-white/10 flex items-center justify-between flex-shrink-0 bg-[#FAF8F5]/60 dark:bg-[#242220]/60 backdrop-blur-md">
            <div className="flex-1 pr-4">
              <div className="text-base font-semibold text-[#1C1B19] dark:text-[#F7F5F2]">
                {title}
              </div>
              {subtitle && (
                <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-0.5">
                  {subtitle}
                </p>
              )}
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#8C8478] hover:text-[#1C1B19] hover:bg-[#21201E]/5 dark:text-[#B5AFA6] dark:hover:text-white dark:hover:bg-white/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-6">{children}</div>

          {/* Optional Footer */}
          {footer && (
            <div className="p-4.5 border-t border-[#21201E]/8 dark:border-white/10 bg-[#FAF8F5] dark:bg-[#242220] flex-shrink-0">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
