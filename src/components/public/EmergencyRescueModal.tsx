"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { useAdmin } from "@/lib/store";
import {
  Siren,
  MapPin,
  Camera,
  Upload,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Phone,
  Shield,
  LocateFixed,
} from "lucide-react";

export interface EmergencyRescueModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyRescueModal: React.FC<EmergencyRescueModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { addAnimal, updateEnquiryStatus, showToast } = useAdmin();

  // Form states
  const [species, setSpecies] = useState("dog");
  const [conditionUrgency, setConditionUrgency] = useState("fracture");
  const [conditionDesc, setConditionDesc] = useState("");
  const [locationText, setLocationText] = useState("");
  const [isLocating, setIsLocating] = useState(false);
  const [photoUrl, setPhotoUrl] = useState(
    "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80"
  );
  const [reporterName, setReporterName] = useState("");
  const [reporterPhone, setReporterPhone] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(true);

  // Success state
  const [submittedCaseId, setSubmittedCaseId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDetectLocation = () => {
    setIsLocating(true);
    setTimeout(() => {
      setLocationText("Near Silver Oaks School, Bowrampet - Bachupally Road, Hyderabad (GPS: 17.5412° N, 78.3842° E)");
      setIsLocating(false);
      showToast("GPS coordinates acquired successfully", "info");
    }, 800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reporterPhone.trim() || !locationText.trim()) return;

    setIsSubmitting(true);
    const caseId = `JV-REC-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    setTimeout(() => {
      // Automatically register intake report into operational records
      addAnimal({
        slug: `emergency-rescue-${Date.now()}`,
        name: `Rescued ${species.toUpperCase()} (${caseId.slice(-4)})`,
        identifier: caseId,
        species: species as any,
        breed: "Local Rescue Triage",
        gender: "unknown",
        estimatedAge: "TBD on Intake",
        rescueDate: new Date().toISOString().split("T")[0],
        rescueLocation: locationText,
        healthCondition: `URGENT [${conditionUrgency.toUpperCase()}]: ${conditionDesc || "Awaiting ambulance on-site examination"}`,
        careStatus: "rescued",
        adoptionAvailability: "unavailable",
        adoptionStatus: "not-adopted",
        description: `Emergency alert reported by citizen ${reporterName || "Caller"} (${reporterPhone}). Dispatch team en route.`,
        rescueStory: `Reported in emergency distress at ${locationText}. Dispatch coordinated by Bachupally Trauma Unit.`,
        coverPhoto: photoUrl,
        additionalPhotos: [],
        videos: [],
        medicalHistory: [],
        treatmentUpdates: [],
        rehabilitationJourney: [
          {
            id: "rh-" + Date.now(),
            milestone: "Emergency SOS Admitted",
            date: new Date().toISOString().split("T")[0],
            status: "in-progress",
            notes: "Ambulance dispatched to reported location.",
          },
        ],
        activityTimeline: [
          {
            id: "act-" + Date.now(),
            timestamp: new Date().toLocaleTimeString(),
            actor: `Reporter ${reporterName} (${reporterPhone})`,
            action: "Emergency Rescue Reported",
            details: `Case ${caseId} reported at ${locationText}`,
          },
        ],
        featured: false,
      });

      setSubmittedCaseId(caseId);
      setIsSubmitting(false);
    }, 600);
  };

  const handleReset = () => {
    setSubmittedCaseId(null);
    setConditionDesc("");
    setLocationText("");
    setReporterName("");
    setReporterPhone("");
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleReset}
      title={
        <div className="flex items-center gap-2">
          <Siren className="w-5 h-5 text-[#A22C2A]" />
          <span>Report an Animal in Emergency Need</span>
        </div>
      }
      description="24/7 Animal Ambulance & Emergency Rescue Dispatch (Bachupally, Hyderabad)"
      size="lg"
    >
      {submittedCaseId ? (
        /* Confirmation Screen */
        <div className="py-6 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center shadow-subtle">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#A22C2A]">
              SOS Dispatch Alert Confirmed
            </span>
            <h3 className="text-xl font-bold text-[#1C1B19]">
              Emergency Case Reference #{submittedCaseId}
            </h3>
            <p className="text-xs text-[#5C564E] max-w-md mx-auto leading-relaxed mt-2">
              Our 24/7 emergency veterinary ambulance unit has been notified. Estimated rescue response time: <strong>under 25–35 minutes</strong> in the Bachupally / Miyapur zone.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#21201E]/8 max-w-md mx-auto text-left text-xs space-y-2">
            <div className="flex items-center justify-between text-[#8C8478]">
              <span>Reported Location:</span>
              <strong className="text-[#1C1B19] truncate max-w-[200px]">{locationText}</strong>
            </div>
            <div className="flex items-center justify-between text-[#8C8478]">
              <span>Emergency Coordinator:</span>
              <strong className="text-[#2D6A4F]">+91 94400 99911</strong>
            </div>
          </div>

          <div className="pt-2">
            <Button variant="brand" size="md" onClick={handleReset}>
              Done &amp; Return to Website
            </Button>
          </div>
        </div>
      ) : (
        /* Intake Form */
        <form onSubmit={handleSubmit} className="space-y-5 pt-2 text-xs">
          {/* Step 1: Species & Urgency */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[#1C1B19]">
                Animal Species in Need *
              </label>
              <select
                value={species}
                onChange={(e) => setSpecies(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-[#21201E]/12 rounded-xl p-2.5 text-xs outline-none"
              >
                <option value="dog">Canine (Street Dog / Puppy)</option>
                <option value="cat">Feline (Cat / Kitten)</option>
                <option value="bovine">Bovine (Cow / Bull / Injured Calf)</option>
                <option value="equine">Equine (Horse / Pony / Donkey)</option>
                <option value="bird">Avian (Bird / Kite / Pigeon)</option>
                <option value="other">Other Sanctuary Animal</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[#1C1B19]">
                Urgency &amp; Condition Triage *
              </label>
              <select
                value={conditionUrgency}
                onChange={(e) => setConditionUrgency(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-[#21201E]/12 rounded-xl p-2.5 text-xs outline-none font-medium text-[#A22C2A]"
              >
                <option value="fracture">Severe Bone Fracture / Hit &amp; Run</option>
                <option value="bleeding">Acute Bleeding / Open Laceration</option>
                <option value="unconscious">Unconscious / Heat Stroke</option>
                <option value="trapped">Trapped in Drain / High Risk</option>
                <option value="maggots">Severe Maggot Wound / Infection</option>
                <option value="general">Weak / Malnourished / Dehydrated</option>
              </select>
            </div>
          </div>

          {/* Step 2: Location with GPS detect */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold text-[#1C1B19]">
                Exact Rescue Location in Hyderabad *
              </label>
              <button
                type="button"
                onClick={handleDetectLocation}
                disabled={isLocating}
                className="text-[11px] text-[#A22C2A] font-semibold flex items-center gap-1 hover:underline"
              >
                <LocateFixed className="w-3.5 h-3.5" />
                <span>{isLocating ? "Acquiring GPS..." : "Auto-Detect My GPS Location"}</span>
              </button>
            </div>
            <Input
              value={locationText}
              onChange={(e) => setLocationText(e.target.value)}
              placeholder="e.g. Near Miyapur Metro Pillar 82, Bachupally Crossroads..."
              required
              leftIcon={<MapPin className="w-4 h-4 text-[#A22C2A]" />}
            />
          </div>

          {/* Step 3: Condition Details & Photo */}
          <div className="space-y-3">
            <Textarea
              label="Describe What You Observe"
              value={conditionDesc}
              onChange={(e) => setConditionDesc(e.target.value)}
              placeholder="Describe animal's behavior, ability to stand, visible wounds, or exact landmark nearby..."
              rows={2}
            />

            <Input
              label="Photo URL / Upload Link"
              value={photoUrl}
              onChange={(e) => setPhotoUrl(e.target.value)}
              placeholder="https://..."
              hint="Visual evidence helps the ambulance doctor prepare the right surgical kit before dispatch."
              leftIcon={<Camera className="w-4 h-4 text-[#8C8478]" />}
            />
          </div>

          {/* Step 4: Reporter Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#21201E]/8">
            <Input
              label="Your Full Name (Caller)"
              value={reporterName}
              onChange={(e) => setReporterName(e.target.value)}
              placeholder="e.g. Rahul Reddy"
            />
            <Input
              label="Your Mobile Number for Driver Contact *"
              value={reporterPhone}
              onChange={(e) => setReporterPhone(e.target.value)}
              placeholder="+91 98490 12345"
              required
              leftIcon={<Phone className="w-4 h-4 text-[#8C8478]" />}
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer select-none text-[11px] text-[#5C564E]">
            <input
              type="checkbox"
              checked={consentAccepted}
              onChange={(e) => setConsentAccepted(e.target.checked)}
              className="w-4 h-4 rounded text-[#A22C2A]"
              required
            />
            <span>
              I confirm the animal is in immediate distress and agree to be reached by the dispatch ambulance driver.
            </span>
          </label>

          {/* Submit */}
          <div className="flex items-center justify-between pt-3 border-t border-[#21201E]/8">
            <span className="text-[11px] text-[#8C8478]">
              Emergency Hotline: <strong>+91 94400 99911</strong>
            </span>
            <div className="flex gap-2">
              <Button variant="outline" type="button" onClick={onClose}>
                Cancel
              </Button>
              <Button
                variant="brand"
                type="submit"
                isLoading={isSubmitting}
                leftIcon={<Siren className="w-4 h-4" />}
              >
                Dispatch Emergency Rescue
              </Button>
            </div>
          </div>
        </form>
      )}
    </Modal>
  );
};
