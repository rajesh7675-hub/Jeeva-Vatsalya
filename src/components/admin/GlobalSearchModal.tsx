"use client";

import React, { useState, useEffect } from "react";
import { Search, PawPrint, Megaphone, CreditCard, FileText, ArrowRight, X } from "lucide-react";
import { useAdmin } from "@/lib/store";

export interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab: (tab: string, meta?: any) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onNavigateTab,
}) => {
  const { animals, campaigns, donations, pages, enquiries } = useAdmin();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else setQuery("");
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();

  const filteredAnimals = q
    ? animals.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.identifier.toLowerCase().includes(q) ||
          a.breed.toLowerCase().includes(q) ||
          a.species.toLowerCase().includes(q) ||
          a.rescueLocation.toLowerCase().includes(q)
      )
    : animals.slice(0, 3);

  const filteredCampaigns = q
    ? campaigns.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.location.toLowerCase().includes(q)
      )
    : campaigns.slice(0, 2);

  const filteredDonations = q
    ? donations.filter(
        (d) =>
          d.donorName.toLowerCase().includes(q) ||
          d.receiptNumber.toLowerCase().includes(q) ||
          d.donorPhone.includes(q)
      )
    : donations.slice(0, 2);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4">
      <div
        className="fixed inset-0 bg-[#21201E]/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-xl bg-white dark:bg-[#1C1B19] rounded-2xl shadow-2xl border border-[#21201E]/10 dark:border-white/10 z-10 overflow-hidden flex flex-col max-h-[80vh] animate-slide-up">
        {/* Search input header */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#21201E]/8 dark:border-white/8 gap-3">
          <Search className="w-5 h-5 text-[#8C8478]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search animals, campaigns, donors, pages..."
            className="flex-1 bg-transparent border-none text-sm text-[#1C1B19] dark:text-[#F7F5F2] outline-none placeholder-[#8C8478]"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="p-1 text-[#8C8478] hover:text-[#1C1B19]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#21201E]/5 dark:bg-white/10 text-[#8C8478]">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="overflow-y-auto p-3 space-y-4 text-xs">
          {/* Animals Section */}
          {filteredAnimals.length > 0 && (
            <div>
              <div className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#8C8478]">
                Animals ({filteredAnimals.length})
              </div>
              <div className="space-y-1">
                {filteredAnimals.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => {
                      onNavigateTab("animals", a);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-[#FAF8F5] dark:hover:bg-white/5 text-left transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#A22C2A]/10 text-[#A22C2A] flex items-center justify-center font-semibold text-xs">
                        <PawPrint className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-semibold text-[#1C1B19] dark:text-[#F7F5F2] group-hover:text-[#A22C2A]">
                          {a.name}{" "}
                          <span className="font-mono text-[10px] text-[#8C8478]">
                            ({a.identifier})
                          </span>
                        </div>
                        <div className="text-[11px] text-[#5C564E] dark:text-[#B5AFA6] capitalize">
                          {a.species} • {a.careStatus.replace("-", " ")} • {a.rescueLocation}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8C8478] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Campaigns Section */}
          {filteredCampaigns.length > 0 && (
            <div>
              <div className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#8C8478]">
                Campaigns
              </div>
              <div className="space-y-1">
                {filteredCampaigns.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      onNavigateTab("campaigns", c);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-[#FAF8F5] dark:hover:bg-white/5 text-left transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-600 flex items-center justify-center">
                        <Megaphone className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-semibold text-[#1C1B19] dark:text-[#F7F5F2] group-hover:text-blue-600">
                          {c.title}
                        </div>
                        <div className="text-[11px] text-[#5C564E] dark:text-[#B5AFA6]">
                          {c.category.replace("-", " ")} • {c.status.toUpperCase()}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8C8478] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Donations Section */}
          {filteredDonations.length > 0 && (
            <div>
              <div className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#8C8478]">
                Donations & 80G Receipts
              </div>
              <div className="space-y-1">
                {filteredDonations.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => {
                      onNavigateTab("donations", d);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-[#FAF8F5] dark:hover:bg-white/5 text-left transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold text-[11px]">
                        ₹
                      </div>
                      <div>
                        <div className="font-semibold text-[#1C1B19] dark:text-[#F7F5F2]">
                          ₹{d.amount.toLocaleString("en-IN")} • {d.donorName}
                        </div>
                        <div className="text-[11px] text-[#5C564E] dark:text-[#B5AFA6]">
                          Receipt: {d.receiptNumber} • Purpose: {d.purpose}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8C8478] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
