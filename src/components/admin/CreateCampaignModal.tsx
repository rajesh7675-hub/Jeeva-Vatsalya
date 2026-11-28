"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { useAdmin } from "@/lib/store";
import { CampaignCategory, CampaignStatus } from "@/types";
import { Megaphone, Plus, X } from "lucide-react";

export interface CreateCampaignModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateCampaignModal: React.FC<CreateCampaignModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { addCampaign } = useAdmin();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<CampaignCategory>("feeding-drive");
  const [startDate, setStartDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [endDate, setEndDate] = useState(
    new Date(Date.now() + 86400000 * 30).toISOString().split("T")[0]
  );
  const [location, setLocation] = useState("Bachupally & Miyapur, Hyderabad");
  const [coverImage, setCoverImage] = useState(
    "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=80"
  );
  const [objectiveInput, setObjectiveInput] = useState("");
  const [objectives, setObjectives] = useState<string[]>([
    "Distribute relief resources to community caretakers",
  ]);
  const [registrationEnabled, setRegistrationEnabled] = useState(true);
  const [maxParticipants, setMaxParticipants] = useState("150");
  const [isHeroCampaign, setIsHeroCampaign] = useState(false);
  const [isFeatured, setIsFeatured] = useState(true);
  const [showOnHomepage, setShowOnHomepage] = useState(true);
  const [status, setStatus] = useState<CampaignStatus>("upcoming");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddObjective = () => {
    if (objectiveInput.trim()) {
      setObjectives([...objectives, objectiveInput.trim()]);
      setObjectiveInput("");
    }
  };

  const handleRemoveObjective = (idx: number) => {
    setObjectives(objectives.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      addCampaign({
        slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title: title.trim(),
        description: description.trim(),
        category,
        startDate,
        endDate,
        location: location.trim(),
        coverImage,
        galleryImages: [],
        videos: [],
        objectives,
        isHeroCampaign,
        isFeatured,
        isPublished: status !== "draft",
        showOnHomepage,
        registrationEnabled,
        maxParticipants: maxParticipants ? parseInt(maxParticipants) : undefined,
        status,
      });

      setIsSubmitting(false);
      onClose();
    }, 400);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Campaign or Ground Drive"
      description="Publish community outreach, feeding operations, or vaccination drives"
      size="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6 pt-2">
        {/* Title & Category */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <Input
              label="Campaign Title *"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Operation Jeeva Sanjeevani — Summer Water Bowls"
              required
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-[#4A453E] dark:text-[#DFDAD3]">
              Campaign Category *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as CampaignCategory)}
              className="w-full bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/12 dark:border-white/10 rounded-xl p-2.5 text-sm text-[#1C1B19] dark:text-[#F7F5F2] outline-none"
            >
              <option value="feeding-drive">Feeding Drive &amp; Water Bowls</option>
              <option value="vaccination-drive">Vaccination &amp; Rabies Drive</option>
              <option value="rescue-operation">Rescue &amp; Trauma Operation</option>
              <option value="medical-camp">Free Medical &amp; Sterilization Camp</option>
              <option value="adoption-drive">Adoption &amp; Foster Festival</option>
              <option value="awareness">Awareness &amp; School Education</option>
              <option value="outreach">Community Outreach &amp; CSR</option>
            </select>
          </div>
        </div>

        {/* Description */}
        <Textarea
          label="Campaign Purpose &amp; Public Narrative *"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Explain the background, targets, and community participation instructions..."
          rows={3}
          required
        />

        {/* Date & Location */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Input
            label="Start Date *"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
          <Input
            label="End Date *"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />
          <Input
            label="Location / Coverage Zones *"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Bachupally, Hyderabad"
            required
          />
        </div>

        {/* Cover Image */}
        <Input
          label="Campaign Banner / Cover Image URL *"
          value={coverImage}
          onChange={(e) => setCoverImage(e.target.value)}
          placeholder="https://images.unsplash.com/..."
          required
        />

        {/* Objectives */}
        <div className="space-y-2">
          <label className="block text-xs font-medium text-[#4A453E] dark:text-[#DFDAD3]">
            Key Campaign Objectives &amp; Milestones
          </label>
          <div className="flex gap-2">
            <Input
              value={objectiveInput}
              onChange={(e) => setObjectiveInput(e.target.value)}
              placeholder="e.g. Vaccinate 500 community dogs across 6 wards"
            />
            <Button type="button" variant="secondary" onClick={handleAddObjective}>
              Add
            </Button>
          </div>
          <div className="space-y-1.5 pt-1">
            {objectives.map((obj, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-2 rounded-xl bg-[#FAF8F5] dark:bg-white/5 border border-[#21201E]/6 text-xs text-[#1C1B19] dark:text-[#F7F5F2]"
              >
                <span>• {obj}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveObjective(i)}
                  className="text-[#8C8478] hover:text-red-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Registration & Status */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#21201E]/8">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-[#4A453E] dark:text-[#DFDAD3]">
              Status Lifecycle *
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as CampaignStatus)}
              className="w-full bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/12 dark:border-white/10 rounded-xl p-2.5 text-sm text-[#1C1B19] dark:text-[#F7F5F2] outline-none"
            >
              <option value="upcoming">Upcoming</option>
              <option value="active">Active (Currently Live)</option>
              <option value="completed">Completed (Archived Outcomes)</option>
              <option value="draft">Draft (Private)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-[#4A453E] dark:text-[#DFDAD3]">
              Volunteer Registration
            </label>
            <select
              value={registrationEnabled ? "enabled" : "disabled"}
              onChange={(e) => setRegistrationEnabled(e.target.value === "enabled")}
              className="w-full bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/12 dark:border-white/10 rounded-xl p-2.5 text-sm text-[#1C1B19] dark:text-[#F7F5F2] outline-none"
            >
              <option value="enabled">Registration Open</option>
              <option value="disabled">Registration Disabled</option>
            </select>
          </div>

          <Input
            label="Maximum Participant Limit"
            type="number"
            value={maxParticipants}
            onChange={(e) => setMaxParticipants(e.target.value)}
            disabled={!registrationEnabled}
            placeholder="e.g. 200"
          />
        </div>

        {/* Toggles */}
        <div className="p-3.5 rounded-xl bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/10 space-y-2 text-xs">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showOnHomepage}
              onChange={(e) => setShowOnHomepage(e.target.checked)}
              className="w-4 h-4 rounded text-[#A22C2A] focus:ring-[#A22C2A]"
            />
            <span className="font-medium text-[#1C1B19] dark:text-[#F7F5F2]">
              Show on Public Homepage Campaigns Section
            </span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
              className="w-4 h-4 rounded text-[#A22C2A] focus:ring-[#A22C2A]"
            />
            <span className="font-medium text-[#1C1B19] dark:text-[#F7F5F2]">
              Feature as Priority Card
            </span>
          </label>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#21201E]/8">
          <Button variant="outline" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="brand" type="submit" isLoading={isSubmitting}>
            Create &amp; Publish Campaign
          </Button>
        </div>
      </form>
    </Modal>
  );
};
