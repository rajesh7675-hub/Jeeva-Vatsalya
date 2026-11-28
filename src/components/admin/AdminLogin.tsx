"use client";

import React, { useState } from "react";
import { Eye, EyeOff, Lock, Mail, ShieldCheck, HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAdmin } from "@/lib/store";
import { AdminRole } from "@/types";

export const AdminLogin: React.FC = () => {
  const { login } = useAdmin();
  const [email, setEmail] = useState("anirudh@jeevavatsalya.org");
  const [password, setPassword] = useState("••••••••••••");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      login(email, "super-admin");
      setIsLoading(false);
    }, 600);
  };

  const handleRoleQuickLogin = (roleEmail: string, role: AdminRole) => {
    setEmail(roleEmail);
    setIsLoading(true);
    setTimeout(() => {
      login(roleEmail, role);
      setIsLoading(false);
    }, 400);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 bg-[#FAF8F5] dark:bg-[#131211] bg-subtle-pattern">
      <div className="w-full max-w-md">
        {/* Brand Emblem & Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white dark:bg-[#1C1B19] shadow-elevated border border-[#21201E]/10 dark:border-white/10 mb-4 p-2 relative group">
            {/* Logo Emblem Icon */}
            <div className="w-full h-full rounded-xl bg-[#A22C2A] flex items-center justify-center text-white shadow-subtle">
              <HeartHandshake className="w-8 h-8 text-white transition-transform group-hover:scale-110" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white dark:border-[#1C1B19] flex items-center justify-center">
              <ShieldCheck className="w-3 h-3 text-white" />
            </div>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
            Jeeva Vatsalya
          </h1>
          <p className="text-xs uppercase font-semibold tracking-wider text-[#A22C2A] dark:text-[#DC6D68] mt-0.5">
            Rescue & Rehabilitation Centre
          </p>
          <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-2">
            Operations & Administration Management Portal
          </p>
        </div>

        {/* Card */}
        <div className="bg-white dark:bg-[#1C1B19] rounded-3xl p-6 sm:p-8 shadow-card border border-[#21201E]/8 dark:border-white/10">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Administrative Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@jeevavatsalya.org"
              required
              leftIcon={<Mail className="w-4 h-4" />}
            />

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-medium text-[#4A453E] dark:text-[#DFDAD3]">
                  Security Password
                </label>
                <button
                  type="button"
                  onClick={() => setForgotPasswordOpen(true)}
                  className="text-xs text-[#A22C2A] dark:text-[#F3CAC7] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative flex items-center">
                <div className="absolute left-3.5 pointer-events-none text-[#8C8478] dark:text-[#7D776E]">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/12 dark:border-white/10 focus:border-[#A22C2A] focus:ring-2 focus:ring-[#A22C2A]/15 text-[#1C1B19] dark:text-[#F7F5F2] text-sm rounded-xl py-2.5 pl-10 pr-10 outline-none transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 text-[#8C8478] hover:text-[#1C1B19] dark:hover:text-white"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded text-[#A22C2A] focus:ring-[#A22C2A] border-[#21201E]/20"
                />
                <span className="text-xs text-[#5C564E] dark:text-[#B5AFA6]">
                  Keep me signed in for 30 days
                </span>
              </label>
            </div>

            <Button
              type="submit"
              variant="brand"
              size="lg"
              className="w-full mt-2"
              isLoading={isLoading}
            >
              Sign In to Admin Hub
            </Button>
          </form>

          {/* Quick Demo Role Switcher */}
          <div className="mt-6 pt-6 border-t border-[#21201E]/8 dark:border-white/8">
            <span className="text-[11px] font-semibold text-[#8C8478] dark:text-[#7D776E] uppercase tracking-wider block mb-2 text-center">
              Quick Role Demonstration
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() =>
                  handleRoleQuickLogin("anirudh@jeevavatsalya.org", "super-admin")
                }
                className="p-2 rounded-xl text-left border border-[#21201E]/10 dark:border-white/10 hover:border-[#A22C2A]/40 bg-[#FAF8F5]/80 dark:bg-white/5 transition-all text-[#1C1B19] dark:text-[#F7F5F2]"
              >
                <div className="font-semibold text-[11px] text-[#A22C2A] dark:text-[#DC6D68]">
                  Dr. Anirudh
                </div>
                <div className="text-[10px] text-[#5C564E] dark:text-[#B5AFA6]">
                  Super Admin
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleRoleQuickLogin("priya.c@jeevavatsalya.org", "animal-manager")
                }
                className="p-2 rounded-xl text-left border border-[#21201E]/10 dark:border-white/10 hover:border-[#2D6A4F]/40 bg-[#FAF8F5]/80 dark:bg-white/5 transition-all text-[#1C1B19] dark:text-[#F7F5F2]"
              >
                <div className="font-semibold text-[11px] text-[#2D6A4F] dark:text-[#95D5B2]">
                  Priya C.
                </div>
                <div className="text-[10px] text-[#5C564E] dark:text-[#B5AFA6]">
                  Animal Manager
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleRoleQuickLogin("raghav@jeevavatsalya.org", "campaign-manager")
                }
                className="p-2 rounded-xl text-left border border-[#21201E]/10 dark:border-white/10 hover:border-blue-500/40 bg-[#FAF8F5]/80 dark:bg-white/5 transition-all text-[#1C1B19] dark:text-[#F7F5F2]"
              >
                <div className="font-semibold text-[11px] text-blue-700 dark:text-blue-400">
                  Raghavendra
                </div>
                <div className="text-[10px] text-[#5C564E] dark:text-[#B5AFA6]">
                  Campaigns & Events
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleRoleQuickLogin("sowmya@jeevavatsalya.org", "donation-manager")
                }
                className="p-2 rounded-xl text-left border border-[#21201E]/10 dark:border-white/10 hover:border-amber-500/40 bg-[#FAF8F5]/80 dark:bg-white/5 transition-all text-[#1C1B19] dark:text-[#F7F5F2]"
              >
                <div className="font-semibold text-[11px] text-amber-700 dark:text-amber-400">
                  Sowmya Iyer
                </div>
                <div className="text-[10px] text-[#5C564E] dark:text-[#B5AFA6]">
                  Donations & 80G
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Footer legal & location disclaimer */}
        <div className="text-center mt-6 text-xs text-[#8C8478] dark:text-[#7D776E]">
          <p>Location: Bachupally, Hyderabad, Telangana, India</p>
          <p className="mt-1">
            Protected Enterprise Operations • Authorized Staff Only
          </p>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {forgotPasswordOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-white dark:bg-[#1C1B19] rounded-2xl p-6 border border-[#21201E]/10 shadow-modal">
            <h4 className="text-base font-semibold text-[#1C1B19] dark:text-[#F7F5F2]">
              Password Recovery
            </h4>
            <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-1 mb-4">
              Enter your verified staff email. We will send a secure 2FA reset token.
            </p>

            {resetSent ? (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 rounded-xl text-xs text-emerald-800 dark:text-emerald-300">
                Recovery instructions dispatched to your inbox.
              </div>
            ) : (
              <div className="space-y-3">
                <Input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="staff@jeevavatsalya.org"
                  required
                />
                <div className="flex gap-2 justify-end mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setForgotPasswordOpen(false);
                      setResetSent(false);
                    }}
                  >
                    Close
                  </Button>
                  <Button
                    variant="brand"
                    size="sm"
                    onClick={() => setResetSent(true)}
                  >
                    Send Reset Link
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
