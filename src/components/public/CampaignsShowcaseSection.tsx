"use client";

import React from "react";
import { useAdmin } from "@/lib/store";
import { Campaign } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Megaphone,
  Calendar,
  MapPin,
  Users,
  CheckCircle2,
  Crown,
  ArrowRight,
} from "lucide-react";

export interface CampaignsShowcaseSectionProps {
  onRegisterCampaign: (campaign: Campaign) => void;
}

export const CampaignsShowcaseSection: React.FC<CampaignsShowcaseSectionProps> = ({
  onRegisterCampaign,
}) => {
  const { campaigns } = useAdmin();

  // Find the explicitly designated Main Hero Campaign from admin
  const heroCampaign = campaigns.find((c) => c.isHeroCampaign) || campaigns[0];
  const otherCampaigns = campaigns.filter(
    (c) => c.id !== heroCampaign?.id && c.showOnHomepage && c.status !== "draft"
  );

  return (
    <section id="campaigns" className="py-24 bg-white dark:bg-[#181716] border-y border-[#21201E]/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A22C2A] mb-2">
              <Megaphone className="w-4 h-4" />
              <span>Ground Initiatives Across Hyderabad</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
              Active Campaigns &amp; Animal Welfare Drives.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#5C564E] dark:text-[#B5AFA6] max-w-md leading-relaxed">
            From citywide water bowl placements in scorching summer to mega anti-rabies vaccination routes, our team drives on-ground compassion across Hyderabad.
          </p>
        </div>

        {/* 1. MAIN HERO CAMPAIGN SPOTLIGHT (Large Editorial Card) */}
        {heroCampaign && (
          <div className="relative rounded-3xl overflow-hidden bg-[#FAF8F5] dark:bg-[#131211] border-2 border-[#A22C2A]/30 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Left Cover Media */}
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto overflow-hidden bg-[#21201E]">
              <img
                src={heroCampaign.coverImage}
                alt={heroCampaign.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/30" />
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <Badge variant="brand" size="sm">
                  <Crown className="w-3 h-3 inline mr-1" />
                  Primary Hero Initiative
                </Badge>
                <Badge variant="heal" size="sm" dot>
                  {heroCampaign.status.toUpperCase()}
                </Badge>
              </div>

              {heroCampaign.registrationEnabled && (
                <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-xl bg-black/75 backdrop-blur-md text-white text-xs flex items-center gap-2">
                  <Users className="w-4 h-4 text-emerald-400" />
                  <span>
                    <strong>{heroCampaign.currentParticipants}</strong> Enrolled Volunteers
                  </span>
                </div>
              )}
            </div>

            {/* Right Editorial Details */}
            <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#A22C2A]">
                  {heroCampaign.category.replace("-", " ")}
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1C1B19] dark:text-[#F7F5F2] leading-tight">
                  {heroCampaign.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5C564E] dark:text-[#B5AFA6] leading-relaxed">
                  {heroCampaign.description}
                </p>

                {/* Objectives Checklist */}
                {heroCampaign.objectives && heroCampaign.objectives.length > 0 && (
                  <div className="space-y-1.5 pt-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C8478]">
                      Drive Milestones:
                    </span>
                    {heroCampaign.objectives.slice(0, 3).map((obj, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 text-xs text-[#1C1B19] dark:text-[#F7F5F2]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2D6A4F] flex-shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Schedule, Location & CTA */}
              <div className="space-y-4 pt-4 border-t border-[#21201E]/10">
                <div className="space-y-1.5 text-xs text-[#8C8478]">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#A22C2A] flex-shrink-0" />
                    <span className="truncate">{heroCampaign.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-[#A22C2A] flex-shrink-0" />
                    <span>
                      {heroCampaign.startDate} to {heroCampaign.endDate}
                    </span>
                  </div>
                </div>

                {heroCampaign.registrationEnabled && (
                  <Button
                    variant="brand"
                    size="md"
                    className="w-full"
                    onClick={() => onRegisterCampaign(heroCampaign)}
                    leftIcon={<Users className="w-4 h-4" />}
                  >
                    Join Campaign as Volunteer
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 2. OTHER ACTIVE & UPCOMING DRIVES GRID */}
        {otherCampaigns.length > 0 && (
          <div className="space-y-4 pt-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#8C8478]">
              Upcoming Community Outreach &amp; Medical Camps
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherCampaigns.map((camp) => (
                <div
                  key={camp.id}
                  className="bg-[#FAF8F5] dark:bg-[#131211] rounded-2xl border border-[#21201E]/8 overflow-hidden shadow-subtle hover:shadow-card transition-all flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/9] bg-[#21201E] overflow-hidden">
                    <img
                      src={camp.coverImage}
                      alt={camp.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge variant="neutral" size="sm">
                        {camp.category.replace("-", " ")}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h4 className="text-base font-bold font-serif text-[#1C1B19] dark:text-[#F7F5F2] line-clamp-1">
                        {camp.title}
                      </h4>
                      <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] line-clamp-2 leading-relaxed">
                        {camp.description}
                      </p>
                      <div className="text-[11px] text-[#8C8478] space-y-1 pt-1">
                        <div className="truncate">📍 {camp.location}</div>
                        <div>📅 {camp.startDate}</div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#21201E]/6 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#2D6A4F]">
                        {camp.currentParticipants} Volunteers
                      </span>
                      {camp.registrationEnabled && (
                        <button
                          onClick={() => onRegisterCampaign(camp)}
                          className="text-xs font-bold text-[#A22C2A] hover:underline flex items-center gap-1"
                        >
                          Register <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
