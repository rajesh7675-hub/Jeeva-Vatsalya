"use client";

import React, { useState } from "react";
import { useAdmin } from "@/lib/store";
import { AdminLogin } from "./AdminLogin";
import { AdminSidebar } from "./AdminSidebar";
import { AdminHeader } from "./AdminHeader";
import { QuickActionsModal } from "./QuickActionsModal";
import { GlobalSearchModal } from "./GlobalSearchModal";
import { DashboardOverview } from "./DashboardOverview";
import { AnimalManager } from "./AnimalManager";
import { CampaignManager } from "./CampaignManager";
import { HomepageStudio } from "./HomepageStudio";
import { PageManager } from "./PageManager";
import { MediaLibrary } from "./MediaLibrary";
import { DonationDashboard } from "./DonationDashboard";
import { AdoptionManager } from "./AdoptionManager";
import { SponsorshipManager } from "./SponsorshipManager";
import { VolunteerManager } from "./VolunteerManager";
import { EnquiryManager } from "./EnquiryManager";
import { RoleManager } from "./RoleManager";
import { SettingsManager } from "./SettingsManager";
import { Toast } from "@/components/ui/Toast";

export const AdminShell: React.FC = () => {
  const { currentUser } = useAdmin();

  // Active tab navigation
  const [currentTab, setCurrentTab] = useState("dashboard");

  // Sidebar collapse & mobile drawer
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Modals
  const [isQuickActionOpen, setIsQuickActionOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // If not authenticated, render Login Screen
  if (!currentUser) {
    return <AdminLogin />;
  }

  const handleSelectQuickAction = (actionKey: string) => {
    switch (actionKey) {
      case "add-animal":
        setCurrentTab("animals");
        break;
      case "create-campaign":
        setCurrentTab("campaigns");
        break;
      case "homepage-studio":
        setCurrentTab("homepage");
        break;
      case "upload-media":
        setCurrentTab("media");
        break;
      case "record-donation":
        setCurrentTab("donations");
        break;
      case "review-adoptions":
        setCurrentTab("adoptions");
        break;
      default:
        break;
    }
  };

  const handleNavigateFromSearch = (tab: string, meta?: any) => {
    setCurrentTab(tab);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#131211] text-[#1C1B19] dark:text-[#F7F5F2] flex">
      {/* Sidebar Navigation */}
      <AdminSidebar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        isCollapsed={isCollapsed}
        onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
      />

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
          isCollapsed ? "lg:pl-20" : "lg:pl-64"
        }`}
      >
        {/* Header Bar */}
        <AdminHeader
          currentTab={currentTab}
          onOpenMobileNav={() => setIsMobileOpen(true)}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenQuickAction={() => setIsQuickActionOpen(true)}
        />

        {/* Dynamic View Canvas */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {currentTab === "dashboard" && (
            <DashboardOverview
              onNavigateTab={(tab) => setCurrentTab(tab)}
              onOpenQuickAction={() => setIsQuickActionOpen(true)}
            />
          )}
          {currentTab === "animals" && <AnimalManager />}
          {currentTab === "campaigns" && <CampaignManager />}
          {currentTab === "homepage" && <HomepageStudio />}
          {currentTab === "pages" && <PageManager />}
          {currentTab === "media" && <MediaLibrary />}
          {currentTab === "donations" && <DonationDashboard />}
          {currentTab === "adoptions" && <AdoptionManager />}
          {currentTab === "sponsorships" && <SponsorshipManager />}
          {currentTab === "volunteers" && <VolunteerManager />}
          {currentTab === "enquiries" && <EnquiryManager />}
          {currentTab === "roles" && <RoleManager />}
          {currentTab === "settings" && <SettingsManager />}
        </main>
      </div>

      {/* Global Modals */}
      <QuickActionsModal
        isOpen={isQuickActionOpen}
        onClose={() => setIsQuickActionOpen(false)}
        onSelectAction={handleSelectQuickAction}
      />

      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigateTab={handleNavigateFromSearch}
      />

      {/* System Toast Alerts */}
      <Toast />
    </div>
  );
};
