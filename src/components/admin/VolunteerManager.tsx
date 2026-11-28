"use client";

import React, { useState } from "react";
import { useAdmin } from "@/lib/store";
import { VolunteerApplication } from "@/types";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input, Textarea } from "@/components/ui/Input";
import { Users, Phone, Mail, MapPin, CheckCircle2, XCircle, Search } from "lucide-react";

export const VolunteerManager: React.FC = () => {
  const { volunteers, updateVolunteerStatus } = useAdmin();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredVolunteers = volunteers.filter((v) => {
    if (statusFilter !== "all" && v.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = v.name.toLowerCase().includes(q);
      const matchLoc = v.location.toLowerCase().includes(q);
      if (!matchName && !matchLoc) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
            Volunteers &amp; Foster Care Network
          </h2>
          <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-0.5">
            Review citizen volunteer applications, assign shelter shifts, and screen temporary foster homes
          </p>
        </div>
      </div>

      {/* Filter and Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C8478]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by volunteer name or location in Hyderabad..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-white dark:bg-[#1C1B19] border border-[#21201E]/10 rounded-xl outline-none"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 text-xs bg-white dark:bg-[#1C1B19] border border-[#21201E]/10 rounded-xl outline-none"
        >
          <option value="all">All Applications ({volunteers.length})</option>
          <option value="new">New Applications</option>
          <option value="approved">Approved &amp; Onboarded</option>
          <option value="rejected">Declined</option>
        </select>
      </div>

      {/* Volunteers Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredVolunteers.map((vol) => (
          <div
            key={vol.id}
            className="p-5 rounded-2xl bg-white dark:bg-[#1C1B19] border border-[#21201E]/8 dark:border-white/10 shadow-subtle space-y-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-base text-[#1C1B19] dark:text-[#F7F5F2]">
                  {vol.name}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-[#8C8478] mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#A22C2A]" />
                  <span>{vol.location}</span>
                </div>
              </div>
              <Badge
                variant={
                  vol.status === "approved"
                    ? "heal"
                    : vol.status === "new"
                    ? "amber"
                    : "neutral"
                }
                size="sm"
              >
                {vol.status.toUpperCase()}
              </Badge>
            </div>

            <div className="space-y-1 text-xs">
              <div className="flex items-center gap-2 text-[#5C564E]">
                <Phone className="w-3.5 h-3.5" />
                <span>{vol.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-[#5C564E]">
                <Mail className="w-3.5 h-3.5" />
                <span>{vol.email}</span>
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-[#21201E]/6 text-xs">
              <span className="text-[10px] uppercase font-bold text-[#8C8478]">
                Areas of Interest:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {vol.areasOfInterest.map((area, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded-md bg-[#21201E]/5 text-[11px] font-medium"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="text-xs text-[#8C8478]">
              Availability: <strong>{vol.availability}</strong>
            </div>

            {vol.notes && (
              <p className="text-[11px] text-[#5C564E] italic bg-[#FAF8F5] dark:bg-white/5 p-2.5 rounded-xl border border-[#21201E]/6">
                &quot;{vol.notes}&quot;
              </p>
            )}

            {/* Actions */}
            <div className="pt-2 border-t border-[#21201E]/6 flex items-center justify-end gap-2">
              <Button
                variant="outline"
                size="xs"
                onClick={() => updateVolunteerStatus(vol.id, "rejected")}
              >
                Decline
              </Button>
              <Button
                variant="brand"
                size="xs"
                onClick={() => updateVolunteerStatus(vol.id, "approved")}
              >
                Approve &amp; Onboard
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
