"use client";

import React, { useState } from "react";
import { useAdmin } from "@/lib/store";
import { AdoptionApplication, FollowUpTask } from "@/types";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Tabs } from "@/components/ui/Tabs";
import { Drawer } from "@/components/ui/Drawer";
import { Input, Textarea } from "@/components/ui/Input";
import {
  Heart,
  Calendar,
  CheckCircle2,
  Clock,
  AlertTriangle,
  UserCheck,
  Phone,
  Mail,
  MapPin,
  Camera,
  ChevronRight,
  Shield,
} from "lucide-react";

export const AdoptionManager: React.FC = () => {
  const { adoptions, updateAdoptionStatus, updateFollowUp } = useAdmin();

  const [activeTab, setActiveTab] = useState("all");
  const [selectedApplication, setSelectedApplication] = useState<AdoptionApplication | null>(null);

  // Note input in drawer
  const [newNote, setNewNote] = useState("");

  const tabs = [
    { id: "all", label: "All Applications", badge: adoptions.length },
    {
      id: "under-review",
      label: "Under Review",
      badge: adoptions.filter((a) => a.status === "under-review" || a.status === "new").length,
    },
    {
      id: "completed",
      label: "Completed & Active 6-Mo Tracking",
      badge: adoptions.filter((a) => a.status === "completed").length,
    },
  ];

  const filteredAdoptions = adoptions.filter((app) => {
    if (activeTab === "under-review" && app.status !== "under-review" && app.status !== "new")
      return false;
    if (activeTab === "completed" && app.status !== "completed") return false;
    return true;
  });

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedApplication || !newNote.trim()) return;

    updateAdoptionStatus(selectedApplication.id, selectedApplication.status, newNote.trim());
    setSelectedApplication({
      ...selectedApplication,
      notes: [...selectedApplication.notes, newNote.trim()],
    });
    setNewNote("");
  };

  const handleMarkFollowUpComplete = (appId: string, month: number) => {
    updateFollowUp(appId, month, {
      status: "completed",
      notes: "Caretaker video call & photo verification confirmed animal in healthy condition.",
    });
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
            Adoption Screening &amp; 6-Month Care Tracking
          </h2>
          <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-0.5">
            Screen incoming prospective homes and enforce mandatory post-adoption monthly health checkups
          </p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={setActiveTab}
        variant="segmented"
        className="w-full sm:w-auto"
      />

      {/* Applications Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredAdoptions.map((app) => (
          <div
            key={app.id}
            className="p-5 rounded-2xl bg-white dark:bg-[#1C1B19] border border-[#21201E]/8 dark:border-white/10 shadow-subtle hover:shadow-card transition-all flex flex-col justify-between space-y-4"
          >
            <div>
              {/* Header: Animal + Status */}
              <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#21201E]/6">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#A22C2A]">
                    Applying for:
                  </span>
                  <h3 className="text-base font-bold text-[#1C1B19] dark:text-[#F7F5F2]">
                    {app.animalName}
                  </h3>
                </div>
                <Badge
                  variant={
                    app.status === "completed"
                      ? "heal"
                      : app.status === "under-review"
                      ? "amber"
                      : "brand"
                  }
                  size="sm"
                  dot
                >
                  {app.status.toUpperCase()}
                </Badge>
              </div>

              {/* Applicant Info */}
              <div className="space-y-1.5 pt-3 text-xs">
                <div className="font-semibold text-sm text-[#1C1B19] dark:text-[#F7F5F2]">
                  {app.applicantName}
                </div>
                <div className="flex items-center gap-2 text-[#5C564E] dark:text-[#B5AFA6]">
                  <Phone className="w-3.5 h-3.5 text-[#A22C2A]" />
                  <span>{app.applicantPhone}</span>
                </div>
                <div className="flex items-center gap-2 text-[#5C564E] dark:text-[#B5AFA6]">
                  <MapPin className="w-3.5 h-3.5 text-[#8C8478]" />
                  <span className="truncate">
                    {app.city}, {app.state}
                  </span>
                </div>
                <p className="text-[11px] text-[#8C8478] italic mt-2 line-clamp-2">
                  &quot;{app.reason}&quot;
                </p>
              </div>

              {/* 6-Month Follow-Up Progress Pill (If Adopted / Completed) */}
              {app.followUpTasks && (
                <div className="mt-4 p-3 rounded-xl bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/8 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#1C1B19] dark:text-[#F7F5F2]">
                    <span className="flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-[#2D6A4F]" />
                      6-Month Post-Adoption Health Checks
                    </span>
                    <span className="text-[#2D6A4F]">
                      {app.followUpTasks.filter((t) => t.status === "completed").length} / 6 Verified
                    </span>
                  </div>

                  {/* 6 Steps Mini Dots */}
                  <div className="grid grid-cols-6 gap-1 pt-1">
                    {app.followUpTasks.map((t) => (
                      <div
                        key={t.month}
                        className={`text-center py-1 rounded text-[10px] font-bold ${
                          t.status === "completed"
                            ? "bg-emerald-500 text-white"
                            : t.status === "overdue"
                            ? "bg-red-500 text-white"
                            : "bg-[#21201E]/10 dark:bg-white/10 text-[#8C8478]"
                        }`}
                        title={`Month ${t.month}: ${t.status.toUpperCase()} (Due: ${t.dueDate})`}
                      >
                        M{t.month}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="pt-3 border-t border-[#21201E]/6 flex items-center justify-between">
              <span className="text-[10px] text-[#8C8478]">
                Applied: {new Date(app.applicationDate).toLocaleDateString()}
              </span>

              <Button
                variant="secondary"
                size="xs"
                onClick={() => setSelectedApplication(app)}
                rightIcon={<ChevronRight className="w-3.5 h-3.5" />}
              >
                Inspect &amp; Verify
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Application Inspection Drawer */}
      <Drawer
        isOpen={!!selectedApplication}
        onClose={() => setSelectedApplication(null)}
        title={
          selectedApplication
            ? `Adoption Case: ${selectedApplication.applicantName}`
            : ""
        }
        subtitle={
          selectedApplication
            ? `Prospective home for ${selectedApplication.animalName}`
            : ""
        }
        width="lg"
      >
        {selectedApplication && (
          <div className="space-y-6 text-xs">
            {/* Status Switcher Buttons */}
            <div className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/10 space-y-2">
              <span className="font-semibold text-xs text-[#1C1B19] dark:text-[#F7F5F2]">
                Update Case Review Status:
              </span>
              <div className="flex flex-wrap gap-2 pt-1">
                {(
                  ["new", "under-review", "approved", "completed", "rejected"] as const
                ).map((st) => (
                  <button
                    key={st}
                    onClick={() => {
                      updateAdoptionStatus(selectedApplication.id, st);
                      setSelectedApplication({ ...selectedApplication, status: st });
                    }}
                    className={`px-3 py-1.5 rounded-xl font-medium capitalize border transition-all ${
                      selectedApplication.status === st
                        ? "bg-[#21201E] text-white border-[#21201E] shadow-sm font-semibold"
                        : "bg-white border-[#21201E]/12 text-[#5C564E] hover:border-[#A22C2A]"
                    }`}
                  >
                    {st.replace("-", " ")}
                  </button>
                ))}
              </div>
            </div>

            {/* Applicant details */}
            <div className="space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#A22C2A]">
                Applicant Profile &amp; Home Environment
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-white dark:bg-white/5 border border-[#21201E]/6">
                  <span className="text-[10px] text-[#8C8478] uppercase">Full Name</span>
                  <div className="font-semibold mt-0.5">{selectedApplication.applicantName}</div>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-white/5 border border-[#21201E]/6">
                  <span className="text-[10px] text-[#8C8478] uppercase">Contact Phone</span>
                  <div className="font-semibold mt-0.5">{selectedApplication.applicantPhone}</div>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-white/5 border border-[#21201E]/6">
                  <span className="text-[10px] text-[#8C8478] uppercase">Address</span>
                  <div className="font-semibold mt-0.5 truncate">{selectedApplication.address}</div>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-white/5 border border-[#21201E]/6">
                  <span className="text-[10px] text-[#8C8478] uppercase">Housing Type</span>
                  <div className="font-semibold mt-0.5">{selectedApplication.householdType}</div>
                </div>
              </div>
            </div>

            {/* 6-Month Follow-Up Tracker */}
            {selectedApplication.followUpTasks && (
              <div className="space-y-3 pt-2 border-t border-[#21201E]/8">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-[#2D6A4F]">
                    6-Month Follow-Up Health Checkpoints
                  </h4>
                </div>

                <div className="space-y-2">
                  {selectedApplication.followUpTasks.map((task) => (
                    <div
                      key={task.month}
                      className="p-3 rounded-xl border border-[#21201E]/8 bg-[#FAF8F5]/60 dark:bg-white/5 flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-xs text-[#1C1B19] dark:text-[#F7F5F2]">
                            Month {task.month} Check-In
                          </span>
                          <Badge
                            variant={task.status === "completed" ? "heal" : "neutral"}
                            size="sm"
                          >
                            {task.status.toUpperCase()}
                          </Badge>
                        </div>
                        <div className="text-[11px] text-[#8C8478] mt-0.5">
                          Target Due: {task.dueDate}{" "}
                          {task.completedDate ? `• Verified on ${task.completedDate}` : ""}
                        </div>
                        {task.notes && (
                          <p className="text-[11px] text-[#5C564E] mt-1 italic">
                            &quot;{task.notes}&quot;
                          </p>
                        )}
                      </div>

                      {task.status !== "completed" && (
                        <Button
                          variant="outline"
                          size="xs"
                          onClick={() =>
                            handleMarkFollowUpComplete(selectedApplication.id, task.month)
                          }
                        >
                          Verify Month {task.month}
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Internal Staff Notes */}
            <div className="space-y-3 pt-2 border-t border-[#21201E]/8">
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#8C8478]">
                Screening Notes &amp; Phone Call Logs
              </h4>
              <div className="space-y-2">
                {selectedApplication.notes.map((note, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-white dark:bg-white/5 border border-[#21201E]/6 text-[11px] text-[#5C564E]"
                  >
                    • {note}
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddNote} className="flex gap-2 pt-2">
                <Input
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Add internal verification note..."
                />
                <Button variant="secondary" size="xs" type="submit">
                  Add Note
                </Button>
              </form>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
};
