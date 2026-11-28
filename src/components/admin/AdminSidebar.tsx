"use client";

import React from "react";
import {
  LayoutDashboard,
  PawPrint,
  Megaphone,
  Heart,
  Users,
  Image,
  CreditCard,
  Layers,
  FileText,
  MessageSquare,
  Settings,
  Shield,
  LogOut,
  ChevronLeft,
  ChevronRight,
  HandHeart,
  CheckCircle2,
} from "lucide-react";
import { useAdmin } from "@/lib/store";
import { Badge } from "@/components/ui/Badge";

export interface AdminSidebarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  currentTab,
  onSelectTab,
  isCollapsed,
  onToggleCollapse,
  isMobileOpen,
  onCloseMobile,
}) => {
  const { currentUser, logout, animals, campaigns, adoptions, enquiries } = useAdmin();

  // Counts for badges
  const animalsUnderCare = animals.filter(
    (a) => a.careStatus === "under-treatment" || a.careStatus === "recovering"
  ).length;
  const activeCampaignsCount = campaigns.filter((c) => c.status === "active").length;
  const pendingAdoptionsCount = adoptions.filter(
    (a) => a.status === "new" || a.status === "under-review"
  ).length;
  const newEnquiriesCount = enquiries.filter((e) => e.status === "new").length;

  const navSections = [
    {
      group: "Overview",
      items: [
        { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
      ],
    },
    {
      group: "Sanctuary Operations",
      items: [
        {
          id: "animals",
          label: "Animal Management",
          icon: <PawPrint className="w-4 h-4" />,
          badge: animalsUnderCare > 0 ? `${animalsUnderCare} in care` : undefined,
          badgeVariant: "brand" as const,
        },
        {
          id: "campaigns",
          label: "Campaigns & Drives",
          icon: <Megaphone className="w-4 h-4" />,
          badge: activeCampaignsCount > 0 ? `${activeCampaignsCount} live` : undefined,
          badgeVariant: "heal" as const,
        },
        {
          id: "adoptions",
          label: "Adoptions & Follow-up",
          icon: <Heart className="w-4 h-4" />,
          badge: pendingAdoptionsCount > 0 ? `${pendingAdoptionsCount}` : undefined,
          badgeVariant: "amber" as const,
        },
        {
          id: "sponsorships",
          label: "Sponsorships (Virtual)",
          icon: <HandHeart className="w-4 h-4" />,
        },
        {
          id: "volunteers",
          label: "Volunteers & Foster",
          icon: <Users className="w-4 h-4" />,
        },
        {
          id: "donations",
          label: "Donations & Razorpay",
          icon: <CreditCard className="w-4 h-4" />,
        },
        {
          id: "media",
          label: "Media & Reels Library",
          icon: <Image className="w-4 h-4" />,
        },
      ],
    },
    {
      group: "Digital Experience & CMS",
      items: [
        {
          id: "homepage",
          label: "Homepage Studio",
          icon: <Layers className="w-4 h-4" />,
          badge: "Visual CMS",
          badgeVariant: "obsidian" as const,
        },
        {
          id: "pages",
          label: "Page Manager",
          icon: <FileText className="w-4 h-4" />,
        },
        {
          id: "enquiries",
          label: "Contact & Enquiries",
          icon: <MessageSquare className="w-4 h-4" />,
          badge: newEnquiriesCount > 0 ? `${newEnquiriesCount} new` : undefined,
          badgeVariant: "ruby" as const,
        },
      ],
    },
    {
      group: "System & Governance",
      items: [
        { id: "roles", label: "Users & Roles", icon: <Shield className="w-4 h-4" /> },
        { id: "settings", label: "Website Settings", icon: <Settings className="w-4 h-4" /> },
      ],
    },
  ];

  const handleTabClick = (id: string) => {
    onSelectTab(id);
    if (isMobileOpen) {
      onCloseMobile();
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-[#21201E]/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 flex flex-col bg-white dark:bg-[#181716] border-r border-[#21201E]/8 dark:border-white/10 transition-all duration-300 ease-in-out ${
          isCollapsed ? "w-20" : "w-64"
        } ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-[#21201E]/8 dark:border-white/8 flex-shrink-0">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-[#A22C2A] flex items-center justify-center text-white flex-shrink-0 shadow-subtle">
              <span className="font-serif font-bold text-sm tracking-tighter">JV</span>
            </div>
            {!isCollapsed && (
              <div className="overflow-hidden">
                <h2 className="text-sm font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2] truncate">
                  Jeeva Vatsalya
                </h2>
                <div className="flex items-center gap-1.5 text-[10px] text-[#2D6A4F] dark:text-[#95D5B2] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2D6A4F] dark:bg-[#95D5B2] animate-pulse" />
                  <span>Operations Live</span>
                </div>
              </div>
            )}
          </div>

          {/* Desktop Collapse Toggle */}
          <button
            onClick={onToggleCollapse}
            className="hidden lg:flex p-1.5 rounded-lg text-[#8C8478] hover:text-[#1C1B19] hover:bg-[#21201E]/5 dark:text-[#B5AFA6] dark:hover:text-white dark:hover:bg-white/5 transition-colors"
            title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Navigation Items (Scrollable) */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {navSections.map((sec, idx) => (
            <div key={idx} className="space-y-1">
              {!isCollapsed && (
                <div className="px-3 pb-1.5 text-[10px] font-semibold tracking-wider uppercase text-[#8C8478] dark:text-[#7D776E]">
                  {sec.group}
                </div>
              )}
              {sec.items.map((item) => {
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150 select-none group relative ${
                      isActive
                        ? "bg-[#A22C2A]/10 text-[#A22C2A] dark:bg-[#A22C2A]/20 dark:text-[#F3CAC7] font-semibold"
                        : "text-[#5C564E] dark:text-[#B5AFA6] hover:bg-[#21201E]/5 dark:hover:bg-white/5 hover:text-[#1C1B19] dark:hover:text-white"
                    } ${isCollapsed ? "justify-center" : ""}`}
                    title={isCollapsed ? item.label : undefined}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-[#A22C2A]" />
                    )}
                    <span
                      className={`flex-shrink-0 transition-colors ${
                        isActive
                          ? "text-[#A22C2A] dark:text-[#F3CAC7]"
                          : "text-[#8C8478] group-hover:text-[#1C1B19] dark:text-[#7D776E] dark:group-hover:text-white"
                      }`}
                    >
                      {item.icon}
                    </span>
                    {!isCollapsed && (
                      <span className="flex-1 text-left truncate">{item.label}</span>
                    )}
                    {!isCollapsed && item.badge && (
                      <Badge variant={item.badgeVariant || "neutral"} size="sm">
                        {item.badge}
                      </Badge>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* User Profile & Logout Footnote */}
        <div className="p-3 border-t border-[#21201E]/8 dark:border-white/8 bg-[#FAF8F5]/80 dark:bg-[#1C1B19]/80 flex-shrink-0">
          <div
            className={`flex items-center gap-3 ${
              isCollapsed ? "justify-center" : "justify-between"
            }`}
          >
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="w-8 h-8 rounded-full bg-[#A22C2A]/15 text-[#A22C2A] dark:text-[#F3CAC7] font-semibold text-xs flex items-center justify-center flex-shrink-0">
                {currentUser?.name
                  ?.split(" ")
                  .map((n) => n[0])
                  .join("") || "AD"}
              </div>
              {!isCollapsed && (
                <div className="overflow-hidden">
                  <div className="text-xs font-semibold text-[#1C1B19] dark:text-[#F7F5F2] truncate">
                    {currentUser?.name || "Administrator"}
                  </div>
                  <div className="text-[10px] text-[#8C8478] dark:text-[#7D776E] capitalize truncate">
                    {currentUser?.role?.replace("-", " ") || "Super Admin"}
                  </div>
                </div>
              )}
            </div>

            {!isCollapsed && (
              <button
                onClick={logout}
                className="p-1.5 rounded-lg text-[#8C8478] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                title="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};
