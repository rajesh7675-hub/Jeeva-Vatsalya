"use client";

import React, { useState } from "react";
import { MessageCircle, Siren, ShieldAlert, X } from "lucide-react";
import { useAdmin } from "@/lib/store";

export interface FloatingActionsProps {
  onOpenRescueModal: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({
  onOpenRescueModal,
}) => {
  const { settings } = useAdmin();
  const [showRescueTooltip, setShowRescueTooltip] = useState(true);

  // WhatsApp link construction using official wa.me format
  const sanitizedPhone = settings.whatsAppNumber.replace(/[^0-9]/g, "");
  const encodedMessage = encodeURIComponent(settings.defaultWhatsAppMessage);
  const whatsAppUrl = `https://wa.me/${sanitizedPhone}?text=${encodedMessage}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      {/* 1. Emergency Rescue Floating Action */}
      <div className="relative group">
        {showRescueTooltip && (
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#21201E] text-white text-xs shadow-elevated whitespace-nowrap animate-fade-in border border-white/10">
            <span className="w-2 h-2 rounded-full bg-[#A22C2A] animate-ping" />
            <span className="font-semibold text-white">Report Animal in Distress</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowRescueTooltip(false);
              }}
              className="ml-1 text-white/60 hover:text-white"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )}

        <button
          onClick={onOpenRescueModal}
          className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#A22C2A] text-white shadow-elevated hover:bg-[#8E2321] active:scale-95 transition-all duration-200 group border-2 border-white/40 ring-4 ring-[#A22C2A]/20"
          aria-label="Report an Animal in Need of Emergency Rescue"
        >
          <Siren className="w-5 h-5 animate-bounce text-white" />
          <span className="text-xs font-bold tracking-wide uppercase pr-0.5">
            Emergency Rescue
          </span>
        </button>
      </div>

      {/* 2. Floating WhatsApp Button (Fixed separate stack, wa.me direct chat) */}
      <a
        href={whatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] text-white shadow-elevated hover:bg-[#20BD5A] active:scale-95 transition-all duration-200 hover:shadow-glow group relative"
        aria-label="Chat with Jeeva Vatsalya on WhatsApp"
        title="Chat with Jeeva Vatsalya on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="sr-only">Chat with Jeeva Vatsalya on WhatsApp</span>
      </a>
    </div>
  );
};
