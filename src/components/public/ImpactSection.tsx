"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, ShieldCheck, Heart, PawPrint, Droplets, Stethoscope } from "lucide-react";
import { useAdmin } from "@/lib/store";

export interface ImpactSectionProps {
  onExploreImpact?: () => void;
}

export const ImpactSection: React.FC<ImpactSectionProps> = ({ onExploreImpact }) => {
  const { animals, campaigns } = useAdmin();

  // Animated counters state
  const [rescuedCount, setRescuedCount] = useState(0);
  const [shelteredCount, setShelteredCount] = useState(0);
  const [adoptedCount, setAdoptedCount] = useState(0);
  const [waterBowlsCount, setWaterBowlsCount] = useState(0);

  useEffect(() => {
    // Smooth single count-up reveal on mount
    const duration = 1200;
    const steps = 30;
    const intervalTime = duration / steps;
    let step = 0;

    const targetRescued = 1255;
    const targetSheltered = 147;
    const targetAdopted = 421;
    const targetBowls = 1500;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setRescuedCount(Math.round(targetRescued * progress));
      setShelteredCount(Math.round(targetSheltered * progress));
      setAdoptedCount(Math.round(targetAdopted * progress));
      setWaterBowlsCount(Math.round(targetBowls * progress));

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  const stats = [
    {
      metric: `${rescuedCount.toLocaleString("en-IN")}+`,
      label: "Animals Rescued",
      desc: "Emergency trauma, hit & run, and critical veterinary interventions",
      icon: <PawPrint className="w-5 h-5 text-[#A22C2A]" />,
      period: "Verified Lifetime Intake",
    },
    {
      metric: `${shelteredCount.toLocaleString("en-IN")}`,
      label: "Currently Sheltered",
      desc: "Permanent sanctuary horses, cattle, and recovering canines",
      icon: <ShieldCheck className="w-5 h-5 text-[#2D6A4F]" />,
      period: "Daily Sanctuary Census",
    },
    {
      metric: `${adoptedCount.toLocaleString("en-IN")}+`,
      label: "Forever Homes",
      desc: "Loving family adoptions backed by our 6-month health tracking",
      icon: <Heart className="w-5 h-5 text-rose-600" />,
      period: "Verified Follow-ups",
    },
    {
      metric: `${waterBowlsCount.toLocaleString("en-IN")}+`,
      label: "Water Bowls Deployed",
      desc: "High summer relief stations across Bachupally & Miyapur",
      icon: <Droplets className="w-5 h-5 text-blue-600" />,
      period: "Operation Jeeva Sanjeevani",
    },
  ];

  return (
    <section id="impact" className="py-20 bg-white dark:bg-[#181716] border-y border-[#21201E]/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#21201E]/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A22C2A] mb-2">
              <span className="w-2 h-2 rounded-full bg-[#A22C2A]" />
              <span>Audited Impact Statistics</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
              Transparency in Every Life Transformed.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#5C564E] dark:text-[#B5AFA6] max-w-md leading-relaxed">
            Every figure represents a real animal rescued by our team, treated in our Bachupally clinic, and documented in our operational health registries.
          </p>
        </div>

        {/* Editorial Statistics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#21201E]/10 pt-4">
          {stats.map((item, idx) => (
            <div
              key={idx}
              className="py-8 sm:py-6 px-0 sm:px-8 first:pl-0 last:pr-0 space-y-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] dark:bg-white/5 flex items-center justify-center border border-[#21201E]/8 group-hover:scale-105 transition-transform">
                {item.icon}
              </div>

              <div>
                <div className="text-4xl sm:text-5xl font-serif font-bold text-[#1C1B19] dark:text-[#F7F5F2] tracking-tight">
                  {item.metric}
                </div>
                <h3 className="text-sm font-bold text-[#1C1B19] dark:text-[#F7F5F2] mt-1">
                  {item.label}
                </h3>
              </div>

              <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] leading-relaxed">
                {item.desc}
              </p>

              <div className="text-[10px] text-[#8C8478] font-mono pt-1">
                Source: {item.period}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
