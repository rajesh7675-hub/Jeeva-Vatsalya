import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { useAdmin } from "@/lib/store";
import { Animal, Campaign } from "@/types";
import {
  Heart,
  Phone,
  PhoneCall,
  MapPin,
  ShieldCheck,
  ArrowUpRight,
  ArrowRight,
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
  Play,
  Pause,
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
  Stethoscope,
  Info,
  ChevronLeft,
  Volume2,
  VolumeX,
} from "lucide-react";

// Route title mapping from standalone preview
export const ROUTE_TITLES: Record<string, string> = {
  "/": "Home",
  "/about": "About us",
  "/animals": "Our animals",
  "/rescued-stories": "Rescued stories",
  "/campaigns": "Campaigns",
  "/team": "Our team",
  "/donate": "Donate",
  "/sponsor": "Sponsor an animal",
  "/adopt": "Adopt",
  "/foster": "Foster",
  "/volunteer": "Volunteer",
  "/impact": "Our impact",
  "/contact": "Contact",
  "/report-rescue": "Report a rescue",
  "/faq": "Questions & answers",
  "/lost-found": "Lost & found",
  "/privacy-policy": "Privacy policy",
  "/terms": "Terms of use",
  "/donation-policy": "Donation & refund policy",
};

// Word flipper items for Hero
export const HERO_WORDS = [
  "second dawn.",
  "fighting chance.",
  "safe haven.",
  "caring home.",
];

// Fallback high-res Unsplash image catalog matching original standalone keys
export const STANDALONE_IMAGES: Record<string, string> = {
  hero: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1600&q=80",
  dog1: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=1200&q=80",
  dog2: "https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=1200&q=80",
  dog3: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1200&q=80",
  cat: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1200&q=80",
  calf: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=1200&q=80",
  pup: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1200&q=80",
  care: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1200&q=80",
  vax: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=1200&q=80",
};

export const RESOLVE_IMG = (id?: string) => {
  if (!id) return STANDALONE_IMAGES.hero;
  if (id.startsWith("http") || id.startsWith("data:")) return id;
  return STANDALONE_IMAGES[id] || STANDALONE_IMAGES.hero;
};

// Standalone Static campaigns matching standalone HTML
export const STANDALONE_CAMPAIGNS = [
  {
    slug: "water-bowls",
    title: "Summer water bowls",
    t: "Summer water bowls",
    status: "Ongoing",
    type: "Ongoing",
    when: "March - June 2026",
    img: "hero",
    b: "Clean drinking water for street animals through the hot months.",
    desc: "A simple cement bowl. A little relief. Quenching the thirst of thousands of street animals across Hyderabad.",
    hero: true,
  },
  {
    slug: "vaccination-drive",
    title: "Community vaccination drive",
    t: "Community vaccination drive",
    status: "Upcoming",
    type: "Upcoming",
    when: "Next weekend",
    img: "vax",
    b: "Vaccination and preventive health for street dogs and cats.",
    desc: "A programme focused on anti-rabies and 7-in-1 preventive immunizations across Bachupally and Miyapur.",
    hero: false,
  },
  {
    slug: "reflective-collars",
    title: "Reflective safety collars",
    t: "Reflective safety collars",
    status: "Ongoing",
    type: "Ongoing",
    when: "Ongoing drive",
    img: "care",
    b: "High-visibility radium collars to prevent highway road hits after sunset.",
    desc: "Outreach focused on nighttime visibility and highway safety for street packs on Outer Ring Road.",
    hero: false,
  },
];

// FAQ Database from standalone
export const STANDALONE_FAQS: Record<string, [string, string][]> = {
  Adoption: [
    [
      "How do I start an adoption enquiry?",
      "Explore the animal profiles, choose a companion, and submit the adoption interest form. Our team reviews your home details and invites you for a loving meet-and-greet.",
    ],
    [
      "Can I meet an animal before deciding?",
      "Yes, absolutely. We encourage families to visit our Bachupally sanctuary (10:00 AM – 4:30 PM, Tue–Sun) to interact and build a bond before finalizing.",
    ],
    [
      "What if an animal is still recovering?",
      "Animals under medical recovery can be reserved or virtually sponsored. The veterinary team confirms clinical readiness before any home handover.",
    ],
  ],
  "Supporting the centre": [
    [
      "What does sponsorship mean?",
      "Sponsorship financially supports an animal's daily food, orthopedic supplements, and trauma medical care. It is a wonderful way to foster a lifelong bond.",
    ],
    [
      "Can I make a recurring donation?",
      "Yes! You can choose monthly giving to sustain ongoing rescue ambulance diesel, emergency surgeries, and daily feeding rounds.",
    ],
    [
      "Will I get an 80G tax receipt?",
      "Yes. All donations to Jeeva Vatsalya Animal Rescue Trust qualify for 50% Indian Income Tax deduction under Section 80G with instant receipt generation.",
    ],
  ],
  "Visits & volunteering": [
    [
      "Can I visit without an appointment?",
      "Visiting hours are 10:00 AM to 4:30 PM Tuesday through Sunday. Prior appointments for adoptions ensure an adoption counselor is dedicated to you.",
    ],
    [
      "Do I need previous experience to volunteer?",
      "No! Anyone with compassion can help with dog walking, brushing, socialization, feeding drives, photography, or weekend sanctuary maintenance.",
    ],
  ],
  "Rescue & reporting": [
    [
      "Does submitting the rescue form dispatch an ambulance?",
      "Yes, urgent SOS submissions alert our on-duty Bachupally ambulance crew. For critical accidents with active bleeding, also call our 24/7 hotline directly: +91 94400 99911.",
    ],
    [
      "What details are useful in a rescue report?",
      "An exact GPS location or landmark, animal species, observed injuries, and your active contact number ensure rapid, successful extraction.",
    ],
  ],
};
