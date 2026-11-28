"use client";

import React from "react";
import { ArrowRight, ShieldCheck, Heart, Stethoscope, Compass } from "lucide-react";
import { Button } from "@/components/ui/Button";

export interface StorySectionProps {
  onLearnMore?: () => void;
}

export const StorySection: React.FC<StorySectionProps> = ({ onLearnMore }) => {
  return (
    <section id="about" className="py-24 bg-[#FAF8F5] dark:bg-[#131211] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Asymmetric Editorial Imagery Spread */}
          <div className="lg:col-span-6 relative">
            {/* Primary Large Image */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl border-4 border-white dark:border-[#21201E]">
              <img
                src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=1200&q=80"
                alt="Veterinarian examining a gentle rescued dog at Bachupally"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white text-xs">
                <span className="font-mono text-[10px] text-amber-300 uppercase tracking-wider block">
                  Bachupally Trauma Centre
                </span>
                <span className="font-serif font-bold text-base sm:text-lg">
                  24/7 Critical Surgical Care &amp; Dedicated Rehabilitation Wards
                </span>
              </div>
            </div>

            {/* Secondary Overlapping Floating Card */}
            <div className="absolute -bottom-8 -right-4 sm:-right-8 w-48 sm:w-64 rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-[#21201E] bg-[#21201E] text-white p-4 space-y-2 hidden sm:block">
              <div className="flex items-center gap-2 text-[#A22C2A]">
                <Heart className="w-4 h-4 fill-current" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-white">
                  Compassionate Care
                </span>
              </div>
              <p className="text-xs text-white/80 leading-relaxed">
                Over 150 permanent residents grazing freely in our open green paddocks.
              </p>
            </div>
          </div>

          {/* Right Column: Editorial Narrative & Values */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#A22C2A]">
                Our Story &amp; Sanctuary Vision
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2] leading-[1.15]">
                A Sanctuary Built on Dignity, Compassion, and Healing.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#5C564E] dark:text-[#B5AFA6] leading-relaxed">
              Founded in Bachupally, Hyderabad, <strong>Jeeva Vatsalya</strong> was born out of a critical necessity: the lack of intensive trauma facilities for injured street animals and neglected large equines in the northern zones of Greater Hyderabad.
            </p>

            <p className="text-xs sm:text-sm text-[#5C564E] dark:text-[#B5AFA6] leading-relaxed">
              We are not merely a holding shelter. We provide hospital-grade orthopedic surgery, advanced hydrotherapy rehabilitation, dedicated cattery pods, and lifetime equine pastures for abandoned horses and senior cattle.
            </p>

            {/* 3 Core Sanctuary Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#21201E]/10">
              <div className="space-y-1">
                <span className="font-bold text-sm text-[#1C1B19] dark:text-[#F7F5F2]">
                  Rescue
                </span>
                <p className="text-xs text-[#8C8478]">
                  24/7 emergency dispatch response across Hyderabad North.
                </p>
              </div>

              <div className="space-y-1">
                <span className="font-bold text-sm text-[#1C1B19] dark:text-[#F7F5F2]">
                  Rehabilitate
                </span>
                <p className="text-xs text-[#8C8478]">
                  Full orthopedic recovery, physiotherapy, and proper nutrition.
                </p>
              </div>

              <div className="space-y-1">
                <span className="font-bold text-sm text-[#1C1B19] dark:text-[#F7F5F2]">
                  Rehome
                </span>
                <p className="text-xs text-[#8C8478]">
                  Carefully screened adoptions with 6-month health oversight.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Button
                variant="brand"
                size="md"
                onClick={onLearnMore}
                rightIcon={<ArrowRight className="w-4 h-4 ml-1" />}
              >
                Learn More About Our Team
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
