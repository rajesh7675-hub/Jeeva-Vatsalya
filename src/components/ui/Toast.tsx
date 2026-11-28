"use client";

import React from "react";
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from "lucide-react";
import { useAdmin } from "@/lib/store";

export const Toast: React.FC = () => {
  const { toast } = useAdmin();

  if (!toast) return null;

  const iconMap = {
    success: <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
    error: <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400" />,
    warning: <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />,
    info: <Info className="w-4 h-4 text-[#A22C2A] dark:text-[#F3CAC7]" />,
  };

  const borderMap = {
    success: "border-emerald-500/20",
    error: "border-red-500/20",
    warning: "border-amber-500/20",
    info: "border-[#A22C2A]/20",
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 animate-slide-up max-w-sm pointer-events-auto">
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-2xl bg-white dark:bg-[#21201E] border ${borderMap[toast.type]} shadow-elevated text-xs font-medium text-[#1C1B19] dark:text-[#F7F5F2]`}
      >
        <span className="flex-shrink-0">{iconMap[toast.type]}</span>
        <span className="flex-1 leading-relaxed">{toast.message}</span>
      </div>
    </div>
  );
};
