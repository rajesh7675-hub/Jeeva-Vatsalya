"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { useAdmin } from "@/lib/store";
import { Species, CareStatus, AdoptionAvailability } from "@/types";
import { PawPrint, Upload, Plus, X } from "lucide-react";

export interface AddAnimalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddAnimalModal: React.FC<AddAnimalModalProps> = ({ isOpen, onClose }) => {
  const { addAnimal, animals } = useAdmin();

  // Form state
  const [name, setName] = useState("");
  const [identifier, setIdentifier] = useState(
    `JV-2026-D${String(animals.length + 120).padStart(3, "0")}`
  );
  const [species, setSpecies] = useState<Species>("dog");
  const [breed, setBreed] = useState("");
  const [gender, setGender] = useState<"male" | "female" | "unknown">("male");
  const [estimatedAge, setEstimatedAge] = useState("");
  const [rescueDate, setRescueDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [rescueLocation, setRescueLocation] = useState("");
  const [healthCondition, setHealthCondition] = useState("");
  const [careStatus, setCareStatus] = useState<CareStatus>("rescued");
  const [adoptionAvailability, setAdoptionAvailability] = useState<AdoptionAvailability>("unavailable");
  const [description, setDescription] = useState("");
  const [rescueStory, setRescueStory] = useState("");
  const [coverPhoto, setCoverPhoto] = useState(
    "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80"
  );
  const [additionalPhotoInput, setAdditionalPhotoInput] = useState("");
  const [additionalPhotos, setAdditionalPhotos] = useState<string[]>([]);
  const [videoInput, setVideoInput] = useState("");
  const [videos, setVideos] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddPhoto = () => {
    if (additionalPhotoInput.trim()) {
      setAdditionalPhotos([...additionalPhotos, additionalPhotoInput.trim()]);
      setAdditionalPhotoInput("");
    }
  };

  const handleRemovePhoto = (idx: number) => {
    setAdditionalPhotos(additionalPhotos.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !rescueLocation.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      addAnimal({
        slug: name.toLowerCase().replace(/\s+/g, "-"),
        name: name.trim(),
        identifier: identifier.trim(),
        species,
        breed: breed.trim() || "Mixed / Desi",
        gender,
        estimatedAge: estimatedAge.trim() || "Unknown",
        rescueDate,
        rescueLocation: rescueLocation.trim(),
        healthCondition: healthCondition.trim() || "Under initial trauma triage",
        careStatus,
        adoptionAvailability,
        adoptionStatus: "not-adopted",
        description: description.trim(),
        rescueStory: rescueStory.trim(),
        coverPhoto,
        additionalPhotos,
        videos,
        medicalHistory: [
          {
            id: "med-" + Date.now(),
            date: rescueDate,
            veterinarian: "Admitting Duty Surgeon, BVSc",
            diagnosis: healthCondition || "Initial intake triage examination",
            treatment: "Emergency stabilization, analgesia, vitals monitoring",
            prescriptions: ["Electrolyte hydration", "Antibiotic prophylaxis"],
            notes: "Admitted into Bachupally sanctuary intake kennel.",
            isRestricted: false,
          },
        ],
        treatmentUpdates: [],
        rehabilitationJourney: [
          {
            id: "rh-" + Date.now(),
            milestone: "Intake Triage Completed",
            date: rescueDate,
            status: "achieved",
            notes: "Initial medical profile established.",
          },
        ],
        activityTimeline: [
          {
            id: "act-" + Date.now(),
            timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
            actor: "Admissions Desk",
            action: "Animal Intake Registered",
            details: `Logged rescue case at ${rescueLocation}. Assigned ID ${identifier}.`,
          },
        ],
        featured: false,
      });

      setIsSubmitting(false);
      onClose();
    }, 400);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Register New Rescued Animal"
      description="Create a comprehensive medical, rehabilitation and profile record"
      size="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6 pt-2">
        {/* Section 1: Basic Identity */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#A22C2A] mb-3">
            1. Identity &amp; Physical Attributes
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              label="Animal Name / Moniker *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Kaala, Sundari"
              required
            />
            <Input
              label="Animal ID (Official) *"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="e.g. JV-2026-D120"
              required
            />
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#4A453E] dark:text-[#DFDAD3]">
                Species Category *
              </label>
              <select
                value={species}
                onChange={(e) => setSpecies(e.target.value as Species)}
                className="w-full bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/12 dark:border-white/10 rounded-xl p-2.5 text-sm text-[#1C1B19] dark:text-[#F7F5F2] outline-none"
              >
                <option value="dog">Canine (Dog / Pup)</option>
                <option value="cat">Feline (Cat / Kitten)</option>
                <option value="equine">Equine (Horse / Pony / Donkey)</option>
                <option value="bovine">Bovine (Cow / Bull / Calf)</option>
                <option value="bird">Avian (Bird / Pigeon / Raptor)</option>
                <option value="wildlife">Wildlife / Sanctuary Animal</option>
                <option value="other">Other Species</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            <Input
              label="Breed / Lineage"
              value={breed}
              onChange={(e) => setBreed(e.target.value)}
              placeholder="e.g. Indian Pariah (Desi), Calico Short Hair"
            />
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#4A453E] dark:text-[#DFDAD3]">
                Gender
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as any)}
                className="w-full bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/12 dark:border-white/10 rounded-xl p-2.5 text-sm text-[#1C1B19] dark:text-[#F7F5F2] outline-none"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="unknown">Unknown</option>
              </select>
            </div>
            <Input
              label="Estimated Age"
              value={estimatedAge}
              onChange={(e) => setEstimatedAge(e.target.value)}
              placeholder="e.g. 2 years, 6 months"
            />
          </div>
        </div>

        {/* Section 2: Rescue Case Details */}
        <div className="pt-2 border-t border-[#21201E]/8 dark:border-white/8">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#A22C2A] mb-3">
            2. Rescue Circumstances &amp; Location
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Rescue Date *"
              type="date"
              value={rescueDate}
              onChange={(e) => setRescueDate(e.target.value)}
              required
            />
            <Input
              label="Rescue Location / Landmark in Hyderabad *"
              value={rescueLocation}
              onChange={(e) => setRescueLocation(e.target.value)}
              placeholder="e.g. Miyapur Crossroads, Bachupally Highway"
              required
            />
          </div>

          <div className="mt-4">
            <Textarea
              label="Initial Health Condition / Clinical Assessment"
              value={healthCondition}
              onChange={(e) => setHealthCondition(e.target.value)}
              placeholder="Describe injuries, fractures, dehydration, skin infections, or critical vitals..."
              rows={2}
            />
          </div>
        </div>

        {/* Section 3: Care Status & Adoption Availability */}
        <div className="pt-2 border-t border-[#21201E]/8 dark:border-white/8">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#A22C2A] mb-3">
            3. Operational Status &amp; Adoption Readiness
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#4A453E] dark:text-[#DFDAD3]">
                Care Status Pipeline *
              </label>
              <select
                value={careStatus}
                onChange={(e) => setCareStatus(e.target.value as CareStatus)}
                className="w-full bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/12 dark:border-white/10 rounded-xl p-2.5 text-sm text-[#1C1B19] dark:text-[#F7F5F2] outline-none"
              >
                <option value="rescued">Rescued (Emergency Intake)</option>
                <option value="under-treatment">Under Treatment (Critical Care / Surgery)</option>
                <option value="recovering">Recovering (Physical Rehabilitation)</option>
                <option value="sheltered">Currently Sheltered (Sanctuary Resident)</option>
                <option value="released">Released / Rehomed</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#4A453E] dark:text-[#DFDAD3]">
                Public Adoption Availability *
              </label>
              <select
                value={adoptionAvailability}
                onChange={(e) => setAdoptionAvailability(e.target.value as AdoptionAvailability)}
                className="w-full bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/12 dark:border-white/10 rounded-xl p-2.5 text-sm text-[#1C1B19] dark:text-[#F7F5F2] outline-none"
              >
                <option value="unavailable">Unavailable (Medical Hold / Long-term sanctuary)</option>
                <option value="available">Available for Adoption</option>
                <option value="paused">Temporarily Paused (Reviewing Applications)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 4: Public Story & Biography */}
        <div className="pt-2 border-t border-[#21201E]/8 dark:border-white/8">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#A22C2A] mb-3">
            4. Public Narrative &amp; Rescue Story
          </h4>
          <div className="space-y-4">
            <Input
              label="Short Bio / Personality Highlights"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Friendly, playful puppy who loves belly rubs and children..."
            />
            <Textarea
              label="Detailed Rescue Story"
              value={rescueStory}
              onChange={(e) => setRescueStory(e.target.value)}
              placeholder="Narrate the circumstances under which the animal was rescued and the emergency team's intervention..."
              rows={3}
            />
          </div>
        </div>

        {/* Section 5: Media & Photographs */}
        <div className="pt-2 border-t border-[#21201E]/8 dark:border-white/8">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#A22C2A] mb-3">
            5. Media &amp; Photographs
          </h4>
          <Input
            label="Primary Cover Photograph URL *"
            value={coverPhoto}
            onChange={(e) => setCoverPhoto(e.target.value)}
            placeholder="https://..."
            required
          />

          <div className="mt-3">
            <label className="block text-xs font-medium text-[#4A453E] dark:text-[#DFDAD3] mb-1.5">
              Additional Gallery Photographs
            </label>
            <div className="flex gap-2">
              <Input
                value={additionalPhotoInput}
                onChange={(e) => setAdditionalPhotoInput(e.target.value)}
                placeholder="Paste image URL..."
              />
              <Button type="button" variant="secondary" onClick={handleAddPhoto}>
                Add
              </Button>
            </div>

            {additionalPhotos.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {additionalPhotos.map((photo, i) => (
                  <div
                    key={i}
                    className="relative w-16 h-16 rounded-xl overflow-hidden border border-[#21201E]/10 group"
                  >
                    <img
                      src={photo}
                      alt="Gallery thumbnail"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(i)}
                      className="absolute inset-0 bg-red-600/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#21201E]/8 dark:border-white/8">
          <Button variant="outline" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="brand" type="submit" isLoading={isSubmitting}>
            Save &amp; Publish Animal Profile
          </Button>
        </div>
      </form>
    </Modal>
  );
};
