"use client";

import React, { forwardRef } from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, leftIcon, rightIcon, className = "", id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-medium text-[#4A453E] dark:text-[#DFDAD3]"
          >
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && (
            <div className="absolute left-3.5 pointer-events-none text-[#8C8478] dark:text-[#7D776E]">
              {leftIcon}
            </div>
          )}
          <input
            id={inputId}
            ref={ref}
            className={`w-full bg-[#FAF8F5] dark:bg-[#242220] border text-[#1C1B19] dark:text-[#F7F5F2] placeholder-[#8C8478]/60 text-sm rounded-xl py-2.5 transition-all duration-200 outline-none ${
              leftIcon ? "pl-10" : "pl-3.5"
            } ${rightIcon ? "pr-10" : "pr-3.5"} ${
              error
                ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
                : "border-[#21201E]/12 dark:border-white/10 focus:border-[#A22C2A] focus:ring-2 focus:ring-[#A22C2A]/15"
            } ${className}`}
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-3.5 text-[#8C8478] dark:text-[#7D776E]">
              {rightIcon}
            </div>
          )}
        </div>
        {hint && !error && (
          <p className="text-[11px] text-[#8C8478] dark:text-[#7D776E]">{hint}</p>
        )}
        {error && (
          <p className="text-[11px] font-medium text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, hint, className = "", id, rows = 3, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-medium text-[#4A453E] dark:text-[#DFDAD3]"
          >
            {label}
          </label>
        )}
        <textarea
          id={inputId}
          ref={ref}
          rows={rows}
          className={`w-full bg-[#FAF8F5] dark:bg-[#242220] border text-[#1C1B19] dark:text-[#F7F5F2] placeholder-[#8C8478]/60 text-sm rounded-xl p-3 transition-all duration-200 outline-none resize-none ${
            error
              ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
              : "border-[#21201E]/12 dark:border-white/10 focus:border-[#A22C2A] focus:ring-2 focus:ring-[#A22C2A]/15"
          } ${className}`}
          {...props}
        />
        {hint && !error && (
          <p className="text-[11px] text-[#8C8478] dark:text-[#7D776E]">{hint}</p>
        )}
        {error && (
          <p className="text-[11px] font-medium text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
