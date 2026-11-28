"use client";

import React, { useState } from "react";
import { useAdmin } from "@/lib/store";
import { Animal, CareStatus } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  PawPrint,
  Heart,
  ArrowRight,
  Eye,
  Calendar,
  MapPin,
  Sparkles,
  UserCheck,
} from "lucide-react";

export interface AnimalsShowcaseSectionProps {
  onSelectAnimal: (animal: Animal) => void;
  onAdoptAnimal: (animal: Animal) => void;
  onSponsorAnimal: (animal: Animal) => void;
}

export const AnimalsShowcaseSection: React.FC<AnimalsShowcaseSectionProps> = ({
  onSelectAnimal,
  onAdoptAnimal,
  onSponsorAnimal,
}) => {
  const { animals } = useAdmin();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Residents" },
    { id: "adoption", label: "Ready for Adoption" },
    { id: "treatment", label: "Under Treatment (ICU)" },
    { id: "recovering", label: "Recovering" },
    { id: "sheltered", label: "Sanctuary Residents" },
    { id: "adopted", label: "Happy Adopted" },
  ];

  const filtered = animals.filter((animal) => {
    if (selectedCategory === "adoption") {
      return (
        animal.adoptionAvailability === "available" &&
        animal.adoptionStatus !== "adopted"
      );
    }
    if (selectedCategory === "treatment") return animal.careStatus === "under-treatment";
    if (selectedCategory === "recovering") return animal.careStatus === "recovering";
    if (selectedCategory === "sheltered") return animal.careStatus === "sheltered";
    if (selectedCategory === "adopted") return animal.adoptionStatus === "adopted";
    return true;
  });

  const getStatusBadge = (animal: Animal) => {
    if (animal.adoptionStatus === "adopted") {
      return <Badge variant="heal" size="sm">Adopted</Badge>;
    }
    if (animal.careStatus === "under-treatment") {
      return <Badge variant="amber" size="sm" dot>Under Treatment</Badge>;
    }
    if (animal.careStatus === "recovering") {
      return <Badge variant="heal" size="sm" dot>Recovering</Badge>;
    }
    if (animal.adoptionAvailability === "available") {
      return <Badge variant="brand" size="sm" dot>Available for Home</Badge>;
    }
    return <Badge variant="neutral" size="sm">Sheltered Resident</Badge>;
  };

  return (
    <section id="animals" className="py-24 bg-[#FAF8F5] dark:bg-[#131211]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A22C2A] mb-2">
              <PawPrint className="w-4 h-4" />
              <span>Meet the Residents of Jeeva Vatsalya</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
              Souls Awaiting Love and Forever Homes.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#5C564E] dark:text-[#B5AFA6] max-w-md leading-relaxed">
            Every animal sheltered at our Bachupally center has a documented clinical history, a unique personality, and a heart full of resilience.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border transition-all ${
                selectedCategory === cat.id
                  ? "bg-[#21201E] text-white border-[#21201E] dark:bg-white dark:text-[#21201E] shadow-sm"
                  : "bg-white dark:bg-white/5 border-[#21201E]/10 text-[#5C564E] hover:border-[#A22C2A]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Editorial Animal Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((animal) => (
            <div
              key={animal.id}
              onClick={() => onSelectAnimal(animal)}
              className="bg-white dark:bg-[#1C1B19] rounded-3xl border border-[#21201E]/8 dark:border-white/10 overflow-hidden shadow-subtle hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer group"
            >
              {/* Image Banner */}
              <div className="relative aspect-[4/3] bg-[#21201E] overflow-hidden">
                <img
                  src={animal.coverPhoto}
                  alt={animal.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  {getStatusBadge(animal)}
                </div>
                <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-white font-mono text-[10px]">
                  {animal.identifier}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-xl font-serif font-bold text-[#1C1B19] dark:text-[#F7F5F2] group-hover:text-[#A22C2A] transition-colors">
                      {animal.name}
                    </h3>
                    <span className="text-xs text-[#8C8478] capitalize font-medium">
                      {animal.species} • {animal.gender}
                    </span>
                  </div>

                  <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-2 line-clamp-2 leading-relaxed">
                    {animal.healthCondition}
                  </p>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-[#21201E]/6 text-xs text-[#8C8478]">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#A22C2A]" />
                    <span className="truncate">{animal.rescueLocation}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Rescued: {animal.rescueDate}</span>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-3 border-t border-[#21201E]/6 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#A22C2A] group-hover:underline flex items-center gap-1">
                    Inspect Medical Journey <ArrowRight className="w-3.5 h-3.5" />
                  </span>

                  {animal.adoptionAvailability === "available" && animal.adoptionStatus !== "adopted" && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAdoptAnimal(animal);
                      }}
                      className="px-3 py-1 rounded-xl bg-[#A22C2A] text-white text-[11px] font-semibold hover:bg-[#8E2321] transition-colors shadow-subtle"
                    >
                      Adopt Me
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
