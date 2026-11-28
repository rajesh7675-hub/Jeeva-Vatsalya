"use client";

import React from "react";
import {
  ShoppingBag,
  Utensils,
  Heart,
  Stethoscope,
  ExternalLink,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

export interface InitiativesSectionProps {
  onDonatePurpose: (purpose: string) => void;
}

export const InitiativesSection: React.FC<InitiativesSectionProps> = ({
  onDonatePurpose,
}) => {
  const initiatives = [
    {
      id: "amazon-wishlist",
      title: "Amazon Shelter Wishlist",
      desc: "Directly ship essential veterinary supplies, antiseptic dressings, puppy milk replacers, and orthopedic bedding from our vetted wishlist.",
      icon: <ShoppingBag className="w-6 h-6 text-amber-600" />,
      tag: "Direct Supplies",
      cta: "Open Amazon Wishlist",
      isExternal: true,
      link: "https://www.amazon.in",
    },
    {
      id: "one-day-meals",
      title: "One Day Meals Sponsorship",
      desc: "Sponsor a full day of fresh nutritious meals, green fodder, and veterinary supplements for all 150+ animals on birthdays or family memorials.",
      icon: <Utensils className="w-6 h-6 text-emerald-600" />,
      tag: "₹3,500 / Full Day",
      cta: "Sponsor Meals Today",
      isExternal: false,
      purposeKey: "food",
    },
    {
      id: "virtual-adoption",
      title: "Virtual Adoption Programme",
      desc: "Sponsor a permanent resident animal who cannot be adopted due to old age, disability, or equine sanctuary needs with monthly reports.",
      icon: <Heart className="w-6 h-6 text-[#A22C2A]" />,
      tag: "Monthly Recurring",
      cta: "Virtually Adopt",
      isExternal: false,
      purposeKey: "sponsorship",
    },
    {
      id: "medical-surgery",
      title: "Critical Surgery Fund",
      desc: "Fund emergency orthopedic plating, internal fixation, tumor excision, and post-op laser physiotherapy for hit-and-run street animals.",
      icon: <Stethoscope className="w-6 h-6 text-blue-600" />,
      tag: "Trauma ICU",
      cta: "Contribute to Surgery",
      isExternal: false,
      purposeKey: "medical",
    },
  ];

  return (
    <section id="initiatives" className="py-24 bg-[#FAF8F5] dark:bg-[#131211]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A22C2A] mb-2">
              <Heart className="w-4 h-4 fill-current" />
              <span>Compassionate Giving Initiatives</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
              Meaningful Ways to Sustain Care.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#5C564E] dark:text-[#B5AFA6] max-w-md leading-relaxed">
            Every contribution directly funds veterinary medicines, dietary nutrition, and emergency rescue operations in Hyderabad.
          </p>
        </div>

        {/* 4 Distinct Initiative Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {initiatives.map((init) => (
            <div
              key={init.id}
              className="p-6 rounded-3xl bg-white dark:bg-[#1C1B19] border border-[#21201E]/8 dark:border-white/10 shadow-subtle hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-[#FAF8F5] dark:bg-white/5 flex items-center justify-center border border-[#21201E]/8 group-hover:scale-105 transition-transform">
                    {init.icon}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FAF8F5] dark:bg-white/5 border border-[#21201E]/8 text-[#5C564E] dark:text-[#B5AFA6]">
                    {init.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold font-serif text-[#1C1B19] dark:text-[#F7F5F2]">
                  {init.title}
                </h3>

                <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] leading-relaxed">
                  {init.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-[#21201E]/6">
                {init.isExternal ? (
                  <a
                    href={init.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A22C2A] hover:underline"
                  >
                    <span>{init.cta}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <button
                    onClick={() => onDonatePurpose(init.purposeKey || "general")}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A22C2A] hover:underline"
                  >
                    <span>{init.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
