"use client";

import React, { useState } from "react";
import { Drawer } from "@/components/ui/Drawer";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Tabs } from "@/components/ui/Tabs";
import { Input, Textarea } from "@/components/ui/Input";
import { useAdmin } from "@/lib/store";
import { Animal, CareStatus, AdoptionAvailability } from "@/types";
import {
  PawPrint,
  Heart,
  Stethoscope,
  Activity,
  History,
  Image,
  Video,
  ShieldAlert,
  UserCheck,
  CheckCircle2,
  Calendar,
  Clock,
  Plus,
} from "lucide-react";

export interface AnimalDetailDrawerProps {
  animal: Animal | null;
  isOpen: boolean;
  onClose: () => void;
}

export const AnimalDetailDrawer: React.FC<AnimalDetailDrawerProps> = ({
  animal,
  isOpen,
  onClose,
}) => {
  const { updateAnimal, changeAnimalStatus, deleteAnimal } = useAdmin();
  const [activeTab, setActiveTab] = useState("basic");

  // Local state for editing fields
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState("");
  const [editedHealth, setEditedHealth] = useState("");
  const [editedBio, setEditedBio] = useState("");
  const [editedStory, setEditedStory] = useState("");

  // New treatment entry input
  const [newUpdateTitle, setNewUpdateTitle] = useState("");
  const [newUpdateDetails, setNewUpdateDetails] = useState("");
  const [newUpdateWeight, setNewUpdateWeight] = useState("");

  if (!animal) return null;

  const tabs = [
    { id: "basic", label: "Basic Info", icon: <PawPrint className="w-3.5 h-3.5" /> },
    { id: "story", label: "Rescue Story", icon: <History className="w-3.5 h-3.5" /> },
    { id: "medical", label: "Medical History", icon: <Stethoscope className="w-3.5 h-3.5" /> },
    { id: "treatment", label: "Treatment Updates", icon: <Activity className="w-3.5 h-3.5" /> },
    { id: "rehab", label: "Rehab Journey", icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
    { id: "photos", label: "Photo Albums", icon: <Image className="w-3.5 h-3.5" /> },
    { id: "videos", label: "Videos", icon: <Video className="w-3.5 h-3.5" /> },
    { id: "adoption", label: "Adoption Info", icon: <UserCheck className="w-3.5 h-3.5" /> },
    { id: "sponsorship", label: "Sponsorship", icon: <Heart className="w-3.5 h-3.5" /> },
    { id: "timeline", label: "Activity Timeline", icon: <Clock className="w-3.5 h-3.5" /> },
  ];

  const handleStatusChange = (newStatus: CareStatus) => {
    changeAnimalStatus(animal.id, newStatus, "Attending Clinician");
  };

  const handleAddTreatmentUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUpdateTitle.trim()) return;

    const newUpdate = {
      id: "tu-" + Date.now(),
      date: new Date().toISOString().split("T")[0],
      title: newUpdateTitle.trim(),
      details: newUpdateDetails.trim(),
      vitals: {
        weightKg: newUpdateWeight ? parseFloat(newUpdateWeight) : undefined,
      },
    };

    updateAnimal(animal.id, {
      treatmentUpdates: [newUpdate, ...(animal.treatmentUpdates || [])],
    });

    setNewUpdateTitle("");
    setNewUpdateDetails("");
    setNewUpdateWeight("");
  };

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      width="2xl"
      title={
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg overflow-hidden bg-[#21201E]/10 flex-shrink-0">
            <img
              src={animal.coverPhoto}
              alt={animal.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-bold text-[#1C1B19] dark:text-[#F7F5F2]">
                {animal.name}
              </span>
              <span className="font-mono text-xs text-[#8C8478] bg-[#21201E]/5 dark:bg-white/10 px-2 py-0.5 rounded-md">
                {animal.identifier}
              </span>
            </div>
            <div className="text-[11px] text-[#5C564E] dark:text-[#B5AFA6] capitalize">
              {animal.species} • {animal.breed} • Rescued on {animal.rescueDate}
            </div>
          </div>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Status Pipeline Controller (Top Banner) */}
        <div className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/10 dark:border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#1C1B19] dark:text-[#F7F5F2]">
              Sanctuary Care Pipeline
            </span>
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#5C564E] dark:text-[#B5AFA6]">Current:</span>
              <Badge
                variant={
                  animal.careStatus === "under-treatment"
                    ? "amber"
                    : animal.careStatus === "recovering"
                    ? "heal"
                    : "brand"
                }
                dot
              >
                {animal.careStatus.toUpperCase()}
              </Badge>
            </div>
          </div>

          {/* Quick status transition buttons */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {(
              [
                "rescued",
                "under-treatment",
                "recovering",
                "sheltered",
                "released",
              ] as CareStatus[]
            ).map((st) => (
              <button
                key={st}
                onClick={() => handleStatusChange(st)}
                disabled={animal.careStatus === st}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-lg transition-all capitalize ${
                  animal.careStatus === st
                    ? "bg-[#21201E] text-white dark:bg-white dark:text-[#21201E] shadow-sm pointer-events-none"
                    : "bg-white dark:bg-white/5 border border-[#21201E]/10 hover:border-[#A22C2A] text-[#5C564E] dark:text-[#B5AFA6]"
                }`}
              >
                {st.replace("-", " ")}
              </button>
            ))}
          </div>
        </div>

        {/* 10 Navigation Tabs */}
        <Tabs
          tabs={tabs}
          activeTab={activeTab}
          onChange={setActiveTab}
          variant="pill"
        />

        {/* TAB 1: BASIC INFORMATION */}
        {activeTab === "basic" && (
          <div className="space-y-4 animate-fade-in text-xs">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-[#FAF8F5] dark:bg-white/5 border border-[#21201E]/6">
                <span className="text-[10px] text-[#8C8478] uppercase font-semibold">
                  Species
                </span>
                <div className="font-semibold text-sm capitalize mt-0.5">
                  {animal.species}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-[#FAF8F5] dark:bg-white/5 border border-[#21201E]/6">
                <span className="text-[10px] text-[#8C8478] uppercase font-semibold">
                  Breed
                </span>
                <div className="font-semibold text-sm mt-0.5">{animal.breed}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#FAF8F5] dark:bg-white/5 border border-[#21201E]/6">
                <span className="text-[10px] text-[#8C8478] uppercase font-semibold">
                  Gender
                </span>
                <div className="font-semibold text-sm capitalize mt-0.5">
                  {animal.gender}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-[#FAF8F5] dark:bg-white/5 border border-[#21201E]/6">
                <span className="text-[10px] text-[#8C8478] uppercase font-semibold">
                  Estimated Age
                </span>
                <div className="font-semibold text-sm mt-0.5">{animal.estimatedAge}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#FAF8F5] dark:bg-white/5 border border-[#21201E]/6">
                <span className="text-[10px] text-[#8C8478] uppercase font-semibold">
                  Rescue Date
                </span>
                <div className="font-semibold text-sm mt-0.5">{animal.rescueDate}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#FAF8F5] dark:bg-white/5 border border-[#21201E]/6">
                <span className="text-[10px] text-[#8C8478] uppercase font-semibold">
                  Rescue Location
                </span>
                <div className="font-semibold text-sm mt-0.5 line-clamp-1">
                  {animal.rescueLocation}
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-[#21201E]/8 space-y-1">
              <span className="text-[10px] text-[#8C8478] uppercase font-semibold">
                Clinical Health Condition
              </span>
              <p className="text-sm font-medium text-[#1C1B19] dark:text-[#F7F5F2] leading-relaxed">
                {animal.healthCondition}
              </p>
            </div>

            <div className="p-4 rounded-xl border border-[#21201E]/8 space-y-1">
              <span className="text-[10px] text-[#8C8478] uppercase font-semibold">
                Short Description / Bio
              </span>
              <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] leading-relaxed">
                {animal.description}
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: RESCUE STORY */}
        {activeTab === "story" && (
          <div className="space-y-4 animate-fade-in text-xs">
            <div className="p-5 rounded-2xl bg-white dark:bg-[#242220] border border-[#21201E]/8 shadow-subtle space-y-3">
              <div className="flex items-center gap-2 text-[#A22C2A] font-semibold">
                <History className="w-4 h-4" />
                <span>Verified Rescue Documentation</span>
              </div>
              <p className="text-sm text-[#1C1B19] dark:text-[#F7F5F2] leading-relaxed whitespace-pre-line">
                {animal.rescueStory}
              </p>
              <div className="pt-3 border-t border-[#21201E]/6 text-[11px] text-[#8C8478]">
                Intake Dispatch Location: <strong>{animal.rescueLocation}</strong>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: MEDICAL HISTORY */}
        {activeTab === "medical" && (
          <div className="space-y-4 animate-fade-in text-xs">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-xs text-[#1C1B19] dark:text-[#F7F5F2]">
                Veterinary Diagnoses &amp; Clinical Records
              </span>
            </div>

            {animal.medicalHistory.length === 0 ? (
              <div className="p-8 text-center text-[#8C8478]">
                No veterinary medical entries recorded.
              </div>
            ) : (
              <div className="space-y-3">
                {animal.medicalHistory.map((m) => (
                  <div
                    key={m.id}
                    className="p-4 rounded-2xl bg-white dark:bg-[#242220] border border-[#21201E]/8 shadow-subtle space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm text-[#A22C2A]">
                        {m.diagnosis}
                      </span>
                      <span className="text-[10px] text-[#8C8478]">{m.date}</span>
                    </div>
                    <div className="text-xs text-[#5C564E] dark:text-[#B5AFA6]">
                      Attending Vet: <strong>{m.veterinarian}</strong>
                    </div>
                    <div className="text-xs text-[#1C1B19] dark:text-[#F7F5F2]">
                      Treatment: {m.treatment}
                    </div>
                    {m.prescriptions && m.prescriptions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {m.prescriptions.map((p, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded-md bg-[#2D6A4F]/10 text-[#2D6A4F] text-[10px] font-mono"
                          >
                            Rx: {p}
                          </span>
                        ))}
                      </div>
                    )}
                    {m.notes && (
                      <p className="text-[11px] text-[#8C8478] italic mt-1">
                        &quot;{m.notes}&quot;
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: TREATMENT UPDATES */}
        {activeTab === "treatment" && (
          <div className="space-y-4 animate-fade-in text-xs">
            {/* Add new update form */}
            <form
              onSubmit={handleAddTreatmentUpdate}
              className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/10 space-y-3"
            >
              <div className="font-semibold text-xs text-[#1C1B19] dark:text-[#F7F5F2] flex items-center gap-1.5">
                <Plus className="w-3.5 h-3.5 text-[#A22C2A]" />
                <span>Log Daily Treatment Progress</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Update Title"
                  value={newUpdateTitle}
                  onChange={(e) => setNewUpdateTitle(e.target.value)}
                  placeholder="e.g. Wound Dressing & Laser Physio"
                  required
                />
                <Input
                  label="Current Weight (kg)"
                  value={newUpdateWeight}
                  onChange={(e) => setNewUpdateWeight(e.target.value)}
                  placeholder="e.g. 19.4"
                  type="number"
                  step="0.1"
                />
              </div>
              <Textarea
                label="Clinical Details & Observations"
                value={newUpdateDetails}
                onChange={(e) => setNewUpdateDetails(e.target.value)}
                placeholder="Observed gait, appetite, wound healing rate..."
                rows={2}
              />
              <Button variant="brand" size="xs" type="submit">
                Log Update
              </Button>
            </form>

            {/* List of updates */}
            <div className="space-y-2.5">
              {animal.treatmentUpdates.map((tu) => (
                <div
                  key={tu.id}
                  className="p-3.5 rounded-xl border border-[#21201E]/8 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-xs text-[#1C1B19] dark:text-[#F7F5F2]">
                      {tu.title}
                    </span>
                    <span className="text-[10px] text-[#8C8478]">{tu.date}</span>
                  </div>
                  <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6]">
                    {tu.details}
                  </p>
                  {tu.vitals && (
                    <div className="flex gap-3 text-[11px] text-[#2D6A4F] pt-1">
                      {tu.vitals.weightKg && (
                        <span>Weight: {tu.vitals.weightKg} kg</span>
                      )}
                      {tu.vitals.temperatureF && (
                        <span>Temp: {tu.vitals.temperatureF} °F</span>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: REHABILITATION JOURNEY */}
        {activeTab === "rehab" && (
          <div className="space-y-4 animate-fade-in text-xs">
            <div className="font-semibold text-xs text-[#1C1B19] dark:text-[#F7F5F2]">
              Rehabilitation Milestones
            </div>
            <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#21201E]/10 dark:before:bg-white/10">
              {animal.rehabilitationJourney.map((rh) => (
                <div key={rh.id} className="relative">
                  <div className="absolute -left-6 top-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-[#1C1B19] flex items-center justify-center text-white">
                    <CheckCircle2 className="w-3 h-3" />
                  </div>
                  <div className="p-3.5 rounded-xl bg-white dark:bg-[#242220] border border-[#21201E]/8 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-xs text-[#1C1B19] dark:text-[#F7F5F2]">
                        {rh.milestone}
                      </span>
                      <span className="text-[10px] text-[#8C8478]">{rh.date}</span>
                    </div>
                    <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6]">
                      {rh.notes}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: PHOTO ALBUMS */}
        {activeTab === "photos" && (
          <div className="space-y-4 animate-fade-in text-xs">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="relative rounded-2xl overflow-hidden aspect-square border border-[#21201E]/10 group">
                <img
                  src={animal.coverPhoto}
                  alt={animal.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/60 text-white text-[10px] font-medium">
                  Cover Photo
                </span>
              </div>
              {animal.additionalPhotos.map((photo, i) => (
                <div
                  key={i}
                  className="relative rounded-2xl overflow-hidden aspect-square border border-[#21201E]/10"
                >
                  <img
                    src={photo}
                    alt={`Gallery ${i}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: VIDEOS */}
        {activeTab === "videos" && (
          <div className="space-y-4 animate-fade-in text-xs">
            <div className="p-8 text-center border-2 border-dashed border-[#21201E]/10 rounded-2xl text-[#8C8478]">
              <Video className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No high-resolution videos linked yet.</p>
              <Button variant="outline" size="xs" className="mt-3">
                Upload Recovery Video
              </Button>
            </div>
          </div>
        )}

        {/* TAB 8: ADOPTION INFO */}
        {activeTab === "adoption" && (
          <div className="space-y-4 animate-fade-in text-xs">
            <div className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-xs text-[#1C1B19] dark:text-[#F7F5F2]">
                  Adoption Readiness Profile
                </span>
                <Badge
                  variant={
                    animal.adoptionAvailability === "available" ? "heal" : "neutral"
                  }
                >
                  {animal.adoptionAvailability.toUpperCase()}
                </Badge>
              </div>

              {animal.adoptionInfo ? (
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="flex items-center justify-between p-2 rounded-xl bg-white dark:bg-white/5 border border-[#21201E]/6">
                    <span>Good with Dogs:</span>
                    <strong className="text-[#2D6A4F]">
                      {animal.adoptionInfo.goodWithDogs ? "Yes" : "No"}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-xl bg-white dark:bg-white/5 border border-[#21201E]/6">
                    <span>Good with Cats:</span>
                    <strong className="text-[#2D6A4F]">
                      {animal.adoptionInfo.goodWithCats ? "Yes" : "No"}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-xl bg-white dark:bg-white/5 border border-[#21201E]/6">
                    <span>Good with Children:</span>
                    <strong className="text-[#2D6A4F]">
                      {animal.adoptionInfo.goodWithChildren ? "Yes" : "No"}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-xl bg-white dark:bg-white/5 border border-[#21201E]/6">
                    <span>Sterilized / Neutered:</span>
                    <strong className="text-[#2D6A4F]">
                      {animal.adoptionInfo.isSpayedNeutered ? "Yes" : "Scheduled"}
                    </strong>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-[#8C8478]">
                  Adoption profile parameters not yet filled for this resident.
                </p>
              )}
            </div>
          </div>
        )}

        {/* TAB 9: SPONSORSHIP */}
        {activeTab === "sponsorship" && (
          <div className="space-y-4 animate-fade-in text-xs">
            <div className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-xs text-[#1C1B19] dark:text-[#F7F5F2]">
                  Virtual Adoption &amp; Monthly Sponsorship
                </span>
                <span className="font-bold text-sm text-[#A22C2A]">
                  ₹{animal.sponsorshipInfo?.monthlyAmount.toLocaleString("en-IN") || 2500}/mo
                </span>
              </div>
              <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6]">
                Enables compassionate donors worldwide to support {animal.name}&apos;s ongoing dietary, veterinary, and shelter costs without physical custody.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <Badge variant="heal">
                  {animal.sponsorshipInfo?.currentSponsorsCount || 0} Active Sponsors
                </Badge>
                <Badge variant="brand">
                  Food Sustenance: {animal.sponsorshipInfo?.foodSponsorActive ? "Covered" : "Needs Sponsor"}
                </Badge>
              </div>
            </div>
          </div>
        )}

        {/* TAB 10: ACTIVITY TIMELINE (Audit Log) */}
        {activeTab === "timeline" && (
          <div className="space-y-3 animate-fade-in text-xs">
            <div className="font-semibold text-xs text-[#1C1B19] dark:text-[#F7F5F2]">
              Immutable Clinical &amp; Operations Audit Trail
            </div>
            <div className="space-y-2">
              {animal.activityTimeline.map((act) => (
                <div
                  key={act.id}
                  className="p-3 rounded-xl border border-[#21201E]/8 bg-[#FAF8F5]/50 dark:bg-white/5 space-y-1"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-[#1C1B19] dark:text-[#F7F5F2]">
                      {act.action}
                    </span>
                    <span className="text-[10px] text-[#8C8478]">{act.timestamp}</span>
                  </div>
                  <div className="text-[11px] text-[#5C564E] dark:text-[#B5AFA6]">
                    Actor: <strong>{act.actor}</strong>
                  </div>
                  <p className="text-[11px] text-[#8C8478] mt-0.5">{act.details}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Drawer>
  );
};
