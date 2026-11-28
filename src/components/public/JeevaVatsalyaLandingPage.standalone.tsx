"use client";

import React, { useState, useMemo } from "react";
import {
  Heart,
  PhoneCall,
  MapPin,
  ShieldCheck,
  ArrowUpRight,
  Lock,
  Mail,
  Clock,
  ExternalLink,
  ChevronUp,
  ChevronDown,
  CheckCircle2,
  Siren,
  Calendar,
  Users,
  Share2,
  Sparkles,
  Filter,
  ArrowRight,
  Play,
  Volume2,
  VolumeX,
  X,
  Upload,
  LocateFixed,
  AlertTriangle,
  FileText,
  Download,
  CreditCard,
  Smartphone,
  Check,
  Menu,
  Eye,
  MessageCircle,
  HelpCircle,
  Award,
  Activity,
  Droplets,
  Stethoscope
} from "lucide-react";

// ============================================================================
// 1. DATA TYPES & INTERFACES
// ============================================================================

export interface Animal {
  id: string;
  name: string;
  species: "dog" | "cat" | "other";
  breed: string;
  age: string;
  gender: "male" | "female";
  rescueDate: string;
  status: "admitted" | "in_treatment" | "rehabilitating" | "ready_for_adoption" | "permanently_sheltered" | "adopted";
  summary: string;
  medicalHistory: string;
  personality: string;
  vaccinated: boolean;
  sterilized: boolean;
  specialCare: boolean;
  images: string[];
}

export interface Campaign {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
  category: "feeding" | "vaccination" | "water_bowls" | "reflective_collars" | "medical_aid" | "infrastructure";
  goalAmount: number;
  raisedAmount: number;
  donorCount: number;
  startDate: string;
  endDate: string;
  targetCount?: number;
  completedCount?: number;
  targetUnit?: string;
  isHero: boolean;
  summary: string;
  description: string;
  coverImage: string;
  maxVolunteers?: number;
  enrolledVolunteers?: number;
}

export interface RescueStory {
  id: string;
  animalName: string;
  species: string;
  rescueCondition: string;
  recoverySummary: string;
  beforeImage: string;
  afterImage: string;
  recoveryDays: number;
  status: string;
}

export interface ReelItem {
  id: string;
  title: string;
  duration: string;
  views: string;
  thumbnail: string;
  videoUrl?: string;
  category: string;
}

export interface TeamMember {
  name: string;
  role: string;
  qualification: string;
  bio: string;
  image: string;
}

// ============================================================================
// 2. EMBEDDED HIGH-FIDELITY DATASET
// ============================================================================

const MOCK_ANIMALS: Animal[] = [
  {
    id: "JV-2024-001",
    name: "Kaala",
    species: "dog",
    breed: "Indian Pariah (Indie)",
    age: "2.5 Years",
    gender: "male",
    rescueDate: "12 Oct 2024",
    status: "permanently_sheltered",
    summary: "Paraplegic warrior who survived a highway accident. Now zipping happily in his custom mobility cart.",
    medicalHistory: "T12-L1 spinal fracture with complete posterior paraplegia. Received 14 weeks of electro-acupuncture and hydrotherapy. Stable, pain-free, requiring daily bladder expression.",
    personality: "Bursting with joyous energy, loves mango treats, and races other dogs on the grass field.",
    vaccinated: true,
    sterilized: true,
    specialCare: true,
    images: [
      "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: "JV-2024-002",
    name: "Sundari",
    species: "dog",
    breed: "Indie Mix",
    age: "1.5 Years",
    gender: "female",
    rescueDate: "05 Nov 2024",
    status: "ready_for_adoption",
    summary: "Rescued from severe chemical burns on Miyapur road. Fully healed with glossy fur and gentle soul.",
    medicalHistory: "3rd-degree chemical dermatological burn along dorsal flank. 42 days of topical silver sulfadiazine, laser therapy, and high-protein nutrition. Complete healing achieved.",
    personality: "Deeply affectionate, calms shy puppies, loves lap cuddles and gentle evening walks.",
    vaccinated: true,
    sterilized: true,
    specialCare: false,
    images: [
      "https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: "JV-2024-003",
    name: "Sheru",
    species: "dog",
    breed: "Desi Golden Indie",
    age: "8 Years (Senior)",
    gender: "male",
    rescueDate: "18 Aug 2024",
    status: "permanently_sheltered",
    summary: "Senior street guardian found collapsed with severe dehydration and arthritic joints. Now relaxing in comfort.",
    medicalHistory: "Severe bilateral hip osteoarthritis, tick fever (Ehrlichiosis), and geriatric dental decay. Managed with daily glucosamine, pain management, and specialized soft diets.",
    personality: "Calm, dignified, loves soaking in morning sunshine and being brushed behind the ears.",
    vaccinated: true,
    sterilized: true,
    specialCare: true,
    images: [
      "https://images.unsplash.com/photo-1534361960057-19889db98a1e?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: "JV-2024-004",
    name: "Tara",
    species: "cat",
    breed: "Domestic Shorthair",
    age: "8 Months",
    gender: "female",
    rescueDate: "20 Sep 2024",
    status: "ready_for_adoption",
    summary: "Three-legged playful acrobat rescued from an engine compartment. Clambers higher than four-legged cats!",
    medicalHistory: "Right forelimb crush injury requiring emergency scapular amputation. Healed cleanly without phantom pain. Fully vaccinated, dewormed, and microchipped.",
    personality: "Fiercely curious, purrs instantly upon human contact, loves feather wands.",
    vaccinated: true,
    sterilized: true,
    specialCare: false,
    images: [
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: "JV-2024-005",
    name: "Bheema",
    species: "other",
    breed: "Desi Calf",
    age: "1 Year",
    gender: "male",
    rescueDate: "02 Oct 2024",
    status: "permanently_sheltered",
    summary: "Found abandoned on highway divider with severe plastic impaction and horn injury. Completely restored.",
    medicalHistory: "Rumenotomy performed removing 11kg of plastic bags and debris. Wound debridement of infected horn base. Flourishing on fresh Napier grass and mineral supplements.",
    personality: "Gentle giant, nudges caregivers for jaggery treats, loves head scratches.",
    vaccinated: true,
    sterilized: true,
    specialCare: true,
    images: [
      "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: "JV-2024-006",
    name: "Moti",
    species: "dog",
    breed: "Indie Pup",
    age: "4 Months",
    gender: "male",
    rescueDate: "15 Nov 2024",
    status: "ready_for_adoption",
    summary: "Survived parvovirus in our trauma ICU. Playful ball of joy ready to bring unconditional love to a family.",
    medicalHistory: "Severe parvoviral enteritis with hemorrhagic gastroenteritis. 7 days of intensive IV fluid resuscitation, antiemetics, and plasma transfusion. 100% recovered.",
    personality: "Energetic, eager to please, learns commands rapidly with treats.",
    vaccinated: true,
    sterilized: false,
    specialCare: false,
    images: [
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80"
    ]
  }
];

const MOCK_CAMPAIGNS: Campaign[] = [
  {
    id: "camp-01",
    title: "Mission Jal Jeevan — 1,500 Cement Water Bowls",
    subtitle: "Quenching street animal thirst across Hyderabad during scorching summer",
    slug: "mission-jal-jeevan",
    category: "water_bowls",
    goalAmount: 250000,
    raisedAmount: 185000,
    donorCount: 312,
    startDate: "01 Mar 2025",
    endDate: "30 Apr 2025",
    targetCount: 1500,
    completedCount: 940,
    targetUnit: "Bowls Installed",
    isHero: true,
    summary: "Distributing durable 20-litre cement water bowls to shopkeepers, apartments, and volunteers with daily refilling pledges.",
    description: "During summer, street animals walk miles without a drop of clean drinking water, leading to fatal heatstrokes and organ failure. Each ₹250 sponsors a 20-litre cement bowl delivered with volunteer commitment.",
    coverImage: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=80",
    maxVolunteers: 200,
    enrolledVolunteers: 142
  },
  {
    id: "camp-02",
    title: "Anti-Rabies & 7-in-1 Mega Vaccination Drive",
    subtitle: "Protecting 1,000 community dogs across Bachupally & Miyapur",
    slug: "anti-rabies-drive",
    category: "vaccination",
    goalAmount: 180000,
    raisedAmount: 124000,
    donorCount: 194,
    startDate: "15 Apr 2025",
    endDate: "15 May 2025",
    targetCount: 1000,
    completedCount: 680,
    targetUnit: "Dogs Immunized",
    isHero: false,
    summary: "Door-to-door community vaccination creating a safe barrier for both animals and human residents.",
    description: "Vaccination is the only compassionate, scientific route to rabies-free neighborhoods. We administer DHPPi+L and Rabies vaccines with ear-tag identification.",
    coverImage: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=1200&q=80",
    maxVolunteers: 80,
    enrolledVolunteers: 56
  },
  {
    id: "camp-03",
    title: "Reflective Safety Collars for Highway Street Dogs",
    subtitle: "Preventing nighttime road accidents on ORR and Medchal Highway",
    slug: "reflective-collars",
    category: "reflective_collars",
    goalAmount: 95000,
    raisedAmount: 82000,
    donorCount: 145,
    startDate: "01 May 2025",
    endDate: "31 May 2025",
    targetCount: 2000,
    completedCount: 1650,
    targetUnit: "Collars Fitted",
    isHero: false,
    summary: "High-visibility reflective radium collars that shine 300 meters away under vehicle headlights.",
    description: "Every night, hundreds of innocent animals are struck by speeding vehicles because they are invisible in darkness. Radium collars save lives instantly.",
    coverImage: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1200&q=80",
    maxVolunteers: 50,
    enrolledVolunteers: 44
  }
];

const MOCK_STORIES: RescueStory[] = [
  {
    id: "story-01",
    animalName: "Kaala",
    species: "Canine Indie",
    rescueCondition: "Crushed spine, bilateral paralysis, dehydration after vehicle hit-and-run on Nizampet road.",
    recoverySummary: "14 weeks of intensive rehabilitation, hydrotherapy, and custom wheelchair fitting. Now living pain-free with boundless joy.",
    beforeImage: "https://images.unsplash.com/photo-1534361960057-19889db98a1e?auto=format&fit=crop&w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80",
    recoveryDays: 98,
    status: "Fully Rehabilitated & Sheltered"
  },
  {
    id: "story-02",
    animalName: "Sundari",
    species: "Desi Indie",
    rescueCondition: "Extensive dorsal chemical burn, severe septicemia, exposed subdermal tissue.",
    recoverySummary: "Multi-stage debridement, therapeutic laser treatment, nutritional rebuild, and loving human touch. Today she has a thick, shining coat.",
    beforeImage: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=800&q=80",
    recoveryDays: 64,
    status: "Healthy & Ready for Adoption"
  }
];

const MOCK_REELS: ReelItem[] = [
  {
    id: "reel-01",
    title: "Kaala's Morning Hydrotherapy Session 🏊‍♂️",
    duration: "0:45",
    views: "18.4K",
    thumbnail: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=600&q=80",
    category: "Rehabilitation"
  },
  {
    id: "reel-02",
    title: "147 Sanctuary Tails at Dinner Time! 🍲",
    duration: "1:02",
    views: "42.1K",
    thumbnail: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=600&q=80",
    category: "Daily Life"
  },
  {
    id: "reel-03",
    title: "Puppy Kindergarten Playtime in Green Yard 🐾",
    duration: "0:38",
    views: "29.7K",
    thumbnail: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80",
    category: "Play & Love"
  },
  {
    id: "reel-04",
    title: "Bheema the Calf Demanding His Evening Banana 🍌",
    duration: "0:52",
    views: "34.5K",
    thumbnail: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=600&q=80",
    category: "Sanctuary Residents"
  }
];

const MOCK_TEAM: TeamMember[] = [
  {
    name: "Dr. Anirudh Varma",
    role: "Founder & Chief Veterinary Surgeon",
    qualification: "B.V.Sc & A.H, M.V.Sc (Orthopedic Surgery)",
    bio: "Over 14 years dedicated exclusively to traumatic trauma surgery, orthopedic reconstruction, and rescue oncology for homeless animals.",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Dr. Radhika Menon",
    role: "Senior Veterinary Physician & ICU Lead",
    qualification: "B.V.Sc, PG Dip in Animal Emergency Medicine",
    bio: "Leads our round-the-clock emergency ICU triage, parvovirus protocol management, and neonatal foster incubation unit.",
    image: "https://images.unsplash.com/photo-1594824813501-48e64c248b6f?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Karthik Subramanian",
    role: "Director of Field Rescue & Ambulance Ops",
    qualification: "Certified Animal Welfare Officer & Cruelty Inspector",
    bio: "Coordinates our 24/7 ambulance dispatch network across Hyderabad, having personally led over 4,500 difficult extractions.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Meera Joshi",
    role: "Head of Rehabilitation & Adoptions",
    qualification: "Canine Behaviorist & Hydrotherapy Specialist",
    bio: "Oversees physical therapy regimens, wheelchair adaptation, home vetting, and post-adoption lifetime support for adopted pets.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"
  }
];

// ============================================================================
// 3. MAIN COMPONENT (COMPLETE STANDALONE APPLICATION)
// ============================================================================

export default function JeevaVatsalyaPublicLandingPage() {
  // Navigation & Interactive states
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [animalFilter, setAnimalFilter] = useState<"all" | "dog" | "cat" | "special">("all");
  
  // Before / After Slider state (0 - 100 percentage)
  const [sliderPosition, setSliderPosition] = useState(50);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);

  // Modals state
  const [isDonateModalOpen, setIsDonateModalOpen] = useState(false);
  const [donatePurpose, setDonatePurpose] = useState("Sanctuary Feeding & Routine Care");
  const [donateCustomAmount, setDonateCustomAmount] = useState<number | "">(1000);
  const [selectedPresetAmount, setSelectedPresetAmount] = useState<number>(1000);
  const [donationStep, setDonationStep] = useState<"form" | "processing" | "receipt">("form");
  const [donorDetails, setDonorDetails] = useState({ name: "", email: "", phone: "", pan: "" });
  const [generatedReceipt, setGeneratedReceipt] = useState<string>("");

  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);
  const [emergencySpecies, setEmergencySpecies] = useState("dog");
  const [emergencySeverity, setEmergencySeverity] = useState("critical");
  const [emergencyLocation, setEmergencyLocation] = useState("");
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [emergencyDescription, setEmergencyDescription] = useState("");
  const [emergencyReporterPhone, setEmergencyReporterPhone] = useState("");
  const [emergencySubmittedId, setEmergencySubmittedId] = useState<string | null>(null);

  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [campaignRegisterSuccess, setCampaignRegisterSuccess] = useState(false);
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);

  // Volunteer & Foster tab state
  const [getInvolvedTab, setGetInvolvedTab] = useState<"volunteer" | "foster">("volunteer");
  const [formSubmittedToast, setFormSubmittedToast] = useState<string | null>(null);

  // Quick toast helper
  const triggerToast = (msg: string) => {
    setFormSubmittedToast(msg);
    setTimeout(() => setFormSubmittedToast(null), 4000);
  };

  // Scroll helper
  const scrollTo = (elementId: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(elementId);
    if (target) {
      const topOffset = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: topOffset, behavior: "smooth" });
    }
  };

  // Filtered animals
  const filteredAnimals = useMemo(() => {
    return MOCK_ANIMALS.filter((a) => {
      if (animalFilter === "all") return true;
      if (animalFilter === "dog") return a.species === "dog";
      if (animalFilter === "cat") return a.species === "cat";
      if (animalFilter === "special") return a.specialCare;
      return true;
    });
  }, [animalFilter]);

  // Donation Submission Handler
  const handleDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorDetails.name || !donorDetails.email || !donorDetails.phone) {
      alert("Please fill in your name, email, and mobile number.");
      return;
    }
    setDonationStep("processing");
    setTimeout(() => {
      const receiptNo = `JV-80G-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
      setGeneratedReceipt(receiptNo);
      setDonationStep("receipt");
    }, 1500);
  };

  // Emergency SOS Submit Handler
  const handleEmergencySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emergencyLocation || !emergencyReporterPhone) {
      alert("Please provide the emergency location and your contact number.");
      return;
    }
    const ticketId = `SOS-HYD-${Math.floor(10000 + Math.random() * 90000)}`;
    setEmergencySubmittedId(ticketId);
  };

  // Mock GPS Detect
  const handleDetectLocation = () => {
    setIsDetectingLocation(true);
    setTimeout(() => {
      setIsDetectingLocation(false);
      setEmergencyLocation("Bachupally Crossroad, Near Silver Oaks School (Lat: 17.5324° N, Long: 78.3682° E)");
    }, 1200);
  };

  return (
    <div className="relative min-h-screen bg-[#FAF8F5] text-[#21201E] font-sans antialiased selection:bg-[#A22C2A] selection:text-white">
      {/* Toast Notification */}
      {formSubmittedToast && (
        <div className="fixed top-24 right-5 z-50 bg-[#21201E] text-white px-5 py-3 rounded-xl shadow-2xl border border-white/10 flex items-center gap-3 animate-fade-in text-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{formSubmittedToast}</span>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 4. EDITORIAL STICKY HEADER                                           */}
      {/* ==================================================================== */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-black/5 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo & Emblem */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-3.5 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-xl bg-[#A22C2A] p-2 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200">
              <svg viewBox="0 0 100 100" className="w-full h-full text-white fill-current">
                <path d="M50 15 C30 15 15 30 15 50 C15 70 30 85 50 85 C58 85 65 82 71 77 C65 75 58 70 55 63 C48 68 38 65 35 57 C33 51 37 45 42 43 C42 38 46 32 52 30 C56 25 64 22 72 25 C70 20 62 15 50 15 Z" />
                <circle cx="68" cy="42" r="7" />
                <path d="M60 60 C65 52 75 50 82 56 C85 59 86 65 82 70 C75 78 65 76 60 60 Z" />
              </svg>
            </div>
            <div>
              <span className="font-serif text-xl font-bold tracking-tight text-[#21201E] block leading-none">
                Jeeva Vatsalya
              </span>
              <span className="text-[10px] uppercase tracking-wider text-[#A22C2A] font-semibold mt-1 block">
                Rescue &amp; Rehabilitation
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-[#21201E]/80">
            <button onClick={() => scrollTo("about")} className="hover:text-[#A22C2A] transition-colors">About Sanctuary</button>
            <button onClick={() => scrollTo("animals")} className="hover:text-[#A22C2A] transition-colors">Our Animals</button>
            <button onClick={() => scrollTo("stories")} className="hover:text-[#A22C2A] transition-colors">Recovery Stories</button>
            <button onClick={() => scrollTo("campaigns")} className="hover:text-[#A22C2A] transition-colors">Campaigns</button>
            <button onClick={() => scrollTo("initiatives")} className="hover:text-[#A22C2A] transition-colors">Initiatives</button>
            <button onClick={() => scrollTo("reels")} className="hover:text-[#A22C2A] transition-colors">Sanctuary Reels</button>
            <button onClick={() => scrollTo("volunteer")} className="hover:text-[#A22C2A] transition-colors">Get Involved</button>
            <button onClick={() => scrollTo("contact")} className="hover:text-[#A22C2A] transition-colors">Contact</button>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            {/* 24/7 SOS Rescue Button */}
            <button
              onClick={() => setIsEmergencyModalOpen(true)}
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-red-50 text-[#A22C2A] border border-red-200 text-xs font-semibold hover:bg-red-100 transition-colors"
            >
              <Siren className="w-4 h-4 text-[#A22C2A] animate-pulse" />
              <span>Report SOS</span>
            </button>

            {/* Donate CTA */}
            <button
              onClick={() => {
                setDonatePurpose("Sanctuary Feeding & Routine Care");
                setIsDonateModalOpen(true);
              }}
              className="px-5 py-2.5 rounded-xl bg-[#A22C2A] text-white text-xs font-semibold hover:bg-[#852321] transition-all shadow-md hover:shadow-lg flex items-center gap-2"
            >
              <Heart className="w-4 h-4 fill-current text-red-200" />
              <span>Donate</span>
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 lg:hidden rounded-lg hover:bg-black/5 text-[#21201E]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-black/5 bg-[#FAF8F5] px-6 py-5 space-y-4 shadow-xl">
            <div className="grid grid-cols-2 gap-3 text-sm font-medium">
              <button onClick={() => scrollTo("about")} className="text-left py-2 text-[#21201E] hover:text-[#A22C2A]">About Sanctuary</button>
              <button onClick={() => scrollTo("animals")} className="text-left py-2 text-[#21201E] hover:text-[#A22C2A]">Our Animals</button>
              <button onClick={() => scrollTo("stories")} className="text-left py-2 text-[#21201E] hover:text-[#A22C2A]">Recovery Stories</button>
              <button onClick={() => scrollTo("campaigns")} className="text-left py-2 text-[#21201E] hover:text-[#A22C2A]">Campaigns</button>
              <button onClick={() => scrollTo("initiatives")} className="text-left py-2 text-[#21201E] hover:text-[#A22C2A]">Initiatives</button>
              <button onClick={() => scrollTo("reels")} className="text-left py-2 text-[#21201E] hover:text-[#A22C2A]">Reels</button>
              <button onClick={() => scrollTo("volunteer")} className="text-left py-2 text-[#21201E] hover:text-[#A22C2A]">Volunteer</button>
              <button onClick={() => scrollTo("contact")} className="text-left py-2 text-[#21201E] hover:text-[#A22C2A]">Contact</button>
            </div>
            <div className="pt-2 border-t border-black/5 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsEmergencyModalOpen(true);
                }}
                className="w-full py-3 rounded-xl bg-red-100 text-[#A22C2A] font-semibold text-sm flex items-center justify-center gap-2"
              >
                <Siren className="w-4 h-4 text-[#A22C2A]" />
                <span>Report Emergency SOS</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ==================================================================== */}
      {/* 5. LIVING HERO SECTION                                               */}
      {/* ==================================================================== */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200 text-[#A22C2A] text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#A22C2A] animate-ping" />
                <span>Bachupally, Hyderabad · Registered Animal Welfare Trust</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#21201E] leading-[1.12]">
                Every Injured Life Deserves a <span className="text-[#A22C2A] italic">Second Dawn</span>.
              </h1>

              <p className="text-base sm:text-lg text-[#21201E]/75 leading-relaxed max-w-xl">
                Jeeva Vatsalya operates round-the-clock emergency rescue, multi-stage clinical trauma surgery, physical hydrotherapy, and a permanent loving sanctuary for abandoned, disabled, and critical street animals across Hyderabad.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => scrollTo("animals")}
                  className="px-7 py-3.5 rounded-xl bg-[#21201E] text-white text-sm font-semibold hover:bg-neutral-800 transition-all shadow-md hover:shadow-lg flex items-center gap-2"
                >
                  <span>Meet Our Animals</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setDonatePurpose("Sanctuary Feeding & Routine Care");
                    setIsDonateModalOpen(true);
                  }}
                  className="px-7 py-3.5 rounded-xl bg-[#A22C2A] text-white text-sm font-semibold hover:bg-[#852321] transition-all shadow-md hover:shadow-lg flex items-center gap-2"
                >
                  <Heart className="w-4 h-4 fill-current text-red-200" />
                  <span>Sponsor a Life</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-black/10 flex flex-wrap items-center gap-6 text-xs text-[#21201E]/70 font-medium">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Section 80G Tax Exemption</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>100% Direct Animal Care</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>NITI Aayog NGO Darpan</span>
                </div>
              </div>
            </div>

            {/* Right Hero Visual Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-neutral-200 aspect-[4/5] group">
                <img
                  src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=80"
                  alt="Rescued dog running joyfully at Jeeva Vatsalya Sanctuary"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                
                {/* Overlay Badge */}
                <div className="absolute top-5 left-5 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#21201E] flex items-center gap-2 shadow">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>147 Animals in Sanctuary Today</span>
                </div>

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="text-xs uppercase tracking-widest text-neutral-300 font-semibold mb-1">
                    Featured Resident
                  </div>
                  <div className="text-2xl font-serif font-bold">Kaala the Paraplegic Champion</div>
                  <p className="text-xs text-neutral-200 mt-1 line-clamp-2">
                    Rescued with a shattered spine from Nizampet. Today he leads the pack in his custom wheelchair.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 6. IMPACT & AUDITED STATISTICS                                        */}
      {/* ==================================================================== */}
      <section className="bg-[#F4EFEA] py-16 border-y border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A22C2A]">Audited Transparency</span>
            <h2 className="font-serif text-3xl font-bold text-[#21201E] mt-1">Verified Real-World Milestones</h2>
            <p className="text-sm text-[#21201E]/70 mt-2">
              Every figure is audited directly from our clinical intake registers and post-adoption inspection reports.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-black/5 text-center">
              <div className="text-3xl lg:text-4xl font-serif font-bold text-[#A22C2A]">1,255+</div>
              <div className="text-xs font-semibold text-[#21201E] uppercase tracking-wider mt-2">Emergency Rescues</div>
              <div className="text-[11px] text-[#21201E]/60 mt-1">Trauma &amp; highway extractions</div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-black/5 text-center">
              <div className="text-3xl lg:text-4xl font-serif font-bold text-[#21201E]">147</div>
              <div className="text-xs font-semibold text-[#21201E] uppercase tracking-wider mt-2">Sanctuary Residents</div>
              <div className="text-[11px] text-[#21201E]/60 mt-1">Permanent lifelong care</div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-black/5 text-center">
              <div className="text-3xl lg:text-4xl font-serif font-bold text-[#A22C2A]">421+</div>
              <div className="text-xs font-semibold text-[#21201E] uppercase tracking-wider mt-2">Adoptions Placed</div>
              <div className="text-[11px] text-[#21201E]/60 mt-1">Verified lifelong forever homes</div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-black/5 text-center">
              <div className="text-3xl lg:text-4xl font-serif font-bold text-[#21201E]">1,500+</div>
              <div className="text-xs font-semibold text-[#21201E] uppercase tracking-wider mt-2">Water Bowls</div>
              <div className="text-[11px] text-[#21201E]/60 mt-1">Quenching summer thirst</div>
            </div>

            <div className="col-span-2 md:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-black/5 text-center">
              <div className="text-3xl lg:text-4xl font-serif font-bold text-[#A22C2A]">2,800+</div>
              <div className="text-xs font-semibold text-[#21201E] uppercase tracking-wider mt-2">Vaccinated &amp; ABC</div>
              <div className="text-[11px] text-[#21201E]/60 mt-1">Rabies prevention drives</div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 7. OUR STORY & SANCTUARY VISION                                      */}
      {/* ==================================================================== */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=600&q=80"
                alt="Caregiver tenderly checking dog"
                className="rounded-2xl shadow-md object-cover w-full h-64"
              />
              <img
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80"
                alt="Veterinary surgery unit"
                className="rounded-2xl shadow-md object-cover w-full h-64 mt-8"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="text-xs font-bold uppercase tracking-widest text-[#A22C2A]">Our Sanctuary Vision</div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#21201E] leading-tight">
                Not Just a Shelter. A Haven of Dignity and Lifelong Healing.
              </h2>
              <p className="text-sm sm:text-base text-[#21201E]/75 leading-relaxed">
                Founded in Bachupally on the outskirts of Hyderabad, Jeeva Vatsalya was born from a simple realization: street animals who suffer severe road accidents, amputations, or terminal abandonment have virtually nowhere to go once their initial hospital dressing is complete.
              </p>
              <div className="space-y-3 pt-2 text-sm text-[#21201E]/80">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-red-100 text-[#A22C2A] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>Zero-Euthanasia Philosophy:</strong> Every animal with the will to live receives unconditional medical commitment.</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-red-100 text-[#A22C2A] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>Dedicated Hydrotherapy &amp; Wheelchair Park:</strong> Custom mobility carts for disabled and paralyzed indies.</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-red-100 text-[#A22C2A] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>Lifetime Senior Care Sanctuary:</strong> Heated bedding, geriatric joint supplements, and tender hospice care.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 8. BEFORE & AFTER RECOVERY STORIES (INTERACTIVE SLIDER)              */}
      {/* ==================================================================== */}
      <section id="stories" className="py-20 bg-[#F4EFEA] border-y border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#A22C2A]">Transformations</span>
              <h2 className="font-serif text-3xl font-bold text-[#21201E] mt-1">From Despair to Triumph</h2>
              <p className="text-sm text-[#21201E]/70 mt-1 max-w-xl">
                Slide horizontally to witness the breathtaking physical and psychological recovery powered by your support.
              </p>
            </div>
            
            {/* Story selector tabs */}
            <div className="flex items-center gap-2">
              {MOCK_STORIES.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setActiveStoryIndex(idx)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                    activeStoryIndex === idx
                      ? "bg-[#A22C2A] text-white shadow-md"
                      : "bg-white text-[#21201E]/80 hover:bg-neutral-100"
                  }`}
                >
                  {s.animalName}&apos;s Journey
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Before / After Comparison */}
          {(() => {
            const currentStory = MOCK_STORIES[activeStoryIndex];
            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-black/5">
                {/* Left: The Interactive Slider Box */}
                <div className="lg:col-span-7">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden select-none border border-black/10 shadow-inner">
                    {/* After Image (Full width background) */}
                    <img
                      src={currentStory.afterImage}
                      alt={`${currentStory.animalName} fully recovered`}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-emerald-600/90 text-white text-[11px] font-bold px-3 py-1 rounded-full backdrop-blur-md shadow">
                      AFTER ({currentStory.recoveryDays} Days of Care)
                    </div>

                    {/* Before Image (Clipped overlay controlled by slider) */}
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{ width: `${sliderPosition}%` }}
                    >
                      <img
                        src={currentStory.beforeImage}
                        alt={`${currentStory.animalName} upon rescue`}
                        className="absolute inset-0 w-full h-full object-cover max-w-none"
                        style={{ width: "100%", height: "100%" }}
                      />
                      <div className="absolute top-4 left-4 bg-black/80 text-white text-[11px] font-bold px-3 py-1 rounded-full backdrop-blur-md shadow">
                        BEFORE (Day 1 Rescue)
                      </div>
                    </div>

                    {/* Slider Divider Line */}
                    <div
                      className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                      style={{ left: `${sliderPosition}%` }}
                    >
                      <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-[#21201E] flex items-center justify-center shadow-lg border-2 border-[#A22C2A]">
                        <Eye className="w-4 h-4 text-[#A22C2A]" />
                      </div>
                    </div>

                    {/* HTML Range Input Overlay for Drag / Touch Control */}
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={sliderPosition}
                      onChange={(e) => setSliderPosition(Number(e.target.value))}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                      aria-label="Drag before and after photo slider"
                    />
                  </div>
                  <div className="text-center text-xs text-[#21201E]/50 mt-2 font-medium">
                    ← Drag or swipe handle left/right to compare →
                  </div>
                </div>

                {/* Right: Narrative Details */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="inline-block px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
                    {currentStory.status}
                  </div>
                  <h3 className="font-serif text-3xl font-bold text-[#21201E]">
                    {currentStory.animalName}&apos;s Miracle
                  </h3>
                  <div className="space-y-3 text-sm text-[#21201E]/75">
                    <div>
                      <strong className="text-[#21201E] block text-xs uppercase tracking-wider mb-1">
                        Intake Condition
                      </strong>
                      <p className="bg-red-50/50 p-3 rounded-xl border border-red-100 text-neutral-800">
                        {currentStory.rescueCondition}
                      </p>
                    </div>
                    <div>
                      <strong className="text-[#21201E] block text-xs uppercase tracking-wider mb-1">
                        Clinical &amp; Emotional Recovery
                      </strong>
                      <p className="bg-[#FAF8F5] p-3 rounded-xl border border-black/5 text-neutral-800">
                        {currentStory.recoverySummary}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setDonatePurpose(`Critical Surgery & Trauma Fund - ${currentStory.animalName}`);
                      setIsDonateModalOpen(true);
                    }}
                    className="w-full py-3.5 rounded-xl bg-[#A22C2A] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#852321] transition-all shadow flex items-center justify-center gap-2"
                  >
                    <Heart className="w-4 h-4 fill-current text-red-200" />
                    <span>Sponsor Recoveries Like {currentStory.animalName}</span>
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 9. OUR ANIMALS (FILTERABLE SANCTUARY DIRECTORY)                     */}
      {/* ==================================================================== */}
      <section id="animals" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#A22C2A]">Sanctuary Residents</span>
              <h2 className="font-serif text-3xl font-bold text-[#21201E] mt-1">Meet the Gentle Souls in Our Care</h2>
              <p className="text-sm text-[#21201E]/70 mt-1 max-w-xl">
                Every animal here has an audited clinical chart, loving personality, and lifelong protection.
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap items-center gap-2 bg-[#F4EFEA] p-1.5 rounded-2xl border border-black/5">
              <button
                onClick={() => setAnimalFilter("all")}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  animalFilter === "all" ? "bg-[#A22C2A] text-white shadow" : "text-[#21201E]/80 hover:text-[#21201E]"
                }`}
              >
                All Residents ({MOCK_ANIMALS.length})
              </button>
              <button
                onClick={() => setAnimalFilter("dog")}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  animalFilter === "dog" ? "bg-[#A22C2A] text-white shadow" : "text-[#21201E]/80 hover:text-[#21201E]"
                }`}
              >
                Dogs
              </button>
              <button
                onClick={() => setAnimalFilter("cat")}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  animalFilter === "cat" ? "bg-[#A22C2A] text-white shadow" : "text-[#21201E]/80 hover:text-[#21201E]"
                }`}
              >
                Cats
              </button>
              <button
                onClick={() => setAnimalFilter("special")}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  animalFilter === "special" ? "bg-[#A22C2A] text-white shadow" : "text-[#21201E]/80 hover:text-[#21201E]"
                }`}
              >
                Special Care / Wheelchair
              </button>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAnimals.map((animal) => (
              <div
                key={animal.id}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-black/5 flex flex-col group"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                  <img
                    src={animal.images[0]}
                    alt={animal.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {animal.specialCare && (
                    <div className="absolute top-3 left-3 bg-[#A22C2A] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
                      Special Care
                    </div>
                  )}
                  <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-md text-white text-[11px] font-medium px-2.5 py-1 rounded-lg">
                    {animal.age} · {animal.gender}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-2xl font-bold text-[#21201E]">{animal.name}</h3>
                      <span className="text-xs font-semibold text-[#A22C2A]">{animal.breed}</span>
                    </div>
                    <p className="text-xs text-[#21201E]/75 line-clamp-2 mt-2 leading-relaxed">
                      {animal.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-black/5 flex items-center gap-2">
                    <button
                      onClick={() => setSelectedAnimal(animal)}
                      className="flex-1 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-[#21201E] text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <span>Medical History</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        setDonatePurpose(`Medical Treatment & Sanctuary Care - ${animal.name}`);
                        setIsDonateModalOpen(true);
                      }}
                      className="px-4 py-2.5 rounded-xl bg-[#A22C2A] hover:bg-[#852321] text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Heart className="w-3.5 h-3.5 fill-current text-red-200" />
                      <span>Sponsor</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 10. CAMPAIGNS & COMMUNITY DRIVES                                     */}
      {/* ==================================================================== */}
      <section id="campaigns" className="py-20 bg-[#F4EFEA] border-y border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A22C2A]">Community Action</span>
            <h2 className="font-serif text-3xl font-bold text-[#21201E] mt-1">High-Impact Field Campaigns</h2>
            <p className="text-sm text-[#21201E]/70 mt-1">
              Field drives addressing summer dehydration, highway accident prevention, and rabies eradication across Hyderabad.
            </p>
          </div>

          {/* Hero Campaign Spotlight */}
          {(() => {
            const heroCampaign = MOCK_CAMPAIGNS.find((c) => c.isHero) || MOCK_CAMPAIGNS[0];
            const percent = Math.min(100, Math.round((heroCampaign.raisedAmount / heroCampaign.goalAmount) * 100));

            return (
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-black/5 grid grid-cols-1 lg:grid-cols-12 mb-12">
                <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto">
                  <img
                    src={heroCampaign.coverImage}
                    alt={heroCampaign.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-[#A22C2A] text-white text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow">
                    Active Spotlight Campaign
                  </div>
                </div>

                <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl lg:text-3xl font-bold text-[#21201E] leading-tight">
                      {heroCampaign.title}
                    </h3>
                    <p className="text-xs text-[#21201E]/75 mt-3 leading-relaxed">
                      {heroCampaign.description}
                    </p>
                  </div>

                  {/* Funding Bar */}
                  <div className="space-y-3 bg-[#FAF8F5] p-5 rounded-2xl border border-black/5">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs font-bold text-[#A22C2A]">₹{heroCampaign.raisedAmount.toLocaleString("en-IN")} Raised</span>
                      <span className="text-xs text-[#21201E]/60">Goal: ₹{heroCampaign.goalAmount.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="w-full h-3 bg-neutral-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#A22C2A] to-amber-600 rounded-full transition-all duration-700"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[11px] text-[#21201E]/70 font-medium pt-1">
                      <span>{percent}% Funded</span>
                      <span>{heroCampaign.targetCount ? `${heroCampaign.completedCount}/${heroCampaign.targetCount} ${heroCampaign.targetUnit}` : `${heroCampaign.donorCount} Donors`}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => {
                        setDonatePurpose(`Campaign: ${heroCampaign.title}`);
                        setIsDonateModalOpen(true);
                      }}
                      className="flex-1 py-3.5 rounded-xl bg-[#A22C2A] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#852321] transition-all shadow flex items-center justify-center gap-2"
                    >
                      <Heart className="w-4 h-4 fill-current text-red-200" />
                      <span>Donate to Drive</span>
                    </button>
                    <button
                      onClick={() => setSelectedCampaign(heroCampaign)}
                      className="px-5 py-3.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-[#21201E] text-xs font-semibold transition-colors flex items-center gap-2"
                    >
                      <Users className="w-4 h-4" />
                      <span>Volunteer</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Secondary Campaigns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {MOCK_CAMPAIGNS.filter((c) => !c.isHero).map((camp) => {
              const p = Math.min(100, Math.round((camp.raisedAmount / camp.goalAmount) * 100));
              return (
                <div key={camp.id} className="bg-white rounded-3xl p-6 shadow-sm border border-black/5 flex flex-col justify-between space-y-4">
                  <div className="flex gap-4">
                    <img
                      src={camp.coverImage}
                      alt={camp.title}
                      className="w-28 h-28 rounded-2xl object-cover shrink-0"
                    />
                    <div>
                      <h4 className="font-serif text-lg font-bold text-[#21201E]">{camp.title}</h4>
                      <p className="text-xs text-[#21201E]/75 line-clamp-2 mt-1">{camp.summary}</p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-[#A22C2A] font-bold">₹{camp.raisedAmount.toLocaleString("en-IN")}</span>
                      <span className="text-[#21201E]/60">Target: ₹{camp.goalAmount.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[#A22C2A] rounded-full" style={{ width: `${p}%` }} />
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={() => {
                        setDonatePurpose(`Campaign: ${camp.title}`);
                        setIsDonateModalOpen(true);
                      }}
                      className="flex-1 py-2.5 rounded-xl bg-[#A22C2A] text-white text-xs font-semibold hover:bg-[#852321] transition-all"
                    >
                      Contribute
                    </button>
                    <button
                      onClick={() => setSelectedCampaign(camp)}
                      className="px-4 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-[#21201E] text-xs font-semibold transition-colors"
                    >
                      Volunteer
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 11. TARGETED SUPPORT INITIATIVES                                     */}
      {/* ==================================================================== */}
      <section id="initiatives" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A22C2A]">Direct Giving Ways</span>
            <h2 className="font-serif text-3xl font-bold text-[#21201E] mt-1">4 Impactful Ways to Stand With Us</h2>
            <p className="text-sm text-[#21201E]/70 mt-2">
              Choose an initiative that resonates with your heart—every contribution is 100% tax deductible under Section 80G.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 1. Amazon Wishlist */}
            <div className="bg-white p-6 rounded-3xl border border-black/5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mb-4">
                  <ExternalLink className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#21201E]">Amazon Essentials Wishlist</h3>
                <p className="text-xs text-[#21201E]/75 mt-2 leading-relaxed">
                  Send food grains, sterile gauze, puppy milk formulas, and antiseptic solutions directly to our Bachupally address.
                </p>
              </div>
              <a
                href="https://amazon.in"
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-[#21201E] text-xs font-semibold text-center transition-colors block"
              >
                Open Wishlist
              </a>
            </div>

            {/* 2. One-Day Meals */}
            <div className="bg-white p-6 rounded-3xl border border-black/5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-red-50 text-[#A22C2A] flex items-center justify-center mb-4">
                  <Droplets className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#21201E]">Sponsor 1-Day Meals</h3>
                <p className="text-xs text-[#21201E]/75 mt-2 leading-relaxed">
                  Provide fresh cooked chicken, rice, eggs, and veterinary feed for all 147 residents for an entire 24-hour cycle.
                </p>
              </div>
              <button
                onClick={() => {
                  setSelectedPresetAmount(4500);
                  setDonateCustomAmount(4500);
                  setDonatePurpose("Sponsor One-Day Meals for Entire Sanctuary (147 Animals)");
                  setIsDonateModalOpen(true);
                }}
                className="w-full py-2.5 rounded-xl bg-[#A22C2A] text-white text-xs font-semibold hover:bg-[#852321] transition-colors"
              >
                Sponsor Day (₹4,500)
              </button>
            </div>

            {/* 3. Critical Trauma ICU */}
            <div className="bg-white p-6 rounded-3xl border border-black/5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#21201E]">Critical Trauma ICU Fund</h3>
                <p className="text-xs text-[#21201E]/75 mt-2 leading-relaxed">
                  Support bone-pinning surgery, blood tests, anti-venom vials, and 24/7 oxygen therapy for severe road casualties.
                </p>
              </div>
              <button
                onClick={() => {
                  setSelectedPresetAmount(2500);
                  setDonateCustomAmount(2500);
                  setDonatePurpose("Critical Trauma Surgery & Emergency ICU Fund");
                  setIsDonateModalOpen(true);
                }}
                className="w-full py-2.5 rounded-xl bg-[#21201E] text-white text-xs font-semibold hover:bg-neutral-800 transition-colors"
              >
                Support ICU (₹2,500)
              </button>
            </div>

            {/* 4. Virtual Adoption */}
            <div className="bg-white p-6 rounded-3xl border border-black/5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#21201E]">Virtual Long-Term Foster</h3>
                <p className="text-xs text-[#21201E]/75 mt-2 leading-relaxed">
                  Virtually adopt a paralyzed or senior dog who cannot be rehomed. Receive monthly video updates and personal visits.
                </p>
              </div>
              <button
                onClick={() => {
                  setSelectedPresetAmount(1500);
                  setDonateCustomAmount(1500);
                  setDonatePurpose("Virtual Senior / Disabled Pet Adoption (Monthly)");
                  setIsDonateModalOpen(true);
                }}
                className="w-full py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-[#21201E] text-xs font-semibold transition-colors"
              >
                Virtually Adopt (₹1,500/mo)
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 12. LIFE AT CENTER REELS (INSTAGRAM-STYLE VERTICAL CARDS)            */}
      {/* ==================================================================== */}
      <section id="reels" className="py-20 bg-[#F4EFEA] border-y border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#A22C2A]">Live Moments</span>
              <h2 className="font-serif text-3xl font-bold text-[#21201E] mt-1">Life at Jeeva Vatsalya</h2>
              <p className="text-sm text-[#21201E]/70 mt-1 max-w-xl">
                Unfiltered daily glimpses of rehabilitation workouts, joy, playtime, and healing at our Bachupally sanctuary.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {MOCK_REELS.map((reel) => (
              <div
                key={reel.id}
                onClick={() => setActiveReel(reel)}
                className="relative rounded-3xl overflow-hidden aspect-[9/16] bg-black shadow-md hover:shadow-xl cursor-pointer group transition-all"
              >
                <img
                  src={reel.thumbnail}
                  alt={reel.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                {/* Top Duration & Tag */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white text-[11px] font-semibold">
                  <span className="bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full">{reel.category}</span>
                  <span className="bg-white/20 backdrop-blur-md px-2 py-0.5 rounded">{reel.duration}</span>
                </div>

                {/* Center Play Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/30 backdrop-blur-md text-white flex items-center justify-center group-hover:scale-110 group-hover:bg-[#A22C2A] transition-all">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </div>
                </div>

                {/* Bottom Title & Views */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-xs font-semibold line-clamp-2 leading-snug">{reel.title}</div>
                  <div className="text-[10px] text-neutral-300 mt-1 flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    <span>{reel.views} views</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 13. GET INVOLVED (VOLUNTEER & FOSTER APPLICATION)                     */}
      {/* ==================================================================== */}
      <section id="volunteer" className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A22C2A]">Join Hands</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#21201E] mt-1">Be the Voice for the Voiceless</h2>
            <p className="text-sm text-[#21201E]/70 mt-2">
              Whether spending your Saturday morning walking disabled indies or fostering a recovering kitten, your time saves lives.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-lg border border-black/5">
            {/* Tabs */}
            <div className="flex border-b border-black/10 mb-8">
              <button
                onClick={() => setGetInvolvedTab("volunteer")}
                className={`flex-1 pb-4 text-sm font-bold border-b-2 transition-all ${
                  getInvolvedTab === "volunteer"
                    ? "border-[#A22C2A] text-[#A22C2A]"
                    : "border-transparent text-[#21201E]/60 hover:text-[#21201E]"
                }`}
              >
                Volunteer at Sanctuary &amp; Drives
              </button>
              <button
                onClick={() => setGetInvolvedTab("foster")}
                className={`flex-1 pb-4 text-sm font-bold border-b-2 transition-all ${
                  getInvolvedTab === "foster"
                    ? "border-[#A22C2A] text-[#A22C2A]"
                    : "border-transparent text-[#21201E]/60 hover:text-[#21201E]"
                }`}
              >
                Foster Care Network
              </button>
            </div>

            {/* Application Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerToast(
                  getInvolvedTab === "volunteer"
                    ? "Thank you! Your volunteer application has been received. Our coordinator will WhatsApp you shortly."
                    : "Foster application submitted! Our team will contact you for a brief home check."
                );
              }}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-[#21201E] uppercase tracking-wider mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Priya Sharma"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#A22C2A]/30"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#21201E] uppercase tracking-wider mb-1.5">
                    WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#A22C2A]/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-[#21201E] uppercase tracking-wider mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="priya@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#A22C2A]/30"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#21201E] uppercase tracking-wider mb-1.5">
                    Location in Hyderabad *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Miyapur, Kukatpally, Gachibowli"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#A22C2A]/30"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#21201E] uppercase tracking-wider mb-1.5">
                  {getInvolvedTab === "volunteer" ? "Available Days & Interests" : "Home Setup & Pet Experience"}
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder={
                    getInvolvedTab === "volunteer"
                      ? "e.g. Available on Saturdays for dog walking and grooming. Also interested in ambulance rescue assist."
                      : "e.g. 2-BHK apartment with balcony grill, previously owned indie dogs, can foster recovering pups for 3 weeks."
                  }
                  className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#A22C2A]/30"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-[#21201E] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors shadow-md"
              >
                {getInvolvedTab === "volunteer" ? "Submit Volunteer Enrollment" : "Apply as Foster Parent"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 14. INLINE DONATION & 80G GIVING TIER                                */}
      {/* ==================================================================== */}
      <section id="donate" className="py-20 bg-[#F4EFEA] border-y border-black/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#A22C2A]">Direct Giving</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#21201E] mt-1">
            Fuel the Mission with Seamless Transparency
          </h2>
          <p className="text-sm text-[#21201E]/70 mt-2 max-w-xl mx-auto">
            Choose an amount below. 100% of public donations directly fund food, surgical implants, medicines, and ambulance diesel.
          </p>

          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-lg border border-black/5 mt-10">
            {/* Presets */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
              {[250, 500, 1000, 2500, 5000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => {
                    setSelectedPresetAmount(amt);
                    setDonateCustomAmount(amt);
                  }}
                  className={`py-3 rounded-2xl text-sm font-bold transition-all border ${
                    selectedPresetAmount === amt
                      ? "bg-[#A22C2A] text-white border-[#A22C2A] shadow-md"
                      : "bg-[#FAF8F5] text-[#21201E] border-black/10 hover:border-black/30"
                  }`}
                >
                  ₹{amt.toLocaleString("en-IN")}
                </button>
              ))}
            </div>

            {/* Custom Amount Input */}
            <div className="mb-6">
              <label className="block text-xs font-semibold text-[#21201E]/70 uppercase tracking-wider mb-2">
                Or Enter Custom Contribution (INR)
              </label>
              <div className="relative max-w-xs mx-auto">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-[#21201E]/60">₹</span>
                <input
                  type="number"
                  min="50"
                  value={donateCustomAmount}
                  onChange={(e) => {
                    const val = e.target.value ? Number(e.target.value) : "";
                    setDonateCustomAmount(val);
                    setSelectedPresetAmount(typeof val === "number" ? val : 0);
                  }}
                  className="w-full pl-8 pr-4 py-3 text-center text-lg font-bold rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#A22C2A]/30"
                />
              </div>
            </div>

            {/* Proceed Button */}
            <button
              onClick={() => setIsDonateModalOpen(true)}
              className="w-full sm:max-w-md mx-auto py-4 rounded-xl bg-[#A22C2A] text-white text-sm font-bold uppercase tracking-wider hover:bg-[#852321] transition-all shadow-md flex items-center justify-center gap-2"
            >
              <Heart className="w-5 h-5 fill-current text-red-200" />
              <span>Proceed to Donate ₹{(donateCustomAmount || 0).toLocaleString("en-IN")}</span>
            </button>

            {/* Tax Info */}
            <div className="mt-6 pt-6 border-t border-black/10 flex flex-wrap items-center justify-center gap-6 text-xs text-[#21201E]/70 font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Instant 80G Tax Exemption Certificate</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Encrypted Razorpay Payment Gateway</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 15. TEAM & VETERINARY EXCELLENCE                                     */}
      {/* ==================================================================== */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A22C2A]">Dedicated Guardians</span>
            <h2 className="font-serif text-3xl font-bold text-[#21201E] mt-1">Our Veterinary &amp; Rescue Leadership</h2>
            <p className="text-sm text-[#21201E]/70 mt-2">
              Driven by qualified veterinary surgeons, certified cruelty inspectors, and lifelong animal rehabilitation specialists.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {MOCK_TEAM.map((member) => (
              <div key={member.name} className="bg-white rounded-3xl overflow-hidden border border-black/5 shadow-sm group">
                <div className="aspect-[4/5] overflow-hidden bg-neutral-100">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="font-serif text-lg font-bold text-[#21201E]">{member.name}</h3>
                  <div className="text-xs font-semibold text-[#A22C2A]">{member.role}</div>
                  <div className="text-[11px] text-[#21201E]/60 font-medium">{member.qualification}</div>
                  <p className="text-xs text-[#21201E]/75 pt-2 border-t border-black/5 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 16. LOCATION, VISITING HOURS & 24/7 HELPLINE                         */}
      {/* ==================================================================== */}
      <section id="contact" className="py-20 bg-[#F4EFEA] border-y border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Contact Info & Hotline */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#A22C2A]">Find &amp; Visit Us</span>
              <h2 className="font-serif text-3xl font-bold text-[#21201E]">Bachupally Sanctuary &amp; Trauma ICU</h2>
              <p className="text-sm text-[#21201E]/75 leading-relaxed">
                We welcome visitors, prospective adopters, and volunteers with open paws. For adoption meetings, prior appointment is appreciated.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-black/5">
                  <MapPin className="w-5 h-5 text-[#A22C2A] shrink-0 mt-0.5" />
                  <div className="text-xs text-[#21201E]">
                    <strong className="block text-sm font-semibold mb-0.5">Physical Sanctuary Address</strong>
                    Survey No. 42, Bachupally, Medchal-Malkajgiri District, Hyderabad 500090, Telangana, India.
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-black/5">
                  <PhoneCall className="w-5 h-5 text-[#A22C2A] shrink-0 mt-0.5 animate-pulse" />
                  <div className="text-xs text-[#21201E]">
                    <strong className="block text-sm font-semibold mb-0.5">24/7 Emergency Ambulance Hotline</strong>
                    <span className="font-bold text-[#A22C2A] text-sm">+91 94400 99911</span> (Immediate response for critical accidents)
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-black/5">
                  <Clock className="w-5 h-5 text-[#A22C2A] shrink-0 mt-0.5" />
                  <div className="text-xs text-[#21201E]">
                    <strong className="block text-sm font-semibold mb-0.5">Visiting &amp; Adoption Hours</strong>
                    Tuesday through Sunday: 10:00 AM – 4:30 PM (Mondays reserved for deep sanctuary sanitization).
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Quick General Enquiry Form */}
            <div className="lg:col-span-6 bg-white p-8 rounded-3xl shadow-sm border border-black/5">
              <h3 className="font-serif text-xl font-bold text-[#21201E] mb-2">Send an Enquiry</h3>
              <p className="text-xs text-[#21201E]/70 mb-6">
                Have questions regarding CSR donations, school visits, or adoption? Write to our team.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  triggerToast("Thank you for reaching out! Our team will respond to your email within 24 hours.");
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-semibold text-[#21201E] mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Varma"
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#A22C2A]/30"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#21201E] mb-1">Email or Phone</label>
                  <input
                    type="text"
                    required
                    placeholder="rahul@example.com / +91 ..."
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#A22C2A]/30"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#21201E] mb-1">Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="How can we assist you today?"
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#A22C2A]/30"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#21201E] text-white text-xs font-semibold hover:bg-neutral-800 transition-colors shadow"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 17. EDITORIAL FOOTER                                                 */}
      {/* ==================================================================== */}
      <footer className="bg-[#1A1918] text-[#FAF8F5] pt-16 pb-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Banner */}
          <div className="bg-gradient-to-r from-[#A22C2A] to-[#802220] rounded-2xl p-6 md:p-8 mb-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <PhoneCall className="w-6 h-6 text-white animate-pulse" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-widest text-red-100 font-semibold">
                  24/7 Animal Emergency Helpline · Hyderabad
                </div>
                <div className="text-2xl font-serif font-bold text-white">+91 94400 99911</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsEmergencyModalOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-white text-[#A22C2A] font-semibold text-xs hover:bg-neutral-100 transition-colors shadow"
              >
                Report Emergency SOS
              </button>
              <button
                onClick={() => {
                  setDonatePurpose("Sanctuary Feeding & Routine Care");
                  setIsDonateModalOpen(true);
                }}
                className="px-5 py-2.5 rounded-xl bg-black/30 hover:bg-black/40 text-white font-semibold text-xs border border-white/20 transition-colors"
              >
                Sponsor Treatment
              </button>
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-white/10 text-xs text-neutral-300">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#A22C2A] p-1.5 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white fill-current" />
                </div>
                <span className="font-serif text-lg font-bold text-white">Jeeva Vatsalya</span>
              </div>
              <p className="text-neutral-400 leading-relaxed">
                Registered non-profit animal rescue trust and permanent sanctuary dedicated to clinical trauma surgery, rehabilitation, and compassionate lifelong protection.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="font-semibold text-white uppercase tracking-wider text-[11px] mb-2">Sanctuary</div>
              <button onClick={() => scrollTo("animals")} className="block hover:text-white text-left">Our Rescued Residents</button>
              <button onClick={() => scrollTo("stories")} className="block hover:text-white text-left">Before &amp; After Stories</button>
              <button onClick={() => scrollTo("reels")} className="block hover:text-white text-left">Life at Center Reels</button>
              <button onClick={() => scrollTo("initiatives")} className="block hover:text-white text-left">Amazon Wishlist</button>
            </div>

            <div className="space-y-2.5">
              <div className="font-semibold text-white uppercase tracking-wider text-[11px] mb-2">Get Involved</div>
              <button onClick={() => scrollTo("campaigns")} className="block hover:text-white text-left">Active Community Drives</button>
              <button onClick={() => scrollTo("volunteer")} className="block hover:text-white text-left">Volunteer at Sanctuary</button>
              <button onClick={() => scrollTo("volunteer")} className="block hover:text-white text-left">Foster Network</button>
              <button onClick={() => scrollTo("donate")} className="block hover:text-white text-left">Section 80G Tax Exemption</button>
            </div>

            <div className="space-y-2.5">
              <div className="font-semibold text-white uppercase tracking-wider text-[11px] mb-2">Trust Accreditations</div>
              <div className="flex items-center gap-2 text-neutral-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Section 80G Indian Income Tax Certified</span>
              </div>
              <div className="flex items-center gap-2 text-neutral-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>NITI Aayog NGO Darpan Registered</span>
              </div>
              <div className="flex items-center gap-2 text-neutral-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Reg. Animal Welfare Trust #48/2021</span>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
            <div>
              &copy; {new Date().getFullYear()} Jeeva Vatsalya Animal Rescue Trust. Every life has value.
            </div>

            <div className="flex items-center gap-4">
              <a href="/admin" className="inline-flex items-center gap-1 text-neutral-400 hover:text-white transition-colors">
                <Lock className="w-3 h-3 text-red-400" />
                <span>Staff Portal</span>
              </a>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="w-7 h-7 rounded bg-white/5 hover:bg-white/10 flex items-center justify-center text-white"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* ==================================================================== */}
      {/* 18. FLOATING QUICK ACTIONS (EMERGENCY SOS & WHATSAPP)                */}
      {/* ==================================================================== */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        {/* SOS Button */}
        <button
          onClick={() => setIsEmergencyModalOpen(true)}
          className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#A22C2A] text-white shadow-2xl hover:bg-[#852321] transition-all border-2 border-white/30"
        >
          <Siren className="w-5 h-5 animate-bounce" />
          <span className="text-xs font-bold uppercase tracking-wider">Report SOS</span>
        </button>

        {/* WhatsApp Direct */}
        <a
          href="https://wa.me/919440099911?text=Hello%20Jeeva%20Vatsalya%20Team%2C%20I%20would%20like%20to%20support%20or%20report%20an%20animal."
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-105 transition-all"
        >
          <MessageCircle className="w-6 h-6 fill-current" />
        </a>
      </div>

      {/* ==================================================================== */}
      {/* 19. PUBLIC DONATION MODAL (RAZORPAY SIMULATION + 80G RECEIPT)        */}
      {/* ==================================================================== */}
      {isDonateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-black/10 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => {
                setIsDonateModalOpen(false);
                setDonationStep("form");
              }}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-neutral-100 text-neutral-500"
            >
              <X className="w-5 h-5" />
            </button>

            {donationStep === "form" && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-red-50 text-[#A22C2A] flex items-center justify-center">
                    <Heart className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#21201E]">Direct Animal Giving</h3>
                    <p className="text-xs text-[#21201E]/60">100% Tax Deductible under Section 80G</p>
                  </div>
                </div>

                <form onSubmit={handleDonationSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#21201E] mb-1">Giving Purpose</label>
                    <input
                      type="text"
                      readOnly
                      value={donatePurpose}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-100 border border-neutral-200 text-xs font-medium text-neutral-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#21201E] mb-1">Contribution Amount (INR)</label>
                    <input
                      type="number"
                      required
                      min="50"
                      value={donateCustomAmount}
                      onChange={(e) => setDonateCustomAmount(Number(e.target.value))}
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm font-bold text-[#21201E] focus:outline-none focus:ring-2 focus:ring-[#A22C2A]/30"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#21201E] mb-1">Donor Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Full Name"
                        value={donorDetails.name}
                        onChange={(e) => setDonorDetails({ ...donorDetails, name: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#A22C2A]/30"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#21201E] mb-1">Mobile (for 80G SMS) *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 ..."
                        value={donorDetails.phone}
                        onChange={(e) => setDonorDetails({ ...donorDetails, phone: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#A22C2A]/30"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#21201E] mb-1">Email (for Tax Receipt) *</label>
                      <input
                        type="email"
                        required
                        placeholder="email@example.com"
                        value={donorDetails.email}
                        onChange={(e) => setDonorDetails({ ...donorDetails, email: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#A22C2A]/30"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#21201E] mb-1">PAN Card (Optional)</label>
                      <input
                        type="text"
                        placeholder="ABCDE1234F"
                        value={donorDetails.pan}
                        onChange={(e) => setDonorDetails({ ...donorDetails, pan: e.target.value.toUpperCase() })}
                        className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 text-xs uppercase focus:outline-none focus:ring-2 focus:ring-[#A22C2A]/30"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#A22C2A] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#852321] transition-all shadow"
                  >
                    Pay ₹{(donateCustomAmount || 0).toLocaleString("en-IN")} via Razorpay
                  </button>
                </form>
              </div>
            )}

            {donationStep === "processing" && (
              <div className="py-12 text-center space-y-4">
                <div className="w-12 h-12 border-4 border-[#A22C2A] border-t-transparent rounded-full animate-spin mx-auto" />
                <h4 className="font-serif text-lg font-bold text-[#21201E]">Contacting Bank Gateway...</h4>
                <p className="text-xs text-[#21201E]/60">Simulating encrypted UPI &amp; 80G tax ledger ledgering...</p>
              </div>
            )}

            {donationStep === "receipt" && (
              <div className="text-center space-y-5">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-serif text-2xl font-bold text-[#21201E]">Donation Confirmed!</h4>
                  <p className="text-xs text-[#21201E]/70 mt-1">
                    Thank you {donorDetails.name}. Your contribution of ₹{(donateCustomAmount || 0).toLocaleString("en-IN")} has been registered.
                  </p>
                </div>

                <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-black/5 text-left text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[#21201E]/60">Receipt Number:</span>
                    <span className="font-bold text-[#21201E]">{generatedReceipt}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#21201E]/60">Exemption:</span>
                    <span className="font-semibold text-emerald-700">Section 80G (50% Tax Exemption)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#21201E]/60">Trust:</span>
                    <span>Jeeva Vatsalya Rescue Trust</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setIsDonateModalOpen(false);
                    setDonationStep("form");
                    triggerToast("80G certificate PDF sent to your registered email!");
                  }}
                  className="w-full py-3 rounded-xl bg-[#21201E] text-white text-xs font-semibold hover:bg-neutral-800 transition-colors"
                >
                  Download Receipt &amp; Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 20. EMERGENCY RESCUE SOS MODAL                                       */}
      {/* ==================================================================== */}
      {isEmergencyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-black/10 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => {
                setIsEmergencyModalOpen(false);
                setEmergencySubmittedId(null);
              }}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-neutral-100 text-neutral-500"
            >
              <X className="w-5 h-5" />
            </button>

            {!emergencySubmittedId ? (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-red-100 text-[#A22C2A] flex items-center justify-center">
                    <Siren className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#21201E]">Report Animal in Distress</h3>
                    <p className="text-xs text-[#21201E]/60">Direct connection to Bachupally ambulance team</p>
                  </div>
                </div>

                <form onSubmit={handleEmergencySubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#21201E] mb-1.5">Animal Species</label>
                    <div className="grid grid-cols-4 gap-2">
                      {["dog", "cat", "cow", "other"].map((sp) => (
                        <button
                          key={sp}
                          type="button"
                          onClick={() => setEmergencySpecies(sp)}
                          className={`py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all border ${
                            emergencySpecies === sp
                              ? "bg-[#A22C2A] text-white border-[#A22C2A]"
                              : "bg-neutral-50 text-neutral-700 border-neutral-200"
                          }`}
                        >
                          {sp}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs font-semibold text-[#21201E]">Location / Landmark *</label>
                      <button
                        type="button"
                        onClick={handleDetectLocation}
                        className="text-[11px] text-[#A22C2A] font-semibold flex items-center gap-1 hover:underline"
                      >
                        <LocateFixed className="w-3.5 h-3.5" />
                        <span>{isDetectingLocation ? "Detecting GPS..." : "Auto-Detect GPS"}</span>
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      required
                      placeholder="e.g. Near Miyapur Metro Station, Pillar 42, beside tea stall"
                      value={emergencyLocation}
                      onChange={(e) => setEmergencyLocation(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#A22C2A]/30"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#21201E] mb-1">Condition Description</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Bleeding leg, unable to walk, hit by vehicle 20 mins ago"
                      value={emergencyDescription}
                      onChange={(e) => setEmergencyDescription(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#A22C2A]/30"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#21201E] mb-1">Your Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 94400 00000"
                      value={emergencyReporterPhone}
                      onChange={(e) => setEmergencyReporterPhone(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#A22C2A]/30"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#A22C2A] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#852321] transition-all shadow"
                  >
                    Transmit Emergency SOS Dispatch
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-red-100 text-[#A22C2A] flex items-center justify-center mx-auto">
                  <Siren className="w-8 h-8 animate-pulse" />
                </div>
                <h4 className="font-serif text-2xl font-bold text-[#21201E]">Rescue Alert Dispatched</h4>
                <p className="text-xs text-[#21201E]/70">
                  Tracking ID: <strong>{emergencySubmittedId}</strong>. Our on-call ambulance driver has been alerted with your coordinates. Please keep your phone reachable.
                </p>
                <div className="bg-red-50 p-4 rounded-2xl border border-red-200 text-xs text-[#A22C2A] font-semibold">
                  For immediate assistance call +91 94400 99911
                </div>
                <button
                  onClick={() => {
                    setIsEmergencyModalOpen(false);
                    setEmergencySubmittedId(null);
                  }}
                  className="w-full py-3 rounded-xl bg-[#21201E] text-white text-xs font-semibold hover:bg-neutral-800 transition-colors"
                >
                  Close &amp; Return
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 21. ANIMAL CLINICAL DETAIL MODAL                                     */}
      {/* ==================================================================== */}
      {selectedAnimal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-black/10 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedAnimal(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-neutral-100 text-neutral-500"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              <div className="flex gap-5 items-center">
                <img
                  src={selectedAnimal.images[0]}
                  alt={selectedAnimal.name}
                  className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl object-cover"
                />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#A22C2A]">
                    ID: {selectedAnimal.id}
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#21201E]">{selectedAnimal.name}</h3>
                  <div className="text-xs text-[#21201E]/70 mt-1">
                    {selectedAnimal.breed} · {selectedAnimal.age} · {selectedAnimal.gender}
                  </div>
                </div>
              </div>

              {/* Status pills */}
              <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Vaccinated: Yes
                </span>
                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  Sterilized: Yes
                </span>
                {selectedAnimal.specialCare && (
                  <span className="px-3 py-1 rounded-full bg-red-50 text-[#A22C2A] border border-red-200">
                    Special Mobility Needs
                  </span>
                )}
              </div>

              {/* Clinical History */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#21201E]">Clinical Background</h4>
                <p className="text-xs text-[#21201E]/80 leading-relaxed bg-[#FAF8F5] p-4 rounded-2xl border border-black/5">
                  {selectedAnimal.medicalHistory}
                </p>
              </div>

              {/* Personality */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#21201E]">Temperament &amp; Personality</h4>
                <p className="text-xs text-[#21201E]/80 leading-relaxed bg-[#FAF8F5] p-4 rounded-2xl border border-black/5">
                  {selectedAnimal.personality}
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => {
                    setSelectedAnimal(null);
                    setDonatePurpose(`Medical Treatment & Sanctuary Care - ${selectedAnimal.name}`);
                    setIsDonateModalOpen(true);
                  }}
                  className="flex-1 py-3.5 rounded-xl bg-[#A22C2A] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#852321] transition-all shadow flex items-center justify-center gap-2"
                >
                  <Heart className="w-4 h-4 fill-current text-red-200" />
                  <span>Sponsor {selectedAnimal.name}</span>
                </button>
                <button
                  onClick={() => {
                    setSelectedAnimal(null);
                    scrollTo("volunteer");
                    triggerToast(`To adopt ${selectedAnimal.name}, please fill the foster/adoption form below.`);
                  }}
                  className="px-6 py-3.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-[#21201E] text-xs font-semibold transition-colors"
                >
                  Inquire for Adoption
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 22. CAMPAIGN VOLUNTEER REGISTRATION MODAL                            */}
      {/* ==================================================================== */}
      {selectedCampaign && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-black/10 relative">
            <button
              onClick={() => {
                setSelectedCampaign(null);
                setCampaignRegisterSuccess(false);
              }}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-neutral-100 text-neutral-500"
            >
              <X className="w-5 h-5" />
            </button>

            {!campaignRegisterSuccess ? (
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#21201E]">Join Field Campaign</h3>
                    <p className="text-xs text-[#21201E]/60">{selectedCampaign.title}</p>
                  </div>
                </div>

                <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-black/5 text-xs text-[#21201E]/80 space-y-1">
                  <div><strong>Capacity:</strong> {selectedCampaign.enrolledVolunteers || 0} / {selectedCampaign.maxVolunteers || 100} enrolled</div>
                  <div><strong>Dates:</strong> {selectedCampaign.startDate} – {selectedCampaign.endDate}</div>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setCampaignRegisterSuccess(true);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-xs font-semibold text-[#21201E] mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anita Rao"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#A22C2A]/30"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#21201E] mb-1">WhatsApp Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 00000"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#A22C2A]/30"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#21201E] text-white text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 transition-colors shadow"
                  >
                    Confirm Field Volunteer Registration
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center space-y-4 py-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-2xl font-bold text-[#21201E]">Registration Confirmed!</h4>
                <p className="text-xs text-[#21201E]/70">
                  You are registered for <strong>{selectedCampaign.title}</strong>. Our campaign lead will add you to the volunteer coordination WhatsApp group.
                </p>
                <button
                  onClick={() => {
                    setSelectedCampaign(null);
                    setCampaignRegisterSuccess(false);
                  }}
                  className="w-full py-3 rounded-xl bg-[#21201E] text-white text-xs font-semibold hover:bg-neutral-800 transition-colors"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 23. REEL VIDEO MODAL                                                 */}
      {/* ==================================================================== */}
      {activeReel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="relative max-w-sm w-full aspect-[9/16] rounded-3xl overflow-hidden bg-black shadow-2xl border border-white/20">
            <button
              onClick={() => setActiveReel(null)}
              className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={activeReel.thumbnail}
              alt={activeReel.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

            <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
              <span className="text-[11px] uppercase tracking-wider bg-white/20 px-2.5 py-1 rounded-full font-semibold">
                {activeReel.category}
              </span>
              <h4 className="font-serif text-lg font-bold">{activeReel.title}</h4>
              <p className="text-xs text-neutral-300">Jeeva Vatsalya Sanctuary · Bachupally</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
