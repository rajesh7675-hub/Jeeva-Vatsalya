"use client";

import React, { useState } from "react";
import { Heart, CreditCard, ShieldCheck, CheckCircle2, Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";

export interface DonateSectionProps {
  onOpenDonateModal: (purpose?: string) => void;
}

export const DonateSection: React.FC<DonateSectionProps> = ({ onOpenDonateModal }) => {
  const [selectedPreset, setSelectedPreset] = useState<number>(1000);

  return (
    <section id="donate" className="py-24 bg-white dark:bg-[#181716] border-y border-[#21201E]/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#21201E] via-[#2B2824] to-[#1C1B19] text-white p-8 sm:p-14 shadow-2xl relative overflow-hidden border border-white/10">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Emotion & Urgency */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A22C2A] text-white text-[11px] font-bold tracking-wide">
                <Heart className="w-3.5 h-3.5 fill-current" />
                <span>Every Rupee Directly Heals a Life</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-white leading-tight">
                Support Emergency Rescues and Lifelong Sanctuary Care.
              </h2>

              <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
                Jeeva Vatsalya depends on the goodwill of compassionate citizens. Your donations directly supply emergency antibiotics, orthopedic implants, milk for orphaned pups, and fresh green fodder for rescued horses and cattle.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-white/75">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Indian 80G Tax Exemption Eligible</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>256-bit Encrypted Razorpay Checkout</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Quick-Giving Card */}
            <div className="lg:col-span-5 bg-white text-[#1C1B19] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
              <div className="text-center">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#A22C2A]">
                  Select Donation Amount
                </span>
                <div className="text-3xl font-serif font-bold mt-1">
                  ₹{selectedPreset.toLocaleString("en-IN")}
                </div>
                <p className="text-[11px] text-[#8C8478] mt-0.5">
                  Provides 4 days of specialized clinical nutrition
                </p>
              </div>

              {/* Preset Amount Pills */}
              <div className="grid grid-cols-4 gap-2">
                {[250, 500, 1000, 2500].map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setSelectedPreset(amt)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                      selectedPreset === amt
                        ? "bg-[#A22C2A] text-white border-[#A22C2A] shadow-subtle"
                        : "bg-[#FAF8F5] border-[#21201E]/12 text-[#1C1B19] hover:border-[#A22C2A]"
                    }`}
                  >
                    ₹{amt}
                  </button>
                ))}
              </div>

              <Button
                variant="brand"
                size="lg"
                onClick={() => onOpenDonateModal()}
                className="w-full shadow-glow"
                leftIcon={<Heart className="w-4 h-4 fill-current" />}
              >
                Donate ₹{selectedPreset.toLocaleString("en-IN")} via Razorpay
              </Button>

              <div className="text-center text-[10px] text-[#8C8478]">
                Instant 80G certificate dispatched directly to your email.
              </div>
            </div>
          </div>

          {/* Background Decorative Aura */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-[#A22C2A]/25 blur-3xl pointer-events-none" />
        </div>
      </div>
    </section>
  );
};
