"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { useAdmin } from "@/lib/store";
import { Campaign } from "@/types";
import { Users, CheckCircle2, Calendar, MapPin, Sparkles } from "lucide-react";

export interface PublicCampaignRegisterModalProps {
  campaign: Campaign | null;
  isOpen: boolean;
  onClose: () => void;
}

export const PublicCampaignRegisterModal: React.FC<PublicCampaignRegisterModalProps> = ({
  campaign,
  isOpen,
  onClose,
}) => {
  const { updateCampaign, showToast } = useAdmin();

  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [numberOfParticipants, setNumberOfParticipants] = useState("1");
  const [optionalMessage, setOptionalMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  if (!campaign) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !mobileNumber.trim()) return;

    setIsSubmitting(true);
    const count = parseInt(numberOfParticipants) || 1;

    setTimeout(() => {
      const newReg = {
        id: "reg-" + Date.now(),
        campaignId: campaign.id,
        fullName: fullName.trim(),
        mobileNumber: mobileNumber.trim(),
        email: email.trim(),
        numberOfParticipants: count,
        optionalMessage: optionalMessage.trim(),
        status: "confirmed" as const,
        registeredAt: new Date().toISOString(),
      };

      // Update campaign in store
      updateCampaign(campaign.id, {
        currentParticipants: (campaign.currentParticipants || 0) + count,
        registrations: [newReg, ...(campaign.registrations || [])],
      });

      setIsSubmitting(false);
      setIsConfirmed(true);
      showToast(`Registration confirmed for ${campaign.title}!`, "success");
    }, 500);
  };

  const handleReset = () => {
    setIsConfirmed(false);
    setFullName("");
    setMobileNumber("");
    setEmail("");
    setOptionalMessage("");
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleReset}
      title={
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-600" />
          <span>Join Campaign as Volunteer</span>
        </div>
      }
      description={campaign.title}
      size="md"
    >
      {isConfirmed ? (
        <div className="py-6 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#2D6A4F]">
              Volunteer Enrolled Successfully
            </span>
            <h3 className="text-xl font-bold text-[#1C1B19]">
              See You on the Field, {fullName}!
            </h3>
            <p className="text-xs text-[#5C564E] max-w-sm mx-auto leading-relaxed mt-2">
              Our drive coordinator will reach you on <strong>{mobileNumber}</strong> prior to the start date with route details and safety guidelines.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#21201E]/8 text-left text-xs space-y-1.5 max-w-sm mx-auto">
            <div className="flex items-center gap-1.5 text-[#8C8478]">
              <Calendar className="w-3.5 h-3.5 text-[#A22C2A]" />
              <span>Dates: {campaign.startDate} to {campaign.endDate}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#8C8478]">
              <MapPin className="w-3.5 h-3.5 text-[#A22C2A]" />
              <span className="truncate">{campaign.location}</span>
            </div>
          </div>

          <div className="pt-2">
            <Button variant="brand" size="md" onClick={handleReset}>
              Done &amp; Return
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 pt-1 text-xs">
          <Input
            label="Full Name *"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Vikramaditya Rao"
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Mobile Number (WhatsApp) *"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              placeholder="+91 98490 12345"
              required
            />
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vikram@gmail.com"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-[#1C1B19]">
              Number of Participating Volunteers
            </label>
            <select
              value={numberOfParticipants}
              onChange={(e) => setNumberOfParticipants(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-[#21201E]/12 rounded-xl p-2.5 text-xs outline-none"
            >
              <option value="1">1 Person (Just Me)</option>
              <option value="2">2 Persons (With a Friend/Family)</option>
              <option value="3">3–5 Persons (Group)</option>
              <option value="6">6+ Persons (Corporate / College Team)</option>
            </select>
          </div>

          <Textarea
            label="Preferred Area or Experience (Optional)"
            value={optionalMessage}
            onChange={(e) => setOptionalMessage(e.target.value)}
            placeholder="e.g. I live near Miyapur crossroads and can help coordinate 10 water bowls..."
            rows={2}
          />

          <div className="pt-3 border-t border-[#21201E]/8 flex items-center justify-end gap-2">
            <Button variant="outline" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="brand" type="submit" isLoading={isSubmitting}>
              Confirm Volunteer Registration
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};
