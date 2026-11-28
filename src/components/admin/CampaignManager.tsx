"use client";

import React, { useState } from "react";
import { useAdmin } from "@/lib/store";
import { Campaign, CampaignCategory, CampaignStatus } from "@/types";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Tabs } from "@/components/ui/Tabs";
import { ConfirmationDialog } from "@/components/ui/ConfirmationDialog";
import { CreateCampaignModal } from "./CreateCampaignModal";
import { CampaignRegistrationsModal } from "./CampaignRegistrationsModal";
import {
  Megaphone,
  Plus,
  Crown,
  Eye,
  EyeOff,
  Sparkles,
  Users,
  Calendar,
  MapPin,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from "lucide-react";

export const CampaignManager: React.FC = () => {
  const {
    campaigns,
    updateCampaign,
    setHeroCampaign,
    deleteCampaign,
  } = useAdmin();

  const [activeSubsection, setActiveSubsection] = useState("all");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Registrations modal state
  const [registrationCampaign, setRegistrationCampaign] = useState<Campaign | null>(null);

  // Main Hero Campaign Replacement Confirmation State
  const [candidateHeroCampaign, setCandidateHeroCampaign] = useState<Campaign | null>(null);
  const [deleteCandidate, setDeleteCandidate] = useState<Campaign | null>(null);

  const currentHero = campaigns.find((c) => c.isHeroCampaign);

  const subsections = [
    { id: "all", label: "All Campaigns", badge: campaigns.length },
    {
      id: "active",
      label: "Active Campaigns",
      badge: campaigns.filter((c) => c.status === "active").length,
    },
    {
      id: "upcoming",
      label: "Upcoming Drives",
      badge: campaigns.filter((c) => c.status === "upcoming").length,
    },
    {
      id: "past",
      label: "Past / Completed",
      badge: campaigns.filter((c) => c.status === "completed").length,
    },
    {
      id: "drafts",
      label: "Drafts",
      badge: campaigns.filter((c) => c.status === "draft").length,
    },
  ];

  const filteredCampaigns = campaigns.filter((campaign) => {
    if (activeSubsection === "active" && campaign.status !== "active") return false;
    if (activeSubsection === "upcoming" && campaign.status !== "upcoming") return false;
    if (activeSubsection === "past" && campaign.status !== "completed") return false;
    if (activeSubsection === "drafts" && campaign.status !== "draft") return false;
    return true;
  });

  const handleHeroSelectionRequest = (campaign: Campaign) => {
    if (campaign.isHeroCampaign) return; // Already hero
    if (currentHero && currentHero.id !== campaign.id) {
      // Must prompt with confirmation dialog
      setCandidateHeroCampaign(campaign);
    } else {
      setHeroCampaign(campaign.id);
    }
  };

  const confirmHeroReplacement = () => {
    if (candidateHeroCampaign) {
      setHeroCampaign(candidateHeroCampaign.id);
      setCandidateHeroCampaign(null);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Top Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
            Campaign Management
          </h2>
          <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-0.5">
            Manage public initiatives, volunteer registrations, and hero homepage spotlights
          </p>
        </div>

        <Button
          variant="brand"
          size="sm"
          onClick={() => setIsCreateModalOpen(true)}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Create Campaign
        </Button>
      </div>

      {/* Hero Campaign Indicator Callout */}
      {currentHero && (
        <div className="p-4 rounded-2xl bg-[#A22C2A]/10 border border-[#A22C2A]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#A22C2A] text-white flex items-center justify-center flex-shrink-0 shadow-subtle">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#A22C2A]">
                  Active Main Hero Campaign
                </span>
                <Badge variant="brand" size="sm">
                  1 of 1 Max
                </Badge>
              </div>
              <h4 className="text-sm font-semibold text-[#1C1B19] dark:text-[#F7F5F2] mt-0.5">
                {currentHero.title}
              </h4>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <Button
              variant="outline"
              size="xs"
              onClick={() => setRegistrationCampaign(currentHero)}
              leftIcon={<Users className="w-3.5 h-3.5" />}
            >
              {currentHero.currentParticipants} Registrations
            </Button>
          </div>
        </div>
      )}

      {/* Subsections Navigation Tabs */}
      <Tabs
        tabs={subsections}
        activeTab={activeSubsection}
        onChange={setActiveSubsection}
        variant="segmented"
        className="w-full overflow-x-auto no-scrollbar"
      />

      {/* Campaigns Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredCampaigns.map((camp) => (
          <div
            key={camp.id}
            className={`rounded-2xl border bg-white dark:bg-[#1C1B19] shadow-subtle overflow-hidden flex flex-col justify-between transition-all duration-200 ${
              camp.isHeroCampaign
                ? "border-[#A22C2A]/40 ring-2 ring-[#A22C2A]/15"
                : "border-[#21201E]/8 dark:border-white/10"
            }`}
          >
            {/* Image Banner */}
            <div className="relative aspect-[16/8] bg-[#21201E]/10 overflow-hidden">
              <img
                src={camp.coverImage}
                alt={camp.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                {camp.isHeroCampaign && (
                  <Badge variant="brand" size="sm">
                    <Crown className="w-3 h-3 inline mr-1" />
                    Main Hero Spotlight
                  </Badge>
                )}
                {camp.isFeatured && !camp.isHeroCampaign && (
                  <Badge variant="obsidian" size="sm">
                    Featured
                  </Badge>
                )}
                <Badge
                  variant={
                    camp.status === "active"
                      ? "heal"
                      : camp.status === "upcoming"
                      ? "azure"
                      : "neutral"
                  }
                  size="sm"
                  dot
                >
                  {camp.status.toUpperCase()}
                </Badge>
              </div>

              {camp.registrationEnabled && (
                <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-white text-xs flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  <span>
                    {camp.currentParticipants}
                    {camp.maxParticipants ? ` / ${camp.maxParticipants}` : ""}{" "}
                    Enrolled
                  </span>
                </div>
              )}
            </div>

            {/* Content Details */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#A22C2A]">
                  {camp.category.replace("-", " ")}
                </div>
                <h3 className="text-base font-bold text-[#1C1B19] dark:text-[#F7F5F2] leading-snug">
                  {camp.title}
                </h3>
                <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] line-clamp-2 leading-relaxed">
                  {camp.description}
                </p>

                <div className="pt-2 text-xs text-[#8C8478] space-y-1">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#A22C2A] flex-shrink-0" />
                    <span className="truncate">{camp.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>
                      {camp.startDate} to {camp.endDate}
                    </span>
                  </div>
                </div>
              </div>

              {/* Visibility Controls Bar (Independent Toggles) */}
              <div className="pt-3 border-t border-[#21201E]/6 dark:border-white/6 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#5C564E] dark:text-[#B5AFA6]">
                    Homepage Spotlight Controls:
                  </span>
                  <div className="flex items-center gap-2">
                    {/* Hero Designation Action */}
                    {camp.isHeroCampaign ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#A22C2A]">
                        <Crown className="w-3.5 h-3.5" /> Active Hero
                      </span>
                    ) : (
                      <button
                        onClick={() => handleHeroSelectionRequest(camp)}
                        className="text-[11px] font-medium text-[#5C564E] hover:text-[#A22C2A] hover:underline flex items-center gap-1"
                        title="Designate as sole hero campaign"
                      >
                        <Crown className="w-3 h-3" /> Set as Main Hero
                      </button>
                    )}

                    {/* Show/Hide Homepage */}
                    <button
                      onClick={() =>
                        updateCampaign(camp.id, {
                          showOnHomepage: !camp.showOnHomepage,
                        })
                      }
                      className={`text-[11px] px-2 py-0.5 rounded-md border transition-colors ${
                        camp.showOnHomepage
                          ? "bg-emerald-500/10 text-emerald-700 border-emerald-500/20"
                          : "bg-gray-100 text-gray-600 border-gray-200"
                      }`}
                    >
                      {camp.showOnHomepage ? "Homepage Visible" : "Hidden from Home"}
                    </button>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="flex items-center justify-between gap-2 pt-1">
                  {camp.registrationEnabled && (
                    <Button
                      variant="outline"
                      size="xs"
                      onClick={() => setRegistrationCampaign(camp)}
                      leftIcon={<Users className="w-3.5 h-3.5 text-blue-600" />}
                    >
                      Registrations ({camp.registrations.length})
                    </Button>
                  )}

                  <div className="flex items-center gap-1 ml-auto">
                    {/* Status lifecycle switcher */}
                    <select
                      value={camp.status}
                      onChange={(e) =>
                        updateCampaign(camp.id, {
                          status: e.target.value as CampaignStatus,
                        })
                      }
                      className="px-2 py-1 text-[11px] bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/10 rounded-lg outline-none"
                    >
                      <option value="upcoming">Upcoming</option>
                      <option value="active">Active</option>
                      <option value="completed">Completed</option>
                      <option value="draft">Draft</option>
                    </select>

                    <button
                      onClick={() => setDeleteCandidate(camp)}
                      className="p-1.5 rounded-lg text-[#8C8478] hover:text-red-600"
                      title="Delete Campaign"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Campaign Modal */}
      <CreateCampaignModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />

      {/* Campaign Registrations Modal */}
      <CampaignRegistrationsModal
        campaign={registrationCampaign}
        isOpen={!!registrationCampaign}
        onClose={() => setRegistrationCampaign(null)}
      />

      {/* Main Hero Campaign Replacement Confirmation Dialog */}
      {candidateHeroCampaign && currentHero && (
        <ConfirmationDialog
          isOpen={!!candidateHeroCampaign}
          onClose={() => setCandidateHeroCampaign(null)}
          onConfirm={confirmHeroReplacement}
          title="Replace Main Hero Campaign?"
          description={`Only ONE campaign can hold the Main Hero position at a time. Currently, "${currentHero.title}" is featured in the primary hero spot. Designating "${candidateHeroCampaign.title}" will automatically replace it. Proceed with replacement?`}
          confirmLabel="Replace Hero Campaign"
          variant="brand"
        />
      )}

      {/* Delete Campaign Confirmation Dialog */}
      {deleteCandidate && (
        <ConfirmationDialog
          isOpen={!!deleteCandidate}
          onClose={() => setDeleteCandidate(null)}
          onConfirm={() => deleteCampaign(deleteCandidate.id)}
          title={`Delete Campaign: ${deleteCandidate.title}?`}
          description="Are you sure you want to remove this campaign? Associated volunteer registration records and past event archives will be removed."
          confirmLabel="Delete Campaign"
          variant="danger"
        />
      )}
    </div>
  );
};
