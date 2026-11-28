"use client";

import React from "react";
import { ArrowRight, Heart, PawPrint, Sparkles, Shield, Play } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useAdmin } from "@/lib/store";

export interface HeroSectionProps {
  onMeetAnimals: () => void;
  onDonate: () => void;
  onOpenVideo?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onMeetAnimals,
  onDonate,
  onOpenVideo,
}) => {
  const { homepageSections } = useAdmin();
  const heroConfig = homepageSections.find((s) => s.key === "hero");

  const headline = heroConfig?.heading || "Every Life Deserves a Second Chance.";
  const description =
    heroConfig?.description ||
    "Rescuing, healing and giving abandoned animals a chance to experience love, safety and dignified care in Bachupally, Hyderabad.";

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#FAF8F5] dark:bg-[#131211] pt-8 pb-16 sm:py-20"
    >
      {/* Background Organic Gradients & Textures */}
      <div className="absolute inset-0 bg-subtle-pattern pointer-events-none opacity-40" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#A22C2A]/10 via-[#EFE7DA]/40 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          {/* Eyebrow Milestone Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8F5] dark:bg-white/5 border border-[#21201E]/10 dark:border-white/10 shadow-subtle animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-[#A22C2A] animate-ping" />
            <span className="text-xs font-semibold text-[#1C1B19] dark:text-[#F7F5F2] tracking-wide">
              Bachupally, Hyderabad • 24/7 Emergency Care
            </span>
            <span className="text-[#8C8478]">•</span>
            <span className="text-[11px] text-[#A22C2A] font-bold">1,255+ Rescues</span>
          </div>

          {/* Master Editorial Headline with Word-by-Word Reveal */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2] leading-[1.08] text-balance">
            {headline}
          </h1>

          {/* Supporting Narrative */}
          <p className="text-base sm:text-lg text-[#5C564E] dark:text-[#B5AFA6] leading-relaxed max-w-2xl mx-auto text-balance">
            {description}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <Button
              variant="brand"
              size="lg"
              onClick={onMeetAnimals}
              rightIcon={<ArrowRight className="w-4 h-4 ml-1" />}
              className="shadow-glow text-sm"
            >
              Meet Our Animals
            </Button>

            <Button
              variant="secondary"
              size="lg"
              onClick={onDonate}
              leftIcon={<Heart className="w-4 h-4 text-[#A22C2A] fill-[#A22C2A]" />}
              className="text-sm bg-white dark:bg-[#1C1B19]"
            >
              Support Our Mission
            </Button>
          </div>
        </div>

        {/* Living Animal Cutout Visual Composition */}
        <div className="mt-12 sm:mt-16 relative max-w-5xl mx-auto">
          {/* Main Visual Frame */}
          <div className="relative rounded-3xl overflow-hidden aspect-[16/9] max-h-[460px] shadow-2xl border-4 border-white dark:border-[#21201E] bg-[#21201E]">
            {/* Background Image / Sanctuary Ambience */}
            <img
              src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1600&q=80"
              alt="Jeeva Vatsalya Sanctuary dogs in green pasture"
              className="w-full h-full object-cover opacity-90 transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

            {/* Living Animal Left Subject (Dog entering softly from left) */}
            <div className="absolute bottom-0 left-4 sm:left-10 w-44 sm:w-64 transform translate-y-2 hover:-translate-y-2 transition-transform duration-500 pointer-events-auto">
              <img
                src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80"
                alt="Happy rescued Indie dog Kaala"
                className="w-full h-auto rounded-2xl shadow-2xl border-2 border-white/60"
              />
              <div className="absolute -bottom-2 -left-2 px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md text-white text-[10px] font-semibold flex items-center gap-1 shadow-md">
                <PawPrint className="w-3 h-3 text-[#A22C2A]" />
                <span>Kaala (Rescued &amp; Recovering)</span>
              </div>
            </div>

            {/* Living Animal Right Subject (Cat settling peacefully on right) */}
            <div className="absolute bottom-6 right-4 sm:right-10 w-36 sm:w-52 transform hover:-translate-y-2 transition-transform duration-500 pointer-events-auto hidden sm:block">
              <img
                src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=500&q=80"
                alt="Sundari the calico cat"
                className="w-full h-auto rounded-2xl shadow-2xl border-2 border-white/60"
              />
              <div className="absolute -bottom-2 -right-2 px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md text-white text-[10px] font-semibold flex items-center gap-1 shadow-md">
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>Sundari (Adoption Ready)</span>
              </div>
            </div>

            {/* Overlay Sanctuary Badge */}
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-xs flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-medium">Bachupally Sanctuary Grounds</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
