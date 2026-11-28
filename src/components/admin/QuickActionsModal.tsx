"use client";

import React from "react";
import { Modal } from "@/components/ui/Modal";
import {
  PawPrint,
  Megaphone,
  CreditCard,
  Image,
  Layers,
  Heart,
  Globe,
  FileText,
} from "lucide-react";

export interface QuickActionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAction: (actionKey: string) => void;
}

export const QuickActionsModal: React.FC<QuickActionsModalProps> = ({
  isOpen,
  onClose,
  onSelectAction,
}) => {
  const actions = [
    {
      key: "add-animal",
      title: "Add Rescued Animal",
      desc: "Log emergency intake, medical diagnosis, and photo gallery",
      icon: <PawPrint className="w-5 h-5 text-[#A22C2A]" />,
      bg: "bg-[#A22C2A]/10",
    },
    {
      key: "create-campaign",
      title: "Create Campaign / Drive",
      desc: "Set up vaccination, feeding drive, or water bowl initiative",
      icon: <Megaphone className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
      bg: "bg-blue-500/10",
    },
    {
      key: "record-donation",
      title: "Record Offline / Direct Donation",
      desc: "Issue verified 80G tax receipt for bank transfer or cash",
      icon: <CreditCard className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      bg: "bg-emerald-500/10",
    },
    {
      key: "upload-media",
      title: "Upload Photo or Reel",
      desc: "Add vertical video to 'Life at Jeeva Vatsalya' or animal album",
      icon: <Image className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
      bg: "bg-purple-500/10",
    },
    {
      key: "homepage-studio",
      title: "Open Homepage Studio",
      desc: "Visually reorder sections and update hero headline",
      icon: <Layers className="w-5 h-5 text-[#21201E] dark:text-white" />,
      bg: "bg-[#21201E]/10 dark:bg-white/10",
    },
    {
      key: "review-adoptions",
      title: "Review Adoption Queue",
      desc: "Screen pending adopter applications & 6-month checks",
      icon: <Heart className="w-5 h-5 text-rose-600 dark:text-rose-400" />,
      bg: "bg-rose-500/10",
    },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Quick Operational Actions"
      description="Choose a workflow to perform directly"
      size="md"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        {actions.map((act) => (
          <button
            key={act.key}
            onClick={() => {
              onSelectAction(act.key);
              onClose();
            }}
            className="flex items-start gap-3.5 p-3.5 rounded-2xl border border-[#21201E]/10 dark:border-white/10 hover:border-[#A22C2A]/30 hover:shadow-card bg-[#FAF8F5]/60 dark:bg-white/5 text-left transition-all group"
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${act.bg} group-hover:scale-105 transition-transform`}
            >
              {act.icon}
            </div>
            <div>
              <div className="text-xs font-semibold text-[#1C1B19] dark:text-[#F7F5F2] group-hover:text-[#A22C2A] transition-colors">
                {act.title}
              </div>
              <div className="text-[11px] text-[#5C564E] dark:text-[#B5AFA6] mt-0.5 line-clamp-2">
                {act.desc}
              </div>
            </div>
          </button>
        ))}
      </div>
    </Modal>
  );
};
