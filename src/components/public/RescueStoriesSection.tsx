"use client";

import React, { useState } from "react";
import { ArrowRight, History, CheckCircle2, Stethoscope, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export interface RescueStoriesSectionProps {
  onViewAnimalDetail?: (animalId: string) => void;
}

export const RescueStoriesSection: React.FC<RescueStoriesSectionProps> = ({
  onViewAnimalDetail,
}) => {
  // Before / After slider position state (0 to 100%)
  const [sliderPos, setSliderPos] = useState(50);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);

  const stories = [
    {
      id: "an-01",
      name: "Kaala",
      title: "From Highway Collision to Confident Steps",
      species: "Indie Dog • 2.5 Years",
      rescueLocation: "Miyapur Junction Highway",
      story:
        "Found immobilized by a fast-moving divider in heavy rain with multiple pelvic fractures. Admitted directly into Bachupally ICU where orthopedic pinning and 6 weeks of hydrotherapy restored full pain-free mobility.",
      beforeImage:
        "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80",
      afterImage:
        "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80",
      milestone: "95% Callus Bone Fusion Achieved",
      status: "Recovering & Ready for Adoption",
    },
    {
      id: "an-02",
      name: "Sundari",
      title: "Healing an Infected Aural Hematoma",
      species: "Domestic Calico Short Hair",
      rescueLocation: "Bachupally Residential Cellar",
      story:
        "Trapped in an underground parking shaft with severe bilateral ear swelling and flea anemia. Our surgical team performed mattress suture drainage and gentle socialization in our quiet kitten nursery.",
      beforeImage:
        "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=800&q=80",
      afterImage:
        "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
      milestone: "Complete Ear Re-epithelialization",
      status: "Fully Healed & Available for Home",
    },
  ];

  const current = stories[activeStoryIndex];

  return (
    <section id="rescue-stories" className="py-24 bg-white dark:bg-[#181716] border-y border-[#21201E]/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A22C2A] mb-2">
              <History className="w-4 h-4" />
              <span>Real Rescue &amp; Recovery Documentaries</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
              Journeys from Pain to Peace.
            </h2>
          </div>

          {/* Story Selector Tabs */}
          <div className="flex items-center gap-2">
            {stories.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => {
                  setActiveStoryIndex(idx);
                  setSliderPos(50);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  activeStoryIndex === idx
                    ? "bg-[#21201E] text-white border-[#21201E] dark:bg-white dark:text-[#21201E]"
                    : "bg-[#FAF8F5] border-[#21201E]/10 text-[#5C564E] hover:border-[#A22C2A]"
                }`}
              >
                {s.name}&apos;s Recovery
              </button>
            ))}
          </div>
        </div>

        {/* Featured Story Before/After Split Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#FAF8F5] dark:bg-[#131211] rounded-3xl p-6 sm:p-10 border border-[#21201E]/8">
          {/* Left Column: Interactive Before/After Photo Comparison Slider */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl select-none group border-2 border-white dark:border-[#21201E]">
              {/* After Image (Background) */}
              <img
                src={current.afterImage}
                alt={`${current.name} fully recovered`}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <span className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-emerald-600/90 text-white text-xs font-bold z-10 shadow-lg">
                After: Recovered &amp; Thriving
              </span>

              {/* Before Image (Clipped Overlay) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPos}%` }}
              >
                <img
                  src={current.beforeImage}
                  alt={`${current.name} upon intake`}
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ width: "100%", height: "100%", maxWidth: "none" }}
                />
                <span className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-black/75 text-white text-xs font-bold shadow-lg">
                  Before: Day of Rescue
                </span>
              </div>

              {/* Draggable Divider Line */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl cursor-ew-resize flex items-center justify-center z-20"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="w-8 h-8 rounded-full bg-white shadow-xl flex items-center justify-center text-[#21201E] text-[10px] font-bold border border-[#21201E]/10">
                  ↔
                </div>
              </div>

              {/* Slider Input Range */}
              <input
                type="range"
                min="5"
                max="95"
                value={sliderPos}
                onChange={(e) => setSliderPos(parseFloat(e.target.value))}
                className="absolute inset-0 opacity-0 cursor-ew-resize z-30 w-full h-full"
                aria-label="Drag before and after comparison slider"
              />
            </div>
            <div className="text-center text-[11px] text-[#8C8478] mt-3">
              ← Drag slider horizontally to compare intake condition vs. healed recovery →
            </div>
          </div>

          {/* Right Column: Documentary Story Narrative */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-1">
              <Badge variant="heal" size="sm" dot>
                {current.status}
              </Badge>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1C1B19] dark:text-[#F7F5F2] pt-1">
                {current.title}
              </h3>
              <div className="text-xs text-[#8C8478]">
                {current.species} • Rescued at {current.rescueLocation}
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#5C564E] dark:text-[#B5AFA6] leading-relaxed">
              {current.story}
            </p>

            <div className="p-3.5 rounded-xl bg-white dark:bg-white/5 border border-[#21201E]/8 space-y-1 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-[#2D6A4F]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Clinical Milestone:</span>
              </div>
              <p className="text-[#1C1B19] dark:text-[#F7F5F2]">
                {current.milestone}
              </p>
            </div>

            <div className="pt-2">
              <Button
                variant="brand"
                size="sm"
                onClick={() => onViewAnimalDetail?.(current.id)}
                rightIcon={<ArrowRight className="w-4 h-4 ml-1" />}
              >
                Inspect {current.name}&apos;s Medical Journey
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
