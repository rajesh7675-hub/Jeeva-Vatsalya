"use client";

import React from "react";
import { Modal } from "./Modal";
import { Button } from "./Button";
import { AlertTriangle, Info } from "lucide-react";

export interface ConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "danger" | "warning" | "brand" | "primary";
  isLoading?: boolean;
}

export const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "warning",
  isLoading = false,
}) => {
  const iconConfig = {
    danger: <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />,
    warning: <AlertTriangle className="w-6 h-6 text-amber-600 dark:text-amber-400" />,
    brand: <Info className="w-6 h-6 text-[#A22C2A] dark:text-[#F3CAC7]" />,
    primary: <Info className="w-6 h-6 text-[#21201E] dark:text-white" />,
  };

  const bgConfig = {
    danger: "bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900/50",
    warning: "bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900/50",
    brand: "bg-[#A22C2A]/10 border-[#A22C2A]/20",
    primary: "bg-[#21201E]/5 border-[#21201E]/10 dark:bg-white/5 dark:border-white/10",
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm" showCloseButton={false}>
      <div className="flex flex-col items-center text-center p-2">
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center border mb-4 ${bgConfig[variant]}`}
        >
          {iconConfig[variant]}
        </div>
        <h4 className="text-lg font-semibold text-[#1C1B19] dark:text-[#F7F5F2] mb-1.5">
          {title}
        </h4>
        <p className="text-sm text-[#5C564E] dark:text-[#B5AFA6] leading-relaxed mb-6">
          {description}
        </p>

        <div className="flex items-center gap-3 w-full">
          <Button
            variant="outline"
            className="flex-1"
            onClick={onClose}
            disabled={isLoading}
          >
            {cancelLabel}
          </Button>
          <Button
            variant={variant === "danger" ? "danger" : variant === "brand" ? "brand" : "primary"}
            className="flex-1"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            isLoading={isLoading}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
