"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useAdmin } from "@/lib/store";
import { Animal, Campaign } from "@/types";

// Public Components
import { PublicHeader } from "./PublicHeader";
import { PublicFooter } from "./PublicFooter";
import { FloatingActions } from "./FloatingActions";

// Section Components
import { HeroSection } from "./HeroSection";
import { ImpactSection } from "./ImpactSection";
import { StorySection } from "./StorySection";
import { RescueStoriesSection } from "./RescueStoriesSection";
import { AnimalsShowcaseSection } from "./AnimalsShowcaseSection";
import { CampaignsShowcaseSection } from "./CampaignsShowcaseSection";
import { InitiativesSection } from "./InitiativesSection";
import { LifeAtCenterReels } from "./LifeAtCenterReels";
import { GetInvolvedSection } from "./GetInvolvedSection";
import { DonateSection } from "./DonateSection";
import { AboutTeamSection } from "./AboutTeamSection";
import { ContactLocationSection } from "./ContactLocationSection";

// Modals
import { PublicDonationModal } from "./PublicDonationModal";
import { EmergencyRescueModal } from "./EmergencyRescueModal";
import { PublicAnimalDetailModal } from "./PublicAnimalDetailModal";
import { PublicCampaignRegisterModal } from "./PublicCampaignRegisterModal";

export const PublicPage: React.FC = () => {
  const router = useRouter();
  const { homepageSections, showToast } = useAdmin();

  // Modal states
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  const [donationPurpose, setDonationPurpose] = useState<string>("Sanctuary Maintenance & Feeding");
  const [donationAnimalId, setDonationAnimalId] = useState<string | undefined>();
  const [donationAnimalName, setDonationAnimalName] = useState<string | undefined>();

  const [isRescueModalOpen, setIsRescueModalOpen] = useState(false);
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);

  // Filter and order visible sections dynamically based on Homepage Studio CMS
  const activeSections = useMemo(() => {
    return [...homepageSections]
      .filter((sec) => sec.isEnabled !== false && sec.isVisible !== false)
      .sort((a, b) => a.order - b.order);
  }, [homepageSections]);

  // Handlers
  const handleOpenDonate = (
    purpose?: string, 
    animalId?: string, 
    animalName?: string
  ) => {
    setDonationPurpose(purpose || "Sanctuary Maintenance & Feeding");
    setDonationAnimalId(animalId);
    setDonationAnimalName(animalName);
    setIsDonationModalOpen(true);
  };

  const handleOpenRescue = () => {
    setIsRescueModalOpen(true);
  };

  const handleScrollToSection = (sectionId: string) => {
    // If it starts with #, strip it
    const targetId = sectionId.startsWith("#") ? sectionId.slice(1) : sectionId;
    const element = document.getElementById(targetId);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleOpenAdminPortal = () => {
    router.push("/admin");
  };

  const handleSelectAnimal = (animal: Animal) => {
    setSelectedAnimal(animal);
  };

  const handleAdoptAnimal = (animal: Animal) => {
    setSelectedAnimal(null);
    handleScrollToSection("volunteer");
    showToast(
      `Interested in welcoming ${animal.name}? Please submit an adoption enquiry in the form below!`,
      "info"
    );
  };

  const handleSponsorAnimal = (animal: Animal) => {
    setSelectedAnimal(null);
    handleOpenDonate("Medical Treatment & Sanctuary Care", animal.id, animal.name);
  };

  const handleRegisterCampaign = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
  };

  // Render a specific section based on key
  const renderSection = (key: string) => {
    switch (key) {
      case "hero":
        return (
          <HeroSection
            key="hero"
            onMeetAnimals={() => handleScrollToSection("animals")}
            onDonate={() => handleOpenDonate("Sanctuary Maintenance & Feeding")}
          />
        );

      case "impact":
        return <ImpactSection key="impact" />;

      case "story":
        return <StorySection key="story" />;

      case "rescue-stories":
        return <RescueStoriesSection key="rescue-stories" />;

      case "animals":
        return (
          <AnimalsShowcaseSection
            key="animals"
            onSelectAnimal={handleSelectAnimal}
            onAdoptAnimal={handleAdoptAnimal}
            onSponsorAnimal={handleSponsorAnimal}
          />
        );

      case "campaigns":
        return (
          <CampaignsShowcaseSection
            key="campaigns"
            onRegisterCampaign={handleRegisterCampaign}
          />
        );

      case "initiatives":
        return (
          <InitiativesSection
            key="initiatives"
            onDonatePurpose={(purpose) => handleOpenDonate(purpose)}
          />
        );

      case "life-at-center":
        return <LifeAtCenterReels key="life-at-center" />;

      case "get-involved":
        return <GetInvolvedSection key="get-involved" />;

      case "donate":
        return (
          <DonateSection
            key="donate"
            onOpenDonateModal={(purpose) =>
              handleOpenDonate(purpose || "Sanctuary Maintenance & Feeding")
            }
          />
        );

      case "about":
        return <AboutTeamSection key="about" />;

      case "contact":
        return <ContactLocationSection key="contact" />;

      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FAF8F5] text-[#21201E] antialiased selection:bg-[#A22C2A] selection:text-white flex flex-col font-sans">
      {/* Editorial Header */}
      <PublicHeader
        onOpenDonateModal={handleOpenDonate}
        onOpenRescueModal={handleOpenRescue}
        onScrollToSection={handleScrollToSection}
        onOpenAdminPortal={handleOpenAdminPortal}
      />

      {/* Main Dynamic Flow */}
      <main className="flex-1 w-full">
        {activeSections.map((section) => renderSection(section.key))}
      </main>

      {/* Editorial Footer */}
      <PublicFooter
        onOpenDonate={() => handleOpenDonate("Sanctuary Maintenance & Feeding")}
        onOpenEmergency={handleOpenRescue}
      />

      {/* Floating Action Buttons (SOS Ambulance & WhatsApp Direct) */}
      <FloatingActions onOpenRescueModal={handleOpenRescue} />

      {/* Public Interactive Modals */}
      <PublicDonationModal
        isOpen={isDonationModalOpen}
        onClose={() => setIsDonationModalOpen(false)}
        defaultPurpose={donationPurpose}
        defaultAnimalId={donationAnimalId}
        defaultAnimalName={donationAnimalName}
      />

      <EmergencyRescueModal
        isOpen={isRescueModalOpen}
        onClose={() => setIsRescueModalOpen(false)}
      />

      <PublicAnimalDetailModal
        isOpen={!!selectedAnimal}
        animal={selectedAnimal}
        onClose={() => setSelectedAnimal(null)}
        onAdopt={handleAdoptAnimal}
        onSponsor={handleSponsorAnimal}
      />

      <PublicCampaignRegisterModal
        isOpen={!!selectedCampaign}
        campaign={selectedCampaign}
        onClose={() => setSelectedCampaign(null)}
      />
    </div>
  );
};
