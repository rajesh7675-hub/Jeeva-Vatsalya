"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useAdmin } from "@/lib/store";
import { Campaign } from "@/types";
import { Users, Download, Search, Check, X, Phone, Mail } from "lucide-react";

export interface CampaignRegistrationsModalProps {
  campaign: Campaign | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CampaignRegistrationsModal: React.FC<CampaignRegistrationsModalProps> = ({
  campaign,
  isOpen,
  onClose,
}) => {
  const { updateRegistrationStatus, showToast } = useAdmin();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  if (!campaign) return null;

  const registrations = campaign.registrations || [];

  const filteredRegistrations = registrations.filter((reg) => {
    if (statusFilter !== "all" && reg.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = reg.fullName.toLowerCase().includes(q);
      const matchEmail = reg.email.toLowerCase().includes(q);
      const matchPhone = reg.mobileNumber.includes(q);
      if (!matchName && !matchEmail && !matchPhone) return false;
    }
    return true;
  });

  const totalParticipants = registrations.reduce(
    (acc, r) => acc + (r.numberOfParticipants || 1),
    0
  );

  const exportCSV = () => {
    const headers = "ID,Name,Mobile,Email,Participants,Status,Registered At\n";
    const rows = registrations
      .map(
        (r) =>
          `"${r.id}","${r.fullName}","${r.mobileNumber}","${r.email}",${r.numberOfParticipants},"${r.status}","${r.registeredAt}"`
      )
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${campaign.slug}-registrations.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Registrations roster exported as CSV", "success");
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2">
          <span>Registrations: {campaign.title}</span>
        </div>
      }
      description={`Total Enrolled Participants: ${totalParticipants} / ${
        campaign.maxParticipants || "Unlimited"
      }`}
      size="xl"
    >
      <div className="space-y-4 pt-2">
        {/* Top summary & Export */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-2xl bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/10">
          <div className="flex items-center gap-2">
            <Badge variant="heal" size="sm">
              {registrations.length} Registrations
            </Badge>
            <Badge variant="brand" size="sm">
              {totalParticipants} Headcount
            </Badge>
            {campaign.maxParticipants && (
              <span className="text-xs text-[#5C564E] dark:text-[#B5AFA6]">
                Cap: {Math.round((totalParticipants / campaign.maxParticipants) * 100)}% filled
              </span>
            )}
          </div>

          <Button
            variant="outline"
            size="xs"
            onClick={exportCSV}
            leftIcon={<Download className="w-3.5 h-3.5" />}
          >
            Export CSV
          </Button>
        </div>

        {/* Filter & Search */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8478]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by participant name, phone, or email..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-white dark:bg-[#1C1B19] border border-[#21201E]/12 dark:border-white/10 rounded-xl outline-none"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-white dark:bg-[#1C1B19] border border-[#21201E]/12 dark:border-white/10 rounded-xl outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="confirmed">Confirmed</option>
            <option value="attended">Attended</option>
            <option value="pending">Pending</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {/* Registrations Roster Table */}
        {filteredRegistrations.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#8C8478] border border-dashed border-[#21201E]/15 rounded-2xl">
            No participant registrations matching current criteria.
          </div>
        ) : (
          <div className="border border-[#21201E]/10 dark:border-white/10 rounded-2xl overflow-hidden max-h-[50vh] overflow-y-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF8F5] dark:bg-[#242220] border-b border-[#21201E]/8 text-[#5C564E] text-[10px] uppercase font-semibold">
                <tr>
                  <th className="py-2.5 px-3">Participant</th>
                  <th className="py-2.5 px-3">Contact</th>
                  <th className="py-2.5 px-3">Count</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Attendance Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#21201E]/6">
                {filteredRegistrations.map((reg) => (
                  <tr key={reg.id} className="hover:bg-[#FAF8F5]/60 transition-colors">
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-[#1C1B19] dark:text-[#F7F5F2]">
                        {reg.fullName}
                      </div>
                      {reg.optionalMessage && (
                        <div className="text-[10px] text-[#8C8478] italic line-clamp-1">
                          &quot;{reg.optionalMessage}&quot;
                        </div>
                      )}
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="text-[11px] text-[#1C1B19] dark:text-[#F7F5F2]">
                        {reg.mobileNumber}
                      </div>
                      <div className="text-[10px] text-[#8C8478]">{reg.email}</div>
                    </td>
                    <td className="py-2.5 px-3 font-semibold">
                      {reg.numberOfParticipants || 1}
                    </td>
                    <td className="py-2.5 px-3">
                      <Badge
                        variant={
                          reg.status === "attended"
                            ? "heal"
                            : reg.status === "confirmed"
                            ? "azure"
                            : "neutral"
                        }
                        size="sm"
                      >
                        {reg.status.toUpperCase()}
                      </Badge>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() =>
                            updateRegistrationStatus(campaign.id, reg.id, "attended")
                          }
                          className="px-2 py-1 rounded-md text-[10px] font-semibold bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20"
                          title="Mark attended"
                        >
                          Mark Present
                        </button>
                        <button
                          onClick={() =>
                            updateRegistrationStatus(campaign.id, reg.id, "confirmed")
                          }
                          className="px-2 py-1 rounded-md text-[10px] font-semibold bg-blue-500/10 text-blue-700 hover:bg-blue-500/20"
                        >
                          Confirm
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Modal>
  );
};
