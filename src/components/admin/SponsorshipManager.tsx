"use client";

import React, { useState } from "react";
import { useAdmin } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { HandHeart, Heart, Search, CheckCircle2, Calendar, ShieldCheck } from "lucide-react";

export const SponsorshipManager: React.FC = () => {
  const { animals, donations } = useAdmin();
  const [searchQuery, setSearchQuery] = useState("");

  // Animals with active sponsorship profiles
  const sponsoredAnimals = animals.filter((a) => a.sponsorshipInfo);

  const sponsorshipDonations = donations.filter((d) => d.purpose === "sponsorship");

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
            Virtual Adoption &amp; Sponsorship
          </h2>
          <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-0.5">
            Manage recurring virtual adoptions, specialized surgery funds, and One Day Meals sponsorships
          </p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-[#1C1B19] border border-[#21201E]/8 shadow-subtle">
          <span className="text-xs uppercase font-semibold text-[#8C8478]">
            Animals under Virtual Adoption
          </span>
          <div className="text-2xl font-bold text-[#A22C2A] mt-1">
            {sponsoredAnimals.length} Residents
          </div>
          <p className="text-[11px] text-[#5C564E] mt-1">
            Receiving regular monthly nourishment &amp; medical support
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#1C1B19] border border-[#21201E]/8 shadow-subtle">
          <span className="text-xs uppercase font-semibold text-[#8C8478]">
            Monthly Virtual Support Volume
          </span>
          <div className="text-2xl font-bold text-[#2D6A4F] mt-1">
            ₹68,400 / mo
          </div>
          <p className="text-[11px] text-[#5C564E] mt-1">
            Committed by 42 compassionate sponsors
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#1C1B19] border border-[#21201E]/8 shadow-subtle">
          <span className="text-xs uppercase font-semibold text-[#8C8478]">
            One Day Meals Bookings
          </span>
          <div className="text-2xl font-bold text-amber-700 mt-1">
            18 Days Reserved
          </div>
          <p className="text-[11px] text-[#5C564E] mt-1">
            Birthdays and memorial meals sponsored
          </p>
        </div>
      </div>

      {/* Active Resident Sponsorship Registry */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-[#1C1B19] dark:text-[#F7F5F2]">
          Resident Sponsorship Roster
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sponsoredAnimals.map((animal) => (
            <div
              key={animal.id}
              className="p-4 rounded-2xl bg-white dark:bg-[#1C1B19] border border-[#21201E]/8 shadow-subtle space-y-3 flex flex-col justify-between"
            >
              <div className="flex items-center gap-3">
                <img
                  src={animal.coverPhoto}
                  alt={animal.name}
                  className="w-12 h-12 rounded-xl object-cover border border-[#21201E]/10"
                />
                <div>
                  <h4 className="font-bold text-sm text-[#1C1B19] dark:text-[#F7F5F2]">
                    {animal.name}
                  </h4>
                  <div className="text-[11px] text-[#8C8478] capitalize">
                    {animal.species} • {animal.identifier}
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF8F5] dark:bg-white/5 border border-[#21201E]/6 space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[#5C564E]">Monthly Maintenance:</span>
                  <strong className="text-[#A22C2A]">
                    ₹{animal.sponsorshipInfo?.monthlyAmount.toLocaleString("en-IN")}/mo
                  </strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#5C564E]">Active Sponsors:</span>
                  <span className="font-bold text-[#2D6A4F]">
                    {animal.sponsorshipInfo?.currentSponsorsCount} Donors
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#21201E]/6 text-[11px]">
                <Badge variant={animal.sponsorshipInfo?.foodSponsorActive ? "heal" : "neutral"} size="sm">
                  Food: {animal.sponsorshipInfo?.foodSponsorActive ? "Sponsored" : "Seeking"}
                </Badge>
                <Badge variant={animal.sponsorshipInfo?.medicalSponsorActive ? "heal" : "neutral"} size="sm">
                  Medical: {animal.sponsorshipInfo?.medicalSponsorActive ? "Sponsored" : "Seeking"}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Sponsorship Ledger */}
      <div className="bg-white dark:bg-[#1C1B19] rounded-2xl border border-[#21201E]/8 overflow-hidden shadow-subtle">
        <div className="p-4 border-b border-[#21201E]/8">
          <h4 className="font-bold text-sm text-[#1C1B19] dark:text-[#F7F5F2]">
            Recent Sponsorship Payments
          </h4>
        </div>
        <div className="divide-y divide-[#21201E]/6 text-xs">
          {sponsorshipDonations.map((d) => (
            <div key={d.id} className="p-3.5 flex items-center justify-between hover:bg-[#FAF8F5]/60 transition-colors">
              <div>
                <div className="font-semibold text-sm text-[#1C1B19] dark:text-[#F7F5F2]">
                  {d.donorName}
                </div>
                <div className="text-[11px] text-[#8C8478]">
                  Sponsored: <strong>{d.animalName || "Sanctuary Resident"}</strong> • Receipt: {d.receiptNumber}
                </div>
              </div>
              <div className="text-right">
                <span className="font-bold text-sm text-[#2D6A4F]">
                  ₹{d.amount.toLocaleString("en-IN")}
                </span>
                <div className="text-[10px] text-[#8C8478]">
                  {new Date(d.createdAt).toLocaleDateString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
