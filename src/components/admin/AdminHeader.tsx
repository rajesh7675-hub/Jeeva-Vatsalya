"use client";

import React, { useState, useEffect } from "react";
import {
  Menu,
  Search,
  Bell,
  Plus,
  Shield,
  Clock,
  ExternalLink,
  ChevronDown,
  Check,
} from "lucide-react";
import { useAdmin } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { AdminRole } from "@/types";

export interface AdminHeaderProps {
  currentTab: string;
  onOpenMobileNav: () => void;
  onOpenSearch: () => void;
  onOpenQuickAction: () => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  currentTab,
  onOpenMobileNav,
  onOpenSearch,
  onOpenQuickAction,
}) => {
  const {
    currentUser,
    switchRole,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
  } = useAdmin();

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleDateString("en-IN", {
          weekday: "short",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Kolkata",
        }) + " IST"
      );
    };
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, []);

  const tabTitles: Record<string, string> = {
    dashboard: "Overview & Sanctuary Pulse",
    animals: "Animal Rescue & Profile Management",
    campaigns: "Campaigns, Drives & Registrations",
    adoptions: "Adoption Pipeline & 6-Month Care Follow-Up",
    sponsorships: "Virtual Adoptions & Donor Sponsorship",
    volunteers: "Volunteer Network & Foster Care Registry",
    donations: "Financial Dashboard & Razorpay Settlements",
    media: "Media Assets & 'Life at Center' Reels Showcase",
    homepage: "Homepage Studio (Visual Section CMS)",
    pages: "Page Visibility & Independent Navigation Controls",
    enquiries: "Public Contact & Emergency Rescue Inquiries",
    roles: "Staff Access & Role-Based Permissions",
    settings: "Global Website & Organization Settings",
  };

  const availableRoles: { role: AdminRole; label: string; desc: string }[] = [
    { role: "super-admin", label: "Super Admin", desc: "Full operational & financial control" },
    { role: "animal-manager", label: "Animal Manager", desc: "Medical & care records only" },
    { role: "campaign-manager", label: "Campaign Manager", desc: "Drives & volunteer registrations" },
    { role: "donation-manager", label: "Donation Manager", desc: "Razorpay reconciliation & 80G" },
    { role: "content-manager", label: "Content Manager", desc: "Homepage Studio & Page editor" },
  ];

  return (
    <header className="h-16 px-4 md:px-6 bg-white/85 dark:bg-[#181716]/85 backdrop-blur-md border-b border-[#21201E]/8 dark:border-white/8 sticky top-0 z-30 flex items-center justify-between">
      {/* Left: Mobile Nav Button + Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileNav}
          className="lg:hidden p-2 rounded-xl text-[#5C564E] hover:text-[#1C1B19] hover:bg-[#21201E]/5 dark:text-[#B5AFA6] dark:hover:text-white"
          aria-label="Toggle navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <div className="text-sm font-semibold text-[#1C1B19] dark:text-[#F7F5F2]">
            {tabTitles[currentTab] || "Administration"}
          </div>
          <div className="hidden sm:flex items-center gap-2 text-[10px] text-[#8C8478] dark:text-[#7D776E]">
            <Clock className="w-3 h-3" />
            <span>{currentTime || "Bachupally, Hyderabad"}</span>
            <span className="w-1 h-1 rounded-full bg-[#8C8478]" />
            <span>Center Code: JV-HYD-01</span>
          </div>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2.5">
        {/* Global Search Button */}
        <button
          onClick={onOpenSearch}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#21201E]/5 dark:bg-white/5 border border-[#21201E]/8 dark:border-white/8 text-xs text-[#5C564E] dark:text-[#B5AFA6] hover:bg-[#21201E]/10 dark:hover:bg-white/10 transition-colors"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Search records...</span>
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-[#2A2825] rounded border border-[#21201E]/10 dark:border-white/10">
            ⌘K
          </kbd>
        </button>

        {/* Quick Action Button */}
        <Button
          variant="brand"
          size="sm"
          onClick={onOpenQuickAction}
          leftIcon={<Plus className="w-3.5 h-3.5" />}
          className="hidden sm:inline-flex"
        >
          Quick Action
        </Button>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="relative p-2 rounded-xl text-[#5C564E] hover:text-[#1C1B19] hover:bg-[#21201E]/5 dark:text-[#B5AFA6] dark:hover:text-white transition-colors"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#A22C2A] ring-2 ring-white dark:ring-[#181716]" />
            )}
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-[#1C1B19] rounded-2xl shadow-elevated border border-[#21201E]/10 dark:border-white/10 z-50 overflow-hidden animate-slide-up">
              <div className="p-3.5 border-b border-[#21201E]/8 dark:border-white/8 flex items-center justify-between bg-[#FAF8F5] dark:bg-[#242220]">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-[#1C1B19] dark:text-[#F7F5F2]">
                    Notifications
                  </span>
                  {unreadCount > 0 && (
                    <Badge variant="brand" size="sm">
                      {unreadCount} new
                    </Badge>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllNotificationsRead}
                    className="text-[11px] text-[#A22C2A] dark:text-[#DC6D68] hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-[#21201E]/6 dark:divide-white/6">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-xs text-[#8C8478]">
                    No notifications
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => markNotificationRead(n.id)}
                      className={`p-3 text-xs cursor-pointer transition-colors hover:bg-[#21201E]/5 dark:hover:bg-white/5 ${
                        !n.read
                          ? "bg-[#A22C2A]/5 dark:bg-[#A22C2A]/10 font-medium"
                          : ""
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-[12px] text-[#1C1B19] dark:text-[#F7F5F2]">
                          {n.title}
                        </div>
                        <span className="text-[10px] text-[#8C8478] flex-shrink-0">
                          {n.timestamp}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#5C564E] dark:text-[#B5AFA6] mt-0.5 line-clamp-2">
                        {n.message}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Role Switcher Menu */}
        <div className="relative">
          <button
            onClick={() => setRoleMenuOpen(!roleMenuOpen)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[#21201E]/10 dark:border-white/10 hover:border-[#21201E]/20 text-xs font-medium text-[#1C1B19] dark:text-[#F7F5F2] bg-white dark:bg-[#1C1B19] transition-all"
          >
            <Shield className="w-3.5 h-3.5 text-[#A22C2A]" />
            <span className="hidden md:inline capitalize">
              {currentUser?.role?.replace("-", " ") || "Super Admin"}
            </span>
            <ChevronDown className="w-3 h-3 text-[#8C8478]" />
          </button>

          {roleMenuOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-[#1C1B19] rounded-2xl shadow-elevated border border-[#21201E]/10 dark:border-white/10 z-50 p-2 space-y-1 animate-slide-up">
              <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#8C8478]">
                Switch Active Role View
              </div>
              {availableRoles.map((r) => {
                const isSelected = currentUser?.role === r.role;
                return (
                  <button
                    key={r.role}
                    onClick={() => {
                      switchRole(r.role);
                      setRoleMenuOpen(false);
                    }}
                    className={`w-full flex items-start gap-2.5 p-2 rounded-xl text-left text-xs transition-colors ${
                      isSelected
                        ? "bg-[#A22C2A]/10 text-[#A22C2A] dark:bg-[#A22C2A]/20 dark:text-[#F3CAC7] font-semibold"
                        : "hover:bg-[#21201E]/5 dark:hover:bg-white/5 text-[#5C564E] dark:text-[#B5AFA6]"
                    }`}
                  >
                    <div className="mt-0.5">
                      {isSelected ? (
                        <Check className="w-3.5 h-3.5 text-[#A22C2A]" />
                      ) : (
                        <div className="w-3.5 h-3.5 rounded-full border border-gray-400" />
                      )}
                    </div>
                    <div>
                      <div className="text-[12px]">{r.label}</div>
                      <div className="text-[10px] opacity-75 font-normal">
                        {r.desc}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
