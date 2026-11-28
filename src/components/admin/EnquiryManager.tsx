"use client";

import React, { useState } from "react";
import { useAdmin } from "@/lib/store";
import { ContactEnquiry } from "@/types";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Drawer } from "@/components/ui/Drawer";
import { Input, Textarea } from "@/components/ui/Input";
import {
  MessageSquare,
  Search,
  Phone,
  Mail,
  Calendar,
  CheckCircle2,
  Clock,
  ArrowRight,
} from "lucide-react";

export const EnquiryManager: React.FC = () => {
  const { enquiries, updateEnquiryStatus } = useAdmin();

  const [selectedEnquiry, setSelectedEnquiry] = useState<ContactEnquiry | null>(null);
  const [internalNoteInput, setInternalNoteInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEnquiries = enquiries.filter((e) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = e.name.toLowerCase().includes(q);
      const matchSub = e.subject.toLowerCase().includes(q);
      const matchMsg = e.message.toLowerCase().includes(q);
      if (!matchName && !matchSub && !matchMsg) return false;
    }
    return true;
  });

  const handleSaveNotes = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEnquiry) return;
    updateEnquiryStatus(
      selectedEnquiry.id,
      selectedEnquiry.status,
      internalNoteInput.trim()
    );
    setSelectedEnquiry({
      ...selectedEnquiry,
      internalNotes: internalNoteInput.trim(),
    });
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
          Public Inquiries &amp; Emergency Rescue Dispatch
        </h2>
        <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-0.5">
          Triage incoming messages from the public website, corporate partnerships, and citizen rescue alerts
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C8478]" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search inquiries by name, subject, or message..."
          className="w-full pl-9 pr-4 py-2 text-xs bg-white dark:bg-[#1C1B19] border border-[#21201E]/10 rounded-xl outline-none"
        />
      </div>

      {/* Enquiries List */}
      <div className="space-y-3">
        {filteredEnquiries.map((enq) => (
          <div
            key={enq.id}
            onClick={() => {
              setSelectedEnquiry(enq);
              setInternalNoteInput(enq.internalNotes || "");
            }}
            className="p-5 rounded-2xl bg-white dark:bg-[#1C1B19] border border-[#21201E]/8 hover:border-[#A22C2A]/30 shadow-subtle hover:shadow-card cursor-pointer transition-all space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Badge
                  variant={
                    enq.status === "new"
                      ? "ruby"
                      : enq.status === "in-progress"
                      ? "amber"
                      : "heal"
                  }
                  size="sm"
                  dot
                >
                  {enq.status.toUpperCase()}
                </Badge>
                <h3 className="font-bold text-sm text-[#1C1B19] dark:text-[#F7F5F2]">
                  {enq.subject}
                </h3>
              </div>
              <span className="text-[10px] text-[#8C8478]">
                {new Date(enq.date).toLocaleDateString("en-IN", {
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>

            <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] line-clamp-2 leading-relaxed">
              {enq.message}
            </p>

            <div className="pt-2 border-t border-[#21201E]/6 flex flex-wrap items-center justify-between gap-2 text-xs text-[#8C8478]">
              <div className="flex items-center gap-3">
                <span className="font-semibold text-[#1C1B19] dark:text-[#F7F5F2]">
                  {enq.name}
                </span>
                <span>•</span>
                <span>{enq.phone}</span>
                <span>•</span>
                <span>{enq.email}</span>
              </div>
              <span className="text-[11px] text-[#A22C2A] font-medium flex items-center gap-1">
                Open Ticket <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Ticket Drawer */}
      <Drawer
        isOpen={!!selectedEnquiry}
        onClose={() => setSelectedEnquiry(null)}
        title={selectedEnquiry ? selectedEnquiry.subject : ""}
        subtitle={selectedEnquiry ? `From: ${selectedEnquiry.name}` : ""}
        width="md"
      >
        {selectedEnquiry && (
          <div className="space-y-5 text-xs">
            {/* Status Switcher */}
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF8F5] border border-[#21201E]/10">
              <span className="font-semibold">Case Status:</span>
              <div className="flex gap-1.5">
                {(["new", "in-progress", "resolved"] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => {
                      updateEnquiryStatus(selectedEnquiry.id, st);
                      setSelectedEnquiry({ ...selectedEnquiry, status: st });
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium capitalize border ${
                      selectedEnquiry.status === st
                        ? "bg-[#21201E] text-white border-[#21201E]"
                        : "bg-white border-[#21201E]/10 text-[#5C564E]"
                    }`}
                  >
                    {st.replace("-", " ")}
                  </button>
                ))}
              </div>
            </div>

            {/* Message Body */}
            <div className="p-4 rounded-xl border border-[#21201E]/8 space-y-2">
              <span className="text-[10px] font-bold uppercase text-[#8C8478]">
                Inquiry Message:
              </span>
              <p className="text-xs text-[#1C1B19] dark:text-[#F7F5F2] leading-relaxed whitespace-pre-line">
                {selectedEnquiry.message}
              </p>
            </div>

            {/* Sender Contact Details */}
            <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#21201E]/6 space-y-2">
              <span className="text-[10px] font-bold uppercase text-[#8C8478]">
                Contact Info:
              </span>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#A22C2A]" />
                <a href={`tel:${selectedEnquiry.phone}`} className="hover:underline">
                  {selectedEnquiry.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#A22C2A]" />
                <a href={`mailto:${selectedEnquiry.email}`} className="hover:underline">
                  {selectedEnquiry.email}
                </a>
              </div>
            </div>

            {/* Internal Staff Notes */}
            <form onSubmit={handleSaveNotes} className="space-y-2 pt-2 border-t border-[#21201E]/8">
              <label className="block text-xs font-bold uppercase text-[#8C8478]">
                Internal Staff Resolution Notes:
              </label>
              <Textarea
                value={internalNoteInput}
                onChange={(e) => setInternalNoteInput(e.target.value)}
                placeholder="Log internal coordination, assigned officer, or resolution outcome..."
                rows={3}
              />
              <div className="flex justify-end pt-1">
                <Button variant="brand" size="xs" type="submit">
                  Save Internal Note
                </Button>
              </div>
            </form>
          </div>
        )}
      </Drawer>
    </div>
  );
};
