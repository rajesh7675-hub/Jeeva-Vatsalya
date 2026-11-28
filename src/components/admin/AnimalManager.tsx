"use client";

import React, { useState } from "react";
import { useAdmin } from "@/lib/store";
import { Animal, Species, CareStatus } from "@/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Tabs } from "@/components/ui/Tabs";
import { Card } from "@/components/ui/Card";
import { ConfirmationDialog } from "@/components/ui/ConfirmationDialog";
import { AddAnimalModal } from "./AddAnimalModal";
import { AnimalDetailDrawer } from "./AnimalDetailDrawer";
import {
  PawPrint,
  Plus,
  Search,
  Filter,
  LayoutGrid,
  List,
  Eye,
  Trash2,
  Calendar,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Activity,
  Heart,
} from "lucide-react";

export const AnimalManager: React.FC = () => {
  const { animals, deleteAnimal } = useAdmin();

  const [activeSubsection, setActiveSubsection] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecies, setSelectedSpecies] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");

  // Selected animal for detail inspection
  const [inspectedAnimal, setInspectedAnimal] = useState<Animal | null>(null);
  const [isDetailDrawerOpen, setIsDetailDrawerOpen] = useState(false);

  // Add animal modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Archive / Delete dialog
  const [animalToDelete, setAnimalToDelete] = useState<Animal | null>(null);

  // Subsections definitions
  const subsections = [
    { id: "all", label: "All Animals", badge: animals.length },
    {
      id: "rescued",
      label: "Recently Rescued",
      badge: animals.filter((a) => a.careStatus === "rescued").length,
    },
    {
      id: "treatment",
      label: "Under Treatment",
      badge: animals.filter((a) => a.careStatus === "under-treatment").length,
    },
    {
      id: "recovering",
      label: "Recovering",
      badge: animals.filter((a) => a.careStatus === "recovering").length,
    },
    {
      id: "sheltered",
      label: "Currently Sheltered",
      badge: animals.filter((a) => a.careStatus === "sheltered").length,
    },
    {
      id: "adoption",
      label: "Available for Adoption",
      badge: animals.filter(
        (a) => a.adoptionAvailability === "available" && a.adoptionStatus === "not-adopted"
      ).length,
    },
    {
      id: "adopted",
      label: "Adopted",
      badge: animals.filter((a) => a.adoptionStatus === "adopted").length,
    },
  ];

  // Filtering
  const filteredAnimals = animals.filter((animal) => {
    // Subsection filter
    if (activeSubsection === "rescued" && animal.careStatus !== "rescued") return false;
    if (activeSubsection === "treatment" && animal.careStatus !== "under-treatment") return false;
    if (activeSubsection === "recovering" && animal.careStatus !== "recovering") return false;
    if (activeSubsection === "sheltered" && animal.careStatus !== "sheltered") return false;
    if (
      activeSubsection === "adoption" &&
      (animal.adoptionAvailability !== "available" || animal.adoptionStatus === "adopted")
    )
      return false;
    if (activeSubsection === "adopted" && animal.adoptionStatus !== "adopted") return false;

    // Species filter
    if (selectedSpecies !== "all" && animal.species !== selectedSpecies) return false;

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = animal.name.toLowerCase().includes(q);
      const matchId = animal.identifier.toLowerCase().includes(q);
      const matchLoc = animal.rescueLocation.toLowerCase().includes(q);
      const matchBreed = animal.breed.toLowerCase().includes(q);
      if (!matchName && !matchId && !matchLoc && !matchBreed) return false;
    }

    return true;
  });

  const getStatusBadgeVariant = (status: CareStatus) => {
    switch (status) {
      case "under-treatment":
        return "amber";
      case "recovering":
        return "heal";
      case "rescued":
        return "ruby";
      case "sheltered":
        return "obsidian";
      default:
        return "neutral";
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
            Animal Management
          </h2>
          <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-0.5">
            Full clinical intake, rehabilitation tracking, and forever-home adoption registry
          </p>
        </div>

        <Button
          variant="brand"
          size="sm"
          onClick={() => setIsAddModalOpen(true)}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Add Rescued Animal
        </Button>
      </div>

      {/* Subsections Navigation Tabs */}
      <Tabs
        tabs={subsections}
        activeTab={activeSubsection}
        onChange={setActiveSubsection}
        variant="segmented"
        className="w-full overflow-x-auto no-scrollbar"
      />

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-2xl bg-white dark:bg-[#1C1B19] border border-[#21201E]/8 dark:border-white/10 shadow-subtle">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C8478]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, ID (e.g. JV-2026), breed, or rescue location..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/10 dark:border-white/10 rounded-xl outline-none focus:border-[#A22C2A] text-[#1C1B19] dark:text-[#F7F5F2]"
          />
        </div>

        {/* Species Filter Select */}
        <div className="flex items-center gap-2">
          <select
            value={selectedSpecies}
            onChange={(e) => setSelectedSpecies(e.target.value)}
            className="px-3 py-2 text-xs bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/10 dark:border-white/10 rounded-xl text-[#1C1B19] dark:text-[#F7F5F2] outline-none"
          >
            <option value="all">All Species</option>
            <option value="dog">Canine (Dogs)</option>
            <option value="cat">Feline (Cats)</option>
            <option value="equine">Equine (Horses)</option>
            <option value="bovine">Bovine (Cattle)</option>
          </select>

          {/* View Toggle */}
          <div className="flex items-center p-0.5 rounded-xl bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/10 dark:border-white/10">
            <button
              onClick={() => setViewMode("cards")}
              className={`p-1.5 rounded-lg text-xs transition-colors ${
                viewMode === "cards"
                  ? "bg-white dark:bg-[#1C1B19] shadow-sm text-[#A22C2A]"
                  : "text-[#8C8478] hover:text-[#1C1B19]"
              }`}
              title="Visual Cards View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`p-1.5 rounded-lg text-xs transition-colors ${
                viewMode === "table"
                  ? "bg-white dark:bg-[#1C1B19] shadow-sm text-[#A22C2A]"
                  : "text-[#8C8478] hover:text-[#1C1B19]"
              }`}
              title="Data Table View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ANIMAL LISTING */}
      {filteredAnimals.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-[#1C1B19] rounded-3xl border border-dashed border-[#21201E]/15 dark:border-white/10 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#A22C2A]/10 text-[#A22C2A] mx-auto flex items-center justify-center">
            <PawPrint className="w-6 h-6" />
          </div>
          <h3 className="text-base font-semibold text-[#1C1B19] dark:text-[#F7F5F2]">
            No animal records found
          </h3>
          <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] max-w-sm mx-auto">
            Try adjusting your search query or species filter, or register a new intake.
          </p>
          <Button
            variant="brand"
            size="sm"
            onClick={() => setIsAddModalOpen(true)}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Add Rescued Animal
          </Button>
        </div>
      ) : viewMode === "cards" ? (
        /* Visual Cards Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredAnimals.map((animal) => (
            <div
              key={animal.id}
              className="bg-white dark:bg-[#1C1B19] rounded-2xl border border-[#21201E]/8 dark:border-white/10 overflow-hidden shadow-subtle hover:shadow-card hover:-translate-y-0.5 transition-all duration-200 flex flex-col group"
            >
              {/* Cover Image & Badges */}
              <div className="relative aspect-[4/3] bg-[#21201E]/10 overflow-hidden">
                <img
                  src={animal.coverPhoto}
                  alt={animal.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
                  <Badge variant={getStatusBadgeVariant(animal.careStatus)} dot size="sm">
                    {animal.careStatus.replace("-", " ")}
                  </Badge>
                  {animal.adoptionStatus === "adopted" && (
                    <Badge variant="heal" size="sm">
                      Adopted
                    </Badge>
                  )}
                </div>
                <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-sm text-white font-mono text-[10px]">
                  {animal.identifier}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-base text-[#1C1B19] dark:text-[#F7F5F2]">
                      {animal.name}
                    </h3>
                    <span className="text-[11px] font-medium text-[#8C8478] capitalize">
                      {animal.species} • {animal.gender}
                    </span>
                  </div>

                  <p className="text-[11px] text-[#5C564E] dark:text-[#B5AFA6] mt-1 line-clamp-2">
                    {animal.healthCondition}
                  </p>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-[#21201E]/6 dark:border-white/6 text-[11px] text-[#8C8478]">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-[#A22C2A] flex-shrink-0" />
                    <span className="truncate">{animal.rescueLocation}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3 h-3 flex-shrink-0" />
                    <span>Rescued: {animal.rescueDate}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-2 border-t border-[#21201E]/6 dark:border-white/6">
                  <Button
                    variant="secondary"
                    size="xs"
                    className="flex-1"
                    onClick={() => {
                      setInspectedAnimal(animal);
                      setIsDetailDrawerOpen(true);
                    }}
                    leftIcon={<Eye className="w-3.5 h-3.5" />}
                  >
                    View Record
                  </Button>
                  <button
                    onClick={() => setAnimalToDelete(animal)}
                    className="p-1.5 rounded-lg text-[#8C8478] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                    title="Archive animal record"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Data Table View */
        <div className="bg-white dark:bg-[#1C1B19] rounded-2xl border border-[#21201E]/8 dark:border-white/10 overflow-hidden shadow-subtle">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF8F5] dark:bg-[#242220] border-b border-[#21201E]/8 text-[#5C564E] dark:text-[#B5AFA6] uppercase text-[10px] tracking-wider font-semibold">
                <tr>
                  <th className="py-3 px-4">Animal Details</th>
                  <th className="py-3 px-4">Species &amp; Breed</th>
                  <th className="py-3 px-4">Rescue Info</th>
                  <th className="py-3 px-4">Care Status</th>
                  <th className="py-3 px-4">Adoption</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#21201E]/6 dark:divide-white/6">
                {filteredAnimals.map((animal) => (
                  <tr
                    key={animal.id}
                    className="hover:bg-[#FAF8F5]/60 dark:hover:bg-white/5 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={animal.coverPhoto}
                          alt={animal.name}
                          className="w-10 h-10 rounded-xl object-cover border border-[#21201E]/10"
                        />
                        <div>
                          <div className="font-semibold text-sm text-[#1C1B19] dark:text-[#F7F5F2]">
                            {animal.name}
                          </div>
                          <div className="font-mono text-[10px] text-[#8C8478]">
                            {animal.identifier}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="capitalize font-medium text-[#1C1B19] dark:text-[#F7F5F2]">
                        {animal.species}
                      </div>
                      <div className="text-[11px] text-[#8C8478]">{animal.breed}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="text-[11px] text-[#1C1B19] dark:text-[#F7F5F2]">
                        {animal.rescueDate}
                      </div>
                      <div className="text-[10px] text-[#8C8478] truncate max-w-[140px]">
                        {animal.rescueLocation}
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <Badge variant={getStatusBadgeVariant(animal.careStatus)} dot size="sm">
                        {animal.careStatus.replace("-", " ")}
                      </Badge>
                    </td>

                    <td className="py-3 px-4">
                      <span className="capitalize font-medium text-[11px]">
                        {animal.adoptionStatus === "adopted" ? (
                          <span className="text-[#2D6A4F] font-semibold">Adopted</span>
                        ) : (
                          animal.adoptionAvailability
                        )}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          variant="ghost"
                          size="xs"
                          onClick={() => {
                            setInspectedAnimal(animal);
                            setIsDetailDrawerOpen(true);
                          }}
                        >
                          Details
                        </Button>
                        <button
                          onClick={() => setAnimalToDelete(animal)}
                          className="p-1 text-[#8C8478] hover:text-red-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Animal Modal */}
      <AddAnimalModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />

      {/* Animal Detail Inspection Drawer */}
      <AnimalDetailDrawer
        animal={inspectedAnimal}
        isOpen={isDetailDrawerOpen}
        onClose={() => {
          setIsDetailDrawerOpen(false);
          setInspectedAnimal(null);
        }}
      />

      {/* Archive Confirmation Dialog */}
      {animalToDelete && (
        <ConfirmationDialog
          isOpen={!!animalToDelete}
          onClose={() => setAnimalToDelete(null)}
          onConfirm={() => deleteAnimal(animalToDelete.id)}
          title={`Archive Animal Record: ${animalToDelete.name}?`}
          description={`Are you sure you want to archive ${animalToDelete.name} (${animalToDelete.identifier})? This record will be removed from public listings while retaining historical medical audits.`}
          confirmLabel="Archive Record"
          variant="danger"
        />
      )}
    </div>
  );
};
