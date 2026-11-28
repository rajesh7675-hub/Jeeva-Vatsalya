"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Animal } from "@/types";
import {
  Heart,
  UserCheck,
  History,
  Calendar,
  MapPin,
  CheckCircle2,
  Stethoscope,
  Share2,
  X,
  PawPrint,
} from "lucide-react";

export interface PublicAnimalDetailModalProps {
  animal: Animal | null;
  isOpen: boolean;
  onClose: () => void;
  onAdopt: (animal: Animal) => void;
  onSponsor: (animal: Animal) => void;
}

export const PublicAnimalDetailModal: React.FC<PublicAnimalDetailModalProps> = ({
  animal,
  isOpen,
  onClose,
  onAdopt,
  onSponsor,
}) => {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  if (!animal) return null;

  const currentPhoto = selectedPhoto || animal.coverPhoto;
  const isAdoptable =
    animal.adoptionAvailability === "available" && animal.adoptionStatus !== "adopted";

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Meet ${animal.name} at Jeeva Vatsalya`,
        text: `Read ${animal.name}'s rescue and recovery story at Jeeva Vatsalya Sanctuary in Hyderabad.`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      showCloseButton={false}
    >
      <div className="relative -m-6 flex flex-col md:flex-row overflow-hidden max-h-[85vh]">
        {/* Left Side: Editorial Photography Gallery */}
        <div className="w-full md:w-1/2 bg-[#21201E] relative flex flex-col justify-between p-4 min-h-[320px] md:min-h-[500px]">
          <div className="relative flex-1 rounded-2xl overflow-hidden aspect-[4/3] md:aspect-auto">
            <img
              src={currentPhoto}
              alt={animal.name}
              className="w-full h-full object-cover transition-all duration-300"
            />
            <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
              <Badge
                variant={
                  animal.careStatus === "under-treatment"
                    ? "amber"
                    : animal.careStatus === "recovering"
                    ? "heal"
                    : "brand"
                }
                size="sm"
                dot
              >
                {animal.careStatus.replace("-", " ").toUpperCase()}
              </Badge>
              {animal.adoptionStatus === "adopted" && (
                <Badge variant="heal" size="sm">
                  Adopted Forever
                </Badge>
              )}
            </div>
          </div>

          {/* Thumbnails row */}
          {animal.additionalPhotos && animal.additionalPhotos.length > 0 && (
            <div className="flex gap-2 pt-3 overflow-x-auto no-scrollbar">
              <button
                onClick={() => setSelectedPhoto(animal.coverPhoto)}
                className={`w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                  currentPhoto === animal.coverPhoto
                    ? "border-white scale-105"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={animal.coverPhoto}
                  alt={animal.name}
                  className="w-full h-full object-cover"
                />
              </button>
              {animal.additionalPhotos.map((photo, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedPhoto(photo)}
                  className={`w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                    currentPhoto === photo
                      ? "border-white scale-105"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={photo}
                    alt={`Photo ${idx}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Translucent macOS-Inspired Information Panel */}
        <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto flex flex-col justify-between space-y-5 bg-[#FAF8F5]/95 dark:bg-[#1C1B19]/95 backdrop-blur-md">
          {/* Top Bar with Close & Share */}
          <div className="flex items-start justify-between">
            <div>
              <span className="font-mono text-[11px] text-[#A22C2A] font-semibold">
                {animal.identifier}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#1C1B19] dark:text-[#F7F5F2] mt-0.5">
                {animal.name}
              </h2>
              <div className="text-xs text-[#5C564E] dark:text-[#B5AFA6] capitalize mt-0.5">
                {animal.species} • {animal.breed} • {animal.gender} • {animal.estimatedAge}
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handleShare}
                className="p-2 rounded-xl text-[#8C8478] hover:text-[#1C1B19] hover:bg-black/5 transition-colors"
                title="Share Profile"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-[#8C8478] hover:text-[#1C1B19] hover:bg-black/5 transition-colors"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Rescue Circumstances */}
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-1.5 text-[#8C8478]">
              <MapPin className="w-3.5 h-3.5 text-[#A22C2A]" />
              <span>Rescue Location: {animal.rescueLocation}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#8C8478]">
              <Calendar className="w-3.5 h-3.5 text-[#A22C2A]" />
              <span>Intake Date: {animal.rescueDate}</span>
            </div>
          </div>

          {/* Clinical Health & Personality Story */}
          <div className="space-y-3 text-xs leading-relaxed">
            <div className="p-3.5 rounded-xl bg-white dark:bg-white/5 border border-[#21201E]/8">
              <div className="flex items-center gap-1.5 font-semibold text-[#A22C2A] mb-1">
                <Stethoscope className="w-3.5 h-3.5" />
                <span>Clinical Rehabilitation Summary</span>
              </div>
              <p className="text-[#1C1B19] dark:text-[#F7F5F2]">
                {animal.healthCondition}
              </p>
            </div>

            <div className="space-y-1.5">
              <span className="text-[10px] uppercase font-bold text-[#8C8478]">
                Rescue &amp; Healing Story
              </span>
              <p className="text-[#5C564E] dark:text-[#B5AFA6] whitespace-pre-line">
                {animal.rescueStory || animal.description}
              </p>
            </div>

            {/* Temperament Matrix (if adoption profile available) */}
            {animal.adoptionInfo && (
              <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                <div className="p-2 rounded-lg bg-white dark:bg-white/5 border border-[#21201E]/6 flex items-center justify-between">
                  <span>Good with Dogs:</span>
                  <strong className="text-[#2D6A4F]">
                    {animal.adoptionInfo.goodWithDogs ? "Yes" : "Prefer Solo"}
                  </strong>
                </div>
                <div className="p-2 rounded-lg bg-white dark:bg-white/5 border border-[#21201E]/6 flex items-center justify-between">
                  <span>Good with Children:</span>
                  <strong className="text-[#2D6A4F]">
                    {animal.adoptionInfo.goodWithChildren ? "Gentle" : "Adults"}
                  </strong>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Action Triggers */}
          <div className="pt-4 border-t border-[#21201E]/8 space-y-2">
            {animal.adoptionStatus === "adopted" ? (
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-xs text-center font-medium">
                ✓ Happily Adopted by a Forever Family in Hyderabad
              </div>
            ) : (
              <div className="flex items-center gap-2">
                {isAdoptable ? (
                  <Button
                    variant="brand"
                    size="md"
                    className="flex-1"
                    onClick={() => {
                      onClose();
                      onAdopt(animal);
                    }}
                    leftIcon={<UserCheck className="w-4 h-4" />}
                  >
                    Adopt {animal.name}
                  </Button>
                ) : (
                  <Button
                    variant="secondary"
                    size="md"
                    className="flex-1 opacity-70 cursor-not-allowed"
                    disabled
                  >
                    Medical Hold / In Recovery
                  </Button>
                )}

                <Button
                  variant="outline"
                  size="md"
                  onClick={() => {
                    onClose();
                    onSponsor(animal);
                  }}
                  leftIcon={<Heart className="w-4 h-4 text-[#A22C2A]" />}
                >
                  Virtually Sponsor
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
};
