"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Heart,
  Menu,
  X,
  ChevronDown,
  Shield,
  Phone,
  Sparkles,
  PawPrint,
  Megaphone,
  HandHeart,
  Users,
  Compass,
} from "lucide-react";
import { useAdmin } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export interface PublicHeaderProps {
  onOpenDonateModal: (purpose?: string, animalId?: string, animalName?: string) => void;
  onOpenRescueModal: () => void;
  onScrollToSection: (sectionId: string) => void;
  onOpenAdminPortal: () => void;
}

export const PublicHeader: React.FC<PublicHeaderProps> = ({
  onOpenDonateModal,
  onOpenRescueModal,
  onScrollToSection,
  onOpenAdminPortal,
}) => {
  const { settings, animals, campaigns } = useAdmin();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    onScrollToSection(sectionId);
    setMobileMenuOpen(false);
    setActiveMegaMenu(null);
  };

  return (
    <>
      {/* Optional Emergency Alert Broadcast Top Banner */}
      {settings.emergencyAlertBanner.enabled && (
        <div className="bg-[#A22C2A] text-white text-xs py-2 px-4 text-center font-medium flex items-center justify-center gap-2 relative z-50">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span>{settings.emergencyAlertBanner.message}</span>
        </div>
      )}

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "glass-header shadow-subtle py-3"
            : "bg-[#FAF8F5]/90 backdrop-blur-md py-4 border-b border-[#21201E]/6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Brand Wordmark */}
          <button
            onClick={() => handleNavClick("hero")}
            className="flex items-center gap-3 text-left group"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#A22C2A] text-white flex items-center justify-center shadow-subtle group-hover:scale-105 transition-transform flex-shrink-0">
              <span className="font-serif font-bold text-lg tracking-tighter">JV</span>
            </div>
            <div>
              <div className="font-serif font-bold text-lg sm:text-xl tracking-tight text-[#1C1B19] dark:text-[#F7F5F2] leading-none">
                Jeeva Vatsalya
              </div>
              <div className="text-[10px] uppercase font-semibold tracking-wider text-[#A22C2A] mt-0.5">
                Rescue &amp; Rehabilitation Centre
              </div>
            </div>
          </button>

          {/* Desktop Navigation Links with Mega Menus */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-xs font-medium text-[#4A453E] dark:text-[#DFDAD3]">
            <button
              onClick={() => handleNavClick("hero")}
              className="px-3 py-2 rounded-xl hover:text-[#A22C2A] hover:bg-[#21201E]/5 transition-colors"
            >
              Home
            </button>

            {/* Our Animals Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMegaMenu("animals")}
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <button
                onClick={() => handleNavClick("animals")}
                className="flex items-center gap-1 px-3 py-2 rounded-xl hover:text-[#A22C2A] hover:bg-[#21201E]/5 transition-colors"
              >
                <span>Our Animals</span>
                <ChevronDown className="w-3 h-3 text-[#8C8478]" />
              </button>

              {activeMegaMenu === "animals" && (
                <div className="absolute top-full left-0 w-80 p-3 bg-white dark:bg-[#1C1B19] rounded-2xl shadow-elevated border border-[#21201E]/10 animate-slide-up z-50 space-y-1">
                  <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#A22C2A]">
                    Resident Sanctuary Census
                  </div>
                  {[
                    { label: "Available for Adoption", desc: "Healthy, vetted pups & cats ready for homes", count: "3 Ready" },
                    { label: "Under Treatment (ICU)", desc: "Orthopedic & emergency trauma care", count: "21 in care" },
                    { label: "Recovering & Rehab", desc: "Hydrotherapy & physical rehabilitation", count: "14 active" },
                    { label: "Currently Sheltered", desc: "Long-term sanctuary horses, cattle & dogs", count: "147 residents" },
                    { label: "Happy Adopted Stories", desc: "Lives transformed in forever families", count: "421 adopted" },
                  ].map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleNavClick("animals")}
                      className="w-full flex items-start justify-between p-2 rounded-xl hover:bg-[#FAF8F5] dark:hover:bg-white/5 text-left transition-colors"
                    >
                      <div>
                        <div className="font-semibold text-xs text-[#1C1B19] dark:text-[#F7F5F2]">
                          {item.label}
                        </div>
                        <div className="text-[10px] text-[#8C8478]">{item.desc}</div>
                      </div>
                      <span className="text-[10px] font-medium text-[#2D6A4F] px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/40">
                        {item.count}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Our Campaigns Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMegaMenu("campaigns")}
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <button
                onClick={() => handleNavClick("campaigns")}
                className="flex items-center gap-1 px-3 py-2 rounded-xl hover:text-[#A22C2A] hover:bg-[#21201E]/5 transition-colors"
              >
                <span>Campaigns</span>
                <ChevronDown className="w-3 h-3 text-[#8C8478]" />
              </button>

              {activeMegaMenu === "campaigns" && (
                <div className="absolute top-full left-0 w-80 p-3 bg-white dark:bg-[#1C1B19] rounded-2xl shadow-elevated border border-[#21201E]/10 animate-slide-up z-50 space-y-1">
                  <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#A22C2A]">
                    Active Hyderabad Field Drives
                  </div>
                  {[
                    { label: "Operation Jeeva Sanjeevani", desc: "Summer water bowls across Miyapur & Bachupally", badge: "Hero Drive" },
                    { label: "Anti-Rabies Mega Vaccination", desc: "Targeting 1,000 community dogs with ear-notching", badge: "Upcoming" },
                    { label: "Paws in the Park Adoption Festival", desc: "Family adoption weekend at Bachupally Sanctuary", badge: "Dec 2026" },
                  ].map((c, i) => (
                    <button
                      key={i}
                      onClick={() => handleNavClick("campaigns")}
                      className="w-full flex items-start justify-between p-2 rounded-xl hover:bg-[#FAF8F5] dark:hover:bg-white/5 text-left transition-colors"
                    >
                      <div>
                        <div className="font-semibold text-xs text-[#1C1B19] dark:text-[#F7F5F2]">
                          {c.label}
                        </div>
                        <div className="text-[10px] text-[#8C8478] line-clamp-1">{c.desc}</div>
                      </div>
                      <Badge variant="brand" size="sm">
                        {c.badge}
                      </Badge>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => handleNavClick("initiatives")}
              className="px-3 py-2 rounded-xl hover:text-[#A22C2A] hover:bg-[#21201E]/5 transition-colors"
            >
              Initiatives
            </button>

            <button
              onClick={() => handleNavClick("reels")}
              className="px-3 py-2 rounded-xl hover:text-[#A22C2A] hover:bg-[#21201E]/5 transition-colors flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3 text-[#A22C2A]" />
              <span>Life at Center</span>
            </button>

            <button
              onClick={() => handleNavClick("get-involved")}
              className="px-3 py-2 rounded-xl hover:text-[#A22C2A] hover:bg-[#21201E]/5 transition-colors"
            >
              Get Involved
            </button>

            <button
              onClick={() => handleNavClick("about")}
              className="px-3 py-2 rounded-xl hover:text-[#A22C2A] hover:bg-[#21201E]/5 transition-colors"
            >
              About
            </button>

            <button
              onClick={() => handleNavClick("contact")}
              className="px-3 py-2 rounded-xl hover:text-[#A22C2A] hover:bg-[#21201E]/5 transition-colors"
            >
              Contact
            </button>
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2.5">
            {/* Admin Portal Shortcut Button */}
            <button
              onClick={onOpenAdminPortal}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border border-[#21201E]/12 hover:border-[#A22C2A]/40 bg-[#FAF8F5] dark:bg-white/5 text-[#5C564E] hover:text-[#A22C2A] transition-all"
              title="Open Operations Dashboard"
            >
              <Shield className="w-3.5 h-3.5 text-[#A22C2A]" />
              <span>Admin Hub</span>
            </button>

            {/* Prominent DONATE Button */}
            <Button
              variant="brand"
              size="sm"
              onClick={() => onOpenDonateModal()}
              leftIcon={<Heart className="w-3.5 h-3.5 fill-current" />}
              className="shadow-glow"
            >
              Donate Now
            </Button>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-[#5C564E] hover:text-[#1C1B19] hover:bg-[#21201E]/5 transition-colors"
              aria-label="Open mobile navigation"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col bg-white dark:bg-[#131211] animate-slide-up">
          {/* Mobile Top Bar */}
          <div className="p-4 border-b border-[#21201E]/8 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#A22C2A] text-white flex items-center justify-center font-serif font-bold text-sm">
                JV
              </div>
              <span className="font-bold text-sm text-[#1C1B19]">Jeeva Vatsalya</span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-[#8C8478] hover:text-[#1C1B19]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Menu Links */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-sm font-semibold">
            <button
              onClick={() => handleNavClick("hero")}
              className="w-full text-left p-3 rounded-xl hover:bg-[#FAF8F5] text-[#1C1B19]"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick("impact")}
              className="w-full text-left p-3 rounded-xl hover:bg-[#FAF8F5] text-[#1C1B19]"
            >
              Our Impact
            </button>
            <button
              onClick={() => handleNavClick("animals")}
              className="w-full text-left p-3 rounded-xl hover:bg-[#FAF8F5] text-[#1C1B19]"
            >
              Our Animals ({animals.length})
            </button>
            <button
              onClick={() => handleNavClick("rescue-stories")}
              className="w-full text-left p-3 rounded-xl hover:bg-[#FAF8F5] text-[#1C1B19]"
            >
              Rescue Stories &amp; Recovery
            </button>
            <button
              onClick={() => handleNavClick("campaigns")}
              className="w-full text-left p-3 rounded-xl hover:bg-[#FAF8F5] text-[#1C1B19]"
            >
              Campaigns &amp; Ground Drives
            </button>
            <button
              onClick={() => handleNavClick("initiatives")}
              className="w-full text-left p-3 rounded-xl hover:bg-[#FAF8F5] text-[#1C1B19]"
            >
              Initiatives &amp; Wishlist
            </button>
            <button
              onClick={() => handleNavClick("reels")}
              className="w-full text-left p-3 rounded-xl hover:bg-[#FAF8F5] text-[#1C1B19]"
            >
              Life at Center (Reels)
            </button>
            <button
              onClick={() => handleNavClick("get-involved")}
              className="w-full text-left p-3 rounded-xl hover:bg-[#FAF8F5] text-[#1C1B19]"
            >
              Volunteer &amp; Foster
            </button>
            <button
              onClick={() => handleNavClick("about")}
              className="w-full text-left p-3 rounded-xl hover:bg-[#FAF8F5] text-[#1C1B19]"
            >
              About Sanctuary &amp; Vets
            </button>
            <button
              onClick={() => handleNavClick("contact")}
              className="w-full text-left p-3 rounded-xl hover:bg-[#FAF8F5] text-[#1C1B19]"
            >
              Contact &amp; Emergency Location
            </button>
          </div>

          {/* Mobile Footer CTAs */}
          <div className="p-4 border-t border-[#21201E]/8 space-y-2 bg-[#FAF8F5]">
            <Button
              variant="brand"
              size="lg"
              className="w-full"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDonateModal();
              }}
            >
              Donate via Razorpay
            </Button>
            <Button
              variant="outline"
              size="md"
              className="w-full"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdminPortal();
              }}
            >
              Open Admin Hub
            </Button>
          </div>
        </div>
      )}
    </>
  );
};
